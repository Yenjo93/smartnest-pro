// The Remotes page: one card per learned device of an IR/RF remote (Broadlink, Tuya Local), kept in the layout under
// pages.remotes. Its buttons are the command names learned in Home Assistant, which the server reads for each screen
// (smartnest_pro/remotes/list, names only). A tap sends remote.send_command through the panel's action path.
import { LitElement, css, html, nothing, type TemplateResult } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { repeat } from "lit/directives/repeat.js";
import {
  mdiAirConditioner,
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
  mdiGestureTapButton,
  mdiHomeOutline,
  mdiImport,
  mdiInformationOutline,
  mdiLightbulbOutline,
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
  mdiSkipNext,
  mdiSkipPrevious,
  mdiSpeaker,
  mdiStop,
  mdiSurroundSound,
  mdiTelevision,
  mdiTelevisionGuide,
  mdiTuneVertical,
  mdiVideoInputHdmi,
  mdiVolumeMinus,
  mdiVolumeOff,
  mdiVolumePlus,
  mdiWaveform,
} from "@mdi/js";
import type { Ctx } from "../ctx";
import type { Key } from "../i18n";
import type { ProConfig, RemoteCard, RemoteKind } from "../types";
import { shared } from "../styles";
import { icon } from "../ui/icon";
import { nameOf } from "../ha";
import { selectField, textField } from "../ui/fields";
import { noMenu } from "../ui/hold";
import { newId } from "../config";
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

/** The remotes as saved, cleaned: a hand-edited layout never breaks the page. */
export function remoteCards(config: ProConfig): RemoteCard[] {
  const raw = config.pages[REMOTES_PAGE]?.remotes;
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((r) => r && typeof r === "object" && typeof r.entity === "string" && r.entity.startsWith("remote.") && typeof r.device === "string" && !!r.device)
    .slice(0, 40)
    .map((r) => ({
      id: typeof r.id === "string" && r.id ? r.id : `${r.entity}:${r.device}`,
      name: typeof r.name === "string" ? r.name.slice(0, 80) : "",
      entity: r.entity,
      device: r.device,
      kind: KINDS.includes(r.kind as RemoteKind) ? r.kind : "remote",
      labels:
        r.labels && typeof r.labels === "object" && !Array.isArray(r.labels)
          ? Object.fromEntries(Object.entries(r.labels).filter((e): e is [string, string] => typeof e[1] === "string" && !!e[1].trim()))
          : {},
      hidden: Array.isArray(r.hidden) ? r.hidden.filter((c): c is string => typeof c === "string") : [],
    }));
}

/** "speakers" → "Speakers", "living_room_tv" → "Living room tv". */
const pretty = (name: string) => {
  const s = name.replace(/[_-]+/g, " ").trim();
  return s ? s[0].toLocaleUpperCase() + s.slice(1) : name;
};

const cardName = (r: RemoteCard) => r.name.trim() || pretty(r.device);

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

@customElement("sn-remotes-page")
export class SnRemotesPage extends LitElement {
  @property({ attribute: false }) ctx!: Ctx;
  /** What the server found; "error" when it couldn't be asked. */
  @state() private found?: RemoteInfo[] | "error";
  /** The last button that went through, shown for a moment on its card. */
  @state() private sent?: { card: string; command: string; label: string };
  private sentTimer?: number;
  private hold?: { stop: boolean };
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
   * Sends one button. A failure shows in the panel's own status bar (the action path does that); one that went through
   * lights the remote's IR window and names the button on the card for a moment.
   */
  private async send(r: RemoteCard, b: Button): Promise<boolean> {
    const result = (await this.ctx.hass
      .callService("remote", "send_command", { entity_id: r.entity, device: r.device, command: b.command })
      .catch(() => undefined)) as { success?: boolean } | undefined;
    if (result?.success !== true) return false;
    this.sent = { card: r.id, command: b.command, label: b.label };
    clearTimeout(this.sentTimer);
    this.sentTimer = window.setTimeout(() => (this.sent = undefined), 1400);
    return true;
  }

  /** Sends after the presses before it. False when it failed, was dropped, or too many are waiting. */
  private queued(r: RemoteCard, b: Button): Promise<boolean> {
    if (this.waiting >= MAX_WAITING) return Promise.resolve(false);
    this.waiting++;
    const round = this.round;
    const run = this.queue.then(async () => {
      if (round !== this.round) return false;
      const ok = await this.send(r, b);
      if (!ok) this.round++;
      return ok;
    });
    this.queue = run.finally(() => this.waiting--);
    return run;
  }

  private press(r: RemoteCard, b: Button) {
    navigator.vibrate?.(8);
    void this.queued(r, b);
  }

