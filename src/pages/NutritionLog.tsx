import { useState } from "react"
import {
  Plus,
  Search,
  Trash2,
  Loader2,
  X,
  AlertCircle,
  Database,
} from "lucide-react"
import Button from "../components/ui/Button"
import { Card, CardContent } from "../components/ui/Card"
import PageHeader from "../components/ui/PageHeader"
import { FadeIn } from "../components/ui/PageMotion"
import { useApp, type LoggedMeal } from "../context/AppContext"
import { useI18n } from "../context/I18nContext"
import { sumMeals } from "../lib/nutrition"
import { searchFoods, isUsdaConfigured, type UsdaFood } from "../lib/usda"

export default function NutritionLog() {
  const { loggedMeals, addMeal, removeMeal } = useApp()
  const { t } = useI18n()
  const [modalOpen, setModalOpen] = useState(false)
  const totals = sumMeals(loggedMeals)

  return (
    <div className="page-container max-w-4xl animate-fade-in">
      <FadeIn>
        <PageHeader
          eyebrow={t.log.subtitle}
          title={t.log.title}
          actions={
            <Button onClick={() => setModalOpen(true)}>
              <Plus size={16} /> {t.log.addMeal}
            </Button>
          }
        />
      </FadeIn>

      <FadeIn delay={80} className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <TotalChip label={t.log.calories} value={`${totals.calories}`} unit={t.common.kcal} />
        <TotalChip label={t.log.protein} value={`${totals.protein}`} unit="g" />
        <TotalChip label={t.log.carbs} value={`${totals.carbs}`} unit="g" />
        <TotalChip label={t.log.fat} value={`${totals.fat}`} unit="g" />
      </FadeIn>

      <FadeIn delay={140}>
      <Card className="mt-6">
        <ul className="divide-y divide-line">
          {loggedMeals.length === 0 && (
            <li className="p-10 text-center text-sm text-muted">{t.log.empty}</li>
          )}
          {loggedMeals
            .slice()
            .sort((a, b) => a.time.localeCompare(b.time))
            .map((meal) => (
              <li
                key={meal.id}
                className="flex items-center gap-4 px-5 py-4 transition-colors hover:bg-canvas"
              >
                <span className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-xl bg-primary-light text-xs font-bold text-primary">
                  {meal.time}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold text-foreground">{meal.dishName}</p>
                  {meal.dishNameAm && meal.dishNameAm !== "—" && (
                    <p className="truncate text-sm text-muted">{meal.dishNameAm}</p>
                  )}
                </div>
                <div className="hidden gap-4 text-center sm:flex">
                  <Macro label="P" value={meal.protein} />
                  <Macro label="C" value={meal.carbs} />
                  <Macro label="F" value={meal.fat} />
                </div>
                <span className="w-16 shrink-0 text-right font-bold text-foreground">
                  {meal.calories}
                  <span className="block text-xs font-normal text-muted">{t.common.kcal}</span>
                </span>
                <button
                  onClick={() => removeMeal(meal.id)}
                  className="shrink-0 rounded-lg p-2 text-muted transition-colors hover:bg-red-50 hover:text-error"
                  aria-label={`Remove ${meal.dishName}`}
                >
                  <Trash2 size={16} />
                </button>
              </li>
            ))}
        </ul>
      </Card>
      </FadeIn>

      {modalOpen && (
        <AddMealModal
          onClose={() => setModalOpen(false)}
          onAdd={(meal) => {
            addMeal(meal)
            setModalOpen(false)
          }}
        />
      )}
    </div>
  )
}

function Macro({ label, value }: { label: string; value: number }) {
  return (
    <div className="w-9">
      <p className="text-sm font-bold text-foreground">{value}</p>
      <p className="text-xs text-muted">{label}</p>
    </div>
  )
}

function TotalChip({
  label,
  value,
  unit,
}: {
  label: string
  value: string
  unit: string
}) {
  return (
    <Card>
      <CardContent className="!p-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted">{label}</p>
        <p className="mt-1 text-xl font-bold text-foreground">
          {value}
          <span className="text-sm font-medium text-muted"> {unit}</span>
        </p>
      </CardContent>
    </Card>
  )
}

