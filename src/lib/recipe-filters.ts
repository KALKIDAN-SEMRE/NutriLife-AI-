import type { UserProfile } from "../context/AppContext"
import type { Food } from "../types/food"
import { migrateConditionLabel } from "./health-conditions"

export interface RecipeFilters {
  search: string
  mealTypes: string[]
  dietTypes: string[]
  healthGoals: string[]
  healthConditions: string[]
  cookingTimes: string[]
  cuisines: string[]
  fastingStatus: string[]
  calorieRanges: string[]
  matchProfile: boolean
}

export const EMPTY_FILTERS: RecipeFilters = {
  search: "",
  mealTypes: [],
  dietTypes: [],
  healthGoals: [],
  healthConditions: [],
  cookingTimes: [],
  cuisines: [],
  fastingStatus: [],
  calorieRanges: [],
  matchProfile: true,
}

function matchesCookingTime(food: Food, filter: string): boolean {
  const mins = food.cookingTimeMin
  switch (filter) {
    case "under_15":
      return mins <= 15
    case "under_30":
      return mins <= 30
    case "under_60":
      return mins <= 60
    default:
      return true
  }
}

function profileConditions(profile: UserProfile): string[] {
  return profile.conditions
    .map((c) => migrateConditionLabel(c))
    .filter((c): c is NonNullable<ReturnType<typeof migrateConditionLabel>> =>
      Boolean(c),
    )
    .filter((c) => c !== "none")
}

export function filterRecipes(
  foods: Food[],
  filters: RecipeFilters,
  profile: UserProfile,
): Food[] {
  const search = filters.search.trim().toLowerCase()
  const userConditions = profileConditions(profile)

  return foods
    .filter((food) => {
      if (search) {
        const haystack = [
          food.id,
          food.name,
          food.nameAm,
          food.description,
          ...food.searchKeywords,
          ...food.ingredients,
          ...food.mealTypes,
        ]
          .join(" ")
          .toLowerCase()
        if (!haystack.includes(search)) return false
      }

      if (
        filters.mealTypes.length > 0 &&
        !filters.mealTypes.some((m) =>
          food.mealTypes.includes(m as Food["mealTypes"][number]),
        )
      ) {
        return false
      }

      if (
        filters.dietTypes.length > 0 &&
        !filters.dietTypes.includes(food.dietType)
      ) {
        return false
      }

      if (
        filters.healthGoals.length > 0 &&
        !filters.healthGoals.some((g) => food.healthGoals.includes(g))
      ) {
        return false
      }

      if (
        filters.healthConditions.length > 0 &&
        !filters.healthConditions.some((c) => food.tags.includes(c))
      ) {
        return false
      }

      if (
        filters.cookingTimes.length > 0 &&
        !filters.cookingTimes.some((t) => matchesCookingTime(food, t))
      ) {
        return false
      }

      if (
        filters.cuisines.length > 0 &&
        !filters.cuisines.includes(food.cuisine)
      ) {
        return false
      }

      if (filters.fastingStatus.length > 0) {
        const isFasting = food.fasting
        const wantsFasting = filters.fastingStatus.includes("fasting")
        const wantsNonFasting = filters.fastingStatus.includes("non-fasting")
        if (wantsFasting && !wantsNonFasting && !isFasting) return false
        if (wantsNonFasting && !wantsFasting && isFasting) return false
      }

      if (profile.fastingType === "fasting" && !food.fasting) {
        return false
      }

      if (filters.calorieRanges.length > 0) {
        const kcal = food.nutrients.calories
        const match = filters.calorieRanges.some((range) => {
          switch (range) {
            case "under_150":
              return kcal < 150
            case "150_300":
              return kcal >= 150 && kcal <= 300
            case "over_300":
              return kcal > 300
            default:
              return true
          }
        })
        if (!match) return false
      }

      if (filters.matchProfile) {
        const conflict = food.avoidFor.some((c) =>
          userConditions.includes(c),
        )
        if (conflict) return false
      }

      return true
    })
    .sort((a, b) => {
      const score = (f: Food) =>
        f.tags.filter((t) => userConditions.includes(t)).length
      return score(b) - score(a)
    })
}

export function countActiveFilters(filters: RecipeFilters): number {
  return (
    filters.mealTypes.length +
    filters.dietTypes.length +
    filters.healthGoals.length +
    filters.healthConditions.length +
    filters.cookingTimes.length +
    filters.cuisines.length +
    filters.fastingStatus.length +
    filters.calorieRanges.length
  )
}
