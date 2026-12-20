// The 3D floor plan: three.js scene, fixed isometric camera, pan and zoom, and the live room effects.
// Renders only when something changed, so a wall tablet isn't spinning its GPU for a still picture.
import * as THREE from "three";
import type { Hass, HassEntity, Palette, PlanFloor, PlanModel, PlanRoom } from "../types";
import { BakedHome } from "./baked-home";
import { buildPiece, makeMats, setDaylight, type Mats, type Piece } from "./furniture";
import { WALL_H, WALL_T, bounds, doorPos, gapTouchesRoom, innerPoint, inside, roomPts, walls } from "./geometry";
import { TvFeed } from "./tv-feed";
import { robotPath } from "./robot-path";
import { patternTexture } from "./floor-textures";
import { finishOf } from "./floor-finishes";
import { item, pieceZ } from "./catalog";
import type { RoomLive } from "./live";

/** Pictures users uploaded for pieces, loaded once per URL and kept across rebuilds. */
const photoCache = new Map<string, THREE.Texture>();
import { pickHit, temperatureColor, validCamera, type CameraSnapshot } from "./upgrade";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { hasModel, modelFor } from "./models";
import { hasModern, modernPiece } from "./modern";

interface Colors {
  floor: string;
  wallSide: string;
  wallTop: string;
  base: string;
  sky: string;
  ground: string;
  sun: number;
  hemi: number;
}

const PALETTES: Record<Palette, Colors> = {
  light: { floor: "#ece6de", wallSide: "#d6cdc2", wallTop: "#fbf8f4", base: "#b5aca2", sky: "#ffffff", ground: "#a89f95", sun: 1.5, hemi: 1.6 },
  dark: { floor: "#3a3530", wallSide: "#4d4740", wallTop: "#6e665d", base: "#1c1a18", sky: "#d8d0c6", ground: "#2a2622", sun: 1.0, hemi: 1.2 },
  purple: { floor: "#3d3680", wallSide: "#4a42a0", wallTop: "#8076e0", base: "#1e1a4c", sky: "#c9c2ff", ground: "#2a2466", sun: 1.0, hemi: 1.4 },
};
/** The liquid glass look at night: pale plaster walls and stone floors under blue moonlight, like an architect's model. */
const GLASS: Colors = { floor: "#8e96a8", wallSide: "#6f7b98", wallTop: "#c3cde3", base: "#141a2a", sky: "#8fa8ee", ground: "#1b2236", sun: 1.0, hemi: 1.2 };
const MOON = new THREE.Color("#8fb0ff");
const COOL = new THREE.Color("#6fa8ff");
const WARM = new THREE.Color("#ff9a5c");
const AMBER = new THREE.Color("#ffb347");

/** Isometric-ish view: looking down 52° from above, turned 38° around. */
/** View heights to pick from, in degrees above the floor. */
export const VIEWS = { top: 88, high: 66, normal: 52, low: 32, eye: 12 } as const;
export type View = keyof typeof VIEWS;
export const DEFAULT_AZIMUTH = 38;

/** A soft round glow made once and reused for every room's light pool. Built from raw pixels, not a 2D canvas:
 * Safari's fingerprinting protection adds random coloured noise to canvas pixels handed to WebGL, which showed as
 * rainbow speckles wherever a light was on. */
function glowTexture(): THREE.Texture {
  const size = 128;
  const data = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const d = Math.min(1, Math.hypot(x + 0.5 - size / 2, y + 0.5 - size / 2) / (size / 2));
      // The same falloff as before: 1 at the centre, 0.55 at 35%, 0 at the edge.
      const a = d < 0.35 ? 1 - (0.45 * d) / 0.35 : 0.55 * (1 - (d - 0.35) / 0.65);
      const i = (y * size + x) * 4;
      data[i] = data[i + 1] = data[i + 2] = 255;
      data[i + 3] = Math.round(a * 255);
    }
  }
  const t = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  t.colorSpace = THREE.SRGBColorSpace;
  t.magFilter = THREE.LinearFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.needsUpdate = true;
  return t;
}

/** Room highlights: "on"/"dim" for the robot's room picker, "alert" when a camera there sees someone. */
export type Mark = "on" | "dim" | "alert";
const ALERT_FLOOR = new THREE.Color("#e0463c");

interface RoomMeshes {
  floor: THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>;
  pool: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>;
  doors: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>[];
  base: THREE.Color;
  /** The room's own light in the dark look: on while its lights are. */
  lamp?: THREE.PointLight;
}

