// Which entities a game console's popup shows. Kept free of lit and three.js so it can be tested on its own.
import type { GameLinks, Hass, PlanFurniture } from "../types";

const TROPHY = /^sensor\.(.+)_trophy_level$/;

/**
 * The console's links: what the piece's `game` settings name, and for the rest what this home has. The activity
 * sensor sits beside a PS5-MQTT power switch (switch.<id>_power, sensor.<id>_activity); the PlayStation Network
 * integration names its sensors after the account (sensor.<account>_trophy_level and so on). Only entities that
 * exist come back, so a home without them gets a popup without those parts.
 */
export function consoleLinks(hass: Pick<Hass, "states">, piece: Pick<PlanFurniture, "entity" | "game">): GameLinks {
  const set = piece.game ?? {};
  const power = piece.entity ?? "";
  const mqtt = /^switch\.(.+)_power$/.exec(power)?.[1];
  const account = Object.keys(hass.states)
    .map((id) => TROPHY.exec(id)?.[1])
    .find((a): a is string => !!a);
  const psn = (kind: "sensor" | "image", name: string) => (account ? `${kind}.${account}_${name}` : undefined);
  const found: GameLinks = {
    activity: mqtt ? `sensor.${mqtt}_activity` : undefined,
    title: psn("sensor", "now_playing"),
    art: psn("image", "now_playing"),
    level: psn("sensor", "trophy_level"),
    next: psn("sensor", "next_level"),
    platinum: psn("sensor", "platinum_trophies"),
    gold: psn("sensor", "gold_trophies"),
    silver: psn("sensor", "silver_trophies"),
    bronze: psn("sensor", "bronze_trophies"),
  };
  const out: GameLinks = {};
  const keys: (keyof GameLinks)[] = ["activity", "play", "title", "art", "level", "next", "platinum", "gold", "silver", "bronze", "today", "week"];
  for (const k of keys) {
    const id = set[k] ?? found[k];
    if (id && hass.states[id]) out[k] = id;
  }
  return out;
}

/** Awake, in rest, or off: the activity sensor's `power` when there is one, else the power entity's own state. */
export function consoleState(hass: Pick<Hass, "states">, power: string | undefined, activity: string | undefined): "awake" | "rest" | "off" {
  const p = activity ? String(hass.states[activity]?.attributes.power ?? "").toUpperCase() : "";
  if (p === "AWAKE") return "awake";
  if (p === "STANDBY") return "rest";
  const s = power ? hass.states[power]?.state : undefined;
  return s === "on" || s === "playing" || s === "idle" || s === "paused" ? "awake" : "off";
}

/** A known value: not missing, unknown, unavailable or empty. */
export const known = (hass: Pick<Hass, "states">, id: string | undefined): boolean => {
  const s = id ? hass.states[id]?.state : undefined;
  return s !== undefined && s !== "" && s !== "unknown" && s !== "unavailable" && s !== "None";
};

/** Hours as the popup shows them: minutes under an hour, one decimal above. */
export function playTime(hours: number): { n: string; unit: "h" | "min" } {
  if (!Number.isFinite(hours) || hours < 0) return { n: "0", unit: "min" };
  if (hours < 1) return { n: String(Math.round(hours * 60)), unit: "min" };
  return { n: (Math.round(hours * 10) / 10).toString(), unit: "h" };
}
