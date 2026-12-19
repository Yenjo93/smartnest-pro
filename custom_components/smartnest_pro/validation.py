"""Validate saved/imported layouts before replacing the active dashboard."""
from __future__ import annotations

import math
import re
from typing import Any

# How a card on the Remotes page looks (its icon).
REMOTE_KINDS = ("remote", "speaker", "tv", "ac", "fan", "light", "projector")
# Remotes whose buttons come from their integration instead of learned codes; such a card has no learned device.
REMOTE_PRESETS = ("apple_tv",)


def validate_config(config: Any) -> None:
    """Accept legacy version-one layouts; reject incompatible or unsafe shapes.

    Unknown optional fields remain forward-compatible within schema version one.
    No normalization is performed here: a malformed import must not silently
    replace a good layout with an empty/default one.
    """
    def fail(detail: str) -> None:
        raise ValueError(detail)

    def number(value: Any, label: str, *, positive: bool = False) -> None:
        if type(value) not in (int, float) or not math.isfinite(value) or abs(value) > 1e9 or (positive and value <= 0):
            fail(f"Invalid {label}")

    def text(value: Any, label: str) -> None:
        if not isinstance(value, str) or len(value) > 10000:
            fail(f"Invalid {label}")

    def strings(value: Any, label: str) -> None:
        if not isinstance(value, list) or len(value) > 10000 or any(not isinstance(item, str) for item in value):
            fail(f"Invalid {label}")

    def tree(value: Any, depth: int = 0) -> None:
        if depth > 30:
            fail("Layout nesting is too deep")
        if value is None or type(value) in (str, bool, int):
            return
        if type(value) is float:
            if not math.isfinite(value):
                fail("Layout contains a non-finite number")
            return
        if isinstance(value, list):
            if len(value) > 20000:
                fail("Layout list is too large")
            for item in value:
                tree(item, depth + 1)
            return
        if isinstance(value, dict):
            if len(value) > 20000 or any(not isinstance(key, str) for key in value):
                fail("Invalid layout object")
            for item in value.values():
                tree(item, depth + 1)
            return
        fail("Layout contains an unsupported value")

    if not isinstance(config, dict):
        fail("Layout must be an object")
    tree(config)
    version = config.get("version", 1)
    if type(version) is not int or version != 1:
        fail("Unsupported layout version; export a compatible version-one backup")
    if not isinstance(config.get("settings"), dict) or not isinstance(config.get("hero"), dict):
        fail("Layout requires settings and hero objects")
    for key in ("home", "rooms", "pages", "names", "robots", "experience", "access", "door"):
        if key in config and not isinstance(config[key], dict):
            fail(f"Invalid {key} settings")
    aliases = config.get("aliases", {})
    if not isinstance(aliases, dict) or len(aliases) > 10000:
        fail("Invalid entity aliases")
    for identifier, values in aliases.items():
        if not re.fullmatch(r"[a-z_][a-z0-9_]*\.[a-z0-9_]+", identifier) or not isinstance(values, list) or len(values) > 8:
            fail("Invalid entity aliases")
        if any(not isinstance(value, str) or not value.strip() or len(value) > 60 for value in values):
            fail("Aliases must be up to eight non-empty strings of at most 60 characters")
    family = config["settings"].get("family")
    if family is not None:
        strings(family, "family members")
    for robot in config.get("robots", {}).values():
        if not isinstance(robot, dict):
            fail("Invalid robot settings")
        rows = robot.get("schedules", [])
        if not isinstance(rows, list) or len(rows) > 20:
            fail("Invalid robot schedules")
        for row in rows:
            if not isinstance(row, dict) or row.get("trigger", "time") not in ("time", "away"):
                fail("Invalid robot schedule")
            if row.get("trigger", "time") == "time" and not (isinstance(row.get("time"), str) and re.fullmatch(r"([01]\d|2[0-3]):[0-5]\d", row["time"])):
                fail("Robot schedule needs a time like 09:30")
            days = row.get("days", [])
            if not isinstance(days, list) or any(type(d) is not int or not 0 <= d <= 6 for d in days):
                fail("Invalid robot schedule days")
            strings(row.get("rooms", []), "robot schedule rooms")
            if row.get("repeat", 1) not in (1, 2, 3):
                fail("Invalid robot schedule passes")
    if "opens" in config.get("door", {}):
        strings(config["door"]["opens"], "door open actions")
    notify = config.get("door", {}).get("notify")
    if notify is not None:
        if not isinstance(notify, dict):
            fail("Invalid phone alerts")
        strings(notify.get("targets", []), "phone alert targets")
        strings(notify.get("cameras", []), "phone alert cameras")
    experience = config.get("experience", {})
    if "critical_entities" in experience:
        strings(experience["critical_entities"], "critical entities")
        if len(experience["critical_entities"]) > 1000 or any(not re.fullmatch(r"[a-z_][a-z0-9_]*\.[a-z0-9_]+", identifier) for identifier in experience["critical_entities"]):
            fail("Invalid critical entities")
    if "tariff_schedule" in experience:
        schedule = experience["tariff_schedule"]
        if not isinstance(schedule, list) or len(schedule) > 24:
            fail("Invalid tariff schedule")
        covered = set()
        for slot in schedule:
            if not isinstance(slot, dict):
                fail("Invalid tariff period")
            start, end = slot.get("start"), slot.get("end")
            def hour(value):
                if isinstance(value, str) and re.fullmatch(r"(?:[01]\d|2[0-3]):00", value):
                    return int(value[:2])
                return 24 if value == "24:00" else None
            first, last = hour(start), hour(end)
            if first is None or last is None or first == 24 or first == last:
                fail("Tariff periods must use distinct whole-hour boundaries")
            number(slot.get("rate"), "tariff rate")
            if slot["rate"] < 0:
                fail("Tariff rate cannot be negative")
            length = (last - first + 24) % 24 or 24
            for index in range(length):
                current = (first + index) % 24
                if current in covered:
                    fail("Tariff periods cannot overlap")
                covered.add(current)
    if "maintenance" in experience:
        tasks = experience["maintenance"]
        if not isinstance(tasks, list) or len(tasks) > 1000:
            fail("Invalid maintenance tasks")
        for task in tasks:
            if not isinstance(task, dict):
                fail("Invalid maintenance task")
            if "usage_entity" in task:
                identifier = task["usage_entity"]
                if not isinstance(identifier, str) or not re.fullmatch(r"[a-z_][a-z0-9_]*\.[a-z0-9_]+", identifier):
                    fail("Invalid maintenance usage entity")
            if "usage_interval" in task:
                number(task["usage_interval"], "maintenance usage interval", positive=True)
            if "usage_baseline" in task:
                number(task["usage_baseline"], "maintenance usage baseline")
    for field in ("devices", "scenes"):
        if field in config.get("home", {}):
            strings(config["home"][field], f"home {field}")
    if "pins" in config["hero"]:
        if not isinstance(config["hero"]["pins"], list):
            fail("Invalid image markers")
        for pin in config["hero"]["pins"]:
            if not isinstance(pin, dict):
                fail("Invalid image marker")
            for key in ("x", "y"):
                number(pin.get(key), "image marker position")
    for room in config.get("rooms", {}).values():
        if not isinstance(room, dict):
            fail("Invalid room settings")
    for page in config.get("pages", {}).values():
        if not isinstance(page, dict):
            fail("Invalid page settings")
        if "hidden" in page:
            strings(page["hidden"], "hidden page devices")
        if "order" in page:
            strings(page["order"], "page order")
        # "My page" (pages.custom): its name and sections of entities.
        if "title" in page and page["title"] is not None and (not isinstance(page["title"], str) or len(page["title"]) > 80):
            fail("Invalid page title")
        if "sections" in page:
            if not isinstance(page["sections"], list) or len(page["sections"]) > 40:
                fail("Invalid page sections")
            for section in page["sections"]:
                if not isinstance(section, dict) or section.get("kind", "tiles") not in ("tiles", "list", "night_check"):
                    fail("Invalid page section")
                text(section.get("id", ""), "page section id")
                text(section.get("title") or "", "page section title")
                if len(section.get("title") or "") > 200:
                    fail("Invalid page section title")
                strings(section.get("entities", []), "page section items")
                if len(section.get("entities", [])) > 200:
                    fail("Invalid page section items")
        # The Remotes page (pages.remotes): one card per learned device of a remote entity, or per preset remote
        # (an Apple TV), with its own button names, the buttons it leaves out, and for a preset the card whose
        # volume buttons it uses.
        if "remotes" in page:
            if not isinstance(page["remotes"], list) or len(page["remotes"]) > 40:
                fail("Invalid remotes")
            remote_ids = set()
            for remote in page["remotes"]:
                if not isinstance(remote, dict):
                    fail("Invalid remote")
                identifier = remote.get("id")
                if not isinstance(identifier, str) or not 0 < len(identifier) <= 40 or identifier in remote_ids:
                    fail("Remote identifiers must be unique")
                remote_ids.add(identifier)
                if not isinstance(remote.get("name", ""), str) or len(remote.get("name", "")) > 80:
                    fail("Invalid remote name")
                if not isinstance(remote.get("entity"), str) or not re.fullmatch(r"remote\.[a-z0-9_]+", remote["entity"]):
                    fail("Invalid remote entity")
                preset = remote.get("preset")
                if preset is not None and (not isinstance(preset, str) or preset not in REMOTE_PRESETS):
                    fail("Invalid remote preset")
                if (preset is None or "device" in remote) and (not isinstance(remote.get("device"), str) or not 0 < len(remote["device"]) <= 100):
                    fail("Invalid remote device")
                volume = remote.get("volume")
                if volume is not None and (not isinstance(volume, str) or not 0 < len(volume) <= 40):
                    fail("Invalid remote volume card")
                if remote.get("kind", "remote") not in REMOTE_KINDS:
                    fail("Invalid remote kind")
                labels = remote.get("labels", {})
                if not isinstance(labels, dict) or len(labels) > 500 or any(len(command) > 100 or not isinstance(label, str) or len(label) > 80 for command, label in labels.items()):
                    fail("Invalid remote button names")
                hidden = remote.get("hidden", [])
                strings(hidden, "hidden remote buttons")
                if len(hidden) > 500 or any(len(command) > 100 for command in hidden):
                    fail("Invalid hidden remote buttons")
    if "plan" not in config:
        return
    plan = config["plan"]
    if not isinstance(plan, dict) or not isinstance(plan.get("floors", []), list) or len(plan.get("floors", [])) > 64:
        fail("Invalid plan floors")
    if "hidden" in plan:
        strings(plan["hidden"], "hidden plan devices")
    if not isinstance(plan.get("devices", {}), dict):
        fail("Invalid plan devices")
    for marker in plan.get("devices", {}).values():
        if not isinstance(marker, dict):
            fail("Invalid plan device position")
        text(marker.get("floor"), "plan device floor")
        for key in ("x", "y"):
            number(marker.get(key), "plan device position")
    floor_ids = set()
    for floor in plan.get("floors", []):
        if not isinstance(floor, dict):
            fail("Invalid floor")
        identifier = floor.get("id")
        text(identifier, "floor identifier")
        if not identifier or identifier in floor_ids:
            fail("Floor identifiers must be unique")
        floor_ids.add(identifier)
        if "name" in floor:
            text(floor["name"], "floor name")
        if "wallHeight" in floor:
            number(floor["wallHeight"], "wall height", positive=True)
        for key in ("rooms", "doors", "walls", "furniture"):
            items = floor.get(key, [])
            if not isinstance(items, list) or len(items) > 5000:
                fail(f"Invalid floor {key}")
            identifiers = set()
            for item in items:
                if not isinstance(item, dict):
                    fail(f"Invalid {key} entry")
                identifier = item.get("id")
                text(identifier, f"{key} identifier")
                if not identifier or identifier in identifiers:
                    fail(f"Duplicate or empty {key} identifier")
                identifiers.add(identifier)
                coords = ("x", "y", "w", "h") if key == "rooms" else ("x1", "y1", "x2", "y2") if key == "walls" else ("x", "y", "rot") if key == "furniture" else ()
                for name in coords:
                    number(item.get(name), f"{key} {name}", positive=name in ("w", "h"))
                if key == "furniture":
                    text(item.get("type"), "furniture type")
                if key == "doors":
                    number(item.get("width"), "door width", positive=True)
                    if "x" in item or "y" in item:
                        number(item.get("x"), "door position")
                        number(item.get("y"), "door position")
                    elif item.get("axis") not in ("h", "v"):
                        fail("Invalid legacy door axis")
                    else:
                        number(item.get("line"), "legacy door line")
                        number(item.get("at"), "legacy door position")
                if "pts" in item:
                    points = item["pts"]
                    if not isinstance(points, list) or not 3 <= len(points) <= 5000:
                        fail("Invalid room polygon")
                    for point in points:
                        if not isinstance(point, dict):
                            fail("Invalid polygon point")
                        number(point.get("x"), "polygon position")
                        number(point.get("y"), "polygon position")
        if "underlay" in floor:
            underlay = floor["underlay"]
            if not isinstance(underlay, dict):
                fail("Invalid plan image")
            text(underlay.get("url"), "plan image URL")
            for key in ("x", "y", "width", "opacity"):
                number(underlay.get(key), f"plan image {key}", positive=key == "width")
        if "model" in floor and floor["model"] is not None:
            model = floor["model"]
            if not isinstance(model, dict):
                fail("Invalid floor model")
            for key in ("glb", "colour", "base"):
                text(model.get(key), f"floor model {key}")
            packs = model.get("packs")
            if not isinstance(packs, list) or len(packs) > 8:
                fail("Invalid floor model light pictures")
            for item in packs:
                text(item, "floor model light picture")
            number(model.get("range"), "floor model range", positive=True)
            if model.get("exposure") is not None:
                number(model["exposure"], "floor model exposure", positive=True)
            channels = model.get("channels")
            if not isinstance(channels, list) or len(channels) > len(packs) * 4:
                fail("Invalid floor model lights")
            for channel in channels:
                if not isinstance(channel, dict):
                    fail("Invalid floor model light")
                text(channel.get("entity"), "floor model light entity")
                color = channel.get("color")
                if not isinstance(color, list) or len(color) != 3:
                    fail("Invalid floor model light colour")
                for part in color:
                    number(part, "floor model light colour")
            for key in ("windows", "uppers"):
                if not isinstance(model.get(key, []), list) or len(model.get(key, [])) > 64:
                    fail(f"Invalid floor model {key}")
            if model.get("day") is not None:
                day = model["day"]
                if not isinstance(day, dict) or not isinstance(day.get("packs"), list) or len(day["packs"]) > 8:
                    fail("Invalid floor model daylight")
                for item in day["packs"]:
                    text(item, "floor model daylight picture")
                if day.get("gain") is not None:
                    number(day["gain"], "floor model daylight gain", positive=True)
            if "enabled" in model and model["enabled"] is not None and type(model["enabled"]) is not bool:
                fail("Invalid floor model enabled flag")
        if "photo" in floor and floor["photo"] is not None:
            photo = floor["photo"]
            if not isinstance(photo, dict):
                fail("Invalid floor photo")
            for key in ("day", "night_off", "night_on"):
                if key in photo and photo[key] is not None:
                    text(photo[key], f"floor photo {key}")
            for key in ("aspect", "scaleV"):
                if key in photo and photo[key] is not None:
                    number(photo[key], f"floor photo {key}", positive=True)
            for key in ("u0", "v0"):
                if key in photo and photo[key] is not None:
                    number(photo[key], f"floor photo {key}")
            if "enabled" in photo and photo["enabled"] is not None and type(photo["enabled"]) is not bool:
                fail("Invalid floor photo enabled flag")
