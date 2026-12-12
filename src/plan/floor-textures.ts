// Floor finishes for the plan: wooden planks for living rooms and bedrooms, large tiles for kitchens, bathrooms
// and halls. Drawn from raw pixels, never a 2D canvas (Safari adds noise to canvas pixels handed to WebGL). They
// are kept nearly white, so the floor colour of the palette (and the light and climate tints) still shows through.
import * as THREE from "three";

import type { Pattern } from "./floor-finishes";

const SIZE = 256;

/** Repeatable pseudo-random numbers, so the planks look the same on every screen. */
function rng(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
}

function texture(data: Uint8Array<ArrayBuffer>): THREE.DataTexture {
  const t = new THREE.DataTexture(data, SIZE, SIZE, THREE.RGBAFormat);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.magFilter = THREE.LinearFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.anisotropy = 4;
  t.needsUpdate = true;
  return t;
}

/** Planks 20 cm wide in staggered lengths, each a touch lighter or darker, with soft grain and thin seams. */
function wood(): THREE.DataTexture {
  const data = new Uint8Array(new ArrayBuffer(SIZE * SIZE * 4));
  const rand = rng(7);
  const rows = 12; // 2.4 m / 20 cm
  const rowH = SIZE / rows;
  const shade: number[][] = [];
  const offsets: number[] = [];
  for (let r = 0; r < rows; r++) {
    offsets.push(Math.floor(rand() * SIZE));
    shade.push(Array.from({ length: 3 }, () => 0.8 + rand() * 0.2));
  }
  for (let y = 0; y < SIZE; y++) {
    const r = Math.floor(y / rowH);
    const inRow = y - r * rowH;
    for (let x = 0; x < SIZE; x++) {
      // Three planks per row across 2.4 m, the seams shifted per row.
      const along = (x + offsets[r]) % SIZE;
      const plank = Math.floor((along / SIZE) * 3);
      const seam = inRow < 1 || along % Math.floor(SIZE / 3) < 1;
      const grain = 0.94 + 0.06 * Math.sin(along * 0.11 + r * 3.1 + Math.sin(along * 0.02 + r) * 2.4);
      const v = seam ? 0.62 : shade[r][plank] * grain;
      const i = (y * SIZE + x) * 4;
      data[i] = Math.round(255 * v);
      data[i + 1] = Math.round(248 * v);
      data[i + 2] = Math.round(240 * v);
      data[i + 3] = 255;
    }
  }
  return texture(data);
}

/** 60 cm tiles with narrow grout and a faint stone mottle. */
function tile(): THREE.DataTexture {
  const data = new Uint8Array(new ArrayBuffer(SIZE * SIZE * 4));
  const rand = rng(11);
  const tiles = 2; // 1.2 m / 60 cm
  const cell = SIZE / tiles;
  const tone = Array.from({ length: tiles * tiles }, () => 0.95 + rand() * 0.05);
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      const grout = x % cell < 1.5 || y % cell < 1.5;
      const t = tone[Math.floor(y / cell) * tiles + Math.floor(x / cell)];
      const mottle = 0.985 + 0.015 * Math.sin(x * 0.21) * Math.cos(y * 0.17);
      const v = grout ? 0.78 : t * mottle;
      const i = (y * SIZE + x) * 4;
      data[i] = data[i + 1] = data[i + 2] = Math.round(255 * v);
      data[i + 3] = 255;
    }
  }
  return texture(data);
}

/** Smooth value noise in [0, 1], repeating every `period` pixels so the texture tiles. */
function noise(seed: number, period: number) {
  const rand = rng(seed);
  const grid = Array.from({ length: period * period }, () => rand());
  const at = (x: number, y: number) => grid[(((y % period) + period) % period) * period + (((x % period) + period) % period)];
  return (x: number, y: number) => {
    const x0 = Math.floor(x), y0 = Math.floor(y), fx = x - x0, fy = y - y0;
    const sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
    const a = at(x0, y0) + (at(x0 + 1, y0) - at(x0, y0)) * sx;
    const b = at(x0, y0 + 1) + (at(x0 + 1, y0 + 1) - at(x0, y0 + 1)) * sx;
    return a + (b - a) * sy;
  };
}

function fill(fn: (x: number, y: number) => number): THREE.DataTexture {
  const data = new Uint8Array(new ArrayBuffer(SIZE * SIZE * 4));
  for (let y = 0; y < SIZE; y++)
    for (let x = 0; x < SIZE; x++) {
      const v = Math.max(0, Math.min(1, fn(x, y)));
      const i = (y * SIZE + x) * 4;
      data[i] = data[i + 1] = data[i + 2] = Math.round(255 * v);
      data[i + 3] = 255;
    }
  return texture(data);
}

/** Herringbone parquet: short planks at right angles, each with its own shade and grain. */
function herringbone(): THREE.DataTexture {
  const rand = rng(5);
  const shades = Array.from({ length: 64 }, () => 0.82 + rand() * 0.18);
  const L = 64, W = 16; // plank length and width in pixels: 40 cm by 10 cm on a 1.6 m texture
  return fill((x, y) => {
    // Rotate the grid 45° so planks zig-zag; then find the plank and whether it runs one way or the other.
    const u = (x + y) / Math.SQRT2, v = (x - y + SIZE) / Math.SQRT2;
    const row = Math.floor(v / W);
    const along = u + row * W;
    const k = Math.floor(along / L);
    const inPlank = along - k * L;
    const seam = inPlank < 1.2 || v - row * W < 1;
    const grain = 0.95 + 0.05 * Math.sin(inPlank * 0.5 + row);
    return seam ? 0.62 : shades[(row * 7 + k * 13) & 63] * grain;
  });
}

/** White marble with soft grey veins. */
function marble(): THREE.DataTexture {
  const n1 = noise(21, 8), n2 = noise(33, 32);
  return fill((x, y) => {
    const t = (x + y) / SIZE;
    const warp = n1((x / SIZE) * 8, (y / SIZE) * 8) * 3 + n2((x / SIZE) * 32, (y / SIZE) * 32) * 0.6;
    const vein = Math.abs(Math.sin((t * 3 + warp) * Math.PI));
    return 0.97 - Math.pow(1 - vein, 14) * 0.35 - n2((x / SIZE) * 32, (y / SIZE) * 32) * 0.03;
  });
}

/** Polished concrete: soft cloudy patches and a few fine pores. */
function concrete(): THREE.DataTexture {
  const n1 = noise(41, 4), n2 = noise(43, 16), n3 = noise(47, 64);
  return fill((x, y) => 0.86 + n1((x / SIZE) * 4, (y / SIZE) * 4) * 0.08 + n2((x / SIZE) * 16, (y / SIZE) * 16) * 0.05 - (n3((x / SIZE) * 64, (y / SIZE) * 64) > 0.93 ? 0.08 : 0));
}

/** Carpet: a fine, even pile. */
function carpet(): THREE.DataTexture {
  const n = noise(51, 128);
  return fill((x, y) => 0.9 + n((x / SIZE) * 128, (y / SIZE) * 128) * 0.1);
}

let cache: Partial<Record<Pattern, THREE.DataTexture>> = {};
const MAKERS: Record<Pattern, () => THREE.DataTexture> = { planks: wood, herringbone, tiles: tile, marble, concrete, carpet };

/** The repeating texture for a floor pattern, made once and shared. */
export function patternTexture(p: Pattern): THREE.DataTexture {
  return (cache[p] ??= MAKERS[p]());
}
