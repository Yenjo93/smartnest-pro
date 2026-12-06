// The robot's schedule: runs the server starts by itself (home_watch.py), at a set time on chosen days or once a
// day when the family has all left. Rooms come from the ones picked on the plan; none means the whole house.
import { LitElement, css, html, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { mdiCalendarClock, mdiDeleteOutline, mdiPlus } from "@mdi/js";
import type { Ctx } from "../ctx";
import type { PlanFloor, RobotSchedule } from "../types";
import { shared } from "../styles";
import { icon } from "../ui/icon";

/** Day names Monday-first in the screen's language (2026-12-07 was a Monday). */
const dayName = (lang: string, d: number, style: "short" | "narrow" = "short") =>
  new Date(2026, 11, 7 + d).toLocaleDateString(lang, { weekday: style });

const roomNames = (ctx: Ctx, floor: PlanFloor | undefined, ids: string[] = []) =>
  ids.length
    ? ids.map((id) => {
        const area = floor?.rooms.find((r) => r.id === id)?.area;
        return (area && ctx.hass.areas?.[area]?.name) || "?";
      }).join("، ")
    : ctx.t("whole_house");

function describe(ctx: Ctx, floor: PlanFloor | undefined, row: RobotSchedule) {
  const { t, lang } = ctx;
  const when =
    row.trigger === "away"
      ? t("when_all_leave")
      : `${row.days?.length && row.days.length < 7 ? row.days.map((d) => dayName(lang, d)).join(" ") : t("every_day")} · ${row.time}`;
  return `${when} · ${roomNames(ctx, floor, row.rooms)}${row.repeat && row.repeat > 1 ? ` · ${row.repeat}×` : ""}`;
}

@customElement("sn-robot-schedule")
export class SnRobotSchedule extends LitElement {
  @property({ attribute: false }) ctx!: Ctx;
  @property() entity!: string;
  @property({ attribute: false }) floor?: PlanFloor;
  /** The rooms picked on the plan right now: what a new schedule cleans. */
  @property({ attribute: false }) rooms: string[] = [];
  @property({ type: Number }) repeat = 1;

  private save(fn: (rows: RobotSchedule[]) => RobotSchedule[]) {
    const id = this.entity;
    this.ctx.saveLayout((cfg) => {
      const robots = { ...(cfg.robots ?? {}) };
      const robot = robots[id] ?? { segments: {} };
      robots[id] = { ...robot, schedules: fn([...(robot.schedules ?? [])]) };
      cfg.robots = robots;
    });
  }

  private add() {
    const rooms = [...this.rooms];
    const repeat = this.repeat as 1 | 2 | 3;
    this.ctx.showSheet({
      title: this.ctx.t("new_schedule"),
      icon: mdiCalendarClock,
      render: (c) =>
        html`<sn-robot-schedule-form
          .ctx=${c}
          .summary=${roomNames(c, this.floor, rooms)}
          @save=${(e: CustomEvent<Omit<RobotSchedule, "id" | "rooms" | "repeat">>) => {
            this.save((rows) => [...rows, { id: Math.random().toString(36).slice(2, 10), rooms, repeat, enabled: true, ...e.detail }]);
            c.closeSheet();
          }}
        ></sn-robot-schedule-form>`,
    });
  }

  render() {
    const { t, isAdmin, config } = this.ctx;
    const rows = config.robots?.[this.entity]?.schedules ?? [];
    if (!rows.length && !isAdmin) return nothing;
    return html`<div class="sched">
      <div class="head">${icon(mdiCalendarClock, 16)}<span>${t("schedule")}</span>
        ${isAdmin ? html`<button class="mini" @click=${() => this.add()}>${icon(mdiPlus, 16)}${t("add_schedule")}</button>` : nothing}
      </div>
      ${rows.length
        ? rows.map(
            (row) => html`<div class="row ${row.enabled === false ? "off" : ""}">
              <span>${describe(this.ctx, this.floor, row)}</span>
              ${isAdmin
                ? html`<input
                      type="checkbox"
                      role="switch"
                      aria-label=${t("schedule")}
                      .checked=${row.enabled !== false}
                      @change=${(e: Event) => this.save((list) => list.map((r) => (r.id === row.id ? { ...r, enabled: (e.target as HTMLInputElement).checked } : r)))}
                    />
                    <button class="del" aria-label=${t("delete")} @click=${() => this.save((list) => list.filter((r) => r.id !== row.id))}>
                      ${icon(mdiDeleteOutline, 18)}
                    </button>`
                : nothing}
            </div>`,
          )
        : html`<small class="hint">${t("schedule_hint")}</small>`}
    </div>`;
  }

  static styles = [
    shared,
    css`
      .sched {
        display: grid;
        gap: 8px;
      }
      .head {
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: 13px;
        color: var(--sn-text-dim);
      }
      .head span {
        flex: 1;
      }
      .mini {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        height: 32px;
        padding: 0 12px;
        border-radius: 999px;
        border: 1px solid var(--sn-glass-border);
        background: rgba(255, 255, 255, 0.06);
        color: var(--sn-text);
        font: inherit;
        font-size: 12px;
        cursor: pointer;
      }
      .row {
        display: flex;
        align-items: center;
        gap: 10px;
        min-height: 46px;
        padding: 0 12px;
        border-radius: 12px;
        background: rgba(255, 255, 255, 0.06);
        font-size: 13px;
      }
      .row span {
        flex: 1;
      }
      .row.off span {
        opacity: 0.5;
      }
      .row input {
        width: 20px;
        height: 20px;
        accent-color: var(--sn-accent);
      }
      .del {
        display: grid;
        place-items: center;
        width: 34px;
        height: 34px;
        border: 0;
        border-radius: 50%;
        background: none;
        color: var(--sn-text-dim);
        cursor: pointer;
      }
      .hint {
        color: var(--sn-text-dim);
        font-size: 12px;
      }
    `,
  ];
}

/** The new-schedule form: when (a time and days, or "when everyone leaves"); the rooms come from the plan. */
@customElement("sn-robot-schedule-form")
export class SnRobotScheduleForm extends LitElement {
  @property({ attribute: false }) ctx!: Ctx;
  @property() summary = "";
  @state() private trigger: "time" | "away" = "time";
  @state() private time = "10:00";
  @state() private days = new Set<number>([0, 1, 2, 3, 4, 5, 6]);

  private toggleDay(d: number) {
    const next = new Set(this.days);
    if (next.has(d)) next.delete(d);
    else next.add(d);
    this.days = next;
  }

  render() {
    const { t, lang } = this.ctx;
    const ok = this.trigger === "away" || (/^\d\d:\d\d$/.test(this.time) && this.days.size > 0);
    return html`
      <div class="seg">
        <button class=${this.trigger === "time" ? "on" : ""} @click=${() => (this.trigger = "time")}>${t("at_a_time")}</button>
        <button class=${this.trigger === "away" ? "on" : ""} @click=${() => (this.trigger = "away")}>${t("when_all_leave")}</button>
      </div>
      ${this.trigger === "time"
        ? html`<input class="time" type="time" .value=${this.time} @input=${(e: Event) => (this.time = (e.target as HTMLInputElement).value)} />
            <div class="days">
              ${[0, 1, 2, 3, 4, 5, 6].map(
                (d) => html`<button class=${this.days.has(d) ? "on" : ""} @click=${() => this.toggleDay(d)}>${dayName(lang, d)}</button>`,
              )}
            </div>`
        : html`<p class="hint">${t("away_hint")}</p>`}
      <p class="hint">${t("schedule_rooms", { rooms: this.summary })}</p>
      <button
        class="save"
        ?disabled=${!ok}
        @click=${() =>
          this.dispatchEvent(
            new CustomEvent("save", {
              detail:
                this.trigger === "away"
                  ? { trigger: "away" }
                  : { trigger: "time", time: this.time, days: this.days.size === 7 ? [] : [...this.days].sort() },
            }),
          )}
      >
        ${t("save")}
      </button>
    `;
  }

  static styles = [
    shared,
    css`
      :host {
        display: grid;
        gap: 14px;
      }
      .seg {
        display: grid;
        grid-auto-flow: column;
        grid-auto-columns: 1fr;
        gap: 4px;
        padding: 4px;
        border-radius: 16px;
        background: rgba(0, 0, 0, 0.16);
      }
      .seg button,
      .days button {
        height: 42px;
        border: 0;
        border-radius: 12px;
        background: none;
        color: var(--sn-text-dim);
        font: inherit;
        font-size: 14px;
        cursor: pointer;
      }
      .seg button.on,
      .days button.on {
        background: var(--sn-accent);
        color: #1d1b30;
      }
      .time {
        height: 56px;
        border-radius: 14px;
        border: 1px solid var(--sn-glass-border);
        background: rgba(255, 255, 255, 0.07);
        color: var(--sn-text);
        font: inherit;
        font-size: 24px;
        text-align: center;
      }
      .days {
        display: grid;
        grid-template-columns: repeat(7, 1fr);
        gap: 4px;
      }
      .days button {
        height: 40px;
        font-size: 12px;
        background: rgba(255, 255, 255, 0.06);
      }
      .hint {
        margin: 0;
        font-size: 13px;
        color: var(--sn-text-dim);
      }
      .save {
        height: 50px;
        border: 0;
        border-radius: 16px;
        background: var(--sn-accent);
        color: #1d2a12;
        font: inherit;
        font-size: 15px;
        cursor: pointer;
      }
      .save:disabled {
        opacity: 0.45;
      }
    `,
  ];
}
