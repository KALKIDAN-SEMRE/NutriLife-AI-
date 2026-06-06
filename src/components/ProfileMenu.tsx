import { useEffect, useRef, useState } from "react"
import { Link } from "react-router-dom"
import { LogOut, UserPen } from "lucide-react"
import { useApp } from "../context/AppContext"
import { useI18n } from "../context/I18nContext"
import { cn } from "@/lib/utils"

export default function ProfileMenu() {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const { authUser, logout } = useApp()
  const { t } = useI18n()

  const initial = authUser?.name?.charAt(0)?.toUpperCase() ?? "?"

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
          "flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-semibold text-white transition-shadow",
          open && "ring-2 ring-primary/30 ring-offset-2 ring-offset-surface",
        )}
        aria-label={authUser?.name ?? t.nav.editProfile}
        aria-expanded={open}
        aria-haspopup="menu"
      >
        {initial}
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 top-full z-50 mt-2 min-w-[11.5rem] overflow-hidden rounded-xl border border-line bg-surface py-1 shadow-elevated"
        >
          {authUser?.name && (
            <p className="truncate border-b border-line px-4 py-2.5 text-xs font-medium text-muted">
              {authUser.name}
            </p>
          )}
          <Link
            to="/onboarding"
            role="menuitem"
            onClick={() => setOpen(false)}
            className="flex w-full items-center gap-2.5 px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-canvas"
          >
            <UserPen size={16} className="shrink-0 text-primary" />
            {t.nav.editProfile}
          </Link>
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              logout()
              setOpen(false)
            }}
            className="flex w-full items-center gap-2.5 px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-canvas"
          >
            <LogOut size={16} className="shrink-0 text-muted" />
            {t.nav.logout}
          </button>
        </div>
      )}
    </div>
  )
}
