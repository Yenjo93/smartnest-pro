// A gaming room at its real sizes: a 77" TV with light behind it, light panels, a wall of controllers on slatted
// wood, shelves of figures, an L-shaped desk, a sliding glass entrance. Drawn in centimetres with the wall along
// -z and the front facing +z. Heights are real too and follow the floor's wall height, so a piece always reaches
// the same place on the wall.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { isOn } from "../ha";
import type { HassEntity } from "../types";
import { lightColor, still, type Mats, type Piece } from "./furniture";

/** The ceiling these pieces were measured under, in cm. */
const CEILING = 232;

// ---------- building blocks ----------

const std = (color: string, roughness = 0.6, extra: THREE.MeshStandardMaterialParameters = {}) => new THREE.MeshStandardMaterial({ color, roughness, ...extra });

/** A box by its low corner, with rounded edges when `r` is given. */
function box(w: number, h: number, d: number, mat: THREE.Material, x: number, y: number, z: number, r = 0) {
  const m = new THREE.Mesh(r ? new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.01, h / 2.01, d / 2.01)) : new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x + w / 2, y + h / 2, z + d / 2);
  m.castShadow = m.receiveShadow = true;
  return m;
}

const textures = new Map<string, THREE.CanvasTexture>();
function canvas(key: string, w: number, h: number, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void) {
  let t = textures.get(key);
  if (!t) {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    draw(c.getContext("2d")!, w, h);
    t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    textures.set(key, t);
  }
  return t;
}

const oakGrain = (upright = false) => {
  const t = canvas(upright ? "oak-up" : "oak", 1024, 256, (g, w, h) => {
    const rnd = random(11);
    g.fillStyle = "#b48a5c";
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 260; i++) {
      const y = rnd() * h;
      const a = rnd() * 0.1 + 0.03;
      g.strokeStyle = rnd() < 0.5 ? `rgba(90,58,30,${a})` : `rgba(235,200,150,${a})`;
      g.lineWidth = rnd() * 2.2 + 0.4;
      g.beginPath();
      g.moveTo(0, y);
      for (let x = 0; x <= w; x += 32) g.lineTo(x, y + Math.sin(x / 90 + i) * 3);
      g.stroke();
    }
  });
  if (upright) {
    t.center.set(0.5, 0.5);
    t.rotation = Math.PI / 2;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(1, 0.1);
  }
  return t;
};

/** The same "random" numbers every time, so a shelf's figures don't change places on every rebuild. */
function random(seed: number) {
  return () => (seed = (seed * 16807) % 2147483647) / 2147483647;
}

// ---------- light ----------

interface Part {
  mat: THREE.MeshStandardMaterial | THREE.MeshBasicMaterial;
  mesh?: THREE.Mesh;
  /** Where on the colour wave this part sits, 0..1. Panels of one light differ a little, like the real ones. */
  at?: number;
  /** Light thrown on a wall or the floor: its strongest opacity. */
  wash?: number;
}

/**
 * Parts that take the colour and brightness of one light. A coloured light runs through neighbouring colours along
 * the piece (`spread`, in turns of the colour wheel); a white one stays white. While the light plays an effect the
 * colours travel.
 */
function lit(group: THREE.Group, parts: Part[], spread = 0): Piece {
  const base = new THREE.Color();
  const c = new THREE.Color();
  const hsl = { h: 0, s: 0, l: 0 };
  let level = 0;
  const paint = (phase: number) => {
    for (const p of parts) {
      c.copy(base);
      if (spread && hsl.s > 0.2) c.setHSL((hsl.h + spread * (Math.abs((((p.at ?? 0.5) + phase) % 1) * 2 - 1) - 0.5) + 1) % 1, hsl.s, hsl.l);
      if (p.mat instanceof THREE.MeshBasicMaterial) {
        p.mat.color.copy(c);
        p.mat.opacity = (p.wash ?? 1) * level;
        if (p.mesh) p.mesh.visible = level > 0;
      } else {
        p.mat.emissive.copy(c);
        p.mat.emissiveIntensity = 1.15 * level;
      }
    }
  };
  const piece: Piece = {
    group,
    active: false,
    update(s?: HassEntity) {
      const on = !!s && isOn(s);
      const b = s?.attributes.brightness;
      level = on ? (typeof b === "number" ? 0.4 + 0.6 * (b / 255) : 1) : 0;
      base.copy(lightColor(s, "#fff0d8"));
      base.getHSL(hsl);
      const effect = s?.attributes.effect;
      piece.active = on && spread > 0 && typeof effect === "string" && !["", "solid", "none", "off"].includes(effect.toLowerCase());
      paint(0);
    },
    tick(_dt, t) {
      paint(t * 0.12);
    },
  };
  paint(0);
  return piece;
}

/** A cap that lights from inside: pale plastic while off. */
const cap = () => std("#cfcac2", 0.55, { emissive: "#000000" });

/** Light falling on a wall: strongest at one long edge, gone at the other, soft at both ends. */
const fadeTexture = () =>
  canvas("fade", 256, 128, (g, w, h) => {
    const v = g.createLinearGradient(0, 0, 0, h);
    v.addColorStop(0, "#ffffff");
    v.addColorStop(0.3, "rgba(255,255,255,.55)");
    v.addColorStop(0.65, "rgba(255,255,255,.16)");
    v.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = v;
    g.fillRect(0, 0, w, h);
    g.globalCompositeOperation = "destination-in";
    const e = g.createLinearGradient(0, 0, w, 0);
    e.addColorStop(0, "rgba(0,0,0,0)");
    e.addColorStop(0.1, "#000");
    e.addColorStop(0.9, "#000");
    e.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = e;
    g.fillRect(0, 0, w, h);
  });
const haloTexture = () =>
  canvas("halo", 128, 128, (g, w, h) => {
    const r = g.createRadialGradient(64, 64, 6, 64, 64, 64);
    r.addColorStop(0, "rgba(255,255,255,.9)");
    r.addColorStop(0.5, "rgba(255,255,255,.3)");
    r.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = r;
    g.fillRect(0, 0, w, h);
  });

