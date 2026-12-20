import { LitElement, css, html, nothing, svg } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import {
  mdiAccountGroupOutline,
  mdiClose,
  mdiFloorPlan,
  mdiInformationOutline,
  mdiLightningBolt,
  mdiMagnifyMinusOutline,
  mdiMagnifyPlusOutline,
  mdiPalette,
  mdiPencilRuler,
  mdiPower,
  mdiTimerOutline,
  mdiTune,
  mdiFitToScreenOutline,
  mdiArrowExpand,
  mdiCrosshairsGps,
  mdiEyeOutline,
  mdiMapMarkerOffOutline,
  mdiMapMarkerOutline,
  mdiWall,
  mdiRotateLeft,
  mdiRotateRight,
  mdiContentCopy,
  mdiDeleteOutline,
  mdiDotsHorizontal,
  mdiSofaSingleOutline,
  mdiCheck,
  mdiLinkVariant,
  mdiImageOutline,
  mdiImageRemoveOutline,
  mdiProgressUpload,
} from "@mdi/js";
import { uploadImage } from "./upload-image";
import { CATALOG, CATEGORIES, item, type Category } from "./catalog";
import { FINISHES, finishOf } from "./floor-finishes";
import { newId } from "../config";
import type { PlanFurniture, PlanRoom } from "../types";
import type { Ctx } from "../ctx";
import type { Hass, PlanFloor } from "../types";
import { deviceTelemetry, validCamera, type DeviceTelemetry } from "./upgrade";
import { shared } from "../styles";
import { entityIcon, icon } from "../ui/icon";
import { noMenu, onHold, hasLevel } from "../ui/hold";
import { domainOf, entitiesIn, isOn, nameOf, since, toggle } from "../ha";
import { WALL_H, bounds, innerPoint, roomAt, roomPts } from "./geometry";
import { cameraAlerts, placedDevices, roomLive, type RoomLive } from "./live";
import type { Mark } from "./scene";
import type { PlanScene } from "./scene";
// Plain object (no three.js), so the menu can list views before the 3D code has loaded.
const VIEW_ANGLES = { top: 88, high: 66, normal: 52, low: 32, eye: 12 } as const;
type ViewKey = keyof typeof VIEW_ANGLES;
import { openPlanEditor } from "./editor";
import { doorSheet, hasDoor } from "../popups/door-view";
import { consoleSheet } from "../popups/console-view";
import { lightweight } from "../experience";
import "./photo-view";
import { hasPhoto, photoScreenRect } from "./photo-proj";

const COLORS: [number, number, number][] = [
  [120, 160, 255],
  [255, 255, 255],
  [255, 214, 170],
  [255, 138, 61],
];
const TIMER_MINUTES = [15, 30, 60, 90, 120];

/** Per-screen preferences (view angle, tap-to-zoom); storage can be missing in private mode, so never throw. */
const readPref = (k: string): string | null => {
  try {
    return localStorage.getItem(k);
  } catch {
    return null;
  }
};
const writePref = (k: string, v: string) => {
  try {
    localStorage.setItem(k, v);
    return true;
  } catch {
    return false;
  }
};
const colorModeCount = (ring: string | undefined, id: string, normal: number) => (ring === `${id}|color` ? COLORS.length : normal);

/** The Home hero: the house as a live 3D plan. */
/** Words a piece can be found by: its names, its kind, and what it does (every light answers to "ضو"). */
const TAGS: Record<string, string> = {
  light: "light lamp ضو ضوء اضاءة إضاءة لمبة",
  media_player: "tv media screen تلفزيون شاشة ميديا",
  climate: "ac air مكيف تكييف",
  fan: "fan مروحة",
  binary_sensor: "sensor حساس حسّاس",
  cover: "cover blind ستارة برداية",
};
function searchText(c: (typeof CATALOG)[number]) {
  return `${c.name.en} ${c.name.ar} ${c.type.replace(/_/g, " ")} ${(c.domains ?? []).map((d) => TAGS[d] ?? "").join(" ")}`.toLowerCase();
}

@customElement("sn-floorplan")
export class SnFloorplan extends LitElement {
  @property({ attribute: false }) ctx!: Ctx;
  /** The expanded, near full-screen copy in a popup. */
  @property({ type: Boolean, reflect: true }) big = false;
  /**
   * Room picking (the robot's room picker): taps choose rooms instead of switching devices or zooming,
   * device icons are hidden, and picked rooms glow. Fires "room-pick" with the plan room id.
   */
  @property({ type: Boolean, reflect: true }) pick = false;
  @property({ attribute: false }) picked?: Set<string>;
  /** Rooms that can be picked; the rest are dimmed. */
  @property({ attribute: false }) pickable?: Set<string>;
  /** Show this floor (by id) instead of the floor tabs' choice. */
  @property() fixedFloor?: string;
  @state() private floorId?: string;
  @state() private ring?: string;
  @state() private timerMenu = false;
  @state() private timers: Record<string, number> = {};
  @state() private drag?: { id: string; x: number; y: number };
  @state() private failed = false;
  private scene?: PlanScene;
  private loading?: Promise<void>;
  private builtKey = "";
  private effectsKey = "";
  private alertsKey = "";
  private palette = "";
  private resize = new ResizeObserver(([e]) => this.scene?.resize(e.contentRect.width, e.contentRect.height));
  private pointers = new Map<number, { x: number; y: number }>();
  private gesture?: { moved: boolean; pinch?: number; twist?: number; rotate?: boolean; hold?: number; held?: boolean; piece?: { id: string; dx: number; dy: number; x: number; y: number } };
  /** Arranging on the plan in edit mode: the piece picked (moved by dragging it), or the room picked (its floor). */
  @state() private arrangePiece?: string;
  @state() private arrangeRoom?: string;
  @state() private addMenu = false;
  @state() private addCat: Category = "living";
  @state() private addQuery = "";
  /** A piece picked from the shelf, waiting for a tap on the plan to say where it goes. */
  @state() private placing?: string;
  @state() private linkMenu = false;
  @state() private linkQuery = "";
  @state() private photoBusy = false;
  /** When on, tapping a device glides to it and opens its controls instead of switching it. Per screen. */
  @state() private tapZoom = readPref("sn-plan-tapzoom") === "1";
  @state() private view: ViewKey = ((readPref("sn-plan-view") as ViewKey) in VIEW_ANGLES ? readPref("sn-plan-view") : "normal") as ViewKey;
  @state() private viewMenu = false;
  @state() private flat: boolean | undefined = readPref("sn-plan-flat") === null ? undefined : readPref("sn-plan-flat") === "1";
  private lastHass?: unknown;
  /** This screen's own choice; undefined follows the layout's open view. */
  @state() private hideFrontWalls?: boolean = readPref("sn-plan-hide-front-walls") === null ? undefined : readPref("sn-plan-hide-front-walls") === "1";
  @state() private heatmap = readPref("sn-plan-heatmap") === "1";
  @state() private statusMarks = readPref("sn-plan-status-marks") !== "0";
  /** Nothing laid over the plan: no device icons, marks, chips or room names. Kept per screen. */
  @state() private barePref: boolean | undefined = readPref("sn-plan-bare") === null ? undefined : readPref("sn-plan-bare") === "1";
  /** The screen's own choice wins; without one, the layout's `settings.plan_icons` decides. */
  private get bare(): boolean {
    return this.barePref ?? this.ctx.config.settings.plan_icons === false;
  }
  /** The lifelike model is being moved: what lies over it is hidden and not laid out again until it rests. */
  private sceneMoving = false;
  @state() private powerLabels = readPref("sn-plan-power-labels") === "1";
  /** Per-screen toggle when a floor has photorealistic renders: undefined follows floor.photo.enabled (default true). */
  @state() private photoMode?: boolean = readPref("sn-plan-photo") === null ? undefined : readPref("sn-plan-photo") === "1";
  private robotTargets = new Map<string, string[] | undefined>();
  private telemetryHass?: Hass;
  private telemetryCache = new Map<string, DeviceTelemetry>();
  private timerTick?: number;
  private timerReadAt = Date.now();
  private timerPollAt = 0;
  private timerLoading = false;
  private timerFetched = false;
  private focusRequest = 0;

  connectedCallback() {
    super.connectedCallback();
    window.addEventListener("sn-focus-entity", this.externalFocus);
    this.timerTick = window.setInterval(() => {
      if (document.hidden || !this.isConnected || this.pick) return;
      const active=Object.entries(this.timers).map(([id])=>[id,this.remaining(id)] as const);
      if(active.some(([,remaining])=>remaining<=0)){this.timers=Object.fromEntries(active.filter(([,remaining])=>remaining>0));this.timerReadAt=Date.now();}
      if (active.some(([,remaining])=>remaining>0)) this.requestUpdate();
      if (Date.now() - this.timerPollAt > 30000) void this.refreshTimers();
    }, 1000);
  }
  private telemetry(id: string) {
    if (this.telemetryHass !== this.ctx.hass) { this.telemetryHass = this.ctx.hass; this.telemetryCache.clear(); }
    if (!this.telemetryCache.has(id)) this.telemetryCache.set(id, deviceTelemetry(this.ctx.hass, id));
    return this.telemetryCache.get(id)!;
  }
  private remaining(id: string) { return Math.max(0, (this.timers[id] ?? 0) - (Date.now()-this.timerReadAt)/1000); }
  private countdown(id: string) { const seconds=Math.ceil(this.remaining(id)); return `${Math.floor(seconds/60)}:${String(seconds%60).padStart(2,'0')}`; }
  private async refreshTimers() {
    if (this.timerLoading || this.pick || !this.ctx?.hass) return;
    this.timerLoading = true; this.timerPollAt = Date.now();
    try { const timers=await this.ctx.hass.callWS<Record<string,number>>({type:'smartnest_pro/timer/list'}); if(this.isConnected){this.timers=Object.fromEntries(Object.entries(timers).filter(([,seconds])=>typeof seconds==='number'&&Number.isFinite(seconds)&&seconds>0));this.timerReadAt=Date.now();} }
    catch { /* Keep the last known deadline; never replace it with a fabricated duration. */ }
    finally { this.timerLoading=false; }
  }
  private cameraKey() { return `sn-plan-camera.${this.ctx.hass.user?.id??'guest'}.${this.floor?.id??''}.${this.focusRoom??'floor'}`; }
  private saveCamera() { if(!this.scene)return;const saved=writePref(this.cameraKey(),JSON.stringify(this.scene.cameraSnapshot()));this.ctx.toast(saved?this.text("تم حفظ زاوية الغرفة أو الطابق لهذه الشاشة.","Camera view saved for this room or floor on this screen."):this.text("تعذّر حفظ الزاوية؛ تخزين المتصفح غير متاح.","Could not save the view; browser storage is unavailable."));this.viewMenu=false; }
  private restoreCamera() {
    try { const saved=JSON.parse(readPref(this.cameraKey())??'null');if(!validCamera(saved)||!this.scene){this.ctx.toast(this.text("ما في زاوية محفوظة لهذا المكان.","No saved camera view for this location."));return;}this.flat=false;writePref('sn-plan-flat','0');this.scene.setFlatView(false);this.scene.restoreCamera(saved);this.viewMenu=false; }
    catch { this.ctx.toast(this.text("تعذّر قراءة الزاوية المحفوظة.","Saved camera view could not be read.")); }
  }
  private externalFocus = async (event: Event) => {
    if(this.pick||this.big||!this.ctx?.hass)return;
    const id=(event as CustomEvent<{entityId?:string}>).detail?.entityId;if(!id||!this.ctx.hass.states[id])return;
    const request=++this.focusRequest;
    const floor=this.ctx.config.plan.floors.find(f=>(f.furniture??[]).some(p=>p.entity===id)||placedDevices(this.ctx.hass,this.ctx.config,f).some(p=>p.id===id));
    if(!floor){this.ctx.toast(this.text("الجهاز غير مربوط بمكان على المخطط.","This device has no location on the plan."));return;}
    this.floorId=floor.id;this.ring=undefined;await this.updateComplete;await this.ensureScene();
    if(request!==this.focusRequest||!this.isConnected)return;this.sync();
    const furniture=floor.furniture?.find(p=>p.entity===id),position=furniture??placedDevices(this.ctx.hass,this.ctx.config,floor).find(p=>p.id===id);
    if(position)this.focusDevice(id,position);
  };

  private get isFlat() {
    return this.flat ?? (this.ctx.config.settings as { plan_view?: string }).plan_view === "2d";
  }

  private get lightQuality() {
    const settings = this.ctx.config.settings as typeof this.ctx.config.settings & { performance?: string };
    if (settings.reduce_effects || settings.performance === "light") return true;
    if (settings.performance === "high") return false;
    const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
    return (typeof memory === "number" && memory <= 4) || (navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency <= 4);
  }

  private text(ar: string, en: string) { return this.ctx.lang === "ar" ? ar : en; }

  private summaryHass?: unknown;
  private summaryConfig?: unknown;
  private summaryCache = new Map<string, string>();

  private floorSummary(floor: PlanFloor) {
    if (this.summaryHass !== this.ctx.hass || this.summaryConfig !== this.ctx.config) {
      this.summaryHass = this.ctx.hass;
      this.summaryConfig = this.ctx.config;
      this.summaryCache.clear();
    }
    const cached = this.summaryCache.get(floor.id);
    if (cached !== undefined) return cached;
    const lives = this.lives(floor);
    const occupied = lives.filter(live => live.occupied).length;
    const ids = new Set(floor.rooms.flatMap(room => room.area ? entitiesIn(this.ctx.hass, room.area, this.ctx.config.rooms[room.area]?.hidden) : []));
    const lights = [...ids].filter(id => domainOf(id) === "light" && isOn(this.ctx.hass.states[id])).length;
    const summary = this.text(`${occupied} غرف مشغولة · ${lights} أضواء`, `${occupied} occupied · ${lights} lights`);
    this.summaryCache.set(floor.id, summary);
    return summary;
  }
  /** The room the camera is zoomed into, if any. */
  private focusRoom?: string;
  /** Where the ring sits when it was opened from a piece of furniture. */
  private ringAt?: { x: number; y: number };

