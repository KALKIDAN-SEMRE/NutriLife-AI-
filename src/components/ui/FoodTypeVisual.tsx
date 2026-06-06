import type { LucideIcon } from "lucide-react"
import {
  Soup,
  Wheat,
  Drumstick,
  Leaf,
  Coffee,
  Cookie,
  UtensilsCrossed,
  Salad,
  Egg,
  Beef,
} from "lucide-react"
import type { Food } from "../../types/food"
import { cn } from "@/lib/utils"

type VisualStyle = {
  icon: LucideIcon
  gradient: string
  accent: string
  iconBg: string
  iconColor: string
}

const STEW: VisualStyle = {
  icon: Soup,
  gradient: "from-primary-light via-canvas to-surface",
  accent: "bg-primary",
  iconBg: "bg-primary-light",
  iconColor: "text-primary",
}

const LEGUME: VisualStyle = {
  icon: Salad,
  gradient: "from-amber-50 via-canvas to-surface",
  accent: "bg-warning",
  iconBg: "bg-amber-50",
  iconColor: "text-amber-700",
}

const GRAIN: VisualStyle = {
  icon: Wheat,
  gradient: "from-stone-100 via-canvas to-surface",
  accent: "bg-stone-400",
  iconBg: "bg-stone-100",
  iconColor: "text-stone-600",
}

const MEAT: VisualStyle = {
  icon: Drumstick,
  gradient: "from-red-50 via-canvas to-surface",
  accent: "bg-red-400",
  iconBg: "bg-red-50",
  iconColor: "text-red-600",
}

const BEEF: VisualStyle = {
  icon: Beef,
  gradient: "from-rose-50 via-canvas to-surface",
  accent: "bg-rose-400",
  iconBg: "bg-rose-50",
  iconColor: "text-rose-700",
}

const GREENS: VisualStyle = {
  icon: Leaf,
  gradient: "from-primary-light/80 via-canvas to-surface",
  accent: "bg-primary-soft",
  iconBg: "bg-primary-light",
  iconColor: "text-primary",
}

const PLATTER: VisualStyle = {
  icon: UtensilsCrossed,
  gradient: "from-primary-light via-primary-soft/30 to-surface",
  accent: "bg-primary",
  iconBg: "bg-primary-light",
  iconColor: "text-primary",
}

const BEVERAGE: VisualStyle = {
  icon: Coffee,
  gradient: "from-stone-100 via-canvas to-surface",
  accent: "bg-stone-500",
  iconBg: "bg-stone-100",
  iconColor: "text-stone-700",
}

const SNACK: VisualStyle = {
  icon: Cookie,
  gradient: "from-amber-50 via-canvas to-surface",
  accent: "bg-warning",
  iconBg: "bg-amber-50",
  iconColor: "text-amber-700",
}

const DAIRY: VisualStyle = {
  icon: Egg,
  gradient: "from-sky-50 via-canvas to-surface",
  accent: "bg-sky-300",
  iconBg: "bg-sky-50",
  iconColor: "text-sky-700",
}

const FOOD_STYLES: Record<string, VisualStyle> = {
  "shiro-wot": LEGUME,
  "shiro-tegabino": LEGUME,
  "misir-kik": STEW,
  "misir-kik-alicha": STEW,
  "injera-teff": GRAIN,
  "chechebsa-teff": GRAIN,
  kinche: GRAIN,
  genfo: GRAIN,
  firfir: GRAIN,
  beyaynet: PLATTER,
  gomen: GREENS,
  "gomen-besiga": GREENS,
  atkilt: GREENS,
  azifa: LEGUME,
  "doro-wot": MEAT,
  "tibs-beef": BEEF,
  kitfo: BEEF,
  dulet: BEEF,
  "key-wot": MEAT,
  kolo: SNACK,
  chiko: SNACK,
  ayib: DAIRY,
  buna: BEVERAGE,
  shai: BEVERAGE,
}

function styleFor(food: Food): VisualStyle {
  return FOOD_STYLES[food.id] ?? (food.fasting ? LEGUME : STEW)
}

