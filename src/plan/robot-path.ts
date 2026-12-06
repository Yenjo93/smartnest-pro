// Where the robot drives on the plan while it cleans: out of its dock, through doorways to each room being
// cleaned, back and forth in lanes inside the room's walls, then home. Not the robot's real position (the
// integration doesn't report one), but it never drives through a wall: every stretch stays inside a room, or
// crosses between two rooms through a doorway or an opened-up wall.
// Plain maths on plan metres, no three.js, so it can be tested on its own.
import type { PlanFloor, PlanPoint, PlanRoom } from "../types";
import { doorPos, inside, innerPoint, roomPts } from "./geometry.ts";

const LANE = 0.45; // metres between lanes, about a robot's width
const MARGIN = 0.28; // keep clear of the walls
const STEP = 0.08; // sampling step when checking a stretch stays inside

type Gap = { a: string; b: string; inA: PlanPoint; mid: PlanPoint; inB: PlanPoint };

const lerp = (p: PlanPoint, q: PlanPoint, t: number): PlanPoint => ({ x: p.x + (q.x - p.x) * t, y: p.y + (q.y - p.y) * t });
const dist = (p: PlanPoint, q: PlanPoint) => Math.hypot(q.x - p.x, q.y - p.y);

/** Whether the straight stretch p→q stays inside one room. */
export function staysIn(room: PlanRoom, p: PlanPoint, q: PlanPoint): boolean {
  const pts = roomPts(room);
  const n = Math.max(1, Math.ceil(dist(p, q) / STEP));
  for (let i = 0; i <= n; i++) {
    const s = lerp(p, q, i / n);
    if (!inside(pts, s.x, s.y)) return false;
  }
  return true;
}

/** Every doorway or opened wall between two rooms, with a point just inside each side. */
export function gaps(floor: PlanFloor): Gap[] {
  const out: Gap[] = [];
  for (const d of floor.doors) {
    const p = doorPos(d);
    const nx = -Math.sin(p.angle);
    const ny = Math.cos(p.angle);
    const off = 0.35;
    const s1 = { x: p.x + nx * off, y: p.y + ny * off };
    const s2 = { x: p.x - nx * off, y: p.y - ny * off };
    const r1 = floor.rooms.find((r) => inside(roomPts(r), s1.x, s1.y));
    const r2 = floor.rooms.find((r) => inside(roomPts(r), s2.x, s2.y));
    if (r1 && r2 && r1.id !== r2.id) {
      out.push({ a: r1.id, b: r2.id, inA: s1, mid: { x: p.x, y: p.y }, inB: s2 });
      out.push({ a: r2.id, b: r1.id, inA: s2, mid: { x: p.x, y: p.y }, inB: s1 });
    }
  }
  return out;
}

/** Back-and-forth lanes across a room, kept off the walls; works for L-shapes and other free shapes. */
export function lanes(room: PlanRoom): PlanPoint[][] {
  const pts = roomPts(room);
  const ys = pts.map((p) => p.y);
  const out: PlanPoint[][] = [];
  let flip = false;
  for (let y = Math.min(...ys) + MARGIN; y <= Math.max(...ys) - MARGIN + 1e-6; y += LANE) {
    // Where this horizontal line crosses the room's edges, in pairs: inside stretches.
    const xs: number[] = [];
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i];
      const b = pts[(i + 1) % pts.length];
      if ((a.y <= y && b.y > y) || (b.y <= y && a.y > y)) xs.push(a.x + ((y - a.y) / (b.y - a.y)) * (b.x - a.x));
    }
    xs.sort((p, q) => p - q);
    for (let i = 0; i + 1 < xs.length; i += 2) {
      const x1 = xs[i] + MARGIN;
      const x2 = xs[i + 1] - MARGIN;
      if (x2 - x1 < 0.15) continue;
      const lane = [{ x: x1, y }, { x: x2, y }];
      if (staysIn(room, lane[0], lane[1])) out.push(flip ? lane.reverse() : lane);
    }
    flip = !flip;
  }
  return out;
}

/**
 * Joins p→q inside one room by the shortest way round its corners: straight when that stays inside, otherwise
 * through corners pulled in off the walls (an L-shaped hall goes round its inner corner, not through it).
 */
