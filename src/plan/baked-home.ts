// A home built and lit ahead of time (in Blender), shown in the plan's own 3D view.
//
// The model carries no lighting of its own. One picture holds every surface's colour; one holds the light that is
// always there (moonlight); and each light of the home has its own picture of the light it throws, four to an
// RGBA image. The shader adds them up: colour x (base + sum of light x brightness x tint). So a lamp can be
// switched, dimmed and coloured live, with the soft shadows and bounced light of a slow render.
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import type { HassEntity, PlanModel } from "../types";

const EASE = 0.12;
/** Below this, a light counts as plain white and takes the channel's own warm or cool tint. */
const COLOURED = 0.14;

interface Shade {
  mesh: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>;
  map: THREE.Texture;
  high: number;
  top: number;
  upper: string;
  entity: string;
  open: number;
  want: number;
}

interface Upper {
  mesh: THREE.Mesh;
  nx: number;
  ny: number;
  alpha: number;
}

/** Light and dark slats, drawn once and repeated down the shutter. */
function slatTexture(): THREE.Texture {
  const data = new Uint8Array(4 * 8 * 4);
  for (let y = 0; y < 8; y++) {
    const v = y < 6 ? [185, 180, 170] : [110, 106, 99];
    for (let x = 0; x < 4; x++) data.set([v[0], v[1], v[2], 255], (y * 4 + x) * 4);
  }
  const t = new THREE.DataTexture(data, 4, 8, THREE.RGBAFormat);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.magFilter = THREE.NearestFilter;
  t.needsUpdate = true;
  return t;
}

export class BakedHome {
  readonly group = new THREE.Group();
  /** Brightness now and wanted, per light channel; and each channel's colour now and wanted. */
  private level: Float32Array;
  private want: Float32Array;
  private tint: THREE.Color[];
  private wantTint: THREE.Color[];
  private mix: THREE.Vector3[];
  private textures: THREE.Texture[] = [];
  private materials: THREE.Material[] = [];
  private shades: Shade[] = [];
  private uppers = new Map<string, Upper>();
  private dir = new THREE.Vector3();
  /** Daylight: how much of it there is now (0 at night, 1 by day), its colour, and each day channel's strength. */
  private dayNow = 0;
  private dayWant = 0;
  private dayTint = new THREE.Color(1, 1, 1);
  private dayMix: number[] = [];
  private night = { value: 1 };
  /** A little even light inside by day, for the daylight that bounces around a real room. */
  private dayFill = { value: 0 };
  private gone = false;
  ready = false;

