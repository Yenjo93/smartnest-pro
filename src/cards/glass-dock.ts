import { LitElement, css, html, nothing } from "lit";
import { customElement, property } from "lit/decorators.js";
import { mdiClose, mdiLightbulbOffOutline, mdiPause, mdiPlay, mdiPlus, mdiSkipNext, mdiSkipPrevious } from "@mdi/js";
import type { Ctx } from "../ctx";
import type { HassEntity } from "../types";
import { shared } from "../styles";
import { entityIcon, icon } from "../ui/icon";
import { areas, domainOf, entitiesIn, isOn, nameOf, roomInfo, toggle, unavailable } from "../ha";
import { devicesSettings } from "../settings";
import { noMenu, onHold } from "../ui/hold";

const MAX_DOCK = 6;
/** A room counts as left alone once its presence sensor has been clear this long. */
const EMPTY_MS = 10 * 60_000;

/** What a favourite says under its name: a light's level, a room's temperature, how far a shade is open. */
function detail(ctx: Ctx, id: string, s: HassEntity): string {
  const d = domainOf(id);
  const a = s.attributes;
  if (unavailable(s)) return ctx.rtl ? "مش متصل" : "Offline";
  if (d === "light") return isOn(s) ? (typeof a.brightness === "number" ? `${Math.round((a.brightness / 255) * 100)}%` : ctx.rtl ? "شغّال" : "On") : ctx.rtl ? "طافي" : "Off";
  if (d === "climate") return s.state === "off" ? (ctx.rtl ? "طافي" : "Off") : typeof a.temperature === "number" ? `${a.temperature}°` : ctx.rtl ? "شغّال" : "On";
  if (d === "cover") return typeof a.current_position === "number" ? `${a.current_position}%` : s.state === "closed" ? (ctx.rtl ? "مسكّر" : "Closed") : ctx.rtl ? "مفتوح" : "Open";
  if (d === "lock") return s.state === "locked" ? (ctx.rtl ? "مقفول" : "Locked") : ctx.rtl ? "مفتوح" : "Unlocked";
  return isOn(s) ? (ctx.rtl ? "شغّال" : "On") : ctx.rtl ? "طافي" : "Off";
}

/** A lit colour light shows its own colour; anything else on is warm. */
function glow(s: HassEntity): string {
  const rgb = s.attributes.rgb_color as number[] | undefined;
  return rgb && rgb.length === 3 ? `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})` : "#ffc46b";
}

/**
 * Liquid glass look: the home's favourite devices in a row under the plan. A tap switches one, a hold opens it.
 * Uses the same list as the favourites card (`home.devices`), the first six.
 */
@customElement("sn-glass-dock")
export class SnGlassDock extends LitElement {
  @property({ attribute: false }) ctx!: Ctx;

  render() {
    const { config, hass, editing, t, rtl } = this.ctx;
    const ids = config.home.devices.filter((id) => hass.states[id]).slice(0, MAX_DOCK);
    if (!ids.length && !editing) return nothing;
    return html`<div class="dock ${rtl ? "rtl" : ""}">
      ${ids.map((id, i) => {
        const s = hass.states[id];
        const on = isOn(s) && !unavailable(s);
        return html`<button
          class="fav ${on ? "on" : ""}"
          style="--i:${i};--glow:${on ? glow(s) : "transparent"}"
          title=${nameOf(hass, id)}
          @click=${() => toggle(hass, id)}
          @pointerdown=${(e: PointerEvent) => onHold(e, () => this.ctx.openEntity(id))}
          @contextmenu=${noMenu}
        >
          <span class="orb">${icon(entityIcon(id, s), 22)}</span>
          <span class="txt"><b>${nameOf(hass, id)}</b><small>${detail(this.ctx, id, s)}</small></span>
        </button>`;
      })}
      ${editing
        ? html`<button class="fav add" aria-label=${t("favorite_devices")} title=${t("favorite_devices")} @click=${() => devicesSettings(this.ctx)}>
            <span class="orb">${icon(mdiPlus, 22)}</span>
          </button>`
        : nothing}
    </div>`;
  }

