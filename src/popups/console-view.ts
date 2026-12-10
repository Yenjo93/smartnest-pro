import { LitElement, css, html, nothing } from "lit";
import { customElement, property } from "lit/decorators.js";
import { mdiGamepadVariant, mdiPlay, mdiPower, mdiPowerSleep, mdiTimerOutline, mdiTrophy } from "@mdi/js";
import type { Ctx, SheetSpec } from "../ctx";
import type { PlanFurniture } from "../types";
import { domainOf, nameOf } from "../ha";
import { shared } from "../styles";
import { icon } from "../ui/icon";
import { consoleLinks, consoleState, known, playTime } from "../plan/console-links";

/** The popup a game console on the plan opens: its power, a game evening, what's on, trophies and play time. */
export function consoleSheet(ctx: Ctx, piece: PlanFurniture): SheetSpec {
  const id = piece.entity!;
  return {
    title: nameOf(ctx.hass, id),
    titleFor: (c) => nameOf(c.hass, id),
    icon: mdiGamepadVariant,
    render: (c) => html`<sn-console-view .ctx=${c} .piece=${piece}></sn-console-view>`,
  };
}

const TROPHIES = [
  ["platinum", "#c9d6e3"],
  ["gold", "#e8b931"],
  ["silver", "#b9bec4"],
  ["bronze", "#c07a45"],
] as const;

/**
 * A game console: awake or in rest with one power button, "Let's play" when the home has a script for it, the game
 * being played with its cover, the account's trophies and the hours played. Parts whose entities are missing are
 * left out, so a plain switch gets just its power.
 */
@customElement("sn-console-view")
export class SnConsoleView extends LitElement {
  @property({ attribute: false }) ctx!: Ctx;
  @property({ attribute: false }) piece!: PlanFurniture;

  private power(on: boolean) {
    const id = this.piece.entity;
    if (!id) return;
    const d = domainOf(id);
    void this.ctx.hass.callService(["switch", "input_boolean", "media_player"].includes(d) ? d : "homeassistant", on ? "turn_on" : "turn_off", { entity_id: id });
  }

  private play(script: string) {
    void this.ctx.hass.callService("script", "turn_on", { entity_id: script, variables: { action: "on" } });
  }

  private hours(id: string | undefined, label: string) {
    const { hass, t } = this.ctx;
    if (!id || !known(hass, id)) return nothing;
    const v = playTime(parseFloat(hass.states[id].state));
    return html`<div class="time">
      <small>${label}</small>
      <b>${v.unit === "h" ? t("console_hours", { n: v.n }) : t("console_minutes", { n: v.n })}</b>
    </div>`;
  }

