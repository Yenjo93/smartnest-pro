// The Remotes page: one card per learned device of an IR/RF remote (Broadlink, Tuya Local), kept in the layout under
// pages.remotes. Its buttons are the command names learned in Home Assistant, which the server reads for each screen
// (smartnest_pro/remotes/list, names only). A tap sends remote.send_command through the panel's action path.
// Preset remotes (an Apple TV) have fixed buttons instead: a Siri-remote card with a clickpad, now playing and apps.
import { LitElement, css, html, nothing, type TemplateResult } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { repeat } from "lit/directives/repeat.js";
import {
  mdiAirConditioner,
  mdiApps,
  mdiArrowDown,
  mdiArrowULeftTop,
  mdiArrowUp,
  mdiAudioInputStereoMinijack,
  mdiChevronDown,
  mdiChevronLeft,
  mdiChevronRight,
  mdiChevronUp,
  mdiCog,
  mdiCogOutline,
  mdiDelete,
  mdiExitToApp,
  mdiFan,
  mdiFastForward,
  mdiFastForward10,
  mdiGestureTapButton,
  mdiHomeOutline,
  mdiImport,
  mdiInformationOutline,
  mdiLightbulbOutline,
  mdiMagnify,
  mdiMenu,
  mdiMinus,
  mdiNumeric1BoxOutline,
  mdiNumeric2BoxOutline,
  mdiNumeric3BoxOutline,
  mdiNumeric4BoxOutline,
  mdiNumeric5BoxOutline,
  mdiNumeric6BoxOutline,
  mdiNumeric7BoxOutline,
  mdiNumeric8BoxOutline,
  mdiNumeric9BoxOutline,
  mdiNumeric9PlusBoxOutline,
  mdiPause,
  mdiPlay,
  mdiPlayPause,
  mdiPlus,
  mdiPower,
  mdiPowerOff,
  mdiPowerOn,
  mdiProjector,
  mdiRecord,
  mdiRemoteTv,
  mdiRewind,
  mdiRewind10,
  mdiSkipNext,
  mdiSkipPrevious,
  mdiSpeaker,
  mdiStop,
  mdiSurroundSound,
  mdiTelevision,
  mdiTelevisionGuide,
  mdiTelevisionPlay,
  mdiTuneVertical,
  mdiVideoInputHdmi,
  mdiVolumeMinus,
  mdiVolumeOff,
  mdiVolumePlus,
  mdiWaveform,
} from "@mdi/js";
import type { Ctx } from "../ctx";
import type { Key } from "../i18n";
import type { Hass, LearnedRemoteCard, PresetRemoteCard, ProConfig, RemoteCard, RemoteKind, RemotePreset } from "../types";
import { shared } from "../styles";
import { icon } from "../ui/icon";
import { nameOf, siblings } from "../ha";
import { selectField, textField } from "../ui/fields";
import { noMenu, onHold } from "../ui/hold";
import { newId } from "../config";
import { searchText } from "../experience";
import { pageHead, pageStyles } from "./page";

export const REMOTES_PAGE = "remotes";

/** What the server found on one remote entity: its learned devices and their command names. */
export interface RemoteInfo {
  entity_id: string;
  platform: string | null;
  devices: Record<string, string[]>;
}

const KINDS: RemoteKind[] = ["remote", "speaker", "tv", "ac", "fan", "light", "projector"];
const KIND_ICONS: Record<RemoteKind, string> = {
  remote: mdiRemoteTv,
  speaker: mdiSpeaker,
  tv: mdiTelevision,
  ac: mdiAirConditioner,
  fan: mdiFan,
  light: mdiLightbulbOutline,
  projector: mdiProjector,
};

/** Holding volume repeats it: the first repeat after a short pause, then about every 350 ms, for at most ~10 s. */
const FIRST_REPEAT_MS = 500;
const REPEAT_MS = 350;
const MAX_SENDS = 30;
/** Presses in line, the one being sent included; more are dropped. */
const MAX_WAITING = 5;

/** Remotes with fixed buttons, by preset: their name when the card has none. A Samsung or Android TV joins here. */
const PRESETS: Record<RemotePreset, { name: string }> = {
  apple_tv: { name: "Apple TV" },
};
const isPreset = (v: unknown): v is RemotePreset => typeof v === "string" && Object.prototype.hasOwnProperty.call(PRESETS, v);

/** The remotes as saved, cleaned: a hand-edited layout never breaks the page. */
export function remoteCards(config: ProConfig): RemoteCard[] {
  const raw = config.pages[REMOTES_PAGE]?.remotes;
  if (!Array.isArray(raw)) return [];
  return raw
    .filter(
      (r) =>
        r && typeof r === "object" && typeof r.entity === "string" && r.entity.startsWith("remote.") && (isPreset(r.preset) || (typeof r.device === "string" && !!r.device)),
    )
    .slice(0, 40)
    .map((r): RemoteCard => {
      const common = {
        name: typeof r.name === "string" ? r.name.slice(0, 80) : "",
        entity: r.entity,
        labels:
          r.labels && typeof r.labels === "object" && !Array.isArray(r.labels)
            ? Object.fromEntries(Object.entries(r.labels).filter((e): e is [string, string] => typeof e[1] === "string" && !!e[1].trim()))
            : {},
        hidden: Array.isArray(r.hidden) ? r.hidden.filter((c): c is string => typeof c === "string") : [],
      };
      if (isPreset(r.preset))
        return {
          id: typeof r.id === "string" && r.id ? r.id : `${r.entity}:${r.preset}`,
          ...common,
          preset: r.preset,
          kind: KINDS.includes(r.kind as RemoteKind) ? r.kind : "tv",
          ...(typeof r.volume === "string" && r.volume ? { volume: r.volume } : {}),
        };
      return {
        id: typeof r.id === "string" && r.id ? r.id : `${r.entity}:${r.device}`,
        ...common,
        device: r.device as string,
        kind: KINDS.includes(r.kind as RemoteKind) ? r.kind : "remote",
      };
    });
}

/** "speakers" → "Speakers", "living_room_tv" → "Living room tv". */
const pretty = (name: string) => {
  const s = name.replace(/[_-]+/g, " ").trim();
  return s ? s[0].toLocaleUpperCase() + s.slice(1) : name;
};

const cardName = (r: RemoteCard) => r.name.trim() || (r.preset ? PRESETS[r.preset].name : pretty(r.device));

/** A first guess at the icon from the learned device's name. */
const guessKind = (device: string): RemoteKind =>
  /speak|sound|audio|amp|z906|سماع/i.test(device)
    ? "speaker"
    : /proj/i.test(device)
      ? "projector"
      : /\btv\b|tele|تلفز/i.test(device.replace(/_/g, " "))
        ? "tv"
        : /\bac\b|air|aircon|مكي/i.test(device.replace(/_/g, " "))
          ? "ac"
          : /fan|مروح/i.test(device)
            ? "fan"
            : /light|lamp|ضو/i.test(device)
              ? "light"
              : "remote";

type Group = "top" | "volume" | "channel" | "dpad" | "nav" | "media" | "inputs" | "digits" | "more";
interface Button {
  /** The command as learned, sent as is. */
  command: string;
  /** Its usual name, for matching ("VolumeUp", "vol+" → "volume_up"). */
  norm: string;
  label: string;
  icon?: string;
  group: Group;
}

/** Usual spellings of the same button. */
const ALIASES: Record<string, string> = {
  vol_up: "volume_up",
  vol_down: "volume_down",
  volume_plus: "volume_up",
  volume_minus: "volume_down",
  ch_up: "channel_up",
  ch_down: "channel_down",
  channel_plus: "channel_up",
  channel_minus: "channel_down",
  power_toggle: "power",
  on: "power_on",
  off: "power_off",
  turn_on: "power_on",
  turn_off: "power_off",
  source: "input",
  enter: "ok",
  select: "ok",
  return: "back",
  prev: "previous",
  skip_previous: "previous",
  skip_next: "next",
  ff: "fast_forward",
  forward: "fast_forward",
  rew: "rewind",
  playpause: "play_pause",
  mute_toggle: "mute",
};