function wash(w: number, h: number, strength: number, map: THREE.Texture, at?: number): Part & { mesh: THREE.Mesh } {
  const mat = new THREE.MeshBasicMaterial({ map, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
  mesh.renderOrder = 2;
  mesh.visible = false;
  // Light isn't something to tap: let the piece behind it be picked.
  mesh.raycast = () => {};
  return { mat, mesh, at, wash: strength };
}

// ---------- figures ----------

type Placed = [parent: THREE.Matrix4, position: number[], rotation: number[], scale: number[], color?: string];

/** One shape drawn many times in one go. */
function many(geo: THREE.BufferGeometry, mat: THREE.Material, list: Placed[]) {
  const mesh = new THREE.InstancedMesh(geo, mat, list.length);
  const o = new THREE.Object3D();
  const tint = new THREE.Color();
  list.forEach(([parent, p, r, s, color], i) => {
    o.position.set(p[0], p[1], p[2]);
    o.rotation.set(r[0], r[1], r[2]);
    o.scale.set(s[0], s[1], s[2]);
    o.updateMatrix();
    mesh.setMatrixAt(i, o.matrix.premultiply(parent));
    if (color) mesh.setColorAt(i, tint.set(color));
  });
  mesh.castShadow = mesh.receiveShadow = true;
  return mesh;
}

const COATS = ["#d8433b", "#2f6fdb", "#f2b632", "#2fa36b", "#8a4bd0", "#e7e3da", "#e8702a", "#3b3f52"];
const HAIR = ["#2a1d18", "#f3d25b", "#e45a8d", "#5ac8e8", "#e8e8ee", "#b5452c", "#3a3f8f"];
const LEGS = ["#2b2f3d", "#54422f", "#e1ded6", "#1c1d24"];

/** Collectible figures: [x, y, z, height, turn]. `k` undoes the flattening of heights, so nobody looks squashed. */
function figures(list: number[][], k: number, seed: number) {
  const rnd = random(seed);
  const L: Record<string, Placed[]> = { base: [], leg: [], body: [], arm: [], head: [], hair: [], spike: [], blade: [] };
  const o = [0, 0, 0];
  const u = [1, 1, 1];
  for (const [x, y, z, h, turn = 0] of list) {
    const n = Math.floor(rnd() * 1000);
    const pick = (a: string[], d: number) => a[Math.floor(n / d) % a.length];
    const coat = pick(COATS, 1);
    const hair = pick(HAIR, 7);
    const B = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, turn + (rnd() - 0.5) * 0.5, 0)), new THREE.Vector3(h, (h * 0.5 * (1 + 1 / k)), h));
    L.base.push([B, [0, 0.025, 0], o, u]);
    for (const s of [-1, 1]) {
      L.leg.push([B, [s * 0.07, 0.23, 0], [0, 0, s * 0.08], u, pick(LEGS, 3)]);
      L.arm.push([B, [s * 0.2, 0.55, 0.03], [-0.35, 0, s * (0.3 + (n % 5) * 0.1)], u, coat]);
    }
    L.body.push([B, [0, 0.56, 0], o, [1, 1, 0.72], coat]);
    L.head.push([B, [0, 0.81, 0], o, u]);
    L.hair.push([B, [0, 0.845, -0.03], o, u, hair]);
    if (n % 2) L.spike.push([B, [0, 0.96, -0.03], [-0.25, 0, 0], u, hair]);
    if (n % 3 === 0) L.blade.push([B, [0.27, 0.5, 0.08], [0.2, 0, -0.5], u]);
  }
  const paint = std("#ffffff", 0.55);
  const shapes: Record<string, [THREE.BufferGeometry, THREE.Material]> = {
    base: [new THREE.CylinderGeometry(0.22, 0.24, 0.05, 14), std("#17181d", 0.4)],
    leg: [new THREE.CapsuleGeometry(0.055, 0.26, 2, 6), paint],
    body: [new THREE.CylinderGeometry(0.15, 0.1, 0.3, 10), paint],
    arm: [new THREE.CapsuleGeometry(0.04, 0.22, 2, 6), paint],
    head: [new THREE.SphereGeometry(0.12, 12, 9), std("#eec39f", 0.7)],
    hair: [new THREE.SphereGeometry(0.135, 12, 8), paint],
    spike: [new THREE.ConeGeometry(0.11, 0.2, 6), paint],
    blade: [new THREE.BoxGeometry(0.035, 0.78, 0.05), std("#cfd6e0", 0.3, { metalness: 0.6 })],
  };
  const g = new THREE.Group();
  for (const [name, items] of Object.entries(L)) if (items.length) g.add(many(shapes[name][0], shapes[name][1], items));
  return g;
}

const spread = (n: number, from: number, to: number) => Array.from({ length: n }, (_, i) => from + ((to - from) * i) / (n - 1));

// ---------- the TV wall ----------

const TV = { w: 172, h: 98, y: 112 };

const sunset = () =>
  canvas("sunset", 1024, 576, (g, w, h) => {
    const sky = g.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, "#1b2a6b");
    sky.addColorStop(0.45, "#c2447c");
    sky.addColorStop(0.7, "#ff9d4d");
    g.fillStyle = sky;
    g.fillRect(0, 0, w, h);
    g.fillStyle = "#ffe2a6";
    g.beginPath();
    g.arc(690, 330, 58, 0, 7);
    g.fill();
    for (const [color, b, a] of [["#7a2f63", 360, 70], ["#472455", 420, 55], ["#1d1636", 490, 34]] as [string, number, number][]) {
      g.fillStyle = color;
      g.beginPath();
      g.moveTo(0, h);
      for (let x = 0; x <= w; x += 8) g.lineTo(x, b - Math.abs(Math.sin(x / 97 + b)) * a - Math.abs(Math.sin(x / 41 + b)) * a * 0.35);
      g.lineTo(w, h);
      g.fill();
    }
  });

