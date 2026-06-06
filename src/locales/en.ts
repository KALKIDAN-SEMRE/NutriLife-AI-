import type { Translations } from "./types"

const en: Translations = {
  brand: "NutriLife AI",
  nav: {
    dashboard: "Dashboard",
    recipes: "Recipes",
    log: "Nutrition Log",
    editProfile: "Edit Profile",
    login: "Log In",
    signUp: "Sign Up",
    logout: "Log Out",
    toggleMenu: "Toggle menu",
  },
  language: {
    label: "Language",
    en: "English",
    am: "አማርኛ",
    om: "Afaan Oromoo",
  },
  landing: {
    heroBadge: "Nutrition rooted in Ethiopian tradition",
    heroTitle: "Eat well, the Ethiopian way — guided by AI.",
    heroSubtitle:
      "NutriLife AI blends real nutrition science with the food you love. Track meals, discover recipes, and get personalized advice for your health and fasting preferences.",
    getStarted: "Get Started",
    featuresLabel: "What you get",
    featuresTitle: "A nutrition companion that understands your culture",
    feature1Title: "Ethiopian Recipe Advisor",
    feature1Text:
      "Get dish recommendations tuned to your health profile, with real USDA nutrition data for every ingredient.",
    feature2Title: "Health-Aware Guidance",
    feature2Text:
      "Advice that accounts for conditions like hypertension and diabetes — not generic calorie counting.",
    feature3Title: "Fasting-Friendly Meals",
    feature3Text:
      "Plan nourishing plant-based fasting meals that keep you energized throughout the day.",
    feature4Title: "AI Assistant, Anywhere",
    feature4Text:
      "Your assistant follows you across every page to answer nutrition questions in your language.",
    ctaTitle: "Ready to eat smarter?",
    ctaSubtitle:
      "Create your account and set up your profile in under a minute.",
    footerPowered: "Powered by USDA FoodData Central & Google Gemini",
    heroImageAlt: "Colorful Ethiopian beyaynet platter with assorted stews",
  },
  auth: {
    signUpTitle: "Create your account",
    signUpSubtitle: "Start your personalized nutrition journey",
    loginTitle: "Welcome back",
    loginSubtitle: "Sign in to continue to your dashboard",
    email: "Email",
    password: "Password",
    confirmPassword: "Confirm password",
    name: "Full name",
    createAccount: "Create Account",
    signIn: "Sign In",
    haveAccount: "Already have an account?",
    noAccount: "Don't have an account?",
    passwordMismatch: "Passwords do not match",
    emailTaken: "An account with this email already exists",
    invalidCredentials: "Invalid email or password",
    backHome: "Back to home",
    emailPlaceholder: "Enter your email",
    namePlaceholder: "Enter your full name",
    passwordPlaceholder: "Enter your password",
    confirmPasswordPlaceholder: "Confirm your password",
    welcomeFeature1Title: "Personalized recommendations",
    welcomeFeature1Text: "Tailored to your health profile and goals",
    welcomeFeature2Title: "Track your nutrition",
    welcomeFeature2Text: "Log meals and monitor daily macros",
    welcomeFeature3Title: "Health-aware advice",
    welcomeFeature3Text: "Guidance that respects your conditions and fasting",
  },
  onboarding: {
    stepBasics: "Tell us about you",
    stepBasicsSub: "Basic details for personalized recommendations",
    stepHealth: "Health conditions",
    stepHealthSub: "Select all that apply",
    stepPreferences: "Fasting & goals",
    stepPreferencesSub: "Help us tailor your meal plan",
    name: "Name",
    namePlaceholder: "Your name",
    gender: "Gender",
    male: "Male",
    female: "Female",
    age: "Age",
    weight: "Weight (kg)",
    height: "Height (cm)",
    healthConditions: "Health conditions",
    fastingStatus: "Fasting status",
    fasting: "Fasting",
    nonFasting: "Non-Fasting",
    goal: "Health goal",
    back: "Back",
    continue: "Continue",
    finish: "Finish",
    genderRequired: "Please select your gender to continue",
  },
  conditions: {
    hypertension: "Hypertension",
    diabetes: "Diabetes (Type 2)",
    high_cholesterol: "High Cholesterol",
    anemia: "Anemia",
    pregnancy: "Pregnancy",
    breastfeeding: "Breastfeeding",
    none: "None",
  },
  goals: {
    weight_loss: "Weight Loss",
    weight_gain: "Weight Gain",
    muscle_building: "Muscle Building",
    maintenance: "Maintenance",
  },
  dashboard: {
    welcome: "Welcome back",
    logMeal: "Log a meal",
    todayEnergy: "Today's Energy",
    kcalRemaining: "kcal remaining",
    ofKcal: "of {target} kcal",
    protein: "Protein",
    carbs: "Carbs",
    fat: "Fat",
    dailyTarget: "Daily Target",
    bmi: "BMI",
    conditions: "Conditions",
    none: "None",
    tipFor: "Tip for {condition}",
    getRecipes: "Get recipes",
    fastingPlan: "Fasting plan",
    fastingDesc:
      "Plant-based shiro, misir and gomen will keep your protein up during fasting.",
    nonFastingDesc:
      "All recipes are available including meat-based dishes like doro wot.",
    tips: {
      hypertension:
        "Go easy on salt and processed berbere mixes. Add potassium-rich gomen and lentils.",
      diabetes:
        "Pair injera with high-fiber lentil stews like misir to slow sugar spikes.",
      high_cholesterol:
        "Favor plant-based dishes and limit fatty meats. Olive and nug oil are heart-friendly.",
      anemia:
        "Iron-rich gomen, lentils and lean meat help. Lemon boosts iron absorption.",
      pregnancy:
        "Focus on folate-rich greens and protein. Stay hydrated with smaller, frequent meals.",
      breastfeeding:
        "Eat nutrient-dense meals with extra protein and fluids to support milk production.",
    },
    tipDefault:
      "Keep meals balanced with vegetables, legumes and whole grains for steady energy.",
  },
  recipes: {
    subtitle: "Recipe Advisor",
    title: "Recipe Advisor",
    curatedFor: "Curated for {name}",
    searchPlaceholder: "Search dish… (e.g. Shiro, Misir)",
    clearAll: "Clear all",
    noResults: "No recipes match these filters. Try adjusting your selection.",
    usdaWarning:
      "USDA API key not set — add VITE_USDA_API_KEY to fetch live nutrition.",
    fasting: "Fasting",
    goodFor: "Good for {condition}",
    usdaEstimate: "USDA estimate · 1 serving",
    logMeal: "Log this meal",
    viewNutrition: "View nutrition",
    analyzing: "Analyzing…",
    getRecipe: "Get Recipe",
    viewNutrientContent: "View Nutrient Content",
    viewRecipeNutrition: "View Recipe & Nutrition",
    perServing: "per 100 g",
    filtersLabel: "Filters",
    calorieRanges: {
      under_150: "Under 150 kcal",
      "150_300": "150–300 kcal",
      over_300: "Over 300 kcal",
    },
    filters: {
      mealType: "Meal Type",
      dietType: "Diet Type",
      healthGoals: "Health Goals",
      healthConditions: "Health Conditions",
      cookingTime: "Cooking Time",
      cuisine: "Cuisine",
      fastingStatus: "Fasting Status",
      calories: "Calories",
      matchProfile: "Match my profile",
    },
    mealTypes: {
      breakfast: "Breakfast",
      lunch: "Lunch",
      dinner: "Dinner",
      snack: "Snack",
      beverage: "Beverage",
    },
    dietTypes: {
      vegetarian: "Vegetarian",
      vegan: "Vegan",
      "non-vegetarian": "Non-Vegetarian",
    },
    cookingTimes: {
      under_15: "Under 15 min",
      under_30: "Under 30 min",
      under_60: "Under 1 hour",
    },
    cuisines: {
      ethiopian: "Ethiopian",
      international: "International",
    },
    items: {
      shiro: {
        name: "Shiro Wot",
        description:
          "Spiced ground chickpea stew simmered with onion, garlic and berbere. A fasting staple rich in plant protein.",
      },
      misir: {
        name: "Misir Wot",
        description:
          "Red lentils slow-cooked with berbere and aromatics. High in fiber and iron.",
      },
      gomen: {
        name: "Gomen",
        description:
          "Tender collard greens sautéed with garlic and ginger. Low calorie, high in potassium.",
      },
      doro: {
        name: "Doro Wot",
        description:
          "Ethiopia's iconic chicken stew with berbere and egg. Protein-dense; portion mindfully.",
      },
      atkilt: {
        name: "Atkilt Wot",
        description:
          "Mild cabbage, carrot and potato medley with turmeric. Gentle and low in sodium.",
      },
      kik: {
        name: "Kik Alicha",
        description:
          "Mild yellow split pea stew with turmeric and ginger — easy on the stomach.",
      },
      beyaynet: {
        name: "Beyaynet",
        description:
          "A colorful combination platter of assorted vegetarian stews served on injera.",
      },
      firfir: {
        name: "Firfir",
        description:
          "Shredded injera tossed with berbere sauce and spices. A hearty breakfast favorite.",
      },
    },
  },
  log: {
    subtitle: "Nutrition Log",
    title: "Nutrition Log",
    addMeal: "Add meal",
    calories: "Calories",
    protein: "Protein",
    carbs: "Carbs",
    fat: "Fat",
    empty: "No meals logged yet. Add your first meal above.",
    modalTitle: "Add a meal",
    modalSubtitle: "Real data from USDA FoodData Central",
    usdaWarning:
      "USDA API key not set. Add VITE_USDA_API_KEY to enable live search.",
    searchPlaceholder: "Search ingredient e.g. lentils, teff, chickpea",
    search: "Search",
    noResults: "No foods found. Try another term.",
    amharicName: "Local name (optional)",
    time: "Time",
    addToLog: "Add {calories} kcal to log",
    close: "Close",
    per100g: "(per 100g)",
  },
  chat: {
    title: "NutriLife Assistant",
    thinking: "Thinking…",
    placeholder: "Ask about food or nutrition…",
    quotaError:
      "Quota exceeded. Please check your Google AI API key configuration.",
    apiKeyHint:
      "Add VITE_GOOGLE_AI_KEY to your environment to enable live AI replies.",
    initialMessage: `Hello! I'm your NutriLife AI Assistant. I can help you with:
- Ethiopian recipe recommendations
- Nutrition questions about specific dishes
- Advice based on your health profile
- Ingredient substitutions
- Fasting meal ideas

What would you like to know?`,
    suggestions: [
      "Suggest a low-sodium fasting meal",
      "Is shiro good for my condition?",
      "High-protein Ethiopian breakfast?",
    ],
    minimize: "Minimize chat",
    open: "Open NutriLife Assistant",
  },
  common: {
    kcal: "kcal",
    error: "Something went wrong.",
  },
  foodDetail: {
    back: "Back to recipes",
    nutritionalSummary: "Nutritional Summary",
    macronutrients: "Macronutrients",
    vitaminsMinerals: "Vitamins & Minerals",
    servingSize: "Serving size",
    ingredients: "Ingredients",
    recipe: "How to prepare",
    healthBenefits: "Health benefits",
    recommendedMeals: "Recommended meal times",
    relatedFoods: "Related foods",
    dataSource: "Data source",
    ephiSource: "Ethiopian Food Composition Table 2025 (EPHI/FAO)",
    logThisMeal: "Log this meal",
    protein: "Protein",
    fat: "Fat",
    carbs: "Carbohydrates",
    fiber: "Fiber",
    calories: "Calories",
    region: "Region",
    cookingTime: "Cooking time",
    notFound: "Food not found.",
  },
}

export default en
