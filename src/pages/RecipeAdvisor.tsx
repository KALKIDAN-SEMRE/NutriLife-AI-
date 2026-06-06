import { useMemo, useState } from "react"
import {
  Search,
  Leaf,
  Flame,
  X,
  SlidersHorizontal,
  ArrowRight,
  Database,
} from "lucide-react"
import { Link } from "react-router-dom"
import Badge from "../components/ui/Badge"
import Button, { ButtonLink } from "../components/ui/Button"
import { Card, CardContent } from "../components/ui/Card"
import FoodTypeVisual from "../components/ui/FoodTypeVisual"
import { FadeIn, StaggerItem } from "../components/ui/PageMotion"
import PageHeader from "../components/ui/PageHeader"
import { useApp } from "../context/AppContext"
import { useI18n } from "../context/I18nContext"
import {
  ETHIOPIAN_FOODS,
  EMPTY_FILTERS,
  filterFoods,
  countActiveFilters,
  type RecipeFilters,
} from "../lib/food-service"
import type { Food } from "../types/food"
import { cn } from "@/lib/utils"

type FilterGroup = {
  key: keyof Pick<
    RecipeFilters,
    | "mealTypes"
    | "dietTypes"
    | "healthGoals"
    | "healthConditions"
    | "cookingTimes"
    | "cuisines"
    | "fastingStatus"
    | "calorieRanges"
  >
  labelKey: keyof typeof import("../locales/en").default.recipes.filters
  options: { value: string; label: string }[]
}

const QUICK_FILTERS = [
  { id: "all", labelKey: "all" as const },
  { id: "fasting", fasting: true },
  { id: "meat", diet: "non-vegetarian" },
  { id: "vegetarian", diet: "vegetarian" },
  { id: "breakfast", meal: "breakfast" },
  { id: "beverage", meal: "beverage" },
]