function bigTv(g: THREE.Group): Piece {
  g.add(box(TV.w, TV.h, 4, std("#0c0d11", 0.35), -TV.w / 2, TV.y - TV.h / 2, 4, 0.8));
  const screen = std("#06070a", 0.18, { emissive: "#000000" });
  const face = new THREE.Mesh(new THREE.PlaneGeometry(TV.w - 2, TV.h - 2), screen);
  face.position.set(0, TV.y, 8.2);
  g.add(face);
  const light = wash(TV.w * 1.25, 130, 0.22, fadeTexture());
  light.mesh.rotation.x = -Math.PI / 2;
  light.mesh.position.set(0, 2, 95);
  g.add(light.mesh);
  let picture: THREE.Texture | null = null;
  const piece: Piece = {
    group: g,
    active: false,
    screenOn: false,
    update(s) {
      piece.screenOn = !!s && !["off", "standby", "unavailable", "unknown"].includes(s.state);
      const map = piece.screenOn ? (picture ?? sunset()) : null;
      if (screen.emissiveMap !== map) {
        screen.emissiveMap = map;
        screen.needsUpdate = true;
      }
      screen.emissive.set(map ? "#ffffff" : "#000000");
      light.mesh.visible = !!map;
      (light.mat as THREE.MeshBasicMaterial).color.set("#c65a86");
      light.mat.opacity = map ? 0.22 : 0;
    },
    setPicture(tex) {
      picture = tex;
      screen.emissiveMap = piece.screenOn ? (picture ?? sunset()) : null;
      screen.needsUpdate = true;
    },
  };
  return piece;
}

/** The strip stuck behind the TV: the light comes out all around it. */
function tvGlow(g: THREE.Group): Piece {
  const ring = (at: number, x: number, y: number, w: number, h: number) => {
    const p = wash(w, h, 0.5, haloTexture(), at);
    p.mesh.position.set(x, y, 0.6 + at * 0.1);
    g.add(p.mesh);
    return p;
  };
  const parts: Part[] = [];
  const W = TV.w / 2;
  const H = TV.h / 2;
  spread(5, -W, W).forEach((x, i) => parts.push(ring(i / 8, x, TV.y + H, 96, 78), ring(0.5 + i / 8, -x, TV.y - H, 96, 70)));
  spread(3, -H * 0.6, H * 0.6).forEach((y, i) => parts.push(ring(0.9 + i * 0.04, -W, TV.y + y, 84, 80), ring(0.4 + i * 0.04, W, TV.y + y, 84, 80)));
  // The strip shows as a thin line around the TV, so it can be seen and tapped.
  const strip = cap();
  for (const [x, y, w, h] of [[-W - 2, TV.y + H - 1, TV.w + 4, 3], [-W - 2, TV.y - H - 2, TV.w + 4, 3], [-W - 2, TV.y - H - 2, 3, TV.h + 4], [W - 1, TV.y - H - 2, 3, TV.h + 4]]) g.add(box(w, h, 2, strip, x, y, 1));
  return lit(g, [...parts, { mat: strip }], 0.16);
}

function tvBench(g: THREE.Group): Piece {
  const w = 170;
  g.add(box(w, 26, 38, std("#a9794c", 0.55, { map: oakGrain() }), -w / 2, 14, 0, 0.8));
  for (const x of spread(3, -w / 2 + 1.75, w / 2 - 56)) g.add(box(54.5, 23, 1.4, std("#e9e6e0", 0.45), x, 15.5, 37.6, 0.5));
  for (const x of [-w / 2 + 12, w / 2 - 16]) g.add(box(4, 14, 26, std("#1a1b20", 0.4), x, 0, 6));
  return still(g);
}

// ---------- light panels ----------

/** Seven printed panels, each of three interlocking Vs, one point up and one point down. */
function trianglePanels(g: THREE.Group, k: number): Piece {
  const n = 7;
  const u = 5.1;
  const h3 = Math.sqrt(3) / 2;
  const corners = [[-2, 0], [-0.5, 3 * h3], [1, 0], [0, 0], [-0.5, h3], [-1, 0]].map(([x, y]) => [x * u, y * u]);
  /** The V's outline drawn inwards by r: every side moves in and the neighbours meet again. */
  const inset = (r: number) => {
    const side = (i: number) => {
      const a = corners[i];
      const b = corners[(i + 1) % 6];
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
      const d = [(b[0] - a[0]) / l, (b[1] - a[1]) / l];
      return { p: [a[0] + d[1] * r, a[1] - d[0] * r], d };
    };
    return corners.map((_, i) => {
      const a = side((i + 5) % 6);
      const b = side(i);
      const t = ((b.p[0] - a.p[0]) * b.d[1] - (b.p[1] - a.p[1]) * b.d[0]) / (a.d[0] * b.d[1] - a.d[1] * b.d[0]);
      return new THREE.Vector2(a.p[0] + a.d[0] * t, a.p[1] + a.d[1] * t);
    });
  };
  const frame = std("#8a6747", 0.7);
  const base = new THREE.ExtrudeGeometry(new THREE.Shape(inset(0)), { depth: 1.8, bevelEnabled: false });
  const face = new THREE.ExtrudeGeometry(new THREE.Shape(inset(0.45)), { depth: 2.6, bevelEnabled: false });
  const row = new THREE.Group();
  const parts: Part[] = [];
  for (let i = 0; i < n; i++) {
    const down = i % 2 === 1;
    const p = new THREE.Group();
    p.position.set(((i - (n - 1) / 2) * 3 - 0.25) * u, (down ? 3 : 5) * h3 * u, 0);
    if (down) p.rotation.z = Math.PI;
    for (let a = 0; a < 3; a++) {
      const mat = cap();
      const b = new THREE.Mesh(base, frame);
      const f = new THREE.Mesh(face, mat);
      b.rotation.z = f.rotation.z = (a * 2 * Math.PI) / 3;
      f.position.z = 0.3;
      p.add(b, f);
      parts.push({ mat, at: (i + a / 3) / n });
    }
    const glow = wash(80, 74, 0.42, haloTexture(), i / n);
    glow.mesh.position.set(p.position.x, 18, 0.4);
    parts.push(glow);
    row.add(p, glow.mesh);
  }
  // The row keeps its true shape; only its place on the wall follows the wall height.
  row.position.y = TV.y + TV.h / 2 + 13;
  row.scale.y = Math.min(1.12, 1 / k);
  g.add(row);
  return lit(g, parts, 0.34);
}

