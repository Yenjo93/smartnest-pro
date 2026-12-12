// Turns a LiDAR room scan into a floor plan. Reads the .glb that Polycam (Space / Room mode) and other Apple
// RoomPlan apps export: named nodes like "Floor_Living_Room", "Wall_3", "Door_0", "Window_2", "sofa_rect_0",
// "storage_cabinet_tall2_1". Rooms come from the floor outlines, doorways and windows from their boxes, and every
// recognised object becomes the nearest catalog piece, sized and turned to match.
// Kept free of three.js and of other modules (types only), so it runs in tests and loads only when used.
import type { PlanDoor, PlanFloor, PlanFurniture, PlanPoint, PlanRoom } from "../types";

type V3 = [number, number, number];
type M4 = number[]; // column-major, like glTF

interface Gltf {
  nodes?: { name?: string; mesh?: number; children?: number[]; matrix?: number[]; translation?: number[]; rotation?: number[]; scale?: number[] }[];
  meshes?: { primitives: { attributes: Record<string, number>; indices?: number; mode?: number }[] }[];
  accessors?: { bufferView?: number; byteOffset?: number; componentType: number; count: number; type: string; min?: number[]; max?: number[] }[];
  bufferViews?: { buffer: number; byteOffset?: number; byteLength: number; byteStride?: number }[];
  scenes?: { nodes: number[] }[];
  scene?: number;
  extensionsRequired?: string[];
}

export interface ScanPart {
  /** The node's name, e.g. "Floor_Kitchen", "Door_1", "bed_0". */
  name: string;
  /** World-space corners of its mesh's box, x/z on the ground, y up. */
  min: V3;
  max: V3;
  /** Floors only: the outline, in order. */
  outline?: [number, number][];
  /** Objects only: the mesh's points, to find which way it faces and how it's turned. */
  points?: V3[];
}

export interface ScanResult {
  floor: PlanFloor;
  /** Room names from the scan, by plan room id, to suggest Home Assistant areas. */
  roomNames: Record<string, string>;
  /** Objects the scan saw but SmartNest has no piece for. */
  skipped: string[];
}

// ---------- reading the .glb ----------

const ident = (): M4 => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];

function mul(a: M4, b: M4): M4 {
  const r = new Array(16).fill(0);
  for (let c = 0; c < 4; c++) for (let row = 0; row < 4; row++) for (let k = 0; k < 4; k++) r[c * 4 + row] += a[k * 4 + row] * b[c * 4 + k];
  return r;
}

function local(n: NonNullable<Gltf["nodes"]>[number]): M4 {
  if (n.matrix?.length === 16) return n.matrix;
  const [tx, ty, tz] = n.translation ?? [0, 0, 0];
  const [x, y, z, w] = n.rotation ?? [0, 0, 0, 1];
  const [sx, sy, sz] = n.scale ?? [1, 1, 1];
  return [
    (1 - 2 * (y * y + z * z)) * sx, 2 * (x * y + z * w) * sx, 2 * (x * z - y * w) * sx, 0,
    2 * (x * y - z * w) * sy, (1 - 2 * (x * x + z * z)) * sy, 2 * (y * z + x * w) * sy, 0,
    2 * (x * z + y * w) * sz, 2 * (y * z - x * w) * sz, (1 - 2 * (x * x + y * y)) * sz, 0,
    tx, ty, tz, 1,
  ];
}

const apply = (m: M4, p: V3): V3 => [
  m[0] * p[0] + m[4] * p[1] + m[8] * p[2] + m[12],
  m[1] * p[0] + m[5] * p[1] + m[9] * p[2] + m[13],
  m[2] * p[0] + m[6] * p[1] + m[10] * p[2] + m[14],
];

const SIZES: Record<number, number> = { 5121: 1, 5123: 2, 5125: 4, 5126: 4 };
const WIDTH: Record<string, number> = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 };

function readAccessor(g: Gltf, bin: DataView | undefined, i: number): number[][] {
  const a = g.accessors![i];
  const view = a.bufferView === undefined ? undefined : g.bufferViews![a.bufferView];
  if (!view || !bin) return [];
  const n = WIDTH[a.type] ?? 1;
  const size = SIZES[a.componentType] ?? 4;
  const stride = view.byteStride || n * size;
  const start = (view.byteOffset ?? 0) + (a.byteOffset ?? 0);
  const out: number[][] = [];
  for (let k = 0; k < a.count; k++) {
    const v: number[] = [];
    for (let c = 0; c < n; c++) {
      const o = start + k * stride + c * size;
      v.push(a.componentType === 5126 ? bin.getFloat32(o, true) : a.componentType === 5125 ? bin.getUint32(o, true) : a.componentType === 5123 ? bin.getUint16(o, true) : bin.getUint8(o));
    }
    out.push(v);
  }
  return out;
}