export default function RecipeAdvisor() {
  const { userProfile } = useApp()
  const { t, format } = useI18n()
  const [filters, setFilters] = useState<RecipeFilters>({
    ...EMPTY_FILTERS,
    matchProfile: true,
  })
  const [showFilters, setShowFilters] = useState(false)
  const [quickFilter, setQuickFilter] = useState("all")

  const filterGroups: FilterGroup[] = useMemo(
    () => [
      {
        key: "mealTypes",
        labelKey: "mealType",
        options: Object.entries(t.recipes.mealTypes).map(([value, label]) => ({
          value,
          label,
        })),
      },
      {
        key: "dietTypes",
        labelKey: "dietType",
        options: Object.entries(t.recipes.dietTypes).map(([value, label]) => ({
          value,
          label,
        })),
      },
      {
        key: "healthGoals",
        labelKey: "healthGoals",
        options: Object.entries(t.goals).map(([value, label]) => ({
          value,
          label,
        })),
      },
      {
        key: "healthConditions",
        labelKey: "healthConditions",
        options: Object.entries(t.conditions)
          .filter(([k]) => k !== "none")
          .map(([value, label]) => ({ value, label })),
      },
      {
        key: "cookingTimes",
        labelKey: "cookingTime",
        options: Object.entries(t.recipes.cookingTimes).map(([value, label]) => ({
          value,
          label,
        })),
      },
      {
        key: "cuisines",
        labelKey: "cuisine",
        options: Object.entries(t.recipes.cuisines).map(([value, label]) => ({
          value,
          label,
        })),
      },
      {
        key: "fastingStatus",
        labelKey: "fastingStatus",
        options: [
          { value: "fasting", label: t.onboarding.fasting },
          { value: "non-fasting", label: t.onboarding.nonFasting },
        ],
      },
      {
        key: "calorieRanges",
        labelKey: "calories",
        options: Object.entries(t.recipes.calorieRanges).map(([value, label]) => ({
          value,
          label,
        })),
      },
    ],
    [t],
  )

  const effectiveFilters = useMemo(() => {
    const f = { ...filters }
    if (quickFilter === "fasting") f.fastingStatus = ["fasting"]
    else if (quickFilter === "meat") f.dietTypes = ["non-vegetarian"]
    else if (quickFilter === "vegetarian") f.dietTypes = ["vegetarian", "vegan"]
    else if (quickFilter === "breakfast") f.mealTypes = ["breakfast"]
    else if (quickFilter === "beverage") f.mealTypes = ["beverage"]
    return f
  }, [filters, quickFilter])

  const foods = useMemo(
    () => filterFoods(ETHIOPIAN_FOODS, effectiveFilters, userProfile),
    [effectiveFilters, userProfile],
  )

  const activeCount = countActiveFilters(filters)

  const toggleFilter = (key: FilterGroup["key"], value: string) => {
    setQuickFilter("all")
    setFilters((prev) => {
      const current = prev[key]
      const next = current.includes(value)
        ? current.filter((v) => v !== value)
        : [...current, value]
      return { ...prev, [key]: next }
    })
  }

  const clearAll = () => {
    setQuickFilter("all")
    setFilters({ ...EMPTY_FILTERS, search: filters.search, matchProfile: true })
  }

  const activeChips = filterGroups.flatMap((group) =>
    filters[group.key].map((value) => ({
      key: `${group.key}-${value}`,
      label: group.options.find((o) => o.value === value)?.label ?? value,
      onRemove: () => toggleFilter(group.key, value),
    })),
  )

  const quickLabels: Record<string, string> = {
    all: "All",
    fasting: t.recipes.fasting,
    meat: t.recipes.dietTypes["non-vegetarian"],
    vegetarian: t.recipes.dietTypes.vegetarian,
    breakfast: t.recipes.mealTypes.breakfast,
    beverage: t.recipes.mealTypes.beverage ?? "Beverage",
  }

  return (
    <div className="page-container animate-fade-in">
      <FadeIn>
        <PageHeader
          eyebrow={t.recipes.subtitle}
          title={t.recipes.title}
          description={format(t.recipes.curatedFor, { name: userProfile.name })}
        />
      </FadeIn>

      <FadeIn delay={80} className="mt-8 space-y-4">
        <div className="relative">
          <Search
            size={18}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
          />
          <input
            value={filters.search}
            onChange={(e) =>
              setFilters((prev) => ({ ...prev, search: e.target.value }))
            }
            placeholder={t.recipes.searchPlaceholder}
            className="nutri-input pl-10"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1 nutri-scroll">
          {QUICK_FILTERS.map((qf) => (
            <button
              key={qf.id}
              onClick={() => {
                setQuickFilter(qf.id)
                if (qf.id === "all") clearAll()
              }}
              className={cn(
                "shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                quickFilter === qf.id
                  ? "border-primary bg-primary text-white"
                  : "border-line bg-surface text-muted hover:border-primary/40",
              )}
            >
              {qf.id === "fasting" && <Leaf size={12} className="mr-1 inline" />}
              {quickLabels[qf.id]}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button
            variant={showFilters || activeCount > 0 ? "primary" : "secondary"}
            size="sm"
            onClick={() => setShowFilters((v) => !v)}
          >
            <SlidersHorizontal size={16} />
            {t.recipes.filtersLabel}
            {activeCount > 0 && (
              <span className="rounded-full bg-white/25 px-1.5 text-xs">{activeCount}</span>
            )}
          </Button>
          <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-muted">
            <input
              type="checkbox"
              checked={filters.matchProfile}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, matchProfile: e.target.checked }))
              }
              className="rounded border border-line text-primary focus:ring-primary/30"
            />
            {t.recipes.filters.matchProfile}
          </label>
        </div>

        {showFilters && (
          <Card>
            <CardContent>
              <div className="mb-4 flex justify-between">
                <h2 className="text-subheading text-foreground">{t.recipes.filtersLabel}</h2>
                {activeCount > 0 && (
                  <button
                    onClick={clearAll}
                    className="text-sm font-medium text-error hover:underline"
                  >
                    {t.recipes.clearAll}
                  </button>
                )}
              </div>
              <div className="space-y-5">
                {filterGroups.map((group) => (
                  <div key={group.key}>
                    <p className="nutri-label">{t.recipes.filters[group.labelKey]}</p>
                    <div className="flex flex-wrap gap-2">
                      {group.options.map((opt) => {
                        const active = filters[group.key].includes(opt.value)
                        return (
                          <button
                            key={opt.value}
                            onClick={() => toggleFilter(group.key, opt.value)}
                            className={cn(
                              "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                              active
                                ? "border-primary bg-primary-light text-primary"
                                : "border-line text-muted hover:border-primary/40",
                            )}
                          >
                            {opt.label}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {activeChips.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {activeChips.map((chip) => (
              <Badge key={chip.key} variant="primary">
                {chip.label}
                <button onClick={chip.onRemove} aria-label={t.recipes.clearAll}>
                  <X size={12} />
                </button>
              </Badge>
            ))}
          </div>
        )}
      </FadeIn>

      <FadeIn delay={120} className="mt-4 flex items-start gap-2 rounded-xl border border-line bg-primary-light/50 p-3 text-xs text-muted">
        <Database size={14} className="mt-0.5 shrink-0 text-primary" />
        <span>{t.foodDetail.ephiSource}</span>
      </FadeIn>

      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {foods.map((food, i) => (
          <StaggerItem key={food.id} index={i}>
            <FoodCard food={food} />
          </StaggerItem>
        ))}
        {foods.length === 0 && (
          <Card className="col-span-full">
            <CardContent className="py-12 text-center text-sm text-muted">
              {t.recipes.noResults}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}

function FoodCard({ food }: { food: Food }) {
  const { t } = useI18n()
  const primaryMeal = food.mealTypes[0]

  return (
    <Card hover className="group flex flex-col overflow-hidden">
      <div className="relative">
        <FoodTypeVisual food={food} size="card" />
        {food.fasting && (
          <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-primary px-2.5 py-1 text-xs font-semibold text-white shadow-sm">
            <Leaf size={12} /> {t.recipes.fasting}
          </span>
        )}
      </div>

      <CardContent className="flex flex-1 flex-col !pt-4">
        <h3 className="text-subheading text-foreground">{food.name}</h3>
        <p className="text-sm text-muted">{food.nameAm}</p>

        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {primaryMeal && (
            <Badge variant="muted">{t.recipes.mealTypes[primaryMeal]}</Badge>
          )}
          <Badge variant="warning">
            <Flame size={11} /> {food.nutrients.calories} {t.common.kcal}
          </Badge>
        </div>

        <p className="mt-2 flex-1 text-xs text-muted">
          P {food.nutrients.protein}g · C {food.nutrients.carbohydrates}g · F{" "}
          {food.nutrients.fat}g · {t.foodDetail.fiber} {food.nutrients.fiber}g
        </p>

        <div className="mt-4 flex flex-col gap-2">
          <ButtonLink to={`/foods/${food.id}`} fullWidth size="sm">
            {t.recipes.viewNutrientContent} <ArrowRight size={14} />
          </ButtonLink>
          <ButtonLink to={`/foods/${food.id}#recipe`} variant="secondary" fullWidth size="sm">
            {t.recipes.viewRecipeNutrition}
          </ButtonLink>
        </div>
      </CardContent>
    </Card>
  )
}
