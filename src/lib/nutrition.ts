import type { LoggedMeal, UserProfile } from "../context/AppContext"

interface DayTotals {
  calories: number
  protein: number
  carbs: number
  fat: number
}

export function sumMeals(meals: LoggedMeal[]): DayTotals {
  return meals.reduce<DayTotals>(
    (acc, m) => ({
      calories: acc.calories + m.calories,
      protein: acc.protein + m.protein,
      carbs: acc.carbs + m.carbs,
      fat: acc.fat + m.fat,
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 },
  )
}

/**
 * Rough Mifflin-St Jeor based daily calorie target.
 * Activity factor is held moderate (1.4) and adjusted by goal.
 */
export function calorieTarget(profile: UserProfile): number {
  const { weight, height, age, goal } = profile
  // Use a gender-neutral average of the male/female constants.
  const bmr = 10 * weight + 6.25 * height - 5 * age - 78
  let target = bmr * 1.4
  if (goal === "weight_loss" || goal === "Lose weight") target -= 400
  if (
    goal === "weight_gain" ||
    goal === "muscle_building" ||
    goal === "Gain weight" ||
    goal === "Build muscle"
  ) {
    target += 350
  }
  return Math.round(target / 10) * 10
}

export function bmi(profile: UserProfile): number {
  const m = profile.height / 100
  return +(profile.weight / (m * m)).toFixed(1)
}