/** The outer edge of a flat floor mesh: its top-face edges that only one triangle uses, joined into a loop. */
function outlineOf(points: V3[], tris: number[]): [number, number][] | undefined {
  const top = Math.max(...points.map((p) => p[1]));
  const key = (p: V3) => `${Math.round(p[0] * 1000)},${Math.round(p[2] * 1000)}`;
  const at = new Map<string, [number, number]>();
  const count = new Map<string, number>();
  for (let t = 0; t + 2 < tris.length; t += 3) {
    const tri = [points[tris[t]], points[tris[t + 1]], points[tris[t + 2]]];
    if (tri.some((p) => !p || Math.abs(p[1] - top) > 0.01)) continue;
    for (let e = 0; e < 3; e++) {
      const a = key(tri[e]), b = key(tri[(e + 1) % 3]);
      if (a === b) continue;
      at.set(a, [tri[e][0], tri[e][2]]);
      at.set(b, [tri[(e + 1) % 3][0], tri[(e + 1) % 3][2]]);
      const k = a < b ? `${a}|${b}` : `${b}|${a}`;
      count.set(k, (count.get(k) ?? 0) + 1);
    }
  }
  const next = new Map<string, string[]>();
  for (const [k, n] of count) {
    if (n !== 1) continue;
    const [a, b] = k.split("|");
    next.set(a, [...(next.get(a) ?? []), b]);
    next.set(b, [...(next.get(b) ?? []), a]);
  }
  // Walk the longest loop.
  let best: string[] = [];
  const seen = new Set<string>();
  for (const start of next.keys()) {
    if (seen.has(start)) continue;
    const loop = [start];
    seen.add(start);
    let prev = "", cur = start;
    for (;;) {
      const nb = (next.get(cur) ?? []).find((x) => x !== prev && (!seen.has(x) || (x === start && loop.length > 2)));
      if (!nb || nb === start) break;
      loop.push(nb);
      seen.add(nb);
      prev = cur;
      cur = nb;
    }
    if (loop.length > best.length) best = loop;
  }
  if (best.length < 3) return undefined;
  // Drop points in the middle of straight edges.
  const pts = best.map((k) => at.get(k)!);
  return pts.filter((p, i) => {
    const a = pts[(i + pts.length - 1) % pts.length], b = pts[(i + 1) % pts.length];
    return Math.abs((p[0] - a[0]) * (b[1] - a[1]) - (p[1] - a[1]) * (b[0] - a[0])) > 1e-4;
  });
}

/** Every named mesh in the scan, in world space. Throws on files it can't read. */
export function readScan(buffer: ArrayBuffer): ScanPart[] {
  const dv = new DataView(buffer);
  if (buffer.byteLength < 20 || dv.getUint32(0, true) !== 0x46546c67) throw new Error("not a .glb file");
  let json: Gltf | undefined;
  let bin: DataView | undefined;
  for (let o = 12; o + 8 <= buffer.byteLength; ) {
    const len = dv.getUint32(o, true);
    const type = dv.getUint32(o + 4, true);
    if (type === 0x4e4f534a) json = JSON.parse(new TextDecoder().decode(new Uint8Array(buffer, o + 8, len)));
    else if (type === 0x004e4942) bin = new DataView(buffer, o + 8, len);
    o += 8 + len;
  }
  if (!json?.nodes) throw new Error("empty scan");
  if (json.extensionsRequired?.length) throw new Error(`compressed scan (${json.extensionsRequired.join(", ")}): export it again without compression`);
  const parts: ScanPart[] = [];
  const visit = (i: number, parent: M4) => {
    const n = json!.nodes![i];
    const m = mul(parent, local(n));
    if (n.mesh !== undefined && n.name) {
      const pts: V3[] = [];
      const tris: number[] = [];
      for (const prim of json!.meshes![n.mesh].primitives) {
        const base = pts.length;
        const pos = readAccessor(json!, bin, prim.attributes.POSITION);
        for (const p of pos) pts.push(apply(m, p as V3));
        const idx = prim.indices === undefined ? pos.map((_, k) => [k]) : readAccessor(json!, bin, prim.indices);
        if (prim.mode === undefined || prim.mode === 4) for (const [k] of idx) tris.push(base + k);
      }
      if (pts.length) {
        const min: V3 = [Infinity, Infinity, Infinity], max: V3 = [-Infinity, -Infinity, -Infinity];
        for (const p of pts) for (let c = 0; c < 3; c++) { min[c] = Math.min(min[c], p[c]); max[c] = Math.max(max[c], p[c]); }
        const floor = /^Floor_/i.test(n.name);
        const structural = /^(wall|joint|door|window|opening|ceiling)s?(_|$)/i.test(n.name);
        parts.push({ name: n.name, min, max, outline: floor ? outlineOf(pts, tris) : undefined, points: floor || structural ? undefined : pts });
      }
    }
    for (const c of n.children ?? []) visit(c, m);
  };
  const roots = json.scenes?.[json.scene ?? 0]?.nodes ?? json.nodes.map((_, i) => i).filter((i) => !json!.nodes!.some((n) => n.children?.includes(i)));
  for (const r of roots) visit(r, ident());
  return parts;
}

