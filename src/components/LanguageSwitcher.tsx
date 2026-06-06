import { useEffect, useRef, useState } from "react"
import { Globe, Check } from "lucide-react"
import { useI18n } from "../context/I18nContext"
import type { LocaleCode } from "../locales"
import { cn } from "@/lib/utils"

const OPTIONS: { code: LocaleCode; labelKey: "en" | "am" | "om" }[] = [
  { code: "en", labelKey: "en" },
  { code: "am", labelKey: "am" },
  { code: "om", labelKey: "om" },
]

export default function LanguageSwitcher() {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const { locale, setLocale, t } = useI18n()

  useEffect(() => {
    if (!open) return
    const close = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener("mousedown", close)
    return () => document.removeEventListener("mousedown", close)
  }, [open])

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={cn(
          "flex h-9 w-9 items-center justify-center rounded-lg transition-colors",
          open
            ? "bg-primary-light text-primary"
            : "text-muted hover:bg-canvas hover:text-foreground",
        )}
        aria-label={t.language.label}
        aria-expanded={open}
        aria-haspopup="listbox"
      >
        <Globe size={18} />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={t.language.label}
          className="absolute right-0 top-full z-50 mt-2 min-w-[11rem] overflow-hidden rounded-xl border border-line bg-surface py-1 shadow-elevated"
        >
          {OPTIONS.map(({ code, labelKey }) => (
            <button
              key={code}
              type="button"
              role="option"
              aria-selected={locale === code}
              onClick={() => {
                setLocale(code)
                setOpen(false)
              }}
              className={cn(
                "flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-sm font-medium transition-colors",
                locale === code
                  ? "bg-primary-light text-primary"
                  : "text-muted hover:bg-canvas hover:text-foreground",
              )}
            >
              {t.language[labelKey]}
              {locale === code && <Check size={16} className="shrink-0" />}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