/** Eight printed hexagons with a black rim. */
function hexagonPanels(g: THREE.Group, k: number): Piece {
  const w = 19;
  const R = w / Math.sqrt(3);
  const cells = [[0, 0], [1, 0], [2, 0], [4, 0], [0, 1], [2, 1], [3, 1], [4, 1]];
  const hexagon = (r: number, depth: number) => new THREE.CylinderGeometry(r, r, depth, 6).rotateX(Math.PI / 2);
  const rim = std("#101116", 0.4);
  const body = hexagon(R - 0.1, 2.2);
  const face = hexagon(R - 0.9, 1.4);
  const row = new THREE.Group();
  const parts: Part[] = cells.flatMap(([i, r], n) => {
    const x = (i - 2 + (r % 2) / 2) * w - w / 4;
    const y = r * 1.5 * R;
    const b = new THREE.Mesh(body, rim);
    b.position.set(x, y, 1.1);
    const mat = cap();
    const f = new THREE.Mesh(face, mat);
    f.position.set(x, y, 2.4);
    const at = ((n * 3) % 8) / 8;
    const glow = wash(58, 58, 0.42, haloTexture(), at);
    glow.mesh.position.set(x, y, 0.4);
    row.add(b, f, glow.mesh);
    return [{ mat, at }, glow];
  });
  row.position.y = 182;
  row.scale.y = Math.min(1.15, 1 / k);
  g.add(row);
  return lit(g, parts, 0.36);
}

// ---------- controllers on slatted wood ----------

const SKINS = ["#f2f2f0", "#1d1f26", "#c32033", "#f2f2f0", "#5fb4e6", "#e46aa8", "#1d1f26", "#7b4fc4", "#f2f2f0", "#9aa0a8", "#d8a83a", "#2a56b8"];

function controllerWall(g: THREE.Group, k: number): Piece {
  const w = 100;
  const pitch = 4;
  const n = 25;
  const I = new THREE.Matrix4();
  const shade = ["#ffffff", "#f1e4d6", "#e4d2bf", "#fff4e6"];
  g.add(box(w, CEILING - 1, 1.4, std("#0e0d0c", 0.6), -w / 2, 0, 0.2));
  g.add(many(new THREE.BoxGeometry(2.7, CEILING - 1.4, 2), std("#ffffff", 0.55, { map: oakGrain(true) }), Array.from({ length: n }, (_, i): Placed => [I, [(i - (n - 1) / 2) * pitch, CEILING / 2, 2.4], [0, 0, 0], [1, 1, 1], shade[(i * 7) % 4]])));

  // A controller's outline, seen from the front.
  const s = new THREE.Shape();
  s.moveTo(-4.4, 4.6);
  s.lineTo(4.4, 4.6);
  s.bezierCurveTo(6.6, 5, 7.6, 4.2, 8, 2.6);
  s.bezierCurveTo(8.5, 0, 8.9, -3.4, 8.6, -5.2);
  s.bezierCurveTo(8.3, -6.5, 6.8, -6.3, 6.2, -5.2);
  s.bezierCurveTo(5.5, -3.8, 5, -2.6, 3.8, -2.4);
  s.lineTo(-3.8, -2.4);
  s.bezierCurveTo(-5, -2.6, -5.5, -3.8, -6.2, -5.2);
  s.bezierCurveTo(-6.8, -6.3, -8.3, -6.5, -8.6, -5.2);
  s.bezierCurveTo(-8.9, -3.4, -8.5, 0, -8, 2.6);
  s.bezierCurveTo(-7.6, 4.2, -6.6, 5, -4.4, 4.6);
  const body: Placed[] = [];
  const pad: Placed[] = [];
  const stick: Placed[] = [];
  const bar: Placed[] = [];
  const o = [0, 0, 0];
  const u = [1, 1, 1];
  for (let r = 0; r < 6; r++)
    for (let c = 0; c < 4; c++) {
      const skin = SKINS[(r * 5 + c * 3) % SKINS.length];
      const B = new THREE.Matrix4().compose(new THREE.Vector3((c - 1.5) * 21, 62 + r * 22, 6), new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.12, 0, 0)), new THREE.Vector3(1, 1, 1));
      body.push([B, o, o, u, skin]);
      pad.push([B, [0, 2.5, 3.1], o, u, skin === "#1d1f26" ? "#3a3d47" : "#ffffff"]);
      for (const x of [-1, 1]) {
        stick.push([B, [x * 2.7, -0.7, 3.6], [Math.PI / 2, 0, 0], u]);
        bar.push([B, [x * 3.2, 2.5, 3.3], o, u]);
      }
    }
  g.add(
    many(new THREE.ExtrudeGeometry(s, { depth: 2.2, bevelSize: 0.5, bevelThickness: 0.9, bevelSegments: 2, curveSegments: 5 }), std("#ffffff", 0.45), body),
    many(new THREE.BoxGeometry(5.6, 2.9, 0.6), std("#ffffff", 0.5), pad),
    many(new THREE.CylinderGeometry(1.15, 0.9, 1.4, 10), std("#14151a", 0.5), stick),
    many(new THREE.BoxGeometry(0.4, 2.7, 0.6), new THREE.MeshBasicMaterial({ color: "#6fb8ff" }), bar),
  );

  // A light channel down each side, washing the wall next to it.
  const strip = cap();
  const parts: Part[] = [{ mat: strip }];
  for (const x of [-1, 1]) {
    g.add(box(2.3, CEILING - 2, 2.6, strip, x * (w / 2 + 1.4) - 1.15, 1, 0.2));
    const p = wash(CEILING * 1.1, 62, 0.75, fadeTexture());
    p.mesh.rotation.z = (x * Math.PI) / 2;
    p.mesh.position.set(x * (w / 2 + 33), CEILING / 2, 0.5);
    g.add(p.mesh);
    const floor = wash(60, 60, 0.35, haloTexture());
    floor.mesh.rotation.x = -Math.PI / 2;
    floor.mesh.position.set(x * (w / 2 + 8), 1.5, 16);
    g.add(floor.mesh);
    parts.push(p, floor);
  }
  return lit(g, parts);
}

