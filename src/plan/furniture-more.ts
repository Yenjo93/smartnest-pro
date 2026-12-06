// Kitchen, bathroom, bedroom and kids' pieces added in 0.20, from the same soft blocks as furniture.ts. Every piece
// is centred on its footprint at y = 0 with its front facing +z; the smart ones react to their linked device.
import * as THREE from "three";
import { add, cyl, emissive, glowSprite, legs, mirrorMat, rb, smart, sphere, steam, still, type Mats, type Piece } from "./furniture";

export function buildMore(type: string, m: Mats): Piece | undefined {
  const g = new THREE.Group();
  switch (type) {
    // ----- kitchen -----
    case "dishwasher": {
      add(g, rb(0.6, 0.82, 0.58, 0.02), m.metal, 0, 0.41, 0);
      add(g, rb(0.5, 0.02, 0.02, 0.008), m.black, 0, 0.74, 0.3, false);
      const panel = emissive("#222222");
      add(g, rb(0.16, 0.03, 0.01, 0.005), panel, 0.15, 0.77, 0.296, false);
      // A soft blue light on the floor while it runs, like real ones project.
      const floorLight = glowSprite(m, 0.5);
      floorLight.position.set(0, 0.02, 0.35);
      g.add(floorLight);
      return smart(g, { glows: [panel], sprites: [floorLight], color: "#6fb6ff", intensity: 1.6 });
    }
    case "kettle": {
      add(g, cyl(0.07, 0.08, 0.02, 20), m.black, 0, 0.01, 0);
      add(g, cyl(0.06, 0.075, 0.2, 20), m.metal, 0, 0.12, 0);
      add(g, rb(0.02, 0.12, 0.04, 0.01), m.black, -0.08, 0.13, 0, false);
      const led = emissive("#222222");
      add(g, sphere(0.01, 8, 8), led, 0, 0.03, 0.075, false);
      const puff = steam(m, g, 0.24);
      return smart(g, { glows: [led], color: "#ff6a3a", intensity: 2, apply: (_s, on) => puff.show(on), loop: (t) => puff.loop(t) });
    }
    case "open_shelves":
      for (let i = 0; i < 3; i++) add(g, rb(1.2, 0.03, 0.26, 0.01), m.wood, 0, 0.35 + i * 0.32, 0);
      for (const x of [-0.4, 0, 0.35]) add(g, cyl(0.06, 0.05, 0.12, 14), m.white, x, 0.73, 0, false);
      for (const x of [-0.45, -0.3, 0.2, 0.4]) add(g, cyl(0.035, 0.035, 0.14, 10), m.glass, x, 1.05, 0, false);
      return still(g);
    case "spice_rack":
      add(g, rb(0.5, 0.36, 0.1, 0.01), m.wood, 0, 0.18, -0.02);
      for (let r = 0; r < 2; r++) for (let i = 0; i < 5; i++) add(g, cyl(0.025, 0.025, 0.09, 10), i % 2 ? m.accent : m.glass, -0.18 + i * 0.09, 0.1 + r * 0.16, 0.03, false);
      return still(g);
    case "kitchen_cart":
      for (let i = 0; i < 3; i++) add(g, rb(0.6, 0.03, 0.4, 0.01), m.white, 0, 0.15 + i * 0.3, 0);
      legs(g, 0.6, 0.4, 0.8, m.metal, 0.03, 0.012);
      for (const x of [-0.25, 0.25]) for (const z of [-0.16, 0.16]) add(g, sphere(0.03, 10, 8), m.black, x, 0.03, z, false);
      return still(g);
    case "dish_rack":
      add(g, rb(0.45, 0.04, 0.32, 0.01), m.metal, 0, 0.02, 0);
      for (let i = 0; i < 6; i++) add(g, cyl(0.11, 0.11, 0.012, 20), m.white, -0.16 + i * 0.065, 0.13, 0, false).rotation.z = Math.PI / 2;
      return still(g);

    // ----- bathroom -----
    case "shower_glass": {
      add(g, rb(1.0, 0.04, 1.0, 0.01), m.stone, 0, 0.02, 0);
      add(g, new THREE.BoxGeometry(0.02, 1.0, 1.0), m.glass, 0.5, 0.52, 0, false);
      add(g, new THREE.BoxGeometry(1.0, 1.0, 0.02), m.glass, 0, 0.52, 0.5, false);
      add(g, cyl(0.12, 0.12, 0.02, 24), m.metal, -0.3, 1.0, -0.3, false);
      add(g, cyl(0.01, 0.01, 0.3, 8), m.metal, -0.3, 1.0, -0.45, false).rotation.x = Math.PI / 2;
      return still(g);
    }
    case "toilet_wall":
      add(g, rb(0.5, 0.5, 0.12, 0.02), m.white, 0, 0.55, -0.22);
      add(g, rb(0.36, 0.22, 0.48, 0.1), m.white, 0, 0.32, 0.02);
      add(g, rb(0.36, 0.03, 0.46, 0.08), m.white, 0, 0.44, 0.03);
      add(g, rb(0.12, 0.06, 0.01, 0.01), m.metal, 0, 0.75, -0.16, false);
      return still(g);
    case "towel_shelf":
      for (let i = 0; i < 3; i++) add(g, rb(0.5, 0.025, 0.3, 0.008), m.wood, 0, 0.25 + i * 0.3, 0);
      for (let i = 0; i < 3; i++) add(g, rb(0.4, 0.08, 0.26, 0.03), i % 2 ? m.fabric : m.fabric2, 0, 0.31 + i * 0.3, 0, false);
      return still(g);
    case "dryer": {
      add(g, rb(0.6, 0.85, 0.6, 0.04), m.white, 0, 0.425, 0);
      const d = new THREE.Group();
      d.position.set(0, 0.42, 0.311);
      g.add(d);
      add(d, new THREE.TorusGeometry(0.17, 0.025, 10, 28), m.metal, 0, 0, 0, false);
      add(d, new THREE.CircleGeometry(0.15, 28), m.glass, 0, 0, -0.002, false);
      add(d, rb(0.05, 0.12, 0.01, 0.004), m.fabric, 0.04, 0, 0.002, false);
      const led = emissive("#222222");
      add(g, sphere(0.012, 8, 8), led, 0.22, 0.77, 0.3, false);
      return smart(g, { glows: [led], color: "#7dff9a", intensity: 1.6, spin: [{ o: d, axis: "z", speed: 4 }] });
    }

    // ----- bedrooms and kids -----
    case "kids_desk":
      add(g, rb(0.9, 0.03, 0.5, 0.01), m.white, 0, 0.55, 0);
      legs(g, 0.9, 0.5, 0.55, m.accent, 0.04, 0.018);
      add(g, rb(0.36, 0.03, 0.34, 0.01), m.accent, 0, 0.32, 0.35);
      legs(g, 0.36, 0.34, 0.32, m.white, 0.03, 0.012);
      return still(g);
    case "play_tent": {
      const tent = new THREE.Mesh(new THREE.ConeGeometry(0.6, 1.3, 4, 1, true), new THREE.MeshStandardMaterial({ color: m.fabric.color.clone().offsetHSL(0.05, 0.1, 0.08), roughness: 1, side: THREE.DoubleSide }));
      tent.position.y = 0.65;
      tent.rotation.y = Math.PI / 4;
      g.add(tent);
      add(g, cyl(0.5, 0.5, 0.03, 24), m.rug, 0, 0.015, 0);
      return still(g);
    }
    case "bean_bag":
      add(g, sphere(0.42, 20, 14), m.accent, 0, 0.28, 0).scale.set(1, 0.65, 1);
      return still(g);
    case "floor_mirror":
      add(g, rb(0.5, 1.6, 0.04, 0.02), m.wood, 0, 0.8, 0).rotation.x = -0.12;
      add(g, rb(0.44, 1.5, 0.01, 0.01), mirrorMat(), 0, 0.81, 0.03, false).rotation.x = -0.12;
      return still(g);
    case "kids_bookshelf":
      add(g, rb(0.9, 0.9, 0.3, 0.02), m.white, 0, 0.45, 0);
      for (let i = 0; i < 3; i++) for (let k = 0; k < 4; k++) add(g, rb(0.04, 0.2, 0.18, 0.005), [m.accent, m.fabric, m.green, m.wood][(i + k) % 4], -0.3 + k * 0.08 + i * 0.12, 0.17 + i * 0.28, 0.05, false);
      return still(g);
    case "rocking_horse":
      add(g, sphere(0.2, 16, 12), m.wood, 0, 0.45, 0).scale.set(1.6, 0.8, 0.7);
      add(g, rb(0.14, 0.24, 0.14, 0.05), m.wood, 0.28, 0.6, 0);
      for (const z of [-0.14, 0.14]) add(g, new THREE.TorusGeometry(0.45, 0.02, 8, 24, Math.PI * 0.6), m.wood, 0, 0.47, z).rotation.z = Math.PI * 1.2;
      return still(g);
    case "nursing_chair":
      add(g, rb(0.7, 0.18, 0.7, 0.08), m.fabric, 0, 0.32, 0);
      add(g, rb(0.7, 0.6, 0.16, 0.08), m.fabric, 0, 0.62, -0.28);
      for (const x of [-0.32, 0.32]) add(g, rb(0.1, 0.25, 0.66, 0.05), m.fabric2, x, 0.45, 0);
      add(g, cyl(0.3, 0.3, 0.04, 24), m.metal, 0, 0.04, 0);
      return still(g);
    case "pouf":
      add(g, cyl(0.28, 0.3, 0.36, 24), m.fabric2, 0, 0.18, 0);
      return still(g);
  }
  return undefined;
}