const KNOWN: Record<string, { key: Key; icon?: string; group: Group }> = {
  power: { key: "rc_power", icon: mdiPower, group: "top" },
  power_on: { key: "rc_power_on", icon: mdiPowerOn, group: "top" },
  power_off: { key: "rc_power_off", icon: mdiPowerOff, group: "top" },
  input: { key: "rc_input", icon: mdiImport, group: "top" },
  mute: { key: "rc_mute", icon: mdiVolumeOff, group: "top" },
  volume_up: { key: "rc_volume_up", icon: mdiVolumePlus, group: "volume" },
  volume_down: { key: "rc_volume_down", icon: mdiVolumeMinus, group: "volume" },
  channel_up: { key: "rc_channel_up", icon: mdiChevronUp, group: "channel" },
  channel_down: { key: "rc_channel_down", icon: mdiChevronDown, group: "channel" },
  up: { key: "rc_up", icon: mdiChevronUp, group: "dpad" },
  down: { key: "rc_down", icon: mdiChevronDown, group: "dpad" },
  left: { key: "rc_left", icon: mdiChevronLeft, group: "dpad" },
  right: { key: "rc_right", icon: mdiChevronRight, group: "dpad" },
  ok: { key: "rc_ok", group: "dpad" },
  back: { key: "rc_back", icon: mdiArrowULeftTop, group: "nav" },
  home: { key: "rc_home", icon: mdiHomeOutline, group: "nav" },
  menu: { key: "rc_menu", icon: mdiMenu, group: "nav" },
  info: { key: "rc_info", icon: mdiInformationOutline, group: "nav" },
  guide: { key: "rc_guide", icon: mdiTelevisionGuide, group: "nav" },
  exit: { key: "rc_exit", icon: mdiExitToApp, group: "nav" },
  settings: { key: "rc_settings", icon: mdiCogOutline, group: "nav" },
  previous: { key: "rc_previous", icon: mdiSkipPrevious, group: "media" },
  rewind: { key: "rc_rewind", icon: mdiRewind, group: "media" },
  play: { key: "rc_play", icon: mdiPlay, group: "media" },
  pause: { key: "rc_pause", icon: mdiPause, group: "media" },
  play_pause: { key: "rc_play_pause", icon: mdiPlayPause, group: "media" },
  stop: { key: "rc_stop", icon: mdiStop, group: "media" },
  record: { key: "rc_record", icon: mdiRecord, group: "media" },
  fast_forward: { key: "rc_fast_forward", icon: mdiFastForward, group: "media" },
  next: { key: "rc_next", icon: mdiSkipNext, group: "media" },
  aux: { key: "rc_aux", icon: mdiAudioInputStereoMinijack, group: "inputs" },
  tv_input: { key: "rc_tv_input", icon: mdiTelevision, group: "inputs" },
  level: { key: "rc_level", icon: mdiTuneVertical, group: "more" },
  effect: { key: "rc_effect", icon: mdiSurroundSound, group: "more" },
  test: { key: "rc_test", icon: mdiWaveform, group: "more" },
};
const NUMBERED = [mdiNumeric1BoxOutline, mdiNumeric2BoxOutline, mdiNumeric3BoxOutline, mdiNumeric4BoxOutline, mdiNumeric5BoxOutline, mdiNumeric6BoxOutline, mdiNumeric7BoxOutline, mdiNumeric8BoxOutline, mdiNumeric9BoxOutline];
/** The order media buttons sit in, as on a player: never mirrored in Arabic. */
const MEDIA_ORDER = ["previous", "rewind", "play", "play_pause", "pause", "stop", "record", "fast_forward", "next"];

const normalize = (command: string): string => {
  const n = command
    .trim()
    .replace(/([a-z0-9])([A-Z])/g, "$1_$2")
    .toLowerCase()
    .replace(/\+$/, "_up")
    .replace(/([a-z])-$/, "$1_down")
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
  return ALIASES[n] ?? n;
};

/** A command's place on the remote, its icon and its name: the card's own name first, then the usual one. */
function describe(c: Ctx, command: string, labels: Record<string, string> = {}): Button {
  const norm = normalize(command);
  const own = labels[command]?.trim();
  const known = KNOWN[norm];
  if (known) return { command, norm, label: own || c.t(known.key), icon: known.icon, group: known.group };
  const input = norm.match(/^input_?(\d{1,2})$/);
  if (input) {
    const n = Number(input[1]);
    return { command, norm, label: own || c.t("rc_input_n", { n }), icon: n >= 1 && n <= 9 ? NUMBERED[n - 1] : mdiNumeric9PlusBoxOutline, group: "inputs" };
  }
  const hdmi = norm.match(/^hdmi_?(\d{1,2})$/);
  if (hdmi) return { command, norm, label: own || c.t("rc_hdmi_n", { n: Number(hdmi[1]) }), icon: mdiVideoInputHdmi, group: "inputs" };
  const digit = norm.match(/^(?:num_?|number_?|digit_?|key_?)?(\d)$/);
  if (digit) return { command, norm: digit[1], label: own || digit[1], group: "digits" };
  return { command, norm, label: own || pretty(command), icon: mdiGestureTapButton, group: "more" };
}

const sleep = (ms: number) => new Promise((resolve) => window.setTimeout(resolve, ms));

/** One press on its way: the call, and the button on the page that lights up when it went through. */
interface Press {
  /** The card the button sits on: its IR window glows and the button lights. */
  card: string;
  /** Which button lights: the learned command, or a preset's button key. */
  key: string;
  label: string;
  domain: string;
  service: string;
  data: Record<string, unknown>;
  /** Runs once the press went through. */
  done?: () => void;
}

/** A learned button: remote.send_command with the card's device and the command as learned. */
const irPress = (r: LearnedRemoteCard, b: Button): Press => ({
  card: r.id,
  key: b.command,
  label: b.label,
  domain: "remote",
  service: "send_command",
  data: { entity_id: r.entity, device: r.device, command: b.command },
});

/**
 * The Apple TV's buttons, by the key `hidden` and `labels` keep, in the order the settings list them. Each sends the
 * Apple TV integration's remote.send_command of the same name, except power (sleep, wake up, or connect: see
 * atvPower), home held (home_hold, Control Center) and apps (media_player.select_source).
 */
type AtvKey =
  | "power"
  | "menu"
  | "home"
  | "up"
  | "down"
  | "left"
  | "right"
  | "select"
  | "play_pause"
  | "skip_backward"
  | "skip_forward"
  | "volume_up"
  | "volume_down"
  | "mute"
  | "apps";
const ATV: Record<AtvKey, { label: Key; icon: string }> = {
  power: { label: "rc_power", icon: mdiPower },
  menu: { label: "rc_back", icon: mdiArrowULeftTop },
  home: { label: "atv_home", icon: mdiTelevision },
  up: { label: "rc_up", icon: mdiChevronUp },
  down: { label: "rc_down", icon: mdiChevronDown },
  left: { label: "rc_left", icon: mdiChevronLeft },
  right: { label: "rc_right", icon: mdiChevronRight },
  select: { label: "atv_select", icon: mdiRecord },
  play_pause: { label: "rc_play_pause", icon: mdiPlayPause },
  skip_backward: { label: "atv_skip_back", icon: mdiRewind10 },
  skip_forward: { label: "atv_skip_forward", icon: mdiFastForward10 },
  volume_up: { label: "rc_volume_up", icon: mdiVolumePlus },
  volume_down: { label: "rc_volume_down", icon: mdiVolumeMinus },
  mute: { label: "rc_mute", icon: mdiVolumeOff },
  apps: { label: "atv_apps", icon: mdiApps },
};
const ATV_KEYS = Object.keys(ATV) as AtvKey[];
type PadZone = "up" | "down" | "left" | "right" | "select";
const ARROWS: PadZone[] = ["up", "down", "left", "right"];

/** The clickpad: a hold on its ring repeats after this long; a slide this far is a swipe, one arrow per step. */
const PAD_HOLD_MS = 420;
const SWIPE_PX = 34;
/** The select button's share of the pad's width: inside it a tap selects, outside it the ring's quarter is an arrow. */
const PAD_CENTER = 0.46;

const atvLabel = (c: Ctx, r: RemoteCard, key: AtvKey) => r.labels?.[key]?.trim() || c.t(ATV[key].label);

/** Where on the round pad a point falls: its centre, one of the four quarters of the ring, or outside it. */
const padZone = (el: HTMLElement, x: number, y: number): PadZone | undefined => {
  const box = el.getBoundingClientRect();
  const dx = x - (box.left + box.width / 2);
  const dy = y - (box.top + box.height / 2);
  const d = Math.hypot(dx, dy);
  if (d > box.width / 2 + 6) return undefined;
  if (d < (box.width * PAD_CENTER) / 2) return "select";
  return Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "right" : "left") : dy > 0 ? "down" : "up";
};

