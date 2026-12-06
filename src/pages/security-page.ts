import { LitElement, css, html, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { repeat } from "lit/directives/repeat.js";
import {
  mdiWeatherNight,
  mdiDragVertical,
  mdiStar,
  mdiStarOutline,
  mdiDoorClosed,
  mdiDoorOpen,
  mdiGarage,
  mdiGarageOpen,
  mdiLock,
  mdiLockOpenVariant,
  mdiShieldHome,
  mdiShieldLock,
  mdiShieldOff,
  mdiWindowClosedVariant,
  mdiWindowOpenVariant,
} from "@mdi/js";
import type { Ctx } from "../ctx";
import { shared } from "../styles";
import { icon } from "../ui/icon";
import { areaName, byDomain, nameOf, since } from "../ha";
import { onHold, noMenu } from "../ui/hold";
import { pageHead, pageStyles } from "./page";
import { hiddenButton, hideable, ordered, setOrder, shown } from "./hide";
import { subStream } from "../ui/stream";
import "../ui/live-video";
import { hasDoor } from "../popups/door-view";
import "../ui/night-check";

const OPENINGS = ["door", "window", "garage_door", "opening"];

/** Alarm, locks, doors and windows, and camera snapshots. Unlocking needs a hold, so a stray tap can't open the door. */
@customElement("sn-security-page")
export class SnSecurityPage extends LitElement {
  @property({ attribute: false }) ctx!: Ctx;
  private lock(id: string) {
    const { hass, t } = this.ctx;
    const s = hass.states[id];
    const locked = s.state === "locked";
    return html`<button
      class="glass tile lock ${locked ? "ok" : "warn"}"
      @click=${() => (locked ? this.ctx.toast(t("confirm_unlock")) : hass.callService("lock", "lock", { entity_id: id }))}
      @pointerdown=${(e: PointerEvent) => locked && onHold(e, () => hass.callService("lock", "unlock", { entity_id: id }))}
      @contextmenu=${noMenu}
    >
      <span class="ic">${icon(locked ? mdiLock : mdiLockOpenVariant, 24)}</span>
      <span class="name">${nameOf(hass, id)}</span>
      <span class="st">${locked ? t("locked") : t("unlocked")}</span>
    </button>`;
  }

  private opening(id: string) {
    const { hass, t, lang } = this.ctx;
    const s = hass.states[id];
    const open = s.state === "on";
    const dc = s.attributes.device_class;
    const ic = dc === "window" ? (open ? mdiWindowOpenVariant : mdiWindowClosedVariant) : dc === "garage_door" ? (open ? mdiGarageOpen : mdiGarage) : open ? mdiDoorOpen : mdiDoorClosed;
    return html`<button class="glass tile ${open ? "warn" : "ok"}" @click=${() => this.ctx.openEntity(id)}>
      <span class="ic">${icon(ic, 24)}</span>
      <span class="name">${nameOf(hass, id)}</span>
      <span class="st">${open ? t("st_open") : t("st_closed")} · ${since(s.last_changed, lang)}</span>
    </button>`;
  }

  private alarm(id: string) {
    const { hass, t } = this.ctx;
    const s = hass.states[id];
    const armed = s.state.startsWith("armed");
    const needsCode = !!s.attributes.code_format && s.attributes.code_arm_required !== false;
    // With a code, HA's own keypad dialog handles it.
    const run = (service: string) => () =>
      needsCode || (service === "alarm_disarm" && s.attributes.code_format) ? this.ctx.openEntity(id) : hass.callService("alarm_control_panel", service, { entity_id: id });
    return html`<div class="glass alarm ${armed ? "armed" : ""} ${s.state === "triggered" ? "triggered" : ""}">
      <span class="shield">${icon(armed ? mdiShieldLock : mdiShieldOff, 34)}</span>
      <div class="ainfo">
        <span class="name">${nameOf(hass, id)}</span>
        <span class="st">${s.state.replace(/_/g, " ")}</span>
      </div>
      <div class="abtns">
        <button class=${s.state === "armed_home" ? "on" : ""} @click=${run("alarm_arm_home")}>${icon(mdiShieldHome, 18)}${t("arm_home")}</button>
        <button class=${s.state === "armed_away" ? "on" : ""} @click=${run("alarm_arm_away")}>${icon(mdiShieldLock, 18)}${t("arm_away")}</button>
        <button class=${s.state === "disarmed" ? "on" : ""} @click=${run("alarm_disarm")}>${icon(mdiShieldOff, 18)}${t("disarm")}</button>
      </div>
    </div>`;
  }

  /** Live on the camera's lighter stream when it has one; the popup opens the full one. */
  /** Camera order while one is being dragged in edit mode. */
  @state() private dragOrder?: string[];

  /**
   * Edit mode: drag a camera by its handle to a new place; the tile under the finger marks the new spot. Saved
   * into the edit draft on release. Listens on the window, not the handle: moving the tile in the page drops the
   * handle's hold on the pointer, and the release would be lost.
   */
  private startDrag(e: PointerEvent, id: string, order: string[]) {
    e.preventDefault();
    e.stopPropagation();
    const handle = window;
    this.dragOrder = [...order];
    const move = (ev: PointerEvent) => {
      if (ev.pointerId !== e.pointerId) return;
      const under = (this.renderRoot as ShadowRoot).elementFromPoint(ev.clientX, ev.clientY)?.closest("[data-cam]") as HTMLElement | null;
      const target = under?.dataset.cam;
      if (!target || target === id || !this.dragOrder) return;
      const next = this.dragOrder.filter((x) => x !== id);
      next.splice(next.indexOf(target) + (this.dragOrder.indexOf(target) > this.dragOrder.indexOf(id) ? 1 : 0), 0, id);
      this.dragOrder = next;
    };
    const up = (ev: PointerEvent) => {
      if (ev.pointerId !== e.pointerId) return;
      handle.removeEventListener("pointermove", move);
      handle.removeEventListener("pointerup", up);
      handle.removeEventListener("pointercancel", up);
      if (this.dragOrder) setOrder(this.ctx, "security", this.dragOrder);
      this.dragOrder = undefined;
    };
    handle.addEventListener("pointermove", move);
    handle.addEventListener("pointerup", up);
    handle.addEventListener("pointercancel", up);
  }

  private camera(id: string, order: string[]) {
    const { hass, editing, t } = this.ctx;
    const pic = hass.states[id].attributes.entity_picture as string | undefined;
    const area = areaName(hass, id);
    const first = order[0] === id;
    return html`<div class="cam-box ${this.dragOrder ? "dragging" : ""}" data-cam=${id}>
      <button class="glass cam" @click=${() => this.ctx.openEntity(id)}>
        ${pic ? html`<sn-live-video fit="cover" .hass=${hass} .entity=${subStream(hass, id)}></sn-live-video>` : nothing}
        <span class="cam-label">${first && !editing ? html`${icon(mdiStar, 12)} ` : nothing}${nameOf(hass, id)}${area ? html`<small>${area}</small>` : nothing}</span>
      </button>
      ${editing
        ? html`<button class="cam-tool drag" aria-label=${t("drag_to_move")} title=${t("drag_to_move")} @pointerdown=${(e: PointerEvent) => this.startDrag(e, id, order)}>
              ${icon(mdiDragVertical, 18)}
            </button>
            <button class="cam-tool star ${first ? "on" : ""}" aria-label=${t("favorite_first")} title=${t("favorite_first")}
              @click=${() => setOrder(this.ctx, "security", [id, ...order.filter((x) => x !== id)])}>
              ${icon(first ? mdiStar : mdiStarOutline, 18)}
            </button>`
        : nothing}
    </div>`;
  }

  render() {
    const { hass, t } = this.ctx;
    const sh = (ids: string[]) => shown(this.ctx, "security", ids);
    const alarms = sh(byDomain(hass, "alarm_control_panel"));
    const locks = sh(byDomain(hass, "lock"));
    const openings = sh(byDomain(hass, "binary_sensor").filter((id) => OPENINGS.includes(hass.states[id].attributes.device_class)));
    const cams = this.dragOrder ?? ordered(this.ctx, "security", sh(byDomain(hass, "camera")));
    const unlocked = locks.filter((id) => hass.states[id].state !== "locked");
    const open = openings.filter((id) => hass.states[id].state === "on");
    const any = alarms.length + locks.length + openings.length + cams.length + (hasDoor(this.ctx) ? 1 : 0);
    return html`
      ${pageHead(
        t("security"),
        [
          locks.length ? (unlocked.length ? t("n_unlocked", { n: unlocked.length }) : t("all_locked")) : undefined,
          openings.length ? (open.length ? t("n_open", { n: open.length }) : t("all_closed")) : undefined,
        ],
        html`${unlocked.length
          ? html`<button class="action" @click=${() => hass.callService("lock", "lock", { entity_id: unlocked })}>${icon(mdiLock, 18)}${t("lock_all")}</button>`
          : nothing}<button class="action" @click=${() =>
            this.ctx.showSheet({ title: t("night_check"), icon: mdiWeatherNight, render: (c) => html`<sn-night-check .ctx=${c}></sn-night-check>` })}>${icon(mdiWeatherNight, 18)}${t("night_check")}</button>${hiddenButton(this.ctx, "security")}`,
      )}
      ${!any ? html`<div class="glass"><div class="empty">${t("not_configured")}</div></div>` : nothing}
      ${hasDoor(this.ctx)
        ? html`<div class="section">${t("front_door")}</div>
            <div class="glass door-card"><sn-door-view .ctx=${this.ctx}></sn-door-view></div>`
        : nothing}
      ${alarms.map((id) => hideable(this.ctx, "security", id, this.alarm(id)))}
      ${locks.length ? html`<div class="section">${t("locks")}</div><div class="grid" style="--min: 180px">${locks.map((id) => hideable(this.ctx, "security", id, this.lock(id)))}</div>` : nothing}
      ${openings.length
        ? html`<div class="section">${t("doors_windows")}</div>
            <div class="grid" style="--min: 180px">${[...open, ...openings.filter((id) => !open.includes(id))].map((id) => hideable(this.ctx, "security", id, this.opening(id)))}</div>`
        : nothing}
      ${cams.length ? html`<div class="section">${t("cameras")}</div><div class="grid" style="--min: 280px">${repeat(cams, (id) => id, (id) => hideable(this.ctx, "security", id, this.camera(id, cams)))}</div>` : nothing}
    `;
  }

  static styles = [
    shared,
    pageStyles,
    css`
      .tile {
        display: grid;
        gap: 6px;
        padding: 16px;
        text-align: start;
        font: inherit;
        cursor: pointer;
        -webkit-touch-callout: none;
        user-select: none;
      }
      .tile .ic {
        display: grid;
        place-items: center;
        width: 46px;
        height: 46px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.08);
      }
      .tile.ok .ic {
        color: var(--sn-accent);
      }
      .tile.warn .ic {
        background: rgba(242, 164, 135, 0.22);
        color: #f6b49b;
      }
      .name {
        font-size: 15px;
      }
      .st {
        font-size: 12px;
        color: var(--sn-text-dim);
      }
      .alarm {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 16px;
        padding: 18px 20px;
        margin-bottom: 8px;
      }
      .shield {
        display: grid;
        place-items: center;
        width: 64px;
        height: 64px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.08);
      }
      .alarm.armed .shield {
        background: rgba(181, 220, 143, 0.25);
        color: var(--sn-accent);
        box-shadow: 0 0 24px var(--sn-accent-glow);
      }
      .alarm.triggered .shield {
        background: #b5442f;
        color: #fff;
      }
      .ainfo {
        flex: 1;
        display: grid;
        gap: 4px;
        min-width: 140px;
      }
      .ainfo .st {
        text-transform: capitalize;
      }
      .abtns {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      .abtns button {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        height: 44px;
        padding: 0 16px;
        border-radius: 999px;
        border: 1px solid var(--sn-glass-border);
        background: var(--sn-chip);
        color: var(--sn-text);
        font-size: 13px;
        cursor: pointer;
      }
      .abtns button.on {
        background: var(--sn-accent);
        color: #1d2a12;
        border-color: transparent;
      }
      .cam {
        position: relative;
        padding: 0;
        overflow: hidden;
        aspect-ratio: 16 / 10;
        cursor: pointer;
        font: inherit;
      }
      .cam sn-live-video {
        position: absolute;
        inset: 0;
        pointer-events: none;
      }
      .cam-label {
        position: absolute;
        inset-inline-start: 12px;
        bottom: 12px;
        display: grid;
        padding: 8px 14px;
        border-radius: 14px;
        background: rgba(20, 18, 16, 0.55);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        color: #fff;
        font-size: 13px;
        text-align: start;
      }
      .cam-label small {
        opacity: 0.7;
        font-size: 11px;
      }
      .cam-box {
        position: relative;
      }
      .cam-box .cam {
        width: 100%;
      }
      .cam-tool {
        position: absolute;
        top: 8px;
        width: 36px;
        height: 36px;
        display: grid;
        place-items: center;
        border-radius: 50%;
        border: 1px solid rgba(255, 255, 255, 0.3);
        background: rgba(20, 18, 16, 0.6);
        color: #fff;
        cursor: pointer;
        z-index: 2;
      }
      .cam-tool.drag {
        inset-inline-start: 8px;
        cursor: grab;
        touch-action: none;
      }
      .cam-tool.star {
        inset-inline-start: 50px;
      }
      .cam-tool.star.on {
        color: #ffd27a;
      }
      .cam-box.dragging .cam {
        transition: transform 0.2s ease;
      }
      .door-card {
        padding: 16px;
        max-width: 620px;
      }
      /* Phones: two small tiles a row instead of one screen-wide card each. */
      @media (max-width: 760px) {
        .grid {
          grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          gap: 10px;
        }
        .tile {
          padding: 12px;
        }
        .cam {
          border-radius: 16px;
        }
        .cam-label {
          inset-inline-start: 6px;
          bottom: 6px;
          max-width: calc(100% - 12px);
          padding: 4px 8px;
          border-radius: 10px;
          font-size: 11px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .cam-label small {
          display: none;
        }
        .door-card {
          padding: 10px;
        }
      }
    `,
  ];
}
