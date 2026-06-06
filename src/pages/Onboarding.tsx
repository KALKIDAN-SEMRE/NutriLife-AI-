import { useMemo, useState } from "react"
import { useNavigate } from "react-router-dom"
import { ArrowRight, ArrowLeft, Check } from "lucide-react"
import Button from "../components/ui/Button"
import { Card, CardContent } from "../components/ui/Card"
import { InputField } from "../components/ui/Input"
import { useApp, type UserProfile } from "../context/AppContext"
import { useI18n } from "../context/I18nContext"
import {
  getConditionsForGender,
  normalizeConditions,
  type ConditionId,
} from "../lib/health-conditions"
import type { FastingStatus, Gender, HealthGoal } from "../locales/types"
import { cn } from "@/lib/utils"
import { FadeIn } from "../components/ui/PageMotion"

const GOAL_IDS: HealthGoal[] = [
  "weight_loss",
  "weight_gain",
  "muscle_building",
  "maintenance",
]

const FASTING_OPTIONS: FastingStatus[] = ["fasting", "non-fasting"]

export default function Onboarding() {
  const navigate = useNavigate()
  const { t } = useI18n()
  const { userProfile, setUserProfile, setIsOnboarded } = useApp()

  const [step, setStep] = useState(0)
  const [form, setForm] = useState<UserProfile>(userProfile)
  const [genderError, setGenderError] = useState(false)

  const totalSteps = 3

  const availableConditions = useMemo(
    () => getConditionsForGender(form.gender),
    [form.gender],
  )

  const toggleCondition = (c: ConditionId) => {
    setForm((prev) => {
      if (c === "none") return { ...prev, conditions: ["none"] }
      const without = prev.conditions.filter((x) => x !== "none")
      return without.includes(c)
        ? { ...prev, conditions: without.filter((x) => x !== c) }
        : { ...prev, conditions: [...without, c] }
    })
  }

  const setGender = (gender: Gender) => {
    setGenderError(false)
    setForm((prev) => ({
      ...prev,
      gender,
      conditions: normalizeConditions(prev.conditions, gender),
    }))
  }

  const nextStep = () => {
    if (step === 0 && !form.gender) {
      setGenderError(true)
      return
    }
    setStep(step + 1)
  }

  const finish = () => {
    if (!form.gender) {
      setGenderError(true)
      setStep(0)
      return
    }
    setUserProfile(form as UserProfile & { gender: Gender })
    setIsOnboarded(true)
    navigate("/dashboard")
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-canvas px-4 py-10 animate-fade-in">
      <FadeIn className="w-full max-w-lg">
      <Card className="animate-scale-in">
        <CardContent>
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-muted">
              Step {step + 1} of {totalSteps}
            </p>
            <p className="text-xs font-semibold text-primary">
              {Math.round(((step + 1) / totalSteps) * 100)}%
            </p>
          </div>
          <div className="mt-3 flex gap-1.5">
            {Array.from({ length: totalSteps }).map((_, i) => (
              <div
                key={i}
                className={cn(
                  "h-1.5 flex-1 rounded-full transition-colors",
                  i <= step ? "bg-primary" : "bg-line",
                )}
              />
            ))}
          </div>

          {step === 0 && (
            <div key="step-0" className="mt-8 animate-fade-up opacity-0">
              <h1 className="text-heading text-foreground">{t.onboarding.stepBasics}</h1>
              <p className="mt-1 text-sm text-muted">{t.onboarding.stepBasicsSub}</p>

              <div className="mt-6 space-y-4">
                <InputField
                  label={t.onboarding.name}
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder={t.onboarding.namePlaceholder}
                />

                <div>
                  <span className="nutri-label">{t.onboarding.gender}</span>
                  <div className="flex gap-3">
                    {(["male", "female"] as const).map((g) => (
                      <button
                        key={g}
                        type="button"
                        onClick={() => setGender(g)}
                        className={cn(
                          "flex-1 rounded-xl border px-4 py-3 text-sm font-medium transition-colors",
                          form.gender === g
                            ? "border-primary bg-primary-light text-primary"
                            : "border-line text-muted hover:border-primary/40",
                        )}
                      >
                        {g === "male" ? t.onboarding.male : t.onboarding.female}
                      </button>
                    ))}
                  </div>
                  {genderError && (
                    <p className="mt-2 text-xs text-error">{t.onboarding.genderRequired}</p>
                  )}
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <InputField
                    label={t.onboarding.age}
                    type="number"
                    value={form.age}
                    onChange={(e) => setForm({ ...form, age: Number(e.target.value) })}
                  />
                  <InputField
                    label={t.onboarding.weight}
                    type="number"
                    value={form.weight}
                    onChange={(e) => setForm({ ...form, weight: Number(e.target.value) })}
                  />
                  <InputField
                    label={t.onboarding.height}
                    type="number"
                    value={form.height}
                    onChange={(e) => setForm({ ...form, height: Number(e.target.value) })}
                  />
                </div>
              </div>
            </div>
          )}

          {step === 1 && (
            <div key="step-1" className="mt-8 animate-fade-up opacity-0">
              <h1 className="text-heading text-foreground">{t.onboarding.stepHealth}</h1>
              <p className="mt-1 text-sm text-muted">{t.onboarding.stepHealthSub}</p>

              <div className="mt-6 grid grid-cols-2 gap-2.5">
                {availableConditions.map((c) => {
                  const active = form.conditions.includes(c)
                  return (
                    <button
                      key={c}
                      type="button"
                      onClick={() => toggleCondition(c)}
                      className={cn(
                        "flex items-center justify-between rounded-xl border px-3 py-2.5 text-left text-sm font-medium transition-colors",
                        active
                          ? "border-primary bg-primary-light text-primary"
                          : "border-line text-muted hover:border-primary/40",
                      )}
                    >
                      <span className="line-clamp-2">{t.conditions[c]}</span>
                      {active && <Check size={16} className="shrink-0" />}
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          {step === 2 && (
            <div key="step-2" className="mt-8 animate-fade-up opacity-0">
              <h1 className="text-heading text-foreground">{t.onboarding.stepPreferences}</h1>
              <p className="mt-1 text-sm text-muted">{t.onboarding.stepPreferencesSub}</p>

              <div className="mt-6 space-y-5">
                <div>
                  <span className="nutri-label">{t.onboarding.fastingStatus}</span>
                  <div className="flex flex-wrap gap-2">
                    {FASTING_OPTIONS.map((f) => (
                      <Pill
                        key={f}
                        active={form.fastingType === f}
                        onClick={() => setForm({ ...form, fastingType: f })}
                      >
                        {f === "fasting" ? t.onboarding.fasting : t.onboarding.nonFasting}
                      </Pill>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="nutri-label">{t.onboarding.goal}</span>
                  <div className="flex flex-wrap gap-2">
                    {GOAL_IDS.map((g) => (
                      <Pill
                        key={g}
                        active={form.goal === g}
                        onClick={() => setForm({ ...form, goal: g })}
                      >
                        {t.goals[g]}
                      </Pill>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="mt-10 flex items-center justify-between gap-4">
            <Button
              type="button"
              variant="ghost"
              onClick={() => (step === 0 ? navigate("/") : setStep(step - 1))}
            >
              <ArrowLeft size={16} /> {t.onboarding.back}
            </Button>

            {step < totalSteps - 1 ? (
              <Button type="button" onClick={nextStep}>
                {t.onboarding.continue} <ArrowRight size={16} />
              </Button>
            ) : (
              <Button type="button" onClick={finish}>
                {t.onboarding.finish} <Check size={16} />
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
      </FadeIn>
    </div>
  )
}

function Pill({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
        active
          ? "border-primary bg-primary text-white"
          : "border-line text-muted hover:border-primary/40",
      )}
    >
      {children}
    </button>
  )
}