const deviceOf = (hass: Hass, entity: string) => {
  const id = hass.entities?.[entity]?.device_id;
  return id ? hass.devices?.[id] : undefined;
};

/** The device's own name in Home Assistant ("OmaR Apple TV"), else the entity's. */
const deviceName = (hass: Hass, entity: string) => {
  const d = deviceOf(hass, entity);
  return d?.name_by_user || d?.name || nameOf(hass, entity);
};

/** The media player on the same device as the remote, when this account may see it (hass is already scoped). */
const playerOf = (hass: Hass, entity: string) => siblings(hass, entity).find((id) => id.startsWith("media_player."));

/** Apple TVs, by their remote entity. HomePods come from the same integration but have no screen to steer. */
const appleTvs = (hass: Hass, found: RemoteInfo[]) =>
  found.filter((f) => f.platform === "apple_tv" && !/^homepod/i.test(String(deviceOf(hass, f.entity_id)?.model ?? "").trim()));

/** "App\u00a0Store" → "App Store": Home Assistant keeps the app names as the Apple TV spells them. */
const appName = (source: string) => source.replace(/[\u00a0\u2007\u202f]/g, " ").trim();

@customElement("sn-remotes-page")
export class SnRemotesPage extends LitElement {
  @property({ attribute: false }) ctx!: Ctx;
  /** What the server found; "error" when it couldn't be asked. */
  @state() private found?: RemoteInfo[] | "error";
  /** The last button that went through, shown for a moment on its card. */
  @state() private sent?: { card: string; command: string; label: string };
  /** The part of a clickpad under the finger, as "card:zone". */
  @state() private padDown?: string;
  private sentTimer?: number;
  private hold?: { stop: boolean };
  /** A touch on a clickpad: a tap on release, a hold that repeats, or a swipe that sends an arrow per step. */
  private gesture?: { pointer: number; x: number; y: number; zone?: PadZone; presses: Partial<Record<PadZone, Press>>; moved: boolean; held: boolean; timer?: number };
  /** Apple TVs put to sleep from a screen that can't see their media player, so the next power press wakes them. */
  private asleep = new Set<string>();
  /**
   * Presses go out one after the other. The panel's action path hands back the call already on its way for an identical
   * one, so three quick taps on volume would otherwise send a single code; an IR blaster also sends one code at a time.
   */
  private queue: Promise<unknown> = Promise.resolve();
  private waiting = 0;
  /** Raised on a failure or when the page closes: presses still waiting are dropped. */
  private round = 0;

  protected firstUpdated() {
    void this.load();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.stopHold();
    this.padCancel();
    this.round++;
    clearTimeout(this.sentTimer);
  }

  private async load() {
    try {
      const res = await this.ctx.hass.callWS<{ remotes: RemoteInfo[] }>({ type: "smartnest_pro/remotes/list" });
      this.found = Array.isArray(res?.remotes) ? res.remotes : [];
    } catch {
      this.found = "error";
    }
  }

  /**
   * Sends one press. A failure shows in the panel's own status bar (the action path does that); one that went through
   * lights the remote's IR window and names the button on the card for a moment.
   */
  private async send(p: Press): Promise<boolean> {
    const result = (await this.ctx.hass.callService(p.domain, p.service, p.data).catch(() => undefined)) as { success?: boolean } | undefined;
    if (result?.success !== true) return false;
    p.done?.();
    this.sent = { card: p.card, command: p.key, label: p.label };
    clearTimeout(this.sentTimer);
    this.sentTimer = window.setTimeout(() => (this.sent = undefined), 1400);
    return true;
  }

  /** Sends after the presses before it. False when it failed, was dropped, or too many are waiting. */
  private queued(p: Press): Promise<boolean> {
    if (this.waiting >= MAX_WAITING) return Promise.resolve(false);
    this.waiting++;
    const round = this.round;
    const run = this.queue.then(async () => {
      if (round !== this.round) return false;
      const ok = await this.send(p);
      if (!ok) this.round++;
      return ok;
    });
    this.queue = run.finally(() => this.waiting--);
    return run;
  }

  private press(p: Press) {
    navigator.vibrate?.(8);
    void this.queued(p);
  }

  /** Sends at once, and again while held. Each send waits for the one before, so nothing piles up. */
  private repeat(p: Press) {
    this.stopHold();
    const hold = { stop: false };
    this.hold = hold;
    void (async () => {
      for (let i = 0; i < MAX_SENDS && !hold.stop; i++) {
        const started = Date.now();
        if (!(await this.queued(p))) break;
        await sleep(Math.max(0, (i === 0 ? FIRST_REPEAT_MS : REPEAT_MS) - (Date.now() - started)));
      }
      if (this.hold === hold) this.hold = undefined;
    })();
  }

  /** Volume: sends at once, and again while held. */
  private startHold(e: PointerEvent, p: Press) {
    // Some browsers still deliver pointer events to a disabled button (an offline remote).
    if (e.button !== 0 || (e.currentTarget as HTMLButtonElement).disabled) return;
    try {
      // Keeps the release on this button even when the finger slides off it.
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    } catch {
      /* not a live pointer: the release still stops it */
    }
    navigator.vibrate?.(8);
    this.repeat(p);
  }

  private stopHold = () => {
    if (this.hold) this.hold.stop = true;
    this.hold = undefined;
  };

  private isLit = (p: Press) => this.sent?.card === p.card && this.sent.command === p.key;

  /** A round key shows its icon (or short text, like OK and digits); a chip key shows its icon and its name. */
  private key(r: LearnedRemoteCard, b: Button, cls = "key", off = false): TemplateResult {
    const p = irPress(r, b);
    const face =
      cls === "chip-key"
        ? html`${b.icon ? icon(b.icon, 18) : nothing}<span dir="auto">${b.label}</span>`
        : b.icon
          ? icon(b.icon, cls.includes("small") ? 20 : 24)
          : html`<span class="txt">${b.label}</span>`;
    // Back points the way the page reads; the d-pad and the player keep physical directions.
    const flip = b.norm === "back" && this.ctx.rtl;
    return html`<button class="${cls} ${this.isLit(p) ? "sent" : ""} ${flip ? "flip" : ""}" title=${b.label} aria-label=${b.label} ?disabled=${off} @click=${() => this.press(p)}>${face}</button>`;
  }

  /** A volume (repeats while held) or channel rocker: + on top, − below. */
  private rocker(up: Press | undefined, down: Press | undefined, caption: string, repeats: boolean, off: boolean, offDown = off) {
    if (!up && !down) return nothing;
    const half = (p: Press | undefined, glyph: string, disabled: boolean) => {
      if (!p) return html`<span class="half blank"></span>`;
      const lit = this.isLit(p);
      return repeats
        ? html`<button
            class="half ${lit ? "sent" : ""}"
            title=${p.label}
            aria-label=${p.label}
            ?disabled=${disabled}
            @pointerdown=${(e: PointerEvent) => this.startHold(e, p)}
            @pointerup=${this.stopHold}
            @pointercancel=${this.stopHold}
            @pointerleave=${this.stopHold}
            @lostpointercapture=${this.stopHold}
            @contextmenu=${noMenu}
            @click=${(e: MouseEvent) => {
              // A keyboard press (Enter or Space) has no pointer before it: send once.
              if (e.detail === 0) this.press(p);
            }}
          >
            ${icon(glyph, 24)}
          </button>`
        : html`<button class="half ${lit ? "sent" : ""}" title=${p.label} aria-label=${p.label} ?disabled=${disabled} @click=${() => this.press(p)}>${icon(glyph, 24)}</button>`;
    };
    return html`<div class="rocker">${half(up, mdiPlus, off)}<span class="rocker-cap">${caption}</span>${half(down, mdiMinus, offDown)}</div>`;
  }

  private dpad(r: LearnedRemoteCard, by: Map<string, Button>, off: boolean) {
    const cell = (norm: string, area: string) => {
      const b = by.get(norm);
      return b ? html`<div style="grid-area:${area}">${this.key(r, b, norm === "ok" ? "key ok" : "key arrow", off)}</div>` : nothing;
    };
    return html`<div class="dpad">${cell("up", "u")}${cell("left", "l")}${cell("ok", "c")}${cell("right", "r")}${cell("down", "d")}</div>`;
  }

