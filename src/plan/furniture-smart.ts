// More smart pieces (0.26): lights of every kind, a tower game console and its controller, a gaming PC, streaming
// box, smart display, sensors and small appliances. Built from the same soft blocks as furniture.ts: centred on the
// footprint at y = 0 (ceiling pieces hang down from y = 0), front facing +z, reacting to their linked device.
import * as THREE from "three";
import { add, cyl, emissive, glowSprite, rb, screenReact, smart, sphere, type Mats, type Piece } from "./furniture";
import type { HassEntity } from "../types";

/** A light: these parts glow in the bulb's colour and brightness, with a soft halo at `at`. */
function light(m: Mats, g: THREE.Group, glows: THREE.MeshStandardMaterial[], at: [number, number, number], size: number, intensity = 1.4): Piece {
  const halo = glowSprite(m, size);
  halo.position.set(...at);
  g.add(halo);
  return smart(g, { glows, sprites: [halo], intensity });
}

const shadeMat = () => emissive("#fbf6ec", 0.7);
/** Sensors light up while they detect (motion, door open, smoke…). */
const detecting = (s?: HassEntity) => s?.state === "on" || s?.state === "open" || s?.state === "detected";

export function buildSmart(type: string, m: Mats): Piece | undefined {
  const g = new THREE.Group();
  switch (type) {
    // ----- lights -----
    case "wall_sconce": {
      add(g, rb(0.1, 0.16, 0.03, 0.01), m.metal, 0, 0, -0.03);
      const s = shadeMat();
      add(g, new THREE.SphereGeometry(0.07, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), s, 0, 0.02, 0.03, false).rotation.x = Math.PI;
      return light(m, g, [s], [0, 0, 0.06], 0.6);
    }
    case "pendant_cluster": {
      const s = shadeMat();
      [[-0.18, -0.38], [0, -0.3], [0.18, -0.44]].forEach(([x, y]) => {
        add(g, cyl(0.004, 0.004, -y, 6), m.black, x, y / 2, 0, false);
        add(g, sphere(0.08, 20, 14), s, x, y - 0.07, 0, false);
      });
      add(g, cyl(0.26, 0.26, 0.02, 24), m.black, 0, -0.01, 0, false).scale.z = 0.3;
      return light(m, g, [s], [0, -0.45, 0], 1.3);
    }
    case "track_light": {
      add(g, rb(1.2, 0.03, 0.04, 0.01), m.black, 0, -0.02, 0, false);
      const s = shadeMat();
      for (const x of [-0.42, 0, 0.42]) {
        const head = add(g, cyl(0.035, 0.03, 0.12, 14), m.black, x, -0.09, 0.02, false);
        head.rotation.x = 0.5;
        add(g, cyl(0.028, 0.028, 0.005, 14), s, x, -0.14, 0.05, false).rotation.x = 0.5;
      }
      return light(m, g, [s], [0, -0.2, 0.1], 1.2);
    }
    case "led_panel": {
      add(g, rb(0.6, 0.02, 0.6, 0.008), m.white, 0, -0.01, 0, false);
      const s = shadeMat();
      add(g, new THREE.PlaneGeometry(0.56, 0.56).rotateX(Math.PI / 2), s, 0, -0.021, 0, false);
      return light(m, g, [s], [0, -0.1, 0], 1.6);
    }
    case "arc_lamp": {
      add(g, rb(0.3, 0.05, 0.3, 0.02), m.stone, 0, 0.025, -0.25);
      const curve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(0, 0.05, -0.25), new THREE.Vector3(0, 1.15, -0.25), new THREE.Vector3(0, 0.95, 0.35));
      add(g, new THREE.TubeGeometry(curve, 24, 0.012, 8), m.metal, 0, 0, 0, false);
      const s = shadeMat();
      add(g, new THREE.SphereGeometry(0.16, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), m.metal, 0, 0.93, 0.35, false);
      add(g, cyl(0.15, 0.15, 0.01, 24), s, 0, 0.92, 0.35, false);
      return light(m, g, [s], [0, 0.85, 0.35], 1.1);
    }
    case "globe_lamp": {
      add(g, cyl(0.06, 0.08, 0.04, 16), m.woodDark, 0, 0.02, 0);
      const s = shadeMat();
      add(g, sphere(0.12, 24, 16), s, 0, 0.16, 0);
      return light(m, g, [s], [0, 0.16, 0], 0.7);
    }
    case "light_bars": {
      const s = shadeMat();
      for (const x of [-0.22, 0.22]) {
        add(g, rb(0.05, 0.03, 0.05, 0.01), m.black, x, 0.015, 0);
        add(g, rb(0.05, 0.26, 0.04, 0.015), m.black, x, 0.16, -0.005);
        add(g, new THREE.PlaneGeometry(0.035, 0.24), s, x, 0.16, 0.016, false);
      }
      return light(m, g, [s], [0, 0.16, -0.1], 0.9, 2);
    }
    case "hex_panels": {
      const s = shadeMat();
      const hex = new THREE.CylinderGeometry(0.11, 0.11, 0.015, 6).rotateX(Math.PI / 2).rotateZ(Math.PI / 6);
      [[0, 0], [0.19, 0.11], [0.19, -0.11], [-0.19, 0.11], [0.38, 0]].forEach(([x, y]) => add(g, hex, s, x - 0.1, y, 0, false));
      return light(m, g, [s], [0.0, 0, 0.1], 1.2, 2);
    }
    case "neon_sign": {
      const s = shadeMat();
      const wave = new THREE.CatmullRomCurve3([-0.35, -0.2, 0, 0.2, 0.35].map((x, i) => new THREE.Vector3(x, i % 2 ? 0.07 : -0.07, 0)));
      add(g, new THREE.TubeGeometry(wave, 40, 0.012, 8), s, 0, 0, 0.02, false);
      add(g, rb(0.8, 0.26, 0.01, 0.01), m.glass, 0, 0, 0);
      return light(m, g, [s], [0, 0, 0.1], 1, 2.2);
    }

    // ----- gaming and media -----
    case "game_controller": {
      add(g, rb(0.15, 0.04, 0.09, 0.03), m.white, 0, 0.02, 0);
      for (const sx of [-1, 1]) add(g, sphere(0.032, 14, 10), m.white, sx * 0.055, 0.02, 0.03);
      const bar = emissive("#222222");
      add(g, new THREE.BoxGeometry(0.06, 0.004, 0.006), bar, 0, 0.041, -0.02, false);
      for (const sx of [-1, 1]) add(g, cyl(0.011, 0.011, 0.012, 10), m.black, sx * 0.03, 0.044, 0.01, false);
      return smart(g, { glows: [bar], color: "#3d7bff", intensity: 2 });
    }
    case "gaming_pc": {
      add(g, rb(0.22, 0.46, 0.45, 0.012), m.black, 0, 0.23, 0);
      const rgb = emissive("#222222");
      add(g, new THREE.PlaneGeometry(0.4, 0.38), m.glass, 0.111, 0.25, 0, false).rotation.y = Math.PI / 2;
      for (const y of [0.12, 0.25, 0.38]) add(g, new THREE.TorusGeometry(0.045, 0.008, 6, 20), rgb, 0, y, 0.226, false);
      add(g, new THREE.BoxGeometry(0.004, 0.36, 0.004), rgb, 0.1, 0.25, 0.2, false);
      return smart(g, {
        glows: [rgb],
        color: "#b45bff",
        intensity: 1.8,
        loop: (t) => rgb.emissive.setHSL((t * 0.08) % 1, 0.85, 0.55),
      });
    }
    case "streaming_box": {
      add(g, rb(0.1, 0.035, 0.1, 0.012), m.black, 0, 0.018, 0);
      const led = emissive("#222222");
      add(g, sphere(0.004, 8, 6), led, 0, 0.018, 0.051, false);
      return smart(g, { glows: [led], color: "#ffffff", intensity: 2 });
    }
    case "smart_display": {
      add(g, cyl(0.06, 0.07, 0.06, 18), m.fabric2, 0, 0.03, -0.03);
      add(g, rb(0.2, 0.13, 0.015, 0.008), m.white, 0, 0.1, 0.0).rotation.x = -0.25;
      const screen = emissive("#0b0b10", 0.25);
      const pane = add(g, new THREE.PlaneGeometry(0.18, 0.11), screen, 0, 0.1, 0.009, false);
      pane.rotation.x = -0.25;
      const glow = glowSprite(m, 0.35);
      glow.position.set(0, 0.1, 0.06);
      return screenReact(g, screen, glow, "#ffd9a6");
    }

    // ----- sensors and network -----
    case "motion_sensor":
    case "door_sensor": {
      const led = emissive("#222222");
      if (type === "motion_sensor") {
        add(g, rb(0.06, 0.06, 0.03, 0.01), m.white, 0, 0, -0.015);
        add(g, new THREE.SphereGeometry(0.025, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), led, 0, 0, 0.0, false).rotation.x = Math.PI / 2;
      } else {
        add(g, rb(0.03, 0.08, 0.02, 0.006), m.white, -0.025, 0, 0);
        add(g, rb(0.015, 0.06, 0.02, 0.005), m.white, 0.015, 0, 0);
        add(g, sphere(0.004, 8, 6), led, -0.025, 0.03, 0.011, false);
      }
      return smart(g, { glows: [led], color: "#ff7a45", intensity: 2.2, isOn: detecting });
    }
    case "mesh_node": {
      add(g, rb(0.11, 0.11, 0.11, 0.04), m.white, 0, 0.055, 0);
      const led = emissive("#222222");
      add(g, sphere(0.006, 8, 6), led, 0, 0.1, 0.05, false);
      return smart(g, { glows: [led], color: "#7dff9a", intensity: 2, isOn: (s) => !!s && s.state !== "unavailable" && s.state !== "off" });
    }

    // ----- small appliances -----
    case "air_fryer": {
      add(g, rb(0.28, 0.32, 0.3, 0.06), m.black, 0, 0.16, 0);
      add(g, rb(0.2, 0.12, 0.02, 0.02), m.black, 0, 0.12, 0.155);
      const panel = emissive("#222222");
      add(g, rb(0.1, 0.05, 0.01, 0.01), panel, 0, 0.27, 0.15, false);
      return smart(g, { glows: [panel], color: "#ff9a3c", intensity: 2 });
    }
    case "dehumidifier": {
      add(g, rb(0.32, 0.52, 0.22, 0.05), m.white, 0, 0.26, 0);
      add(g, rb(0.26, 0.02, 0.14, 0.01), m.metal, 0, 0.52, 0);
      const ring = emissive("#222222");
      add(g, new THREE.TorusGeometry(0.04, 0.006, 6, 24), ring, 0, 0.42, 0.111, false);
      return smart(g, { glows: [ring], color: "#5fc9ff", intensity: 2 });
    }
    case "smart_mirror": {
      add(g, rb(0.6, 0.8, 0.02, 0.06), m.glass, 0, 0, 0);
      const s = shadeMat();
      add(g, rb(0.62, 0.82, 0.01, 0.06), s, 0, 0, -0.012, false);
      return light(m, g, [s], [0, 0, -0.05], 1.2);
    }
    default:
      return undefined;
  }
}

/** The game console: a generic upright tower on a small round base, a thin light down its front while it's on. */
export function consoleTower(m: Mats): Piece {
  const g = new THREE.Group();
  const H = 0.36, D = 0.24;
  add(g, cyl(0.06, 0.065, 0.012, 24), m.black, 0, 0.006, 0);
  add(g, rb(0.1, H, D, 0.03), m.white, 0, 0.012 + H / 2, 0);
  add(g, rb(0.102, 0.03, D - 0.04, 0.01), m.metal, 0, 0.012 + H - 0.05, 0, false);
  const strip = emissive("#222222");
  add(g, new THREE.BoxGeometry(0.004, H - 0.08, 0.004), strip, 0, 0.012 + H / 2, D / 2 + 0.001, false);
  const halo = glowSprite(m, 0.4);
  halo.position.set(0, 0.2, 0.12);
  g.add(halo);
  return smart(g, { glows: [strip], sprites: [halo], color: "#4f8dff", intensity: 2.2 });
}