  render() {
    const { hass, t } = this.ctx;
    const links = consoleLinks(hass, this.piece);
    const state = consoleState(hass, this.piece.entity, links.activity);
    const awake = state === "awake";
    const title = known(hass, links.title) ? hass.states[links.title!].state : undefined;
    const art = title && links.art ? (hass.states[links.art]?.attributes.entity_picture as string | undefined) : undefined;
    const trophies = TROPHIES.filter(([k]) => known(hass, links[k]));
    const level = known(hass, links.level) ? hass.states[links.level!].state : undefined;
    const next = known(hass, links.next) ? Math.max(0, Math.min(100, parseFloat(hass.states[links.next!].state))) : undefined;
    const times = (links.today && known(hass, links.today)) || (links.week && known(hass, links.week));
    return html`
      <div class="status ${state}">
        <span class="dot"></span>
        ${t(state === "awake" ? "console_awake" : state === "rest" ? "console_rest" : "console_off")}
      </div>
      ${title
        ? html`<div class="now">
            ${art ? html`<img src=${art} alt="" />` : nothing}
            <div class="txt"><small>${t("console_now")}</small><b>${title}</b></div>
          </div>`
        : nothing}
      <div class="actions">
        <button class=${awake ? "" : "on"} @click=${() => this.power(!awake)}>
          ${icon(awake ? mdiPowerSleep : mdiPower, 22)}${t(awake ? "console_sleep" : "console_wake")}
        </button>
        ${links.play ? html`<button class="play" @click=${() => this.play(links.play!)}>${icon(mdiPlay, 22)}${t("console_play")}</button>` : nothing}
      </div>
      ${level !== undefined || trophies.length
        ? html`<section>
            <h4>${icon(mdiTrophy, 16)}${t("console_trophies")}</h4>
            ${level !== undefined
              ? html`<div class="level">
                  <b>${t("console_level", { n: level })}</b>
                  ${next !== undefined && Number.isFinite(next)
                    ? html`<div class="bar"><span style="width:${next}%"></span></div><small>${t("console_next", { pct: Math.round(next) })}</small>`
                    : nothing}
                </div>`
              : nothing}
            ${trophies.length
              ? html`<div class="cups">
                  ${trophies.map(
                    ([k, color]) => html`<div class="cup" title=${t(`console_${k}`)}>
                      <span style="color:${color}">${icon(mdiTrophy, 22)}</span>
                      <b>${hass.states[links[k]!].state}</b>
                      <small>${t(`console_${k}`)}</small>
                    </div>`,
                  )}
                </div>`
              : nothing}
          </section>`
        : nothing}
      ${times
        ? html`<section>
            <h4>${icon(mdiTimerOutline, 16)}${t("console_playtime")}</h4>
            <div class="times">${this.hours(links.today, t("console_today"))}${this.hours(links.week, t("console_week"))}</div>
          </section>`
        : nothing}
    `;
  }

  static styles = [
    shared,
    css`
      :host {
        display: grid;
        gap: 14px;
      }
      .status {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        font-size: 14px;
        color: var(--sn-text-dim);
      }
      .dot {
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.25);
      }
      .awake .dot {
        background: #3d7bff;
        box-shadow: 0 0 10px #3d7bff;
      }
      .rest .dot {
        background: #ff9d3d;
      }
      .now {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 10px;
        border-radius: 16px;
        background: rgba(255, 255, 255, 0.06);
      }
      .now img {
        width: 64px;
        height: 64px;
        border-radius: 12px;
        object-fit: cover;
      }
      .txt {
        display: grid;
        line-height: 1.25;
      }
      .txt small,
      .time small,
      .cup small,
      .level small {
        font-size: 12px;
        color: var(--sn-text-dim);
      }
      .actions {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
      }
      .actions button {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        height: 52px;
        padding: 0 22px;
        border-radius: 999px;
        border: 1px solid var(--sn-glass-border);
        background: rgba(255, 255, 255, 0.08);
        color: var(--sn-text);
        font: inherit;
        font-size: 15px;
        cursor: pointer;
      }
      .actions .on,
      .actions .play {
        background: var(--sn-accent);
        border-color: transparent;
        color: #1d2a12;
      }
      section {
        display: grid;
        gap: 10px;
        padding: 12px;
        border-radius: 16px;
        background: rgba(255, 255, 255, 0.05);
      }
      h4 {
        display: flex;
        align-items: center;
        gap: 6px;
        margin: 0;
        font-size: 13px;
        font-weight: 500;
        color: var(--sn-text-dim);
      }
      .level {
        display: grid;
        gap: 6px;
      }
      .bar {
        height: 8px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.1);
        overflow: hidden;
      }
      .bar span {
        display: block;
        height: 100%;
        background: var(--sn-accent);
      }
      .cups {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 8px;
      }
      .cup {
        display: grid;
        justify-items: center;
        gap: 2px;
        text-align: center;
      }
      .times {
        display: flex;
        gap: 24px;
      }
      .time {
        display: grid;
      }
      .time b {
        font-size: 20px;
      }
      @media (max-width: 760px) {
        .actions {
          display: grid;
          grid-template-columns: 1fr;
        }
        .actions button {
          justify-content: center;
          width: 100%;
        }
      }
    `,
  ];
}
