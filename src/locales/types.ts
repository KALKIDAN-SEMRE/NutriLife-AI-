export type LocaleCode = "en" | "am" | "om"

export type FastingStatus = "fasting" | "non-fasting"
export type Gender = "male" | "female"
export type HealthGoal =
  | "weight_loss"
  | "weight_gain"
  | "muscle_building"
  | "maintenance"

export interface Translations {
  brand: string
  nav: {
    dashboard: string
    recipes: string
    log: string
    editProfile: string
    login: string
    signUp: string
    logout: string
    toggleMenu: string
  }
  language: {
    label: string
    en: string
    am: string
    om: string
  }
  landing: {
    heroBadge: string
    heroTitle: string
    heroSubtitle: string
    getStarted: string
    featuresLabel: string
    featuresTitle: string
    feature1Title: string
    feature1Text: string
    feature2Title: string
    feature2Text: string
    feature3Title: string
    feature3Text: string
    feature4Title: string
    feature4Text: string
    ctaTitle: string
    ctaSubtitle: string
    footerPowered: string
    heroImageAlt: string
  }
  auth: {
    signUpTitle: string
    signUpSubtitle: string
    loginTitle: string
    loginSubtitle: string
    email: string
    password: string
    confirmPassword: string
    name: string
    createAccount: string
    signIn: string
    haveAccount: string
    noAccount: string
    passwordMismatch: string
    emailTaken: string
    invalidCredentials: string
    backHome: string
    emailPlaceholder: string
    namePlaceholder: string
    passwordPlaceholder: string
    confirmPasswordPlaceholder: string
    welcomeFeature1Title: string
    welcomeFeature1Text: string
    welcomeFeature2Title: string
    welcomeFeature2Text: string
    welcomeFeature3Title: string
    welcomeFeature3Text: string
  }
  onboarding: {
    stepBasics: string
    stepBasicsSub: string
    stepHealth: string
    stepHealthSub: string
    stepPreferences: string
    stepPreferencesSub: string
    name: string
    namePlaceholder: string
    gender: string
    male: string
    female: string
    age: string
    weight: string
    height: string
    healthConditions: string
    fastingStatus: string
    fasting: string
    nonFasting: string
    goal: string
    back: string
    continue: string
    finish: string
    genderRequired: string
  }
  conditions: Record<string, string>
  goals: Record<HealthGoal, string>
  dashboard: {
    welcome: string
    logMeal: string
    todayEnergy: string
    kcalRemaining: string
    ofKcal: string
    protein: string
    carbs: string
    fat: string
    dailyTarget: string
    bmi: string
    conditions: string
    none: string
    tipFor: string
    getRecipes: string
    fastingPlan: string
    fastingDesc: string
    nonFastingDesc: string
    tips: Record<string, string>
    tipDefault: string
  }
  recipes: {
    subtitle: string
    title: string
    curatedFor: string
    searchPlaceholder: string
    clearAll: string
    noResults: string
    usdaWarning: string
    fasting: string
    goodFor: string
    usdaEstimate: string
    logMeal: string
    viewNutrition: string
    analyzing: string
    getRecipe: string
    viewNutrientContent: string
    viewRecipeNutrition: string
    perServing: string
    filtersLabel: string
    calorieRanges: Record<string, string>
    filters: {
      mealType: string
      dietType: string
      healthGoals: string
      healthConditions: string
      cookingTime: string
      cuisine: string
      fastingStatus: string
      calories: string
      matchProfile: string
    }
    mealTypes: Record<string, string>
    dietTypes: Record<string, string>
    cookingTimes: Record<string, string>
    cuisines: Record<string, string>
    items: Record<
      string,
      { name: string; description: string }
    >
  }
  log: {
    subtitle: string
    title: string
    addMeal: string
    calories: string
    protein: string
    carbs: string
    fat: string
    empty: string
    modalTitle: string
    modalSubtitle: string
    usdaWarning: string
    searchPlaceholder: string
    search: string
    noResults: string
    amharicName: string
    time: string
    addToLog: string
    close: string
    per100g: string
  }
  chat: {
    title: string
    thinking: string
    placeholder: string
    quotaError: string
    apiKeyHint: string
    initialMessage: string
    suggestions: [string, string, string]
    minimize: string
    open: string
  }
  common: {
    kcal: string
    error: string
  }
  foodDetail: {
    back: string
    nutritionalSummary: string
    macronutrients: string
    vitaminsMinerals: string
    servingSize: string
    ingredients: string
    recipe: string
    healthBenefits: string
    recommendedMeals: string
    relatedFoods: string
    dataSource: string
    ephiSource: string
    logThisMeal: string
    protein: string
    fat: string
    carbs: string
    fiber: string
    calories: string
    region: string
    cookingTime: string
    notFound: string
  }
}
