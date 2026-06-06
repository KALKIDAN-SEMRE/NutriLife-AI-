import { useState } from "react"
import { Link, NavLink } from "react-router-dom"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { useApp } from "../context/AppContext"
import { useI18n } from "../context/I18nContext"
import LanguageSwitcher from "./LanguageSwitcher"
import ProfileMenu from "./ProfileMenu"

const links = [
  { to: "/dashboard", key: "dashboard" as const },
  { to: "/recipes", key: "recipes" as const },
  { to: "/log", key: "log" as const },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { isAuthenticated, isOnboarded } = useApp()
  const { t } = useI18n()
  const homeTo = isAuthenticated ? (isOnboarded ? "/dashboard" : "/onboarding") : "/"

  return (
    <header className="sticky top-0 z-40 w-full border-b border-line bg-surface/95 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link to={homeTo} className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-sm font-bold text-white">
            N
          </span>
          <span className="text-lg font-bold tracking-tight text-foreground">
            NutriLife <span className="text-primary">AI</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {isAuthenticated &&
            links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  cn(
                    "rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-primary-light text-primary"
                      : "text-muted hover:bg-canvas hover:text-foreground",
                  )
                }
              >
                {t.nav[l.key]}
              </NavLink>
            ))}

          <div className="ml-2 flex items-center gap-1 border-l border-line pl-3">
            <LanguageSwitcher />
            {isAuthenticated ? (
              <ProfileMenu />
            ) : (
              <>
                <Link
                  to="/login"
                  className="rounded-lg px-3.5 py-2 text-sm font-medium text-muted transition-colors hover:bg-canvas hover:text-foreground"
                >
                  {t.nav.login}
                </Link>
                <Link
                  to="/signup"
                  className="rounded-lg bg-primary px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
                >
                  {t.nav.signUp}
                </Link>
              </>
            )}
          </div>
        </div>

        <div className="flex items-center gap-1 md:hidden">
          <LanguageSwitcher />
          {isAuthenticated && <ProfileMenu />}
          <button
            onClick={() => setOpen((o) => !o)}
            className="rounded-lg p-2 text-muted hover:bg-canvas hover:text-foreground"
            aria-label={t.nav.toggleMenu}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-line bg-surface px-4 pb-4 md:hidden">
          <div className="flex flex-col gap-0.5 pt-2">
            {isAuthenticated ? (
              links.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      "rounded-lg px-3 py-2.5 text-sm font-medium",
                      isActive
                        ? "bg-primary-light text-primary"
                        : "text-muted hover:bg-canvas",
                    )
                  }
                >
                  {t.nav[l.key]}
                </NavLink>
              ))
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-muted hover:bg-canvas"
                >
                  {t.nav.login}
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setOpen(false)}
                  className="rounded-lg bg-primary px-3 py-2.5 text-center text-sm font-semibold text-white"
                >
                  {t.nav.signUp}
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
