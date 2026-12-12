// A device picker you can type into: shows the chosen device, opens to a search box and a short list filtered by
// name or entity id. The list opens inline (not floating) so it is never clipped inside a sheet.
import { LitElement, css, html, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { mdiClose, mdiMagnify } from "@mdi/js";
import { icon } from "./icon";

export interface EntityChoice {
  id: string;
  name: string;
}

@customElement("sn-entity-search")
export class EntitySearch extends LitElement {
  @property({ attribute: false }) choices: EntityChoice[] = [];
  @property() value?: string;
  @property() placeholder = "Search…";
  @property() none = "None";
  /** Keeps the list open after a pick (adding several, as in a multi-select). */
  @property({ type: Boolean }) multi = false;
  @state() private open = false;
  @state() private query = "";

  private pick(id: string | undefined) {
    this.dispatchEvent(new CustomEvent("pick", { detail: id, bubbles: true, composed: true }));
    this.query = "";
    if (!this.multi) this.open = false;
  }

  private toggle() {
    this.open = !this.open;
    this.query = "";
    if (this.open) this.updateComplete.then(() => this.renderRoot.querySelector("input")?.focus());
  }

  render() {
    const cur = this.choices.find((c) => c.id === this.value);
    const q = this.query.trim().toLowerCase();
    const list = (q ? this.choices.filter((c) => `${c.name} ${c.id}`.toLowerCase().includes(q)) : this.choices).slice(0, 60);
    return html`
      <button type="button" class="current ${this.open ? "open" : ""}" @click=${this.toggle}>
        <span class="label">${this.multi ? this.placeholder : cur ? cur.name : this.value ?? this.none}</span>
        ${cur && !this.multi ? html`<small>${cur.id}</small>` : nothing}
        ${icon(mdiMagnify, 16)}
      </button>
      ${this.open
        ? html`<div class="drop">
            <div class="search">
              <input
                type="search"
                .value=${this.query}
                placeholder=${this.placeholder}
                @input=${(e: Event) => (this.query = (e.target as HTMLInputElement).value)}
                @keydown=${(e: KeyboardEvent) => {
                  if (e.key === "Escape") this.open = false;
                  if (e.key === "Enter" && list[0]) this.pick(list[0].id);
                }}
              />
              <button type="button" class="x" @click=${() => (this.open = false)}>${icon(mdiClose, 16)}</button>
            </div>
            <div class="list">
              ${!this.multi && this.value ? html`<button type="button" class="none" @click=${() => this.pick(undefined)}>${this.none}</button>` : nothing}
              ${list.map(
                (c) => html`<button type="button" class=${c.id === this.value ? "on" : ""} @click=${() => this.pick(c.id)}>
                  <b>${c.name}</b><small>${c.id}</small>
                </button>`,
              )}
              ${list.length ? nothing : html`<p>—</p>`}
            </div>
          </div>`
        : nothing}
    `;
  }

  static styles = css`
    :host {
      display: block;
      min-width: 0;
    }
    button {
      font: inherit;
      color: var(--sn-text);
      cursor: pointer;
    }
    .current {
      width: 100%;
      display: flex;
      align-items: center;
      gap: 8px;
      min-height: 40px;
      padding: 6px 12px;
      border-radius: 12px;
      border: 1px solid var(--sn-glass-border);
      background: color-mix(in srgb, var(--sn-text) 6%, transparent);
      text-align: start;
    }
    .current.open {
      border-color: var(--sn-accent);
    }
    .current .label {
      flex: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      font-size: 14px;
    }
    small {
      font-size: 11px;
      color: var(--sn-text-dim);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      max-width: 45%;
    }
    .drop {
      margin-top: 6px;
      border-radius: 14px;
      border: 1px solid var(--sn-glass-border);
      background: color-mix(in srgb, var(--sn-text) 4%, transparent);
      padding: 8px;
    }
    .search {
      display: flex;
      gap: 6px;
      align-items: center;
    }
    input {
      flex: 1;
      min-width: 0;
      height: 38px;
      padding: 0 12px;
      border-radius: 10px;
      border: 1px solid var(--sn-glass-border);
      background: transparent;
      color: var(--sn-text);
      font: inherit;
      font-size: 14px;
      outline: none;
    }
    input:focus {
      border-color: var(--sn-accent);
    }
    .x {
      border: none;
      background: transparent;
      padding: 6px;
    }
    .list {
      display: flex;
      flex-direction: column;
      gap: 2px;
      max-height: 240px;
      overflow-y: auto;
      margin-top: 6px;
    }
    .list button {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 1px;
      padding: 7px 10px;
      border-radius: 10px;
      border: none;
      background: transparent;
      text-align: start;
    }
    .list button:hover,
    .list button.on {
      background: color-mix(in srgb, var(--sn-accent) 16%, transparent);
    }
    .list b {
      font-weight: 500;
      font-size: 13px;
    }
    .list small {
      max-width: 100%;
    }
    .list .none {
      color: #e0645a;
      font-size: 13px;
    }
    p {
      margin: 8px;
      text-align: center;
      color: var(--sn-text-dim);
    }
  `;
}