// ---------- shelves and the cabinet ----------

const SHELF_Y = 145;

function figureShelf(g: THREE.Group, k: number): Piece {
  const len = 190;
  const strip = cap();
  g.add(box(len, 5, 26, std("#f1efea", 0.45), -len / 2, SHELF_Y, 0, 0.8), box(184, 2, 2.4, strip, -92, SHELF_Y - 2.2, 0.4), box(184, 0.6, 1.2, strip, -92, SHELF_Y + 5, 0.6));
  const down = wash(len + 8, 66, 0.85, fadeTexture());
  down.mesh.position.set(0, SHELF_Y - 35, 0.5);
  const up = wash(len + 8, 52, 0.8, fadeTexture());
  up.mesh.rotation.z = Math.PI;
  up.mesh.position.set(0, SHELF_Y + 31, 0.5);
  g.add(down.mesh, up.mesh, figures(spread(9, -82, 82).map((x, i) => [x, SHELF_Y + 5, 14 + (i % 2 ? 2 : -2), 19 + ((i * 5) % 4)]), k, 31));
  return lit(g, [{ mat: strip }, down, up]);
}

/** Three shelves across a corner: one wall behind (-z), the other on the right (+x). */
function cornerShelves(g: THREE.Group, k: number): Piece {
  const a = 63.4;
  const [tip, side] = [14.5, 35.3];
  const at = (u: number, v: number): [number, number] => [a / 2 - u, v];
  const outline = new THREE.Shape([[tip, 0], [a, 0], [a, side], [side, a], [0, a], [0, tip]].map(([u, v]) => new THREE.Vector2(...at(u, -v))));
  const board = new THREE.ExtrudeGeometry(outline, { depth: 2, bevelEnabled: false }).rotateX(-Math.PI / 2);
  const white = std("#f1efea", 0.45);
  const strip = cap();
  const parts: Part[] = [{ mat: strip }];
  const spots: number[][] = [];
  [100, 135, 170].forEach((y, i) => {
    const b = new THREE.Mesh(board, white);
    b.position.y = y - 2;
    b.castShadow = b.receiveShadow = true;
    g.add(b, box(46, 1.6, 2, strip, a / 2 - 62, y - 3.8, 0.4), box(2, 1.6, 46, strip, a / 2 - 2.4, y - 3.8, 16));
    const back = wash(110, 42, 0.6, fadeTexture());
    back.mesh.position.set(a / 2 - 42, y - 22, 0.5);
    const right = wash(110, 42, 0.6, fadeTexture());
    right.mesh.rotation.y = -Math.PI / 2;
    right.mesh.position.set(a / 2 - 0.5, y - 22, 42);
    g.add(back.mesh, right.mesh);
    parts.push(back, right);
    for (const [u, v, h] of [[24, 24, [27, 24, 25][i]], [44, 15, 17], [15, 44, 18], [40, 38, 14]]) spots.push([a / 2 - u, y, v, h, -Math.PI / 4]);
  });
  g.add(figures(spots, k, 77));
  return lit(g, parts);
}

/** A glass cabinet of figures. Its own light stays on; linked to a light, it follows it. */
function figureCabinet(g: THREE.Group, k: number): Piece {
  const [w, d, h, levels] = [43, 37, 163, 4];
  const black = std("#111217", 0.4);
  g.add(box(w, 9, d, black, -w / 2, 0, 0, 0.6), box(w, 4, d, black, -w / 2, h - 4, 0, 0.6));
  for (const x of [-w / 2, w / 2 - 1.4]) for (const z of [0, d - 1.4]) g.add(box(1.4, h - 12, 1.4, black, x, 8, z));
  const back = std("#2a2346", 0.6, { emissive: "#000000" });
  g.add(box(w - 2, h - 13, 0.6, back, -w / 2 + 1, 9, 0.3));
  const lamp = cap();
  g.add(box(w - 6, 0.8, d - 8, lamp, -w / 2 + 3, h - 5, 4));
  const glass = std("#cfe6f2", 0.1, { transparent: true, opacity: 0.16, depthWrite: false });
  const step = (h - 14) / levels;
  const spots: number[][] = [];
  const parts: Part[] = [{ mat: lamp }];
  for (let i = 0; i < levels; i++) {
    const y = 9 + i * step;
    if (i) g.add(box(w - 2, 0.8, d - 2, std("#bfe3f2", 0.15, { transparent: true, opacity: 0.35, depthWrite: false }), -w / 2 + 1, y, 1));
    const glow = wash(w + 6, step + 12, 0.5, haloTexture(), i / levels);
    glow.mesh.position.set(0, y + step / 2, 1.2);
    g.add(glow.mesh);
    parts.push(glow);
    for (const [z, hh] of [[11, 18], [26, 14]]) for (const x of [-13, 0, 13]) spots.push([x, y + 0.8, z, hh + ((i + x + 13) % 3)]);
  }
  g.add(figures(spots, k, 5), box(w - 2, h - 13, 0.5, glass, -w / 2 + 1, 9, d - 1), box(0.5, h - 13, d - 2, glass, -w / 2 + 0.2, 9, 1), box(0.5, h - 13, d - 2, glass, w / 2 - 0.7, 9, 1));
  const piece = lit(g, parts, 0.3);
  const follow = piece.update;
  piece.update = (s) => follow(s ?? ({ entity_id: "light.cabinet", state: "on", attributes: { brightness: 130, rgb_color: [150, 110, 255] } } as unknown as HassEntity));
  piece.update(undefined);
  return piece;
}

// ---------- the desk ----------

const DESK = { w: 246, d: 309.5, depth: 63.5, top: 73.8 };

