// Photorealistic architectural floorplan overlay: layers day, night-off, and per-room 2700K night-on renders
// pixel-aligned with PlanScene, plus live TV/Hyperion glow, blind dimming & sunbeams, AC airflow, and robot motion.
import { LitElement, css, html, nothing, svg } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import type { Ctx } from "../ctx";
import type { HassEntity, PlanFloor, PlanFurniture, PlanPoint, PlanRoom } from "../types";
import type { RoomLive } from "./live";
import { domainOf, isOn } from "../ha";
import { inside, roomPts } from "./geometry";
import { along, robotPath } from "./robot-path";
import {
  PHOTO_H,
  PHOTO_W,
  photoCalibration,
  roomPhotoPolygon,
  sunCycle,
  worldToPhotoXY,
} from "./photo-proj";

export interface PhotoRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

/** Furniture front/facing vector in SmartNest plan metres (verified: rot=270 faces +x, rot=180 faces -y). */
function facingOf(rotDeg: number): { fx: number; fy: number; tx: number; ty: number } {
  const r = (rotDeg * Math.PI) / 180;
  return { fx: -Math.sin(r), fy: Math.cos(r), tx: Math.cos(r), ty: Math.sin(r) };
}

/** RGB saturation 0..1 to decide whether a light has a vivid colour tint beyond warm/cool white. */
function saturation([r, g, b]: [number, number, number]): number {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  return max > 0 ? (max - min) / max : 0;
}

/** Shade openness 0 (closed) .. 1 (open). */
function coverOpenness(s?: HassEntity): number | undefined {
  if (!s || ["unavailable", "unknown"].includes(s.state)) return undefined;
  const pos = s.attributes.current_position;
  if (typeof pos === "number" && Number.isFinite(pos)) return Math.min(1, Math.max(0, pos / 100));
  if (s.state === "closed") return 0;
  if (s.state === "open") return 1;
  return 0.5;
}

/** Looks for a Hyperion / Ambilight / TV LED strip light entity that is currently on with an RGB colour. */
function tvAmbientRgb(ctx: Ctx, tv: PlanFurniture, room?: PlanRoom): [number, number, number] {
  const { hass } = ctx;
  const area = room?.area;
  let fallback: [number, number, number] | undefined;
  for (const [id, st] of Object.entries(hass.states)) {
    if (domainOf(id) !== "light" || !isOn(st)) continue;
    const rgb = st.attributes.rgb_color as number[] | undefined;
    if (!rgb || rgb.length !== 3) continue;
    if (/hyperion|ambilight|tv.*led|wled/i.test(id)) return [rgb[0], rgb[1], rgb[2]];
    if (area && hass.entities?.[id]?.area_id === area && /led|strip|ambient|backlight/i.test(id)) {
      fallback = [rgb[0], rgb[1], rgb[2]];
    }
  }
  if (fallback) return fallback;
  // Soft cinematic indigo-blue glow when watching TV without an explicit ambilight entity.
  const st = tv.entity ? hass.states[tv.entity] : undefined;
  const app = String(st?.attributes.app_name ?? "").toLowerCase();
  if (/netflix|youtube/.test(app)) return [220, 72, 92];
  if (/spotify|music/.test(app)) return [78, 212, 134];
  if (/disney|apple|prime|plex/.test(app)) return [94, 168, 255];
  return [108, 164, 255];
}

@customElement("sn-photo-plan")
export class SnPhotoPlan extends LitElement {
  @property({ attribute: false }) ctx!: Ctx;
  @property({ attribute: false }) floor!: PlanFloor;
  @property({ attribute: false }) lives: RoomLive[] = [];
  @property({ attribute: false }) rect?: PhotoRect;
  @property({ attribute: false }) robotTargets?: Map<string, string[] | undefined>;
  @property({ type: Boolean }) lowfx = false;
  @property({ type: Boolean }) focused = false;

