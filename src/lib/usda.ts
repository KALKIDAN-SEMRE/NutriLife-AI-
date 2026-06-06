const BASE_URL = "https://api.nal.usda.gov/fdc/v1"
const API_KEY = import.meta.env.VITE_USDA_API_KEY

export interface UsdaFood {
  fdcId: number
  description: string
  brandName?: string
  calories: number
  protein: number
  carbs: number
  fat: number
}

// USDA nutrient numbers
const NUTRIENT = {
  calories: ["208", "Energy"],
  protein: ["203", "Protein"],
  carbs: ["205", "Carbohydrate, by difference"],
  fat: ["204", "Total lipid (fat)"],
}

function extractNutrient(
  nutrients: any[],
  keys: string[],
): number {
  if (!Array.isArray(nutrients)) return 0
  const match = nutrients.find((n) => {
    const num = n.nutrientNumber ?? n.number
    const name = n.nutrientName ?? n.name
    return keys.includes(String(num)) || keys.includes(name)
  })
  if (!match) return 0
  const val = match.value ?? match.amount ?? 0
  return Math.round(val)
}

export function isUsdaConfigured() {
  return Boolean(API_KEY)
}

/**
 * Search USDA FoodData Central for foods matching the query.
 * Returns per-100g (or per serving) macro values.
 */
export async function searchFoods(query: string): Promise<UsdaFood[]> {
  if (!API_KEY) {
    throw new Error(
      "USDA API key is missing. Add VITE_USDA_API_KEY to your .env file.",
    )
  }

  const url = `${BASE_URL}/foods/search?api_key=${API_KEY}&query=${encodeURIComponent(
    query,
  )}&pageSize=12&dataType=Foundation,SR%20Legacy,Branded`

  const res = await fetch(url)
  if (!res.ok) {
    throw new Error(`USDA API error (${res.status})`)
  }
  const data = await res.json()

  return (data.foods ?? []).map((f: any): UsdaFood => {
    const nutrients = f.foodNutrients ?? []
    return {
      fdcId: f.fdcId,
      description: f.description,
      brandName: f.brandName || f.brandOwner,
      calories: extractNutrient(nutrients, NUTRIENT.calories),
      protein: extractNutrient(nutrients, NUTRIENT.protein),
      carbs: extractNutrient(nutrients, NUTRIENT.carbs),
      fat: extractNutrient(nutrients, NUTRIENT.fat),
    }
  })
}

export interface RecipeNutrition {
  calories: number
  protein: number
  carbs: number
  fat: number
}

/**
 * Compute total nutrition for a list of ingredients (query + grams) by
 * looking up the first USDA match per ingredient and scaling from per-100g.
 */
export async function computeRecipeNutrition(
  ingredients: { query: string; grams: number }[],
): Promise<RecipeNutrition> {
  const results = await Promise.all(
    ingredients.map(async (ing) => {
      try {
        const foods = await searchFoods(ing.query)
        const top = foods[0]
        if (!top) return { calories: 0, protein: 0, carbs: 0, fat: 0 }
        const factor = ing.grams / 100
        return {
          calories: top.calories * factor,
          protein: top.protein * factor,
          carbs: top.carbs * factor,
          fat: top.fat * factor,
        }
      } catch {
        return { calories: 0, protein: 0, carbs: 0, fat: 0 }
      }
    }),
  )

  const totals = results.reduce(
    (acc, r) => ({
      calories: acc.calories + r.calories,
      protein: acc.protein + r.protein,
      carbs: acc.carbs + r.carbs,
      fat: acc.fat + r.fat,
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 },
  )

  return {
    calories: Math.round(totals.calories),
    protein: Math.round(totals.protein),
    carbs: Math.round(totals.carbs),
    fat: Math.round(totals.fat),
  }
}
