import { useState } from "react"
import type { LucideIcon } from "lucide-react"
import {
  ArrowLeft,
  BarChart3,
  Eye,
  EyeOff,
  Leaf,
  Lock,
  Shield,
} from "lucide-react"
import { Link } from "react-router-dom"
import { useI18n } from "../../context/I18nContext"
import { cn } from "@/lib/utils"

const inputClass =
  "auth-field-input min-h-[44px] min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted/55 focus-visible:ring-0 focus-visible:ring-offset-0"

interface AuthBoxFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string
  icon: LucideIcon
}

export function AuthBoxField({
  label,
  icon: Icon,
  className,
  id,
  ...props
}: AuthBoxFieldProps) {
  const inputId = id ?? label.toLowerCase().replace(/\s+/g, "-")

  return (
    <div>
      <label htmlFor={inputId} className="mb-1.5 block text-sm font-medium text-muted">
        {label}
      </label>
      <div className="flex items-center gap-3 rounded-lg border border-line bg-surface px-3.5 transition-all focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/15">
        <Icon size={18} strokeWidth={1.75} className="shrink-0 text-muted" aria-hidden />
        <input id={inputId} className={cn(inputClass, className)} {...props} />
      </div>
    </div>
  )
}

interface AuthPasswordFieldProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: string
}

export function AuthPasswordField({
  label,
  className,
  id,
  ...props
}: AuthPasswordFieldProps) {
  const [visible, setVisible] = useState(false)
  const inputId = id ?? label.toLowerCase().replace(/\s+/g, "-")

  return (
    <div>
      <label htmlFor={inputId} className="mb-1.5 block text-sm font-medium text-muted">
        {label}
      </label>
      <div className="flex items-center gap-3 rounded-lg border border-line bg-surface px-3.5 transition-all focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/15">
        <Lock size={18} strokeWidth={1.75} className="shrink-0 text-muted" aria-hidden />
        <input
          id={inputId}
          type={visible ? "text" : "password"}
          className={cn(inputClass, className)}
          {...props}
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-muted transition-colors hover:bg-canvas hover:text-foreground"
          aria-label={visible ? "Hide password" : "Show password"}
        >
          {visible ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
    </div>
  )
}

interface AuthCardProps {
  formTitle: string
  welcomeTitle: string
  welcomeSubtitle: string
  children: React.ReactNode
  footer: React.ReactNode
  backHomeHref?: string
  backHomeLabel?: string
}

const HIGHLIGHT_ICONS = [Leaf, BarChart3, Shield] as const

export function AuthCard({
  formTitle,
  welcomeTitle,
  welcomeSubtitle,
  children,
  footer,
  backHomeHref = "/",
  backHomeLabel,
}: AuthCardProps) {
  const { t } = useI18n()

  const highlights = [
    { title: t.auth.welcomeFeature1Title, text: t.auth.welcomeFeature1Text },
    { title: t.auth.welcomeFeature2Title, text: t.auth.welcomeFeature2Text },
    { title: t.auth.welcomeFeature3Title, text: t.auth.welcomeFeature3Text },
  ]

  return (
    <div className="flex min-h-screen items-center justify-center bg-canvas px-4 py-10">
      <div className="relative w-full max-w-[960px] overflow-hidden rounded-2xl border border-line bg-surface shadow-elevated animate-scale-in opacity-0">
        <div className="relative flex min-h-[600px] flex-col lg:min-h-[580px] lg:flex-row">
          <div className="relative z-10 flex w-full flex-col justify-center px-8 py-10 sm:px-10 lg:w-[50%] lg:py-12">
            <div className="mb-6 flex items-center gap-2.5 lg:hidden">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-sm font-bold text-white">
                N
              </span>
              <span className="text-lg font-bold text-foreground">
                NutriLife <span className="text-primary">AI</span>
              </span>
            </div>

            <h1 className="text-2xl font-bold text-foreground sm:text-[1.75rem]">{formTitle}</h1>

            <div className="mt-7">{children}</div>

            <div className="mt-6">{footer}</div>

            {backHomeLabel && (
              <Link
                to={backHomeHref}
                className="mt-6 inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground"
              >
                <ArrowLeft size={16} />
                {backHomeLabel}
              </Link>
            )}
          </div>

          <div
            className="relative flex flex-1 flex-col justify-center bg-gradient-to-br from-primary via-primary to-primary-dark px-8 py-10 text-white sm:px-10 lg:absolute lg:inset-y-0 lg:right-0 lg:w-[55%] lg:px-12 lg:py-12"
            style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 16% 100%)" }}
          >
            <div className="relative z-10 lg:pl-[14%]">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/70">
                NutriLife AI
              </p>
              <h2 className="mt-2 text-2xl font-bold uppercase leading-tight tracking-wide sm:text-3xl">
                {welcomeTitle}
              </h2>
              <p className="mt-2 text-sm text-white/85">{welcomeSubtitle}</p>

              <ul className="mt-8 space-y-5">
                {highlights.map((item, i) => {
                  const Icon = HIGHLIGHT_ICONS[i]
                  return (
                    <li key={item.title} className="flex gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15">
                        <Icon size={18} strokeWidth={1.75} />
                      </span>
                      <div>
                        <p className="text-sm font-semibold leading-snug">{item.title}</p>
                        <p className="mt-0.5 text-xs leading-relaxed text-white/75">{item.text}</p>
                      </div>
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export function AuthSubmitButton({
  children,
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="submit"
      className={cn(
        "mt-1 w-full rounded-full bg-primary py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-primary-dark active:scale-[0.99] disabled:pointer-events-none disabled:opacity-50",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}

/** @deprecated Use AuthBoxField */
export const AuthUnderlineField = AuthBoxField
