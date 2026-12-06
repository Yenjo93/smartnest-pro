// Robot vacuums report their modes as raw words ("balanced", "vac_and_mop", "max_plus"). These give them short
// names in the family's language, and name each mode setting by what it does instead of the integration's long
// entity name ("Roborock Qrevo Edge Series Mop intensity").
import type { Lang } from "../types";

const AR: Record<string, string> = {
  off: "إيقاف",
  quiet: "هادي",
  silent: "صامت",
  gentle: "لطيف",
  low: "خفيف",
  mild: "خفيف",
  balanced: "متوازن",
  standard: "عادي",
  medium: "متوسط",
  moderate: "متوسط",
  normal: "عادي",
  high: "عالي",
  strong: "قوي",
  turbo: "قوي",
  intense: "مكثّف",
  max: "أقصى",
  max_plus: "أقصى +",
  extreme: "أقصى",
  deep: "عميق",
  deep_plus: "عميق +",
  fast: "سريع",
  smart_mode: "ذكي",
  smart: "ذكي",
  auto: "تلقائي",
  custom: "مخصّص",
  custom_water_flow: "مي مخصّصة",
  vacuum: "شفط",
  sweep: "شفط",
  vac_and_mop: "شفط ومسح",
  vacuum_and_mop: "شفط ومسح",
  sweep_and_mop: "شفط ومسح",
  mop: "مسح",
  mop_only: "مسح",
  mop_after_vacuum: "شفط وبعدين مسح",
};

const EN: Record<string, string> = {
  vac_and_mop: "Vacuum & mop",
  vacuum_and_mop: "Vacuum & mop",
  sweep_and_mop: "Vacuum & mop",
  max_plus: "Max+",
  deep_plus: "Deep+",
  smart_mode: "Smart",
  custom_water_flow: "Custom water",
};

const key = (raw: string) => raw.trim().toLowerCase().replace(/[\s-]+/g, "_");

/** A mode's display name: translated when known, else the raw word tidied up ("max_plus" → "Max plus"). */
export function modeName(raw: string, lang: Lang): string {
  const k = key(raw);
  const known = lang === "ar" ? AR[k] : EN[k];
  if (known) return known;
  const words = raw.replace(/_/g, " ").trim();
  return words.charAt(0).toUpperCase() + words.slice(1);
}

/** What a robot's select setting is for, from its entity id or name. */
export type RobotSetting = "cleaning_mode" | "water" | "mop_mode" | "other";

export function settingKind(entityId: string, name = ""): RobotSetting {
  const s = `${entityId} ${name}`.toLowerCase();
  if (/clean(ing)?_?\s?mode|clean_type|work_mode/.test(s)) return "cleaning_mode";
  if (/mop_?\s?intensity|water|scrub_intensity|mop_level/.test(s)) return "water";
  if (/mop_?\s?mode|mop_route|route/.test(s)) return "mop_mode";
  return "other";
}