// ---------- scan objects to catalog pieces ----------

/** The object's kind without its number: "storage_cabinet_tall2_3" -> "storage_cabinet_tall2". */
export const kindOf = (name: string) => name.replace(/_\d+$/, "").toLowerCase();

const isBath = (room: string) => /bath|shower|wc|toilet|حمام/i.test(room);
const isKitchen = (room: string) => /kitchen|مطبخ/i.test(room);
const isBed = (room: string) => /bed|نوم/i.test(room);
const isOffice = (room: string) => /office|study|مكتب/i.test(room);

/** Which catalog piece stands in for a scanned object; undefined when there's none. */
export function pieceFor(kind: string, size: { w: number; d: number; h: number; bottom: number }, room = ""): string | undefined {
  const long = Math.max(size.w, size.d);
  if (kind.startsWith("television")) return size.bottom > 0.4 ? "tv_wall" : "tv_unit";
  if (kind.startsWith("washer")) return size.h > 1.4 ? "washer_dryer" : "washer";
  if (kind.startsWith("refrigerator")) return long > 1.1 ? "fridge_double" : "fridge";
  if (kind.startsWith("oven")) return size.bottom > 0.3 ? "oven_tall" : "stove";
  if (kind.startsWith("stove")) return "stove";
  if (kind.startsWith("dishwasher")) return "dishwasher";
  if (kind.startsWith("sink")) return isKitchen(room) ? "counter_sink" : "basin";
  if (kind.startsWith("toilet")) return "toilet";
  if (kind.startsWith("bathtub")) return "bathtub";
  if (kind.startsWith("shower")) return "shower";
  if (kind.startsWith("fireplace")) return "fireplace";
  if (kind.startsWith("stairs")) return "stairs";
  if (kind.startsWith("bed")) return long < 1.5 && Math.min(size.w, size.d) < 1.1 ? "bed_single" : Math.min(size.w, size.d) >= 1.75 ? "bed_king" : "bed_double";
  if (kind.startsWith("sofa")) return /single/.test(kind) || long < 1.2 ? "armchair" : /l_shape|lshape|corner/.test(kind) ? "sofa_l" : long < 1.7 ? "loveseat" : "sofa";
  if (kind.startsWith("chair")) return /swivel|office/.test(kind) ? "office_chair" : /stool|bar/.test(kind) ? "stool" : "chair";
  if (kind.startsWith("table")) {
    if (size.h < 0.6) return isBed(room) ? "nightstand" : long < 0.7 ? "side_table" : "coffee_table";
    if (/dining/.test(kind)) return "dining_table";
    return isOffice(room) || /desk/.test(kind) ? "desk" : "dining_table";
  }
  if (kind.startsWith("storage_shelf") || kind.startsWith("shelf")) return "bookshelf";
  if (kind.startsWith("storage")) {
    if (size.bottom > 1.2) return isKitchen(room) ? "upper_cabinet" : "shelf_wall";
    if (size.h > 1.5) return isKitchen(room) ? "pantry" : isBath(room) ? "bath_cabinet" : long > 1.3 ? "wardrobe_big" : "wardrobe";
    if (isKitchen(room)) return "base_cabinet";
    if (size.h < 0.65) return isBed(room) && long < 0.7 ? "nightstand" : "tv_stand";
    return isBath(room) ? "bath_cabinet" : isBed(room) ? "dresser" : "sideboard";
  }
  return undefined;
}