  /** Elapsed seconds for animated robot vacuum traversal. */
  @state() private animSec = 0;
  private raf = 0;
  private lastTs = 0;
  private pathCache = new Map<string, { key: string; pts: PlanPoint[] }>();
  private entered = false;

  connectedCallback() {
    super.connectedCallback();
    this.syncAnim();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    cancelAnimationFrame(this.raf);
    this.raf = 0;
  }

  updated() {
    this.syncAnim();
    if (!this.entered) this.entered = true;
  }

  private hasActiveRobot(): boolean {
    if (this.lowfx || !this.floor || !this.ctx) return false;
    for (const f of this.floor.furniture ?? []) {
      if (!/^robot/.test(f.type) || !f.entity) continue;
      const st = this.ctx.hass.states[f.entity]?.state;
      if (st === "cleaning" || st === "returning") return true;
    }
    return false;
  }

  private syncAnim() {
    const need = this.hasActiveRobot();
    if (need && !this.raf) {
      this.lastTs = performance.now();
      const tick = (now: number) => {
        const dt = Math.min(0.1, (now - this.lastTs) / 1000);
        this.lastTs = now;
        this.animSec += dt;
        if (this.hasActiveRobot()) this.raf = requestAnimationFrame(tick);
        else this.raf = 0;
      };
      this.raf = requestAnimationFrame(tick);
    } else if (!need && this.raf) {
      cancelAnimationFrame(this.raf);
      this.raf = 0;
    }
  }

  private getRobotRoute(f: PlanFurniture): PlanPoint[] {
    const entity = f.entity!;
    const targeted = this.robotTargets?.get(entity);
    const roomIds = targeted?.length ? targeted : this.floor.rooms.map((r) => r.id);
    const key = `${this.floor.id}:${f.x.toFixed(2)},${f.y.toFixed(2)}:${roomIds.join(",")}`;
    const hit = this.pathCache.get(entity);
    if (hit && hit.key === key) return hit.pts;
    const pts = robotPath(this.floor, { x: f.x, y: f.y }, roomIds);
    this.pathCache.set(entity, { key, pts });
    return pts;
  }

  private pickEntity(e: Event, entity: string, x: number, y: number) {
    e.stopPropagation();
    this.dispatchEvent(new CustomEvent("photo-entity", { detail: { entity, x, y }, bubbles: true, composed: true }));
  }