  constructor(private model: PlanModel, onReady: () => void) {
    const n = model.channels.length;
    this.level = new Float32Array(n);
    this.want = new Float32Array(n);
    this.tint = model.channels.map((c) => new THREE.Color(c.color[0], c.color[1], c.color[2]));
    this.wantTint = this.tint.map((c) => c.clone());
    this.mix = Array.from({ length: n }, () => new THREE.Vector3());

    const tex = (url: string, colour: boolean) => {
      const t = new THREE.TextureLoader().load(url, () => !this.gone && onReady());
      t.colorSpace = colour ? THREE.SRGBColorSpace : THREE.NoColorSpace;
      t.flipY = false;
      t.channel = 1; // the second set of texture coordinates: the baked atlas
      if (colour) t.anisotropy = 8;
      else {
        t.generateMipmaps = false;
        t.minFilter = THREE.LinearFilter;
      }
      this.textures.push(t);
      return t;
    };
    const colour = tex(model.colour, true);
    const dayPacks = model.day?.packs ?? [];
    const dayN = dayPacks.length ? 1 + model.windows.length : 0;
    this.dayMix = new Array(dayN).fill(0);
    const uniforms: Record<string, { value: unknown }> = {
      baseMap: { value: tex(model.base, false) },
      packs: { value: model.packs.map((p) => tex(p, false)) },
      range_: { value: model.range },
      mix_: { value: this.mix },
      night_: this.night,
    };
    if (dayN) {
      uniforms.dayPacks = { value: dayPacks.map((p) => tex(p, false)) };
      uniforms.day_ = { value: this.dayMix };
      uniforms.dayTint = { value: this.dayTint };
      uniforms.dayFill = this.dayFill;
    }
    // Each picture is read once and then split into its four lights: one read per light made dragging stutter.
    let sum = "";
    for (let p = 0; p < model.packs.length; p++) sum += `vec4 pk${p} = texture2D(packs[${p}], vMapUv);\n`;
    for (let p = 0; p < dayPacks.length; p++) sum += `vec4 dk${p} = texture2D(dayPacks[${p}], vMapUv);\n`;
    for (let i = 0; i < n; i++) sum += `{ float v = pk${Math.floor(i / 4)}.${"rgba"[i % 4]}; lit += mix_[${i}] * (v * v * range_); }\n`;
    for (let i = 0; i < dayN; i++) sum += `{ float v = dk${Math.floor(i / 4)}.${"rgba"[i % 4]}; lit += dayTint * (day_[${i}] * v * v * range_); }\n`;
    const dayDecl = dayN ? `uniform sampler2D dayPacks[${dayPacks.length}]; uniform float day_[${dayN}]; uniform vec3 dayTint; uniform float dayFill;` : "";
    if (dayN) sum += "lit += dayTint * dayFill;\n";
    const material = () => {
      const m = new THREE.MeshBasicMaterial({ map: colour });
      m.onBeforeCompile = (sh) => {
        Object.assign(sh.uniforms, uniforms);
        sh.fragmentShader = sh.fragmentShader
          .replace("#include <map_pars_fragment>", `#include <map_pars_fragment>\nuniform sampler2D baseMap; uniform sampler2D packs[${model.packs.length}]; uniform vec3 mix_[${n}]; uniform float range_; uniform float night_; ${dayDecl}`)
          .replace("#include <map_fragment>", `vec4 alb = texture2D(map, vMapUv); vec3 b = texture2D(baseMap, vMapUv).rgb; vec3 lit = b * b * range_ * night_;\n${sum} diffuseColor.rgb *= alb.rgb * lit;`);
      };
      m.customProgramCacheKey = () => `sn-baked2-${n}-${model.packs.length}-${dayN}`;
      this.materials.push(m);
      return m;
    };
    const main = material();

    const slats = slatTexture();
    this.textures.push(slats);
    for (const w of model.windows) {
      const map = slats.clone();
      map.needsUpdate = true;
      this.textures.push(map);
      const mat = new THREE.MeshBasicMaterial({ map, side: THREE.DoubleSide, toneMapped: false });
      this.materials.push(mat);
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w.b - w.a - 0.1, 1), mat);
      const mid = (w.a + w.b) / 2;
      // Plan x is world x and plan y is world z. The shutter hangs just outside the glass.
      if (w.axis === "h") mesh.position.set(mid, 0, w.at + w.ny * 0.03);
      else {
        mesh.position.set(w.at + w.nx * 0.03, 0, mid);
        mesh.rotation.y = Math.PI / 2;
      }
      mesh.visible = false;
      this.group.add(mesh);
      this.shades.push({ mesh, map, high: w.z1 - w.z0 - 0.1, top: w.z1 - 0.05, upper: w.upper, entity: w.entity, open: 1, want: 1 });
    }

    new GLTFLoader().load(model.glb, (g) => {
      if (this.gone) return;
      g.scene.traverse((o) => {
        const mesh = o as THREE.Mesh;
        if (!mesh.isMesh) return;
        const up = model.uppers.find((u) => u.name === mesh.name);
        if (up) {
          // An outer wall's upper part fades on its own, so it gets its own material.
          const m = material();
          m.transparent = true;
          mesh.material = m;
          this.uppers.set(up.name, { mesh, nx: up.nx, ny: up.ny, alpha: 1 });
        } else mesh.material = main;
      });
      this.group.add(g.scene);
      this.ready = true;
      onReady();
    });
  }

  /** Takes each light's brightness and colour, and each shutter's opening, from the home's live states. */
  setStates(states: Record<string, HassEntity>) {
    this.model.channels.forEach((c, i) => {
      const s = states[c.entity];
      const on = s?.state === "on";
      const a = s?.attributes ?? {};
      this.want[i] = on ? (typeof a.brightness === "number" ? Math.max(0.12, a.brightness / 255) : 1) * (c.gain ?? 1) : 0;
      const rgb = a.rgb_color as number[] | undefined;
      const hi = rgb ? Math.max(rgb[0], rgb[1], rgb[2]) : 0;
      if (on && rgb && hi > 0 && (hi - Math.min(rgb[0], rgb[1], rgb[2])) / hi > COLOURED) {
        this.wantTint[i].setRGB(rgb[0] / hi, rgb[1] / hi, rgb[2] / hi, THREE.SRGBColorSpace);
      } else if (on) this.wantTint[i].setRGB(c.color[0], c.color[1], c.color[2]);
    });
    // Daylight follows the sun: none below the horizon, full once it is well up, warm while it is low.
    const sun = states["sun.sun"];
    const el = Number(sun?.attributes.elevation);
    if (Number.isFinite(el)) {
      this.dayWant = THREE.MathUtils.clamp((el + 4) / 14, 0, 1);
      const high = THREE.MathUtils.clamp(el / 16, 0, 1);
      this.dayTint.setRGB(1, 0.62 + 0.35 * high, 0.38 + 0.56 * high);
    } else this.dayWant = sun ? (sun.state === "above_horizon" ? 1 : 0) : 0;
    for (const s of this.shades) {
      const st = states[s.entity];
      const pos = st?.attributes.current_position;
      s.want = typeof pos === "number" ? pos / 100 : st?.state === "closed" ? 0 : 1;
    }
  }

  /**
   * Moves everything a step toward where it should be. True while something is still moving, so the caller keeps
   * drawing. `camera` and `target` say where the eye is: an outer wall standing between the eye and the rooms
   * steps aside, unless the house is looked at from low outside.
   */
  tick(camera: THREE.Camera, target: THREE.Vector3): boolean {
    let moving = false;
    let glow = 0;
    for (let i = 0; i < this.level.length; i++) {
      const d = this.want[i] - this.level[i];
      if (Math.abs(d) > 0.004) {
        this.level[i] += d * EASE;
        moving = true;
      } else this.level[i] = this.want[i];
      const t = this.tint[i], w = this.wantTint[i];
      if (Math.abs(t.r - w.r) + Math.abs(t.g - w.g) + Math.abs(t.b - w.b) > 0.01) {
        t.lerp(w, EASE);
        moving = true;
      } else t.copy(w);
      this.mix[i].set(t.r, t.g, t.b).multiplyScalar(this.level[i]);
      glow += this.level[i];
    }
    if (Math.abs(this.dayWant - this.dayNow) > 0.004) {
      this.dayNow += (this.dayWant - this.dayNow) * EASE;
      moving = true;
    } else this.dayNow = this.dayWant;
    this.night.value = 1 - 0.85 * this.dayNow;
    this.dir.subVectors(camera.position, target);
    const flat = Math.hypot(this.dir.x, this.dir.z) || 1;
    const elevation = Math.atan2(this.dir.y, flat);
    for (const u of this.uppers.values()) {
      const facing = (u.nx * this.dir.x + u.ny * this.dir.z) / flat;
      const goal = elevation > 0.42 && facing > 0.12 ? 0 : 1;
      if (Math.abs(goal - u.alpha) > 0.01) {
        u.alpha += (goal - u.alpha) * EASE;
        moving = true;
      } else u.alpha = goal;
      (u.mesh.material as THREE.Material).opacity = u.alpha;
      u.mesh.visible = u.alpha > 0.02;
    }
    for (const s of this.shades) {
      if (Math.abs(s.want - s.open) > 0.004) {
        s.open += (s.want - s.open) * EASE;
        moving = true;
      } else s.open = s.want;
      const h = s.high * (1 - s.open);
      const up = this.uppers.get(s.upper);
      s.mesh.visible = this.ready && h > 0.01 && (!up || up.alpha > 0.5);
      s.mesh.scale.y = Math.max(0.001, h);
      s.mesh.position.y = s.top - h / 2;
      s.map.repeat.set(1, h / 0.045);
      s.mesh.material.color.setScalar(0.2 + Math.min(0.5, glow * 0.03) + 0.5 * this.dayNow);
    }
    // The sky on the outside, then each window's share of it, less as its shutter comes down.
    if (this.dayMix.length) {
      const gain = (this.model.day?.gain ?? 1) * this.dayNow;
      this.dayMix[0] = gain;
      let open = 0;
      this.shades.forEach((s, i) => {
        this.dayMix[i + 1] = gain * (0.04 + 0.96 * s.open);
        open += s.open;
      });
      this.dayFill.value = 0.16 * this.dayNow * (0.25 + 0.75 * (this.shades.length ? open / this.shades.length : 1));
    }
    return moving;
  }

  dispose() {
    this.gone = true;
    this.group.traverse((o) => (o as THREE.Mesh).geometry?.dispose());
    for (const m of this.materials) m.dispose();
    for (const t of this.textures) t.dispose();
    this.group.removeFromParent();
  }
}