  /** The learned buttons of a card, as the server last reported them, without the ones it leaves out. */
  private buttonsOf(r: LearnedRemoteCard, withHidden = false): Button[] {
    const info = Array.isArray(this.found) ? this.found.find((f) => f.entity_id === r.entity) : undefined;
    const commands = info?.devices[r.device] ?? [];
    return commands.filter((cmd) => withHidden || !(r.hidden ?? []).includes(cmd)).map((cmd) => describe(this.ctx, cmd, r.labels));
  }

  /** The card head: its icon, name and a line under it; the IR window glows when a press went through. */
  private shell(r: RemoteCard, sub: string, body: unknown, cls = "") {
    const lit = this.sent?.card === r.id;
    return html`<section class="glass remote ${cls}" aria-label=${cardName(r)}>
      <span class="ir ${lit ? "lit" : ""}" aria-hidden="true"></span>
      <header class="head">
        <span class="badge">${icon(KIND_ICONS[r.kind ?? "remote"], 22)}</span>
        <span class="titles">
          <span class="name" dir="auto">${cardName(r)}</span>
          <span class="sub"><bdi>${sub}</bdi></span>
        </span>
      </header>
      <div class="note" role="status" aria-live="polite">${lit ? html`✓ ${this.sent!.label}` : nothing}</div>
      ${body}
    </section>`;
  }

  private card(r: LearnedRemoteCard): TemplateResult {
    const c = this.ctx;
    const { t, hass } = c;
    const s = hass.states[r.entity];
    // Only a remote Home Assistant can't reach is greyed out: some IR remotes report "unknown" and still send.
    const off = !s || s.state === "unavailable";
    const buttons = this.buttonsOf(r);
    const by = new Map<string, Button>();
    for (const b of buttons) if (!by.has(b.norm)) by.set(b.norm, b);
    const group = (g: Group) => buttons.filter((b) => b.group === g && by.get(b.norm) === b);
    const top = group("top");
    const power = top.filter((b) => b.norm.startsWith("power"));
    const mid = top.filter((b) => b.norm === "input");
    const end = top.filter((b) => b.norm === "mute");
    const hasDpad = group("dpad").length > 0;
    const media = group("media").sort((a, b) => MEDIA_ORDER.indexOf(a.norm) - MEDIA_ORDER.indexOf(b.norm));
    const digits = group("digits").sort((a, b) => (a.norm === "0" ? 10 : +a.norm) - (b.norm === "0" ? 10 : +b.norm));
    const ir = (b: Button | undefined) => (b ? irPress(r, b) : undefined);

    let body: TemplateResult;
    if (this.found === undefined) body = html`<div class="empty">${t("loading")}</div>`;
    else if (this.found === "error") body = html`<div class="empty">${t("remote_list_failed")}</div>`;
    else if (!buttons.length) body = html`<div class="empty">${t("remote_no_buttons")}</div>`;
    else
      body = html`
        ${top.length
          ? html`<div class="row top">
              <div class="slot">${power.map((b) => this.key(r, b, b.norm === "power" ? "key power" : "key", off))}</div>
              <div class="slot">${mid.map((b) => this.key(r, b, "key", off))}</div>
              <div class="slot">${end.map((b) => this.key(r, b, "key", off))}</div>
            </div>`
          : nothing}
        ${by.has("volume_up") || by.has("volume_down") || by.has("channel_up") || by.has("channel_down") || hasDpad
          ? html`<div class="row rockers">
              ${this.rocker(ir(by.get("volume_up")), ir(by.get("volume_down")), t("remote_vol"), true, off)}
              ${hasDpad ? this.dpad(r, by, off) : nothing}
              ${this.rocker(ir(by.get("channel_up")), ir(by.get("channel_down")), t("remote_ch"), false, off)}
            </div>`
          : nothing}
        ${group("nav").length ? html`<div class="row wrap">${group("nav").map((b) => this.key(r, b, "key small", off))}</div>` : nothing}
        ${media.length ? html`<div class="row wrap media">${media.map((b) => this.key(r, b, "key small", off))}</div>` : nothing}
        ${digits.length ? html`<div class="digits">${digits.map((b) => this.key(r, b, b.norm === "0" ? "key digit zero" : "key digit", off))}</div>` : nothing}
        ${group("inputs").length
          ? html`<div class="cap">${t("remote_inputs")}</div>
              <div class="chips">${group("inputs").map((b) => this.key(r, b, "chip-key", off))}</div>`
          : nothing}
        ${group("more").length
          ? html`<div class="cap">${t("remote_more")}</div>
              <div class="chips">${group("more").map((b) => this.key(r, b, "chip-key", off))}</div>`
          : nothing}
      `;

    return this.shell(r, off ? t("remote_offline") : nameOf(hass, r.entity), body, off ? "off" : "");
  }

  // ---- Apple TV ----

  /**
   * A press of one of the Apple TV's own buttons: remote.send_command with the integration's command name. The Apple
   * TV integration waits delay_secs (0.4 s unless given) after every command before the call returns; presses go out
   * one after the other, so that wait would slow every arrow of a swipe.
   */
  private atvPress(r: PresetRemoteCard, key: AtvKey, command: string = key): Press {
    return { card: r.id, key, label: atvLabel(this.ctx, r, key), domain: "remote", service: "send_command", data: { entity_id: r.entity, command, delay_secs: 0 } };
  }

  /**
   * Power. The Apple TV integration's remote.turn_off only drops Home Assistant's connection (the box stays awake and
   * every later press fails), so it is never sent: an awake Apple TV gets "suspend", a sleeping one "wakeup", and
   * remote.turn_on connects one Home Assistant isn't connected to.
   */
  private atvPower(r: PresetRemoteCard, connected: boolean, player?: string): Press {
    const c = this.ctx;
    const own = r.labels?.power?.trim();
    if (!connected)
      return { card: r.id, key: "power", label: own || c.t("atv_connect"), domain: "remote", service: "turn_on", data: { entity_id: r.entity } };
    const m = player ? c.hass.states[player] : undefined;
    // Asleep reads "standby" on older Home Assistant and "off" on newer ones while the remote stays connected.
    const sleeping = m ? m.state === "standby" || m.state === "off" : this.asleep.has(r.id);
    return {
      ...this.atvPress(r, "power", sleeping ? "wakeup" : "suspend"),
      label: own || c.t(sleeping ? "atv_wake" : "atv_sleep"),
      done: () => (sleeping ? this.asleep.delete(r.id) : this.asleep.add(r.id)),
    };
  }

  /**
   * Volume and mute: through the card of the speakers the sound comes out of (its learned buttons, with its own remote
   * and device), else the Apple TV's own volume. Undefined while that card's buttons are still being read.
   */
  private atvVolume(r: PresetRemoteCard, cards: RemoteCard[]): { up?: Press; down?: Press; mute?: Press; off: boolean } | undefined {
    const c = this.ctx;
    const hidden = r.hidden ?? [];
    const via = r.volume ? cards.find((x): x is LearnedRemoteCard => x.id === r.volume && !x.preset) : undefined;
    if (!via) {
      const s = c.hass.states[r.entity];
      return {
        up: hidden.includes("volume_up") ? undefined : this.atvPress(r, "volume_up"),
        down: hidden.includes("volume_down") ? undefined : this.atvPress(r, "volume_down"),
        off: !s || s.state !== "on",
      };
    }
    if (!Array.isArray(this.found)) return undefined;
    // Every button that card learned counts, also the ones it leaves off its own face.
    const by = new Map<string, Button>();
    for (const b of this.buttonsOf(via, true)) if (!by.has(b.norm)) by.set(b.norm, b);
    const pick = (key: "volume_up" | "volume_down" | "mute"): Press | undefined => {
      const b = by.get(key);
      return b && !hidden.includes(key) ? { ...irPress(via, b), card: r.id, key, label: atvLabel(c, r, key) } : undefined;
    };
    const s = c.hass.states[via.entity];
    return { up: pick("volume_up"), down: pick("volume_down"), mute: pick("mute"), off: !s || s.state === "unavailable" };
  }

  private padStart(e: PointerEvent, presses: Partial<Record<PadZone, Press>>, card: string) {
    if (e.button !== 0 || this.gesture) return;
    const el = e.currentTarget as HTMLElement;
    if (el.classList.contains("disabled")) return;
    try {
      el.setPointerCapture(e.pointerId);
    } catch {
      /* not a live pointer */
    }
    const zone = padZone(el, e.clientX, e.clientY);
    const g: NonNullable<SnRemotesPage["gesture"]> = { pointer: e.pointerId, x: e.clientX, y: e.clientY, zone, presses, moved: false, held: false };
    const p = zone ? presses[zone] : undefined;
    if (p && zone !== "select")
      g.timer = window.setTimeout(() => {
        g.held = true;
        navigator.vibrate?.(8);
        this.repeat(p);
      }, PAD_HOLD_MS);
    this.gesture = g;
    this.padDown = p ? `${card}:${zone}` : undefined;
  }

