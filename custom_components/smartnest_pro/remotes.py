"""Learned IR/RF remote buttons, for the Remotes page: the command names only, never the codes.

Integrations that learn codes with remote.learn_command keep them in Home Assistant's storage folder:

- Tuya Local: ``.storage/tuya_local_remote_<device id>_codes``; its remote entity's unique_id is
  ``<device id>-remote`` (``-remote_<name>`` when the entity has its own name).
- Broadlink: ``.storage/broadlink_remote_<config entry unique_id>_codes``; the remote entity's unique_id is that
  same value (the MAC address in lower-case hex).

Each file holds ``{"version": 1, "key": ..., "data": {"<device>": {"<command>": "<code>" or ["<code>", ...]}}}``.
The files are read directly, not through ``helpers.storage.Store``: Home Assistant's store manager notes at startup
which files exist, so a file written later (the first learned button) would read as missing through Store.

Home Assistant imports stay inside functions: the tests load this file without Home Assistant installed.
"""
from __future__ import annotations

import json
import logging
import os
import re
from typing import Any

from .platform import entity_allowed

_LOGGER = logging.getLogger(__name__)

STORAGE_DIR = ".storage"
# One code file larger than this is skipped. RF codes are long, but a few hundred of them stay well under it.
MAX_FILE_BYTES = 4 * 1024 * 1024
MAX_REMOTES = 50
MAX_DEVICES = 100
MAX_COMMANDS = 500
MAX_NAME = 100

# File name -> (integration, the part that matches the remote entity).
FILES = {
    "tuya_local": re.compile(r"^tuya_local_remote_(.+)_codes$"),
    "broadlink": re.compile(r"^broadlink_remote_(.+)_codes$"),
}
TUYA_UNIQUE_ID = re.compile(r"^(.+)-remote(?:_[a-z0-9_]+)?$")


def store_id(platform: str | None, unique_id: Any) -> str | None:
    """The part of a code file's name that belongs to this remote entity, or None for other integrations."""
    if not isinstance(unique_id, str) or not unique_id:
        return None
    if platform == "tuya_local":
        match = TUYA_UNIQUE_ID.fullmatch(unique_id)
        return match.group(1) if match else None
    if platform == "broadlink":
        return unique_id
    return None


def code_files(folder: str) -> dict[tuple[str, str], str]:
    """Every code file in the storage folder as (integration, id) -> file name. Flags files never match."""
    try:
        names = os.listdir(folder)
    except OSError:
        return {}
    found: dict[tuple[str, str], str] = {}
    for name in names:
        for platform, pattern in FILES.items():
            match = pattern.fullmatch(name)
            if match:
                found[(platform, match.group(1))] = name
    return found


def read_commands(path: str) -> dict[str, list[str]] | None:
    """The devices in one code file and their command names. None when the file can't be read or isn't one."""
    try:
        if os.path.getsize(path) > MAX_FILE_BYTES:
            return None
        with open(path, encoding="utf-8") as handle:
            stored = json.load(handle)
    except (OSError, ValueError):
        return None
    data = stored.get("data") if isinstance(stored, dict) else None
    if not isinstance(data, dict):
        return None
    devices: dict[str, list[str]] = {}
    for device, commands in data.items():
        if len(devices) >= MAX_DEVICES:
            break
        if not isinstance(device, str) or not device or len(device) > MAX_NAME or not isinstance(commands, dict):
            continue
        names = [
            command
            for command, code in commands.items()
            if isinstance(command, str) and command and len(command) <= MAX_NAME and isinstance(code, (str, list))
        ][:MAX_COMMANDS]
        if names:
            devices[device] = names
    return devices


def read_all(folder: str, wanted: list[tuple[str, str, str]]) -> dict[str, dict[str, list[str]]]:
    """Runs in the executor: one listing of the folder, then only the files of the wanted remotes."""
    files = code_files(folder)
    result: dict[str, dict[str, list[str]]] = {}
    for entity_id, platform, identifier in wanted:
        name = files.get((platform, identifier))
        if name is None:
            continue
        devices = read_commands(os.path.join(folder, name))
        if devices is None:
            _LOGGER.debug("SmartNest skipped the remote code file of %s", entity_id)
            continue
        result[entity_id] = devices
    return result


async def async_list_remotes(hass: Any, config: dict | None, user: Any) -> list[dict]:
    """The remote entities this user may see, each with its learned devices and their command names."""
    from homeassistant.helpers import entity_registry as er

    registry = er.async_get(hass)
    remotes: list[dict] = []
    wanted: list[tuple[str, str, str]] = []
    for entity_id in sorted(hass.states.async_entity_ids("remote")):
        if len(remotes) >= MAX_REMOTES:
            break
        if not entity_allowed(hass, config, user, entity_id):
            continue
        entry = registry.async_get(entity_id)
        platform = getattr(entry, "platform", None)
        identifier = store_id(platform, getattr(entry, "unique_id", None))
        remotes.append({"entity_id": entity_id, "platform": platform, "devices": {}})
        if identifier:
            wanted.append((entity_id, platform, identifier))
    if wanted:
        found = await hass.async_add_executor_job(read_all, hass.config.path(STORAGE_DIR), wanted)
        for remote in remotes:
            remote["devices"] = found.get(remote["entity_id"], {})
    return remotes
