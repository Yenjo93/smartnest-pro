"""Things SmartNest does on its own, on the server, so they work with every screen closed.

- Robot schedules: clean chosen rooms (or the whole house) on set days at a set time, or once a day when the
  family has all left.
- Door log: doorbell rings, next to the door openings Platform.action records.
- Phone alerts: a picture from a chosen camera when it sees a person, with a button that opens the door view
  in the dashboard (where Open still needs a hold; nothing is unlocked from the notification).

Home Assistant imports stay inside functions: the tests load this file without Home Assistant installed.
"""
from __future__ import annotations

import logging
import time
from datetime import datetime
from typing import Any

_LOGGER = logging.getLogger(__name__)

PANEL_PATH = "/smartnest-pro"
ALERT_COOLDOWN = 180
BUSY = {"cleaning", "returning", "unavailable", "unknown"}


def family(hass: Any, config: dict) -> list[str]:
    """The people who count for "everyone left": the ones picked in settings, else every person entity."""
    picked = (config.get("settings") or {}).get("family")
    if isinstance(picked, list) and picked:
        return [p for p in picked if isinstance(p, str) and p.startswith("person.")]
    return [s.entity_id for s in hass.states.async_all("person")]


def anyone_home(hass: Any, people: list[str]) -> bool:
    return any(getattr(hass.states.get(p), "state", None) == "home" for p in people)


def schedules(config: dict) -> list[tuple[str, dict]]:
    """Every robot schedule as (robot entity, schedule)."""
    out = []
    for entity, robot in (config.get("robots") or {}).items():
        for row in (robot or {}).get("schedules") or []:
            if isinstance(row, dict) and row.get("enabled", True):
                out.append((entity, row))
    return out


def due(config: dict, now: datetime) -> list[tuple[str, dict]]:
    """Timed schedules for this minute. `days` are 0 = Monday … 6 = Sunday; none means every day."""
    hhmm = now.strftime("%H:%M")
    return [
        (entity, row)
        for entity, row in schedules(config)
        if row.get("trigger", "time") == "time" and row.get("time") == hhmm and (not row.get("days") or now.weekday() in row["days"])
    ]


def robot_call(config: dict, entity: str, row: dict) -> tuple[str, str, dict]:
    """The service call for one run: the chosen rooms by the robot's own room numbers, or the whole house."""
    mapping = ((config.get("robots") or {}).get(entity) or {}).get("segments") or {}
    segments = [mapping[r] for r in row.get("rooms") or [] if isinstance(mapping.get(r), int)]
    if segments:
        repeat = row.get("repeat", 1) if row.get("repeat") in (1, 2, 3) else 1
        return "vacuum", "send_command", {"entity_id": entity, "command": "app_segment_clean", "params": [{"segments": segments, "repeat": repeat}]}
    return "vacuum", "start", {"entity_id": entity}


def person_sensor(hass: Any, camera: str) -> str | None:
    """Frigate's "someone is here" sensor for a camera: binary_sensor.<camera>_person_occupancy."""
    sensor = f"binary_sensor.{camera.split('.', 1)[1]}_person_occupancy"
    return sensor if hass.states.get(sensor) is not None else None


def alert_payload(hass: Any, camera: str) -> dict:
    """The phone notification: who is where, the camera's picture, and a button to the door view."""
    state = hass.states.get(camera)
    name = (getattr(state, "attributes", None) or {}).get("friendly_name") or camera
    url = f"{PANEL_PATH}?door=1"
    return {
        "title": "SmartNest",
        "message": f"في حدا عند {name}",
        "data": {
            "image": f"/api/camera_proxy/{camera}",
            "entity_id": camera,
            "url": url,
            "clickAction": url,
            "tag": f"smartnest-{camera}",
            "actions": [{"action": "URI", "title": "شوف الباب", "uri": url}],
        },
    }