function macroWidths(food: Food) {
  const { protein, carbohydrates, fat } = food.nutrients
  const total = protein + carbohydrates + fat || 1
  return {
    protein: Math.round((protein / total) * 100),
    carbs: Math.round((carbohydrates / total) * 100),
    fat: Math.round((fat / total) * 100),
  }
}

interface FoodTypeVisualProps {
  food: Food
  size?: "card" | "compact" | "hero"
  className?: string
}

export default function FoodTypeVisual({
  food,
  size = "card",
  className,
}: FoodTypeVisualProps) {
  const style = styleFor(food)
  const Icon = style.icon
  const macros = macroWidths(food)

  if (size === "hero") {
    return (
      <div
        className={cn(
          "relative overflow-hidden rounded-2xl border border-line bg-gradient-to-br p-6 sm:p-8",
          style.gradient,
          className,
        )}
      >
        <div className={cn("absolute left-0 top-0 h-full w-1.5", style.accent)} />
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-5">
            <span
              className={cn(
                "flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl shadow-card transition-transform duration-300 group-hover:scale-105",
                style.iconBg,
              )}
            >
              <Icon size={36} className={style.iconColor} strokeWidth={1.5} />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                {food.mealTypes[0]?.replace("-", " ") ?? "Ethiopian dish"}
              </p>
              <p className="mt-1 text-3xl font-bold text-foreground">{food.nutrients.calories}</p>
              <p className="text-sm text-muted">kcal per serving</p>
            </div>
          </div>
          <MacroBars macros={macros} className="w-full max-w-xs sm:w-48" />
        </div>
      </div>
    )
  }

  if (size === "compact") {
    return (
      <div
        className={cn(
          "relative flex items-center gap-3 overflow-hidden bg-gradient-to-r px-4 py-3",
          style.gradient,
          className,
        )}
      >
        <div className={cn("absolute bottom-0 left-0 top-0 w-1", style.accent)} />
        <span
          className={cn(
            "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
            style.iconBg,
          )}
        >
          <Icon size={20} className={style.iconColor} strokeWidth={1.75} />
        </span>
        <MacroBars macros={macros} compact className="ml-auto hidden w-20 sm:block" />
      </div>
    )
  }

  return (
    <div
      className={cn(
        "relative overflow-hidden bg-gradient-to-br transition-colors duration-300",
        style.gradient,
        "h-[7.5rem]",
        className,
      )}
    >
      <div className={cn("absolute left-0 top-0 h-full w-1", style.accent)} />
      <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/40 blur-2xl" />

      <div className="relative flex h-full items-center justify-between px-5">
        <span
          className={cn(
            "flex h-14 w-14 items-center justify-center rounded-2xl shadow-card transition-transform duration-300 group-hover:scale-110",
            style.iconBg,
          )}
        >
          <Icon size={28} className={style.iconColor} strokeWidth={1.5} />
        </span>

        <MacroBars macros={macros} className="w-24" />
      </div>

      <span className="pointer-events-none absolute bottom-1 right-3 select-none text-4xl font-bold text-foreground/[0.04]">
        {food.name.charAt(0)}
      </span>
    </div>
  )
}

function MacroBars({
  macros,
  compact,
  className,
}: {
  macros: { protein: number; carbs: number; fat: number }
  compact?: boolean
  className?: string
}) {
  const bars = [
    { label: "P", value: macros.protein, color: "bg-blue-400" },
    { label: "C", value: macros.carbs, color: "bg-warning" },
    { label: "F", value: macros.fat, color: "bg-primary-soft" },
  ]

  return (
    <div className={cn("space-y-1.5", className)}>
      {bars.map((b) => (
        <div key={b.label} className="flex items-center gap-2">
          {!compact && (
            <span className="w-3 text-[10px] font-semibold text-muted">{b.label}</span>
          )}
          <div className={cn("flex-1 overflow-hidden rounded-full bg-line/80", compact ? "h-1" : "h-1.5")}>
            <div
              className={cn("h-full rounded-full transition-all duration-700 ease-out", b.color)}
              style={{ width: `${Math.max(8, b.value)}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}

export { styleFor }