  private padMove = (e: PointerEvent) => {
    const g = this.gesture;
    if (!g || e.pointerId !== g.pointer || g.held) return;
    const dx = e.clientX - g.x;
    const dy = e.clientY - g.y;
    if (Math.hypot(dx, dy) < SWIPE_PX) return;
    // A swipe: one arrow for every step the finger travels, the way it moves (never mirrored).
    clearTimeout(g.timer);
    g.moved = true;
    g.x = e.clientX;
    g.y = e.clientY;
    this.padDown = undefined;
    const p = g.presses[Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "right" : "left") : dy > 0 ? "down" : "up"];
    if (p) {
      navigator.vibrate?.(5);
      void this.queued(p);
    }
  };

  private padUp = (e: PointerEvent) => {
    const g = this.gesture;
    if (!g || e.pointerId !== g.pointer) return;
    this.padCancel();
    if (!g.held && !g.moved && g.zone && g.presses[g.zone]) this.press(g.presses[g.zone]!);
  };

  private padCancel = () => {
    const g = this.gesture;
    if (!g) return;
    this.gesture = undefined;
    clearTimeout(g.timer);
    if (g.held) this.stopHold();
    this.padDown = undefined;
  };

  /** The round clickpad: the ring's four quarters are the arrows, the centre selects; swipes send arrows too. */
  private clickpad(r: PresetRemoteCard, off: boolean) {
    const hidden = r.hidden ?? [];
    const presses: Partial<Record<PadZone, Press>> = {};
    for (const z of [...ARROWS, "select"] as PadZone[]) if (!hidden.includes(z)) presses[z] = this.atvPress(r, z);
    if (!Object.keys(presses).length) return nothing;
    const part = (z: PadZone) => {
      const p = presses[z];
      if (!p) return nothing;
      const cls = `${z === "select" ? "select" : `arrow ${z}`} ${this.padDown === `${r.id}:${z}` ? "pressing" : ""} ${this.isLit(p) ? "sent" : ""}`;
      // Pointer taps are read by the pad itself; the click here is the keyboard's (Enter or Space).
      return html`<button class=${cls} title=${p.label} aria-label=${p.label} ?disabled=${off} @click=${(e: MouseEvent) => e.detail === 0 && this.press(p)}>
        ${z === "select" ? nothing : icon(ATV[z].icon, 26)}
      </button>`;
    };
    return html`<div
      class="clickpad ${off ? "disabled" : ""}"
      role="group"
      aria-label=${this.ctx.t("atv_pad")}
      @pointerdown=${(e: PointerEvent) => this.padStart(e, presses, r.id)}
      @pointermove=${this.padMove}
      @pointerup=${this.padUp}
      @pointercancel=${this.padCancel}
      @lostpointercapture=${this.padCancel}
      @contextmenu=${noMenu}
      @keydown=${(e: KeyboardEvent) => {
        const z = ({ ArrowUp: "up", ArrowDown: "down", ArrowLeft: "left", ArrowRight: "right" } as Record<string, PadZone>)[e.key];
        if (!z || off) return;
        e.preventDefault();
        if (presses[z]) this.press(presses[z]!);
      }}
    >
      ${part("up")}${part("left")}${part("right")}${part("down")}${part("select")}
    </div>`;
  }

  /** A round key of the Apple TV card. */
  private atvKey(p: Press, glyph: string, off: boolean, cls = "key", extra: Partial<{ title: string; flip: boolean }> = {}) {
    return html`<button
      class="${cls} ${this.isLit(p) ? "sent" : ""} ${extra.flip ? "flip" : ""}"
      title=${extra.title ?? p.label}
      aria-label=${p.label}
      ?disabled=${off}
      @click=${() => this.press(p)}
    >
      ${icon(glyph, cls.includes("small") ? 22 : 24)}
    </button>`;
  }

  private openApps(r: PresetRemoteCard, player: string) {
    const c = this.ctx;
    c.showSheet({
      title: atvLabel(c, r, "apps"),
      subtitle: cardName(r),
      icon: mdiApps,
      render: (cc) =>
        html`<sn-atv-apps
          .ctx=${cc}
          .entity=${player}
          .pick=${(source: string) => {
            cc.closeSheet();
            this.press({ card: r.id, key: "apps", label: appName(source), domain: "media_player", service: "select_source", data: { entity_id: player, source } });
          }}
        ></sn-atv-apps>`,
    });
  }

  private atvCard(r: PresetRemoteCard, cards: RemoteCard[]): TemplateResult {
    const c = this.ctx;
    const { t, hass } = c;
    const s = hass.states[r.entity];
    const unreachable = !s || s.state === "unavailable";
    // "off" is Home Assistant's connection to the Apple TV, not the Apple TV's power: only power (connect) works then.
    const connected = !unreachable && s.state !== "off";
    const off = !connected;
    const hidden = r.hidden ?? [];
    const has = (k: AtvKey) => !hidden.includes(k);
    const player = playerOf(hass, r.entity);
    const m = player ? hass.states[player] : undefined;
    const sleeping = !!m && connected && (m.state === "standby" || m.state === "off");
    const playing = !!m && connected && (m.state === "playing" || m.state === "paused");
    const app = typeof m?.attributes.app_name === "string" ? (m.attributes.app_name as string) : undefined;
    const sources: string[] = connected && Array.isArray(m?.attributes.source_list) ? m!.attributes.source_list.filter((x: unknown) => typeof x === "string") : [];
    const sub = unreachable ? t("remote_offline") : !connected ? t("atv_disconnected") : sleeping ? t("atv_asleep") : app ?? nameOf(hass, r.entity);

    const power = has("power") ? this.atvPower(r, connected, player) : undefined;
    const menu = has("menu") ? this.atvPress(r, "menu") : undefined;
    const home = has("home") ? this.atvPress(r, "home") : undefined;
    const homeHold = { ...this.atvPress(r, "home", "home_hold"), label: t("atv_home_hold") };
    const vol = this.atvVolume(r, cards);
    const apps = has("apps") && player && sources.length ? true : false;

    const np = playing
      ? (() => {
          const a = m!.attributes;
          const art = typeof a.entity_picture === "string" ? (a.entity_picture as string) : undefined;
          const title = (a.media_title as string | undefined) || app || nameOf(hass, player!);
          const line = [a.media_artist ?? a.media_series_title, app].filter((x) => typeof x === "string" && x && x !== title).join(" · ");
          return html`<button class="np" title=${title} @click=${() => c.openEntity(player!)}>
            <span class="art">${art ? html`<img src=${art} alt="" loading="lazy" />` : icon(mdiTelevisionPlay, 24)}</span>
            <span class="np-text">
              <span class="np-title"><bdi>${title}</bdi></span>
              ${line ? html`<span class="np-sub"><bdi>${line}</bdi></span>` : nothing}
            </span>
            <span class="np-state">${icon(m!.state === "playing" ? mdiPlay : mdiPause, 18)}</span>
          </button>`;
        })()
      : nothing;

    const homeKey = home
      ? html`<button
          class="key ${this.isLit(home) || this.isLit(homeHold) ? "sent" : ""}"
          title="${home.label} · ${t("atv_home_hold")}"
          aria-label=${home.label}
          ?disabled=${off}
          @pointerdown=${(e: PointerEvent) => {
            if (!(e.currentTarget as HTMLButtonElement).disabled) onHold(e, () => this.press(homeHold));
          }}
          @contextmenu=${noMenu}
          @click=${() => this.press(home)}
        >
          ${icon(ATV.home.icon, 24)}
        </button>`
      : nothing;

    const media = (["skip_backward", "play_pause", "skip_forward"] as AtvKey[]).filter(has);
    const rocker = vol ? this.rocker(vol.up, vol.down, t("remote_vol"), true, vol.off) : nothing;
    const muteKey = vol?.mute ? this.atvKey(vol.mute, ATV.mute.icon, vol.off) : nothing;
    const appsKey = apps
      ? html`<button class="key" title=${atvLabel(c, r, "apps")} aria-label=${atvLabel(c, r, "apps")} ?disabled=${off} @click=${() => this.openApps(r, player!)}>
          ${icon(ATV.apps.icon, 24)}
        </button>`
      : nothing;

    // Now playing comes last: when playback starts or stops, no key moves under the finger.
    const body = html`
      ${power || menu || home
        ? html`<div class="row trio">
            <div>${power ? this.atvKey(power, ATV.power.icon, unreachable, "key power") : nothing}</div>
            <div>${menu ? this.atvKey(menu, ATV.menu.icon, off, "key", { flip: c.rtl }) : nothing}</div>
            <div>${homeKey}</div>
          </div>`
        : nothing}
      ${this.clickpad(r, off)}
      ${media.length
        ? html`<div class="row trio media">
            ${(["skip_backward", "play_pause", "skip_forward"] as AtvKey[]).map(
              (k) => html`<div>${has(k) ? this.atvKey(this.atvPress(r, k), ATV[k].icon, off, k === "play_pause" ? "key" : "key small") : nothing}</div>`,
            )}
          </div>`
        : nothing}
      ${rocker !== nothing || muteKey !== nothing || appsKey !== nothing
        ? html`<div class="row trio volume">
            <div>${muteKey}</div>
            <div>${rocker}</div>
            <div>${appsKey}</div>
          </div>`
        : nothing}
      ${np}
    `;
    return this.shell(r, sub, body, `atv ${unreachable ? "off" : ""}`);
  }

  render() {
    const c = this.ctx;
    const cards = remoteCards(c.config);
    const gear =
      c.editing && c.isAdmin
        ? html`<button
            class="action"
            @click=${async () => {
              // Asked again, so buttons learned since the page opened show up in the list.
              await this.load();
              remoteSettings(this.ctx, this.found);
            }}
          >
            ${icon(mdiCog, 18)}${c.t("settings")}
          </button>`
        : nothing;
    return html`
      ${pageHead(c.t("remotes"), [], gear)}
      ${cards.length
        ? html`<div class="grid" style="--min: 300px">${repeat(cards, (r) => r.id, (r) => (r.preset ? this.atvCard(r, cards) : this.card(r)))}</div>`
        : html`<div class="glass card"><div class="empty">${c.t("remotes_hint")}</div></div>`}
    `;
  }

  static styles = [
    shared,
    pageStyles,
    css`
      .remote {
        display: flex;
        flex-direction: column;
        gap: 16px;
        padding: 26px 20px 24px;
        border-radius: 40px;
        overflow: hidden;
      }
      .remote.off .row,
      .remote.off .chips,
      .remote.off .digits {
        opacity: 0.45;
      }
      /* The IR window at the top: it glows when a button goes through. */
      .ir {
        position: absolute;
        top: 10px;
        left: 50%;
        width: 34px;
        height: 6px;
        margin-left: -17px;
        border-radius: 99px;
        background: rgba(0, 0, 0, 0.32);
        transition: background 0.2s ease, box-shadow 0.2s ease;
      }
      .ir.lit {
        background: var(--sn-accent);
        box-shadow: 0 0 14px var(--sn-accent-glow);
      }
      .head {
        display: flex;
        align-items: center;
        gap: 12px;
      }
      .badge {
        display: grid;
        place-items: center;
        flex: none;
        width: 44px;
        height: 44px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.1);
        color: var(--sn-text);
      }
      .titles {
        display: grid;
        min-width: 0;
      }
      .name {
        font-size: 18px;
        line-height: 1.3;
        overflow-wrap: anywhere;
      }
      .sub {
        font-size: 12px;
        color: var(--sn-text-dim);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .note {
        min-height: 18px;
        margin-top: -10px;
        font-size: 13px;
        color: var(--sn-accent);
        text-align: center;
      }
      .row {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 14px;
      }
      .row.top {
        display: grid;
        grid-template-columns: 1fr auto 1fr;
      }
      .row.top .slot {
        display: flex;
        gap: 10px;
      }
      .row.top .slot:first-child {
        justify-content: flex-start;
      }
      .row.top .slot:last-child {
        justify-content: flex-end;
      }
      .row.wrap {
        flex-wrap: wrap;
        gap: 10px;
      }
      /* Physical directions and a player's order: the same in Arabic and English. */
      .rockers,
      .media,
      .dpad,
      .digits {
        direction: ltr;
      }
      .rockers {
        gap: 22px;
        padding: 4px 0;
      }
      .key {
        display: grid;
        place-items: center;
        flex: none;
        width: 56px;
        height: 56px;
        padding: 0;
        border-radius: 50%;
        border: 1px solid var(--sn-glass-border);
        background: var(--sn-chip);
        color: var(--sn-text);
        font: inherit;
        cursor: pointer;
        -webkit-touch-callout: none;
        user-select: none;
        transition: transform 0.12s ease, background 0.2s ease, box-shadow 0.2s ease, color 0.2s ease;
      }
      /* 52 px at least: wall screens make every button that tall. */
      .key.small {
        width: 52px;
        height: 52px;
      }
      .key.power {
        color: var(--sn-warm, #ff8a7a);
      }
      .flip svg {
        transform: scaleX(-1);
      }
      .key .txt {
        font-size: 14px;
        font-weight: 500;
      }
      .key:active:not(:disabled),
      .chip-key:active:not(:disabled),
      .half:active:not(:disabled) {
        transform: scale(0.93);
      }
      .key.sent,
      .chip-key.sent,
      .half.sent {
        background: var(--sn-accent);
        color: #22301a;
        box-shadow: 0 0 18px var(--sn-accent-glow);
      }
      button:disabled {
        cursor: default;
      }
      .rocker {
        display: grid;
        grid-template-rows: 1fr auto 1fr;
        justify-items: center;
        width: 64px;
        padding: 4px;
        border-radius: 999px;
        border: 1px solid var(--sn-glass-border);
        background: var(--sn-chip);
      }
      .half {
        display: grid;
        place-items: center;
        width: 56px;
        height: 64px;
        padding: 0;
        border: 0;
        border-radius: 999px;
        background: transparent;
        color: var(--sn-text);
        cursor: pointer;
        touch-action: none;
        -webkit-touch-callout: none;
        user-select: none;
        transition: transform 0.12s ease, background 0.2s ease, box-shadow 0.2s ease, color 0.2s ease;
      }
      .half.blank {
        cursor: default;
      }
      .rocker-cap {
        font-size: 11px;
        letter-spacing: 0.04em;
        color: var(--sn-text-dim);
      }
      .dpad {
        display: grid;
        grid-template-areas: ". u ." "l c r" ". d .";
        grid-template-columns: repeat(3, 54px);
        grid-template-rows: repeat(3, 54px);
        place-items: center;
        padding: 6px;
        border-radius: 50%;
        border: 1px solid var(--sn-glass-border);
        background: rgba(255, 255, 255, 0.05);
      }
      .dpad .key {
        width: 52px;
        height: 52px;
      }
      .dpad .key.arrow {
        border-color: transparent;
        background: transparent;
      }
      .dpad .key.ok {
        background: var(--sn-glass-strong);
      }
      .digits {
        display: grid;
        grid-template-columns: repeat(3, 56px);
        justify-content: center;
        gap: 10px 18px;
      }
      .digits .zero {
        grid-column: 2;
      }
      .cap {
        margin: 2px 0 -6px;
        font-size: 12px;
        color: var(--sn-text-dim);
      }
      .chips {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(118px, 1fr));
        gap: 8px;
      }
      .chip-key {
        display: flex;
        align-items: center;
        gap: 8px;
        min-width: 0;
        min-height: 46px;
        padding: 0 14px;
        border-radius: 999px;
        border: 1px solid var(--sn-glass-border);
        background: var(--sn-chip);
        color: var(--sn-text);
        font: inherit;
        font-size: 14px;
        text-align: start;
        cursor: pointer;
        -webkit-touch-callout: none;
        user-select: none;
        transition: transform 0.12s ease, background 0.2s ease, box-shadow 0.2s ease, color 0.2s ease;
      }
      .chip-key svg {
        color: var(--sn-text-dim);
      }
      .chip-key.sent svg {
        color: inherit;
      }
      .chip-key span {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .empty {
        min-height: 70px;
        color: var(--sn-text-dim);
        font-size: 14px;
      }
      /* Apple TV: rows of three whose columns line up under one another. */
      .row.trio {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 0;
      }
      .row.trio > div {
        display: flex;
        align-items: center;
        justify-content: center;
        min-width: 0;
      }
      /* Like the learned remotes' rockers: volume, mute and apps sit the same way in Arabic and English. */
      .row.volume {
        direction: ltr;
        padding-top: 2px;
      }
      .atv:not(.off) button:disabled {
        opacity: 0.45;
      }
      .np {
        display: grid;
        grid-template-columns: 52px minmax(0, 1fr) auto;
        align-items: center;
        gap: 12px;
        width: 100%;
        margin-top: 2px;
        padding-block: 8px;
        padding-inline: 8px 14px;
        border-radius: 20px;
        border: 1px solid var(--sn-glass-border);
        background: rgba(0, 0, 0, 0.12);
        color: var(--sn-text);
        font: inherit;
        text-align: start;
        cursor: pointer;
      }
      .np .art {
        display: grid;
        place-items: center;
        width: 52px;
        height: 52px;
        border-radius: 12px;
        overflow: hidden;
        background: rgba(255, 255, 255, 0.08);
        color: var(--sn-text-dim);
      }
      .np img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .np-text {
        display: grid;
        gap: 2px;
        min-width: 0;
      }
      .np-title,
      .np-sub {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .np-title {
        font-size: 15px;
      }
      .np-sub {
        font-size: 12px;
        color: var(--sn-text-dim);
      }
      .np-state {
        display: grid;
        color: var(--sn-accent);
      }
      /* The Siri remote's clickpad: arrows on the ring (and swipes across it), select in the middle. */
      .clickpad {
        position: relative;
        flex: none;
        width: 212px;
        height: 212px;
        margin: 2px auto;
        border-radius: 50%;
        border: 1px solid var(--sn-glass-border);
        background: radial-gradient(circle at 50% 28%, rgba(255, 255, 255, 0.16), rgba(255, 255, 255, 0.04) 64%), var(--sn-chip);
        box-shadow:
          inset 0 1px 0 rgba(255, 255, 255, 0.16),
          0 10px 26px rgba(0, 0, 0, 0.14);
        direction: ltr;
        touch-action: none;
        cursor: pointer;
        user-select: none;
        -webkit-user-select: none;
        -webkit-touch-callout: none;
      }
      .clickpad.disabled {
        opacity: 0.45;
        cursor: default;
      }
      .clickpad button {
        position: absolute;
        display: grid;
        place-items: center;
        padding: 0;
        border: 0;
        background: transparent;
        color: var(--sn-text-dim);
        font: inherit;
        cursor: inherit;
        transition: transform 0.12s ease, background 0.2s ease, box-shadow 0.2s ease, color 0.2s ease;
      }
      .clickpad button:disabled {
        opacity: 1;
      }
      .clickpad button:focus-visible {
        outline: 2px solid var(--sn-accent);
        outline-offset: -2px;
      }
      .clickpad .arrow {
        width: 58px;
        height: 58px;
        border-radius: 50%;
      }
      .arrow.up {
        top: 6px;
        left: calc(50% - 29px);
      }
      .arrow.down {
        bottom: 6px;
        left: calc(50% - 29px);
      }
      .arrow.left {
        left: 6px;
        top: calc(50% - 29px);
      }
      .arrow.right {
        right: 6px;
        top: calc(50% - 29px);
      }
      .clickpad .select {
        inset: 0;
        width: 96px;
        height: 96px;
        margin: auto;
        border-radius: 50%;
        border: 1px solid var(--sn-glass-border);
        background: radial-gradient(circle at 50% 30%, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.06) 70%), var(--sn-chip);
        box-shadow:
          0 4px 14px rgba(0, 0, 0, 0.14),
          inset 0 1px 0 rgba(255, 255, 255, 0.18);
      }
      .clickpad .pressing {
        background: rgba(255, 255, 255, 0.16);
        color: var(--sn-text);
        transform: scale(0.94);
      }
      .clickpad .sent {
        background: var(--sn-accent);
        color: #22301a;
        box-shadow: 0 0 18px var(--sn-accent-glow);
      }
    `,
  ];
}