/** One arm of the desk along a wall: x runs to the corner at x = len, z comes out of the wall. */
function deskArm(len: number, towerAt: number, screensAt: number, mats: Record<string, THREE.Material>) {
  const g = new THREE.Group();
  const { white, oak, black, steel } = mats;
  g.add(box(len, 3.8, DESK.depth, oak, 0, 70, 0, 0.5));
  // Drawers at the free end
  g.add(box(36, 70, 56, white, 2, 0, 2, 0.5));
  let y = 2;
  for (const h of [15.4, 15.4, 11.4, 11.4, 11.4]) {
    g.add(box(34.6, h - 0.7, 1.4, white, 2.7, y, 57.6, 0.5), box(10, 0.6, 1, steel, 15, y + h - 3, 58.8));
    y += h;
  }
  // The computer, with three lit fans
  g.add(box(21, 45, 44, black, towerAt, 1, 8, 1));
  [["#e0409f", 9], ["#7a3cff", 23], ["#33d6f2", 37]].forEach(([c, fy]) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(5.2, 0.8, 8, 24), new THREE.MeshBasicMaterial({ color: c as string }));
    ring.position.set(towerAt + 10.5, (fy as number) + 0.5, 52.4);
    g.add(ring);
  });
  // Two 27" monitors on the wall, keyboard and mouse
  for (const s of [-1, 1]) {
    const x = screensAt + s * 31.25;
    g.add(box(61.5, 36.5, 2.6, black, x - 30.75, 90, 5, 0.6));
    const p = new THREE.Mesh(new THREE.PlaneGeometry(59.5, 34.5), s < 0 ? mats.screenA : mats.screenB);
    p.position.set(x, 108.2, 7.8);
    g.add(p);
  }
  g.add(box(44, 2.4, 14, black, screensAt - 24, DESK.top, 38, 0.5), box(7, 2.6, 11, black, screensAt + 26, DESK.top, 40, 1.2), box(90, 0.5, 34, mats.mat, screensAt - 45, DESK.top, 28));
  return g;
}

const wallpaper = (a: string, b: string) =>
  canvas(`screen-${a}`, 256, 144, (g, w, h) => {
    const s = g.createLinearGradient(0, 0, w, h);
    s.addColorStop(0, a);
    s.addColorStop(1, b);
    g.fillStyle = s;
    g.fillRect(0, 0, w, h);
    g.fillStyle = "rgba(255,255,255,.22)";
    g.beginPath();
    g.moveTo(0, h);
    for (const [x, y] of [[0, 110], [60, 70], [110, 105], [170, 60], [256, 100], [256, 144]]) g.lineTo(x, y);
    g.fill();
  });

/** An L-shaped desk for two in a corner: one wall behind (-z), the other on the right (+x). */
function gamingDesk(g: THREE.Group): Piece {
  const screen = (a: string, b: string) => std("#08090c", 0.25, { emissive: "#ffffff", emissiveMap: wallpaper(a, b), emissiveIntensity: 0.75 });
  const mats = {
    white: std("#ece9e3", 0.5),
    oak: std("#b98a58", 0.5, { map: oakGrain() }),
    black: std("#111217", 0.4),
    steel: std("#b9bcc2", 0.35, { metalness: 0.5 }),
    mat: std("#1a1b22", 0.9),
    screenA: screen("#7a3cff", "#33d6f2"),
    screenB: screen("#e0409f", "#ffb547"),
  };
  const back = deskArm(DESK.w, 41, 102, mats);
  back.position.x = -DESK.w / 2;
  // The arm on the right wall: its free end points to the room, its other end runs into the first arm.
  const right = deskArm(DESK.d - DESK.depth, 41, 126, mats);
  right.rotation.y = -Math.PI / 2;
  // Seen from its own front the corner is on the left, so the arm is mirrored by walking it from the far end.
  const holder = new THREE.Group();
  holder.add(right);
  holder.position.set(DESK.w / 2, 0, DESK.d);
  right.rotation.y = 0;
  right.scale.x = -1;
  holder.rotation.y = -Math.PI / 2;
  right.position.x = 0;
  g.add(back, holder);
  for (const [x, z] of [[DESK.w / 2 - 6, 6], [DESK.w / 2 - 57, 57], [0, 6], [DESK.w / 2 - 6, 170], [DESK.w / 2 - 57, 170]]) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.4, 70, 14), mats.steel);
    leg.position.set(x, 35, z);
    leg.castShadow = true;
    g.add(leg);
  }

  // Light under the back edges: down both walls, over the floor, and a line you can see.
  const strip = cap();
  const parts: Part[] = [{ mat: strip }];
  g.add(box(DESK.w - 4, 1, 1.4, strip, -DESK.w / 2 + 2, 68.6, 0.4), box(1.4, 1, DESK.d - 4, strip, DESK.w / 2 - 1.8, 68.6, 2));
  const along = (len: number, right: boolean) => {
    const pieces = 4;
    for (let i = 0; i < pieces; i++) {
      const at = i / pieces;
      const s = (len / pieces) * (i + 0.5);
      const w = wash((len / pieces) * 1.5, 72, 0.7, fadeTexture(), at);
      const f = wash((len / pieces) * 1.7, 120, 0.6, haloTexture(), at);
      f.mesh.rotation.x = -Math.PI / 2;
      if (right) {
        w.mesh.rotation.y = -Math.PI / 2;
        w.mesh.position.set(DESK.w / 2 - 0.5, 33, s);
        f.mesh.rotation.z = Math.PI / 2;
        f.mesh.position.set(DESK.w / 2 - 50, 1.4, s);
      } else {
        w.mesh.position.set(DESK.w / 2 - s, 33, 0.5);
        f.mesh.position.set(DESK.w / 2 - s, 1.4, 50);
      }
      g.add(w.mesh, f.mesh);
      parts.push(w, f);
    }
  };
  along(DESK.w, false);
  along(DESK.d, true);
  return lit(g, parts, 0.3);
}

