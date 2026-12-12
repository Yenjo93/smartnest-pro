// Modern furniture for the realistic plan look, built in code at each piece's exact size: fabric sofas with
// cushions, oak tables, upholstered chairs and beds. Real proportions on the ground, heights lowered to the plan's
// scale (its walls are drawn short so you can see into the rooms). Front faces +z, centred, standing on y = 0.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

/** The plan draws heights at about this share of real life, to match its short walls. */
export const PLAN_HEIGHT = 0.62;

const rb = (w: number, h: number, d: number, r = 0.03) =>
  new RoundedBoxGeometry(Math.max(0.01, w), Math.max(0.01, h), Math.max(0.01, d), 3, Math.max(0.002, Math.min(r, Math.min(w, h, d) / 2 - 0.001)));

interface Mats {
  fabric: THREE.MeshPhysicalMaterial;
  fabricDark: THREE.MeshPhysicalMaterial;
  pillowA: THREE.MeshPhysicalMaterial;
  pillowB: THREE.MeshPhysicalMaterial;
  oak: THREE.MeshStandardMaterial;
  black: THREE.MeshStandardMaterial;
  linen: THREE.MeshPhysicalMaterial;
  duvet: THREE.MeshPhysicalMaterial;
  white: THREE.MeshStandardMaterial;
}

const fabric = (color: string, sheen = "#d9d3ca") =>
  new THREE.MeshPhysicalMaterial({ color, roughness: 0.95, sheen: 0.35, sheenRoughness: 0.7, sheenColor: new THREE.Color(sheen) });

let mats: Mats | undefined;
function m(): Mats {
  return (mats ??= {
    fabric: fabric("#837c73"),
    fabricDark: fabric("#56514b"),
    pillowA: fabric("#c9b391"),
    pillowB: fabric("#5f7066"),
    oak: new THREE.MeshStandardMaterial({ color: "#b58a5e", roughness: 0.55 }),
    black: new THREE.MeshStandardMaterial({ color: "#26231f", roughness: 0.45, metalness: 0.5 }),
    linen: fabric("#ebe8e2"),
    duvet: fabric("#b9b1a5"),
    white: new THREE.MeshStandardMaterial({ color: "#efebe5", roughness: 0.4 }),
  });
}

function add(g: THREE.Object3D, geo: THREE.BufferGeometry, mat: THREE.Material, x: number, y: number, z: number, rx = 0) {
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(x, y, z);
  mesh.rotation.x = rx;
  mesh.castShadow = mesh.receiveShadow = true;
  g.add(mesh);
  return mesh;
}

function legs(g: THREE.Object3D, w: number, d: number, h: number, mat: THREE.Material, inset = 0.06, r = 0.018, square = false) {
  for (const sx of [-1, 1])
    for (const sz of [-1, 1]) {
      const geo = square ? new THREE.BoxGeometry(r * 2, h, r * 2) : new THREE.CylinderGeometry(r, r * 0.8, h, 12);
      add(g, geo, mat, sx * (w / 2 - inset), h / 2, sz * (d / 2 - inset));
    }
}

/** A modern fabric sofa: low base, deep seat cushions, soft back cushions, slim arms, black legs. */
function sofa(w: number, d: number, seats?: number): THREE.Group {
  const k = m();
  const g = new THREE.Group();
  const n = seats ?? (w > 2.3 ? 3 : w > 1.3 ? 2 : 1);
  const arm = Math.min(0.18, w * 0.12);
  const legH = 0.1;
  legs(g, w, d, legH, k.black, 0.08, 0.016);
  add(g, rb(w, 0.2, d, 0.04), k.fabricDark, 0, legH + 0.1, 0);
  // Back rest behind the cushions.
  add(g, rb(w - arm * 2 + 0.02, 0.48, 0.16, 0.05), k.fabric, 0, legH + 0.2 + 0.2, -d / 2 + 0.08);
  for (const sx of [-1, 1]) add(g, rb(arm, 0.42, d, 0.06), k.fabric, sx * (w / 2 - arm / 2), legH + 0.21, 0);
  const inner = w - arm * 2;
  const cw = inner / n;
  for (let i = 0; i < n; i++) {
    const x = -inner / 2 + cw * (i + 0.5);
    add(g, rb(cw - 0.015, 0.16, d - 0.2, 0.06), k.fabric, x, legH + 0.28, 0.07);
    add(g, rb(cw - 0.03, 0.4, 0.18, 0.08), k.fabric, x, legH + 0.52, -d / 2 + 0.22, -0.16);
  }
  // Two throw pillows at the ends.
  if (n > 1)
    [
      [-1, k.pillowA],
      [1, k.pillowB],
    ].forEach(([sx, mat]) => {
      const p = add(g, rb(0.4, 0.38, 0.12, 0.06), mat as THREE.Material, (sx as number) * (inner / 2 - 0.25), legH + 0.55, -d / 2 + 0.36, -0.25);
      p.rotation.z = (sx as number) * 0.12;
    });
  return g;
}

