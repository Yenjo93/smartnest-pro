// Luxury phone home cards for the Liquid Glass theme: each room gets a large card with a live cropped
// photorealistic view of that exact room (reacting to day/night and that room's own lights) and one-thumb controls.
import { LitElement, css, html, nothing } from "lit";
import { customElement, property } from "lit/decorators.js";
import {
  mdiBlindsHorizontal,
  mdiBlindsHorizontalClosed,
  mdiChevronLeft,
  mdiChevronRight,
  mdiLightbulb,
  mdiLightbulbOutline,
  mdiSnowflake,
  mdiFire,
  mdiThermostat,
  mdiTelevision,
  mdiWaterPercent,
} from "@mdi/js";
import type { Ctx } from "../ctx";
import type { HassEntity, PlanFloor, PlanRoom } from "../types";
import { shared } from "../styles";
import { icon } from "../ui/icon";
import { areas, domainOf, entitiesIn, isOn, roomInfo, unavailable } from "../ha";
import { noMenu, onHold } from "../ui/hold";
import { hasPhoto, photoCalibration, roomPhotoCrop, sunCycle } from "../plan/photo-proj";
import { roomLive } from "../plan/live";

function findPlanRoom(floors: PlanFloor[], areaId: string): { floor: PlanFloor; room: PlanRoom } | undefined {
  for (const floor of floors) {
    const room = floor.rooms.find((r) => r.area === areaId);
    if (room) return { floor, room };
  }
  return undefined;
}

function coverPos(s: HassEntity): number {
  const p = s.attributes.current_position;
  if (typeof p === "number" && Number.isFinite(p)) return Math.round(p);
  return s.state === "closed" ? 0 : 100;
}

@customElement("sn-glass-rooms")
export class SnGlassRooms extends LitElement {
  @property({ attribute: false }) ctx!: Ctx;

  private toggleRoomLights(ids: string[]) {
    const { hass } = this.ctx;
    const anyOn = ids.some((id) => isOn(hass.states[id]));
    const service = anyOn ? "turn_off" : "turn_on";
    void hass.callService("light", service, { entity_id: ids });
  }

  private setRoomBrightness(ids: string[], pct: number) {
    const brightness = Math.max(1, Math.round((pct / 100) * 255));
    void this.ctx.hass.callService("light", "turn_on", { entity_id: ids, brightness });
  }

  private toggleRoomCovers(ids: string[]) {
    const { hass } = this.ctx;
    const avg = ids.reduce((a, id) => a + coverPos(hass.states[id]), 0) / ids.length;
    const service = avg > 20 ? "close_cover" : "open_cover";
    void hass.callService("cover", service, { entity_id: ids });
  }