  static styles = [
    shared,
    css`
      :host {
        display: block;
        min-width: 0;
        max-width: 100%;
      }
      .dock {
        display: flex;
        gap: 6px;
        padding: 8px;
        max-width: 100%;
        overflow-x: auto;
        scrollbar-width: none;
        border-radius: 30px;
        background: var(--sn-glass-fill, var(--sn-glass));
        border: 1px solid var(--sn-glass-border);
        backdrop-filter: var(--sn-blur);
        -webkit-backdrop-filter: var(--sn-blur);
        box-shadow: var(--sn-shadow), inset 0 1px 0 var(--sn-glass-hi), var(--sn-glass-inner, 0 0 0 transparent);
      }
      .dock::-webkit-scrollbar {
        display: none;
      }
      .fav {
        flex: none;
        display: inline-flex;
        align-items: center;
        gap: 10px;
        height: 56px;
        padding: 0 16px 0 7px;
        border: 0;
        border-radius: 22px;
        background: transparent;
        color: var(--sn-text);
        cursor: pointer;
        text-align: start;
        -webkit-user-select: none;
        user-select: none;
        -webkit-touch-callout: none;
        transition: background 0.2s ease, transform 0.15s ease;
        animation: rise 0.5s cubic-bezier(0.2, 1.3, 0.4, 1) both;
        animation-delay: calc(var(--i, 0) * 45ms);
      }
      .dock.rtl .fav {
        padding: 0 7px 0 16px;
      }
      .fav:hover {
        background: rgba(255, 255, 255, 0.08);
      }
      .fav:active {
        transform: scale(0.95);
      }
      .fav.on {
        background: rgba(255, 255, 255, 0.1);
      }
      .orb {
        display: grid;
        place-items: center;
        flex: none;
        width: 42px;
        height: 42px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.12);
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.3);
        transition: background 0.35s ease, box-shadow 0.35s ease, color 0.35s ease, transform 0.35s cubic-bezier(0.3, 1.6, 0.5, 1);
      }
      .fav.on .orb {
        color: #1a1408;
        background: radial-gradient(circle at 30% 25%, #fff 0%, var(--glow) 55%, color-mix(in srgb, var(--glow) 75%, #000) 100%);
        box-shadow: 0 0 22px -2px var(--glow), inset 0 1px 0 rgba(255, 255, 255, 0.85);
        transform: scale(1.04);
      }
      .txt {
        display: grid;
        gap: 1px;
        min-width: 0;
      }
      .txt b {
        max-width: 120px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 13.5px;
        font-weight: 500;
      }
      .txt small {
        font-size: 12px;
        color: var(--sn-text-dim);
        font-variant-numeric: tabular-nums;
      }
      .dock .fav.add {
        padding: 0 7px;
      }
      @keyframes rise {
        from {
          opacity: 0;
          transform: translateY(14px) scale(0.92);
        }
      }
    `,
  ];
}

/** Liquid glass look: what is playing now, with its cover, in one small card. Nothing playing, nothing shown. */
@customElement("sn-now-playing")
export class SnNowPlaying extends LitElement {
  @property({ attribute: false }) ctx!: Ctx;

