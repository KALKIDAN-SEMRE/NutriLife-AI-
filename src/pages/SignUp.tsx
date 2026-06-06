import { useState } from "react"
import { Link, Navigate, useNavigate } from "react-router-dom"
import { Mail, User } from "lucide-react"
import {
  AuthBoxField,
  AuthCard,
  AuthPasswordField,
  AuthSubmitButton,
} from "../components/ui/AuthCard"
import { useApp } from "../context/AppContext"
import { useI18n } from "../context/I18nContext"

export default function SignUp() {
  const navigate = useNavigate()
  const { t } = useI18n()
  const { signUp, isAuthenticated, isOnboarded } = useApp()

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirm, setConfirm] = useState("")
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

    if (password !== confirm) {
      setError(t.auth.passwordMismatch)
      return
    }

    const err = signUp(email, password, name)
    if (err === "emailTaken") {
      setError(t.auth.emailTaken)
      return
    }

    navigate("/onboarding")
  }

  return (
    <AuthCard
      formTitle={t.nav.signUp}
      welcomeTitle={t.auth.signUpTitle}
      welcomeSubtitle={t.auth.signUpSubtitle}
      backHomeLabel={t.auth.backHome}
      footer={
        <p className="text-center text-sm text-muted lg:text-left">
          {t.auth.haveAccount}{" "}
          <Link to="/login" className="font-semibold text-primary hover:underline">
            {t.auth.signIn}
          </Link>
        </p>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <AuthBoxField
          label={t.auth.name}
          icon={User}
          placeholder={t.auth.namePlaceholder}
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          autoComplete="name"
        />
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
          minLength={6}
          autoComplete="new-password"
        />
        <AuthPasswordField
          label={t.auth.confirmPassword}
          placeholder={t.auth.confirmPasswordPlaceholder}
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          required
          minLength={6}
          autoComplete="new-password"
        />

        {error && (
          <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-error">{error}</p>
        )}

        <AuthSubmitButton>{t.auth.createAccount}</AuthSubmitButton>
      </form>
    </AuthCard>
  )
}
