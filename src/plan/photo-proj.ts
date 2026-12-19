// Pure-math isometric projection for photorealistic floorplan renders (no Three.js needed, so both
// the interactive photo plan and phone room cards share the exact same camera geometry).
import type { Hass, PlanFloor, PlanRoom } from "../types";
import { WALL_H, bounds, roomPts } from "./geometry.ts";

const AZ = (38 * Math.PI) / 180;
const EL = (52 * Math.PI) / 180;
export const CAM_RIGHT_X = Math.cos(AZ);
export const CAM_RIGHT_Y = -Math.sin(AZ);
const SIN_AZ = Math.sin(AZ);
const COS_AZ = Math.cos(AZ);
const SIN_EL = Math.sin(EL);
const COS_EL = Math.cos(EL);

/** Reference SVG coordinate space used for per-room masks and overlays. */
export const PHOTO_W = 1280;
export const PHOTO_H = 800;

export interface PhotoCalibration {
  aspect: number;
  u0: number;
  v0: number;
  scaleV: number;
  cx: number;
  cz: number;
}

/** True when a floor has at least one photorealistic render configured and enabled. */
export function hasPhoto(floor?: PlanFloor): boolean {
  const p = floor?.photo;
  return !!(p && p.enabled !== false && (p.day || p.night_off || p.night_on));
}

/** Camera-plane projection (metres right / up from floor bounding-box centre). */
export function worldToCam(x: number, y: number, z: number, cx: number, cz: number): { vx: number; vy: number } {
  const dx = x - cx;
  const dy = y - cz;
  return {
    vx: dx * COS_AZ - dy * SIN_AZ,
    vy: -dx * SIN_AZ * SIN_EL + z * COS_EL - dy * COS_AZ * SIN_EL,
  };
}

/**
 * Calibration mapping canonical isometric camera space onto normalized photo coordinates (0..1).
 * Uses saved floor.photo calibration when supplied, else matches PlanScene's default 16:10 fit.
 */
export function photoCalibration(floor: PlanFloor): PhotoCalibration {
  const b = bounds(floor);
  const cx = b.x + b.w / 2;
  const cz = b.y + b.h / 2;
  const wallH = floor.wallHeight ?? WALL_H;
  const aspect = floor.photo?.aspect && floor.photo.aspect > 0 ? floor.photo.aspect : PHOTO_W / PHOTO_H;

  if (
    typeof floor.photo?.u0 === "number" &&
    typeof floor.photo?.v0 === "number" &&
    typeof floor.photo?.scaleV === "number" &&
    floor.photo.scaleV > 0
  ) {
    return { aspect, u0: floor.photo.u0, v0: floor.photo.v0, scaleV: floor.photo.scaleV, cx, cz };
  }

  // Fallback: match PlanScene.fitView at default 16:10 canvas with 0 inset.
  const corners = [
    [b.x, b.y, 0],
    [b.x + b.w, b.y, 0],
    [b.x, b.y + b.h, 0],
    [b.x + b.w, b.y + b.h, 0],
    [b.x, b.y, wallH],
    [b.x + b.w, b.y + b.h, wallH],
  ].map(([x, y, z]) => worldToCam(x, y, z, cx, cz));
  const w = Math.max(...corners.map((c) => c.vx)) - Math.min(...corners.map((c) => c.vx));
  const h = Math.max(...corners.map((c) => c.vy)) - Math.min(...corners.map((c) => c.vy));
  const span = Math.max(h, w / aspect) * 1.04 || 10;
  return { aspect, u0: 0.5, v0: 0.5, scaleV: 1 / span, cx, cz };
}

/** Projects a 3D plan coordinate (metres) to normalized photo coordinates (0..1). */
export function worldToPhotoUV(floor: PlanFloor, x: number, y: number, z = 0, cal = photoCalibration(floor)): { u: number; v: number } {
  const { vx, vy } = worldToCam(x, y, z, cal.cx, cal.cz);
  return {
    u: cal.u0 + (vx * cal.scaleV) / cal.aspect,
    v: cal.v0 - vy * cal.scaleV,
  };
}

/** Projects a 3D plan coordinate (metres) into the photo's 1280x800 SVG overlay space. */
export function worldToPhotoXY(floor: PlanFloor, x: number, y: number, z = 0, cal = photoCalibration(floor)): { x: number; y: number } {
  const { u, v } = worldToPhotoUV(floor, x, y, z, cal);
  return { x: u * PHOTO_W, y: v * PHOTO_H };
}

