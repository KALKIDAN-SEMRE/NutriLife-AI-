import { useState } from "react"
import { Link, Navigate, useNavigate } from "react-router-dom"
import { Mail } from "lucide-react"
import {
  AuthBoxField,
  AuthCard,
  AuthPasswordField,
  AuthSubmitButton,
} from "../components/ui/AuthCard"
import { useApp } from "../context/AppContext"
import { useI18n } from "../context/I18nContext"

export default function Login() {
  const navigate = useNavigate()
  const { t } = useI18n()
  const { login, isAuthenticated, isOnboarded } = useApp()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState<string | null>(null)

  if (isAuthenticated && isOnboarded) {
    return <Navigate to="/dashboard" replace />
  }
  if (isAuthenticated && !isOnboarded) {
    return <Navigate to="/onboarding" replace />
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    const err = login(email, password)
    if (err === "invalidCredentials") {
      setError(t.auth.invalidCredentials)
      return
    }

    try {
      const raw = window.localStorage.getItem("nutrilife_state_v2")
      const onboarded = raw ? Boolean(JSON.parse(raw).isOnboarded) : false
      navigate(onboarded ? "/dashboard" : "/onboarding")
    } catch {
      navigate("/onboarding")
    }
  }

  return (
    <AuthCard
      formTitle={t.nav.login}
      welcomeTitle={t.auth.loginTitle}
      welcomeSubtitle={t.auth.loginSubtitle}
      backHomeLabel={t.auth.backHome}
      footer={
        <p className="text-center text-sm text-muted lg:text-left">
          {t.auth.noAccount}{" "}
          <Link to="/signup" className="font-semibold text-primary hover:underline">
            {t.nav.signUp}
          </Link>
        </p>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <AuthBoxField
          label={t.auth.email}
          icon={Mail}
          type="email"
          placeholder={t.auth.emailPlaceholder}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          autoComplete="email"
        />
        <AuthPasswordField
          label={t.auth.password}
          placeholder={t.auth.passwordPlaceholder}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          autoComplete="current-password"
        />

        {error && (
          <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-error">{error}</p>
        )}

        <AuthSubmitButton>{t.auth.signIn}</AuthSubmitButton>
      </form>
    </AuthCard>
  )
}
