import type { Gender } from "../locales/types"

export const CONDITION_IDS = [
  "hypertension",
  "diabetes",
  "high_cholesterol",
  "anemia",
  "pregnancy",
  "breastfeeding",
  "none",
] as const

export type ConditionId = (typeof CONDITION_IDS)[number]

const FEMALE_ONLY: ConditionId[] = ["pregnancy", "breastfeeding"]

export function getConditionsForGender(gender: Gender | ""): ConditionId[] {
  if (gender === "male") {
    return CONDITION_IDS.filter((id) => !FEMALE_ONLY.includes(id))
  }
  return [...CONDITION_IDS]
}

export function normalizeConditions(
  conditions: string[],
  gender: Gender | "",
): ConditionId[] {
  const allowed = new Set(getConditionsForGender(gender))
  return conditions.filter((c): c is ConditionId =>
    allowed.has(c as ConditionId),
  )
}

/** Map legacy stored condition labels to stable IDs */
export function migrateConditionLabel(label: string): ConditionId | null {
  const map: Record<string, ConditionId> = {
    Hypertension: "hypertension",
    "Diabetes (Type 2)": "diabetes",
    "High Cholesterol": "high_cholesterol",
    Anemia: "anemia",
    Pregnancy: "pregnancy",
    Breastfeeding: "breastfeeding",
    None: "none",
    hypertension: "hypertension",
    diabetes: "diabetes",
    high_cholesterol: "high_cholesterol",
    anemia: "anemia",
    pregnancy: "pregnancy",
    breastfeeding: "breastfeeding",
    none: "none",
  }
  return map[label] ?? null
}

export function migrateFastingType(value: string): "fasting" | "non-fasting" {
  if (
    value === "fasting" ||
    value === "Orthodox (Tsome)" ||
    value === "Muslim (Ramadan)"
  ) {
    return "fasting"
  }
  return "non-fasting"
}

export function migrateGoal(value: string): string {
  const map: Record<string, string> = {
    "Lose weight": "weight_loss",
    "Maintain weight": "maintenance",
    "Gain weight": "weight_gain",
    "Build muscle": "muscle_building",
  }
  return map[value] ?? value
}