function gamingChair(g: THREE.Group): Piece {
  const black = std("#17181d", 0.6);
  const red = std("#b3202c", 0.6);
  const steel = std("#3a3c44", 0.4, { metalness: 0.4 });
  for (let i = 0; i < 5; i++) {
    const foot = new THREE.Group();
    foot.rotation.y = (i * 2 * Math.PI) / 5;
    foot.add(box(4, 3, 30, steel, -2, 5, 0, 1), box(4, 6, 6, black, -2, 0, 27, 1.5));
    g.add(foot);
  }
  const post = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.6, 34, 12), steel);
  post.position.y = 24;
  g.add(post);
  g.add(box(52, 10, 52, black, -26, 42, -24, 4), box(9, 12, 50, red, -28, 43, -24, 4), box(9, 12, 50, red, 19, 43, -24, 4));
  const back = new THREE.Group();
  back.position.set(0, 50, -24);
  back.rotation.x = -0.14;
  back.add(box(40, 84, 10, black, -20, 0, -8, 4.5), box(9, 62, 13, red, -27, 8, -7, 4.5), box(9, 62, 13, red, 18, 8, -7, 4.5), box(28, 14, 6, red, -14, 62, 0, 3), box(34, 18, 6, std("#24262d", 0.7), -17, 8, 1, 3));
  g.add(back);
  for (const s of [-1, 1]) g.add(box(8, 4, 28, black, s * 32 - 4, 66, -16, 2), box(4, 22, 6, steel, s * 32 - 2, 46, -6, 1));
  return still(g);
}

// ---------- the sofa ----------

/** A deep L sofa; the long seat is on the right as you sit... seen from the front it is at +x. */
function loungeSofa(g: THREE.Group): Piece {
  const [w, d, chaise, cw] = [230, 90, 160, 95];
  const base = std("#3d414c", 0.95);
  const seat = std("#5a5f6d", 0.95);
  const soft = std("#6b7080", 0.95);
  const z0 = -chaise / 2;
  g.add(box(w, 20, d, base, -w / 2, 9, z0, 4), box(cw, 20, chaise, base, w / 2 - cw, 9, z0, 4), box(w, 52, 20, base, -w / 2, 24, z0, 7), box(16, 40, d, base, -w / 2, 18, z0, 6), box(16, 40, chaise, base, w / 2 - 16, 18, z0, 6));
  const inner = (w - cw - 18) / 2;
  g.add(box(cw - 18, 14, chaise - 22, seat, w / 2 - cw + 1, 29, z0 + 20, 5));
  for (const i of [0, 1]) g.add(box(inner - 1, 14, d - 22, seat, -w / 2 + 17 + i * inner, 29, z0 + 20, 5));
  for (const [x, v] of [[-w / 2 + 18, inner - 3], [-w / 2 + 18 + inner, inner - 3], [w / 2 - cw + 2, cw - 21]]) {
    const c = box(v, 36, 14, soft, x, 41, z0 + 19, 6);
    c.rotation.x = -0.16;
    g.add(c);
  }
  for (const [x, color, turn] of [[-w / 2 + 34, "#7a3cff", 0.3], [w / 2 - 40, "#22a7c9", -0.35]] as [number, string, number][]) {
    const p = box(36, 34, 11, std(color, 0.9), x - 18, 42, z0 + 34, 5);
    p.rotation.set(-0.35, turn, 0.1);
    g.add(p);
  }
  // A throw over the long seat
  g.add(box(cw - 14, 1.6, 46, std("#c9b391", 1), w / 2 - cw - 1, 42.4, z0 + 100, 0.7));
  for (const [x, z] of [[-w / 2 + 8, z0 + 8], [w / 2 - 8, z0 + 8], [-w / 2 + 8, z0 + d - 8], [w / 2 - 8, -z0 - 8], [w / 2 - cw + 8, -z0 - 8]]) g.add(box(4, 9, 4, std("#111217", 0.4), x - 2, 0, z - 2));
  return still(g);
}

// ---------- the entrance ----------

/** Four glass panels in a black frame; the two in the middle slide apart while the sensor says open. */
function slidingGlass(g: THREE.Group): Piece {
  const w = 364;
  const h = 207;
  const p = w / 4;
  const black = std("#0f1014", 0.4);
  const glass = std("#cfe3ee", 0.08, { transparent: true, opacity: 0.14, depthWrite: false });
  const shine = std("#ffffff", 0.2, { transparent: true, opacity: 0.07, depthWrite: false });
  g.add(box(w, 12, 12, black, -w / 2, h - 12, -6, 0.6), box(w, 2, 12, black, -w / 2, 0, -6), box(5, h, 12, black, -w / 2, 0, -6), box(5, h, 12, black, w / 2 - 5, 0, -6));
  const panel = (x: number, z: number, handle: number) => {
    const o = new THREE.Group();
    o.position.set(x, 0, z);
    o.add(box(p, 4, 3, black, -p / 2, 2, -1.5), box(p, 4, 3, black, -p / 2, h - 16, -1.5), box(4, h - 14, 3, black, -p / 2, 2, -1.5), box(4, h - 14, 3, black, p / 2 - 4, 2, -1.5), box(p - 8, h - 22, 0.8, glass, -p / 2 + 4, 6, -0.4));
    const s = box(9, h - 40, 0.4, shine, -14, 15, 0.8);
    s.rotation.z = -0.24;
    s.castShadow = false;
    o.add(s);
    if (handle) o.add(box(2.4, 40, 7, std("#c9ccd2", 0.3, { metalness: 0.6 }), handle * (p / 2 - 9) - 1.2, 82, -3.5, 1));
    g.add(o);
    return o;
  };
  panel(-1.5 * p, -2.5, 0);
  panel(1.5 * p, -2.5, 0);
  const left = panel(-0.5 * p, 2.5, 1);
  const right = panel(0.5 * p, 2.5, -1);
  const led = cap();
  g.add(box(26, 3, 1, led, -13, h - 7.5, 6));
  let shown = 0;
  let target = 0;
  let first = true;
  const pose = () => {
    left.position.x = -0.5 * p - shown * 88;
    right.position.x = 0.5 * p + shown * 88;
  };
  const piece: Piece = {
    group: g,
    active: false,
    update(s) {
      const known = !!s && s.state !== "unavailable" && s.state !== "unknown";
      target = known && (s!.state === "on" || s!.state === "open") ? 1 : 0;
      led.emissive.set(!known ? "#000000" : target ? "#ffb454" : "#5cf08a");
      led.emissiveIntensity = 1.3;
      if (first && known) {
        shown = target;
        first = false;
        pose();
      }
      piece.active = Math.abs(target - shown) > 0.001;
    },
    tick(dt) {
      shown += (target - shown) * Math.min(1, dt * 5);
      if (Math.abs(target - shown) < 0.003) {
        shown = target;
        piece.active = false;
      }
      pose();
    },
  };
  return piece;
}

