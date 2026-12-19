// The sheets edit mode opens. Each reads the live draft from the ctx it is rendered with and writes through ctx.update.
import { html, nothing } from "lit";
import type { Ctx } from "./ctx";
import { areas, NODE_DOMAINS, entitiesIn } from "./ha";
import { entityField, entityOptions, multiField, selectField, textField } from "./ui/fields";
import { doorActions, doorSheet } from "./popups/door-view";
import { uploadImage } from "./plan/upload-image";
import "./ui/voice";

const PANEL_PATH = "smartnest-pro";

/** The family's phones: Home Assistant app notify services ("notify.mobile_app_…"). */
const phones = (c: Ctx): string[] =>
  Object.keys((c.hass as unknown as { services?: Record<string, Record<string, unknown>> }).services?.notify ?? {})
    .filter((s) => s.startsWith("mobile_app_"))
    .map((s) => `notify.${s}`);

export const isHomePanel = (c: Ctx) => c.hass.userData?.default_panel === PANEL_PATH;

/**
 * Makes SmartNest the page Home Assistant opens on for this account, or goes back to HA's own. HA's Dashboards list
 * only offers Lovelace dashboards, so a custom panel has to set the account's default_panel itself. The other
 * settings stored next to it are kept.
 */
export async function toggleHomePanel(c: Ctx) {
  try {
    const { value } = await c.hass.callWS<{ value?: Record<string, unknown> | null }>({ type: "frontend/get_user_data", key: "core" });
    const next = { ...(value ?? {}) };
    if (isHomePanel(c)) delete next.default_panel;
    else next.default_panel = PANEL_PATH;
    await c.hass.callWS({ type: "frontend/set_user_data", key: "core", value: next });
    c.toast(c.t("saved"));
  } catch {
    c.toast(c.t("save_failed"));
  }
}

export function energySettings(ctx: Ctx) {
  ctx.showSheet({
    title: ctx.t("energy_usage"),
    render: (c) => {
      const update = (fn: (draft: typeof c.config) => void) => c.editing ? c.update(fn) : c.saveLayout(fn);
      const h = c.config.home;
      const energy = entityOptions(c, ["sensor"], ["energy"]);
      const ar = c.lang === "ar";
      const experience = c.config.experience ?? {};
      const setExperience = (key: "tariff" | "currency" | "monthly_budget" | "power_alert_kw" | "power_entity", value: string | number | undefined) => update(draft => { Object.assign((draft.experience ??= {}), { [key]: value }); });
      const numberField = (key: "tariff" | "monthly_budget" | "power_alert_kw", title: string) => html`<label class="field"><span>${title}</span><input type="number" min="0" max="100000000" step="0.01" .value=${String(experience[key] ?? "")} @change=${(event: Event) => { const text = (event.target as HTMLInputElement).value; const value = Number(text); if (!text) setExperience(key, undefined); else if (Number.isFinite(value) && value >= 0 && value <= 100000000) setExperience(key, value); }}></label>`;
      return html`
        ${entityField(c, c.t("energy_meter"), h.energy, energy, (v) => update((d) => (d.home.energy = v)))}
        ${entityField(c, c.t("solar_power"), h.solar_power, entityOptions(c, ["sensor"], ["power"]), (v) =>
          update((d) => (d.home.solar_power = v)),
        )}
        ${entityField(c, c.t("solar_energy"), h.solar_energy, energy, (v) => update((d) => (d.home.solar_energy = v)))}
        ${entityField(c, ar ? "حساس القدرة اللحظية للبيت (W أو kW)" : "Home live power sensor (W or kW)", (experience as typeof experience & { power_entity?: string }).power_entity, entityOptions(c, ["sensor"], ["power"]), value => setExperience("power_entity", value))}
        ${numberField("tariff", ar ? "تعرفة كل kWh" : "Price per kWh")}
        ${textField(ar ? "العملة (مثل ₪ أو $)" : "Currency (for example ₪ or $)", experience.currency ?? "", value => setExperience("currency", value.trim().slice(0, 12) || undefined))}
        ${numberField("monthly_budget", ar ? "ميزانية الكهرباء الشهرية بالعملة المدخلة" : "Monthly electricity budget in your currency")}
        ${numberField("power_alert_kw", ar ? "تنبيه عند تجاوز القدرة (kW)" : "Power alert threshold (kW)")}
        <p>${ar ? "التكلفة تقديرية حسب التعرفة المدخلة، بدون الرسوم الثابتة والضرائب. التنبيه يستخدم حساس القدرة المختار فقط." : "Costs are estimates from your entered tariff, excluding fixed fees and taxes. Alerts use only your selected power sensor."}</p>
      `;
    },
  });
}

