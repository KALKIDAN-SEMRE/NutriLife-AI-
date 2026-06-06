export type MealType =
  | "breakfast"
  | "lunch"
  | "dinner"
  | "snack"
  | "beverage"

export type DietType = "vegetarian" | "vegan" | "non-vegetarian"
export type Cuisine = "ethiopian" | "international"
export type FastingStatus = "fasting" | "non-fasting"
export type NutrientSource = "ephi-2025" | "usda-estimate"

export interface NutrientDetails {
  calories: number
  protein: number
  fat: number
  carbohydrates: number
  fiber: number
  servingSize: string
  servingGrams: number
  water?: number
  vitamins?: Record<string, string>
  minerals?: Record<string, string>
  source: NutrientSource
  ephiCode?: string
  ephiLocalName?: string
  ephiEnglishName?: string
}

export interface Food {
  id: string
  name: string
  nameAm: string
  description: string
  image: string
  region?: string
  mealTypes: MealType[]
  fasting: boolean
  dietType: DietType
  healthGoals: string[]
  cookingTimeMin: number
  cuisine: Cuisine
  tags: string[]
  avoidFor: string[]
  ingredients: string[]
  recipe: string[]
  healthBenefits: string[]
  relatedFoodIds: string[]
  nutrients: NutrientDetails
  searchKeywords: string[]
  /** Optional USDA queries for live re-analysis */
  usdaIngredients?: { query: string; grams: number; label: string }[]
}

/** @deprecated Use Food — kept for gradual migration */
export type Recipe = Food