// ---------- which way an object stands ----------

/** The smallest rectangle around points seen from above: its centre, its axes and its size along each. */
export function footprint(points: V3[]) {
  let best = { area: Infinity, a: 0, cu: 0, cv: 0, eu: 0, ev: 0 };
  for (let deg = 0; deg < 90; deg += 1) {
    const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
    let mu = Infinity, Mu = -Infinity, mv = Infinity, Mv = -Infinity;
    for (const p of points) {
      const u = p[0] * c + p[2] * s, v = -p[0] * s + p[2] * c;
      if (u < mu) mu = u; if (u > Mu) Mu = u; if (v < mv) mv = v; if (v > Mv) Mv = v;
    }
    const area = (Mu - mu) * (Mv - mv);
    if (area < best.area - 1e-6) best = { area, a, cu: (mu + Mu) / 2, cv: (mv + Mv) / 2, eu: Mu - mu, ev: Mv - mv };
  }
  const c = Math.cos(best.a), s = Math.sin(best.a);
  return {
    x: best.cu * c - best.cv * s,
    z: best.cu * s + best.cv * c,
    u: [c, s] as [number, number],
    v: [-s, c] as [number, number],
    eu: best.eu,
    ev: best.ev,
  };
}

/**
 * The way an object's front points (x, z), from its shape: the tall part of a sofa, chair or bed is its back.
 * Undefined when the shape doesn't say (tables, boxes).
 */
export function backOf(points: V3[], f: ReturnType<typeof footprint>): [number, number] | undefined {
  let lo = Infinity, hi = -Infinity;
  for (const p of points) { lo = Math.min(lo, p[1]); hi = Math.max(hi, p[1]); }
  const cut = lo + (hi - lo) * 0.72;
  let n = 0, du = 0, dv = 0;
  for (const p of points) {
    if (p[1] < cut) continue;
    const dx = p[0] - f.x, dz = p[2] - f.z;
    du += dx * f.u[0] + dz * f.u[1];
    dv += dx * f.v[0] + dz * f.v[1];
    n++;
  }
  if (!n) return undefined;
  const ru = du / n / Math.max(0.05, f.eu), rv = dv / n / Math.max(0.05, f.ev);
  if (Math.max(Math.abs(ru), Math.abs(rv)) < 0.12) return undefined;
  return Math.abs(ru) >= Math.abs(rv) ? [f.u[0] * Math.sign(ru), f.u[1] * Math.sign(ru)] : [f.v[0] * Math.sign(rv), f.v[1] * Math.sign(rv)];
}

/** Things whose shape has no back: their long side is their width. */
const WALL_BACK = /^(tv|television|monitor|screen|storage|cabinet|dresser|wardrobe)/;
const NO_BACK = /^(table|storage_shelf|shelf|bathtub|shower|stairs|oven|stove|dishwasher|refrigerator|washer|sink)/;

// ---------- building the plan ----------

const r2 = (v: number) => Math.round(v * 100) / 100;

function insidePoly(pts: PlanPoint[], x: number, y: number) {
  let hit = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const a = pts[i], b = pts[j];
    if (a.y > y !== b.y > y && x < ((b.x - a.x) * (y - a.y)) / (b.y - a.y) + a.x) hit = !hit;
  }
  return hit;
}

/**
 * Builds a plan floor from a scan. `sizeOf` gives a catalog piece's footprint. Coordinates are moved so the
 * house starts at 0,0; nothing is linked to Home Assistant yet.
 */