  render() {
    const { hass } = this.ctx;
    const id = Object.keys(hass.states).find((e) => e.startsWith("media_player.") && hass.states[e].state === "playing" && hass.states[e].attributes.media_title);
    if (!id) return nothing;
    const s = hass.states[id];
    const a = s.attributes;
    const f: number = a.supported_features ?? 0;
    const art = a.entity_picture as string | undefined;
    const sub = [a.media_artist, a.app_name ?? nameOf(hass, id)].filter(Boolean).join(" · ");
    const call = (service: string) => (e: Event) => {
      e.stopPropagation();
      void hass.callService("media_player", service, { entity_id: id });
    };
    return html`<div class="np" @click=${() => this.ctx.openEntity(id)}>
      <span class="art">${art ? html`<img src=${art} alt="" loading="lazy" />` : icon(entityIcon(id, s), 22)}</span>
      <span class="txt"><b>${a.media_title}</b><small>${sub}</small></span>
      <span class="eq" aria-hidden="true"><i></i><i></i><i></i></span>
      ${f & 16 ? html`<button class="ctl" aria-label="previous" @click=${call("media_previous_track")}>${icon(mdiSkipPrevious, 18)}</button>` : nothing}
      <button class="ctl main" aria-label="pause" @click=${call("media_play_pause")}>${icon(s.state === "playing" ? mdiPause : mdiPlay, 18)}</button>
      ${f & 32 ? html`<button class="ctl" aria-label="next" @click=${call("media_next_track")}>${icon(mdiSkipNext, 18)}</button>` : nothing}
    </div>`;
  }

  static styles = [
    shared,
    css`
      :host {
        display: block;
        max-width: 340px;
      }
      .np {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 7px 10px 7px 7px;
        border-radius: 24px;
        background: var(--sn-glass-fill, var(--sn-glass));
        border: 1px solid var(--sn-glass-border);
        backdrop-filter: var(--sn-blur);
        -webkit-backdrop-filter: var(--sn-blur);
        box-shadow: var(--sn-shadow), inset 0 1px 0 var(--sn-glass-hi);
        color: var(--sn-text);
        cursor: pointer;
        animation: rise 0.5s cubic-bezier(0.2, 1.3, 0.4, 1) both;
      }
      .art {
        display: grid;
        place-items: center;
        flex: none;
        width: 46px;
        height: 46px;
        border-radius: 16px;
        overflow: hidden;
        background: rgba(255, 255, 255, 0.12);
        box-shadow: 0 6px 16px -6px rgba(0, 0, 0, 0.7);
      }
      .art img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .txt {
        flex: 1;
        display: grid;
        gap: 1px;
        min-width: 0;
      }
      .txt b,
      .txt small {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .txt b {
        font-size: 13.5px;
        font-weight: 500;
      }
      .txt small {
        font-size: 12px;
        color: var(--sn-text-dim);
      }
      .eq {
        display: inline-flex;
        align-items: flex-end;
        gap: 2px;
        height: 14px;
        flex: none;
      }
      .eq i {
        width: 3px;
        height: 100%;
        border-radius: 2px;
        background: var(--sn-accent);
        transform-origin: bottom;
        animation: eq 0.9s ease-in-out infinite alternate;
      }
      .eq i:nth-child(2) {
        animation-duration: 0.6s;
      }
      .eq i:nth-child(3) {
        animation-duration: 1.1s;
      }
      .ctl {
        display: grid;
        place-items: center;
        flex: none;
        width: 34px;
        height: 34px;
        padding: 0;
        border: 0;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.1);
        color: inherit;
        cursor: pointer;
        transition: transform 0.15s ease;
      }
      .ctl:active {
        transform: scale(0.9);
      }
      .ctl.main {
        background: #fff;
        color: #10131c;
      }
      @keyframes eq {
        from {
          transform: scaleY(0.25);
        }
      }
      @keyframes rise {
        from {
          opacity: 0;
          transform: translateY(10px) scale(0.96);
        }
      }
    `,
  ];
}

/** Rooms closed for this visit, so a nudge someone waved away doesn't come back until the page is reloaded. */
const waved = new Set<string>();

/**
 * Liquid glass look: one gentle line when lights were left on in a room nobody is in. Only rooms with a presence
 * sensor count, and only after the room has been clear for ten minutes. One room at a time.
 */
@customElement("sn-glass-nudge")
export class SnGlassNudge extends LitElement {
  @property({ attribute: false }) ctx!: Ctx;