  /** Volume: sends at once, and again while held. Each send waits for the one before, so nothing piles up. */
  private startHold(e: PointerEvent, r: RemoteCard, b: Button) {
    // Some browsers still deliver pointer events to a disabled button (an offline remote).
    if (e.button !== 0 || (e.currentTarget as HTMLButtonElement).disabled) return;
    try {
      // Keeps the release on this button even when the finger slides off it.
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    } catch {
      /* not a live pointer: the release still stops it */
    }
    this.stopHold();
    const hold = { stop: false };
    this.hold = hold;
    navigator.vibrate?.(8);
    void (async () => {
      for (let i = 0; i < MAX_SENDS && !hold.stop; i++) {
        const started = Date.now();
        if (!(await this.queued(r, b))) break;
        await sleep(Math.max(0, (i === 0 ? FIRST_REPEAT_MS : REPEAT_MS) - (Date.now() - started)));
      }
      if (this.hold === hold) this.hold = undefined;
    })();
  }

  private stopHold = () => {
    if (this.hold) this.hold.stop = true;
    this.hold = undefined;
  };

  /** A round key shows its icon (or short text, like OK and digits); a chip key shows its icon and its name. */
  private key(r: RemoteCard, b: Button, cls = "key", off = false): TemplateResult {
    const lit = this.sent?.card === r.id && this.sent.command === b.command;
    const face =
      cls === "chip-key"
        ? html`${b.icon ? icon(b.icon, 18) : nothing}<span dir="auto">${b.label}</span>`
        : b.icon
          ? icon(b.icon, cls.includes("small") ? 20 : 24)
          : html`<span class="txt">${b.label}</span>`;
    // Back points the way the page reads; the d-pad and the player keep physical directions.
    const flip = b.norm === "back" && this.ctx.rtl;
    return html`<button class="${cls} ${lit ? "sent" : ""} ${flip ? "flip" : ""}" title=${b.label} aria-label=${b.label} ?disabled=${off} @click=${() => this.press(r, b)}>${face}</button>`;
  }

  /** A volume (repeats while held) or channel rocker: + on top, − below. */
  private rocker(r: RemoteCard, up: Button | undefined, down: Button | undefined, caption: string, repeats: boolean, off: boolean) {
    if (!up && !down) return nothing;
    const half = (b: Button | undefined, glyph: string) => {
      if (!b) return html`<span class="half blank"></span>`;
      const lit = this.sent?.card === r.id && this.sent.command === b.command;
      return repeats
        ? html`<button
            class="half ${lit ? "sent" : ""}"
            title=${b.label}
            aria-label=${b.label}
            ?disabled=${off}
            @pointerdown=${(e: PointerEvent) => this.startHold(e, r, b)}
            @pointerup=${this.stopHold}
            @pointercancel=${this.stopHold}
            @pointerleave=${this.stopHold}
            @lostpointercapture=${this.stopHold}
            @contextmenu=${noMenu}
            @click=${(e: MouseEvent) => {
              // A keyboard press (Enter or Space) has no pointer before it: send once.
              if (e.detail === 0) this.press(r, b);
            }}
          >
            ${icon(glyph, 24)}
          </button>`
        : html`<button class="half ${lit ? "sent" : ""}" title=${b.label} aria-label=${b.label} ?disabled=${off} @click=${() => this.press(r, b)}>${icon(glyph, 24)}</button>`;
    };
    return html`<div class="rocker">${half(up, mdiPlus)}<span class="rocker-cap">${caption}</span>${half(down, mdiMinus)}</div>`;
  }

  private dpad(r: RemoteCard, by: Map<string, Button>, off: boolean) {
    const cell = (norm: string, area: string) => {
      const b = by.get(norm);
      return b ? html`<div style="grid-area:${area}">${this.key(r, b, norm === "ok" ? "key ok" : "key arrow", off)}</div>` : nothing;
    };
    return html`<div class="dpad">${cell("up", "u")}${cell("left", "l")}${cell("ok", "c")}${cell("right", "r")}${cell("down", "d")}</div>`;
  }

