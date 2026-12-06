import { LitElement, css, html, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { mdiBellRing, mdiBellRingOutline, mdiClose, mdiDoorOpen, mdiHistory } from "@mdi/js";
import type { Ctx, SheetSpec } from "../ctx";
import { domainOf, nameOf, since } from "../ha";
import { shared } from "../styles";
import { icon } from "../ui/icon";
import { onHold, noMenu } from "../ui/hold";
import "../ui/live-video";

/** The door's Open actions: the list, plus the older single setting, without repeats or missing entities. */
export function doorActions(ctx: Pick<Ctx, "config" | "hass">): string[] {
  const d = ctx.config.door ?? {};
  return [...new Set([...(d.opens ?? []), ...(d.open ? [d.open] : [])])].filter((id) => ctx.hass.states[id]);
}

/** Whether a door is set up at all: a camera to look at or something to open. */
export const hasDoor = (ctx: Pick<Ctx, "config" | "hass">) => !!(ctx.config.door?.camera && ctx.hass.states[ctx.config.door.camera]) || doorActions(ctx).length > 0;

/** Opens the door with whatever the house uses: a lock, a script, a button or a switch. */
export function openDoor(ctx: Ctx, id: string) {
  const d = domainOf(id);
  if (d === "lock") return ctx.hass.callService("lock", "unlock", { entity_id: id });
  if (d === "button" || d === "input_button") return ctx.hass.callService(d, "press", { entity_id: id });
  return ctx.hass.callService(d === "script" ? "script" : "homeassistant", "turn_on", { entity_id: id });
}

/** The popup a doorbell press opens on kiosk screens. */
export function doorSheet(ctx: Ctx): SheetSpec {
  return {
    title: ctx.t("someone_at_door"),
    icon: mdiBellRing,
    wide: true,
    render: (c) => html`<sn-door-view closable .ctx=${c}></sn-door-view>`,
  };
}

/**
 * Someone rang: the door camera live, and Open behind a hold so a child's tap or a bump can't open the door.
 */
@customElement("sn-door-view")
export class SnDoorView extends LitElement {
  @property({ attribute: false }) ctx!: Ctx;
  /** A Close button: in the popup, not on the Security page card. */
  @property({ type: Boolean }) closable = false;
  /** The door's recent history from the server: who opened it, when the bell rang. */
  @state() private log?: { at: number; kind: "open" | "ring"; entity: string; name?: string | null }[];
  private logTimer?: number;

  connectedCallback() {
    super.connectedCallback();
    void this.loadLog();
    this.logTimer = window.setInterval(() => void this.loadLog(), 30_000);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    clearInterval(this.logTimer);
  }

  private async loadLog() {
    try {
      const res = await this.ctx.hass.callWS<{ events: NonNullable<SnDoorView["log"]> }>({ type: "smartnest_pro/door/log" });
      this.log = res.events;
    } catch {
      this.log = undefined;
    }
  }

  private history() {
    const { t, lang, hass } = this.ctx;
    if (!this.log?.length) return nothing;
    return html`<details class="log">
      <summary>${icon(mdiHistory, 16)}${t("door_log")}</summary>
      ${this.log.slice(0, 10).map(
        (row) => html`<div class="row">
          ${icon(row.kind === "ring" ? mdiBellRingOutline : mdiDoorOpen, 16)}
          <span>${row.kind === "ring" ? t("door_rang") : t("door_opened_by", { name: row.name ?? t("someone"), what: nameOf(hass, row.entity) })}</span>
          <small>${since(new Date(row.at * 1000).toISOString(), lang)}</small>
        </div>`,
      )}
    </details>`;
  }

  /** Actions already fired this time: the button shows "Opening…". */
  @state() private opened = new Set<string>();

  render() {
    const { hass, t, config } = this.ctx;
    const door = config.door ?? {};
    const actions = doorActions(this.ctx);
    return html`
      <div class="stage">
        ${door.camera && hass.states[door.camera]
          ? html`<sn-live-video .hass=${hass} .entity=${door.camera}></sn-live-video>`
          : html`<div class="empty">${t("not_configured")}</div>`}
      </div>
      <div class="actions">
        ${actions.map((id) => {
          const done = this.opened.has(id);
          return html`<button
            class="open ${done ? "done" : ""}"
            @pointerdown=${(e: PointerEvent) =>
              onHold(e, () => {
                openDoor(this.ctx, id);
                this.opened = new Set([...this.opened, id]);
                // Ready again after a moment: the card on the Security page stays on screen.
                window.setTimeout(() => {
                  const next = new Set(this.opened);
                  next.delete(id);
                  this.opened = next;
                }, 4000);
              })}
            @click=${() => !done && this.ctx.toast(t("hold_to_open"))}
            @contextmenu=${noMenu}
          >
            ${icon(mdiDoorOpen, 22)}
            <span class="txt">
              ${done ? t("door_opened") : actions.length > 1 ? nameOf(hass, id) : t("hold_to_open")}
              ${actions.length > 1 && !done ? html`<small>${t("hold_to_open")}</small>` : nothing}
            </span>
          </button>`;
        })}
        ${this.closable ? html`<button class="close" @click=${() => this.ctx.closeSheet()}>${icon(mdiClose, 20)}${t("close")}</button>` : nothing}
      </div>
      ${this.history()}
    `;
  }

  static styles = [
    shared,
    css`
      :host {
        display: grid;
        gap: 16px;
      }
      .stage {
        aspect-ratio: 16 / 9;
        border-radius: 22px;
        overflow: hidden;
        background: #0b0b0b;
        box-shadow: 0 24px 50px -20px rgba(0, 0, 0, 0.6);
      }
      .stage sn-live-video {
        width: 100%;
        height: 100%;
      }
      .empty {
        display: grid;
        place-items: center;
        height: 100%;
        color: var(--sn-text-dim);
      }
      .actions {
        display: flex;
        flex-wrap: wrap;
        gap: 12px;
        justify-content: center;
      }
      .log {
        border-radius: 14px;
        background: rgba(255, 255, 255, 0.05);
        padding: 4px 12px;
      }
      .log summary {
        display: flex;
        align-items: center;
        gap: 8px;
        min-height: 40px;
        font-size: 13px;
        color: var(--sn-text-dim);
        cursor: pointer;
      }
      .log .row {
        display: flex;
        align-items: center;
        gap: 8px;
        min-height: 34px;
        font-size: 13px;
        border-top: 1px solid var(--sn-glass-border);
      }
      .log .row span {
        flex: 1;
      }
      .log .row small {
        color: var(--sn-text-dim);
        white-space: nowrap;
      }
      .txt {
        display: grid;
        text-align: start;
        line-height: 1.2;
      }
      .txt small {
        font-size: 11px;
        opacity: 0.7;
      }
      /* Phones: big full-width buttons, easy to hold with a thumb. */
      @media (max-width: 760px) {
        .actions {
          display: grid;
          grid-template-columns: 1fr;
        }
        .actions button {
          justify-content: center;
          width: 100%;
        }
        .stage {
          border-radius: 16px;
        }
      }
      .actions button {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        height: 56px;
        padding: 0 26px;
        border-radius: 999px;
        border: 1px solid var(--sn-glass-border);
        background: rgba(255, 255, 255, 0.08);
        color: var(--sn-text);
        font: inherit;
        font-size: 15px;
        cursor: pointer;
        -webkit-user-select: none;
        user-select: none;
      }
      .actions .open {
        background: var(--sn-accent);
        border-color: transparent;
        color: #1d2a12;
      }
      .actions .open.done {
        background: rgba(181, 220, 143, 0.25);
        color: var(--sn-text);
      }
    `,
  ];
}
