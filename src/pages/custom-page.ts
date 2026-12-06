// "My page": a page the owner fills with sections of their own entities, kept in the layout under pages.custom.
// Nothing is guessed: the page only shows what is listed, and it stays out of the menu until a section exists.
import { LitElement, css, html, nothing, type TemplateResult } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import {
  mdiArrowDown,
  mdiArrowUp,
  mdiCalendarOutline,
  mdiCheckboxBlankCircleOutline,
  mdiCog,
  mdiDelete,
  mdiFormatListChecks,
  mdiGestureTapButton,
  mdiPlay,
  mdiPlus,
  mdiToggleSwitchOutline,
  mdiFormatListBulleted,
} from "@mdi/js";
import type { Ctx } from "../ctx";
import type { CustomSection, Hass, HassEntity, ProConfig } from "../types";
import { shared } from "../styles";
import { entityIcon, icon } from "../ui/icon";
import { domainOf, isOn, nameOf, toggle, unavailable } from "../ha";
import { multiField, selectField, textField } from "../ui/fields";
import { newId } from "../config";
import { pageHead, pageStyles } from "./page";
import "../ui/night-check";

export const CUSTOM_PAGE = "custom";

/** Tap switches it on or off. */
const TOGGLES = ["input_boolean", "switch", "light", "fan", "automation", "siren", "humidifier"];
/** Tap runs it once. */
const ACTIONS = ["script", "scene", "button", "input_button"];
/** Tap opens the list of options. */
const CHOICES = ["input_select", "select"];
/**
 * Shown, never operated from here: a lock or an alarm can only be read on this page. Opening and disarming stay
 * with the Security page and the door flow, where they ask for a hold or a code.
 */
const READ_ONLY = ["lock", "alarm_control_panel"];
const KINDS: CustomSection["kind"][] = ["tiles", "list", "night_check"];

/** The sections as saved, cleaned: a hand-edited layout never breaks the page. */
export function customSections(config: ProConfig): CustomSection[] {
  const raw = config.pages[CUSTOM_PAGE]?.sections;
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((s) => s && typeof s === "object")
    .map((s) => ({
      id: typeof s.id === "string" ? s.id : newId(),
      title: typeof s.title === "string" ? s.title.slice(0, 80) : "",
      kind: KINDS.includes(s.kind) ? s.kind : "tiles",
      entities: Array.isArray(s.entities) ? s.entities.filter((id): id is string => typeof id === "string").slice(0, 60) : [],
    }));
}

export const customTitle = (c: Ctx) => {
  const title = c.config.pages[CUSTOM_PAGE]?.title;
  return typeof title === "string" && title.trim() ? title.trim().slice(0, 40) : c.t("my_page");
};

/** Home Assistant's own wording for a state ("Open", "مفتوح", "21 °C") when the frontend offers it. */
function stateText(hass: Hass, id: string, s: HassEntity): string {
  if (domainOf(id) === "input_text" && s.attributes.mode === "password") return "••••";
  try {
    if (hass.formatEntityState) return hass.formatEntityState(s);
  } catch {
    /* an older frontend: plain state below */
  }
  const unit = s.attributes.unit_of_measurement;
  return unit ? `${s.state} ${unit}` : s.state;
}

