import { LitElement, css, html, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { mdiBlindsHorizontal, mdiCheckAll, mdiDoorOpen, mdiLightbulbOutline, mdiLockOpenVariantOutline } from "@mdi/js";
import type { Ctx } from "../ctx";
import { byDomain, nameOf } from "../ha";
import { shared } from "../styles";
import { icon } from "./icon";

const KEEP_KEY = "sn-night-keep";
const OPENINGS = ["door", "window", "garage_door", "opening"];
/** Covers that move something big outdoors: never closed without being ticked on purpose. */
const RISKY_COVERS = ["garage", "gate", "door"];

const readKeep = (): Set<string> => {
  try {
    return new Set(JSON.parse(localStorage.getItem(KEEP_KEY) ?? "[]"));
  } catch {
    return new Set();
  }
};
const writeKeep = (keep: Set<string>) => {
  try {
    localStorage.setItem(KEEP_KEY, JSON.stringify([...keep]));
  } catch {
    /* private mode: the choice lasts until the page reloads */
  }
};

/**
 * Bedtime check: what is still on or open, each with a tick. One tap switches off the ticked lights, closes the
 * ticked shades and locks the ticked locks. Doors and windows can't be closed from here, so they're only listed.
 * Unticked items are remembered on this screen (the night light stays on every night).
 */
@customElement("sn-night-check")
export class SnNightCheck extends LitElement {
  @property({ attribute: false }) ctx!: Ctx;
  @state() private keep = readKeep();
  @state() private busy = false;
  @state() private done = false;

  private items() {
    const { hass } = this.ctx;
    const live = (id: string) => hass.states[id] && hass.states[id].state !== "unavailable";
    const lights = byDomain(hass, "light").filter((id) => live(id) && hass.states[id].state === "on");
    const covers = byDomain(hass, "cover").filter((id) => live(id) && ["open", "opening"].includes(hass.states[id].state));
    const locks = byDomain(hass, "lock").filter((id) => live(id) && hass.states[id].state === "unlocked");
    const open = byDomain(hass, "binary_sensor").filter(
      (id) => live(id) && OPENINGS.includes(hass.states[id].attributes.device_class) && hass.states[id].state === "on",
    );
    return { lights, covers, locks, open };
  }

  private risky(id: string) {
    return id.startsWith("cover.") && RISKY_COVERS.includes(String(this.ctx.hass.states[id]?.attributes.device_class ?? ""));
  }

  /** Ticked unless left out on purpose ("id" in the kept set); garage doors and gates only when ticked ("+id"). */
  private ticked(id: string) {
    if (this.keep.has(id)) return false;
    return this.risky(id) ? this.keep.has(`+${id}`) : true;
  }

  private toggle(id: string) {
    const keep = new Set(this.keep);
    const wasOn = this.ticked(id);
    keep.delete(id);
    keep.delete(`+${id}`);
    if (wasOn) keep.add(id);
    else if (this.risky(id)) keep.add(`+${id}`);
    this.keep = keep;
    writeKeep(keep);
  }

  private async run() {
    const { lights, covers, locks } = this.items();
    const pick = (ids: string[]) => ids.filter((id) => this.ticked(id));
    const { hass } = this.ctx;
    this.busy = true;
    try {
      const calls: Promise<unknown>[] = [];
      if (pick(lights).length) calls.push(hass.callService("light", "turn_off", { entity_id: pick(lights) }));
      if (pick(covers).length) calls.push(hass.callService("cover", "close_cover", { entity_id: pick(covers) }));
      if (pick(locks).length) calls.push(hass.callService("lock", "lock", { entity_id: pick(locks) }));
      await Promise.allSettled(calls);
      this.done = true;
    } finally {
      this.busy = false;
    }
  }

  private group(title: string, mdi: string, ids: string[], tickable = true) {
    if (!ids.length) return nothing;
    const { hass } = this.ctx;
    return html`<div class="group">
      <div class="gh">${icon(mdi, 16)}${title}<span>${ids.length}</span></div>
      ${ids.map((id) =>
        tickable
          ? html`<label class="item"><input type="checkbox" .checked=${this.ticked(id)} @change=${() => this.toggle(id)} />${nameOf(hass, id)}</label>`
          : html`<div class="item warn">${nameOf(hass, id)}</div>`,
      )}
    </div>`;
  }

  render() {
    const { t } = this.ctx;
    const { lights, covers, locks, open } = this.items();
    const count = [...lights, ...covers, ...locks].filter((id) => this.ticked(id)).length;
    if (!lights.length && !covers.length && !locks.length && !open.length)
      return html`<div class="calm">${icon(mdiCheckAll, 22)}${t("night_all_set")}</div>`;
    return html`
      ${this.group(t("lights_on"), mdiLightbulbOutline, lights)}
      ${this.group(t("shades_open"), mdiBlindsHorizontal, covers)}
      ${this.group(t("locks_open"), mdiLockOpenVariantOutline, locks)}
      ${this.group(t("still_open"), mdiDoorOpen, open, false)}
      <button class="go" ?disabled=${!count || this.busy} @click=${() => this.run()}>
        ${this.done && !count ? t("night_done") : t("night_run", { n: count })}
      </button>
    `;
  }

  static styles = [
    shared,
    css`
      :host {
        display: grid;
        gap: 12px;
      }
      .group {
        display: grid;
        gap: 6px;
      }
      .gh {
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: 13px;
        color: var(--sn-text-dim);
      }
      .gh span {
        margin-inline-start: auto;
        font-variant-numeric: tabular-nums;
      }
      .item {
        display: flex;
        align-items: center;
        gap: 10px;
        min-height: 40px;
        padding: 0 12px;
        border-radius: 12px;
        background: rgba(255, 255, 255, 0.06);
        font-size: 14px;
        cursor: pointer;
      }
      .item input {
        width: 18px;
        height: 18px;
        accent-color: var(--sn-accent);
      }
      .item.warn {
        cursor: default;
        color: #ffb37a;
      }
      .go {
        height: 50px;
        border: 0;
        border-radius: 16px;
        background: var(--sn-accent);
        color: #1d2a12;
        font: inherit;
        font-size: 15px;
        cursor: pointer;
      }
      .go:disabled {
        opacity: 0.45;
        cursor: default;
      }
      .calm {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 14px;
        border-radius: 14px;
        background: rgba(181, 220, 143, 0.18);
        font-size: 14px;
      }
    `,
  ];
}