export function scanToFloor(parts: ScanPart[], sizeOf: (type: string) => { w: number; d: number } | undefined, opts: { id?: string; name?: string } = {}): ScanResult {
  const floors = parts.filter((p) => /^Floor_/i.test(p.name) && !/^Floor_\d+$/.test(p.name));
  if (!floors.length) throw new Error("no rooms in this scan (export it from Space or Room mode)");
  const ox = Math.min(...floors.map((f) => f.min[0]));
  const oz = Math.min(...floors.map((f) => f.min[2]));
  const P = (x: number, z: number): PlanPoint => ({ x: r2(x - ox), y: r2(z - oz) });

  const rooms: PlanRoom[] = [];
  const roomNames: Record<string, string> = {};
  floors.forEach((f, i) => {
    const id = `scan_room_${i + 1}`;
    const pts = f.outline && f.outline.length >= 3 ? f.outline.map(([x, z]) => P(x, z)) : undefined;
    const a = P(f.min[0], f.min[2]), b = P(f.max[0], f.max[2]);
    const rect = !pts || (pts.length === 4 && pts.every((p) => (p.x === a.x || p.x === b.x) && (p.y === a.y || p.y === b.y)));
    const name = f.name.replace(/^Floor_/i, "").replace(/_/g, " ").trim();
    const finish = /kitchen|bath|wc|toilet|laundry|shower|hall|entr|corridor|balcon|terrace|garage/i.test(name) ? "tile" : "oak";
    rooms.push({ id, x: a.x, y: a.y, w: r2(b.x - a.x), h: r2(b.y - a.y), ...(rect ? {} : { pts }), finish });
    roomNames[id] = name;
  });
  const roomAt = (x: number, y: number) => rooms.find((r) => insidePoly(r.pts ?? [{ x: r.x, y: r.y }, { x: r.x + r.w, y: r.y }, { x: r.x + r.w, y: r.y + r.h }, { x: r.x, y: r.y + r.h }], x, y));

  // Doorways: a thin box on a wall. Its long side is the width, its direction the wall's.
  const doors: PlanDoor[] = [];
  parts.filter((p) => /^Door_\d+/i.test(p.name)).forEach((p, i) => {
    const sx = p.max[0] - p.min[0], sz = p.max[2] - p.min[2];
    const c = P((p.min[0] + p.max[0]) / 2, (p.min[2] + p.max[2]) / 2);
    doors.push({ id: `scan_door_${i + 1}`, x: c.x, y: c.y, angle: sx >= sz ? 0 : 90, width: r2(Math.max(sx, sz)) });
  });

  // Open passages: where two rooms meet but the scan saw no wall (and no door), take that wall out of the plan.
  const wallBoxes = parts.filter((p) => /^(wall|door)_\d+/i.test(p.name)).map((p) => ({ a: P(p.min[0] - 0.12, p.min[2] - 0.12), b: P(p.max[0] + 0.12, p.max[2] + 0.12) }));
  const covered = (x: number, y: number) => wallBoxes.some((w) => x >= w.a.x && x <= w.b.x && y >= w.a.y && y <= w.b.y);
  const outline = (r: PlanRoom) => r.pts ?? [{ x: r.x, y: r.y }, { x: r.x + r.w, y: r.y }, { x: r.x + r.w, y: r.y + r.h }, { x: r.x, y: r.y + r.h }];
  const STEP = 0.05;
  let gaps = 0;
  for (const room of rooms) {
    const pts = outline(room);
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length];
      const len = Math.hypot(b.x - a.x, b.y - a.y);
      if (len < 0.4) continue;
      const ux = (b.x - a.x) / len, uy = (b.y - a.y) / len;
      let run = -1;
      for (let t = 0.1; t <= len - 0.1 + 1e-6; t += STEP) {
        const x = a.x + ux * t, y = a.y + uy * t;
        // Only between two rooms: the other side of this edge must be inside another room.
        const shared = rooms.some((o) => o !== room && (insidePoly(outline(o), x + uy * 0.15, y - ux * 0.15) || insidePoly(outline(o), x - uy * 0.15, y + ux * 0.15)));
        const open = shared && !covered(x, y);
        const last = t + STEP > len - 0.1 + 1e-6;
        if (open && run < 0) run = t;
        if (run >= 0 && (!open || last)) {
          const end = open ? t : t - STEP;
          if (end - run >= 0.45) {
            const m = (run + end) / 2;
            const g = { x: r2(a.x + ux * m), y: r2(a.y + uy * m), angle: Math.round((Math.atan2(uy, ux) * 180) / Math.PI + 360) % 180 };
            if (!doors.some((d) => Math.hypot((d.x ?? 0) - g.x, (d.y ?? 0) - g.y) < 0.3)) doors.push({ id: `scan_open_${++gaps}`, ...g, width: r2(end - run + 0.2), open: true });
          }
          run = -1;
        }
      }
    }
  }

  const furniture: PlanFurniture[] = [];
  const skipped: string[] = [];
  // Windows sit in the wall, as the plan's window piece stretched to the real width.
  parts.filter((p) => /^Window_\d+/i.test(p.name)).forEach((p, i) => {
    const sx = p.max[0] - p.min[0], sz = p.max[2] - p.min[2];
    const c = P((p.min[0] + p.max[0]) / 2, (p.min[2] + p.max[2]) / 2);
    const cat = sizeOf("window");
    const width = Math.max(sx, sz);
    furniture.push({ id: `scan_window_${i + 1}`, type: "window", x: c.x, y: c.y, rot: sx >= sz ? 0 : 90, ...(cat ? { stretch: r2(width / cat.w) } : {}) });
  });

  const structural = /^(wall|joint|door|window|opening|floor|ceiling)s?(_|$)/i;
  // Distance from a plan point to the nearest edge of a room: how close something stands to a wall.
  const wallDist = (r: PlanRoom, x: number, y: number) => {
    const pts = outline(r);
    let best = Infinity;
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length];
      const dx = b.x - a.x, dy = b.y - a.y, L = dx * dx + dy * dy || 1;
      const t = Math.max(0, Math.min(1, ((x - a.x) * dx + (y - a.y) * dy) / L));
      best = Math.min(best, Math.hypot(a.x + dx * t - x, a.y + dy * t - y));
    }
    return best;
  };
  let n = 0;
  for (const p of parts) {
    if (structural.test(p.name) || /^(polycam|appliances|fixtures|furniture|objects)$/i.test(p.name)) continue;
    const kind = kindOf(p.name);
    const pts = p.points?.length ? p.points : ([p.min, [p.max[0], p.min[1], p.min[2]], p.max, [p.min[0], p.max[1], p.max[2]]] as V3[]);
    const f = footprint(pts);
    const c = P(f.x, f.z);
    const room = roomAt(c.x, c.y);
    const h = p.max[1] - p.min[1];
    const type = pieceFor(kind, { w: Math.max(f.eu, f.ev), d: Math.min(f.eu, f.ev), h, bottom: p.min[1] }, room ? roomNames[room.id] : "");
    const cat = type ? sizeOf(type) : undefined;
    if (!type || !cat) {
      skipped.push(kind);
      continue;
    }
    // Which way it faces: its own shape first (the tall back of a sofa, chair or bed), else its back to the
    // nearest wall. Things without a back keep their long side as their width.
    let front: [number, number] | undefined;
    // A screen's shape doesn't say which side is its front (a flat panel on a stand looks the same both ways):
    // it faces away from the wall it stands against.
    const back = NO_BACK.test(kind) || WALL_BACK.test(kind) ? undefined : backOf(pts, f);
    if (back) front = [-back[0], -back[1]];
    else {
      const axes: [number, number][] = NO_BACK.test(kind) ? [f.eu >= f.ev ? f.v : f.u] : [f.u, f.v];
      let bestDist = Infinity;
      for (const ax of axes) {
        const e = ax === f.u ? f.eu : f.ev;
        for (const sgn of [1, -1]) {
          const bx = c.x + ax[0] * sgn * e / 2, by = c.y + ax[1] * sgn * e / 2;
          const d = room ? wallDist(room, bx, by) : 0;
          if (d < bestDist) { bestDist = d; front = [-ax[0] * sgn, -ax[1] * sgn]; }
        }
      }
    }
    front ??= [0, 1];
    const alongU = Math.abs(front[0] * f.u[0] + front[1] * f.u[1]) > 0.7;
    const d = alongU ? f.eu : f.ev;
    const w = alongU ? f.ev : f.eu;
    // Front of a piece at rot r points (-sin r, cos r) on the plan.
    let rot = (Math.atan2(-front[0], front[1]) * 180) / Math.PI;
    const snap = Math.round(rot / 90) * 90;
    if (Math.abs(rot - snap) < 4) rot = snap;
    rot = Math.round(((rot % 360) + 360) % 360);
    const stretch = Math.min(3, Math.max(0.3, w / cat.w));
    const depth = Math.min(3, Math.max(0.3, d / cat.d));
    furniture.push({
      id: `scan_${kind}_${++n}`,
      type,
      x: c.x,
      y: c.y,
      rot,
      ...(Math.abs(stretch - 1) > 0.05 ? { stretch: r2(stretch) } : {}),
      ...(Math.abs(depth - 1) > 0.05 ? { depth: r2(depth) } : {}),
    });
  }

  return {
    floor: { id: opts.id ?? "scan", name: opts.name ?? "Scan", rooms, doors, furniture },
    roomNames,
    skipped,
  };
}