const timeText = (iso: unknown, lang: string): string => {
  if (typeof iso !== "string" || !iso) return "";
  const d = new Date(iso.includes("T") || iso.includes(" ") ? iso.replace(" ", "T") : `${iso}T00:00:00`);
  if (Number.isNaN(d.getTime())) return "";
  const sameDay = d.toDateString() === new Date().toDateString();
  return d.toLocaleString(lang === "ar" ? "ar" : undefined, sameDay ? { hour: "2-digit", minute: "2-digit" } : { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
};

type TodoItem = { uid: string; summary: string; status: string; due?: string };

@customElement("sn-custom-page")
export class SnCustomPage extends LitElement {
  @property({ attribute: false }) ctx!: Ctx;
  @state() private lists: Record<string, TodoItem[] | "error"> = {};
  /** What each list was fetched at (its state and last change), so a list is fetched again only when it changed. */
  private listSeen: Record<string, string> = {};

  protected updated() {
    const { hass } = this.ctx;
    for (const section of customSections(this.ctx.config)) {
      if (section.kind !== "list") continue;
      for (const id of section.entities) {
        const s = hass.states[id];
        if (!s || domainOf(id) !== "todo") continue;
        const seen = `${s.state}|${s.last_updated}`;
        if (this.listSeen[id] === seen) continue;
        this.listSeen[id] = seen;
        hass
          .callWS<{ items: TodoItem[] }>({ type: "todo/item/list", entity_id: id })
          .then((r) => (this.lists = { ...this.lists, [id]: (r?.items ?? []).filter((i) => i.status === "needs_action") }))
          .catch(() => (this.lists = { ...this.lists, [id]: "error" }));
      }
    }
  }

  private async act(id: string) {
    const { hass } = this.ctx;
    const d = domainOf(id);
    // A failure shows in the panel's own status bar. A script, scene or button that went through gets a short note,
    // since it has no switch that shows it.
    const call = d === "button" || d === "input_button" ? hass.callService(d, "press", { entity_id: id }) : toggle(hass, id);
    const result = await call.catch(() => undefined);
    if (result && ACTIONS.includes(d)) this.ctx.toast(`${nameOf(hass, id)} ✓`);
  }

  private choose(id: string) {
    const s = this.ctx.hass.states[id];
    const options: string[] = Array.isArray(s?.attributes.options) ? s!.attributes.options : [];
    this.ctx.showSheet({
      title: nameOf(this.ctx.hass, id),
      icon: entityIcon(id, s),
      render: (c) => html`<div class="more-grid">
        ${options.map(
          (o) => html`<button
            class=${c.hass.states[id]?.state === o ? "on" : ""}
            @click=${() => {
              void c.hass.callService(domainOf(id), "select_option", { entity_id: id, option: o });
              c.closeSheet();
            }}
          >
            <span>${icon(c.hass.states[id]?.state === o ? mdiFormatListChecks : mdiFormatListBulleted, 22)}</span>${o}
          </button>`,
        )}
      </div>`,
    });
  }

  private tile(id: string): TemplateResult {
    const { hass } = this.ctx;
    const s = hass.states[id];
    const name = nameOf(hass, id);
    if (unavailable(s))
      return html`<div class="glass tile dim"><span class="ic">${icon(entityIcon(id, s), 22)}</span><span class="name">${name}</span><span class="val">${s ? stateText(hass, id, s) : this.ctx.t("not_configured")}</span></div>`;
    const d = domainOf(id);
    const on = isOn(s);
    if (TOGGLES.includes(d))
      return html`<button class="glass tile ${on ? "on" : ""}" @click=${() => this.act(id)}>
        <span class="ic">${icon(d === "input_boolean" ? mdiToggleSwitchOutline : entityIcon(id, s), 22)}</span>
        <span class="name">${name}</span>
        <span class="val">${on ? this.ctx.t("on") : this.ctx.t("off")}</span>
        <span class="switch" ?on=${on}></span>
      </button>`;
    if (ACTIONS.includes(d))
      return html`<button class="glass tile action-tile ${d === "script" && s!.state === "on" ? "on" : ""}" @click=${() => this.act(id)}>
        <span class="ic">${icon(d === "scene" ? mdiPlay : mdiGestureTapButton, 22)}</span>
        <span class="name">${name}</span>
        <span class="val">${this.ctx.t("run")}</span>
      </button>`;
    if (CHOICES.includes(d))
      return html`<button class="glass tile" @click=${() => this.choose(id)}>
        <span class="ic">${icon(mdiFormatListBulleted, 22)}</span>
        <span class="name">${name}</span>
        <span class="val strong">${stateText(hass, id, s!)}</span>
      </button>`;
    if (READ_ONLY.includes(d))
      return html`<div class="glass tile"><span class="ic">${icon(entityIcon(id, s), 22)}</span><span class="name">${name}</span><span class="val strong">${stateText(hass, id, s!)}</span></div>`;
    if (d === "camera") {
      const pic = s!.attributes.entity_picture as string | undefined;
      return html`<button class="glass tile cam" @click=${() => this.ctx.openEntity(id)}>
        ${pic ? html`<img src=${pic} alt="" loading="lazy" />` : html`<span class="ic">${icon(entityIcon(id, s), 22)}</span>`}
        <span class="name">${name}</span>
      </button>`;
    }
    if (d === "calendar") {
      const msg = s!.attributes.message as string | undefined;
      return html`<button class="glass tile wide-text" @click=${() => this.ctx.openEntity(id)}>
        <span class="ic">${icon(mdiCalendarOutline, 22)}</span>
        <span class="name">${name}</span>
        <span class="val strong">${msg || "—"}</span>
        ${msg ? html`<span class="val">${timeText(s!.attributes.start_time, this.ctx.lang)}</span>` : nothing}
      </button>`;
    }
    // A password-type text is masked and not opened: its popup could show the value.
    if (d === "input_text" && s!.attributes.mode === "password")
      return html`<div class="glass tile"><span class="ic">${icon(entityIcon(id, s), 22)}</span><span class="name">${name}</span><span class="val strong">${stateText(hass, id, s!)}</span></div>`;
    return html`<button class="glass tile" @click=${() => this.ctx.openEntity(id)}>
      <span class="ic">${icon(entityIcon(id, s), 22)}</span>
      <span class="name">${name}</span>
      <span class="val strong">${stateText(hass, id, s!)}</span>
    </button>`;
  }

  private list(id: string): TemplateResult {
    const { hass, t, lang } = this.ctx;
    const items = this.lists[id];
    return html`<div class="glass card list">
      <div class="list-head"><span>${nameOf(hass, id)}</span><span class="count">${Array.isArray(items) ? items.length : ""}</span></div>
      ${items === undefined
        ? html`<div class="empty">${t("loading")}</div>`
        : items === "error"
          ? html`<div class="empty">${t("not_configured")}</div>`
          : items.length
            ? html`<ul>
                ${items.map(
                  (i) => html`<li>${icon(mdiCheckboxBlankCircleOutline, 16)}<span class="sum">${i.summary}</span>${i.due ? html`<span class="due">${timeText(i.due, lang)}</span>` : nothing}</li>`,
                )}
              </ul>`
            : html`<div class="empty">${t("nothing_waiting")}</div>`}
    </div>`;
  }

  private section(s: CustomSection): TemplateResult {
    const present = s.entities.filter((id) => this.ctx.hass.states[id] || this.ctx.editing);
    let body: TemplateResult;
    if (s.kind === "night_check") body = html`<div class="glass card"><sn-night-check .ctx=${this.ctx}></sn-night-check></div>`;
    else if (s.kind === "list")
      body = html`<div class="grid" style="--min: 280px">${present.filter((id) => domainOf(id) === "todo").map((id) => this.list(id))}</div>`;
    else body = html`<div class="grid" style="--min: 160px">${present.map((id) => this.tile(id))}</div>`;
    return html`${s.title ? html`<div class="section">${s.title}</div>` : nothing}${body}`;
  }

  render() {
    const c = this.ctx;
    const sections = customSections(c.config);
    const gear = c.editing && c.isAdmin ? html`<button class="action" @click=${() => customSettings(c)}>${icon(mdiCog, 18)}${c.t("settings")}</button>` : nothing;
    return html`
      ${pageHead(customTitle(c), [], gear)}
      ${sections.length ? sections.map((s) => this.section(s)) : html`<div class="glass card"><div class="empty">${c.t("custom_hint")}</div></div>`}
    `;
  }

  static styles = [
    shared,
    pageStyles,
    css`
      .section:first-of-type {
        margin-top: 0;
      }
      .tile {
        display: grid;
        grid-template-columns: auto 1fr;
        grid-template-areas: "ic ic" "name name" "val sw";
        align-items: center;
        gap: 6px 8px;
        min-height: 112px;
        padding: 14px 16px;
        text-align: start;
        font: inherit;
        cursor: pointer;
        -webkit-touch-callout: none;
        user-select: none;
        transition: transform 0.15s ease, background 0.2s ease;
      }
      div.tile {
        cursor: default;
      }
      button.tile:active {
        transform: scale(0.97);
      }
      .tile.dim {
        opacity: 0.55;
      }
      .ic {
        grid-area: ic;
        display: grid;
        place-items: center;
        width: 40px;
        height: 40px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.08);
        color: var(--sn-text-dim);
      }
      .tile.on {
        background: var(--sn-glass-strong);
      }
      .tile.on .ic {
        background: var(--sn-accent);
        color: #22301a;
        box-shadow: 0 0 18px var(--sn-accent-glow);
      }
      .name {
        grid-area: name;
        font-size: 14px;
        line-height: 1.3;
      }
      .val {
        grid-area: val;
        font-size: 12px;
        color: var(--sn-text-dim);
        overflow-wrap: anywhere;
      }
      .val.strong {
        font-size: 15px;
        color: var(--sn-text);
      }
      .wide-text .val + .val {
        grid-row: 4;
      }
      .tile .switch {
        grid-area: sw;
        justify-self: end;
        pointer-events: none;
      }
      .cam {
        grid-template-areas: "img img" "name name";
        padding: 0 0 12px;
        overflow: hidden;
      }
      .cam img {
        grid-area: img;
        width: 100%;
        aspect-ratio: 16 / 9;
        object-fit: cover;
        border-radius: var(--sn-radius) var(--sn-radius) 0 0;
      }
      .cam .name,
      .cam .ic {
        margin-inline: 16px;
      }
      .list .list-head {
        display: flex;
        justify-content: space-between;
        font-size: 15px;
        margin-bottom: 8px;
      }
      .count {
        color: var(--sn-text-dim);
      }
      ul {
        list-style: none;
        margin: 0;
        padding: 0;
        display: grid;
        gap: 8px;
      }
      li {
        display: grid;
        grid-template-columns: auto 1fr auto;
        align-items: center;
        gap: 8px;
        font-size: 14px;
        color: var(--sn-text);
      }
      li svg {
        color: var(--sn-text-dim);
      }
      .due {
        font-size: 12px;
        color: var(--sn-text-dim);
        white-space: nowrap;
      }
      .empty {
        color: var(--sn-text-dim);
        font-size: 14px;
      }
    `,
  ];
}

/** Edit mode: the page's name and its sections. Changes go into the draft and are saved with Save, like the rest. */
export function customSettings(ctx: Ctx) {
  const mutate = (c: Ctx, fn: (sections: CustomSection[]) => CustomSection[]) =>
    c.update((d) => {
      const p = (d.pages[CUSTOM_PAGE] ??= {});
      p.sections = fn(customSections(d));
    });
  const options = (c: Ctx, kind: CustomSection["kind"]) =>
    Object.keys(c.hass.states)
      .filter((id) => (kind === "list" ? domainOf(id) === "todo" : true))
      .sort((a, b) => nameOf(c.hass, a).localeCompare(nameOf(c.hass, b)));
  ctx.showSheet({
    title: ctx.t("my_page"),
    render: (c) => {
      const sections = customSections(c.config);
      return html`
        ${textField(c.t("page_title"), (c.config.pages[CUSTOM_PAGE]?.title as string) ?? "", (v) =>
          c.update((d) => {
            (d.pages[CUSTOM_PAGE] ??= {}).title = v.trim().slice(0, 40) || undefined;
          }),
        )}
        ${sections.map(
          (s, i) => html`<fieldset class="field" style="border:1px solid rgba(255,255,255,.18);border-radius:14px;padding:10px 12px;margin:12px 0">
            ${textField(c.t("section_title"), s.title ?? "", (v) => mutate(c, (all) => all.map((x) => (x.id === s.id ? { ...x, title: v.slice(0, 80) } : x))))}
            ${selectField(
              c.t("section_kind"),
              s.kind,
              [
                ["tiles", c.t("kind_tiles")],
                ["list", c.t("kind_list")],
                ["night_check", c.t("night_check")],
              ],
              (v) => mutate(c, (all) => all.map((x) => (x.id === s.id ? { ...x, kind: v as CustomSection["kind"] } : x))),
            )}
            ${s.kind === "night_check"
              ? nothing
              : multiField(c, c.t("section_items"), s.entities, options(c, s.kind), (v) =>
                  mutate(c, (all) => all.map((x) => (x.id === s.id ? { ...x, entities: v } : x))),
                )}
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button class="round" aria-label=${c.t("move_up")} ?disabled=${i === 0} @click=${() => mutate(c, (all) => swap(all, i, i - 1))}>${icon(mdiArrowUp, 18)}</button>
              <button class="round" aria-label=${c.t("move_down")} ?disabled=${i === sections.length - 1} @click=${() => mutate(c, (all) => swap(all, i, i + 1))}>${icon(mdiArrowDown, 18)}</button>
              <button class="round" aria-label=${c.t("delete")} @click=${() => mutate(c, (all) => all.filter((x) => x.id !== s.id))}>${icon(mdiDelete, 18)}</button>
            </div>
          </fieldset>`,
        )}
        <button class="chip" style="cursor:pointer" @click=${() => mutate(c, (all) => [...all, { id: newId(), title: "", kind: "tiles", entities: [] }])}>
          ${icon(mdiPlus, 18)}${c.t("add_section")}
        </button>
      `;
    },
  });
}

const swap = <T>(list: T[], a: number, b: number): T[] => {
  if (b < 0 || b >= list.length) return list;
  const next = [...list];
  [next[a], next[b]] = [next[b], next[a]];
  return next;
};