  render() {
    const { floor, ctx, rect } = this;
    if (!floor?.photo || !ctx || !rect || rect.width < 10 || rect.height < 10) return nothing;
    const photo = floor.photo;
    const cal = photoCalibration(floor);
    const { hass, config } = ctx;
    const { night, twilight } = sunCycle(hass, config.settings.plan_dark);
    const liveMap = new Map(this.lives.map((l) => [l.roomId, l]));

    const dayUrl = photo.day || photo.night_off || photo.night_on || "";
    const nightOffUrl = photo.night_off || photo.day || "";
    const nightOnUrl = photo.night_on || photo.day || "";

    // Weather check: soften sunbeams when cloudy/rainy.
    const weatherId = config.home.weather ?? Object.keys(hass.states).find((k) => k.startsWith("weather."));
    const weatherState = weatherId ? hass.states[weatherId]?.state ?? "" : "";
    const sunny = night < 0.45 && !/rain|pouring|cloud|fog|snow|lightning|hail/.test(weatherState);

    // Precompute room polygons and per-room shade openness.
    const roomPolys = new Map<string, { x: number; y: number }[]>();
    const roomOpenness = new Map<string, number>();
    const roomCoverCounts = new Map<string, number>();
    const windows = (floor.furniture ?? []).filter((f) => f.type === "window" && f.entity && hass.states[f.entity]);

    for (const r of floor.rooms) {
      roomPolys.set(r.id, roomPhotoPolygon(floor, r, true, cal));
    }
    for (const w of windows) {
      const open = coverOpenness(hass.states[w.entity!]);
      if (open === undefined) continue;
      const area = hass.entities?.[w.entity!]?.area_id;
      const r =
        (area ? floor.rooms.find((rm) => rm.area === area) : undefined) ??
        floor.rooms.find((rm) => {
          const b = { x: rm.x - 0.35, y: rm.y - 0.35, w: rm.w + 0.7, h: rm.h + 0.7 };
          return w.x >= b.x && w.x <= b.x + b.w && w.y >= b.y && w.y <= b.y + b.h;
        });
      if (!r) continue;
      roomOpenness.set(r.id, (roomOpenness.get(r.id) ?? 0) + open);
      roomCoverCounts.set(r.id, (roomCoverCounts.get(r.id) ?? 0) + 1);
    }

    // Lit rooms for the warm 2700K night-on mask and RGB colour glow.
    const litRooms = floor.rooms
      .map((r) => ({ room: r, live: liveMap.get(r.id), poly: roomPolys.get(r.id)! }))
      .filter((item) => !!item.live?.light);

    // Rooms darkened by closed blinds during daytime (only when their own lights are off).
    const dimmedRooms = floor.rooms
      .map((r) => {
        const count = roomCoverCounts.get(r.id) ?? 0;
        if (!count || liveMap.get(r.id)?.light) return undefined;
        const avgOpen = (roomOpenness.get(r.id) ?? 1) / count;
        const dim = (1 - night) * Math.max(0, 1 - avgOpen) * 0.42;
        return dim > 0.04 ? { room: r, dim, poly: roomPolys.get(r.id)! } : undefined;
      })
      .filter((x): x is { room: PlanRoom; dim: number; poly: { x: number; y: number }[] } => !!x);

    // Active TVs (media_player ON / playing / paused).
    const activeTvs = (floor.furniture ?? [])
      .filter((f) => /^(tv|tv_wall|tv_stand|monitor)/.test(f.type) && f.entity && hass.states[f.entity])
      .map((f) => {
        const st = hass.states[f.entity!];
        const on = !["off", "standby", "unavailable", "unknown"].includes(st.state);
        if (!on) return undefined;
        const room = floor.rooms.find((r) => inside(roomPts(r), f.x, f.y));
        return { f, st, playing: st.state === "playing", rgb: tvAmbientRgb(ctx, f, room) };
      })
      .filter((x): x is { f: PlanFurniture; st: HassEntity; playing: boolean; rgb: [number, number, number] } => !!x);

    // Active ACs (cool or heat).
    const activeAcs = (floor.furniture ?? [])
      .filter((f) => ["ac", "ac_floor"].includes(f.type) && f.entity && hass.states[f.entity])
      .map((f) => {
        const st = hass.states[f.entity!];
        if (["off", "unavailable", "unknown"].includes(st.state)) return undefined;
        const mode = String(st.attributes.hvac_action ?? st.state);
        const kind = /heat/.test(mode) ? "heat" : /cool/.test(mode) ? "cool" : undefined;
        return kind ? { f, kind } : undefined;
      })
      .filter((x): x is { f: PlanFurniture; kind: "cool" | "heat" } => !!x);

    // Robot vacuums.
    const robots = (floor.furniture ?? [])
      .filter((f) => /^robot/.test(f.type) && f.entity && hass.states[f.entity])
      .map((f) => {
        const st = hass.states[f.entity!];
        const active = st.state === "cleaning" || st.state === "returning";
        const route = active ? this.getRobotRoute(f) : [];
        const pos = active && route.length >= 2 ? along(route, this.animSec * 0.75) : { x: f.x, y: f.y, heading: 0 };
        return { f, st, active, route, pos };
      });

    const maskId = `sn-lit-mask-${floor.id}`;
    const blurId = `sn-lit-blur-${floor.id}`;
    const glowBlurId = `sn-glow-blur-${floor.id}`;
    const toPoints = (pts: { x: number; y: number }[]) => pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");

    // How strongly the warm 2700K night-on render reveals on lit rooms:
    // At night: full 1.0; during daytime: gentle 0.28 warm touch so turned-on lights remain clearly readable.
    const nightOnStrength = 0.28 + 0.72 * night;

    return html`
      <div
        class="stage ${this.lowfx ? "lowfx" : "intro"} ${this.focused ? "focused" : ""}"
        style="left:${rect.left.toFixed(1)}px; top:${rect.top.toFixed(1)}px; width:${rect.width.toFixed(1)}px; height:${rect.height.toFixed(1)}px"
      >
        <!-- Layer 1: Daytime architectural render -->
        ${dayUrl ? html`<img class="layer base" src=${dayUrl} alt="" draggable="false" />` : nothing}

        <!-- Layer 2: Nighttime lights-OFF render, smoothly crossfading with sun elevation -->
        ${nightOffUrl && nightOffUrl !== dayUrl
          ? html`<img class="layer night-off" src=${nightOffUrl} alt="" draggable="false" style="opacity:${night.toFixed(3)}" />`
          : nothing}

        <!-- Layer 3: Per-room warm 2700K Night-ON render revealed through soft feathered room masks -->
        <svg class="fx" viewBox="0 0 ${PHOTO_W} ${PHOTO_H}" preserveAspectRatio="none">
          <defs>
            ${!this.lowfx
              ? svg`
                <filter id=${blurId} x="-15%" y="-15%" width="130%" height="130%">
                  <feGaussianBlur stdDeviation="11" />
                </filter>
                <filter id=${glowBlurId} x="-35%" y="-35%" width="170%" height="170%">
                  <feGaussianBlur stdDeviation="16" />
                </filter>
              `
              : nothing}
            <mask id=${maskId}>
              <rect x="0" y="0" width=${PHOTO_W} height=${PHOTO_H} fill="black" />
              <g filter=${!this.lowfx ? `url(#${blurId})` : nothing}>
                ${litRooms.map(({ room, live, poly }) => {
                  const op = Math.min(1, (0.38 + 0.62 * live!.light!.level) * nightOnStrength);
                  return svg`<polygon
                    class="room-lit-poly"
                    data-room=${room.id}
                    points=${toPoints(poly)}
                    fill="white"
                    fill-opacity=${op.toFixed(3)}
                  />`;
                })}
              </g>
            </mask>
          </defs>

          <!-- Warm 2700K lit interior layer masked cleanly per lit room -->
          ${nightOnUrl && litRooms.length
            ? svg`<image
                href=${nightOnUrl}
                x="0"
                y="0"
                width=${PHOTO_W}
                height=${PHOTO_H}
                preserveAspectRatio="none"
                mask="url(#${maskId})"
              />`
            : nothing}

          <!-- Golden sunset/sunrise ambient glaze -->
          ${twilight > 0.06
            ? svg`<rect
                x="0"
                y="0"
                width=${PHOTO_W}
                height=${PHOTO_H}
                fill="rgba(255, 146, 72, ${(twilight * 0.14).toFixed(3)})"
                style="mix-blend-mode: soft-light"
              />`
            : nothing}

          <!-- Daytime room darkening when blinds are closed -->
          ${dimmedRooms.map(
            ({ poly, dim }) => svg`<polygon
              points=${toPoints(poly)}
              fill="rgba(8, 12, 24, ${dim.toFixed(3)})"
              filter=${!this.lowfx ? `url(#${blurId})` : nothing}
            />`,
          )}

          <!-- Vibrant live RGB colour glow for coloured smart lights -->
          ${litRooms.map(({ live, poly }) => {
            const rgb = live!.light!.rgb;
            const sat = saturation(rgb);
            if (sat < 0.28) return nothing;
            const op = Math.min(0.46, sat * (0.22 + 0.34 * night) * live!.light!.level);
            return svg`<polygon
              points=${toPoints(poly)}
              fill="rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})"
              fill-opacity=${op.toFixed(3)}
              filter=${!this.lowfx ? `url(#${glowBlurId})` : nothing}
              style="mix-blend-mode: screen"
            />`;
          })}

          <!-- Subtle daytime sunbeams entering through open windows -->
          ${sunny
            ? windows.map((w) => {
                const open = coverOpenness(hass.states[w.entity!]);
                if (open === undefined || open < 0.55) return nothing;
                const { fx, fy, tx, ty } = facingOf(w.rot);
                // Determine which direction points into the room.
                const pPlus = { x: w.x + fx * 0.4, y: w.y + fy * 0.4 };
                const inDir = floor.rooms.some((r) => inside(roomPts(r), pPlus.x, pPlus.y)) ? 1 : -1;
                const ix = fx * inDir;
                const iy = fy * inDir;
                const a = worldToPhotoXY(floor, w.x - tx * 0.45, w.y - ty * 0.45, 0.45, cal);
                const b = worldToPhotoXY(floor, w.x + tx * 0.45, w.y + ty * 0.45, 0.45, cal);
                const c = worldToPhotoXY(floor, w.x + tx * 0.6 + ix * 1.45, w.y + ty * 0.6 + iy * 1.45, 0.02, cal);
                const d = worldToPhotoXY(floor, w.x - tx * 0.6 + ix * 1.45, w.y - ty * 0.6 + iy * 1.45, 0.02, cal);
                const op = ((open - 0.5) * 0.24 * (1 - night)).toFixed(3);
                return svg`<polygon
                  points="${a.x.toFixed(1)},${a.y.toFixed(1)} ${b.x.toFixed(1)},${b.y.toFixed(1)} ${c.x.toFixed(1)},${c.y.toFixed(1)} ${d.x.toFixed(1)},${d.y.toFixed(1)}"
                  fill="rgba(255, 240, 198, ${op})"
                  filter=${!this.lowfx ? `url(#${glowBlurId})` : nothing}
                  style="mix-blend-mode: screen"
                />`;
              })
            : nothing}

          <!-- Live TV screen + Hyperion / ambient wall & floor light spill -->
          ${activeTvs.map(({ f, playing, rgb }) => {
            const { fx, fy, tx, ty } = facingOf(f.rot);
            const col = `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`;
            const s1 = worldToPhotoXY(floor, f.x - tx * 0.68, f.y - ty * 0.68, 0.68, cal);
            const s2 = worldToPhotoXY(floor, f.x + tx * 0.68, f.y + ty * 0.68, 0.68, cal);
            const sp1 = worldToPhotoXY(floor, f.x - tx * 0.95 + fx * 1.65, f.y - ty * 0.95 + fy * 1.65, 0.04, cal);
            const sp2 = worldToPhotoXY(floor, f.x + tx * 0.95 + fx * 1.65, f.y + ty * 0.95 + fy * 1.65, 0.04, cal);
            const spillOp = (0.28 + 0.34 * night).toFixed(3);
            return svg`<g class="tv-live ${playing && !this.lowfx ? "playing" : ""}">
              <polygon
                points="${s1.x.toFixed(1)},${s1.y.toFixed(1)} ${s2.x.toFixed(1)},${s2.y.toFixed(1)} ${sp2.x.toFixed(1)},${sp2.y.toFixed(1)} ${sp1.x.toFixed(1)},${sp1.y.toFixed(1)}"
                fill=${col}
                fill-opacity=${spillOp}
                filter=${!this.lowfx ? `url(#${glowBlurId})` : nothing}
                style="mix-blend-mode: screen"
              />
              <line
                x1=${s1.x.toFixed(1)} y1=${s1.y.toFixed(1)}
                x2=${s2.x.toFixed(1)} y2=${s2.y.toFixed(1)}
                stroke=${col}
                stroke-width="8"
                stroke-linecap="round"
                stroke-opacity="0.95"
                filter=${!this.lowfx ? `url(#${blurId})` : nothing}
              />
              <line
                x1=${s1.x.toFixed(1)} y1=${s1.y.toFixed(1)}
                x2=${s2.x.toFixed(1)} y2=${s2.y.toFixed(1)}
                stroke="#ffffff"
                stroke-width="3"
                stroke-linecap="round"
                stroke-opacity="0.88"
              />
            </g>`;
          })}

          <!-- Live AC airflow waves (blue cooling / warm orange heating) -->
          ${activeAcs.map(({ f, kind }) => {
            const { fx, fy, tx, ty } = facingOf(f.rot);
            const col = kind === "cool" ? "#6cd6ff" : "#ff9d52";
            const lanes = [-0.24, 0, 0.24];
            return svg`<g class="ac-flow ${kind} ${this.lowfx ? "still" : ""}">
              ${lanes.map((off, idx) => {
                const p0 = worldToPhotoXY(floor, f.x + tx * off + fx * 0.12, f.y + ty * off + fy * 0.12, 0.72, cal);
                const p1 = worldToPhotoXY(floor, f.x + tx * (off * 1.45) + fx * 0.9, f.y + ty * (off * 1.45) + fy * 0.9, 0.42, cal);
                const p2 = worldToPhotoXY(floor, f.x + tx * (off * 2.0) + fx * 1.85, f.y + ty * (off * 2.0) + fy * 1.85, 0.14, cal);
                return svg`<path
                  class="air-line"
                  style="animation-delay:${idx * 0.28}s"
                  d="M ${p0.x.toFixed(1)} ${p0.y.toFixed(1)} Q ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}"
                  fill="none"
                  stroke=${col}
                  stroke-width="3.2"
                  stroke-linecap="round"
                  stroke-opacity="0.85"
                />`;
              })}
            </g>`;
          })}

          <!-- Live Robot Vacuum path & gliding puck -->
          ${robots.map(({ f, active, route, pos }) => {
            const pt = worldToPhotoXY(floor, pos.x, pos.y, 0.08, cal);
            const trail = active && route.length >= 2 ? route.map((p) => worldToPhotoXY(floor, p.x, p.y, 0.04, cal)) : [];
            return svg`<g class="robot-live ${active ? "active" : ""}">
              ${trail.length >= 2
                ? svg`<polyline
                    points=${toPoints(trail)}
                    fill="none"
                    stroke="#6fe7ff"
                    stroke-width="2"
                    stroke-opacity="0.18"
                    stroke-dasharray="5 7"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />`
                : nothing}
              ${active && !this.lowfx
                ? svg`<circle class="robot-ring" cx=${pt.x.toFixed(1)} cy=${pt.y.toFixed(1)} r="16" fill="none" stroke="#6fe7ff" stroke-width="2" />`
                : nothing}
              <circle
                cx=${pt.x.toFixed(1)}
                cy=${pt.y.toFixed(1)}
                r=${active ? "10.5" : "8"}
                fill=${active ? "#182433" : "rgba(24,30,42,0.85)"}
                stroke=${active ? "#6fe7ff" : "rgba(255,255,255,0.55)"}
                stroke-width="2.2"
                class="hit-el"
                @pointerdown=${(e: Event) => e.stopPropagation()}
                @click=${(e: Event) => this.pickEntity(e, f.entity!, pos.x, pos.y)}
              />
              <circle cx=${pt.x.toFixed(1)} cy=${pt.y.toFixed(1)} r="3.2" fill=${active ? "#7ff0ff" : "#a8b4c8"} />
            </g>`;
          })}
        </svg>

        <!-- Interactive miniature shade status pills right at each linked window -->
        <div class="shades">
          ${windows.map((w) => {
            const st = hass.states[w.entity!];
            const open = coverOpenness(st);
            if (open === undefined) return nothing;
            const pt = worldToPhotoXY(floor, w.x, w.y, 0.56, cal);
            const pct = Math.round(open * 100);
            const closedPct = 100 - pct;
            return html`<button
              class="shade-pill ${pct < 25 ? "closed" : ""}"
              style="left:${((pt.x / PHOTO_W) * 100).toFixed(2)}%; top:${((pt.y / PHOTO_H) * 100).toFixed(2)}%"
              title="${st.attributes.friendly_name ?? w.entity} · ${pct}%"
              @pointerdown=${(e: Event) => e.stopPropagation()}
              @click=${(e: Event) => this.pickEntity(e, w.entity!, w.x, w.y)}
            >
              <span class="bar"><i style="height:${closedPct}%"></i></span>
              <span>${pct}%</span>
            </button>`;
          })}
        </div>
      </div>
    `;
  }

  static styles = css`
    :host {
      position: absolute;
      inset: 0;
      pointer-events: none;
      overflow: hidden;
      z-index: 0;
    }
    .stage {
      position: absolute;
      transform-origin: center center;
      filter: drop-shadow(0 26px 40px rgba(0, 0, 0, 0.44));
      will-change: left, top, width, height;
    }
    .stage.lowfx {
      filter: drop-shadow(0 10px 18px rgba(0, 0, 0, 0.3));
    }
    .stage.intro {
      animation: cinema-in 0.9s cubic-bezier(0.16, 1, 0.3, 1) both;
    }
    @keyframes cinema-in {
      from {
        opacity: 0;
        transform: translateY(20px) scale(0.92);
      }
      to {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
    }
    .layer {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: fill;
      user-select: none;
      pointer-events: none;
      transition: opacity 0.8s ease;
    }
    .fx {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      overflow: visible;
    }
    .room-lit-poly {
      transition: fill-opacity 0.55s ease;
    }
    .tv-live.playing {
      animation: tv-pulse 3.6s ease-in-out infinite;
    }
    @keyframes tv-pulse {
      0%, 100% { opacity: 0.92; }
      50% { opacity: 1; }
    }
    .ac-flow:not(.still) .air-line {
      stroke-dasharray: 18 14;
      animation: air-drift 1.45s linear infinite;
    }
    @keyframes air-drift {
      from { stroke-dashoffset: 32; }
      to { stroke-dashoffset: 0; }
    }
    .robot-ring {
      transform-box: fill-box;
      transform-origin: center;
      animation: robot-ping 2.1s ease-out infinite;
    }
    @keyframes robot-ping {
      0% { transform: scale(0.7); opacity: 0.85; }
      100% { transform: scale(1.65); opacity: 0; }
    }
    .hit-el {
      pointer-events: auto;
      cursor: pointer;
    }
    .shades {
      position: absolute;
      inset: 0;
      pointer-events: none;
    }
    .shade-pill {
      position: absolute;
      transform: translate(-50%, -50%);
      pointer-events: auto;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      height: 22px;
      padding: 0 7px 0 5px;
      border-radius: 999px;
      border: 1px solid rgba(255, 255, 255, 0.28);
      background: rgba(14, 18, 30, 0.68);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      color: rgba(255, 255, 255, 0.92);
      font-size: 10.5px;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
      cursor: pointer;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.35);
      transition: transform 0.15s ease, background 0.2s ease, border-color 0.2s ease;
    }
    .stage.lowfx .shade-pill {
      backdrop-filter: none;
      -webkit-backdrop-filter: none;
      background: rgba(14, 18, 30, 0.88);
    }
    .shade-pill:hover {
      transform: translate(-50%, -50%) scale(1.08);
      background: rgba(24, 30, 48, 0.86);
    }
    .shade-pill.closed {
      border-color: rgba(132, 184, 255, 0.55);
      background: rgba(20, 32, 56, 0.82);
    }
    .shade-pill .bar {
      position: relative;
      width: 8px;
      height: 11px;
      border-radius: 2px;
      border: 1px solid rgba(255, 255, 255, 0.55);
      overflow: hidden;
      background: rgba(255, 255, 255, 0.1);
    }
    .shade-pill .bar i {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      display: block;
      background: linear-gradient(180deg, #9ec8ff, #dcebff);
      transition: height 0.35s ease;
    }
    @media (prefers-reduced-motion: reduce) {
      .stage.intro,
      .tv-live.playing,
      .ac-flow .air-line,
      .robot-ring {
        animation: none !important;
      }
    }
  `;
}
