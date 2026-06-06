import {
  Flame,
  Beef,
  Wheat,
  Droplet,
  HeartPulse,
  Activity,
  Plus,
  Sparkles,
  Clock,
  TrendingUp,
} from "lucide-react"
import Button, { ButtonLink } from "../components/ui/Button"
import { Card, CardContent, CardTitle } from "../components/ui/Card"
import PageHeader from "../components/ui/PageHeader"
import { FadeIn } from "../components/ui/PageMotion"
import { useApp } from "../context/AppContext"
import { useI18n } from "../context/I18nContext"
import { sumMeals, calorieTarget, bmi } from "../lib/nutrition"
import { cn } from "@/lib/utils"

export default function Dashboard() {
  const { userProfile, loggedMeals } = useApp()
  const { t, format } = useI18n()
  const totals = sumMeals(loggedMeals)
  const target = calorieTarget(userProfile)
  const pct = Math.min(100, Math.round((totals.calories / target) * 100))
  const userBmi = bmi(userProfile)
  const remaining = Math.max(0, target - totals.calories)

  const primaryCondition =
    userProfile.conditions.find((c) => c !== "none") ?? null

  const conditionLabels = userProfile.conditions
    .filter((c) => c !== "none")
    .map((c) => t.conditions[c] ?? c)
    .join(", ")

  const tip =
    (primaryCondition && t.dashboard.tips[primaryCondition]) ||
    t.dashboard.tipDefault

  const fastingDesc =
    userProfile.fastingType === "fasting"
      ? t.dashboard.fastingDesc
      : t.dashboard.nonFastingDesc

  const macros = [
    {
      label: t.dashboard.protein,
      value: totals.protein,
      unit: "g",
      icon: Beef,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      label: t.dashboard.carbs,
      value: totals.carbs,
      unit: "g",
      icon: Wheat,
      color: "text-warning",
      bg: "bg-amber-50",
    },
    {
      label: t.dashboard.fat,
      value: totals.fat,
      unit: "g",
      icon: Droplet,
      color: "text-primary",
      bg: "bg-primary-light",
    },
  ]

  return (
    <div className="page-container animate-fade-in">
      <FadeIn>
        <PageHeader
          eyebrow={t.dashboard.welcome}
          title={userProfile.name}
          actions={
            <ButtonLink to="/log">
              <Plus size={16} /> {t.dashboard.logMeal}
            </ButtonLink>
          }
        />
      </FadeIn>

      <FadeIn delay={80} className="mt-8 grid gap-5 lg:grid-cols-12">
        {/* Calorie overview */}
        <Card className="lg:col-span-4">
          <CardContent>
            <CardTitle>{t.dashboard.todayEnergy}</CardTitle>
            <CalorieRing
              pct={pct}
              consumed={totals.calories}
              ofLabel={format(t.dashboard.ofKcal, { target })}
            />
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-primary-light p-3">
                <p className="text-xs font-medium text-muted">{t.dashboard.kcalRemaining}</p>
                <p className="text-xl font-bold text-primary">{remaining}</p>
              </div>
              <div className="rounded-xl bg-canvas p-3">
                <p className="text-xs font-medium text-muted">{t.dashboard.dailyTarget}</p>
                <p className="text-xl font-bold text-foreground">{target}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Macros + stats */}
        <div className="flex flex-col gap-5 lg:col-span-8">
          <div className="grid gap-4 sm:grid-cols-3">
            {macros.map((m) => (
              <Card key={m.label}>
                <CardContent className="!p-4">
                  <span
                    className={cn(
                      "flex h-9 w-9 items-center justify-center rounded-lg",
                      m.bg,
                      m.color,
                    )}
                  >
                    <m.icon size={18} />
                  </span>
                  <p className="mt-3 text-2xl font-bold text-foreground">
                    {m.value}
                    <span className="text-sm font-medium text-muted">{m.unit}</span>
                  </p>
                  <p className="text-sm font-medium text-muted">{m.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <StatCard icon={Flame} label={t.dashboard.dailyTarget} value={`${target} ${t.common.kcal}`} />
            <StatCard icon={Activity} label={t.dashboard.bmi} value={`${userBmi}`} />
            <StatCard
              icon={HeartPulse}
              label={t.dashboard.conditions}
              value={conditionLabels || t.dashboard.none}
            />
          </div>
        </div>
      </FadeIn>

      <FadeIn delay={160} className="mt-5 grid gap-5 lg:grid-cols-3">
        <Card className="border-primary/20 bg-primary-light/30 lg:col-span-2">
          <CardContent className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-white">
                <Sparkles size={20} />
              </span>
              <div>
                <h3 className="text-subheading text-foreground">
                  {primaryCondition
                    ? format(t.dashboard.tipFor, {
                        condition: t.conditions[primaryCondition],
                      })
                    : format(t.dashboard.tipFor, { condition: userProfile.name })}
                </h3>
                <p className="mt-1 max-w-lg text-sm leading-relaxed text-muted">{tip}</p>
              </div>
            </div>
            <ButtonLink to="/recipes" variant="secondary" className="shrink-0">
              <TrendingUp size={16} /> {t.dashboard.getRecipes}
            </ButtonLink>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-light text-primary">
              <Clock size={18} />
            </span>
            <h3 className="mt-3 text-subheading text-foreground">{t.dashboard.fastingPlan}</h3>
            <p className="text-sm font-semibold text-primary">
              {userProfile.fastingType === "fasting"
                ? t.onboarding.fasting
                : t.onboarding.nonFasting}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted">{fastingDesc}</p>
          </CardContent>
        </Card>
      </FadeIn>
    </div>
  )
}

function CalorieRing({
  pct,
  consumed,
  ofLabel,
}: {
  pct: number
  consumed: number
  target: number
  ofLabel: string
}) {
  const r = 64
  const c = 2 * Math.PI * r
  const offset = c - (pct / 100) * c
  return (
    <div className="relative mx-auto mt-5 h-44 w-44">
      <svg viewBox="0 0 160 160" className="h-full w-full -rotate-90">
        <circle cx="80" cy="80" r={r} fill="none" stroke="#E5E7EB" strokeWidth="12" />
        <circle
          cx="80"
          cy="80"
          r={r}
          fill="none"
          stroke="#2E7D32"
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
          className="transition-all duration-700"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-bold text-foreground">{consumed}</span>
        <span className="text-xs text-muted">{ofLabel}</span>
        <span className="mt-1 rounded-full bg-primary-light px-2 py-0.5 text-xs font-semibold text-primary">
          {pct}%
        </span>
      </div>
    </div>
  )
}

function StatCard({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Flame
  label: string
  value: string
}) {
  return (
    <Card>
      <CardContent className="!p-4">
        <div className="flex items-center gap-2 text-muted">
          <Icon size={15} />
          <span className="text-xs font-medium uppercase tracking-wide">{label}</span>
        </div>
        <p className="mt-2 text-sm font-semibold leading-snug text-foreground">{value}</p>
      </CardContent>
    </Card>
  )
}