/** A low oak coffee table on slim black legs. */
function coffeeTable(w: number, d: number): THREE.Group {
  const k = m();
  const g = new THREE.Group();
  legs(g, w, d, 0.38, k.black, 0.05, 0.012);
  add(g, rb(w, 0.04, d, 0.015), k.oak, 0, 0.4, 0);
  add(g, rb(w - 0.1, 0.02, d - 0.1, 0.008), k.oak, 0, 0.12, 0);
  return g;
}

/** A dining table: thick oak top on four tapered oak legs. */
function diningTable(w: number, d: number): THREE.Group {
  const k = m();
  const g = new THREE.Group();
  legs(g, w, d, 0.72, k.oak, 0.1, 0.03, true);
  add(g, rb(w, 0.045, d, 0.012), k.oak, 0, 0.74, 0);
  return g;
}

/** An upholstered dining chair on oak legs. */
function chair(w: number, d: number): THREE.Group {
  const k = m();
  const g = new THREE.Group();
  const sw = Math.min(w, 0.48), sd = Math.min(d, 0.5);
  legs(g, sw, sd, 0.44, k.oak, 0.04, 0.014);
  add(g, rb(sw, 0.07, sd, 0.025), k.fabric, 0, 0.46, 0);
  add(g, rb(sw - 0.02, 0.4, 0.06, 0.025), k.fabric, 0, 0.7, -sd / 2 + 0.03, -0.1);
  return g;
}

/** A bed: upholstered frame and headboard, white sheet, a folded duvet and pillows. */
function bed(w: number, d: number): THREE.Group {
  const k = m();
  const g = new THREE.Group();
  legs(g, w, d, 0.08, k.black, 0.08, 0.02);
  add(g, rb(w, 0.24, d - 0.08, 0.04), k.fabricDark, 0, 0.2, 0.04);
  add(g, rb(w + 0.04, 1.0, 0.1, 0.04), k.fabric, 0, 0.5, -d / 2 + 0.05);
  add(g, rb(w - 0.08, 0.22, d - 0.2, 0.07), k.linen, 0, 0.43, 0.06);
  // Duvet over the lower two thirds, with its folded edge.
  const dl = (d - 0.2) * 0.66;
  add(g, rb(w - 0.04, 0.06, dl, 0.03), k.duvet, 0, 0.56, d / 2 - 0.1 - dl / 2);
  add(g, rb(w - 0.04, 0.08, 0.14, 0.04), k.duvet, 0, 0.58, d / 2 - 0.1 - dl + 0.07);
  const pillows = w < 1.3 ? 1 : 2;
  for (let i = 0; i < pillows; i++) {
    const x = pillows === 1 ? 0 : (i - 0.5) * (w / 2);
    add(g, rb(Math.min(0.62, w / pillows - 0.12), 0.13, 0.4, 0.06), k.linen, x, 0.6, -d / 2 + 0.36, -0.3);
  }
  return g;
}

/** A nightstand or side table: white body, oak top, one drawer line. */
function sideTable(w: number, d: number): THREE.Group {
  const k = m();
  const g = new THREE.Group();
  add(g, rb(w, 0.48, d, 0.02), k.white, 0, 0.26, 0);
  add(g, rb(w + 0.01, 0.03, d + 0.01, 0.01), k.oak, 0, 0.515, 0);
  add(g, new THREE.BoxGeometry(w * 0.4, 0.012, 0.01), k.black, 0, 0.36, d / 2 + 0.002);
  legs(g, w, d, 0.04, k.black, 0.04, 0.012);
  return g;
}

const BUILDERS: Record<string, (w: number, d: number) => THREE.Group> = {
  sofa: (w, d) => sofa(w, d),
  loveseat: (w, d) => sofa(w, d, 2),
  armchair: (w, d) => sofa(w, d, 1),
  sofa_l: (w, d) => sofa(w, d),
  coffee_table: coffeeTable,
  side_table: sideTable,
  nightstand: sideTable,
  dining_table: diningTable,
  chair,
  bed_double: bed,
  bed_king: bed,
  bed_single: bed,
};

export const hasModern = (type: string) => Object.prototype.hasOwnProperty.call(BUILDERS, type);

/** The modern piece for a type at a real size in metres, heights scaled to the plan; undefined when there's none. */
export function modernPiece(type: string, w: number, d: number): THREE.Group | undefined {
  const build = BUILDERS[type];
  if (!build) return undefined;
  const holder = new THREE.Group();
  const g = build(w, d);
  g.scale.y = PLAN_HEIGHT;
  holder.add(g);
  holder.userData.realModel = type;
  return holder;
}
