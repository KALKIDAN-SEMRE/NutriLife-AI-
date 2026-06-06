import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react"
import {
  DEFAULT_LOCALE,
  LOCALES,
  isLocaleCode,
  type LocaleCode,
  type Translations,
} from "../locales"

const LANG_KEY = "nutrilife_lang"

interface I18nContextValue {
  locale: LocaleCode
  setLocale: (locale: LocaleCode) => void
  t: Translations
  format: (template: string, vars?: Record<string, string | number>) => string
}

const I18nContext = createContext<I18nContextValue | undefined>(undefined)

function loadLocale(): LocaleCode {
  if (typeof window === "undefined") return DEFAULT_LOCALE
  try {
    const stored = window.localStorage.getItem(LANG_KEY)
    if (stored && isLocaleCode(stored)) return stored
  } catch {
    /* ignore */
  }
  return DEFAULT_LOCALE
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<LocaleCode>(loadLocale)

  const setLocale = useCallback((next: LocaleCode) => {
    setLocaleState(next)
    try {
      window.localStorage.setItem(LANG_KEY, next)
    } catch {
      /* ignore */
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = locale === "am" ? "am" : locale === "om" ? "om" : "en"
  }, [locale])

  const t = LOCALES[locale]

  const format = useCallback(
    (template: string, vars?: Record<string, string | number>) => {
      if (!vars) return template
      return Object.entries(vars).reduce(
        (str, [key, val]) => str.split(`{${key}}`).join(String(val)),
        template,
      )
    },
    [],
  )

  const value = useMemo(
    () => ({ locale, setLocale, t, format }),
    [locale, setLocale, t, format],
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error("useI18n must be used within I18nProvider")
  return ctx
}