// ---------- the ceiling and the assistant ----------

/** An L of light hanging at the ceiling: the long leg runs along -z, the short one comes forward at its -x end. */
function ceilingLine(g: THREE.Group): Piece {
  const [long, short] = [400, 200];
  const black = std("#0f1014", 0.4);
  const tube = cap();
  const parts: Part[] = [{ mat: tube }];
  const leg = (w: number, d: number, x: number, z: number) => {
    g.add(box(w, 1.2, d, black, x, -4.6, z), box(w - 0.6, 3.2, d - 0.6, tube, x + 0.3, -3.4, z + 0.3, 1.2));
    const glow = wash(Math.max(w, d) * 1.12, 64, 0.32, haloTexture());
    glow.mesh.rotation.x = -Math.PI / 2;
    if (d > w) glow.mesh.rotation.z = Math.PI / 2;
    glow.mesh.position.set(x + w / 2, 0.4, z + d / 2);
    g.add(glow.mesh);
    parts.push(glow);
  };
  leg(long, 5, -long / 2, -short / 2);
  leg(5, short - 5, -long / 2, -short / 2 + 5);
  g.traverse((o) => (o.castShadow = false));
  return lit(g, parts);
}

/** A voice assistant's small screen on the desk: a heart of light that beats while it talks. */
function assistantScreen(g: THREE.Group): Piece {
  const body = new THREE.Group();
  body.rotation.x = -0.32;
  body.position.y = 1;
  g.add(box(13, 1.6, 9, std("#111217", 0.5), -6.5, 0, -4.5, 0.7), body);
  body.add(box(13, 9.5, 2.2, std("#15161b", 0.45), -6.5, 0, -1, 0.9), box(11.6, 8, 0.3, std("#05060a", 0.15), -5.8, 0.8, 1.2));
  const core = cap();
  const heart = new THREE.Mesh(new THREE.SphereGeometry(2.1, 20, 14), core);
  heart.scale.z = 0.25;
  heart.position.set(0, 4.8, 1.7);
  const ringMat = cap();
  const ring = new THREE.Mesh(new THREE.TorusGeometry(3.1, 0.22, 8, 36), ringMat);
  ring.position.set(0, 4.8, 1.7);
  const halo = wash(26, 26, 0.7, haloTexture());
  halo.mesh.position.set(0, 4.8, 2.2);
  body.add(heart, ring, halo.mesh);
  const piece: Piece = {
    group: g,
    active: false,
    update(s) {
      const awake = !!s && s.state !== "unavailable" && s.state !== "unknown" && s.state !== "off";
      for (const m of [core, ringMat]) {
        m.emissive.set(awake ? "#38c8ff" : "#000000");
        m.emissiveIntensity = 1.3;
      }
      halo.mesh.visible = awake;
      (halo.mat as THREE.MeshBasicMaterial).color.set("#38c8ff");
      halo.mat.opacity = awake ? 0.5 : 0;
      heart.scale.set(1, 1, 0.25);
      piece.active = s?.state === "playing";
    },
    tick(_dt, t) {
      const beat = 1 + 0.16 * Math.max(0, Math.sin(t * 6));
      heart.scale.set(beat, beat, 0.25);
      halo.mat.opacity = 0.35 + 0.35 * Math.max(0, Math.sin(t * 6));
    },
  };
  return piece;
}

/** Builds one of these pieces, or undefined when the type is another file's. */
export function buildGaming(type: string, _m: Mats, wallH: number): Piece | undefined {
  // Centimetres to metres. Heights are drawn at the share of the real ceiling that this floor's walls have.
  const k = THREE.MathUtils.clamp((wallH * 100) / CEILING, 0.4, 1);
  const group = new THREE.Group();
  const g = new THREE.Group();
  g.scale.set(0.01, 0.01 * k, 0.01);
  group.add(g);
  /** Pieces against a wall are drawn from the wall outwards; this centres them on their footprint. */
  const wall = (depth: number) => void (g.position.z = -depth / 200);
  const pick = (): Piece | undefined => {
    switch (type) {
      case "tv_77":
        wall(10);
        return bigTv(g);
      case "tv_backlight":
        wall(4);
        return tvGlow(g);
      case "tv_bench":
        wall(40);
        return tvBench(g);
      case "triangle_panels":
        wall(4);
        return trianglePanels(g, k);
      case "hexagon_panels":
        wall(4);
        return hexagonPanels(g, k);
      case "controller_wall":
        wall(10);
        return controllerWall(g, k);
      case "figure_shelf":
        wall(26);
        return figureShelf(g, k);
      case "figure_corner":
        wall(64);
        return cornerShelves(g, k);
      case "figure_cabinet":
        wall(37);
        return figureCabinet(g, k);
      case "gaming_desk_l":
        wall(DESK.d);
        return gamingDesk(g);
      case "gaming_chair":
        return gamingChair(g);
      case "sofa_lounge":
        return loungeSofa(g);
      case "sliding_glass":
        return slidingGlass(g);
      case "ceiling_line_l":
        return ceilingLine(g);
      case "assistant_screen":
        return assistantScreen(g);
      default:
        return undefined;
    }
  };
  const piece = pick();
  if (!piece) return undefined;
  piece.group = group;
  return piece;
}