  private find(): { area: string; name: string; lights: string[] } | undefined {
    const { hass, config } = this.ctx;
    for (const a of areas(hass)) {
      if (waved.has(a.area_id)) continue;
      const o = config.rooms[a.area_id] ?? {};
      const ids = entitiesIn(hass, a.area_id, o.hidden);
      const occId =
        o.occupancy ??
        ids.find((id) => domainOf(id) === "binary_sensor" && ["occupancy", "presence"].includes(hass.states[id]?.attributes.device_class));
      const occ = occId ? hass.states[occId] : undefined;
      if (!occ || occ.state !== "off" || Date.now() - new Date(occ.last_changed).getTime() < EMPTY_MS) continue;
      if (roomInfo(hass, a.area_id, o).occupied) continue;
      const lights = ids.filter((id) => domainOf(id) === "light" && hass.states[id]?.state === "on");
      if (lights.length) return { area: a.area_id, name: o.name ?? a.name, lights };
    }
    return undefined;
  }

  render() {
    const hit = this.find();
    if (!hit) return nothing;
    const { rtl, hass } = this.ctx;
    const n = hit.lights.length;
    const text = rtl ? `${n === 1 ? "ضو شغّال" : `${n} أضوية شغّالة`} في ${hit.name} ومحدا فيها` : `${n} light${n > 1 ? "s" : ""} on in ${hit.name}, nobody there`;
    const off = () => {
      void hass.callService("light", "turn_off", { entity_id: hit.lights });
      waved.add(hit.area);
      this.requestUpdate();
    };
    const close = () => {
      waved.add(hit.area);
      this.requestUpdate();
    };
    return html`<div class="nudge" role="status">
      <span class="ic">${icon(mdiLightbulbOffOutline, 18)}</span>
      <span class="msg">${text}</span>
      <button class="do" @click=${off}>${rtl ? (n === 1 ? "طفّيه" : "طفّيهم") : "Turn off"}</button>
      <button class="x" aria-label=${rtl ? "إغلاق" : "Dismiss"} @click=${close}>${icon(mdiClose, 14)}</button>
    </div>`;
  }

  static styles = [
    shared,
    css`
      :host {
        display: block;
        max-width: 360px;
      }
      .nudge {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 8px 8px 8px 10px;
        border-radius: 22px;
        background: linear-gradient(155deg, rgba(255, 196, 107, 0.28), rgba(255, 196, 107, 0.1));
        border: 1px solid rgba(255, 210, 140, 0.4);
        backdrop-filter: var(--sn-blur);
        -webkit-backdrop-filter: var(--sn-blur);
        box-shadow: var(--sn-shadow), inset 0 1px 0 rgba(255, 235, 200, 0.5);
        color: var(--sn-text);
        font-size: 13px;
        animation: rise 0.5s cubic-bezier(0.2, 1.3, 0.4, 1) both;
      }
      .ic {
        display: grid;
        place-items: center;
        flex: none;
        width: 30px;
        height: 30px;
        border-radius: 50%;
        background: linear-gradient(145deg, #ffe2a8, #ffb347);
        color: #3a2400;
      }
      .msg {
        flex: 1;
        min-width: 0;
        line-height: 1.35;
      }
      .do {
        flex: none;
        height: 34px;
        padding: 0 14px;
        border: 0;
        border-radius: 999px;
        background: #fff;
        color: #2a1c00;
        font-size: 13px;
        font-weight: 500;
        cursor: pointer;
      }
      .x {
        display: grid;
        place-items: center;
        flex: none;
        width: 30px;
        height: 30px;
        padding: 0;
        border: 0;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.12);
        color: inherit;
        cursor: pointer;
      }
      @keyframes rise {
        from {
          opacity: 0;
          transform: translateY(10px) scale(0.96);
        }
      }
    `,
  ];
}