function within(room: PlanRoom, p: PlanPoint, q: PlanPoint): PlanPoint[] | undefined {
  if (staysIn(room, p, q)) return [q];
  const pts = roomPts(room);
  const corners: PlanPoint[] = [];
  for (let i = 0; i < pts.length; i++) {
    const prev = pts[(i + pts.length - 1) % pts.length];
    const cur = pts[i];
    const next = pts[(i + 1) % pts.length];
    // Step in along the corner's bisector, whichever way is inside.
    const a = Math.atan2(prev.y - cur.y, prev.x - cur.x);
    const b = Math.atan2(next.y - cur.y, next.x - cur.x);
    const mid = (a + b) / 2;
    for (const dir of [mid, mid + Math.PI]) {
      const c = { x: cur.x + Math.cos(dir) * MARGIN * 1.6, y: cur.y + Math.sin(dir) * MARGIN * 1.6 };
      if (inside(pts, c.x, c.y)) {
        corners.push(c);
        break;
      }
    }
  }
  // Dijkstra over start, the pulled-in corners and the end, joined where a straight stretch stays inside.
  const nodes = [p, ...corners, q];
  const best = nodes.map(() => Infinity);
  const prev: number[] = nodes.map(() => -1);
  const done = nodes.map(() => false);
  best[0] = 0;
  for (;;) {
    let u = -1;
    for (let i = 0; i < nodes.length; i++) if (!done[i] && best[i] < Infinity && (u < 0 || best[i] < best[u])) u = i;
    if (u < 0 || u === nodes.length - 1) break;
    done[u] = true;
    for (let v = 0; v < nodes.length; v++) {
      if (done[v] || v === u) continue;
      const d = best[u] + dist(nodes[u], nodes[v]);
      if (d < best[v] && staysIn(room, nodes[u], nodes[v])) {
        best[v] = d;
        prev[v] = u;
      }
    }
  }
  if (best[nodes.length - 1] === Infinity) return undefined;
  const out: PlanPoint[] = [];
  for (let v = nodes.length - 1; v > 0; v = prev[v]) out.unshift(nodes[v]);
  return out;
}

/** The rooms to pass through from one room to another (fewest doorways). */
function route(from: string, to: string, all: Gap[]): Gap[] | undefined {
  if (from === to) return [];
  const prev = new Map<string, Gap>();
  const queue = [from];
  const seen = new Set([from]);
  while (queue.length) {
    const r = queue.shift()!;
    for (const g of all.filter((x) => x.a === r && !seen.has(x.b))) {
      seen.add(g.b);
      prev.set(g.b, g);
      if (g.b === to) {
        const path: Gap[] = [];
        for (let at = to; at !== from; at = prev.get(at)!.a) path.unshift(prev.get(at)!);
        return path;
      }
      queue.push(g.b);
    }
  }
  return undefined;
}

/**
 * The whole drive: dock → each room in turn (nearest first) → lanes → dock. Rooms that can't be reached through
 * a doorway, or stretches that would leave a room, are skipped rather than drawn through a wall.
 */
export function robotPath(floor: PlanFloor, dock: PlanPoint, roomIds: string[]): PlanPoint[] {
  const rooms = new Map(floor.rooms.map((r) => [r.id, r]));
  const home = floor.rooms.find((r) => inside(roomPts(r), dock.x, dock.y));
  if (!home) return [];
  const all = gaps(floor);
  const todo = roomIds.filter((id) => rooms.has(id));
  const path: PlanPoint[] = [dock];
  let here = home.id;
  let at = dock;

  const goTo = (target: string): boolean => {
    const hops = route(here, target, all);
    if (!hops) return false;
    const leg: PlanPoint[] = [];
    let pos = at;
    let room = here;
    for (const g of hops) {
      const inside1 = within(rooms.get(room)!, pos, g.inA);
      if (!inside1) return false;
      leg.push(...inside1, g.mid, g.inB);
      pos = g.inB;
      room = g.b;
    }
    path.push(...leg);
    at = pos;
    here = target;
    return true;
  };

  const left = [...todo];
  while (left.length) {
    // Nearest room next, so the drive looks sensible.
    left.sort((p, q) => dist(at, innerPoint(rooms.get(p)!)) - dist(at, innerPoint(rooms.get(q)!)));
    const id = left.shift()!;
    if (!goTo(id)) continue;
    const room = rooms.get(id)!;
    for (const lane of lanes(room)) {
      const join = within(room, at, lane[0]);
      if (!join) continue;
      path.push(...join, lane[1]);
      at = lane[1];
    }
  }
  if (goTo(home.id)) {
    const join = within(home, at, dock);
    if (join) path.push(...join);
  }
  return path;
}

/** The point a given distance along a path, and which way it's heading; loops from the end back to the start. */
export function along(path: PlanPoint[], distance: number): { x: number; y: number; heading: number } {
  if (path.length < 2) return { x: path[0]?.x ?? 0, y: path[0]?.y ?? 0, heading: 0 };
  let total = 0;
  for (let i = 1; i < path.length; i++) total += dist(path[i - 1], path[i]);
  let d = total > 0 ? ((distance % total) + total) % total : 0;
  for (let i = 1; i < path.length; i++) {
    const seg = dist(path[i - 1], path[i]);
    if (d <= seg || i === path.length - 1) {
      const t = seg > 0 ? Math.min(1, d / seg) : 0;
      const p = lerp(path[i - 1], path[i], t);
      return { ...p, heading: Math.atan2(path[i].y - path[i - 1].y, path[i].x - path[i - 1].x) };
    }
    d -= seg;
  }
  return { ...path[path.length - 1], heading: 0 };
}