export function climateSettings(ctx: Ctx) {
  ctx.showSheet({
    title: ctx.t("climate_comfort"),
    render: (c) => html`
      ${entityField(c, c.t("climate_entity"), c.config.home.climate, entityOptions(c, ["climate"]), (v) =>
        c.update((d) => (d.home.climate = v)),
      )}
      ${entityField(c, c.t("humidity_sensor"), c.config.home.humidity, entityOptions(c, ["sensor"], ["humidity"]), (v) =>
        c.update((d) => (d.home.humidity = v)),
      )}
    `,
  });
}

export function devicesSettings(ctx: Ctx) {
  ctx.showSheet({
    title: ctx.t("smart_devices"),
    render: (c) =>
      multiField(c, c.t("favorite_devices"), c.config.home.devices, entityOptions(c, NODE_DOMAINS), (v) =>
        c.update((d) => (d.home.devices = v)),
      ),
  });
}

export function scenesSettings(ctx: Ctx) {
  ctx.showSheet({
    title: ctx.t("scenes"),
    render: (c) =>
      multiField(c, c.t("scene_buttons"), c.config.home.scenes, entityOptions(c, ["scene", "script"]), (v) =>
        c.update((d) => (d.home.scenes = v)),
      ),
  });
}

export function roomSettings(ctx: Ctx, areaId: string) {
  ctx.showSheet({
    title: `${ctx.t("room_settings")} · ${ctx.hass.areas?.[areaId]?.name ?? areaId}`,
    render: (c) => {
      const o = c.config.rooms[areaId] ?? {};
      const set = (fn: (r: NonNullable<typeof o>) => void) =>
        c.update((d) => {
          const r = (d.rooms[areaId] ??= {});
          fn(r);
        });
      const inRoom = entitiesIn(c.hass, areaId);
      // Sensors from the whole house: a room's sensor is often assigned to another area by mistake.
      const hidden = (c.config.pages.rooms?.hidden ?? []).includes(areaId);
      return html`
        ${textField(c.t("room_name"), o.name ?? "", (v) => set((r) => (r.name = v.trim() || undefined)))}
        <label class="check">
          <input type="checkbox" .checked=${hidden} @change=${(e: Event) => {
            const on = (e.target as HTMLInputElement).checked;
            c.update((d) => {
              const p = (d.pages.rooms ??= {});
              const list = (p.hidden ?? []).filter((x) => x !== areaId);
              p.hidden = on ? [...list, areaId] : list;
            });
          }} />
          ${c.t("hide_room")}
        </label>
        ${textField(c.t("size_m2"), o.size_m2?.toString() ?? "", (v) => set((r) => (r.size_m2 = v ? Number(v) : undefined)), "number")}
        ${entityField(c, c.t("climate_entity"), o.climate, entityOptions(c, ["climate"]), (v) => set((r) => (r.climate = v)))}
        ${entityField(c, c.t("temperature_sensor"), o.temperature, entityOptions(c, ["sensor"], ["temperature"]), (v) =>
          set((r) => (r.temperature = v)),
        )}
        ${entityField(c, c.t("humidity_sensor"), o.humidity, entityOptions(c, ["sensor"], ["humidity"]), (v) =>
          set((r) => (r.humidity = v)),
        )}
        ${entityField(c, c.t("occupancy_sensor"), o.occupancy, entityOptions(c, ["binary_sensor", "sensor"]).filter(
          (id) => !id.startsWith("sensor.") || !c.hass.states[id].attributes.device_class,
        ), (v) => set((r) => (r.occupancy = v)))}
        ${multiField(c, c.t("hidden_devices"), o.hidden ?? [], inRoom, (v) => set((r) => (r.hidden = v)))}
      `;
    },
  });
}