export class PlanScene {
  readonly renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 500);
  private group = new THREE.Group();
  private target = new THREE.Vector3();
  private colors: Colors;
  private glow = glowTexture();
  private rooms = new Map<string, RoomMeshes>();
  private frame = 0;
  private size = { w: 1, h: 1 };
  /** World units visible vertically at zoom 1; set when a floor is fitted. */
  private span = 10;
  private palette: Palette;
  private mats?: Mats;
  private pieces = new Map<string, { piece: Piece; entity?: string; x: number; y: number; type: string }>();
  /** The piece picked for arranging on the plan: it wears a footprint outline. */
  private selected?: string;
  private selection?: THREE.Object3D;
  private furnitureRoot = new THREE.Group();
  /** Screens showing a camera (what's on the TV), by furniture id, with the room they stand in. */
  private feeds = new Map<string, { feed: TvFeed; room?: string }>();
  /** The room the camera is zoomed into: TVs there play live. */
  private liveRoom?: string;
  /** The floor on show, for working out where a robot drives. */
  private floor?: PlanFloor;
  /** Rooms each robot was last sent to (plan room ids); missing means the whole floor. */
  private robotRooms = new Map<string, string[] | undefined>();
  /** The path key each robot piece is driving now, so it isn't restarted on every state update. */
  private robotKeys = new Map<string, string>();
  /** Home Assistant, for the TV feeds. Left unset (robot room picker), screens just glow. */
  hass?: () => Hass;
  private anim = 0;
  private clock = new THREE.Clock();
  private tween = 0;
  private spin = 0;
  /** View direction around the house, in radians. Turned by the rotate buttons and the two-finger twist. */
  private azimuth = THREE.MathUtils.degToRad(DEFAULT_AZIMUTH);
  private elevation = THREE.MathUtils.degToRad(VIEWS.normal);
  private tilt = 0;
  /** The current floor's wall height. */
  private wallH = WALL_H;
  private lightQuality = false;
  private flatView = false;
  private hideFrontWalls = false;
  private heatmap = false;
  /** Photo mode active: keep the camera/raycast matrices alive while skipping WebGL draw calls (saves Pi GPU/heat). */
  private photoOnly = false;
  private viewBeforeFlat?: { elevation: number; azimuth: number };
  /** The realistic look: image-based light from a soft studio room, filmic tone mapping, real models. */
  private realistic = false;
  private envMap?: THREE.Texture;
  /** Bumped on every rebuild, so a model that arrives late never lands in a newer plan. */
  private generation = 0;
  private hemi: THREE.HemisphereLight;
  private sun: THREE.DirectionalLight;
  /** Called after every render, so the HTML icons can follow the camera. */
  onRender?: () => void;

  constructor(
    private host: HTMLElement,
    palette: Palette,
    private shadows = true,
  ) {
    this.colors = PALETTES[palette];
    this.palette = palette;
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    for (const type of ["pointerdown", "pointerup", "pointercancel", "blur"] as const) window.addEventListener(type, this.onHold, true);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.shadowMap.enabled = shadows;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.domElement.style.display = "block";
    host.appendChild(this.renderer.domElement);

    this.hemi = new THREE.HemisphereLight(this.colors.sky, this.colors.ground, this.colors.hemi);
    this.sun = new THREE.DirectionalLight("#ffffff", this.colors.sun);
    this.sun.castShadow = shadows;
    this.sun.shadow.mapSize.set(1024, 1024);
    this.sun.shadow.radius = 4;
    this.sun.shadow.bias = -0.0008;
    this.scene.add(this.hemi, this.sun, this.sun.target, this.group);
  }

  /**
   * Turns the realistic look on or off. Light-quality screens never get it. Returns true when it changed, so the
   * caller rebuilds the plan (models are swapped in while building).
   */
  setRealistic(on: boolean): boolean {
    const want = on && !this.lightQuality;
    if (want === this.realistic) return false;
    this.realistic = want;
    if (want && !this.envMap) {
      const pm = new THREE.PMREMGenerator(this.renderer);
      this.envMap = pm.fromScene(new RoomEnvironment(), 0.04).texture;
      pm.dispose();
    }
    this.scene.environment = want ? this.envMap! : null;
    this.applyTone();
    this.sunKey = "";
    this.setPalette(this.palette);
    this.scene.traverse((o) => {
      const m = (o as THREE.Mesh).material;
      for (const mat of Array.isArray(m) ? m : m ? [m] : []) mat.needsUpdate = true;
    });
    this.render();
    return true;
  }

  /** The environment light already brightens everything in the realistic look, so the plain lights step back. */
  private get ambientScale() {
    // Light-quality screens have no room lamps and no environment light, so the dark look must leave them more.
    return (this.realistic ? 0.45 : 1) * (this.dark ? (this.lightQuality ? 3.4 : this.glassLook ? 0.55 : 0.35) : 1);
  }

  private get sunScale() {
    return (this.realistic ? 1.6 : 1) * (this.dark ? (this.lightQuality ? 2.4 : this.glassLook ? 0.55 : 0.2) : 1);
  }

  /** The dark look: the house goes dim and a room is lit only while its lights are on. */
  private dark = false;
  private lastSun?: HassEntity;

  /** Turns the dark look on or off; true when it changed, so the caller rebuilds (each room gets its own light). */
  setDark(on: boolean): boolean {
    if (on === this.dark) return false;
    this.dark = on;
    this.applyTone();
    this.sunKey = "";
    this.setPalette(this.palette);
    this.followSun(this.lastSun);
    this.render();
    return true;
  }

  /** Live quality changes never require rebuilding the plan or losing camera position. */
  setQuality(light: boolean) {
    if (this.lightQuality === light) return;
    this.lightQuality = light;
    if (light && this.realistic) this.setRealistic(false);
    if (this.dark) {
      this.setPalette(this.palette);
      this.followSun(this.lastSun);
    }
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, light ? 1 : 2));
    this.renderer.shadowMap.enabled = this.shadows && !light;
    this.sun.castShadow = this.shadows && !light;
    this.resize(this.size.w, this.size.h);
  }

  /** Both views share the orthographic projection; glide the pose without rebuilding geometry. */
  setFlatView(flat: boolean, animate = true) {
    if (this.flatView === flat) return;
    this.flatView = flat;
    cancelAnimationFrame(this.tilt);
    cancelAnimationFrame(this.spin);
    this.tilt = this.spin = 0;
    const fromElevation = this.elevation, fromAzimuth = this.azimuth;
    if (flat) this.viewBeforeFlat ??= { elevation: fromElevation, azimuth: fromAzimuth };
    const toElevation = flat ? THREE.MathUtils.degToRad(89.99) : this.viewBeforeFlat?.elevation ?? THREE.MathUtils.degToRad(VIEWS.normal);
    const toAzimuth = flat ? 0 : this.viewBeforeFlat?.azimuth ?? THREE.MathUtils.degToRad(DEFAULT_AZIMUTH);
    // Use the shortest rotation when returning from overhead, including after several full turns.
    const azimuthDelta = Math.atan2(Math.sin(toAzimuth - fromAzimuth), Math.cos(toAzimuth - fromAzimuth));
    const apply = (progress: number) => {
      const eased = progress * progress * (3 - 2 * progress);
      this.elevation = fromElevation + (toElevation - fromElevation) * eased;
      this.azimuth = progress === 1 ? toAzimuth : fromAzimuth + azimuthDelta * eased;
      if (progress === 1 && !flat) this.viewBeforeFlat = undefined;
      this.placeCamera();
      this.draw();
      this.onRender?.();
    };
    if (!animate || this.lightQuality || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      apply(1);
      return;
    }
    const start = performance.now();
    const step = (now: number) => {
      const progress = Math.min(1, Math.max(0, (now - start) / 300));
      apply(progress);
      this.tilt = progress < 1 ? requestAnimationFrame(step) : 0;
    };
    this.tilt = requestAnimationFrame(step);
  }

  /**
   * The plan's light follows the real sun: white and high at midday, low and warm at sunrise and sunset, dim at
   * night so the house's own lights stand out. The sun light comes from the sun's side of the sky. Off when effects
   * are turned down.
   */
  private sunKey = "";
  /** Where the sun light sits relative to the plan's centre; follows the real sun's direction. */
  private sunOffset = new THREE.Vector3(-6, 14, 4);
  private followSun(sun?: HassEntity) {
    if (!this.shadows || !sun) return;
    const elevation = Number(sun.attributes.elevation);
    const azimuth = Number(sun.attributes.azimuth);
    if (!Number.isFinite(elevation)) return;
    const key = `${Math.round(elevation)}|${Math.round(azimuth / 5)}|${this.palette}`;
    if (key === this.sunKey) return;
    this.sunKey = key;
    const day = THREE.MathUtils.clamp((elevation + 6) / 30, 0, 1);
    const low = 1 - THREE.MathUtils.clamp(elevation / 25, 0, 1);
    const warm = new THREE.Color("#ffb27a");
    this.sun.color.set("#ffffff").lerp(warm, low * day);
    // Glass look: once the sun is down the one light left is the moon, cool and from the same side.
    if (this.glassLook && this.dark) this.sun.color.lerp(MOON, 1 - day);
    this.sun.intensity = this.colors.sun * (0.25 + 0.75 * day) * this.sunScale;
    this.hemi.intensity = this.colors.hemi * (0.55 + 0.45 * day) * this.ambientScale;
    if (Number.isFinite(azimuth)) {
      const a = THREE.MathUtils.degToRad(azimuth);
      const h = Math.min(16, Math.max(4, Math.tan(THREE.MathUtils.degToRad(Math.max(10, elevation))) * 12));
      this.sunOffset.set(Math.sin(a) * 12, h, -Math.cos(a) * 12);
      this.sun.position.copy(this.target).add(this.sunOffset);
      this.sun.target.position.copy(this.target);
    }
    this.render();
  }

  /** The liquid glass look: its own colours, moonlight at night, softer lamps. True when it changed (rebuild). */
  private glassLook = false;
  setGlassLook(on: boolean): boolean {
    if (on === this.glassLook) return false;
    this.glassLook = on;
    this.sun.shadow.mapSize.set(on ? 2048 : 1024, on ? 2048 : 1024);
    this.sun.shadow.map?.dispose();
    this.sun.shadow.map = null as unknown as THREE.WebGLRenderTarget;
    this.applyTone();
    this.setPalette(this.palette);
    this.followSun(this.lastSun);
    this.render();
    return true;
  }

  private applyTone() {
    this.renderer.toneMapping = this.baked ? THREE.ACESFilmicToneMapping : this.realistic ? (this.glassLook ? THREE.ACESFilmicToneMapping : THREE.NeutralToneMapping) : THREE.NoToneMapping;
    this.renderer.toneMappingExposure = this.baked ? this.bakedExposure : this.realistic && this.glassLook ? 0.95 : 1;
    this.scene.environmentIntensity = this.dark ? (this.glassLook ? 0.2 : 0.24) : 1;
  }

  setPalette(p: Palette) {
    this.sunKey = "";
    this.palette = p;
    this.colors = this.glassLook ? GLASS : PALETTES[p];
    this.hemi.color.set(this.colors.sky);
    this.hemi.groundColor.set(this.colors.ground);
    this.hemi.intensity = this.colors.hemi * this.ambientScale;
    this.sun.intensity = this.colors.sun * this.sunScale;
  }

  resize(w: number, h: number) {
    this.size = { w: Math.max(1, w), h: Math.max(1, h) };
    this.renderer.setSize(this.size.w, this.size.h, false);
    this.renderer.domElement.style.width = `${this.size.w}px`;
    this.renderer.domElement.style.height = `${this.size.h}px`;
    this.updateFrustum();
    this.render();
  }

  private updateFrustum() {
    const aspect = this.size.w / this.size.h;
    const half = this.span / 2;
    // With something over the top of the plan, the model sits in what's left below it.
    const full = this.span / (1 - this.inset);
    this.camera.left = (-full / 2) * aspect;
    this.camera.right = (full / 2) * aspect;
    this.camera.top = full - half;
    this.camera.bottom = -half;
    this.camera.updateProjectionMatrix();
  }

  private topInset = 0;
  /** The share of the view's height that's covered at the top; small views keep all of theirs. */
  private get inset() {
    return this.size.w > 600 && this.size.h > 420 ? Math.min(0.25, this.topInset / this.size.h) : 0;
  }
  setTopInset(px: number) {
    if (this.topInset === px) return;
    this.topInset = px;
    this.updateFrustum();
    this.render();
  }

  private placeCamera() {
    this.easeWhileMoving();
    const d = 60;
    const off = new THREE.Vector3(
      Math.sin(this.azimuth) * Math.cos(this.elevation) * d,
      Math.sin(this.elevation) * d,
      Math.cos(this.azimuth) * Math.cos(this.elevation) * d,
    );
    this.camera.position.copy(this.target).add(off);
    this.camera.lookAt(this.target);
    this.camera.updateMatrixWorld();
    this.updateWallVisibility();
  }

  private updateWallVisibility() {
    for (const child of this.group.children) {
      if (!child.userData.planWall) continue;
      const dx = child.position.x - this.target.x, dz = child.position.z - this.target.z;
      const front = dx * Math.sin(this.azimuth) + dz * Math.cos(this.azimuth) > 0.05;
      child.visible = !this.flatView && !(this.hideFrontWalls && front);
    }
  }
  setFrontWallsHidden(hidden: boolean) {
    if (this.hideFrontWalls === hidden) return;
    this.hideFrontWalls = hidden; this.updateWallVisibility(); this.render();
  }
  setHeatmap(enabled: boolean) {
    if (this.heatmap === enabled) return;
    this.heatmap = enabled; this.setEffects(this.lastLives);
  }
  cameraSnapshot(): CameraSnapshot {
    return { x: this.target.x, y: this.target.z, zoom: this.camera.zoom, azimuth: this.azimuthDeg, elevation: THREE.MathUtils.radToDeg(this.elevation) };
  }
  restoreCamera(value: unknown): boolean {
    if (!validCamera(value)) return false;
    cancelAnimationFrame(this.tween); cancelAnimationFrame(this.spin); cancelAnimationFrame(this.tilt);
    this.target.set(value.x, 0, value.y); this.camera.zoom = value.zoom;
    this.azimuth = THREE.MathUtils.degToRad(value.azimuth); this.elevation = THREE.MathUtils.degToRad(value.elevation);
    this.camera.updateProjectionMatrix(); this.placeCamera(); this.render(); return true;
  }

  /** Rebuilds the floor's meshes. Call when the plan itself changes, not for state changes. */
  build(floor: PlanFloor) {
    for (const child of [...this.group.children]) {
      this.group.remove(child);
      child.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose();
        const mat = m.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
        else mat?.dispose();
      });
    }
    this.rooms.clear();
    this.pieces.clear();
    for (const { feed } of this.feeds.values()) feed.dispose();
    this.feeds.clear();
    this.furnitureRoot = new THREE.Group();
    this.group.add(this.furnitureRoot);
    if (this.mats) for (const v of Object.values(this.mats)) if (v instanceof THREE.Material) v.dispose();
    this.mats = makeMats(this.palette, this.glow);
    // Rebuilding the floor already in view (a piece moved, a light added) keeps the camera where the user put it.
    const sameFloor = this.fittedFloor === floor.id;
    this.floor = floor;
    const generation = ++this.generation;
    this.robotKeys.clear();
    this.wallH = floor.wallHeight && floor.wallHeight > 0.3 ? floor.wallHeight : WALL_H;
    for (const f of floor.furniture ?? []) {
      const piece = buildPiece(f.type, this.mats, { wallH: this.wallH });
      // Ceiling pieces hang from the ceiling; everything else stands its height above the floor.
      const z = pieceZ(f.type, f.z);
      const y = item(f.type)?.mount === "ceiling" ? this.wallH - z : z;
      piece.group.position.set(f.x, y, f.y);
      const sc = f.scale && f.scale > 0 ? f.scale : 1;
      const st = f.stretch && f.stretch > 0 ? f.stretch : 1;
      const dp = f.depth && f.depth > 0 ? f.depth : 1;
      piece.group.scale.set(sc * st, sc, sc * dp);
      piece.group.rotation.y = -THREE.MathUtils.degToRad(f.rot || 0);
      piece.group.userData.furnitureId = f.id;
      this.furnitureRoot.add(piece.group);
      this.pieces.set(f.id, { piece, entity: f.entity, x: f.x, y: f.y, type: f.type });
      if (f.image) this.photoPiece(piece.group, f.type, f.image, sc, st);
      else if (this.realistic && !piece.active && (hasModern(f.type) || hasModel(f.type))) void this.swapInModel(piece.group, f.type, st, dp, generation);
      if (piece.setPath) this.robotKeys.delete(f.id);
      if (f.source && piece.setPicture && this.hass) {
        const feed = new TvFeed(this.hass, f.source, (tex) => {
          piece.setPicture!(tex);
          this.render();
        });
        this.feeds.set(f.id, { feed, room: floor.rooms.find((r) => inside(roomPts(r), f.x, f.y))?.id });
      }
    }
    this.selection = undefined;
    if (this.selected) this.select(this.selected);
    const b = bounds(floor);
    const cx = b.x + b.w / 2;
    const cz = b.y + b.h / 2;
    const c = this.colors;

    // A slab under the whole floor, a little bigger than the rooms, so the plan reads as one model.
    // Glass look: no slab, the house stands on its own floors over the glass.
    if (floor.rooms.length && !this.glassLook) {
      const slab = new THREE.Mesh(
        new THREE.BoxGeometry(b.w + 0.6, 0.18, b.h + 0.6),
        new THREE.MeshStandardMaterial({ color: c.base, roughness: 0.95 }),
      );
      slab.position.set(cx, -0.13, cz);
      slab.receiveShadow = true;
      this.group.add(slab);
    }

    for (const r of floor.rooms) {
      const spec = finishOf(r.finish, r.area);
      // A floor picked for the room, or the realistic look, shows its real colour (darker in dark themes);
      // otherwise the theme's own floor colour.
      const base = new THREE.Color(c.floor);
      if (r.finish || this.realistic) {
        base.set(spec.color);
        if (this.palette !== "light") base.multiplyScalar(this.glassLook ? 0.7 : 0.55);
      }
      const pts = roomPts(r);
      const shape = new THREE.Shape(pts.map((p) => new THREE.Vector2(p.x, p.y)));
      // Built flat in x/y, then turned so plan y runs along 3D z and the slab sits just below y = 0.
      const floorGeo = new THREE.ExtrudeGeometry(shape, { depth: 0.06, bevelEnabled: false }).rotateX(Math.PI / 2);
      // Real-looking floors (planks or tiles) unless effects are turned down for a slow screen.
      const map = this.shadows ? patternTexture(spec.pattern) : null;
      if (map) map.repeat.setScalar(1 / spec.metres);
      const floorMesh = new THREE.Mesh(floorGeo, new THREE.MeshStandardMaterial({ color: base.clone(), roughness: spec.roughness, map }));
      floorMesh.receiveShadow = true;
      floorMesh.userData.roomId = r.id;
      // The light pool takes the room's own shape, with the glow centred in it.
      const poolGeo = new THREE.ShapeGeometry(shape);
      const centre = innerPoint(r);
      const R = Math.max(r.w, r.h) * 0.62;
      const pos = poolGeo.attributes.position as THREE.BufferAttribute;
      const uv = new Float32Array(pos.count * 2);
      for (let i = 0; i < pos.count; i++) {
        uv[i * 2] = (pos.getX(i) - centre.x) / (2 * R) + 0.5;
        uv[i * 2 + 1] = (pos.getY(i) - centre.y) / (2 * R) + 0.5;
      }
      poolGeo.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
      poolGeo.rotateX(Math.PI / 2);
      const pool = new THREE.Mesh(
        poolGeo,
        new THREE.MeshBasicMaterial({ map: this.glow, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0, side: THREE.DoubleSide }),
      );
      pool.position.y = 0.02;
      pool.visible = false;
      pool.renderOrder = 2;
      this.group.add(floorMesh, pool);
      // In the dark look each room gets a light under its ceiling, lit while the room's lights are on. Built
      // once per floor with every lamp present (dark ones at 0), so turning lights on never recompiles shaders.
      let lamp: THREE.PointLight | undefined;
      if (this.dark && !this.lightQuality) {
        lamp = new THREE.PointLight("#ffffff", 0, Math.max(3, R * 2.4), 1.1);
        lamp.position.set(centre.x, this.wallH * 0.85, centre.y);
        this.group.add(lamp);
      }
      this.rooms.set(r.id, { floor: floorMesh, pool, doors: [], base, lamp });
    }

    const side = new THREE.MeshStandardMaterial({ color: c.wallSide, roughness: 0.85 });
    const top = new THREE.MeshStandardMaterial({ color: c.wallTop, roughness: 0.7 });
    // Without room lamps the walls need lifting too, or the house has no outline at night.
    if (this.dark && this.lightQuality) for (const m of [side, top]) m.color.multiplyScalar(1.6);
    // BoxGeometry faces: +x, -x, +y (top), -y, +z, -z
    const mats = [side, side, top, side, side, side];
    for (const s of walls(floor)) {
      const len = Math.hypot(s.x2 - s.x1, s.y2 - s.y1) + WALL_T;
      const wall = new THREE.Mesh(new THREE.BoxGeometry(len, this.wallH, WALL_T), mats);
      wall.position.set((s.x1 + s.x2) / 2, this.wallH / 2, (s.y1 + s.y2) / 2);
      wall.rotation.y = -s.angle;
      wall.userData.planWall = true;
      wall.visible = !this.flatView;
      wall.castShadow = true;
      wall.receiveShadow = true;
      this.group.add(wall);
    }

    // Door thresholds: invisible until a room on either side reports an open door or window.
    for (const d of floor.doors) {
      if (d.open) continue;
      const p = doorPos(d);
      const strip = new THREE.Mesh(
        new THREE.PlaneGeometry(d.width, WALL_T * 2.5).rotateX(-Math.PI / 2).rotateY(-p.angle),
        new THREE.MeshBasicMaterial({ color: AMBER, transparent: true, opacity: 0, depthWrite: false }),
      );
      strip.position.set(p.x, 0.025, p.y);
      strip.visible = false;
      this.group.add(strip);
      for (const r of floor.rooms) if (gapTouchesRoom(d, r)) this.rooms.get(r.id)?.doors.push(strip);
    }

    // Fit: the plan's footprint, seen from the camera, fills the view with a margin. Only for a newly shown floor.
    if (!sameFloor) this.fitView(b, cx, cz);
    this.fittedFloor = floor.id;

    this.sun.position.copy(this.target).add(this.sunOffset);
    this.sun.target.position.copy(this.target);
    const sc = this.sun.shadow.camera;
    const r = Math.max(b.w, b.h) * 0.8 + 2;
    sc.left = -r;
    sc.right = r;
    sc.top = r;
    sc.bottom = -r;
    sc.far = 60;
    sc.updateProjectionMatrix();
    this.render();
  }

  /** The floor the camera was last fitted to. */
  private fittedFloor?: string;

  private fitView(b: { x: number; y: number; w: number; h: number }, cx: number, cz: number) {
    this.target.set(cx, 0, cz);
    this.placeCamera();
    const corners = [
      [b.x, 0, b.y],
      [b.x + b.w, 0, b.y],
      [b.x, 0, b.y + b.h],
      [b.x + b.w, 0, b.y + b.h],
      [b.x, this.wallH, b.y],
      [b.x + b.w, this.wallH, b.y + b.h],
    ].map(([x, y, z]) => new THREE.Vector3(x, y, z).applyMatrix4(this.camera.matrixWorldInverse));
    const w = Math.max(...corners.map((v) => v.x)) - Math.min(...corners.map((v) => v.x));
    const h = Math.max(...corners.map((v) => v.y)) - Math.min(...corners.map((v) => v.y));
    const aspect = this.size.w / this.size.h;
    this.span = Math.max(h, (w / aspect) * (1 - this.inset)) * 1.04 || 10;
    this.camera.zoom = 1;
    this.updateFrustum();
  }

  /** Light pools, AC tints and open-door highlights. Cheap: only colours and opacities change. */
  /** Room highlights for picking (the robot's room picker): "on" glows in the accent colour, "dim" darkens. */
  private marks = new Map<string, Mark>();
  private lastLives: RoomLive[] = [];

  setMarks(marks: Record<string, Mark>) {
    this.marks = new Map(Object.entries(marks));
    this.setEffects(this.lastLives);
  }

  setEffects(lives: RoomLive[]) {
    this.lastLives = lives;
    const pick = new THREE.Color(this.palette === "purple" ? "#7d90ff" : "#9ccf6c");
    for (const live of lives) {
      const m = this.rooms.get(live.roomId);
      if (!m) continue;
      const col = m.base.clone();
      if (live.climate === "cool") col.lerp(COOL, 0.32);
      else if (live.climate === "heat") col.lerp(WARM, 0.3);
      if (this.heatmap && live.temperatureC !== undefined) col.lerp(new THREE.Color(temperatureColor(live.temperatureC)), 0.65);
      const mark = this.marks.get(live.roomId);
      if (mark === "on") col.lerp(pick, 0.6);
      else if (mark === "dim") col.multiplyScalar(0.72);
      else if (mark === "alert") col.lerp(ALERT_FLOOR, 0.45);
      const lightCol = live.light ? new THREE.Color().setRGB(live.light.rgb[0] / 255, live.light.rgb[1] / 255, live.light.rgb[2] / 255, THREE.SRGBColorSpace) : undefined;
      // Glass look: a plain white bulb reads as warm house light, not daylight.
      if (lightCol && this.glassLook && this.dark && Math.min(lightCol.r, lightCol.g, lightCol.b) > 0.8) lightCol.set("#ffbf78");
      // Dark look: unlit rooms sink into shadow; lit ones keep their colour, warmed by the light, by its brightness.
      if (this.dark) {
        if (live.light && lightCol) col.lerp(lightCol, this.glassLook ? 0.22 : 0.12).multiplyScalar(0.55 + 0.45 * live.light.level);
        else col.multiplyScalar(this.lightQuality ? 1.8 : this.glassLook ? 0.62 : 0.5);
      }
      m.floor.material.color.copy(col);
      if (m.lamp) {
        m.lamp.intensity = live.light ? (this.glassLook ? 3.4 : this.realistic ? 5 : 3.5) * (0.35 + 0.65 * live.light.level) : 0;
        if (lightCol) m.lamp.color.copy(lightCol);

      }
      if (live.light && lightCol) {
        m.pool.visible = true;
        m.pool.material.color.copy(lightCol);
        m.pool.material.opacity = this.dark ? (this.glassLook ? 0.05 + 0.1 * live.light.level : 0.35 + 0.6 * live.light.level) : 0.18 + 0.6 * live.light.level;
      } else {
        m.pool.visible = false;
      }
    }
    // A door between two rooms lights up when either side reports something open.
    const lit = new Set<THREE.Mesh>();
    for (const live of lives) if (live.open) this.rooms.get(live.roomId)?.doors.forEach((d) => lit.add(d));
    for (const m of this.rooms.values())
      for (const d of m.doors) {
        d.visible = lit.has(d);
        d.material.opacity = d.visible ? 0.85 : 0;
      }
    this.render();
  }

  /** Feeds every linked piece its device's state, and starts or stops the animation loop as needed. */
  setStates(states: Record<string, HassEntity>) {
    setDaylight(states["sun.sun"]?.state !== "below_horizon");
    this.lastSun = states["sun.sun"];
    this.lastStates = states;
    this.baked?.setStates(states);
    this.followSun(states["sun.sun"]);
    for (const { piece, entity } of this.pieces.values()) piece.update(entity ? states[entity] : undefined);
    this.syncFeeds();
    this.syncRobots();
    this.render();
    this.animate();
  }

  /** The rooms a robot was sent to (plan room ids), or undefined for the whole floor. */
  setRobotRooms(entity: string, rooms: string[] | undefined) {
    this.robotRooms.set(entity, rooms);
    this.syncRobots();
    this.animate();
  }

  /**
   * Robots that are out cleaning drive the rooms they were sent to, through the doorways (robot-path.ts); in the
   * dock they sit still. The drive is worked out in plan metres, then turned into the piece's own coordinates
   * (it may be rotated or scaled).
   */
  private syncRobots() {
    const floor = this.floor;
    if (!floor) return;
    for (const [id, { piece, entity, x, y }] of this.pieces) {
      if (!piece.setPath) continue;
      if (!piece.cleaning || !entity) {
        if (this.robotKeys.has(id)) {
          this.robotKeys.delete(id);
          piece.setPath(null);
        }
        continue;
      }
      const rooms = this.robotRooms.get(entity) ?? floor.rooms.map((r) => r.id);
      const key = rooms.join();
      if (this.robotKeys.get(id) === key) continue;
      this.robotKeys.set(id, key);
      const plan = robotPath(floor, { x, y }, rooms);
      piece.group.updateMatrixWorld(true);
      const v = new THREE.Vector3();
      piece.setPath(plan.map((p) => {
        piece.group.worldToLocal(v.set(p.x, piece.group.position.y, p.y));
        return { x: v.x, y: v.z };
      }));
    }
  }

  /** Cameras that see someone pulse red. */
  setAlerts(ids: Set<string>) {
    for (const [id, { piece }] of this.pieces) piece.setAlert?.(ids.has(id));
    this.render();
    this.animate();
  }

  /** TVs that are on show their camera: live in the zoomed-in room, a still frame elsewhere; off ones stop. */
  private syncFeeds() {
    for (const [id, { feed, room }] of this.feeds) {
      const piece = this.pieces.get(id)?.piece;
      const mode = !piece?.screenOn ? undefined : this.liveRoom && room === this.liveRoom ? "live" : "still";
      if (mode === feed.mode) continue;
      feed.set(mode);
      if (!mode) piece?.setPicture?.(null);
    }
    this.animate();
  }

  private animate() {
    const moving = [...this.pieces.values()].some((p) => p.piece.active) || [...this.feeds.values()].some((f) => f.feed.mode === "live");
    if (!moving) {
      cancelAnimationFrame(this.anim);
      this.anim = 0;
      return;
    }
    if (this.anim) return;
    this.clock.getDelta();
    let last = 0;
    const loop = (now: number) => {
      // 30 fps is plenty for spinning fans and flowing power, and halves the work on a wall tablet that's on all day.
      if (now - last < (this.lightQuality ? 66 : 32)) {
        this.anim = requestAnimationFrame(loop);
        return;
      }
      last = now;
      const dt = Math.min(0.08, this.clock.getDelta());
      const t = this.clock.elapsedTime;
      let any = false;
      for (const { piece } of this.pieces.values())
        if (piece.active) {
          piece.tick?.(dt, t);
          any = true;
        }
      for (const { feed } of this.feeds.values())
        if (feed.mode === "live") {
          feed.frame();
          any = true;
        }
      this.draw();
      this.anim = any ? requestAnimationFrame(loop) : 0;
    };
    this.anim = requestAnimationFrame(loop);
  }

  /**
   * Puts the real model in place of a piece's soft procedural shapes once it has loaded. The procedural meshes are
   * hidden, not removed: the piece keeps its id for taps and its reactions keep working on what remains.
   */
  private async swapInModel(group: THREE.Group, type: string, st: number, dp: number, generation: number) {
    const cat = item(type);
    if (!cat) return;
    // Built or fitted at the piece's real size, then undone from the piece's own stretch so nothing is squashed.
    const w = cat.w * st, d = cat.d * dp;
    const hide = () => { for (const child of group.children) if (!(child as THREE.Sprite).isSprite) child.visible = false; };
    const modern = modernPiece(type, w, d);
    if (modern) {
      modern.scale.set(1 / st, 1, 1 / dp);
      hide();
      group.add(modern);
      return;
    }
    // Match the height of the plan's own piece: the plan draws furniture lower than life, to suit its short walls.
    const box = new THREE.Box3();
    group.updateMatrixWorld(true);
    const rot = group.rotation.y, scale = group.scale.clone();
    group.rotation.y = 0; group.scale.set(1, 1, 1); group.updateMatrixWorld(true);
    for (const child of group.children) if (!(child as THREE.Sprite).isSprite) box.expandByObject(child);
    group.rotation.y = rot; group.scale.copy(scale); group.updateMatrixWorld(true);
    const height = box.isEmpty() ? undefined : box.max.y - Math.max(0, box.min.y);
    const model = await modelFor(type, this.shadows && !this.lightQuality, height, w, d);
    if (!model || generation !== this.generation || !this.realistic || !group.parent) return;
    model.scale.set(1 / st, 1, 1 / dp);
    hide();
    group.add(model);
    this.render();
  }

  /**
   * Shows the user's own picture of a piece: a standing cut-out, as wide as the piece, that always turns to face the
   * camera. The drawn piece is hidden but its glow stays, so a linked device still lights up around it.
   */
  private photoPiece(group: THREE.Group, type: string, url: string, sc: number, st: number) {
    const cat = item(type);
    if (!cat) return;
    let tex = photoCache.get(url);
    if (!tex) {
      tex = new THREE.TextureLoader().load(url, () => this.render());
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 4;
      photoCache.set(url, tex);
    }
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, alphaTest: 0.08 }));
    sprite.center.set(0.5, 0);
    sprite.userData.photo = true;
    const fit = () => {
      const img = tex.image as { width?: number; height?: number } | undefined;
      const aspect = img?.width && img.height ? img.height / img.width : 1;
      // As wide as the piece (at least a hand's width), never taller than a metre on the plan's scale.
      let w = Math.max(0.18, cat.w * sc * st), h = w * aspect;
      if (h > 1) (w /= h), (h = 1);
      sprite.scale.set(w / (sc * st), h / sc, 1);
    };
    fit();
    if (!(tex.image as { width?: number } | undefined)?.width) {
      const check = () => {
        if ((tex.image as { width?: number } | undefined)?.width) return fit(), this.render();
        if (sprite.parent) setTimeout(check, 150);
      };
      setTimeout(check, 150);
    }
    for (const child of group.children) if (!(child as THREE.Sprite).isSprite) child.visible = false;
    group.add(sprite);
  }

  /** Outlines a piece's footprint on the floor, for arranging; undefined clears it. */
  select(id?: string) {
    if (this.selection) {
      this.selection.parent?.remove(this.selection);
      this.selection.traverse((o) => { const m = o as THREE.Mesh; m.geometry?.dispose(); (m.material as THREE.Material | undefined)?.dispose(); });
      this.selection = undefined;
    }
    this.selected = id;
    const entry = id ? this.pieces.get(id) : undefined;
    const cat = entry ? item(entry.type) : undefined;
    if (!entry || !cat) return this.render();
    const g = entry.piece.group;
    const pad = 0.05 / Math.max(0.2, g.scale.x);
    const w = cat.w / 2 + pad, d = cat.d / 2 + pad * (g.scale.x / Math.max(0.2, g.scale.z));
    const t = 0.035 / Math.max(0.2, Math.min(g.scale.x, g.scale.z));
    const outer = new THREE.Shape([new THREE.Vector2(-w, -d), new THREE.Vector2(w, -d), new THREE.Vector2(w, d), new THREE.Vector2(-w, d)]);
    outer.holes.push(new THREE.Path([new THREE.Vector2(-w + t, -d + t), new THREE.Vector2(-w + t, d - t), new THREE.Vector2(w - t, d - t), new THREE.Vector2(w - t, -d + t)]));
    const ring = new THREE.Mesh(new THREE.ShapeGeometry(outer).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: "#8fd3b0", transparent: true, opacity: 0.95, depthWrite: false, side: THREE.DoubleSide }));
    const fillMesh = new THREE.Mesh(new THREE.PlaneGeometry(w * 2, d * 2).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: "#8fd3b0", transparent: true, opacity: 0.18, depthWrite: false }));
    const sel = new THREE.Group();
    sel.add(ring, fillMesh);
    // Lie on the floor whatever height the piece hangs at.
    sel.position.y = (0.015 - g.position.y) / Math.max(0.01, g.scale.y);
    sel.renderOrder = ring.renderOrder = fillMesh.renderOrder = 5;
    g.add(sel);
    this.selection = sel;
    this.render();
  }

  /** Moves (and turns) a piece while it's dragged, without rebuilding the plan; the caller saves on release. */
  movePiece(id: string, x: number, y: number, rot?: number) {
    const entry = this.pieces.get(id);
    if (!entry) return;
    entry.x = x;
    entry.y = y;
    entry.piece.group.position.x = x;
    entry.piece.group.position.z = y;
    if (rot !== undefined) entry.piece.group.rotation.y = -THREE.MathUtils.degToRad(rot);
    this.render();
  }

  /** The furniture piece under a pixel, if any. */
  pickFurniture(px: number, py: number): { id: string; entity?: string } | undefined {
    const ndc = new THREE.Vector2((px / this.size.w) * 2 - 1, -(py / this.size.h) * 2 + 1);
    const ray = new THREE.Raycaster();
    ray.setFromCamera(ndc, this.camera);
    const hits: { id: string; sprite: boolean; linked: boolean }[] = [];
    for (const hit of ray.intersectObject(this.furnitureRoot, true)) {
      let o: THREE.Object3D | null = hit.object;
      while (o && !o.userData.furnitureId) o = o.parent;
      if (!o || (o as THREE.Sprite).isSprite === true) continue;
      const id = o.userData.furnitureId as string;
      hits.push({ id, sprite: (hit.object as THREE.Sprite).isSprite === true, linked: !!this.pieces.get(id)?.entity });
    }
    const pick = pickHit(hits);
    return pick && { id: pick.id, entity: this.pieces.get(pick.id)?.entity };
  }

  /** The part of the prepared model under a pixel: its mesh name and where it was hit, in plan metres (z is up). */
  pickBaked(px: number, py: number): { name: string; x: number; y: number; z: number } | undefined {
    if (!this.baked) return undefined;
    const ndc = new THREE.Vector2((px / this.size.w) * 2 - 1, -(py / this.size.h) * 2 + 1);
    const ray = new THREE.Raycaster();
    ray.setFromCamera(ndc, this.camera);
    for (const hit of ray.intersectObject(this.baked.group, true)) {
      const mesh = hit.object as THREE.Mesh;
      // An outer wall that stepped aside is not in the way of what stands behind it.
      const mat = mesh.material as THREE.Material;
      if (!mesh.visible || (mat.transparent && mat.opacity < 0.5)) continue;
      return { name: mesh.name, x: hit.point.x, y: hit.point.z, z: hit.point.y };
    }
    return undefined;
  }

  /** Where a piece stands, in plan metres. */
  piecePos(id: string) {
    const p = this.pieces.get(id);
    return p && { x: p.x, y: p.y };
  }

  /**
   * Glides the camera to frame a room, or back to the whole floor without one. The view eases in and out
   * over ~0.7 s; the HTML icons follow every frame.
   */
  flyTo(room: PlanRoom | undefined, floor: PlanFloor, shiftPx = 0, focus?: { x: number; y: number }) {
    if (this.liveRoom !== room?.id) {
      this.liveRoom = room?.id;
      this.syncFeeds();
    }
    const b = room ? { x: room.x, y: room.y, w: room.w, h: room.h } : bounds(floor);
    const toTarget = focus ? new THREE.Vector3(focus.x, 0, focus.y) : new THREE.Vector3(b.x + b.w / 2, 0, b.y + b.h / 2);
    let toZoom = 1;
    if (room) {
      // How much of the fitted view this room fills, seen from the camera.
      const pts = [
        [b.x, 0, b.y],
        [b.x + b.w, 0, b.y],
        [b.x, 0, b.y + b.h],
        [b.x + b.w, 0, b.y + b.h],
        [b.x, this.wallH, b.y],
      ].map(([x, y, z]) => new THREE.Vector3(x, y, z).applyMatrix4(this.camera.matrixWorldInverse));
      const w = Math.max(...pts.map((v) => v.x)) - Math.min(...pts.map((v) => v.x));
      const h = Math.max(...pts.map((v) => v.y)) - Math.min(...pts.map((v) => v.y));
      const aspect = this.size.w / this.size.h;
      toZoom = THREE.MathUtils.clamp(Math.min(this.span / h, (this.span * aspect) / w) * 0.78 * (focus ? 1.35 : 1), 1, 5);
    }
    if (shiftPx) {
      // Leave room for a side panel: the room centres in what's left of the view.
      const right = new THREE.Vector3().setFromMatrixColumn(this.camera.matrixWorld, 0);
      toTarget.addScaledVector(right, (shiftPx * this.span) / toZoom / this.size.h);
      toTarget.y = 0;
    }
    const fromTarget = this.target.clone();
    const fromZoom = this.camera.zoom;
    const start = performance.now();
    const ms = 700;
    cancelAnimationFrame(this.tween);
    const step = (now: number) => {
      const k = Math.min(1, (now - start) / ms);
      const e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      this.target.lerpVectors(fromTarget, toTarget, e);
      this.camera.zoom = fromZoom + (toZoom - fromZoom) * e;
      this.camera.updateProjectionMatrix();
      this.placeCamera();
      if (!this.photoOnly) this.draw();
      this.onRender?.();
      this.tween = k < 1 ? requestAnimationFrame(step) : 0;
    };
    this.tween = requestAnimationFrame(step);
  }

  /** The prepared model with baked light, when the floor has one: it stands in for everything drawn here. */
  private baked?: BakedHome;
  private bakedKey = "";
  private lastStates?: Record<string, HassEntity>;
  setBaked(model?: PlanModel) {
    const key = model ? `${model.glb}|${model.colour}` : "";
    if (key === this.bakedKey) return;
    this.bakedKey = key;
    this.baked?.dispose();
    this.baked = undefined;
    this.endMotion();
    if (model) {
      this.baked = new BakedHome(model, () => this.render());
      this.scene.add(this.baked.group);
      if (this.lastStates) this.baked.setStates(this.lastStates);
    }
    // The drawn plan stays for taps and for placing labels, but is not shown.
    this.group.visible = !model;
    this.bakedExposure = model?.exposure ?? 0.75;
    this.applyTone();
    this.render();
  }
  private bakedExposure = 0.75;

  /** One frame. The baked model eases its lights, shutters and walls, and asks for another frame while it moves. */
  private draw() {
    const moving = this.baked?.tick(this.camera, this.target) ?? false;
    // How far apart the frames of a movement are: only a screen that falls under about 22 a second is helped by
    // the lighter picture; on a fast one the change of size would itself be a hitch.
    const start = performance.now();
    if (this.movedSinceDraw) {
      const gap = start - this.lastDrawStart;
      this.slowFrames = gap > 45 && gap < 1500 ? this.slowFrames + 1 : 0;
    }
    this.lastDrawStart = start;
    this.renderer.render(this.scene, this.camera);
    this.lastDrawEnd = performance.now();
    // A slow screen needs longer than the wait below for one frame: count the wait from the end of that frame.
    if (this.inMotion && this.movedSinceDraw) this.restSoon();
    this.movedSinceDraw = false;
    if (moving) this.render();
  }

  private lastMove = 0;
  private lastDrawEnd = 0;
  private lastDrawStart = 0;
  private slowFrames = 0;
  private movedSinceDraw = false;
  private sharpen = 0;
  private coarse = false;
  private inMotion = false;

  /** Told when the prepared model starts being moved (drag, pinch, wheel, a turn) and when it has come to rest. */
  onMotion?: (moving: boolean) => void;

  /**
   * Follows a movement of the prepared model: from its second step until 300 ms after its last one. The page hides
   * what it lays over the model meanwhile. The model is heavy per pixel, so a screen that can't keep up at full
   * sharpness draws it at one screen pixel per pixel until it rests.
   */
  private easeWhileMoving() {
    if (!this.baked) return;
    const now = performance.now();
    // On a slow screen the steps of one drag arrive a whole frame apart, so the end of the last frame counts too.
    const again = now - Math.max(this.lastMove, this.movedSinceDraw ? 0 : this.lastDrawEnd) < 300 && this.lastMove > 0;
    const first = now - this.lastMove > 1500;
    this.lastMove = now;
    this.movedSinceDraw = true;
    if (first) this.slowFrames = 0;
    if (!this.inMotion) {
      // One camera change on its own (a saved angle restored, a resize) is no movement.
      if (!again || first) return;
      this.inMotion = true;
      this.onMotion?.(true);
    }
    if (!this.coarse && this.slowFrames >= 2 && Math.min(window.devicePixelRatio, this.lightQuality ? 1 : 2) > 1) {
      this.coarse = true;
      this.renderer.setPixelRatio(1);
    }
    this.restSoon();
  }

  private held = false;
  private onHold = (e: Event) => { this.held = e.type === "pointerdown"; };

  private restSoon() {
    clearTimeout(this.sharpen);
    this.sharpen = window.setTimeout(() => {
      // A finger resting on the model mid-drag: wait until it lets go, a sharp frame there would stall the drag.
      // Only while it still moves now and then: a missed release must not leave the picture soft.
      if (this.held && performance.now() - this.lastMove < 1500) return this.restSoon();
      this.endMotion();
      this.render();
    }, 300);
  }

  private endMotion() {
    clearTimeout(this.sharpen);
    if (this.coarse) {
      this.coarse = false;
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, this.lightQuality ? 1 : 2));
    }
    if (this.inMotion) {
      this.inMotion = false;
      this.onMotion?.(false);
    }
  }

  setPhotoOnly(on: boolean) {
    if (this.photoOnly === on) return;
    this.photoOnly = on;
    this.renderer.domElement.style.opacity = on ? "0" : "1";
    this.renderer.domElement.style.transition = "opacity 0.28s ease";
    if (!on) this.render();
    else this.onRender?.();
  }

  /** Restores the canonical isometric angle (38° azimuth, 52° elevation, non-flat) so photo overlays align cleanly. */
  resetPhotoAngle() {
    cancelAnimationFrame(this.spin);
    cancelAnimationFrame(this.tilt);
    this.flatView = false;
    this.azimuth = THREE.MathUtils.degToRad(DEFAULT_AZIMUTH);
    this.elevation = THREE.MathUtils.degToRad(VIEWS.normal);
    this.placeCamera();
    this.updateFrustum();
    this.render();
  }

  get elevationDeg() {
    return THREE.MathUtils.radToDeg(this.elevation);
  }

  get azimuthDeg() {
    return THREE.MathUtils.radToDeg(this.azimuth);
  }

  /** Glides the camera up or down to a view height (top-down, eye level…). */
  /** Tilts the view by a few degrees, between almost level and straight down. For dragging the lifelike model. */
  tiltBy(deg: number) {
    cancelAnimationFrame(this.tilt);
    this.tilt = 0;
    this.elevation = THREE.MathUtils.clamp(this.elevation + THREE.MathUtils.degToRad(deg), THREE.MathUtils.degToRad(6), THREE.MathUtils.degToRad(89));
    this.placeCamera();
    this.render();
  }

  setElevation(deg: number, animate = true) {
    cancelAnimationFrame(this.tilt);
    const to = THREE.MathUtils.degToRad(deg);
    if (!animate) {
      this.elevation = to;
      this.placeCamera();
      this.render();
      return;
    }
    const from = this.elevation;
    const start = performance.now();
    const step = (now: number) => {
      const k = Math.min(1, (now - start) / 650);
      const e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      this.elevation = from + (to - from) * e;
      this.placeCamera();
      this.draw();
      this.onRender?.();
      this.tilt = k < 1 ? requestAnimationFrame(step) : 0;
    };
    this.tilt = requestAnimationFrame(step);
  }

  /** Sets the view angle straight away (restoring a saved one). */
  setAzimuth(deg: number) {
    this.azimuth = THREE.MathUtils.degToRad(deg);
    this.placeCamera();
    this.render();
  }

  /** Turns the view around the point in the middle of the screen; animated for button presses. */
  rotateBy(deg: number, animate = true) {
    cancelAnimationFrame(this.spin);
    const from = this.azimuth;
    const to = from + THREE.MathUtils.degToRad(deg);
    if (!animate) {
      this.azimuth = to;
      this.placeCamera();
      this.render();
      return;
    }
    const start = performance.now();
    const ms = 550;
    const step = (now: number) => {
      const k = Math.min(1, (now - start) / ms);
      const e = 1 - Math.pow(1 - k, 3);
      this.azimuth = from + (to - from) * e;
      this.placeCamera();
      this.draw();
      this.onRender?.();
      this.spin = k < 1 ? requestAnimationFrame(step) : 0;
    };
    this.spin = requestAnimationFrame(step);
  }

  /** Moves the view by a screen-pixel drag. */
  pan(dx: number, dy: number) {
    const perPx = this.span / this.camera.zoom / this.size.h;
    const right = new THREE.Vector3().setFromMatrixColumn(this.camera.matrixWorld, 0);
    const up = new THREE.Vector3().setFromMatrixColumn(this.camera.matrixWorld, 1);
    this.target.addScaledVector(right, -dx * perPx).addScaledVector(up, dy * perPx);
    this.target.y = 0;
    this.placeCamera();
    this.render();
  }

  zoomBy(f: number) {
    this.camera.zoom = THREE.MathUtils.clamp(this.camera.zoom * f, 0.6, 5);
    this.camera.updateProjectionMatrix();
    this.render();
  }

  get zoom() {
    return this.camera.zoom;
  }

  /** Back to the fitted view. */
  reset(floor: PlanFloor) {
    const b = bounds(floor);
    this.target.set(b.x + b.w / 2, 0, b.y + b.h / 2);
    this.camera.zoom = 1;
    this.camera.updateProjectionMatrix();
    this.placeCamera();
    this.render();
  }

  /** Plan coordinates (metres, at a height) to pixels in the canvas. */
  project(x: number, y: number, height = 0): { left: number; top: number } {
    const v = new THREE.Vector3(x, height, y).project(this.camera);
    return { left: ((v.x + 1) / 2) * this.size.w, top: ((1 - v.y) / 2) * this.size.h };
  }

  /** A pixel in the canvas to plan coordinates on the floor. */
  unproject(px: number, py: number): { x: number; y: number } {
    const ndc = new THREE.Vector2((px / this.size.w) * 2 - 1, -(py / this.size.h) * 2 + 1);
    const ray = new THREE.Raycaster();
    ray.setFromCamera(ndc, this.camera);
    const hit = new THREE.Vector3();
    ray.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), hit);
    return { x: hit.x, y: hit.z };
  }

  /** Where the visible area sits on the plan, for the minimap's frame. */
  viewRect() {
    const a = this.unproject(0, 0);
    const b = this.unproject(this.size.w, this.size.h);
    const c = this.unproject(this.size.w, 0);
    const d = this.unproject(0, this.size.h);
    const xs = [a.x, b.x, c.x, d.x];
    const ys = [a.y, b.y, c.y, d.y];
    return { x: Math.min(...xs), y: Math.min(...ys), w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys) };
  }

  render() {
    if (this.frame) return;
    this.frame = requestAnimationFrame(() => {
      this.frame = 0;
      if (!this.photoOnly) this.draw();
      this.onRender?.();
    });
  }

  dispose() {
    this.baked?.dispose();
    clearTimeout(this.sharpen);
    for (const type of ["pointerdown", "pointerup", "pointercancel", "blur"] as const) window.removeEventListener(type, this.onHold, true);
    cancelAnimationFrame(this.frame);
    cancelAnimationFrame(this.anim);
    cancelAnimationFrame(this.tween);
    cancelAnimationFrame(this.spin);
    cancelAnimationFrame(this.tilt);
    this.build({ id: "", name: "", rooms: [], doors: [] });
    this.glow.dispose();
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }
}
