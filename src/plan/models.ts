// Real 3D models for furniture in the "realistic" plan look. Each catalog type can have one glTF model (.glb),
// shipped with the integration under frontend/models/. A model is loaded only when a plan uses it, once per screen,
// and fitted to the piece's catalog footprint: centred on it, standing on y = 0, front facing +z. Until it arrives
// (or if it fails) the soft procedural piece stays, so a plan never shows a hole.
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { item } from "./catalog";
import { MODEL_FILES, type ModelSpec } from "./model-list";

export { MODEL_FILES, hasModel } from "./model-list";

/** Where the integration serves frontend/models/; set from the panel's asset base. */
let base = "";
export function setModelBase(url: string) {
  base = url.replace(/\/$/, "");
}

const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
const cache = new Map<string, Promise<THREE.Object3D | undefined>>();

/** Turns a loaded model into one that matches the catalog: footprint w × d metres, on the floor, facing +z. */
export function fit(model: THREE.Object3D, spec: ModelSpec, w: number, d: number, h?: number): THREE.Group {
  const holder = new THREE.Group();
  const inner = new THREE.Group();
  inner.add(model);
  // The model's own front first, so its footprint lines up with the catalog's w (x) and d (z).
  inner.rotation.y = THREE.MathUtils.degToRad(spec.turn ?? 0);
  holder.add(inner);
  holder.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(holder);
  const size = box.getSize(new THREE.Vector3());
  if (size.x <= 0 || size.z <= 0 || size.y <= 0) return holder;
  // Fill the footprint without stretching it: the smaller of the two ratios. Height follows the plan's own piece
  // when given (the plan draws furniture lower than life, to match its short walls), else the same ratio.
  const s = Math.min(w / size.x, d / size.z);
  inner.scale.set(s, h && h > 0 ? h / size.y : s, s);
  holder.updateMatrixWorld(true);
  const fitted = new THREE.Box3().setFromObject(holder);
  const centre = fitted.getCenter(new THREE.Vector3());
  inner.position.set(-centre.x, -fitted.min.y, -centre.z);
  return holder;
}

function prepare(root: THREE.Object3D, shadows: boolean) {
  root.traverse((o) => {
    const m = o as THREE.Mesh;
    if (!m.isMesh) return;
    m.castShadow = shadows;
    m.receiveShadow = shadows;
    const mats = Array.isArray(m.material) ? m.material : [m.material];
    for (const mat of mats) {
      const std = mat as THREE.MeshStandardMaterial;
      if (std.isMeshStandardMaterial) std.envMapIntensity = 0.9;
    }
  });
}

/** The model for a catalog type, loaded once and shared; undefined when it has none or it failed to load. */
export function loadModel(type: string): Promise<THREE.Object3D | undefined> {
  const spec = MODEL_FILES[type];
  if (!spec || !base) return Promise.resolve(undefined);
  let p = cache.get(type);
  if (!p) {
    p = loader
      .loadAsync(`${base}/${spec.file}`)
      .then((gltf) => gltf.scene as THREE.Object3D)
      .catch(() => undefined);
    cache.set(type, p);
  }
  return p;
}

/** A fitted copy of a type's model, ready to stand in for the procedural piece. Copies share geometry and textures. */
export async function modelFor(type: string, shadows: boolean, height?: number, w?: number, d?: number): Promise<THREE.Group | undefined> {
  const spec = MODEL_FILES[type];
  const cat = item(type);
  const src = await loadModel(type);
  if (!spec || !cat || !src) return undefined;
  const copy = src.clone(true);
  prepare(copy, shadows);
  const g = fit(copy, spec, w ?? cat.w, d ?? cat.d, height);
  g.userData.realModel = type;
  return g;
}