/** A name's first letter on a colour of its own, for the app tiles: Home Assistant has no app icons. */
const initial = (name: string) => [...name.trim()][0]?.toLocaleUpperCase() ?? "?";
const hue = (name: string) => [...name].reduce((h, ch) => (h * 31 + (ch.codePointAt(0) ?? 0)) % 360, 7);

/** The Apple TV's apps (its media player's sources) as tiles; searchable when there are many. A tap opens one. */
@customElement("sn-atv-apps")
export class SnAtvApps extends LitElement {
  @property({ attribute: false }) ctx!: Ctx;
  @property() entity = "";
  @property({ attribute: false }) pick?: (source: string) => void;
  @state() private query = "";

  render() {
    const { hass, t } = this.ctx;
    const a = hass.states[this.entity]?.attributes ?? {};
    const list: string[] = Array.isArray(a.source_list) ? a.source_list.filter((x: unknown): x is string => typeof x === "string") : [];
    const current = searchText(appName(String(a.app_name ?? a.source ?? "")));
    // searchText folds the no-break space ("App Store"), Arabic letter forms and case.
    const q = searchText(this.query);
    const shown = q ? list.filter((x) => searchText(appName(x)).includes(q)) : list;
    return html`
      ${list.length > 8
        ? html`<label class="search">
            ${icon(mdiMagnify, 18)}
            <input type="search" placeholder=${t("atv_apps_search")} aria-label=${t("atv_apps_search")} .value=${this.query} @input=${(e: Event) => (this.query = (e.target as HTMLInputElement).value)} />
          </label>`
        : nothing}
      <div class="apps">
        ${shown.map((source) => {
          const name = appName(source);
          return html`<button class="app ${current && searchText(name) === current ? "on" : ""}" title=${name} @click=${() => this.pick?.(source)}>
            <span class="tile" style="--h:${hue(name)}" aria-hidden="true">${initial(name)}</span>
            <span class="label" dir="auto">${name}</span>
          </button>`;
        })}
      </div>
      ${shown.length ? nothing : html`<p class="none">${t("atv_no_apps")}</p>`}
    `;
  }

