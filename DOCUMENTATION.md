# NutriLife AI — Project Documentation

NutriLife AI is a Vite + React 19 single-page application that helps Ethiopian users track nutrition, discover culturally relevant recipes, and chat with an AI assistant powered by Google Gemini.

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | React 19 + TypeScript |
| Build | Vite 8 |
| Routing | React Router DOM 7 |
| Styling | Tailwind CSS 3 |
| Icons | Lucide React |
| State | React Context + localStorage |
| AI | Google Gemini 2.5 Flash (`v1beta`) |
| Nutrition data | USDA FoodData Central API |

---

## Application Flow

```
Landing (/)
    ↓ Get Started
Sign Up (/signup)
    ↓ auto-redirect
Profile Setup (/onboarding)  [requires auth]
    ↓ Finish
Dashboard (/dashboard)       [requires auth + onboarded]
    ├── Recipes (/recipes)
    ├── Nutrition Log (/log)
    └── Floating AI Chat (authenticated users only)
```

**Protected routes:** `/onboarding`, `/dashboard`, `/recipes`, `/log`  
**Public routes:** `/`, `/signup`, `/login`

---

## Internationalization (i18n)

### Supported languages
- **English** (`en`) — default fallback
- **Amharic** (`am`)
- **Afaan Oromoo** (`om`)

### Structure
```
src/locales/
  types.ts    — Translation interface + shared types
  en.ts       — English strings
  am.ts       — Amharic strings
  om.ts       — Oromiffa strings
  index.ts    — Locale registry
src/context/I18nContext.tsx  — Global language state
src/components/LanguageSwitcher.tsx — Header toggle
```

### Behavior
- One language displayed per page (no mixed EN/Amharic on the same screen)
- Language persisted in `localStorage` key `nutrilife_lang`
- All UI text pulled from `useI18n().t`
- AI assistant replies in the selected language via system prompt

---

## Authentication

Client-side auth using `localStorage` (no backend):

| Key | Purpose |
|-----|---------|
| `nutrilife_accounts_v1` | Registered users (email, password, name) |
| `nutrilife_session_v1` | Current logged-in session |
| `nutrilife_state_v2` | Profile, meals, chat, onboarding flag |

**Sign Up** → creates account, starts session, redirects to onboarding.  
**Login** → validates credentials, redirects to dashboard or onboarding.  
**Logout** → clears session (profile data retained).

---

## User Profile

```typescript
interface UserProfile {
  name: string
  age: number
  gender: "male" | "female" | ""   // required before finishing onboarding
  conditions: string[]              // stable IDs: hypertension, diabetes, etc.
  fastingType: "fasting" | "non-fasting"
  goal: string                      // weight_loss | weight_gain | muscle_building | maintenance
  weight: number
  height: number
}
```

### Gender-aware health conditions
- **Male:** pregnancy and breastfeeding options hidden
- **Female:** all conditions including pregnancy and breastfeeding

### Fasting system
- **Fasting:** plant-based recipes only; meat dishes filtered out
- **Non-Fasting:** all recipes including meat (e.g. Doro Wot)

---

## Pages

### Landing (`/`)
Marketing hero with Beyaynet imagery, feature cards, single CTA to Sign Up.

### Sign Up / Login
Account creation and authentication forms with i18n.

### Onboarding (`/onboarding`)
3-step wizard:
1. Basics (name, gender, age, weight, height)
2. Health conditions (gender-filtered)
3. Fasting status + health goal

### Dashboard (`/dashboard`)
Daily calorie ring, macro totals, BMI, health tips, fasting plan summary.

### Recipe Advisor (`/recipes`)
- Search bar + expandable multi-category filters
- Filter categories: meal type, diet, health goals, conditions, cooking time, cuisine, fasting status
- Active filter chips with remove + Clear All
- USDA nutrition analysis per recipe
- Log meal to nutrition log

### Nutrition Log (`/log`)
Meal list with daily totals; USDA search modal to add foods.

### Floating Chat
Gemini-powered assistant available on all authenticated routes except onboarding.

---

## Recipe Data

`src/lib/recipes.ts` — 8 Ethiopian recipes with metadata:

| Field | Description |
|-------|-------------|
| `fasting` | Compatible with fasting (plant-based) |
| `mealTypes` | breakfast, lunch, dinner, snack |
| `dietType` | vegetarian, vegan, non-vegetarian |
| `healthGoals` | weight_loss, weight_gain, etc. |
| `cookingTimeMin` | Minutes for filter buckets |
| `cuisine` | ethiopian or international |
| `tags` | Health condition IDs the dish supports |
| `avoidFor` | Condition IDs that should avoid this dish |

Localized names/descriptions live in locale files under `recipes.items.{id}`.

---

## External APIs

### Google Gemini
- Env: `VITE_GOOGLE_AI_KEY`
- Model: `gemini-2.5-flash`
- Endpoint: `v1beta` with `systemInstruction`

### USDA FoodData Central
- Env: `VITE_USDA_API_KEY`
- Used for meal search and recipe nutrition computation

---

## Project Structure

```
src/
  components/       UI components (Navbar, FloatingChat, etc.)
  context/          AppContext, I18nContext
  lib/              Business logic (recipes, nutrition, USDA, AI)
  locales/          Translation files
  pages/            Route-level page components
public/
  images/           Hero and recipe images
```

---

## Scripts

```bash
npm run dev      # Start dev server
npm run build    # Production build
npm run preview  # Preview production build
npx tsc --noEmit # Type check
```

---

## Environment Variables

```env
VITE_USDA_API_KEY=your_usda_key
VITE_GOOGLE_AI_KEY=your_gemini_key
```

---

## Future Improvements

- Backend auth with secure password hashing
- Server-side API proxy for keys (avoid exposing in browser)
- More recipes and Oromiffa recipe name fields
- Unit tests for filter logic and health condition rules
- PWA / offline support
