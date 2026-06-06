import { ETHIOPIAN_FOODS, FOOD_BY_ID } from "../data/ethiopian-foods"
import type { UserProfile } from "../context/AppContext"
import type { Food } from "../types/food"
import { migrateConditionLabel } from "./health-conditions"
import {
  EMPTY_FILTERS,
  filterRecipes,
  type RecipeFilters,
} from "./recipe-filters"

export { ETHIOPIAN_FOODS, FOOD_BY_ID }

export function getFoodById(id: string): Food | undefined {
  return FOOD_BY_ID[id]
}

export function getRelatedFoods(food: Food): Food[] {
  return food.relatedFoodIds
    .map((id) => FOOD_BY_ID[id])
    .filter((f): f is Food => Boolean(f))
}

export function searchFoods(query: string, foods: Food[] = ETHIOPIAN_FOODS): Food[] {
  const q = query.trim().toLowerCase()
  if (!q) return foods
  return foods.filter((f) => {
    const haystack = [
      f.id,
      f.name,
      f.nameAm,
      f.description,
      ...f.searchKeywords,
      ...f.ingredients,
      ...f.mealTypes,
    ]
      .join(" ")
      .toLowerCase()
    return haystack.includes(q)
  })
}

export function filterFoods(
  foods: Food[],
  filters: RecipeFilters,
  profile: UserProfile,
): Food[] {
  return filterRecipes(foods, filters, profile)
}

export function profileConditionIds(profile: UserProfile): string[] {
  return profile.conditions
    .map((c) => migrateConditionLabel(c))
    .filter(
      (c): c is NonNullable<ReturnType<typeof migrateConditionLabel>> =>
        Boolean(c),
    )
    .filter((c) => c !== "none")
}

export { EMPTY_FILTERS, countActiveFilters } from "./recipe-filters"
export type { RecipeFilters } from "./recipe-filters"
