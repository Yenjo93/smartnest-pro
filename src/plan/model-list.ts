// Which catalog types have a real 3D model, and how to fit it. Plain data (no three.js) so tests can read it.
// Models are CC0 (public domain) from Poly Haven (https://polyhaven.com), resized and compressed for the plan.

export interface ModelSpec {
  /** File under frontend/models/. */
  file: string;
  /** Degrees to turn the model so its front faces +z (the catalog's front). */
  turn?: number;
  /** Where it came from, for the credits. */
  source: string;
}

const PH = "Poly Haven (CC0)";
const ph = (file: string, turn = 0): ModelSpec => ({ file: `${file}.glb`, turn, source: PH });

export const MODEL_FILES: Record<string, ModelSpec> = {
  sofa: ph("sofa_03"),
  loveseat: ph("sofa_02"),
  armchair: ph("modern_arm_chair_01"),
  coffee_table: ph("modern_coffee_table_01", 90),
  side_table: ph("side_table_01"),
  nightstand: ph("side_table_01"),
  sideboard: ph("modern_wooden_cabinet"),
  tv_stand: ph("modern_wooden_cabinet"),
  plant: ph("potted_plant_02"),
  chair: ph("dining_chair_02"),
  dining_table: ph("dining_table"),
  desk_lamp: ph("desk_lamp_arm_01"),
};

export const hasModel = (type: string): boolean => Object.prototype.hasOwnProperty.call(MODEL_FILES, type);