  static styles = css`
    :host {
      display: block;
    }
    .search {
      position: sticky;
      top: 0;
      z-index: 1;
      display: flex;
      align-items: center;
      gap: 8px;
      height: 44px;
      margin-bottom: 14px;
      padding: 0 14px;
      border-radius: 14px;
      border: 1px solid var(--sn-glass-border);
      background: var(--sn-glass-strong);
      color: var(--sn-text-dim);
    }
    .search input {
      flex: 1;
      min-width: 0;
      height: 100%;
      border: 0;
      outline: 0;
      background: transparent;
      color: var(--sn-text);
      font: inherit;
      font-size: 15px;
    }
    .apps {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(92px, 1fr));
      gap: 14px 8px;
    }
    .app {
      display: grid;
      justify-items: center;
      align-content: start;
      gap: 7px;
      min-width: 0;
      padding: 8px 4px;
      border: 0;
      border-radius: 18px;
      background: transparent;
      color: var(--sn-text);
      font: inherit;
      cursor: pointer;
      transition: background 0.2s ease, transform 0.12s ease;
    }
    .app:hover {
      background: rgba(255, 255, 255, 0.07);
    }
    .app:active {
      transform: scale(0.95);
    }
    .tile {
      display: grid;
      place-items: center;
      width: 64px;
      height: 64px;
      border-radius: 16px;
      background: linear-gradient(160deg, hsl(var(--h) 52% 56%), hsl(var(--h) 48% 38%));
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.18);
      color: #fff;
      font-size: 26px;
      font-weight: 500;
    }
    .app.on .tile {
      outline: 3px solid var(--sn-accent);
      outline-offset: 3px;
    }
    .label {
      max-width: 100%;
      font-size: 13px;
      line-height: 1.3;
      text-align: center;
      overflow: hidden;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow-wrap: anywhere;
    }
    .none {
      color: var(--sn-text-dim);
      font-size: 14px;
    }
  `;
}

/** One card as saved: no empty names or lists, no device on a preset, no volume card when it has none. */
const stored = ({ labels, hidden, ...r }: RemoteCard): RemoteCard => {
  const out = {
    ...r,
    ...(labels && Object.keys(labels).length ? { labels } : {}),
    ...(hidden && hidden.length ? { hidden } : {}),
  } as RemoteCard;
  if (out.preset) {
    delete out.device;
    if (!out.volume) delete out.volume;
  }
  return out;
};

