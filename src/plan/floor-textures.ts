// Floor finishes for the plan: wooden planks for living rooms and bedrooms, large tiles for kitchens, bathrooms
// and halls. Drawn from raw pixels, never a 2D canvas (Safari adds noise to canvas pixels handed to WebGL). They
// are kept nearly white, so the floor colour of the palette (and the light and climate tints) still shows through.
import * as THREE from "three";

export type Finish = "wood" | "tile";

const SIZE = 256;
/** Metres of floor one texture covers. */
export const TEXTURE_METRES: Record<Finish, number> = { wood: 2.4, tile: 1.2 };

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

let cache: Record<Finish, THREE.DataTexture> | undefined;
export function finishes(): Record<Finish, THREE.DataTexture> {
  return (cache ??= { wood: wood(), tile: tile() });
}

const TILED = /kitchen|bath|wc|toilet|laundry|hall|entrance|corridor|balcony|terrace|garage|مطبخ|حمام|تواليت|ممر|مدخل|هول|بلكون|تراس|كراج/i;

/** Tiles where water and shoes are, wood elsewhere; from the room's area id and name. */
export const finishFor = (area = "", name = ""): Finish => (TILED.test(`${area} ${name}`) ? "tile" : "wood");