/** 2D convex hull (Monotone chain) so a room's floor + interior walls form one clean mask polygon. */
function convexHull(pts: { x: number; y: number }[]): { x: number; y: number }[] {
  if (pts.length <= 3) return pts;
  const s = [...pts].sort((a, b) => a.x - b.x || a.y - b.y);
  const cross = (o: { x: number; y: number }, a: { x: number; y: number }, b: { x: number; y: number }) =>
    (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
  const lo: { x: number; y: number }[] = [];
  for (const p of s) {
    while (lo.length >= 2 && cross(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop();
    lo.push(p);
  }
  const hi: { x: number; y: number }[] = [];
  for (let i = s.length - 1; i >= 0; i--) {
    const p = s[i];
    while (hi.length >= 2 && cross(hi[hi.length - 2], hi[hi.length - 1], p) <= 0) hi.pop();
    hi.push(p);
  }
  lo.pop();
  hi.pop();
  return lo.concat(hi);
}

/**
 * Polygon in 1280x800 SVG space covering a room's floor (and optionally its illuminated interior walls).
 * Non-convex rooms (L-shaped halls/offices) keep their true floor polygon when `includeWalls` is false;
 * when `includeWalls` is true we offset vertices slightly upward for interior wall glow while respecting concave cuts.
 */
export function roomPhotoPolygon(
  floor: PlanFloor,
  room: PlanRoom,
  includeWalls = true,
  cal = photoCalibration(floor),
): { x: number; y: number }[] {
  const pts = roomPts(room);
  const wallH = (floor.wallHeight ?? WALL_H) * 0.78;
  const floorPts = pts.map((p) => worldToPhotoXY(floor, p.x, p.y, 0, cal));
  if (!includeWalls) return floorPts;
  // For simple rectangles (4 vertices), the convex hull of floor + upper interior wall covers the whole room cleanly.
  if (pts.length <= 4) {
    const wallPts = pts.map((p) => worldToPhotoXY(floor, p.x, p.y, wallH, cal));
    return convexHull([...floorPts, ...wallPts]);
  }
  // For concave rooms (L-shaped office/hall), lift the room polygon midway so warm light coats interior walls
  // without bridging across concave cutouts into adjacent rooms.
  const midPts = pts.map((p) => worldToPhotoXY(floor, p.x, p.y, wallH * 0.45, cal));
  return midPts;
}

/** Normalized bounding box & framing crop for a room inside the photo (used by luxury phone room cards). */
export function roomPhotoCrop(floor: PlanFloor, room: PlanRoom, cal = photoCalibration(floor)): { cx: number; cy: number; scale: number } {
  const poly = roomPhotoPolygon(floor, room, true, cal);
  const xs = poly.map((p) => p.x / PHOTO_W);
  const ys = poly.map((p) => p.y / PHOTO_H);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);
  const w = Math.max(0.08, maxX - minX);
  const h = Math.max(0.08, maxY - minY);
  // Zoom so the room fills ~78% of the card nicely with slight breathing room around its walls.
  const scale = Math.min(4.2, Math.max(1.75, 0.78 / Math.max(w, h * 1.15)));
  return { cx: (minX + maxX) / 2, cy: (minY + maxY) / 2, scale };
}

/** Computes the exact screen-space rectangle of the photo stage from PlanScene's live project() method. */
export function photoScreenRect(
  floor: PlanFloor,
  project: (x: number, y: number, z?: number) => { left: number; top: number },
  cal = photoCalibration(floor),
): { left: number; top: number; width: number; height: number } {
  const p0 = project(cal.cx, cal.cz, 0);
  const px = project(cal.cx + CAM_RIGHT_X, cal.cz + CAM_RIGHT_Y, 0);
  const pxPerMeter = Math.hypot(px.left - p0.left, px.top - p0.top) || 1;
  const height = pxPerMeter / cal.scaleV;
  const width = height * cal.aspect;
  return {
    left: p0.left - cal.u0 * width,
    top: p0.top - cal.v0 * height,
    width,
    height,
  };
}

/**
 * Smooth continuous day→dusk→night blend driven by sun elevation (or local clock without sun.sun).
 * Returns:
 * - night: 0 (full daylight) .. 1 (full night)
 * - twilight: 0..1 golden sunset/sunrise warmth peaking near horizon (elevation ≈ 0°)
 */
export function sunCycle(hass: Hass, planDark?: "off" | "night" | "always"): { night: number; twilight: number } {
  if (planDark === "always") return { night: 1, twilight: 0 };
  if (planDark === "off") return { night: 0, twilight: 0 };

  const sun = hass.states["sun.sun"];
  const el = typeof sun?.attributes.elevation === "number" ? (sun.attributes.elevation as number) : undefined;
  let night: number;
  let twilight: number;
  if (el !== undefined) {
    // Smoothstep from +12° (day=0) down to -6° (night=1).
    const t = Math.min(1, Math.max(0, (12 - el) / 18));
    night = t * t * (3 - 2 * t);
    twilight = Math.max(0, 1 - Math.abs(el - 1) / 11);
  } else {
    const now = new Date();
    const h = now.getHours() + now.getMinutes() / 60;
    if (h >= 8 && h <= 16.5) {
      night = 0;
      twilight = 0;
    } else if (h > 16.5 && h < 19.5) {
      const t = (h - 16.5) / 3;
      night = t * t * (3 - 2 * t);
      twilight = Math.sin(t * Math.PI);
    } else if (h > 5 && h < 8) {
      const t = (8 - h) / 3;
      night = t * t * (3 - 2 * t);
      twilight = Math.sin(t * Math.PI);
    } else {
      night = 1;
      twilight = 0;
    }
  }
  return { night, twilight };
}