/** Writes the remotes back cleaned into the draft. */
const mutate = (c: Ctx, fn: (list: RemoteCard[]) => RemoteCard[]) =>
  c.update((d) => {
    const p = (d.pages[REMOTES_PAGE] ??= {});
    p.remotes = fn(remoteCards(d)).map(stored);
  });

const edit = (c: Ctx, id: string, fn: (r: RemoteCard) => RemoteCard) => mutate(c, (all) => all.map((x) => (x.id === id ? fn(x) : x)));

const move = <T>(list: T[], a: number, b: number): T[] => {
  if (b < 0 || b >= list.length) return list;
  const next = [...list];
  [next[a], next[b]] = [next[b], next[a]];
  return next;
};

/**
 * Edit mode: add a remote from what the server found (a learned device, or an Apple TV), then name it, pick its icon,
 * rename or leave out its buttons, pick the card an Apple TV's volume goes through, order and remove it. Changes go
 * into the draft and are saved with Save, like the rest.
 */
export function remoteSettings(ctx: Ctx, found: RemoteInfo[] | "error" | undefined) {
  ctx.showSheet({
    title: ctx.t("remotes"),
    icon: mdiRemoteTv,
    render: (c) => {
      const { t, hass } = c;
      const cards = remoteCards(c.config);
      const commandsOf = (r: RemoteCard): string[] => {
        if (r.preset) return ATV_KEYS;
        const learned = Array.isArray(found) ? found.find((f) => f.entity_id === r.entity)?.devices[r.device] ?? [] : [];
        // Buttons named or left out earlier stay listed even when the remote doesn't report them now.
        const kept = [...Object.keys(r.labels ?? {}), ...(r.hidden ?? [])].filter((cmd) => !learned.includes(cmd));
        return [...learned, ...new Set(kept)];
      };
      const pairs = Array.isArray(found)
        ? found.flatMap((f) =>
            Object.keys(f.devices)
              .filter((device) => !cards.some((r) => r.entity === f.entity_id && r.device === device))
              .map((device) => ({ entity: f.entity_id, device })),
          )
        : [];
      // Apple TVs without a card yet, named by their device ("OmaR Apple TV").
      const tvs = Array.isArray(found)
        ? appleTvs(hass, found)
            .filter((f) => !cards.some((r) => r.entity === f.entity_id && r.preset === "apple_tv"))
            .map((f) => ({ entity: f.entity_id, name: deviceName(hass, f.entity_id) }))
        : [];
      return html`
        ${repeat(
          cards,
          (r) => r.id,
          (r, i) => {
            const commands = commandsOf(r);
            const hidden = r.hidden ?? [];
            return html`<fieldset class="field" style="border:1px solid rgba(255,255,255,.18);border-radius:14px;padding:10px 12px;margin:12px 0">
              <legend style="padding:0 6px;font-size:13px;color:var(--sn-text-dim)">
                ${nameOf(hass, r.entity)} · <span dir="ltr">${r.preset ? PRESETS[r.preset].name : r.device}</span>
              </legend>
              ${textField(t("remote_name"), r.name, (v) => edit(c, r.id, (x) => ({ ...x, name: v.trim().slice(0, 80) })))}
              ${selectField(
                t("remote_kind"),
                r.kind ?? "remote",
                KINDS.map((k) => [k, t(`kind_${k}` as Key)] as [string, string]),
                (v) => edit(c, r.id, (x) => ({ ...x, kind: v as RemoteKind })),
              )}
              ${r.preset
                ? html`${selectField(
                      t("remote_volume_via"),
                      cards.some((o) => o.id === r.volume && !o.preset) ? r.volume! : "",
                      [["", t("remote_volume_own")] as [string, string], ...cards.filter((o) => o.id !== r.id && !o.preset).map((o) => [o.id, cardName(o)] as [string, string])],
                      (v) => edit(c, r.id, (x) => (x.preset ? { ...x, volume: v || undefined } : x)),
                    )}
                    <p class="field-hint" style="margin:-10px 0 14px">${t("remote_volume_hint")}</p>`
                : nothing}
              <details style="margin:0 0 12px">
                <summary style="cursor:pointer;font-size:14px;padding:6px 0">${t("remote_buttons", { n: commands.length })}</summary>
                ${commands.length
                  ? html`<p class="field-hint" style="margin:4px 0 10px">${t("remote_buttons_hint")}</p>
                      ${commands.map((cmd) => {
                        const usual = r.preset ? c.t(ATV[cmd as AtvKey].label) : describe(c, cmd).label;
                        return html`<div style="display:grid;grid-template-columns:auto 1fr;align-items:center;gap:10px;margin-bottom:10px">
                          <input
                            type="checkbox"
                            style="width:22px;height:22px;accent-color:var(--sn-accent-strong)"
                            aria-label=${t("show")}
                            .checked=${!hidden.includes(cmd)}
                            @change=${(e: Event) => {
                              const show = (e.target as HTMLInputElement).checked;
                              edit(c, r.id, (x) => ({ ...x, hidden: show ? (x.hidden ?? []).filter((h) => h !== cmd) : [...new Set([...(x.hidden ?? []), cmd])] }));
                            }}
                          />
                          <label style="display:grid;gap:3px;min-width:0">
                            <input
                              type="text"
                              maxlength="40"
                              placeholder=${usual}
                              .value=${r.labels?.[cmd] ?? ""}
                              @change=${(e: Event) => {
                                const v = (e.target as HTMLInputElement).value.trim().slice(0, 40);
                                edit(c, r.id, (x) => {
                                  const labels = { ...(x.labels ?? {}) };
                                  if (v) labels[cmd] = v;
                                  else delete labels[cmd];
                                  return { ...x, labels };
                                });
                              }}
                            />
                            <small dir="ltr" style="justify-self:start;font-size:11px;color:var(--sn-text-faint)">${cmd}</small>
                          </label>
                        </div>`;
                      })}`
                  : html`<p class="field-hint">${found === "error" ? t("remote_list_failed") : t("remote_no_buttons")}</p>`}
              </details>
              <div style="display:flex;gap:8px;flex-wrap:wrap">
                <button class="round" aria-label=${t("move_up")} ?disabled=${i === 0} @click=${() => mutate(c, (all) => move(all, i, i - 1))}>${icon(mdiArrowUp, 18)}</button>
                <button class="round" aria-label=${t("move_down")} ?disabled=${i === cards.length - 1} @click=${() => mutate(c, (all) => move(all, i, i + 1))}>${icon(mdiArrowDown, 18)}</button>
                <button
                  class="round"
                  aria-label=${t("delete")}
                  @click=${() =>
                    // An Apple TV whose volume went through this card goes back to its own.
                    mutate(c, (all) => all.filter((x) => x.id !== r.id).map((x) => (x.preset && x.volume === r.id ? { ...x, volume: undefined } : x)))}
                >
                  ${icon(mdiDelete, 18)}
                </button>
              </div>
            </fieldset>`;
          },
        )}
        <label class="field" style="margin-top:12px">
          <span>${t("add_remote")}</span>
          ${found === undefined
            ? html`<small class="field-hint">${t("loading")}</small>`
            : found === "error"
              ? html`<small class="field-hint">${t("remote_list_failed")}</small>`
              : pairs.length || tvs.length
                ? html`<select
                    @change=${(e: Event) => {
                      const sel = e.target as HTMLSelectElement;
                      const [what, n] = [sel.value[0], Number(sel.value.slice(1))];
                      sel.value = "";
                      const tv = what === "a" ? tvs[n] : undefined;
                      const pick = what === "l" ? pairs[n] : undefined;
                      if (tv) mutate(c, (all) => [...all, { id: newId(), name: tv.name.slice(0, 80), entity: tv.entity, preset: "apple_tv", kind: "tv" }]);
                      else if (pick)
                        mutate(c, (all) => [...all, { id: newId(), name: pretty(pick.device), entity: pick.entity, device: pick.device, kind: guessKind(pick.device) }]);
                    }}
                  >
                    <option value="" selected>${t("choose")}</option>
                    ${tvs.map((tv, n) => html`<option value="a${n}">${tv.name}</option>`)}
                    ${pairs.map((p, n) => html`<option value="l${n}">${nameOf(hass, p.entity)} · ${p.device}</option>`)}
                  </select>`
                : cards.length
                  ? html`<small class="field-hint">${t("remote_all_added")}</small>`
                  : html`<small class="field-hint">${t("remote_none_found")}</small>`}
        </label>
      `;
    },
  });
}