  private get floor(): PlanFloor | undefined {
    const floors = this.ctx.config.plan.floors;
    return floors.find((f) => f.id === (this.fixedFloor ?? this.floorId)) ?? floors[0];
  }

  /** True while the photorealistic architectural layer is actively shown instead of the WebGL clay/3D render. */
  /** The floor's prepared 3D model is shown: it has one, the screen can carry it, and nothing is being edited. */
  @state() private bakedMode?: boolean = readPref("sn-plan-baked") === null ? undefined : readPref("sn-plan-baked") === "1";
  private get bakedActive(): boolean {
    const m = this.floor?.model;
    if (!m?.glb || m.enabled === false || this.bakedMode === false) return false;
    // A phone or another light screen shows the simple plan until someone asks for the lifelike model there.
    if (lightweight(this.ctx.config) && this.bakedMode !== true) return false;
    return !this.ctx.editing && !this.arranging && !this.pick;
  }

  private get photoActive(): boolean {
    const fl = this.floor;
    if (this.bakedActive) return false;
    if (!fl || !hasPhoto(fl) || this.photoMode === false) return false;
    if (this.ctx.editing || this.arranging || this.pick || this.isFlat || this.heatmap) return false;
    if (!this.scene) return false;
    return Math.abs(this.scene.azimuthDeg - 38) < 1.5 && Math.abs(this.scene.elevationDeg - 52) < 1.5;
  }

  private togglePhotoMode() {
    const next = !this.photoActive;
    this.photoMode = next;
    writePref("sn-plan-photo", next ? "1" : "0");
    if (next && this.scene) {
      this.flat = false;
      writePref("sn-plan-flat", "0");
      this.view = "normal";
      this.scene.resetPhotoAngle();
    }
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.resize.disconnect();
    this.focusRequest++;
    clearInterval(this.timerTick);
    window.removeEventListener("sn-focus-entity", this.externalFocus);
    this.scene?.dispose();
    this.scene = undefined;
    this.loading = undefined;
    this.builtKey = "";
  }

  /** three.js is only fetched once there's a plan to show. */
  private async ensureScene() {
    if (this.scene || this.loading) return this.loading;
    const host = this.renderRoot.querySelector(".canvas") as HTMLElement | null;
    if (!host) return;
    this.loading = Promise.all([import("./scene"), import("./models")])
      .then(([{ PlanScene }, { setModelBase }]) => {
        if (!this.isConnected) return;
        // Real furniture models sit next to the static files: /smartnest_pro_static/models/.
        setModelBase(this.ctx.assetBase.replace(/static\/?$/, "models"));
        const scene = new PlanScene(host, this.ctx.palette, true);
        // Laying the icons out again on every frame of a drag is what made turning the lifelike model stutter.
        scene.onRender = () => { if (!(this.sceneMoving && this.bakedActive)) this.requestUpdate(); };
        scene.onMotion = (moving) => { this.sceneMoving = moving; this.requestUpdate(); };
        // TVs show what's on them on the Home plan, not in the robot's room picker.
        if (!this.pick) scene.hass = () => this.ctx.hass;
        this.scene = scene;
        const wantPhoto = hasPhoto(this.floor) && this.photoMode !== false && !this.pick;
        if (!wantPhoto) {
          const saved = Number(readPref("sn-plan-azimuth"));
          if (Number.isFinite(saved) && readPref("sn-plan-azimuth") !== null) scene.setAzimuth(saved);
          if (this.view !== "normal") scene.setElevation(VIEW_ANGLES[this.view], false);
        }
        this.palette = this.ctx.palette;
        this.resize.observe(host);
        const r = host.getBoundingClientRect();
        scene.resize(r.width, r.height);
        this.sync();
      })
      .catch(() => {
        this.failed = true;
      });
    return this.loading;
  }

  updated() {
    // Leaving edit mode drops whatever was picked for arranging.
    if (!this.ctx.editing && (this.arrangePiece || this.arrangeRoom || this.addMenu || this.placing || this.linkMenu)) {
      this.arrangePiece = this.arrangeRoom = this.placing = undefined;
      this.addMenu = this.linkMenu = false;
      this.scene?.select(undefined);
    }
    if (!this.timerFetched && this.ctx?.hass && !this.pick) { this.timerFetched=true; void this.refreshTimers(); }
    if (this.floor?.rooms.length) this.ensureScene();
    this.sync();
  }

  /** Rebuilds the model when the plan changed, and repaints the effects when the house changed. */
  private sync() {
    const scene = this.scene;
    const floor = this.floor;
    if (!scene || !floor) return;
    // The lifelike model has its light baked in, so a light screen that asked for it can draw it sharp.
    scene.setQuality(this.lightQuality && !this.bakedActive);
    // The realistic look swaps real models in while building, so a change rebuilds the plan.
    const glass = this.ctx.config.settings.theme === "glass";
    this.toggleAttribute("glass", glass);
    if (scene.setGlassLook(glass && !this.pick)) this.builtKey = "";
    if (scene.setRealistic(this.ctx.config.settings.plan_style === "realistic" && !this.pick)) this.builtKey = "";
    // The dark look, always or only after sunset; never in the robot's room picker.
    const darkSetting = this.ctx.config.settings.plan_dark ?? "off";
    const night = this.ctx.hass.states["sun.sun"]?.state === "below_horizon";
    if (scene.setDark(!this.pick && (darkSetting === "always" || (darkSetting === "night" && night)))) this.builtKey = "";
    scene.setFlatView(this.isFlat, false);
    if (this.palette !== this.ctx.palette) {
      this.palette = this.ctx.palette;
      scene.setPalette(this.ctx.palette);
      this.builtKey = "";
    }
    const key = JSON.stringify([floor.id, floor.rooms, floor.doors, floor.furniture, floor.walls, floor.wallHeight]);
    if (key !== this.builtKey) {
      this.builtKey = key;
      this.effectsKey = "";
      this.alertsKey = "";
      this.lastHass = undefined;
      scene.build(floor);
    }
    const open = !!this.ctx.config.settings.plan_open && !this.pick;
    scene.setTopInset(open && !this.isFlat ? 76 : 0);
    scene.setFrontWallsHidden(this.hideFrontWalls ?? open);
    scene.setHeatmap(this.heatmap && !this.pick);
    scene.setBaked(this.bakedActive ? floor.model : undefined);
    scene.setPhotoOnly(this.photoActive);
    const lives = this.lives(floor);
    const alerts = this.pick ? [] : cameraAlerts(this.ctx.hass, floor, this.ctx.config);
    const marks: Record<string, Mark> = {};
    for (const a of alerts) if (a.roomId) marks[a.roomId] = "alert";
    if (this.pick)
      for (const r of floor.rooms) {
        if (this.picked?.has(r.id)) marks[r.id] = "on";
        else if (this.pickable && !this.pickable.has(r.id)) marks[r.id] = "dim";
      }
    const ek = JSON.stringify([lives, marks]);
    if (ek !== this.effectsKey) {
      this.effectsKey = ek;
      scene.setMarks(marks);
      scene.setEffects(lives);
    }
    const ak = alerts.map((a) => a.id).join();
    if (ak !== this.alertsKey) {
      this.alertsKey = ak;
      scene.setAlerts(new Set(alerts.map((a) => a.id)));
    }
    if (this.lastHass !== this.ctx.hass) {
      this.lastHass = this.ctx.hass;
      scene.setStates(this.ctx.hass.states);
    }
    if (!this.pick) this.askRobotRooms(floor);
  }

  /**
   * When a robot starts cleaning, asks the server which rooms SmartNest sent it to (from any screen or a
   * schedule) so it drives those on the plan. A run from elsewhere, or one more than four hours old, means the
   * whole floor.
   */
  private robotAsked = new Set<string>();
  private askRobotRooms(floor: PlanFloor) {
    const { hass, config } = this.ctx;
    for (const f of floor.furniture ?? []) {
      if (!/^robot/.test(f.type) || !f.entity) continue;
      const cleaning = ["cleaning", "mowing"].includes(hass.states[f.entity]?.state ?? "");
      if (!cleaning) {
        this.robotAsked.delete(f.entity);
        continue;
      }
      if (this.robotAsked.has(f.entity)) continue;
      this.robotAsked.add(f.entity);
      const entity = f.entity;
      hass
        .callWS<{ runs: Record<string, { segments: number[] | null; at: number }> }>({ type: "smartnest_pro/robot/runs" })
        .then(({ runs }) => {
          const run = runs[entity];
          const map = config.robots?.[entity]?.segments ?? {};
          const fresh = run && Date.now() / 1000 - run.at < 4 * 3600;
          const rooms = fresh && run.segments ? Object.keys(map).filter((id) => run.segments!.includes(map[id])) : [];
          const nextRooms = rooms.length ? rooms : undefined;
          this.robotTargets.set(entity, nextRooms);
          this.scene?.setRobotRooms(entity, nextRooms);
          this.requestUpdate();
        })
        .catch(() => {
          this.robotTargets.set(entity, undefined);
          this.scene?.setRobotRooms(entity, undefined);
        });
    }
  }

  private lives(floor: PlanFloor): RoomLive[] {
    return floor.rooms.map((r) => roomLive(this.ctx.hass, this.ctx.config, r.id, r.area));
  }

  // ---------- pan, pinch, wheel, tap ----------

  private down = (e: PointerEvent) => {
    if ((e.target as Element).closest(".dev, .ring, .bubble, .ui")) return;
    (e.currentTarget as Element).setPointerCapture(e.pointerId);
    this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (this.pointers.size === 1) {
      // Right mouse button or Shift + drag turns the view; on touch it's a two-finger twist.
      this.gesture = { moved: false, rotate: e.button === 2 || e.shiftKey };
      // Holding a linked piece of furniture opens its ring, like holding a device icon.
      // Arranging: pressing on the picked piece drags it; anywhere else still moves the view.
      if (this.arranging && this.arrangePiece) {
        const on = this.pickAt(e);
        const pos = this.scene!.piecePos(this.arrangePiece);
        if (on?.id === this.arrangePiece && pos) {
          const p = this.planPoint(e);
          this.gesture.piece = { id: on.id, dx: pos.x - p.x, dy: pos.y - p.y, x: pos.x, y: pos.y };
        }
      }
      // The lifelike model: holding a lamp, a window or another working part opens its controls. It comes before the
      // linked furniture of the drawn plan, which is not shown here but can still be hit.
      const part = !this.ctx.editing && !this.pick ? this.bakedTarget(e) : undefined;
      const hit = !part && !this.ctx.editing && !this.pick && this.scene ? this.pickAt(e) : undefined;
      if (part) {
        const g = this.gesture;
        g.hold = window.setTimeout(() => {
          if (g.moved) return;
          g.held = true;
          navigator.vibrate?.(10);
          this.showPulse(e);
          this.ringAt = { x: part.x, y: part.y };
          void this.openRing(part.hold ?? part.entity);
        }, 450);
      }
      if (hit?.entity) {
        const g = this.gesture;
        g.hold = window.setTimeout(() => {
          if (g.moved) return;
          g.held = true;
          navigator.vibrate?.(10);
          this.ringAt = this.scene!.piecePos(hit.id);
          this.openRing(hit.entity!);
        }, 450);
      }
    }
    if (this.pointers.size === 2) {
      const [a, b] = [...this.pointers.values()];
      this.gesture = { moved: true, pinch: Math.hypot(a.x - b.x, a.y - b.y), twist: Math.atan2(b.y - a.y, b.x - a.x) };
    }
  };

