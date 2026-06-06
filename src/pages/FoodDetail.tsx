import { Link, useNavigate, useParams } from "react-router-dom"
import {
  ArrowLeft,
  Beef,
  Wheat,
  Droplet,
  Leaf,
  Clock,
  MapPin,
  Plus,
  Database,
} from "lucide-react"
import Badge from "../components/ui/Badge"
import Button from "../components/ui/Button"
import { Card, CardContent, CardTitle } from "../components/ui/Card"
import FoodTypeVisual from "../components/ui/FoodTypeVisual"
import { FadeIn, StaggerItem } from "../components/ui/PageMotion"
import { useApp } from "../context/AppContext"
import { useI18n } from "../context/I18nContext"
import { getFoodById, getRelatedFoods } from "../lib/food-service"
import { cn } from "@/lib/utils"

export default function FoodDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { addMeal } = useApp()
  const { t } = useI18n()

  const food = id ? getFoodById(id) : undefined

  if (!food) {
    return (
      <div className="page-container py-16 text-center">
        <p className="text-muted">{t.foodDetail.notFound}</p>
        <Link to="/recipes" className="mt-4 inline-block font-semibold text-primary">
          {t.foodDetail.back}
        </Link>
      </div>
    )
  }

  const related = getRelatedFoods(food)
  const n = food.nutrients

  const logMeal = () => {
    addMeal({
      id: crypto.randomUUID(),
      dishName: food.name,
      dishNameAm: food.nameAm,
      time: new Date().toLocaleTimeString("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
      }),
      calories: n.calories,
      protein: Math.round(n.protein),
      carbs: Math.round(n.carbohydrates),
      fat: Math.round(n.fat),
    })
    navigate("/log")
  }

  const macros = [
    { label: t.foodDetail.protein, value: `${n.protein} g`, icon: Beef, color: "text-blue-600", bg: "bg-blue-50" },
    { label: t.foodDetail.fat, value: `${n.fat} g`, icon: Droplet, color: "text-primary", bg: "bg-primary-light" },
    { label: t.foodDetail.carbs, value: `${n.carbohydrates} g`, icon: Wheat, color: "text-warning", bg: "bg-amber-50" },
    { label: t.foodDetail.fiber, value: `${n.fiber} g`, icon: Leaf, color: "text-primary", bg: "bg-primary-light" },
  ]

  return (
    <div className="page-container max-w-4xl animate-fade-in">
      <FadeIn>
        <Link
          to="/recipes"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-foreground"
        >
          <ArrowLeft size={16} /> {t.foodDetail.back}
        </Link>
      </FadeIn>

      <FadeIn delay={60}>
        <FoodTypeVisual food={food} size="hero" className="group" />

        <div className="mt-6">
          <div className="flex flex-wrap gap-2">
            {food.mealTypes.map((mt) => (
              <Badge key={mt} variant="primary">
                {t.recipes.mealTypes[mt]}
              </Badge>
            ))}
            {food.fasting && <Badge variant="success">{t.recipes.fasting}</Badge>}
          </div>
          <h1 className="mt-3 text-display text-foreground">{food.name}</h1>
          <p className="text-muted">{food.nameAm}</p>
          <p className="mt-4 leading-relaxed text-muted">{food.description}</p>

          <div className="mt-4 flex flex-wrap gap-4 text-sm text-muted">
            {food.region && (
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={14} /> {t.foodDetail.region}: {food.region}
              </span>
            )}
            <span className="inline-flex items-center gap-1.5">
              <Clock size={14} /> {t.foodDetail.cookingTime}: {food.cookingTimeMin} min
            </span>
          </div>
        </div>
      </FadeIn>

      <FadeIn delay={120}>
      <Card className="mt-8">
        <CardContent>
          <h2 className="text-subheading text-foreground">{t.foodDetail.macronutrients}</h2>
          <p className="mt-1 text-xs text-muted">
            {t.foodDetail.servingSize}: {n.servingSize} · {t.recipes.perServing}
          </p>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {macros.map((m) => (
              <div
                key={m.label}
                className="rounded-xl border border-line bg-canvas p-4 text-center"
              >
                <span className={cn("mx-auto flex h-9 w-9 items-center justify-center rounded-lg", m.bg, m.color)}>
                  <m.icon size={18} />
                </span>
                <p className="mt-2 text-lg font-bold text-foreground">{m.value}</p>
                <p className="text-xs font-medium text-muted">{m.label}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
      </FadeIn>

      {(n.vitamins || n.minerals) && (
        <FadeIn delay={160}>
        <Card className="mt-5">
          <CardContent>
            <CardTitle>{t.foodDetail.vitaminsMinerals}</CardTitle>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {Object.entries({ ...n.vitamins, ...n.minerals }).map(([key, val]) => (
                <div
                  key={key}
                  className="flex justify-between rounded-lg border border-line bg-canvas px-4 py-2.5 text-sm"
                >
                  <span className="font-medium text-foreground">{key}</span>
                  <span className="text-muted">{val}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        </FadeIn>
      )}

      <FadeIn delay={200}>
      <Card className="mt-5">
        <CardContent>
          <CardTitle>{t.foodDetail.healthBenefits}</CardTitle>
          <ul className="mt-3 space-y-2">
            {food.healthBenefits.map((b) => (
              <li
                key={b}
                className="flex items-start gap-2 text-sm leading-relaxed text-muted"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                {b}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
      </FadeIn>

      <FadeIn delay={240}>
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <Card>
          <CardContent>
            <CardTitle>{t.foodDetail.ingredients}</CardTitle>
            <ul className="mt-3 space-y-1.5 text-sm text-muted">
              {food.ingredients.map((ing) => (
                <li key={ing}>· {ing}</li>
              ))}
            </ul>
          </CardContent>
        </Card>
        <Card id="recipe">
          <CardContent>
            <CardTitle>{t.foodDetail.recipe}</CardTitle>
            <ol className="mt-3 list-decimal space-y-2 pl-4 text-sm text-muted">
              {food.recipe.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </CardContent>
        </Card>
      </div>
      </FadeIn>

      <FadeIn delay={280}>
      <div className="mt-5 flex items-start gap-2 rounded-xl border border-line bg-primary-light/40 p-4 text-sm text-muted">
        <Database size={16} className="mt-0.5 shrink-0 text-primary" />
        <div>
          <p className="font-semibold text-foreground">{t.foodDetail.dataSource}</p>
          <p>{t.foodDetail.ephiSource}</p>
          {n.ephiLocalName && (
            <p className="mt-1 text-xs">
              {n.ephiLocalName}
              {n.ephiCode ? ` · ${n.ephiCode}` : ""}
            </p>
          )}
        </div>
      </div>

      <Button onClick={logMeal} size="lg" className="mt-6">
        <Plus size={18} /> {t.foodDetail.logThisMeal}
      </Button>
      </FadeIn>

      {related.length > 0 && (
        <section className="mt-12">
          <FadeIn delay={320}>
          <h2 className="text-heading text-foreground">{t.foodDetail.relatedFoods}</h2>
          </FadeIn>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {related.map((r, i) => (
              <StaggerItem key={r.id} index={i}>
              <Link to={`/foods/${r.id}`}>
                <Card hover className="group overflow-hidden">
                  <FoodTypeVisual food={r} size="compact" />
                  <CardContent className="!py-3">
                    <p className="font-semibold text-foreground">{r.name}</p>
                    <p className="text-xs text-muted">
                      {r.nutrients.calories} {t.common.kcal}
                    </p>
                  </CardContent>
                </Card>
              </Link>
              </StaggerItem>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