  private card(r: RemoteCard): TemplateResult {
    const c = this.ctx;
    const { t, hass } = c;
    const s = hass.states[r.entity];
    // Only a remote Home Assistant can't reach is greyed out: some IR remotes report "unknown" and still send.
    const off = !s || s.state === "unavailable";
    const info = Array.isArray(this.found) ? this.found.find((f) => f.entity_id === r.entity) : undefined;
    const commands = info?.devices[r.device] ?? [];
    const buttons = commands.filter((cmd) => !(r.hidden ?? []).includes(cmd)).map((cmd) => describe(c, cmd, r.labels));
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
    const lit = this.sent?.card === r.id;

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
              ${this.rocker(r, by.get("volume_up"), by.get("volume_down"), t("remote_vol"), true, off)}
              ${hasDpad ? this.dpad(r, by, off) : nothing}
              ${this.rocker(r, by.get("channel_up"), by.get("channel_down"), t("remote_ch"), false, off)}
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

    return html`<section class="glass remote ${off ? "off" : ""}" aria-label=${cardName(r)}>
      <span class="ir ${lit ? "lit" : ""}" aria-hidden="true"></span>
      <header class="head">
        <span class="badge">${icon(KIND_ICONS[r.kind ?? "remote"], 22)}</span>
        <span class="titles">
          <span class="name" dir="auto">${cardName(r)}</span>
          <span class="sub">${off ? t("remote_offline") : nameOf(hass, r.entity)}</span>
        </span>
      </header>
      <div class="note" role="status" aria-live="polite">${lit ? html`✓ ${this.sent!.label}` : nothing}</div>
      ${body}
    </section>`;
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
        ? html`<div class="grid" style="--min: 300px">${repeat(cards, (r) => r.id, (r) => this.card(r))}</div>`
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
    `,
  ];
}

/** Writes the remotes back cleaned, without empty names or lists, into the draft. */
const mutate = (c: Ctx, fn: (list: RemoteCard[]) => RemoteCard[]) =>
  c.update((d) => {
    const p = (d.pages[REMOTES_PAGE] ??= {});
    p.remotes = fn(remoteCards(d)).map(({ labels, hidden, ...r }) => ({
      ...r,
      ...(labels && Object.keys(labels).length ? { labels } : {}),
      ...(hidden && hidden.length ? { hidden } : {}),
    }));
  });

const edit = (c: Ctx, id: string, fn: (r: RemoteCard) => RemoteCard) => mutate(c, (all) => all.map((x) => (x.id === id ? fn(x) : x)));

const move = <T>(list: T[], a: number, b: number): T[] => {
  if (b < 0 || b >= list.length) return list;
  const next = [...list];
  [next[a], next[b]] = [next[b], next[a]];
  return next;
};

/**
 * Edit mode: add a remote from what the server found, then name it, pick its icon, rename or leave out its buttons,
 * order and remove it. Changes go into the draft and are saved with Save, like the rest.
 */
export function remoteSettings(ctx: Ctx, found: RemoteInfo[] | "error" | undefined) {
  ctx.showSheet({
    title: ctx.t("remotes"),
    icon: mdiRemoteTv,
    render: (c) => {
      const { t, hass } = c;
      const cards = remoteCards(c.config);
      const commandsOf = (r: RemoteCard): string[] => {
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
      return html`
        ${repeat(
          cards,
          (r) => r.id,
          (r, i) => {
            const commands = commandsOf(r);
            const hidden = r.hidden ?? [];
            return html`<fieldset class="field" style="border:1px solid rgba(255,255,255,.18);border-radius:14px;padding:10px 12px;margin:12px 0">
              <legend style="padding:0 6px;font-size:13px;color:var(--sn-text-dim)">${nameOf(hass, r.entity)} · <span dir="ltr">${r.device}</span></legend>
              ${textField(t("remote_name"), r.name, (v) => edit(c, r.id, (x) => ({ ...x, name: v.trim().slice(0, 80) })))}
              ${selectField(
                t("remote_kind"),
                r.kind ?? "remote",
                KINDS.map((k) => [k, t(`kind_${k}` as Key)] as [string, string]),
                (v) => edit(c, r.id, (x) => ({ ...x, kind: v as RemoteKind })),
              )}
              <details style="margin:0 0 12px">
                <summary style="cursor:pointer;font-size:14px;padding:6px 0">${t("remote_buttons", { n: commands.length })}</summary>
                ${commands.length
                  ? html`<p class="field-hint" style="margin:4px 0 10px">${t("remote_buttons_hint")}</p>
                      ${commands.map((cmd) => {
                        const usual = describe(c, cmd).label;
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
                <button class="round" aria-label=${t("delete")} @click=${() => mutate(c, (all) => all.filter((x) => x.id !== r.id))}>${icon(mdiDelete, 18)}</button>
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
              : pairs.length
                ? html`<select
                    @change=${(e: Event) => {
                      const sel = e.target as HTMLSelectElement;
                      const pick = pairs[Number(sel.value)];
                      sel.value = "";
                      if (!pick) return;
                      mutate(c, (all) => [...all, { id: newId(), name: pretty(pick.device), entity: pick.entity, device: pick.device, kind: guessKind(pick.device) }]);
                    }}
                  >
                    <option value="" selected>${t("choose")}</option>
                    ${pairs.map((p, n) => html`<option value=${n}>${nameOf(hass, p.entity)} · ${p.device}</option>`)}
                  </select>`
                : cards.length
                  ? html`<small class="field-hint">${t("remote_all_added")}</small>`
                  : html`<small class="field-hint">${t("remote_none_found")}</small>`}
        </label>
      `;
    },
  });
}