  private move = (e: PointerEvent) => {
    const prev = this.pointers.get(e.pointerId);
    if (!prev || !this.scene) return;
    const cur = { x: e.clientX, y: e.clientY };
    this.pointers.set(e.pointerId, cur);
    if (this.pointers.size === 2 && this.gesture?.pinch) {
      const [a, b] = [...this.pointers.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      this.scene.zoomBy(d / this.gesture.pinch);
      this.gesture.pinch = d;
      const ang = Math.atan2(b.y - a.y, b.x - a.x);
      let delta = ang - (this.gesture.twist ?? ang);
      if (delta > Math.PI) delta -= 2 * Math.PI;
      if (delta < -Math.PI) delta += 2 * Math.PI;
      this.gesture.twist = ang;
      if (Math.abs(delta) > 0.002) this.scene.rotateBy((-delta * 180) / Math.PI, false);
      // The lifelike model turns with one finger, so two fingers also slide it.
      if (this.bakedActive) this.scene.pan((cur.x - prev.x) / 2, (cur.y - prev.y) / 2);
      return;
    }
    const dx = cur.x - prev.x;
    const dy = cur.y - prev.y;
    if (this.gesture && !this.gesture.moved && Math.hypot(dx, dy) < 3) return;
    if (this.gesture) {
      this.gesture.moved = true;
      clearTimeout(this.gesture.hold);
    }
    const drag = this.gesture?.piece;
    if (drag) {
      const p = this.planPoint(e);
      // 5 cm steps, so pieces line up without fiddling.
      drag.x = Math.round((p.x + drag.dx) * 20) / 20;
      drag.y = Math.round((p.y + drag.dy) * 20) / 20;
      this.scene.movePiece(drag.id, drag.x, drag.y);
      return;
    }
    // The lifelike model is held and turned like an object: a plain drag turns and tilts it, and the right button
    // (or Shift) slides it. The drawn plan keeps its own way: a plain drag slides, the right button turns.
    const turn = this.bakedActive ? !this.gesture?.rotate : !!this.gesture?.rotate;
    if (turn) {
      this.scene.rotateBy(dx * (this.bakedActive ? 0.3 : 0.4), false);
      if (this.bakedActive) this.scene.tiltBy(dy * 0.18);
    } else this.scene.pan(dx, dy);
  };

  /** Arranging furniture and floors happens right on the plan while the dashboard is in edit mode. */
  private get arranging() {
    return !!(this.ctx.editing && this.ctx.isAdmin && !this.pick && this.scene);
  }

  private planPoint(e: PointerEvent) {
    const host = this.renderRoot.querySelector(".canvas")!.getBoundingClientRect();
    return this.scene!.unproject(e.clientX - host.left, e.clientY - host.top);
  }

  private editFloor(fn: (f: PlanFloor) => void) {
    const id = this.floor?.id;
    this.ctx.update((d) => {
      const f = d.plan.floors.find((x) => x.id === id);
      if (f) fn(f);
    });
  }

  private setPiece(id: string, fn: (f: PlanFurniture) => void) {
    this.editFloor((f) => {
      const piece = f.furniture?.find((x) => x.id === id);
      if (piece) fn(piece);
    });
  }

  private setRoomFloor(roomId: string | undefined, finish: NonNullable<PlanRoom["finish"]>) {
    this.editFloor((f) => {
      for (const r of f.rooms) if (!roomId || r.id === roomId) r.finish = finish;
    });
  }

  /** Turns a piece by 45° steps from wherever it stands (scanned pieces can sit at odd angles). */
  private turnPiece(id: string, by: number) {
    this.setPiece(id, (f) => (f.rot = (((Math.round(((f.rot || 0) + by) / 45) * 45) % 360) + 360) % 360));
  }

  private duplicatePiece(id: string) {
    const copy = newId();
    this.editFloor((f) => {
      const piece = f.furniture?.find((x) => x.id === id);
      if (piece) f.furniture!.push({ ...piece, id: copy, x: piece.x + 0.3, y: piece.y + 0.3, entity: undefined });
    });
    this.arrangePiece = copy;
    this.scene?.select(copy);
  }

  private deletePiece(id: string) {
    this.editFloor((f) => (f.furniture = (f.furniture ?? []).filter((x) => x.id !== id)));
    this.arrangePiece = undefined;
    this.scene?.select(undefined);
  }

  /** Swaps a piece for another kind, keeping its real size where it can. */
  private swapPiece(id: string, type: string) {
    this.setPiece(id, (f) => {
      const from = item(f.type), to = item(type);
      if (from && to) {
        const w = from.w * (f.stretch ?? 1), d = from.d * (f.depth ?? 1);
        f.stretch = Math.round((w / to.w) * 100) / 100;
        f.depth = Math.round((d / to.d) * 100) / 100;
        if (Math.abs(f.stretch - 1) < 0.05) f.stretch = undefined;
        if (Math.abs(f.depth - 1) < 0.05) f.depth = undefined;
      }
      f.type = type;
      f.z = undefined;
      f.entity = to?.domains ? f.entity : undefined;
    });
  }

  /** Drops a piece where the plan was tapped. */
  private addPiece(type: string, at: { x: number; y: number }) {
    const scene = this.scene, floor = this.floor;
    if (!scene || !floor) return;
    this.placing = undefined;
    const id = newId();
    this.editFloor((f) => (f.furniture ??= []).push({ id, type, x: Math.round(at.x * 20) / 20, y: Math.round(at.y * 20) / 20, rot: 0 }));
    this.addMenu = false;
    this.arrangePiece = id;
    this.arrangeRoom = undefined;
    // Selected once the rebuilt plan has it.
    requestAnimationFrame(() => this.scene?.select(id));
  }

  /** The bar beside the picked piece: turn, copy, swap for another kind, delete, more settings. */
  private pieceBar(floor: PlanFloor) {
    const scene = this.scene;
    const f = floor.furniture?.find((x) => x.id === this.arrangePiece);
    if (!scene || !f) return nothing;
    const cat = item(f.type);
    const p = scene.project(f.x, f.y, 0.9);
    const lang = this.ctx.lang;
    const options = CATALOG.filter((c) => c.category === cat?.category);
    return html`<div class="ui arrange-bar" style="left:${p.left}px; top:${p.top}px" @pointerdown=${(e: Event) => e.stopPropagation()}>
      <b>${cat?.name[lang] ?? f.type}</b>
      <button title=${this.text("لف لليسار", "Turn left")} @click=${() => this.turnPiece(f.id, -45)}>${icon(mdiRotateLeft, 18)}</button>
      <button title=${this.text("لف لليمين", "Turn right")} @click=${() => this.turnPiece(f.id, 45)}>${icon(mdiRotateRight, 18)}</button>
      <label class="swap" title=${this.text("غيّر القطعة", "Swap piece")}>${icon(mdiSofaSingleOutline, 18)}
        <select @change=${(e: Event) => this.swapPiece(f.id, (e.target as HTMLSelectElement).value)}>
          ${options.map((o) => html`<option value=${o.type} ?selected=${o.type === f.type}>${o.name[lang]}</option>`)}
        </select>
      </label>
      ${cat?.domains
        ? html`<button class=${f.entity ? "linked" : ""} title=${f.entity ? nameOf(this.ctx.hass, f.entity) : this.text("اربط جهاز", "Link a device")} @click=${() => ((this.linkMenu = !this.linkMenu), (this.linkQuery = ""))}>${icon(mdiLinkVariant, 18)}</button>`
        : nothing}
      <label class="photo ${f.image ? "linked" : ""}" title=${this.text("صورة للقطعة", "Picture for this piece")}>
        ${icon(this.photoBusy ? mdiProgressUpload : mdiImageOutline, 18)}
        <input type="file" accept="image/png,image/jpeg,image/webp" hidden @change=${(e: Event) => this.pickPhoto(f.id, e)} />
      </label>
      ${f.image
        ? html`<button title=${this.text("شيل الصورة", "Remove picture")} @click=${() => this.setPiece(f.id, (p) => delete p.image)}>${icon(mdiImageRemoveOutline, 18)}</button>`
        : nothing}
      <button title=${this.text("نسخة", "Duplicate")} @click=${() => this.duplicatePiece(f.id)}>${icon(mdiContentCopy, 18)}</button>
      <button class="danger" title=${this.text("احذف", "Delete")} @click=${() => this.deletePiece(f.id)}>${icon(mdiDeleteOutline, 18)}</button>
      <button title=${this.text("إعدادات أكثر", "More settings")} @click=${() => openPlanEditor(this.ctx)}>${icon(mdiDotsHorizontal, 18)}</button>
      <button title=${this.text("تم", "Done")} @click=${() => ((this.arrangePiece = undefined), this.scene?.select(undefined))}>${icon(mdiCheck, 18)}</button>
    </div>`;
  }

  /** Uploads a picture and puts it on the piece in place of the drawn one. */
  private async pickPhoto(id: string, e: Event) {
    const input = e.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = "";
    if (!file) return;
    this.photoBusy = true;
    try {
      const url = await uploadImage(this.ctx.hass, file);
      this.setPiece(id, (p) => (p.image = url));
    } catch {
      this.ctx.toast(this.ctx.t("upload_failed"));
    } finally {
      this.photoBusy = false;
    }
  }

  /** Floor swatches for the picked room, with one tap for every room. */
  private floorBar(floor: PlanFloor) {
    const room = floor.rooms.find((r) => r.id === this.arrangeRoom);
    if (!room) return nothing;
    const cur = finishOf(room.finish, room.area).id;
    const lang = this.ctx.lang;
    const name = room.area ? this.ctx.hass.areas?.[room.area]?.name ?? room.area : this.text("هالغرفة", "This room");
    return html`<div class="ui floor-bar" @pointerdown=${(e: Event) => e.stopPropagation()}>
      <div class="fb-head"><b>${this.text("أرضية", "Floor")} · ${name}</b>
        <button class="fb-close" @click=${() => (this.arrangeRoom = undefined)}>${icon(mdiClose, 16)}</button></div>
      <div class="fl-swatches">
        ${FINISHES.map(
          (fin) => html`<button class="fl-swatch ${fin.id === cur ? "on" : ""}" @click=${() => this.setRoomFloor(room.id, fin.id)}>
            <span class="fchip ${fin.pattern}" style="--c:${fin.color}"></span>${fin.name[lang]}
          </button>`,
        )}
      </div>
      <button class="fb-all" @click=${() => this.setRoomFloor(undefined, cur)}>${this.text("نفس الأرضية لكل الغرف", "Use this floor in every room")}</button>
    </div>`;
  }

  /** The furniture shelf: search or pick a kind, then tap where the piece goes on the plan. */
  private addPanel() {
    if (this.placing) {
      const cat = item(this.placing);
      return html`<div class="ui arrange-hint placing" @pointerdown=${(e: Event) => e.stopPropagation()}>
        ${cat ? icon(cat.icon, 18) : nothing}${this.text(`اكبس على المخطط وين بدك تحط ${cat?.name.ar ?? ""}`, `Tap the plan where the ${cat?.name.en ?? "piece"} goes`)}
        <button class="fb-close" @click=${() => (this.placing = undefined)}>${icon(mdiClose, 16)}</button>
      </div>`;
    }
    if (!this.addMenu) return nothing;
    const lang = this.ctx.lang;
    const q = this.addQuery.trim().toLowerCase();
    const list = q
      ? CATALOG.filter((c) => searchText(c).includes(q))
      : CATALOG.filter((c) => c.category === this.addCat);
    return html`<div class="ui add-panel" @pointerdown=${(e: Event) => e.stopPropagation()}>
      <div class="search-row">
        <input type="search" .value=${this.addQuery} placeholder=${this.text("دوّر على قطعة… (كنباية، ضو، بلايستيشن)", "Search pieces… (sofa, light, console)")}
          @input=${(e: Event) => (this.addQuery = (e.target as HTMLInputElement).value)} />
        <button class="fb-close" @click=${() => ((this.addMenu = false), (this.addQuery = ""))}>${icon(mdiClose, 16)}</button>
      </div>
      ${q
        ? nothing
        : html`<div class="cats">
            ${CATEGORIES.map((c) => html`<button class=${c.key === this.addCat ? "on" : ""} @click=${() => (this.addCat = c.key)}>${c.name[lang]}</button>`)}
          </div>`}
      <div class="items">
        ${list.length
          ? list.map(
              (c) => html`<button @click=${() => ((this.placing = c.type), (this.addMenu = false), (this.addQuery = ""), (this.arrangePiece = undefined), this.scene?.select(undefined))}>
                ${icon(c.icon, 22)}<span>${c.name[lang]}</span>
              </button>`,
            )
          : html`<p class="none">${this.text("ما في نتائج", "Nothing found")}</p>`}
      </div>
    </div>`;
  }

  /** Links the picked piece to a device: only the kinds it can show, searchable by name or entity id. */
  private linkPanel(floor: PlanFloor) {
    const f = floor.furniture?.find((x) => x.id === this.arrangePiece);
    if (!this.linkMenu || !f) return nothing;
    const domains = item(f.type)?.domains ?? [];
    const q = this.linkQuery.trim().toLowerCase();
    const states = this.ctx.hass.states;
    const list = Object.keys(states)
      .filter((id) => domains.includes(domainOf(id)))
      .map((id) => ({ id, name: nameOf(this.ctx.hass, id) }))
      .filter((e) => !q || `${e.name} ${e.id}`.toLowerCase().includes(q))
      .sort((a, b) => a.name.localeCompare(b.name))
      .slice(0, 80);
    return html`<div class="ui add-panel" @pointerdown=${(e: Event) => e.stopPropagation()}>
      <div class="search-row">
        <input type="search" autofocus .value=${this.linkQuery} placeholder=${this.text("دوّر على جهاز بالاسم…", "Search devices by name…")}
          @input=${(e: Event) => (this.linkQuery = (e.target as HTMLInputElement).value)} />
        <button class="fb-close" @click=${() => ((this.linkMenu = false), (this.linkQuery = ""))}>${icon(mdiClose, 16)}</button>
      </div>
      <div class="entities">
        ${f.entity
          ? html`<button class="unlink" @click=${() => (this.setPiece(f.id, (p) => (p.entity = undefined)), (this.linkMenu = false))}>${this.text("فك الربط", "Unlink")} · ${nameOf(this.ctx.hass, f.entity)}</button>`
          : nothing}
        ${list.length
          ? list.map(
              (e) => html`<button class=${e.id === f.entity ? "on" : ""} @click=${() => (this.setPiece(f.id, (p) => (p.entity = e.id)), (this.linkMenu = false), (this.linkQuery = ""))}>
                ${icon(entityIcon(e.id, states[e.id]), 18)}<span><b>${e.name}</b><small>${e.id}</small></span>
              </button>`,
            )
          : html`<p class="none">${domains.length ? this.text("ما في أجهزة مناسبة", "No matching devices") : this.text("هالقطعة ما بتنربط بجهاز", "This piece doesn't link to a device")}</p>`}
      </div>
    </div>`;
  }

  /**
   * What a touch on the lifelike model works: a part listed in `model.objects`, a window, or the light whose place
   * is nearest to where the model was hit. `open` means the touch opens the controls instead of switching.
   */
  private bakedTarget(e: PointerEvent): { entity: string; x: number; y: number; open: boolean; hold?: string } | undefined {
    const model = this.floor?.model;
    if (!this.bakedActive || !this.scene || !model) return undefined;
    const host = this.renderRoot.querySelector(".canvas")!.getBoundingClientRect();
    const hit = this.scene.pickBaked(e.clientX - host.left, e.clientY - host.top);
    if (!hit) return undefined;
    const states = this.ctx.hass.states;
    const at = { x: hit.x, y: hit.y };
    const norm = (v: string) => v.toLowerCase().replace(/[^a-z0-9]/g, "");
    const name = norm(hit.name);
    const part = (model.objects ?? [])
      .filter((o) => norm(o.mesh) && name.startsWith(norm(o.mesh)) && states[o.entity])
      .sort((a, b) => norm(b.mesh).length - norm(a.mesh).length)[0];
    if (part) return { entity: part.entity, ...at, open: part.tap ? part.tap === "open" : !["light", "switch"].includes(domainOf(part.entity)), hold: part.hold && states[part.hold] ? part.hold : undefined };
    for (const w of model.windows) {
      const along = w.axis === "h" ? hit.x : hit.y;
      const across = w.axis === "h" ? hit.y : hit.x;
      if (states[w.entity] && along > w.a - 0.1 && along < w.b + 0.1 && Math.abs(across - w.at) < 0.5 && hit.z > w.z0 - 0.2 && hit.z < w.z1 + 0.3)
        return { entity: w.entity, ...at, open: true };
    }
    let best: { entity: string; d: number } | undefined;
    for (const c of model.channels) {
      if (!c.pos || !states[c.entity]) continue;
      const d = Math.hypot(c.pos[0] - hit.x, c.pos[1] - hit.y, c.pos[2] - hit.z);
      if (d < 0.6 && (!best || d < best.d)) best = { entity: c.entity, d };
    }
    return best && { entity: best.entity, ...at, open: false };
  }

  /** A short ring where the model was touched, so a tap that worked is seen. */
  @state() private pulse?: { x: number; y: number; n: number };
  private pulseOff = 0;
  private showPulse(e: PointerEvent) {
    const host = this.renderRoot.querySelector(".canvas")!.getBoundingClientRect();
    this.pulse = { x: e.clientX - host.left, y: e.clientY - host.top, n: (this.pulse?.n ?? 0) + 1 };
    clearTimeout(this.pulseOff);
    this.pulseOff = window.setTimeout(() => (this.pulse = undefined), 520);
  }

  private pickAt(e: PointerEvent) {
    const host = this.renderRoot.querySelector(".canvas")!.getBoundingClientRect();
    return this.scene!.pickFurniture(e.clientX - host.left, e.clientY - host.top);
  }

  private up = (e: PointerEvent) => {
    const g = this.gesture;
    if (g) clearTimeout(g.hold);
    if (g?.piece && g.moved) {
      const { id, x, y } = g.piece;
      this.pointers.delete(e.pointerId);
      this.gesture = undefined;
      this.setPiece(id, (f) => ((f.x = x), (f.y = y)));
      return;
    }
    if (g?.rotate || g?.twist !== undefined) this.saveAngle();
    const wasTap = this.pointers.size === 1 && g && !g.moved && !g.held;
    this.pointers.delete(e.pointerId);
    if (!wasTap || !this.scene || !this.floor) return;
    if (this.ring) {
      this.ring = undefined;
      return;
    }
    if (this.arranging && this.placing) {
      const p = this.planPoint(e);
      this.addPiece(this.placing, p);
      return;
    }
    if (this.arranging) {
      const hit = this.pickAt(e);
      this.addMenu = false;
      this.linkMenu = false;
      if (hit) {
        this.arrangePiece = hit.id;
        this.arrangeRoom = undefined;
      } else {
        const p = this.planPoint(e);
        const room = roomAt(this.floor, p.x, p.y);
        this.arrangePiece = undefined;
        this.arrangeRoom = room && room.id !== this.arrangeRoom ? room.id : undefined;
      }
      this.scene.select(this.arrangePiece);
      return;
    }
    if (this.pick) {
      const host = this.renderRoot.querySelector(".canvas")!.getBoundingClientRect();
      const p = this.scene.unproject(e.clientX - host.left, e.clientY - host.top);
      const room = roomAt(this.floor, p.x, p.y);
      if (room && (!this.pickable || this.pickable.has(room.id)))
        this.dispatchEvent(new CustomEvent("room-pick", { detail: room.id, bubbles: true, composed: true }));
      return;
    }
    // The lifelike model is touched itself: a tap on a lamp lights it, on anything else that works it opens its controls.
    const part = !this.ctx.editing ? this.bakedTarget(e) : undefined;
    if (part) {
      this.showPulse(e);
      if (part.open) {
        this.ringAt = { x: part.x, y: part.y };
        void this.openRing(part.entity);
      } else void toggle(this.ctx.hass, part.entity);
      return;
    }
    // A linked piece of furniture works its device: tap the AC to switch it, the lamp to light it.
    const hit = !this.ctx.editing ? this.pickAt(e) : undefined;
    // The doorbell on the plan opens the door: its camera and the Open buttons.
    if (hit && this.floor?.furniture?.find((f) => f.id === hit.id)?.type === "doorbell" && hasDoor(this.ctx)) {
      this.ctx.showSheet(doorSheet(this.ctx));
      return;
    }
    // A game console opens its own popup: power, a game evening, what's on, trophies. Holding it still opens the ring.
    const consolePiece = hit ? this.floor?.furniture?.find((f) => f.id === hit.id && f.type === "game_console") : undefined;
    if (consolePiece?.entity && this.ctx.hass.states[consolePiece.entity]) {
      this.ctx.showSheet(consoleSheet(this.ctx, consolePiece));
      return;
    }
    if (hit?.entity && this.ctx.hass.states[hit.entity]) {
      // Cameras and sensors (the electric panel) have nothing to switch: a tap opens them.
      if (["camera", "sensor"].includes(domainOf(hit.entity))) {
        this.ctx.openEntity(hit.entity);
        return;
      }
      // A tap opens the device's bubble (switching from there), so a passing child can't switch things by accident.
      if (this.tapZoom) this.focusDevice(hit.entity, this.scene.piecePos(hit.id));
      else {
        this.ringAt = this.scene.piecePos(hit.id);
        void this.openRing(hit.entity);
      }
      return;
    }
    const host = this.renderRoot.querySelector(".canvas")!.getBoundingClientRect();
    const p = this.scene.unproject(e.clientX - host.left, e.clientY - host.top);
    const room = roomAt(this.floor, p.x, p.y);
    if (room && room.id !== this.focusRoom) {
      this.focusRoom = room.id;
      // On a tablet or desktop the room panel slides in over the plan's side: keep the room clear of it.
      const panel = this.ctx.phone || this.big ? 0 : Math.min(380, this.clientWidth * 0.42) / 2 + 8;
      this.scene.flyTo(room, this.floor, this.ctx.rtl ? -panel : panel);
      if (room.area) this.ctx.selectRoom(room.area);
    } else {
      this.unfocus();
    }
  };

  private saveAngle() {
    window.setTimeout(() => this.scene && writePref("sn-plan-azimuth", String(Math.round(this.scene.azimuthDeg * 10) / 10)), 600);
  }

  private rotate(deg: number) {
    this.scene?.rotateBy(deg);
    this.saveAngle();
  }

  /** Glides into the device's room, centred on the device, and opens its ring of controls. */
  private focusDevice(id: string, pos?: { x: number; y: number }) {
    const floor = this.floor;
    if (!floor || !pos || !this.scene) return;
    const room = roomAt(floor, pos.x, pos.y);
    this.focusRoom = room?.id;
    const panel = this.ctx.phone || this.big ? 0 : Math.min(380, this.clientWidth * 0.42) / 2 + 8;
    this.scene.flyTo(room, floor, this.ctx.rtl ? -panel : panel, pos);
    // On a phone the room sheet would cover the device; there the ring is enough.
    if (room?.area && !this.ctx.phone) this.ctx.selectRoom(room.area);
    this.ringAt = pos;
    this.openRing(id);
  }

  /** Wall height straight from the plan in edit mode, so it's one tap away rather than at the bottom of the editor. */
  private bumpWalls(floorId: string, delta: number) {
    this.ctx.update((d) => {
      const f = d.plan.floors.find((x) => x.id === floorId);
      if (f) f.wallHeight = Math.min(3, Math.max(0.5, Math.round(((f.wallHeight ?? WALL_H) + delta) * 100) / 100));
    });
  }

  /** Back to the whole floor (tapping outside the rooms, the same room again, or closing the room panel). */
  unfocus() {
    this.focusRoom = undefined;
    if (this.scene && this.floor) this.scene.flyTo(undefined, this.floor);
    this.dispatchEvent(new CustomEvent("unfocus"));
  }

  private wheel = (e: WheelEvent) => {
    e.preventDefault();
    this.scene?.zoomBy(e.deltaY < 0 ? 1.1 : 1 / 1.1);
  };

  // ---------- device icons ----------

  private devDown(e: PointerEvent, id: string) {
    e.stopPropagation();
    if (!this.ctx.editing) {
      onHold(e, () => {
        this.ringAt = undefined;
        this.openRing(id);
      });
      return;
    }
    const el = e.currentTarget as HTMLElement;
    el.setPointerCapture(e.pointerId);
    const host = this.renderRoot.querySelector(".canvas")!.getBoundingClientRect();
    const move = (ev: PointerEvent) => {
      const p = this.scene!.unproject(ev.clientX - host.left, ev.clientY - host.top);
      this.drag = { id, x: p.x, y: p.y };
    };
    const up = () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
      const d = this.drag;
      this.drag = undefined;
      if (d && this.floor) {
        const floor = this.floor.id;
        this.ctx.update((cfg) => (cfg.plan.devices[d.id] = { floor, x: Math.round(d.x * 100) / 100, y: Math.round(d.y * 100) / 100 }));
      }
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
  }

  private async openRing(id: string) {
    this.ring = id; this.timerMenu = false; await this.refreshTimers();
  }

  private async setTimer(id: string, minutes?: number) {
    try {
      const result=await this.ctx.hass.callWS<{preview?:boolean}>(minutes?{type:'smartnest_pro/timer/set',entity_id:id,minutes}:{type:'smartnest_pro/timer/cancel',entity_id:id});
      if(result?.preview)return;
      const current=Object.fromEntries(Object.keys(this.timers).map(key=>[key,this.remaining(key)]));
      if(minutes)current[id]=minutes*60;else delete current[id];
      this.timers=current;this.timerReadAt=Date.now();this.timerMenu=false;
      if(minutes)this.ctx.toast(this.ctx.t('timer_set',{n:minutes}));
    } catch { this.ctx.toast(this.ctx.t('save_failed')); }
  }

  /**
   * The device's bubble, floating above it: name and state, a big on/off, and the one control that matters for that
   * kind of device (brightness and colour, shade position, temperature, fan speed, volume, an off-timer). "More"
   * opens the full popup. Kept inside the plan on a phone.
   */
  private ringView(id: string, left: number, top: number) {
    const { hass, t, lang } = this.ctx;
    const s = hass.states[id];
    if (!s) return nothing;
    const d = domainOf(id);
    const on = isOn(s);
    const a = s.attributes;
    const remaining = this.remaining(id);
    const call = (domain: string, service: string, data: Record<string, unknown> = {}) => hass.callService(domain, service, { entity_id: id, ...data });
    const W = 268;
    const host = this.renderRoot.querySelector(".canvas") as HTMLElement | null;
    const width = host?.clientWidth ?? 600;
    const x = Math.min(Math.max(left, W / 2 + 8), width - W / 2 - 8);
    const below = top < 250;
    const slider = (value: number, min: number, max: number, step: number, label: string, send: (v: number) => void) =>
      html`<label class="b-slider">
        <span>${label}</span>
        <input type="range" min=${min} max=${max} step=${step} .value=${String(value)}
          @change=${(e: Event) => send(Number((e.target as HTMLInputElement).value))} />
      </label>`;
    let control: unknown = nothing;
    if (d === "light" && on && hasLevel(id, s)) {
      const pct = Math.round(((a.brightness ?? 255) / 255) * 100);
      const colour = (a.supported_color_modes ?? []).some((m: string) => ["hs", "rgb", "rgbw", "rgbww", "xy"].includes(m));
      control = html`${slider(pct, 1, 100, 1, `${t("brightness")} ${pct}%`, (v) => call("light", "turn_on", { brightness_pct: v }))}
        ${colour
          ? html`<div class="b-swatches">${COLORS.map((rgb) => html`<button style="--swatch: rgb(${rgb.join(",")})" aria-label=${`rgb(${rgb})`} @click=${() => call("light", "turn_on", { rgb_color: rgb })}></button>`)}</div>`
          : nothing}`;
    } else if (d === "cover") {
      const pos = typeof a.current_position === "number" ? a.current_position : s.state === "open" ? 100 : 0;
      control = html`${typeof a.current_position === "number" ? slider(pos, 0, 100, 5, `${t("position")} ${pos}%`, (v) => call("cover", "set_cover_position", { position: v })) : nothing}
        <div class="b-row">
          <button @click=${() => call("cover", "open_cover")}>${t("open")}</button>
          <button @click=${() => call("cover", "stop_cover")}>${t("stop")}</button>
          <button @click=${() => call("cover", "close_cover")}>${t("close")}</button>
        </div>`;
    } else if (d === "climate") {
      const target = typeof a.temperature === "number" ? a.temperature : undefined;
      const step = a.target_temp_step ?? 0.5;
      control = target !== undefined
        ? html`<div class="b-temp">
            <button aria-label="−" @click=${() => call("climate", "set_temperature", { temperature: target - step })}>−</button>
            <b>${target.toFixed(step < 1 ? 1 : 0)}°</b>
            <button aria-label="+" @click=${() => call("climate", "set_temperature", { temperature: target + step })}>+</button>
          </div>`
        : nothing;
    } else if (d === "fan" && on && typeof a.percentage === "number") {
      control = slider(a.percentage, 0, 100, a.percentage_step ?? 10, `${t("speed")} ${a.percentage}%`, (v) => call("fan", "set_percentage", { percentage: v }));
    } else if (d === "media_player" && on) {
      const vol = Math.round((a.volume_level ?? 0) * 100);
      control = html`<div class="b-row"><button @click=${() => call("media_player", "media_play_pause")}>${s.state === "playing" ? t("pause") : t("play")}</button></div>
        ${a.volume_level !== undefined ? slider(vol, 0, 100, 2, `${t("volume")} ${vol}%`, (v) => call("media_player", "volume_set", { volume_level: v / 100 })) : nothing}`;
    }
    const timers = !["lock", "vacuum", "camera", "sensor", "climate", "cover"].includes(d);
    const stateText = d === "climate" && typeof a.current_temperature === "number" ? `${on ? t("on") : t("off")} · ${a.current_temperature}°` : on ? t("on") : t("off");
    return html`<div class="bubble ${below ? "below" : ""}" style="left:${x}px; top:${top}px; --arrow:${left - x}px" @pointerdown=${(e: Event) => e.stopPropagation()}>
      <div class="b-head">
        <span class="b-icon ${on ? "on" : ""}">${icon(entityIcon(id, s), 20)}</span>
        <div class="b-title"><b>${nameOf(hass, id)}</b><small>${stateText}${remaining ? html` · ◷ ${this.countdown(id)}` : nothing}</small></div>
        <button class="b-x" aria-label=${t("close")} @click=${() => ((this.ring = undefined), (this.ringAt = undefined))}>${icon(mdiClose, 16)}</button>
      </div>
      ${d === "lock" || d === "vacuum" || d === "camera" || d === "sensor"
        ? nothing
        : html`<button class="b-power ${on ? "on" : ""}" @click=${() => toggle(hass, id)}>${icon(mdiPower, 20)}${on ? t("turn_off") : t("turn_on")}</button>`}
      ${control}
      ${timers && (on || remaining)
        ? html`<div class="b-timers">
            ${icon(mdiTimerOutline, 15)}
            ${TIMER_MINUTES.map((m) => html`<button @click=${() => this.setTimer(id, m)}>${m < 60 ? `${m}${lang === "ar" ? "د" : "m"}` : `${m / 60}${lang === "ar" ? "س" : "h"}`}</button>`)}
            ${remaining ? html`<button class="off" aria-label=${this.text("إلغاء المؤقت", "Cancel timer")} @click=${() => this.setTimer(id)}>${icon(mdiClose, 13)}</button>` : nothing}
          </div>`
        : nothing}
      <button class="b-more" @click=${() => ((this.ring = undefined), this.ctx.openEntity(id))}>${icon(mdiInformationOutline, 15)}${t("more_controls")}</button>
    </div>`;
  }

  // ---------- render ----------

  private placeholder() {
    const { t, isAdmin, phone, editing } = this.ctx;
    return html`<div class="placeholder glass">
      ${icon(mdiFloorPlan, 54)}
      <span>${t("draw_plan")}</span>
      ${isAdmin && !phone
        ? editing
          ? html`<button class="pill" @click=${() => openPlanEditor(this.ctx)}>${icon(mdiPencilRuler, 18)}${t("edit_plan")}</button>`
          : html`<small>${t("draw_plan_hint")}</small>`
        : nothing}
    </div>`;
  }

  render() {
    const { config, hass, t, editing, room } = this.ctx;
    const floor = this.floor;
    if (!floor || !floor.rooms.length) return this.placeholder();
    const scene = this.scene;
    const linked = new Set((floor.furniture ?? []).map((f) => f.entity).filter(Boolean));
    // Devices that have a piece of furniture are controlled through it: no floating icon on top.
    const devices = scene && !this.pick ? placedDevices(hass, config, floor).filter((d) => !linked.has(d.id)) : [];
    const livesList = this.lives(floor);
    const lives = new Map(livesList.map((l) => [l.roomId, l]));
    const b = bounds(floor);
    const view = scene?.viewRect();
    const floors = config.plan.floors;
    const ringDev = this.ring?.split("|")[0];
    const positions = new Map(placedDevices(hass, config, floor).map(d=>[d.id,{x:d.x,y:d.y}]));
    for(const piece of floor.furniture??[])if(piece.entity&&hass.states[piece.entity])positions.set(piece.entity,{x:piece.x,y:piece.y});
    const photoOn = this.photoActive;
    scene?.setPhotoOnly(photoOn);
    const photoRect = photoOn && scene ? photoScreenRect(floor, (x, y, z) => scene.project(x, y, z)) : undefined;

    return html`
      <div class="canvas" @contextmenu=${(e: Event) => e.preventDefault()} @pointerdown=${this.down} @pointermove=${this.move} @pointerup=${this.up} @pointercancel=${this.up} @wheel=${this.wheel}>
        ${this.failed ? html`<div class="empty">${t("plan_failed")}</div>` : !scene ? html`<div class="plan-loading" role="status"><svg viewBox="${b.x - 1} ${b.y - 1} ${b.w + 2} ${b.h + 2}" aria-hidden="true">${floor.rooms.map(room => svg`<polygon points=${roomPts(room).map(point => `${point.x},${point.y}`).join(" ")}></polygon>`)}</svg><span>${this.text("عم نجهّز مخطط بيتك…", "Preparing your home plan…")}</span></div>` : nothing}
        ${photoOn && photoRect
          ? html`<sn-photo-plan
              .ctx=${this.ctx}
              .floor=${floor}
              .lives=${livesList}
              .rect=${photoRect}
              .robotTargets=${this.robotTargets}
              ?lowfx=${lightweight(config)}
              ?focused=${!!this.focusRoom}
              @photo-entity=${(e: CustomEvent<{ entity: string; x: number; y: number }>) => {
                this.ringAt = { x: e.detail.x, y: e.detail.y };
                void this.openRing(e.detail.entity);
              }}
            ></sn-photo-plan>`
          : nothing}
      </div>
      ${scene && this.pulse ? html`<div class="tap-pulse" style="left:${this.pulse.x}px; top:${this.pulse.y}px"></div>` : nothing}
      ${scene
        ? html`<div class="overlay ${this.sceneMoving && this.bakedActive ? "moving" : ""} ${this.bare && !this.ctx.editing && !this.arranging && !this.pick ? "bare" : ""}">
            ${floor.rooms.map((r) => {
              const live = lives.get(r.id);
              if (!r.area || (config.pages.rooms?.hidden ?? []).includes(r.area)) return nothing;
              // Rectangles keep the label in their top strip (icons stay clear of it); shapes use an inner point.
              const lp = r.pts ? innerPoint(r) : { x: r.x + r.w / 2, y: r.y + 0.35 };
              const p = scene.project(lp.x, lp.y, 0.02);
              const name = hass.areas?.[r.area]?.name ?? r.area;
              return html`<div class="label ${r.area === room ? "sel" : ""}" style="left:${p.left}px; top:${p.top}px">
                <b>${name}</b>
                ${live?.temperature !== undefined && (!this.ctx.phone || r.area === room) ? html`<span>${live.temperature.toFixed(1)}°</span>` : nothing}
              </div>`;
            })}
            ${(floor.furniture ?? []).filter(piece => (piece as typeof piece & { label?: string }).label).map(piece => {
              const position = scene.project(piece.x, piece.y, (piece.z ?? 0) + 0.1);
              return html`<span class="piece-label" style="left:${position.left}px;top:${position.top}px">${(piece as typeof piece & { label?: string }).label}</span>`;
            })}
            ${floor.rooms.map((r) => {
              const live = lives.get(r.id);
              if (!live?.occupied || this.pick) return nothing;
              const c = innerPoint(r);
              const p = scene.project(c.x, c.y, 0.02);
              return html`<div class="presence" style="left:${p.left}px; top:${p.top}px">
                <span class="pulse"></span>
                ${live.people ? html`<span class="count">${icon(mdiAccountGroupOutline, 13)}${live.people}</span>` : nothing}
              </div>`;
            })}
            ${(this.pick ? [] : (floor.furniture ?? []).filter((f) => ["ac", "ac_floor"].includes(f.type) && f.entity && hass.states[f.entity])).map((f) => {
              // A running AC wears its set temperature, tinted for cooling or heating.
              const st = hass.states[f.entity!];
              if (["off", "unavailable", "unknown"].includes(st.state) || typeof st.attributes.temperature !== "number") return nothing;
              const mode = String(st.attributes.hvac_action ?? st.state);
              const p = scene.project(f.x, f.y, (f.z ?? (f.type === "ac" ? 0.75 : 0)) + (f.type === "ac" ? 0.32 : 1.05));
              return html`<button class="ac-temp ${/heat/.test(mode) ? "heat" : /cool/.test(mode) ? "cool" : ""}" style="left:${p.left}px; top:${p.top}px"
                @click=${() => ((this.ringAt = { x: f.x, y: f.y }), void this.openRing(f.entity!))}>
                ${st.attributes.temperature}°
              </button>`;
            })}
            ${(this.pick ? [] : (floor.furniture ?? []).filter((f) => f.type === "electric_panel" && f.entity && hass.states[f.entity])).map((f) => {
              const w = Number(hass.states[f.entity!].state) * (hass.states[f.entity!].attributes.unit_of_measurement === "kW" ? 1000 : 1);
              if (!Number.isFinite(w)) return nothing;
              const p = scene.project(f.x, f.y, 0.75);
              return html`<button class="power" style="left:${p.left}px; top:${p.top}px" @click=${() => this.ctx.openEntity(f.entity!)}>
                ${icon(mdiLightningBolt, 13)}${w >= 1000 ? `${(w / 1000).toFixed(1)} kW` : `${Math.round(w)} W`}
              </button>`;
            })}
            ${(this.pick ? [] : cameraAlerts(hass, floor, config)).map((a) => {
              const p = scene.project(a.x, a.y, 0.9);
              // Kept inside the plan: an outdoor camera often sits right at its edge.
              const left = Math.min(Math.max(p.left, 86), this.clientWidth - 86);
              const top = Math.min(Math.max(p.top, 150), this.clientHeight - 10);
              return html`<button
                class="alert"
                style="left:${left}px; top:${top}px"
                @click=${() => a.camera && this.ctx.openEntity(a.camera)}
              >
                ${a.image ? html`<img src=${a.image} alt="" />` : nothing}
                <span><b>${t("person_seen")}</b>${a.camera ? nameOf(hass, a.camera) : ""}${a.since ? ` · ${since(a.since, this.ctx.lang)}` : ""}</span>
              </button>`;
            })}
            ${devices.map((d) => {
              const pos = this.drag?.id === d.id ? this.drag : d;
              const p = scene.project(pos.x, pos.y, 0.25);
              const s = hass.states[d.id];
              const on = isOn(s);
              const rgb = s?.attributes.rgb_color as number[] | undefined;
              return html`<button
                class="dev ${on ? "on" : ""} ${editing ? "editing" : ""} ${ringDev === d.id ? "ringed" : ""}"
                style="left:${p.left}px; top:${p.top}px; ${on && rgb ? `--glow: rgb(${rgb.join(",")})` : ""}"
                aria-label=${nameOf(hass, d.id)}
                title=${nameOf(hass, d.id)}
                @pointerdown=${(e: PointerEvent) => this.devDown(e, d.id)}
                @click=${() => !editing && (this.tapZoom ? this.focusDevice(d.id, d) : ((this.ringAt = undefined), void this.openRing(d.id)))}
                @contextmenu=${noMenu}
              >
                ${icon(entityIcon(d.id, s), 15)}
                ${this.timers[d.id] ? html`<span class="tdot"></span>` : nothing}
              </button>
              ${editing
                ? html`<button
                    class="dev-x"
                    style="left:${p.left + 14}px; top:${p.top - 14}px"
                    aria-label=${t("hide")}
                    @click=${() => this.ctx.update((cfg) => cfg.plan.hidden.push(d.id))}
                  >
                    ${icon(mdiClose, 11)}
                  </button>`
                : nothing}`;
            })}
            ${this.bakedActive
              ? (floor.model?.channels ?? [])
                  .filter((c) => c.pos && hass.states[c.entity] && !linked.has(c.entity) && !devices.some((d) => d.id === c.entity))
                  .map((c) => {
                    // A light of the lifelike model with no piece or mark of its own (an LED strip): a small mark
                    // where it shines. A tap switches it, a hold opens its controls.
                    const p = scene.project(c.pos![0], c.pos![1], c.pos![2]);
                    const s = hass.states[c.entity];
                    const on = isOn(s);
                    const rgb = s?.attributes.rgb_color as number[] | undefined;
                    return html`<button
                      class="dev lamp ${on ? "on" : ""} ${ringDev === c.entity ? "ringed" : ""}"
                      style="left:${p.left}px; top:${p.top}px; ${on && rgb ? `--glow: rgb(${rgb.join(",")})` : ""}"
                      aria-label=${nameOf(hass, c.entity)}
                      title=${nameOf(hass, c.entity)}
                      @pointerdown=${(e: PointerEvent) => onHold(e, () => { this.ringAt = { x: c.pos![0], y: c.pos![1] }; void this.openRing(c.entity); })}
                      @click=${() => void toggle(hass, c.entity)}
                      @contextmenu=${noMenu}
                    >
                      ${icon(entityIcon(c.entity, s), 13)}
                    </button>`;
                  })
              : nothing}
            ${(this.pick?[]:[...positions]).map(([id,position])=>{
              const telemetry=this.telemetry(id),p=scene.project(position.x,position.y,.42),remaining=this.remaining(id);
              const lowBattery=this.statusMarks&&telemetry.battery!==undefined&&telemetry.battery<=20;
              const unavailable=this.statusMarks&&telemetry.unavailable;
              const power=this.powerLabels&&telemetry.watts!==undefined;
              if(!lowBattery&&!unavailable&&!power&&!remaining)return nothing;
              const label=[unavailable?this.text("غير متصل","Unavailable"):undefined,lowBattery?`🔋 ${Math.round(telemetry.battery!)}%`:undefined,power?`${Math.round(telemetry.watts!)} W`:undefined].filter(Boolean).join(' · ');
              return html`<div class="telemetry-label" style="left:${p.left}px;top:${p.top}px">${label?html`<button @click=${()=>this.ctx.openEntity(id)} aria-label=${nameOf(hass,id)+' '+label}>${label}</button>`:nothing}${remaining?html`<button class="timer-countdown" aria-label=${this.text("المؤقت المتبقي للجهاز ","Remaining timer for ")+nameOf(hass,id)+' '+this.countdown(id)} @click=${()=>{this.ringAt=position;void this.openRing(id);}}>◷ ${this.countdown(id)}</button>`:nothing}</div>`;
            })}
            ${ringDev && (devices.some((d) => d.id === ringDev) || this.ringAt)
              ? (() => {
                  const d = devices.find((x) => x.id === ringDev) ?? this.ringAt!;
                  const p = scene.project(d.x, d.y, 0.45);
                  return this.ringView(ringDev, p.left, p.top);
                })()
              : nothing}
          </div>`
        : nothing}

      ${floors.length > 1 && !this.fixedFloor
        ? html`<div class="ui floors ${this.ctx.phone ? "top" : ""}">
            ${floors.map(
              (f) => html`<button class=${f.id === floor.id ? "on" : ""} title=${this.floorSummary(f)} @click=${() => ((this.floorId = f.id), (this.ring = undefined))}><span>${f.name}</span><small>${this.floorSummary(f)}</small></button>`,
            )}
          </div>`
        : nothing}

      ${this.heatmap&&!this.pick?html`<div class="heatmap-legend">${this.text("حرارة الغرف: أزرق بارد ≤16°C · أحمر دافئ ≥30°C. بلا لون عند غياب قراءة بوحدة معروفة.","Room temperature: blue cool ≤16°C · red warm ≥30°C. No color without a known-unit reading.")}</div>`:nothing}
      ${this.arranging && floor
        ? html`${this.pieceBar(floor)}${this.floorBar(floor)}${this.addPanel()}${this.linkPanel(floor)}
          ${!this.arrangePiece && !this.arrangeRoom && !this.addMenu && !this.placing
            ? html`<div class="ui arrange-hint">${this.text("اضغط على قطعة لتحرّكها أو تغيّرها، أو على غرفة لتختار أرضيتها", "Tap a piece to move or change it, or a room to pick its floor")}</div>`
            : nothing}`
        : nothing}
      <div class="ui tools">
        ${floor.model?.glb && floor.model.enabled !== false && !this.pick && !editing
          ? html`<button class="tool wide ${this.bakedActive ? "on" : ""}" aria-pressed=${this.bakedActive} title=${this.text("المجسّم الواقعي أو المخطط البسيط", "Lifelike model or simple plan")} @click=${() => { this.bakedMode = !this.bakedActive; writePref("sn-plan-baked", this.bakedMode ? "1" : "0"); }}>
              ${icon(mdiImageOutline, 17)}${this.bakedActive ? this.text("واقعي", "Lifelike") : this.text("بسيط", "Simple")}
            </button>`
          : nothing}
        ${hasPhoto(floor) && !this.bakedActive && !this.pick && !editing
          ? html`<button class="tool wide ${photoOn ? "on" : ""}" aria-pressed=${photoOn} title=${this.text("تبديل العرض الواقعي / ثلاثي الأبعاد", "Toggle photorealistic / 3D view")} @click=${() => this.togglePhotoMode()}>
              ${icon(mdiImageOutline, 17)}${photoOn ? this.text("واقعي", "Photo") : "3D"}
            </button>`
          : nothing}
        ${!this.pick && !editing && !this.arranging
          ? html`<button class="tool ${this.bare ? "on" : ""}" aria-pressed=${this.bare} aria-label=${this.text("إخفاء الأيقونات", "Hide the icons")} title=${this.bare ? this.text("إظهار الأيقونات على المخطط", "Show the icons on the plan") : this.text("إخفاء الأيقونات عن المخطط", "Hide the icons on the plan")} @click=${() => { this.barePref = !this.bare; this.ring = undefined; writePref("sn-plan-bare", this.barePref ? "1" : "0"); }}>
              ${icon(this.bare ? mdiMapMarkerOffOutline : mdiMapMarkerOutline, 20)}
            </button>`
          : nothing}
        <button class="tool" aria-pressed=${this.isFlat} title=${this.text("تبديل عرض المخطط", "Switch plan view")} @click=${() => { this.flat = !this.isFlat; writePref("sn-plan-flat", this.flat ? "1" : "0"); this.scene?.setFlatView(this.flat); }}>${this.isFlat ? "2D" : "3D"}</button>
        ${editing && !this.pick
          ? html`<div class="walls" title=${t("wall_height")}>
                <button aria-label="−" @click=${() => this.bumpWalls(floor.id, -0.1)}>−</button>
                <span>${icon(mdiWall, 16)}${(floor.wallHeight ?? WALL_H).toFixed(2)} m</span>
                <button aria-label="+" @click=${() => this.bumpWalls(floor.id, 0.1)}>+</button>
              </div>
              <button class="tool wide ${this.addMenu ? "on" : ""}" @click=${() => (this.addMenu = !this.addMenu)}>${icon(mdiSofaSingleOutline, 18)}${this.text("أضف أثاث", "Add furniture")}</button>
              <button class="tool wide" @click=${() => openPlanEditor(this.ctx)}>${icon(mdiPencilRuler, 18)}${t("edit_plan")}</button>`
          : nothing}
        ${this.pick ? nothing : html`<button
          class="tool ${this.tapZoom ? "on" : ""}"
          aria-pressed=${this.tapZoom}
          aria-label=${t("tap_zoom")}
          title=${this.tapZoom ? t("tap_zoom_on") : t("tap_zoom_off")}
          @click=${() => {
            this.tapZoom = !this.tapZoom;
            writePref("sn-plan-tapzoom", this.tapZoom ? "1" : "0");
            this.ctx.toast(this.tapZoom ? t("tap_zoom_on") : t("tap_zoom_off"));
          }}
        >
          ${icon(mdiCrosshairsGps, 20)}
        </button>`}
        <div class="view-wrap" ?hidden=${this.isFlat}>
          <button class="tool ${this.viewMenu ? "on" : ""}" aria-label=${t("view")} title=${t("view")} @click=${() => (this.viewMenu = !this.viewMenu)}>
            ${icon(mdiEyeOutline, 20)}
          </button>
          ${this.viewMenu
            ? html`<div class="view-menu">
                ${(Object.keys(VIEW_ANGLES) as ViewKey[]).map(
                  (k) => html`<button
                    class=${k === this.view ? "on" : ""}
                    @click=${() => {
                      this.view = k;
                      this.viewMenu = false;
                      writePref("sn-plan-view", k);
                      this.scene?.setElevation(VIEW_ANGLES[k], !this.ctx.config.settings.reduce_effects);
                    }}
                  >
                    <span class="angle" style="--a:${VIEW_ANGLES[k]}deg"></span>${t(`view_${k}` as const)}
                  </button>`,
                )}
                ${!this.pick?html`<button @click=${()=>this.saveCamera()}>${this.text("حفظ زاوية هذا المكان", "Save camera for this location")}</button><button @click=${()=>this.restoreCamera()}>${this.text("استرجاع الزاوية", "Restore saved camera")}</button><button aria-pressed=${this.hideFrontWalls} @click=${()=>{this.hideFrontWalls=!(this.hideFrontWalls??this.ctx.config.settings.plan_open);writePref('sn-plan-hide-front-walls',this.hideFrontWalls?'1':'0');}}>${this.text("إخفاء الجدران الأمامية", "Hide front walls")} ${this.hideFrontWalls??this.ctx.config.settings.plan_open?'✓':''}</button><button aria-pressed=${this.heatmap} @click=${()=>{this.heatmap=!this.heatmap;writePref('sn-plan-heatmap',this.heatmap?'1':'0');}}>${this.text("ألوان حرارة الغرف", "Room temperature colors")} ${this.heatmap?'✓':''}</button><button aria-pressed=${this.statusMarks} @click=${()=>{this.statusMarks=!this.statusMarks;writePref('sn-plan-status-marks',this.statusMarks?'1':'0');}}>${this.text("الاتصال والبطاريات", "Connectivity and batteries")} ${this.statusMarks?'✓':''}</button><button aria-pressed=${this.powerLabels} @click=${()=>{this.powerLabels=!this.powerLabels;writePref('sn-plan-power-labels',this.powerLabels?'1':'0');}}>${this.text("قدرة الأجهزة", "Device power")} ${this.powerLabels?'✓':''}</button>`:nothing}
              </div>`
            : nothing}
        </div>
        <button class="tool" ?hidden=${this.isFlat} aria-label=${t("rotate_left")} title=${t("rotate_left")} @click=${() => this.rotate(-45)}>${icon(mdiRotateLeft, 20)}</button>
        <button class="tool" ?hidden=${this.isFlat} aria-label=${t("rotate_right")} title=${t("rotate_right")} @click=${() => this.rotate(45)}>${icon(mdiRotateRight, 20)}</button>
        <button class="tool" aria-label="zoom in" @click=${() => scene?.zoomBy(1.25)}>${icon(mdiMagnifyPlusOutline, 20)}</button>
        <button class="tool" aria-label="zoom out" @click=${() => scene?.zoomBy(0.8)}>${icon(mdiMagnifyMinusOutline, 20)}</button>
        <button class="tool" aria-label="fit" @click=${() => scene?.reset(floor)}>${icon(mdiFitToScreenOutline, 20)}</button>
        ${this.big || this.pick
          ? nothing
          : html`<button
              class="tool"
              aria-label=${t("expand")}
              title=${t("expand")}
              @click=${() =>
                this.ctx.showSheet({
                  title: t("floor_plan"),
                  icon: mdiFloorPlan,
                  wide: true,
                  render: (c) => html`<sn-floorplan big .ctx=${c}></sn-floorplan>`,
                })}
            >
              ${icon(mdiArrowExpand, 20)}
            </button>`}
      </div>

      ${view && !this.ctx.phone && !this.pick
        ? html`<svg class="ui mini" viewBox="${b.x - 0.5} ${b.y - 0.5} ${b.w + 1} ${b.h + 1}" preserveAspectRatio="xMidYMid meet">
            ${floor.rooms.map((r) => svg`<polygon points=${roomPts(r).map((q) => `${q.x},${q.y}`).join(" ")} class=${r.area && r.area === room ? "sel" : ""}></polygon>`)}
            <rect class="view" x=${view.x} y=${view.y} width=${view.w} height=${view.h}></rect>
          </svg>`
        : nothing}
    `;
  }

  static styles = [
    shared,
    css`
      :host {
        position: relative;
        display: block;
        min-height: 0;
      }
      :host([big]) {
        height: min(74vh, 760px);
      }
      :host([pick]) {
        height: 300px;
        border: 1px solid var(--sn-glass-border);
        background: rgba(0, 0, 0, 0.1);
      }
      :host([pick]) .tools {
        bottom: 8px;
        inset-inline-end: 8px;
        gap: 6px;
      }
      :host([pick]) .tool {
        min-width: 36px;
        height: 36px;
      }
      :host {
        overflow: hidden;
        border-radius: var(--sn-radius);
        -webkit-touch-callout: none;
        user-select: none;
      }
      .canvas {
        position: absolute;
        inset: 0;
        touch-action: none;
        cursor: grab;
      }
      .canvas:active {
        cursor: grabbing;
      }
      .overlay {
        position: absolute;
        inset: 0;
        pointer-events: none;
        transition: opacity 0.16s ease;
      }
      .overlay.moving {
        opacity: 0;
        transition: none;
      }
      .overlay.moving > * {
        pointer-events: none;
      }
      /* No icons: only an open device bubble is left over the plan. */
      .overlay.bare > :not(.bubble) {
        display: none;
      }
      .tap-pulse {
        position: absolute;
        width: 56px;
        height: 56px;
        margin: -28px 0 0 -28px;
        border-radius: 50%;
        border: 2px solid rgba(255, 255, 255, 0.85);
        box-shadow: 0 0 18px rgba(255, 255, 255, 0.45);
        pointer-events: none;
        animation: tap-pulse 0.5s ease-out forwards;
      }
      @keyframes tap-pulse {
        from { transform: scale(0.35); opacity: 0.95; }
        to { transform: scale(1.25); opacity: 0; }
      }
      @media (prefers-reduced-motion: reduce) {
        .tap-pulse { animation-duration: 0.01s; }
      }
      .overlay > * {
        pointer-events: auto;
      }
      .label {
        position: absolute;
        transform: translate(-50%, -50%);
        display: flex;
        align-items: baseline;
        gap: 6px;
        padding: 3px 10px;
        border-radius: 999px;
        background: rgba(20, 16, 40, 0.28);
        backdrop-filter: blur(6px);
        -webkit-backdrop-filter: blur(6px);
        color: #fff;
        font-size: 11px;
        white-space: nowrap;
        pointer-events: none;
      }
      .label b {
        font-weight: 500;
      }
      .label span {
        opacity: 0.8;
      }
      .label.sel {
        background: var(--sn-accent);
        color: #1d1b30;
      }
      .ac-temp {
        position: absolute;
        transform: translate(-50%, -100%);
        height: 24px;
        padding: 0 9px;
        border-radius: 999px;
        border: 1px solid rgba(255, 255, 255, 0.35);
        background: rgba(20, 18, 16, 0.7);
        color: #fff;
        font: inherit;
        font-size: 12px;
        font-variant-numeric: tabular-nums;
        cursor: pointer;
        pointer-events: auto;
      }
      .ac-temp.cool {
        border-color: rgba(120, 180, 255, 0.7);
        color: #bcdcff;
      }
      .ac-temp.heat {
        border-color: rgba(255, 150, 90, 0.7);
        color: #ffc7a0;
      }
      .power {
        position: absolute;
        transform: translate(-50%, -100%);
        display: inline-flex;
        align-items: center;
        gap: 4px;
        height: 24px;
        padding: 0 10px;
        border-radius: 999px;
        border: 1px solid rgba(255, 210, 120, 0.5);
        background: rgba(20, 18, 16, 0.7);
        color: #ffd27a;
        font: inherit;
        font-size: 11px;
        font-variant-numeric: tabular-nums;
        cursor: pointer;
        pointer-events: auto;
      }
      .alert {
        position: absolute;
        transform: translate(-50%, calc(-100% - 10px));
        display: grid;
        width: 150px;
        padding: 0;
        border: 2px solid #ff4a3d;
        border-radius: 14px;
        overflow: hidden;
        background: rgba(20, 16, 15, 0.82);
        color: #fff;
        font: inherit;
        font-size: 11px;
        text-align: start;
        cursor: pointer;
        pointer-events: auto;
        box-shadow: 0 0 0 0 rgba(255, 74, 61, 0.6);
        animation: alert-ring 1.6s ease-out infinite;
        z-index: 3;
      }
      .alert img {
        width: 100%;
        aspect-ratio: 16 / 10;
        object-fit: cover;
        display: block;
      }
      .alert span {
        display: grid;
        gap: 1px;
        padding: 6px 9px;
        opacity: 0.85;
      }
      .alert b {
        color: #ff8a80;
        font-weight: 500;
        font-size: 12px;
      }
      @keyframes alert-ring {
        70% {
          box-shadow: 0 0 0 12px rgba(255, 74, 61, 0);
        }
        100% {
          box-shadow: 0 0 0 0 rgba(255, 74, 61, 0);
        }
      }
      .presence {
        position: absolute;
        width: 0;
        height: 0;
        pointer-events: none;
      }
      .pulse {
        position: absolute;
        left: -26px;
        top: -16px;
        width: 52px;
        height: 32px;
        border-radius: 50%;
        border: 2px solid var(--sn-accent);
        animation: pulse 2.4s ease-out infinite;
      }
      @keyframes pulse {
        from {
          transform: scale(0.4);
          opacity: 0.9;
        }
        to {
          transform: scale(1.8);
          opacity: 0;
        }
      }
      .count {
        position: absolute;
        left: -18px;
        top: 14px;
        display: inline-flex;
        align-items: center;
        gap: 3px;
        padding: 2px 7px;
        border-radius: 999px;
        background: var(--sn-accent);
        color: #1d1b30;
        font-size: 11px;
        font-weight: 600;
      }
      .dev {
        position: absolute;
        transform: translate(-50%, -50%);
        display: grid;
        place-items: center;
        width: 30px;
        height: 30px;
        padding: 0;
        border-radius: 50%;
        border: 1.5px solid rgba(255, 255, 255, 0.85);
        background: rgba(30, 26, 60, 0.35);
        backdrop-filter: blur(8px);
        -webkit-backdrop-filter: blur(8px);
        color: #fff;
        cursor: pointer;
        touch-action: none;
        transition: transform 0.2s ease, background 0.25s ease, box-shadow 0.25s ease;
      }
      .dev.lamp {
        width: 26px;
        height: 26px;
        border-width: 1px;
      }
      .dev:active {
        transform: translate(-50%, -50%) scale(0.9);
      }
      .dev.on {
        background: var(--glow, #fff3d6);
        color: #2a2416;
        box-shadow: 0 0 18px var(--glow, rgba(255, 230, 170, 0.8));
      }
      .dev.editing {
        cursor: move;
        outline: 1.5px dashed rgba(255, 255, 255, 0.7);
        outline-offset: 3px;
      }
      .dev.ringed {
        opacity: 0;
      }
      .tdot {
        position: absolute;
        top: -2px;
        right: -2px;
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: var(--sn-warm, #ff8a3d);
        border: 2px solid #fff;
      }
      .dev-x {
        position: absolute;
        transform: translate(-50%, -50%);
        display: grid;
        place-items: center;
        width: 20px;
        height: 20px;
        padding: 0;
        border-radius: 50%;
        border: 1.5px solid #fff;
        background: #b5442f;
        color: #fff;
        cursor: pointer;
      }
      .bubble {
        position: absolute;
        width: 268px;
        transform: translate(-50%, calc(-100% - 22px));
        display: grid;
        gap: 10px;
        padding: 12px;
        border-radius: 20px;
        background: rgba(28, 25, 22, 0.86);
        backdrop-filter: blur(18px);
        -webkit-backdrop-filter: blur(18px);
        border: 1px solid rgba(255, 255, 255, 0.14);
        box-shadow: 0 18px 40px -14px rgba(0, 0, 0, 0.55);
        color: #f5f1ea;
        z-index: 6;
        pointer-events: auto;
        transform-origin: calc(50% + var(--arrow, 0px)) 100%;
        animation: b-pop 0.22s cubic-bezier(0.2, 0.9, 0.3, 1.15);
      }
      .bubble.below {
        transform: translate(-50%, 22px);
        transform-origin: calc(50% + var(--arrow, 0px)) 0;
      }
      .bubble::after {
        content: "";
        position: absolute;
        left: calc(50% + var(--arrow, 0px) - 8px);
        bottom: -8px;
        width: 16px;
        height: 16px;
        background: inherit;
        border-right: 1px solid rgba(255, 255, 255, 0.14);
        border-bottom: 1px solid rgba(255, 255, 255, 0.14);
        transform: rotate(45deg);
      }
      .bubble.below::after {
        bottom: auto;
        top: -8px;
        transform: rotate(225deg);
      }
      @keyframes b-pop {
        from {
          opacity: 0;
          scale: 0.92;
        }
      }
      .b-head {
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .b-icon {
        display: grid;
        place-items: center;
        width: 36px;
        height: 36px;
        border-radius: 12px;
        background: rgba(255, 255, 255, 0.08);
      }
      .b-icon.on {
        background: var(--sn-accent);
        color: #1d2a12;
      }
      .b-title {
        flex: 1;
        display: grid;
        min-width: 0;
      }
      .b-title b {
        font-weight: 500;
        font-size: 14px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .b-title small {
        font-size: 12px;
        opacity: 0.7;
      }
      .bubble button {
        font: inherit;
        color: inherit;
        cursor: pointer;
      }
      .b-x {
        display: grid;
        place-items: center;
        width: 30px;
        height: 30px;
        border: 0;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.08);
      }
      .b-power {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        height: 48px;
        border: 0;
        border-radius: 14px;
        background: rgba(255, 255, 255, 0.1);
        font-size: 15px;
      }
      .b-power.on {
        background: var(--sn-accent);
        color: #1d2a12 !important;
      }
      .b-slider {
        display: grid;
        gap: 4px;
        font-size: 12px;
        opacity: 0.9;
      }
      .b-slider input {
        width: 100%;
        accent-color: var(--sn-accent);
      }
      .b-row {
        display: flex;
        gap: 6px;
      }
      .b-row button,
      .b-timers button {
        flex: 1;
        height: 36px;
        border: 0;
        border-radius: 10px;
        background: rgba(255, 255, 255, 0.08);
        font-size: 13px;
      }
      .b-timers {
        display: flex;
        align-items: center;
        gap: 4px;
        opacity: 0.95;
      }
      .b-timers button {
        height: 32px;
        font-size: 12px;
      }
      .b-timers .off {
        flex: 0 0 32px;
        display: grid;
        place-items: center;
      }
      .b-temp {
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .b-temp button {
        width: 52px;
        height: 44px;
        border: 0;
        border-radius: 12px;
        background: rgba(255, 255, 255, 0.1);
        font-size: 22px;
      }
      .b-temp b {
        font-size: 28px;
        font-weight: 300;
      }
      .b-swatches {
        display: flex;
        gap: 8px;
        justify-content: center;
      }
      .b-swatches button {
        width: 30px;
        height: 30px;
        border-radius: 50%;
        border: 2px solid rgba(255, 255, 255, 0.4);
        background: var(--swatch);
      }
      .b-more {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        height: 34px;
        border: 0;
        border-radius: 10px;
        background: none;
        font-size: 12px;
        opacity: 0.75;
      }
      .ring {
        position: absolute;
        width: 0;
        height: 0;
        z-index: 5;
      }
      .halo {
        position: absolute;
        left: -82px;
        top: -82px;
        width: 164px;
        height: 164px;
        border-radius: 50%;
        border: 1px solid rgba(255, 255, 255, 0.35);
        background: radial-gradient(circle, rgba(140, 160, 255, 0.28), rgba(140, 160, 255, 0) 70%);
        animation: grow 0.35s cubic-bezier(0.2, 0.9, 0.3, 1.2);
      }
      .core {
        position: absolute;
        left: -32px;
        top: -32px;
        width: 64px;
        height: 64px;
        display: grid;
        place-items: center;
        padding: 0;
        border-radius: 50%;
        border: 2px solid rgba(255, 255, 255, 0.9);
        background: rgba(40, 34, 90, 0.65);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        color: #fff;
        cursor: pointer;
        box-shadow: 0 12px 30px -10px rgba(0, 0, 0, 0.6);
        animation: grow 0.3s cubic-bezier(0.2, 0.9, 0.3, 1.3);
      }
      .core.on {
        background: var(--sn-warm, #ff8a3d);
        border-color: #fff;
        box-shadow: 0 0 30px var(--sn-warm, #ff8a3d);
      }
      .orb {
        position: absolute;
        left: -19px;
        top: -19px;
        width: 38px;
        height: 38px;
        display: grid;
        place-items: center;
        padding: 0;
        border-radius: 50%;
        border: 1.5px solid rgba(255, 255, 255, 0.85);
        background: rgba(255, 255, 255, 0.92);
        color: #2a2650;
        cursor: pointer;
        animation: pop 0.35s cubic-bezier(0.2, 0.9, 0.3, 1.4) both;
      }
      .orb.active {
        background: var(--sn-warm, #ff8a3d);
        color: #fff;
      }
      .swatch {
        width: 22px;
        height: 22px;
        border-radius: 50%;
        background: var(--swatch);
        box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.15);
      }
      @keyframes grow {
        from {
          transform: scale(0.3);
          opacity: 0;
        }
      }
      @keyframes pop {
        from {
          opacity: 0;
          scale: 0.2;
        }
      }
      .timer-menu {
        position: absolute;
        left: 0;
        top: 74px;
        transform: translateX(-50%);
        display: flex;
        gap: 6px;
        padding: 6px;
        border-radius: 999px;
        background: var(--sn-glass-strong);
        backdrop-filter: var(--sn-blur);
        -webkit-backdrop-filter: var(--sn-blur);
        border: 1px solid var(--sn-glass-border);
        animation: grow 0.25s ease;
      }
      .timer-menu button {
        height: 32px;
        min-width: 42px;
        padding: 0 10px;
        border-radius: 999px;
        border: 0;
        background: rgba(255, 255, 255, 0.12);
        color: var(--sn-text);
        font-size: 12px;
        cursor: pointer;
      }
      .timer-menu .off {
        display: grid;
        place-items: center;
        min-width: 32px;
        background: #b5442f;
      }
      .ring-name {
        position: absolute;
        left: 0;
        top: -62px;
        transform: translateX(-50%);
        padding: 4px 12px;
        border-radius: 999px;
        background: rgba(20, 16, 40, 0.55);
        color: #fff;
        font-size: 12px;
        white-space: nowrap;
      }
      .ui {
        position: absolute;
        z-index: 4;
      }
      .arrange-bar {
        transform: translate(-50%, calc(-100% - 10px));
        display: flex;
        align-items: center;
        gap: 4px;
        padding: 6px;
        border-radius: 18px;
        background: var(--sn-glass-strong);
        border: 1px solid var(--sn-glass-border);
        backdrop-filter: var(--sn-blur);
        -webkit-backdrop-filter: var(--sn-blur);
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.18);
        white-space: nowrap;
        z-index: 6;
      }
      .arrange-bar b {
        padding: 0 8px;
        font-size: 13px;
        color: var(--sn-text);
      }
      .arrange-bar button,
      .arrange-bar .swap,
      .arrange-bar .photo {
        position: relative;
        display: inline-grid;
        place-items: center;
        width: 38px;
        height: 38px;
        border-radius: 12px;
        border: 0;
        background: transparent;
        color: var(--sn-text);
        cursor: pointer;
      }
      .arrange-bar button:hover,
      .arrange-bar .swap:hover,
      .arrange-bar .photo:hover {
        background: color-mix(in srgb, var(--sn-accent) 18%, transparent);
      }
      .arrange-bar .danger {
        color: #e0645a;
      }
      .arrange-bar .swap select {
        position: absolute;
        inset: 0;
        opacity: 0;
        cursor: pointer;
      }
      .arrange-hint {
        bottom: 66px;
        left: 50%;
        transform: translateX(-50%);
        padding: 9px 16px;
        border-radius: 999px;
        background: var(--sn-glass-strong);
        border: 1px solid var(--sn-glass-border);
        backdrop-filter: var(--sn-blur);
        -webkit-backdrop-filter: var(--sn-blur);
        color: var(--sn-text);
        font-size: 13px;
        pointer-events: none;
        white-space: nowrap;
      }
      .floor-bar,
      .add-panel {
        left: 50%;
        bottom: 66px;
        transform: translateX(-50%);
        width: min(620px, calc(100% - 24px));
        padding: 14px;
        border-radius: 22px;
        background: var(--sn-glass-strong);
        border: 1px solid var(--sn-glass-border);
        backdrop-filter: var(--sn-blur);
        -webkit-backdrop-filter: var(--sn-blur);
        box-shadow: 0 14px 40px rgba(0, 0, 0, 0.2);
        color: var(--sn-text);
        z-index: 7;
      }
      .fb-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 10px;
        font-size: 14px;
      }
      .fb-close {
        border: 0;
        background: transparent;
        color: var(--sn-text-dim);
        cursor: pointer;
        display: inline-grid;
        place-items: center;
      }
      .fl-swatches {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 8px;
      }
      .fl-swatch {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 6px;
        padding: 8px 4px;
        border-radius: 14px;
        border: 1px solid transparent;
        background: transparent;
        color: var(--sn-text);
        font-size: 12px;
        cursor: pointer;
      }
      .fl-swatch.on {
        border-color: var(--sn-accent);
        background: color-mix(in srgb, var(--sn-accent) 14%, transparent);
      }
      .fchip {
        width: 100%;
        height: 38px;
        border-radius: 10px;
        background-color: var(--c);
        box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.08);
      }
      .fchip.planks {
        background-image: repeating-linear-gradient(0deg, transparent 0 8px, rgba(0, 0, 0, 0.12) 8px 9px);
      }
      .fchip.herringbone {
        background-image: repeating-linear-gradient(45deg, transparent 0 6px, rgba(0, 0, 0, 0.12) 6px 7px),
          repeating-linear-gradient(-45deg, transparent 0 12px, rgba(0, 0, 0, 0.1) 12px 13px);
      }
      .fchip.tiles {
        background-image: linear-gradient(rgba(0, 0, 0, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 0, 0, 0.1) 1px, transparent 1px);
        background-size: 19px 19px;
      }
      .fchip.marble {
        background-image: linear-gradient(120deg, transparent 40%, rgba(0, 0, 0, 0.16) 45%, transparent 50%, transparent 70%, rgba(0, 0, 0, 0.1) 73%, transparent 76%);
      }
      .fchip.concrete {
        background-image: radial-gradient(circle at 30% 40%, rgba(255, 255, 255, 0.2), transparent 50%);
      }
      .fchip.carpet {
        background-image: radial-gradient(rgba(0, 0, 0, 0.08) 1px, transparent 1px);
        background-size: 3px 3px;
      }
      .fb-all {
        margin-top: 10px;
        width: 100%;
        height: 38px;
        border-radius: 12px;
        border: 1px solid var(--sn-glass-border);
        background: transparent;
        color: var(--sn-text);
        cursor: pointer;
        font: inherit;
        font-size: 13px;
      }
      .search-row {
        display: flex;
        gap: 8px;
        align-items: center;
        margin-bottom: 10px;
      }
      .search-row input {
        flex: 1;
        height: 40px;
        padding: 0 14px;
        border-radius: 12px;
        border: 1px solid var(--sn-glass-border);
        background: color-mix(in srgb, var(--sn-text) 6%, transparent);
        color: var(--sn-text);
        font: inherit;
        font-size: 14px;
        outline: none;
      }
      .search-row input:focus {
        border-color: var(--sn-accent);
      }
      .add-panel .none {
        margin: 12px 0;
        text-align: center;
        color: var(--sn-text-dim);
        font-size: 13px;
        grid-column: 1 / -1;
      }
      .entities {
        display: flex;
        flex-direction: column;
        gap: 4px;
        max-height: 280px;
        overflow-y: auto;
      }
      .entities button {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 8px 10px;
        border-radius: 12px;
        border: 1px solid transparent;
        background: transparent;
        color: var(--sn-text);
        cursor: pointer;
        font: inherit;
        text-align: start;
      }
      .entities button:hover,
      .entities button.on {
        background: color-mix(in srgb, var(--sn-accent) 14%, transparent);
        border-color: color-mix(in srgb, var(--sn-accent) 40%, transparent);
      }
      .entities span {
        display: flex;
        flex-direction: column;
        min-width: 0;
      }
      .entities b {
        font-size: 13px;
        font-weight: 500;
      }
      .entities small {
        font-size: 11px;
        color: var(--sn-text-dim);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .entities .unlink {
        color: #e0645a;
      }
      .arrange-bar button.linked,
      .arrange-bar .photo.linked {
        color: var(--sn-accent);
      }
      .arrange-hint.placing {
        display: flex;
        align-items: center;
        gap: 8px;
        pointer-events: auto;
        border-color: var(--sn-accent);
      }
      .add-panel .cats {
        display: flex;
        gap: 6px;
        overflow-x: auto;
        margin-bottom: 10px;
      }
      .add-panel .cats button {
        flex: none;
        height: 32px;
        padding: 0 12px;
        border-radius: 999px;
        border: 0;
        background: transparent;
        color: var(--sn-text);
        cursor: pointer;
        font: inherit;
        font-size: 13px;
      }
      .add-panel .cats button.on {
        background: var(--sn-accent);
        color: #1d1b30;
      }
      .add-panel .cats .fb-close {
        margin-inline-start: auto;
      }
      .add-panel .items {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(92px, 1fr));
        gap: 6px;
        max-height: 230px;
        overflow-y: auto;
      }
      .add-panel .items button {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 6px;
        padding: 10px 4px;
        border-radius: 14px;
        border: 1px solid var(--sn-glass-border);
        background: transparent;
        color: var(--sn-text);
        cursor: pointer;
        font: inherit;
        font-size: 11px;
        text-align: center;
      }
      .add-panel .items button:hover {
        background: color-mix(in srgb, var(--sn-accent) 14%, transparent);
      }
      /* Beside the minimap, leaving the bottom-right for the (longer, in edit mode) toolbar. */
      .telemetry-label{position:absolute;transform:translate(-50%,-28px);display:flex;gap:3px;white-space:nowrap;pointer-events:auto;z-index:3}.telemetry-label button{border:1px solid var(--sn-glass-border);background:var(--sn-glass-strong);color:var(--sn-text);font:inherit;font-size:10px;padding:4px 6px;border-radius:7px;cursor:pointer}.heatmap-legend{position:absolute;bottom:65px;inset-inline:18px;max-width:560px;pointer-events:none;font-size:10px;line-height:1.7;color:var(--sn-text);padding:7px 10px;border-radius:9px;background:var(--sn-glass-strong)}.view-menu{max-height:min(65vh,520px);overflow:auto;z-index:30}
      .piece-label { position: absolute; transform: translate(-50%, 12px); color: var(--sn-text); background: var(--sn-bg, #26232c); border: 1px solid var(--sn-glass-border); border-radius: 7px; padding: 3px 6px; font-size: 10px; pointer-events: none; white-space: nowrap; }
      .plan-loading { position: absolute; inset: 0; display: grid; place-items: center; padding: 36px; color: var(--sn-text-dim); font-size: 12px; pointer-events: none; }
      .plan-loading svg { width: 100%; height: 80%; fill: color-mix(in srgb, var(--sn-accent) 12%, transparent); stroke: var(--sn-text-dim); stroke-width: .05; }
      .floors small { display: block; font-size: 9px; font-weight: 400; opacity: .75; margin-top: 3px; }
      [hidden] { display: none !important; }
      .floors {
        bottom: 12px;
        inset-inline-start: 136px;
        display: flex;
        gap: 6px;
        padding: 5px;
        border-radius: 999px;
        background: var(--sn-glass);
        backdrop-filter: var(--sn-blur);
        -webkit-backdrop-filter: var(--sn-blur);
        border: 1px solid var(--sn-glass-border);
      }
      .floors.top {
        top: 12px;
        bottom: auto;
        left: 12px;
        transform: none;
      }
      .floors button {
        height: 34px;
        padding: 0 14px;
        border-radius: 999px;
        border: 0;
        background: none;
        color: var(--sn-text);
        font-size: 13px;
        cursor: pointer;
      }
      .floors button.on {
        background: #fff;
        color: #1d1b30;
      }
      .tools {
        bottom: 12px;
        inset-inline-end: 12px;
        display: flex;
        gap: 8px;
      }
      /* Liquid glass look: the plan's buttons stand in a column on the left, clear of the favourites row. */
      :host([glass]:not([pick])) .tools {
        flex-direction: column;
        flex-wrap: wrap-reverse;
        top: 50%;
        bottom: auto;
        inset-inline-end: auto;
        left: 12px;
        right: auto;
        align-items: center;
        transform: translateY(-50%);
        max-height: calc(100% - 150px);
      }
      .tool {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        min-width: 40px;
        height: 40px;
        padding: 0 10px;
        border-radius: 999px;
        border: 1px solid var(--sn-glass-border);
        background: var(--sn-glass);
        backdrop-filter: var(--sn-blur);
        -webkit-backdrop-filter: var(--sn-blur);
        color: var(--sn-text-on-bg);
        cursor: pointer;
        font-size: 13px;
      }
      .view-wrap {
        position: relative;
      }
      .view-menu {
        position: absolute;
        bottom: 50px;
        inset-inline-end: 0;
        display: grid;
        gap: 4px;
        min-width: 170px;
        padding: 6px;
        border-radius: 18px;
        background: var(--sn-glass-strong);
        border: 1px solid var(--sn-glass-border);
        backdrop-filter: var(--sn-blur);
        -webkit-backdrop-filter: var(--sn-blur);
        box-shadow: var(--sn-shadow);
        animation: grow 0.2s ease;
        transform-origin: bottom right;
      }
      .view-menu button {
        display: flex;
        align-items: center;
        gap: 10px;
        height: 40px;
        padding: 0 12px;
        border-radius: 12px;
        border: 0;
        background: none;
        color: var(--sn-text);
        font-size: 14px;
        text-align: start;
        cursor: pointer;
      }
      .view-menu button.on {
        background: var(--sn-accent);
        color: #1d1b30;
      }
      /* A little line tilted at the view's angle, as a hint of what it looks like. */
      .angle {
        width: 18px;
        height: 2px;
        border-radius: 1px;
        background: currentColor;
        transform: rotate(calc(-1 * var(--a)));
      }
      .walls {
        display: inline-flex;
        align-items: center;
        gap: 2px;
        height: 40px;
        padding: 0 4px;
        border-radius: 999px;
        border: 1px solid var(--sn-glass-border);
        background: var(--sn-glass);
        backdrop-filter: var(--sn-blur);
        -webkit-backdrop-filter: var(--sn-blur);
        color: var(--sn-text-on-bg);
        font-size: 13px;
      }
      .walls span {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 0 6px;
        white-space: nowrap;
      }
      .walls button {
        width: 32px;
        height: 32px;
        border-radius: 50%;
        border: 0;
        background: rgba(255, 255, 255, 0.12);
        color: inherit;
        font-size: 18px;
        cursor: pointer;
      }
      .tool.on {
        background: var(--sn-accent);
        color: #1d1b30;
        border-color: transparent;
        box-shadow: 0 0 14px var(--sn-accent-glow);
      }
      .tool.wide {
        padding: 0 16px;
        background: var(--sn-accent);
        color: #1d1b30;
        border-color: transparent;
      }
      .mini {
        bottom: 12px;
        inset-inline-start: 12px;
        width: 110px;
        height: 84px;
        padding: 6px;
        border-radius: 14px;
        background: var(--sn-glass);
        backdrop-filter: var(--sn-blur);
        -webkit-backdrop-filter: var(--sn-blur);
        border: 1px solid var(--sn-glass-border);
        pointer-events: none;
      }
      .mini rect,
      .mini polygon {
        fill: none;
        stroke: var(--sn-text-on-bg);
        stroke-opacity: 0.7;
        stroke-width: 0.12;
      }
      .mini polygon.sel {
        fill: var(--sn-accent);
        fill-opacity: 0.35;
      }
      .mini rect.view {
        fill: rgba(255, 255, 255, 0.08);
        stroke: var(--sn-accent);
        stroke-width: 0.18;
        stroke-dasharray: 0.4 0.3;
      }
      .placeholder {
        position: absolute;
        inset: 0;
        margin: auto;
        width: min(340px, 90%);
        height: max-content;
        display: grid;
        justify-items: center;
        gap: 12px;
        padding: 32px 26px;
        text-align: center;
        color: var(--sn-text-dim);
      }
      .placeholder small {
        font-size: 12px;
        color: var(--sn-text-faint);
      }
      .pill {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        height: 42px;
        padding: 0 18px;
        border-radius: 999px;
        border: 0;
        background: var(--sn-accent);
        color: #1d1b30;
        font-size: 14px;
        cursor: pointer;
      }
    `,
  ];
}
