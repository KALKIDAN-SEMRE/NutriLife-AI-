import type { LocaleCode, Translations } from "./types"
import en from "./en"
import am from "./am"
import om from "./om"

export const LOCALES: Record<LocaleCode, Translations> = { en, am, om }

export const DEFAULT_LOCALE: LocaleCode = "en"

export function isLocaleCode(value: string): value is LocaleCode {
  return value === "en" || value === "am" || value === "om"
}

export type { LocaleCode, Translations, Gender, FastingStatus, HealthGoal } from "./types"