export function generalSettings(ctx: Ctx) {
  ctx.showSheet({
    title: ctx.t("settings"),
    render: (c) => {
      const s = c.config.settings;
      return html`
        <details class="sec" open>
          <summary>${c.t("general")}</summary>
          ${textField(c.t("home_name"), s.home_name, (v) => c.update((d) => (d.settings.home_name = v)))}
          ${selectField(c.t("language"), s.language, [["auto", c.t("lang_auto")], ["en", "English"], ["ar", "العربية"]], (v) =>
            c.update((d) => (d.settings.language = v as typeof s.language)),
          )}
          ${selectField(c.t("theme"), s.theme, [["auto", c.t("theme_auto")], ["light", c.t("theme_light")], ["dark", c.t("theme_dark")], ["purple", c.t("theme_purple")], ["glass", c.t("theme_glass")]], (v) =>
            c.update((d) => (d.settings.theme = v as typeof s.theme)),
          )}
          ${selectField(c.t("default_room"), s.default_room ?? "", [["", c.t("none")], ...areas(c.hass).map((a) => [a.area_id, a.name] as [string, string])], (v) =>
            c.update((d) => (d.settings.default_room = v || undefined)),
          )}
          ${entityField(c, c.t("weather"), c.config.home.weather, entityOptions(c, ["weather"]), (v) => c.update((d) => (d.home.weather = v)))}
        </details>
        <details class="sec">
          <summary>${c.t("energy_usage")}</summary>
          ${entityField(c, c.t("energy_meter"), c.config.home.energy, entityOptions(c, ["sensor"], ["energy"]), (v) => c.update((d) => (d.home.energy = v)))}
          ${entityField(c, c.t("solar_power"), c.config.home.solar_power, entityOptions(c, ["sensor"], ["power"]), (v) =>
            c.update((d) => (d.home.solar_power = v)),
          )}
          ${entityField(c, c.t("solar_energy"), c.config.home.solar_energy, entityOptions(c, ["sensor"], ["energy"]), (v) =>
            c.update((d) => (d.home.solar_energy = v)),
          )}
        </details>
        <details class="sec">
          <summary>${c.t("floor_plan")}</summary>
          <label class="field"><span>${c.t("plan_open")}</span><input type="checkbox" .checked=${!!c.config.settings.plan_open}
            @change=${(e: Event) => { const on = (e.target as HTMLInputElement).checked; c.update((d) => (d.settings.plan_open = on || undefined)); }} /></label>
          ${c.config.plan.floors.length
            ? (() => {
                const ar = c.lang === "ar";
                const fl = c.config.plan.floors[0];
                const ph = fl.photo ?? {};
                const slot = (key: "day" | "night_off" | "night_on", label: string) => {
                  const url = ph[key];
                  return html`<div class="photo-slot">
                    <span class="photo-lbl">${label}</span>
                    ${url ? html`<img class="photo-thumb" src=${url} alt="" />` : nothing}
                    <label class="photo-btn">
                      ${url ? (ar ? "تبديل" : "Replace") : ar ? "رفع صورة" : "Upload"}
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        hidden
                        @change=${async (e: Event) => {
                          const file = (e.target as HTMLInputElement).files?.[0];
                          if (!file) return;
                          try {
                            const uploaded = await uploadImage(c.hass, file);
                            c.update((d) => {
                              const target = d.plan.floors[0];
                              if (!target) return;
                              target.photo = { ...(target.photo ?? {}), [key]: uploaded, enabled: true };
                            });
                            c.toast(c.t("saved"));
                          } catch {
                            c.toast(c.t("save_failed"));
                          }
                        }}
                      />
                    </label>
                    ${url
                      ? html`<button class="photo-btn del" @click=${() =>
                          c.update((d) => {
                            const target = d.plan.floors[0];
                            if (!target?.photo) return;
                            delete target.photo[key];
                            if (!target.photo.day && !target.photo.night_off && !target.photo.night_on) delete target.photo;
                          })}>×</button>`
                      : nothing}
                  </div>`;
                };
                return html`<div class="photo-box">
                  <strong>${ar ? "العرض الواقعي (صور البيت)" : "Photorealistic floor renders"}</strong>
                  <p style="margin:0;font-size:12.5px;color:var(--sn-text-dim)">${ar ? "ارفع 3 صور بنفس الزاوية (نهار، ليل مطفي، ليل مضوي) عشان بيتك يضوي لايف." : "Upload 3 aligned renders (day, night off, night on) for live room lighting."}</p>
                  ${slot("day", ar ? "صورة النهار" : "Day render")}
                  ${slot("night_off", ar ? "ليل (مطفي)" : "Night (lights off)")}
                  ${slot("night_on", ar ? "ليل (مضوي)" : "Night (lights on)")}
                </div>`;
              })()
            : nothing}
          ${multiField(c, c.t("hidden_devices"), c.config.plan.hidden, [], (v) => c.update((d) => (d.plan.hidden = v)))}
        </details>
        <details class="sec">
          <summary>${c.t("front_door")}</summary>
          ${entityField(c, c.t("doorbell"), c.config.door?.doorbell, entityOptions(c, ["binary_sensor", "event"]), (v) =>
            c.update((d) => (d.door = { ...d.door, doorbell: v })),
          )}
          ${entityField(c, c.t("door_camera"), c.config.door?.camera, entityOptions(c, ["camera"]), (v) => c.update((d) => (d.door = { ...d.door, camera: v })))}
          ${multiField(c, c.t("door_open"), doorActions(c), entityOptions(c, ["lock", "script", "button", "input_button", "switch"]), (v) =>
            c.update((d) => (d.door = { ...d.door, opens: v, open: undefined })),
          )}
          <label class="check">
            <input type="checkbox" .checked=${c.config.door?.chime !== false} @change=${(e: Event) =>
              c.update((d) => (d.door = { ...d.door, chime: (e.target as HTMLInputElement).checked }))} />
            ${c.t("door_chime")}
          </label>
          <label class="check">
            <input type="checkbox" .checked=${c.config.door?.person_chime !== false} @change=${(e: Event) =>
              c.update((d) => (d.door = { ...d.door, person_chime: (e.target as HTMLInputElement).checked }))} />
            ${c.t("door_person_chime")}
          </label>
          <p style="margin:0;font-size:13px;color:var(--sn-text-dim)">${c.t("door_hint")}</p>
          ${multiField(c, c.t("alert_phones"), c.config.door?.notify?.targets ?? [], phones(c), (v) =>
            c.update((d) => (d.door = { ...d.door, notify: { ...d.door?.notify, targets: v } })),
          )}
          ${multiField(c, c.t("alert_cameras"), c.config.door?.notify?.cameras ?? [], entityOptions(c, ["camera"]), (v) =>
            c.update((d) => (d.door = { ...d.door, notify: { ...d.door?.notify, cameras: v } })),
          )}
          <p style="margin:0;font-size:13px;color:var(--sn-text-dim)">${c.t("alert_hint")}</p>
        </details>
        <details class="sec">
          <summary>${c.t("family")}</summary>
          ${multiField(c, c.t("family_who"), c.config.settings.family ?? [], entityOptions(c, ["person"]), (v) =>
            c.update((d) => (d.settings.family = v.length ? v : undefined)),
          )}
          <p style="margin:0;font-size:13px;color:var(--sn-text-dim)">${c.t("family_hint")}</p>
          <button style="justify-self:start;height:40px;padding:0 18px;border-radius:999px;border:1px solid var(--sn-glass-border);background:rgba(255,255,255,0.08);color:var(--sn-text);font:inherit;font-size:14px;cursor:pointer" @click=${() => c.showSheet({ ...doorSheet(c), back: undefined })}>${c.t("door_test")}</button>
        </details>
        <details class="sec">
          <summary>${c.rtl ? "المساعد الصوتي" : "Voice assistant"}</summary>
          <sn-voice-settings .ctx=${c}></sn-voice-settings>
        </details>
        <details class="sec">
          <summary>${c.t("kiosk_mode")}</summary>
          <label class="field">
            <span>${c.t("kiosk_pin")}</span>
            <input
              type="password"
              inputmode="numeric"
              autocomplete="off"
              maxlength="8"
              .value=${s.kiosk_pin ?? ""}
              @input=${(e: Event) => {
                const el = e.target as HTMLInputElement;
                el.value = el.value.replace(/\D/g, "");
              }}
              @change=${(e: Event) => c.update((d) => (d.settings.kiosk_pin = (e.target as HTMLInputElement).value || undefined))}
            />
          </label>
          <label class="check">
            <input type="checkbox" .checked=${c.kiosk} ?disabled=${!s.kiosk_pin && !c.kiosk} @change=${(e: Event) =>
              c.setKiosk((e.target as HTMLInputElement).checked)} />
            ${c.t("kiosk_on_device")}
          </label>
          <p style="margin:0;font-size:13px;color:var(--sn-text-dim)">${c.t(s.kiosk_pin ? "kiosk_hint" : "kiosk_need_pin")}</p>
        </details>
        <details class="sec">
          <summary>${c.t("home_panel")}</summary>
          <button style="justify-self:start;height:40px;padding:0 18px;border-radius:999px;border:1px solid var(--sn-glass-border);background:rgba(255,255,255,0.08);color:var(--sn-text);font:inherit;font-size:14px;cursor:pointer" @click=${() => toggleHomePanel(c)}>${c.t(isHomePanel(c) ? "home_panel_off" : "home_panel_on")}</button>
          <p style="margin:0;font-size:13px;color:var(--sn-text-dim)">${c.t("home_panel_hint")}</p>
        </details>
        <details class="sec">
          <summary>${c.t("display")}</summary>
          <label class="check">
            <input type="checkbox" .checked=${s.reduce_effects} @change=${(e: Event) =>
              c.update((d) => (d.settings.reduce_effects = (e.target as HTMLInputElement).checked))} />
            ${c.t("reduce_effects")}
          </label>

        </details>
        <style>
          details.sec { border-radius: 16px; background: rgba(255, 255, 255, 0.05); padding: 0 14px; margin-bottom: 10px; }
          details.sec > summary { display: flex; align-items: center; min-height: 52px; font-size: 15px; cursor: pointer; list-style: none; }
          details.sec > summary::after { content: "›"; margin-inline-start: auto; transition: transform 0.2s ease; opacity: 0.6; }
          details.sec[open] > summary::after { transform: rotate(90deg); }
          details.sec[open] { padding-bottom: 14px; }
          details.sec > :not(summary) + * { margin-top: 10px; }
          .photo-box { display: grid; gap: 8px; padding: 10px 12px; border-radius: 14px; background: rgba(255, 255, 255, 0.04); border: 1px solid rgba(255, 255, 255, 0.08); }
          .photo-slot { display: flex; align-items: center; gap: 8px; }
          .photo-lbl { flex: 1; font-size: 13.5px; }
          .photo-thumb { width: 42px; height: 28px; object-fit: cover; border-radius: 6px; border: 1px solid rgba(255, 255, 255, 0.2); }
          .photo-btn { display: inline-flex; align-items: center; justify-content: center; height: 32px; padding: 0 12px; border-radius: 999px; border: 1px solid var(--sn-glass-border); background: rgba(255, 255, 255, 0.08); color: var(--sn-text); font: inherit; font-size: 12.5px; cursor: pointer; }
          .photo-btn.del { width: 32px; padding: 0; }
        </style>
      `;
    },
  });
}
