// The floor types a room can have. Plain data (no three.js), so the plan's room bar can show swatches without
// loading the 3D engine; floor-textures.ts draws them.

export type FinishId = "oak" | "oak_light" | "walnut" | "herringbone" | "tile" | "marble" | "concrete" | "carpet";
/** Older plans (and scans) say "wood": that's oak. */
export type Finish = FinishId | "wood";

export type Pattern = "planks" | "herringbone" | "tiles" | "marble" | "concrete" | "carpet";

export interface FinishSpec {
  id: FinishId;
  name: { en: string; ar: string };
  pattern: Pattern;
  /** Metres of floor one texture covers. */
  metres: number;
  /** Floor colour in light themes; dark themes use a darker shade of it. */
  color: string;
  roughness: number;
}

export const FINISHES: FinishSpec[] = [
  { id: "oak", name: { en: "Oak", ar: "سنديان" }, pattern: "planks", metres: 2.4, color: "#c9a37b", roughness: 0.75 },
  { id: "oak_light", name: { en: "Light oak", ar: "خشب فاتح" }, pattern: "planks", metres: 2.4, color: "#dfc7a6", roughness: 0.75 },
  { id: "walnut", name: { en: "Walnut", ar: "جوز غامق" }, pattern: "planks", metres: 2.4, color: "#7b583b", roughness: 0.7 },
  { id: "herringbone", name: { en: "Herringbone", ar: "باركيه سمكة" }, pattern: "herringbone", metres: 1.6, color: "#bf9670", roughness: 0.7 },
  { id: "tile", name: { en: "Stone tiles", ar: "بلاط حجر" }, pattern: "tiles", metres: 1.2, color: "#e4e0d9", roughness: 0.55 },
  { id: "marble", name: { en: "Marble", ar: "رخام" }, pattern: "marble", metres: 2.4, color: "#efece8", roughness: 0.22 },
  { id: "concrete", name: { en: "Polished concrete", ar: "باطون مصقول" }, pattern: "concrete", metres: 3, color: "#a8a5a0", roughness: 0.6 },
  { id: "carpet", name: { en: "Carpet", ar: "موكيت" }, pattern: "carpet", metres: 1, color: "#b4aa9d", roughness: 0.98 },
];

const WET = /kitchen|bath|wc|toilet|laundry|shower|hall|entrance|corridor|balcony|terrace|garage|مطبخ|حمام|تواليت|ممر|مدخل|هول|بلكون|تراس|كراج/i;

/** A room's floor: what was picked for it, else tiles where water and shoes are and oak elsewhere. */
export function finishOf(finish: string | undefined, area = ""): FinishSpec {
  const id = finish === "wood" ? "oak" : finish;
  return FINISHES.find((f) => f.id === id) ?? FINISHES.find((f) => f.id === (WET.test(area) ? "tile" : "oak"))!;
}