class HomeWatch:
    def __init__(self, hass: Any, platform: Any) -> None:
        self.hass = hass
        self.platform = platform
        self.cancels: list[Any] = []
        self.last_away: dict[str, str] = {}
        self.last_alert: dict[str, float] = {}

    @property
    def config(self) -> dict:
        from .const import DOMAIN
        return self.hass.data.get(DOMAIN, {}).get("config") or {}

    def start(self) -> None:
        from homeassistant.const import EVENT_STATE_CHANGED
        from homeassistant.helpers.event import async_track_time_change
        if self.cancels:
            return
        self.cancels.append(async_track_time_change(self.hass, self._minute, second=0))
        self.cancels.append(self.hass.bus.async_listen(EVENT_STATE_CHANGED, self._state))

    def stop(self) -> None:
        for cancel in self.cancels:
            cancel()
        self.cancels.clear()

    async def _minute(self, now: datetime) -> None:
        from homeassistant.util import dt as dt_util
        local = dt_util.as_local(now) if now.tzinfo else now
        for entity, row in due(self.config, local):
            await self.run_robot(entity, row)

    async def run_robot(self, entity: str, row: dict) -> bool:
        """Sends the robot; skipped when it's offline or already busy, so a schedule never interrupts a clean."""
        state = getattr(self.hass.states.get(entity), "state", None)
        if state is None or state in BUSY:
            return False
        domain, service, data = robot_call(self.config, entity, row)
        try:
            await self.hass.services.async_call(domain, service, data, blocking=False)
            note = getattr(self.platform, "note_robot_run", None)
            if note:
                note(domain, service, data)
            await self.platform.audit("smartnest_schedule", domain, service, [entity], True)
            return True
        except Exception:
            _LOGGER.warning("SmartNest robot schedule could not start %s", entity)
            return False

    async def _state(self, event: Any) -> None:
        entity = event.data.get("entity_id")
        old, new = event.data.get("old_state"), event.data.get("new_state")
        before, after = getattr(old, "state", None), getattr(new, "state", None)
        if not isinstance(entity, str) or before == after:
            return
        config = self.config
        door = config.get("door") or {}
        try:
            if entity.startswith("person."):
                await self._people_changed(entity, before, after)
            if entity == door.get("doorbell") and self._rang(entity, before, after):
                await self.platform.log_door("ring", None, entity)
            if after == "on" and before == "off":
                await self._maybe_alert(entity, door)
        except Exception:
            _LOGGER.warning("SmartNest home watch could not handle %s", entity)

    @staticmethod
    def _rang(entity: str, before: Any, after: Any) -> bool:
        # A binary sensor rings by turning on; an event entity by getting a new timestamp.
        if entity.startswith("event."):
            return after not in (None, "unavailable", "unknown") and before is not None
        return after == "on" and before == "off"

    async def _people_changed(self, entity: str, before: Any, after: Any) -> None:
        people = family(self.hass, self.config)
        if entity not in people or before != "home" or after == "home" or anyone_home(self.hass, people):
            return
        today = datetime.now().strftime("%Y-%m-%d")
        for robot, row in schedules(self.config):
            if row.get("trigger") != "away":
                continue
            key = f"{robot}:{row.get('id')}"
            if self.last_away.get(key) == today:
                continue
            if await self.run_robot(robot, row):
                self.last_away[key] = today

    async def _maybe_alert(self, entity: str, door: dict) -> None:
        notify = door.get("notify") or {}
        targets = [t for t in notify.get("targets") or [] if isinstance(t, str)]
        cameras = [c for c in notify.get("cameras") or [] if isinstance(c, str)]
        if not targets or not cameras:
            return
        camera = next((c for c in cameras if person_sensor(self.hass, c) == entity), None)
        if camera is None:
            return
        now = time.monotonic()
        if now - self.last_alert.get(camera, -ALERT_COOLDOWN) < ALERT_COOLDOWN:
            return
        self.last_alert[camera] = now
        payload = alert_payload(self.hass, camera)
        for target in targets:
            service = target.split(".", 1)[1] if target.startswith("notify.") else target
            try:
                await self.hass.services.async_call("notify", service, payload, blocking=False)
            except Exception:
                _LOGGER.warning("SmartNest could not send a camera alert to %s", service)