  render() {
    const { hass, config, rtl } = this.ctx;
    const hidden = config.pages.rooms?.hidden ?? [];
    const order = config.pages.rooms?.order ?? [];
    const list = areas(hass)
      .filter((a) => !hidden.includes(a.area_id))
      .sort((a, b) => {
        const ia = order.indexOf(a.area_id);
        const ib = order.indexOf(b.area_id);
        if (ia >= 0 && ib >= 0) return ia - ib;
        if (ia >= 0) return -1;
        if (ib >= 0) return 1;
        return 0;
      });

    if (!list.length) return nothing;
    const { night } = sunCycle(hass, config.settings.plan_dark);

    return html`<div class="grid">
      ${list.map((area, idx) => {
        const override = config.rooms[area.area_id];
        const info = roomInfo(hass, area.area_id, override);
        const ids = entitiesIn(hass, area.area_id, override?.hidden);
        const lights = ids.filter((id) => domainOf(id) === "light" && !unavailable(hass.states[id]));
        const litLights = lights.filter((id) => isOn(hass.states[id]));
        const lightsOn = litLights.length > 0;
        const dimmable = litLights.filter((id) => {
          const modes = (hass.states[id]?.attributes.supported_color_modes as string[] | undefined) ?? [];
          return typeof hass.states[id]?.attributes.brightness === "number" || modes.some((m) => m !== "onoff");
        });
        const avgBrightness = litLights.length
          ? Math.round(
              (litLights.reduce((acc, id) => {
                const b = hass.states[id]?.attributes.brightness;
                return acc + (typeof b === "number" ? b / 255 : 1);
              }, 0) /
                litLights.length) *
                100,
            )
          : 0;

        const covers = ids.filter((id) => domainOf(id) === "cover" && !unavailable(hass.states[id]));
        const avgCover = covers.length ? Math.round(covers.reduce((a, id) => a + coverPos(hass.states[id]), 0) / covers.length) : undefined;

        const acId = info.climate && hass.states[info.climate] && !unavailable(hass.states[info.climate]) ? info.climate : undefined;
        const acSt = acId ? hass.states[acId] : undefined;
        const acOn = acSt && !["off", "unavailable", "unknown"].includes(acSt.state);
        const acMode = acOn ? String(acSt!.attributes.hvac_action ?? acSt!.state) : "";
        const acKind = /heat/.test(acMode) ? "heat" : /cool/.test(acMode) ? "cool" : acOn ? "on" : "";

        const tvId = ids.find((id) => domainOf(id) === "media_player" && !["off", "standby", "unavailable", "unknown"].includes(hass.states[id]?.state ?? ""));
        const tvSt = tvId ? hass.states[tvId] : undefined;

        const live = roomLive(hass, config, area.area_id, area.area_id);
        const rgb = live.light?.rgb;
        const glowColor = rgb ? `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})` : "#ffc76e";

        const match = findPlanRoom(config.plan.floors, area.area_id);
        const photoFloor = match && hasPhoto(match.floor) ? match.floor : undefined;
        const photo = photoFloor?.photo;
        const crop = photoFloor && match ? roomPhotoCrop(photoFloor, match.room, photoCalibration(photoFloor)) : undefined;

        const dayUrl = photo?.day || photo?.night_off || photo?.night_on;
        const nightOffUrl = photo?.night_off || dayUrl;
        const nightOnUrl = photo?.night_on || dayUrl;

        // Exact centering crop: moves (cx, cy) of the 16:10 render to the exact centre of the card banner at zoom `scale`.
        const imgStyle = crop
          ? `transform: translate(-50%, -50%) scale(${crop.scale.toFixed(2)}) translate(${((0.5 - crop.cx) * 100).toFixed(2)}%, ${((0.5 - crop.cy) * 100).toFixed(2)}%);`
          : "";
        const nightOnOp = lightsOn ? Math.min(1, (0.4 + 0.6 * (avgBrightness / 100 || 1)) * (0.35 + 0.65 * night)) : 0;
        const displayName = override?.name || area.name;

        return html`<article
          class="card ${lightsOn ? "lit" : ""} ${acKind}"
          style="--i:${idx}; --glow:${glowColor}"
        >
          <div class="hero ${photo && crop ? "" : "plain"}" @click=${() => this.ctx.selectRoom(area.area_id)}>
            ${photo && crop
              ? html`<div class="photo-wrap">
                  ${dayUrl ? html`<img class="img" src=${dayUrl} alt="" draggable="false" style=${imgStyle} />` : nothing}
                  ${nightOffUrl && nightOffUrl !== dayUrl
                    ? html`<img class="img" src=${nightOffUrl} alt="" draggable="false" style="${imgStyle} opacity:${night.toFixed(3)}" />`
                    : nothing}
                  ${nightOnUrl && lightsOn
                    ? html`<img class="img" src=${nightOnUrl} alt="" draggable="false" style="${imgStyle} opacity:${nightOnOp.toFixed(3)}" />`
                    : nothing}
                </div>`
              : html`<div class="fallback-bg"></div>`}
            <div class="scrim"></div>
            <div class="hero-top">
              <div class="title-col">
                <h3>${displayName}</h3>
                <div class="meta">
                  ${info.occupied
                    ? html`<span class="occ"><i class="dot"></i>${info.people ? `${info.people}` : rtl ? "في حدا" : "Occupied"}</span>`
                    : nothing}
                  ${lightsOn
                    ? html`<span class="lit-tag">${litLights.length === 1 ? (rtl ? "ضو شغّال" : "1 light") : rtl ? `${litLights.length} أضوية` : `${litLights.length} lights`}</span>`
                    : html`<span class="dim-tag">${rtl ? "الأضوية مطفية" : "Lights off"}</span>`}
                </div>
              </div>
              <div class="chips">
                ${info.temperature !== undefined
                  ? html`<span class="stat">${info.temperature.toFixed(1)}°</span>`
                  : nothing}
                ${info.humidity !== undefined
                  ? html`<span class="stat sub">${icon(mdiWaterPercent, 13)}${Math.round(info.humidity)}%</span>`
                  : nothing}
                <span class="chev">${icon(rtl ? mdiChevronLeft : mdiChevronRight, 18)}</span>
              </div>
            </div>
          </div>

          <div class="controls">
            ${lights.length
              ? html`<button
                  class="act light ${lightsOn ? "on" : ""}"
                  @click=${() => this.toggleRoomLights(lights)}
                  @pointerdown=${(e: PointerEvent) => onHold(e, () => this.ctx.openEntity(lights[0]))}
                  @contextmenu=${noMenu}
                >
                  <span class="orb">${icon(lightsOn ? mdiLightbulb : mdiLightbulbOutline, 19)}</span>
                  <span class="lbl">
                    <b>${rtl ? "الضو" : "Lights"}</b>
                    <small>${lightsOn ? `${avgBrightness}%` : rtl ? "طافي" : "Off"}</small>
                  </span>
                </button>`
              : nothing}

            ${acId && acSt
              ? html`<button
                  class="act climate ${acKind}"
                  @click=${() => this.ctx.openEntity(acId)}
                >
                  <span class="orb">${icon(acKind === "cool" ? mdiSnowflake : acKind === "heat" ? mdiFire : mdiThermostat, 19)}</span>
                  <span class="lbl">
                    <b>${rtl ? "المكيف" : "AC"}</b>
                    <small>${acOn && typeof acSt.attributes.temperature === "number" ? `${acSt.attributes.temperature}°` : rtl ? "طافي" : "Off"}</small>
                  </span>
                </button>`
              : nothing}

            ${covers.length && avgCover !== undefined
              ? html`<button
                  class="act cover ${avgCover < 25 ? "closed" : ""}"
                  @click=${() => this.toggleRoomCovers(covers)}
                  @pointerdown=${(e: PointerEvent) => onHold(e, () => this.ctx.openEntity(covers[0]))}
                  @contextmenu=${noMenu}
                >
                  <span class="orb">${icon(avgCover < 25 ? mdiBlindsHorizontalClosed : mdiBlindsHorizontal, 19)}</span>
                  <span class="lbl">
                    <b>${covers.length > 1 ? (rtl ? "الستائر" : "Shades") : rtl ? "الستارة" : "Shade"}</b>
                    <small>${avgCover}%</small>
                  </span>
                </button>`
              : nothing}

            ${tvId && tvSt
              ? html`<button class="act media on" @click=${() => this.ctx.openEntity(tvId)}>
                  <span class="orb">${icon(mdiTelevision, 18)}</span>
                  <span class="lbl">
                    <b>${tvSt.attributes.app_name || (rtl ? "تلفزيون" : "TV")}</b>
                    <small>${rtl ? "شغّال" : "On"}</small>
                  </span>
                </button>`
              : nothing}
          </div>

          ${lightsOn && dimmable.length
            ? html`<div class="dimmer">
                <input
                  type="range"
                  min="5"
                  max="100"
                  step="5"
                  .value=${String(avgBrightness || 100)}
                  aria-label=${rtl ? "سطوع الإضاءة" : "Light brightness"}
                  @change=${(e: Event) => this.setRoomBrightness(dimmable, Number((e.target as HTMLInputElement).value))}
                />
              </div>`
            : nothing}
        </article>`;
      })}
    </div>`;
  }

  static styles = [
    shared,
    css`
      :host {
        display: block;
      }
      .grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 14px;
      }
      @media (min-width: 540px) {
        .grid {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
      }
      .card {
        position: relative;
        overflow: hidden;
        border-radius: 26px;
        background: var(--sn-glass-fill, rgba(20, 24, 38, 0.56));
        border: 1px solid var(--sn-glass-border, rgba(255, 255, 255, 0.16));
        backdrop-filter: var(--sn-blur, blur(22px));
        -webkit-backdrop-filter: var(--sn-blur, blur(22px));
        box-shadow: var(--sn-shadow), inset 0 1px 0 var(--sn-glass-hi, rgba(255, 255, 255, 0.25));
        transition: border-color 0.3s ease, box-shadow 0.3s ease;
        animation: card-rise 0.45s cubic-bezier(0.2, 1.15, 0.4, 1) both;
        animation-delay: calc(var(--i, 0) * 45ms);
      }
      .card.lit {
        border-color: color-mix(in srgb, var(--glow) 40%, rgba(255, 255, 255, 0.22));
        box-shadow: var(--sn-shadow), 0 0 28px -14px var(--glow), inset 0 1px 0 var(--sn-glass-hi, rgba(255, 255, 255, 0.32));
      }
      @keyframes card-rise {
        from {
          opacity: 0;
          transform: translateY(12px) scale(0.98);
        }
        to {
          opacity: 1;
          transform: translateY(0) scale(1);
        }
      }
      .hero {
        position: relative;
        height: 152px;
        overflow: hidden;
        cursor: pointer;
        background: radial-gradient(circle at 70% 25%, rgba(65, 92, 155, 0.32), rgba(10, 14, 24, 0.85));
      }
      /* A home with no room pictures: the card keeps its name and readings, without the empty picture space. */
      .hero.plain {
        height: 64px;
      }
      .photo-wrap {
        position: absolute;
        inset: 0;
        overflow: hidden;
      }
      .photo-wrap .img {
        position: absolute;
        left: 50%;
        top: 50%;
        width: 100%;
        height: auto;
        transform-origin: center center;
        pointer-events: none;
        user-select: none;
        transition: opacity 0.6s ease;
      }
      .fallback-bg {
        position: absolute;
        inset: 0;
        background: radial-gradient(circle at 25% 20%, color-mix(in srgb, var(--glow) 28%, transparent), transparent 65%),
          linear-gradient(135deg, rgba(28, 36, 58, 0.8), rgba(12, 16, 28, 0.92));
      }
      .scrim {
        position: absolute;
        inset: 0;
        background: linear-gradient(180deg, rgba(8, 12, 22, 0.62) 0%, rgba(8, 12, 22, 0.14) 52%, rgba(8, 12, 22, 0.78) 100%);
        pointer-events: none;
      }
      .hero-top {
        position: relative;
        z-index: 1;
        height: 100%;
        padding: 14px 16px;
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 10px;
      }
      .title-col {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        height: 100%;
        min-width: 0;
      }
      .title-col h3 {
        margin: 0;
        font-size: 18px;
        font-weight: 600;
        letter-spacing: -0.01em;
        color: #fff;
        text-shadow: 0 2px 10px rgba(0, 0, 0, 0.55);
      }
      .meta {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px;
      }
      .meta span {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 3px 9px;
        border-radius: 999px;
        font-size: 11.5px;
        font-weight: 500;
        background: rgba(12, 16, 28, 0.55);
        border: 1px solid rgba(255, 255, 255, 0.16);
        color: rgba(255, 255, 255, 0.9);
        backdrop-filter: blur(8px);
        -webkit-backdrop-filter: blur(8px);
      }
      .meta .lit-tag {
        background: color-mix(in srgb, var(--glow) 28%, rgba(16, 18, 28, 0.62));
        border-color: color-mix(in srgb, var(--glow) 55%, rgba(255, 255, 255, 0.25));
      }
      .meta .dim-tag {
        color: rgba(255, 255, 255, 0.68);
      }
      .dot {
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: #5ee69c;
        box-shadow: 0 0 8px #5ee69c;
      }
      .chips {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        flex: none;
      }
      .stat {
        display: inline-flex;
        align-items: center;
        gap: 2px;
        padding: 4px 9px;
        border-radius: 999px;
        font-size: 12.5px;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        background: rgba(12, 16, 28, 0.58);
        border: 1px solid rgba(255, 255, 255, 0.18);
        color: #fff;
        backdrop-filter: blur(8px);
        -webkit-backdrop-filter: blur(8px);
      }
      .stat.sub {
        font-size: 11.5px;
        color: rgba(255, 255, 255, 0.82);
      }
      .chev {
        display: grid;
        place-items: center;
        width: 28px;
        height: 28px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.14);
        color: #fff;
      }
      .controls {
        display: flex;
        flex-wrap: nowrap;
        gap: 8px;
        padding: 11px 12px 12px;
        overflow-x: auto;
        scrollbar-width: none;
      }
      .controls::-webkit-scrollbar {
        display: none;
      }
      .act {
        flex: 1 0 auto;
        min-width: 96px;
        display: inline-flex;
        align-items: center;
        gap: 9px;
        height: 48px;
        padding: 0 12px 0 7px;
        border-radius: 18px;
        border: 1px solid rgba(255, 255, 255, 0.12);
        background: rgba(255, 255, 255, 0.06);
        color: var(--sn-text);
        cursor: pointer;
        text-align: start;
        transition: transform 0.14s ease, background 0.2s ease, border-color 0.2s ease;
        -webkit-user-select: none;
        user-select: none;
      }
      :host-context([dir="rtl"]) .act {
        padding: 0 7px 0 12px;
      }
      .act:active {
        transform: scale(0.96);
      }
      .act .orb {
        display: grid;
        place-items: center;
        flex: none;
        width: 34px;
        height: 34px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.1);
        color: rgba(255, 255, 255, 0.85);
        transition: background 0.25s ease, box-shadow 0.25s ease, color 0.25s ease;
      }
      .act.light.on {
        background: color-mix(in srgb, var(--glow) 18%, rgba(255, 255, 255, 0.08));
        border-color: color-mix(in srgb, var(--glow) 45%, rgba(255, 255, 255, 0.18));
      }
      .act.light.on .orb {
        color: #1a1408;
        background: radial-gradient(circle at 30% 25%, #fff 0%, var(--glow) 60%, color-mix(in srgb, var(--glow) 75%, #000) 100%);
        box-shadow: 0 0 16px -2px var(--glow);
      }
      .act.climate.cool {
        background: rgba(92, 188, 255, 0.16);
        border-color: rgba(110, 206, 255, 0.42);
      }
      .act.climate.cool .orb {
        background: rgba(102, 204, 255, 0.28);
        color: #9ce2ff;
      }
      .act.climate.heat {
        background: rgba(255, 148, 76, 0.18);
        border-color: rgba(255, 166, 98, 0.45);
      }
      .act.climate.heat .orb {
        background: rgba(255, 152, 82, 0.28);
        color: #ffc596;
      }
      .act.cover.closed {
        background: rgba(130, 174, 255, 0.14);
        border-color: rgba(145, 188, 255, 0.36);
      }
      .act.media.on {
        background: rgba(138, 122, 255, 0.18);
        border-color: rgba(154, 142, 255, 0.42);
      }
      .act.media.on .orb {
        background: rgba(148, 134, 255, 0.32);
        color: #d6d0ff;
      }
      .lbl {
        display: grid;
        gap: 1px;
        min-width: 0;
      }
      .lbl b {
        font-size: 13px;
        font-weight: 600;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .lbl small {
        font-size: 11.5px;
        color: var(--sn-text-dim);
        font-variant-numeric: tabular-nums;
      }
      .dimmer {
        padding: 0 14px 13px;
      }
      .dimmer input[type="range"] {
        width: 100%;
        height: 6px;
        border-radius: 999px;
        appearance: none;
        -webkit-appearance: none;
        background: linear-gradient(90deg, rgba(255, 255, 255, 0.15), var(--glow));
        outline: none;
        cursor: pointer;
      }
      .dimmer input[type="range"]::-webkit-slider-thumb {
        appearance: none;
        -webkit-appearance: none;
        width: 22px;
        height: 22px;
        border-radius: 50%;
        background: #fff;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.4), 0 0 12px var(--glow);
        border: 2px solid color-mix(in srgb, var(--glow) 70%, #fff);
      }
      @media (prefers-reduced-motion: reduce) {
        .card {
          animation: none;
        }
      }
    `,
  ];
}