function AddMealModal({
  onClose,
  onAdd,
}: {
  onClose: () => void
  onAdd: (meal: LoggedMeal) => void
}) {
  const { t, format } = useI18n()
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<UsdaFood[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [selected, setSelected] = useState<UsdaFood | null>(null)
  const [localName, setLocalName] = useState("")
  const [time, setTime] = useState(
    new Date().toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
    }),
  )

  const runSearch = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!query.trim()) return
    setLoading(true)
    setError(null)
    setResults([])
    try {
      const foods = await searchFoods(query.trim())
      setResults(foods)
      if (foods.length === 0) setError(t.log.noResults)
    } catch (err) {
      setError(err instanceof Error ? err.message : t.common.error)
    } finally {
      setLoading(false)
    }
  }

  const confirm = () => {
    if (!selected) return
    onAdd({
      id: crypto.randomUUID(),
      dishName: selected.description,
      dishNameAm: localName || "—",
      time,
      calories: selected.calories,
      protein: selected.protein,
      carbs: selected.carbs,
      fat: selected.fat,
    })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-foreground/40 p-0 sm:items-center sm:p-4">
      <div className="flex max-h-[90vh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl border border-line bg-surface shadow-elevated sm:rounded-3xl">
        <div className="flex items-center justify-between border-b border-line px-6 py-4">
          <div>
            <h2 className="text-heading text-foreground">{t.log.modalTitle}</h2>
            <p className="flex items-center gap-1 text-xs text-muted">
              <Database size={12} /> {t.log.modalSubtitle}
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-2 text-muted hover:bg-canvas"
            aria-label={t.log.close}
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 pb-2 nutri-scroll">
          {!isUsdaConfigured() && (
            <div className="mb-3 flex items-start gap-2 rounded-xl bg-red-50 p-3 text-sm text-error">
              <AlertCircle size={16} className="mt-0.5 shrink-0" />
              <span>{t.log.usdaWarning}</span>
            </div>
          )}

          <form onSubmit={runSearch} className="flex gap-2">
            <div className="relative flex-1">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
              />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.log.searchPlaceholder}
                className="nutri-input pl-9"
              />
            </div>
            <Button type="submit" disabled={loading} size="sm">
              {loading ? <Loader2 size={16} className="animate-spin" /> : t.log.search}
            </Button>
          </form>

          {error && <p className="mt-3 text-sm text-error">{error}</p>}

          <ul className="mt-3 space-y-2">
            {results.map((food) => {
              const active = selected?.fdcId === food.fdcId
              return (
                <li key={food.fdcId}>
                  <button
                    onClick={() => setSelected(food)}
                    className={`w-full rounded-xl border p-3 text-left transition-colors ${
                      active
                        ? "border-primary bg-primary-light"
                        : "border-line hover:border-primary/40"
                    }`}
                  >
                    <p className="text-sm font-semibold text-foreground">{food.description}</p>
                    {food.brandName && (
                      <p className="text-xs text-muted">{food.brandName}</p>
                    )}
                    <p className="mt-1 text-xs text-muted">
                      {food.calories} {t.common.kcal} · P {food.protein}g · C {food.carbs}g · F{" "}
                      {food.fat}g <span className="text-muted/60">{t.log.per100g}</span>
                    </p>
                  </button>
                </li>
              )
            })}
          </ul>
        </div>

        {selected && (
          <div className="border-t border-line bg-canvas px-6 py-4">
            <div className="flex gap-3">
              <label className="flex-1">
                <span className="nutri-label">{t.log.amharicName}</span>
                <input
                  value={localName}
                  onChange={(e) => setLocalName(e.target.value)}
                  className="nutri-input"
                />
              </label>
              <label className="w-28">
                <span className="nutri-label">{t.log.time}</span>
                <input
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="nutri-input"
                />
              </label>
            </div>
            <Button onClick={confirm} fullWidth className="mt-3">
              {format(t.log.addToLog, { calories: selected.calories })}
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
