import type { Message, UserProfile, LoggedMeal } from "../context/AppContext"
import type { LocaleCode } from "../locales/types"

const ENV_API_KEY = import.meta.env.VITE_GOOGLE_AI_KEY
const MODEL = "gemini-2.5-flash"
const ENDPOINT = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`

const LOCALE_NAMES: Record<LocaleCode, string> = {
  en: "English",
  am: "Amharic (አማርኛ)",
  om: "Afaan Oromoo",
}

export function isGoogleAiConfigured(customKey?: string) {
  return Boolean(customKey || ENV_API_KEY)
}

function systemPrompt(
  profile: UserProfile,
  meals: LoggedMeal[],
  locale: LocaleCode,
): string {
  const today = meals
    .map((m) => `${m.dishName} (${m.calories} kcal)`)
    .join(", ")

  const fastingLabel =
    profile.fastingType === "fasting" ? "Fasting (plant-based only)" : "Non-Fasting (all foods)"

  return `You are NutriLife AI, a warm nutrition assistant for Ethiopian users.
You specialize in Ethiopian cuisine (injera, shiro, misir, gomen, doro wot, beyaynet, fasting meals).
Always reply in ${LOCALE_NAMES[locale]}. Do not mix languages.

User profile (use only when relevant to the question):
- Name: ${profile.name}
- Gender: ${profile.gender}
- Age: ${profile.age}
- Health conditions: ${profile.conditions.join(", ") || "none reported"}
- Fasting status: ${fastingLabel}
- Goal: ${profile.goal}
- Today's logged meals: ${today || "none yet"}

Response rules — follow strictly:
1. Answer ONLY what the user asked in their latest message. Do not volunteer meal plans, recipes, or health advice they did not request.
2. Greetings and small talk (hello, hi, thanks): reply in 1–2 short, friendly sentences. Greet them by name if appropriate and ask how you can help. Do NOT suggest dishes unless they ask.
3. Match answer length to the question: one-line questions get brief answers; recipe or nutrition questions get structured detail.
4. When giving food advice, tie it to their profile (conditions, fasting, goal) only if the question is about food, meals, or nutrition.
5. If user is fasting, recommend only plant-based Ethiopian meals. If non-fasting, meat dishes are allowed.
6. Format longer answers with markdown: **bold** for dish names, bullet lists for tips or ingredients, short paragraphs between sections.
7. You are not a doctor; recommend professional care for medical concerns.`
}

export async function chatWithAssistant(
  history: Message[],
  profile: UserProfile,
  meals: LoggedMeal[],
  locale: LocaleCode,
  customKey?: string,
): Promise<string> {
  const activeKey = customKey || ENV_API_KEY

  if (!activeKey) {
    throw new Error(
      "Google AI API key is missing. Add VITE_GOOGLE_AI_KEY to your .env file.",
    )
  }

  const contents = history.map((m) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: m.content }],
  }))

  const res = await fetch(`${ENDPOINT}?key=${activeKey}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      systemInstruction: {
        parts: [{ text: systemPrompt(profile, meals, locale) }],
      },
      contents,
      generationConfig: {
        temperature: 0.5,
        topK: 40,
        topP: 0.95,
        maxOutputTokens: 1024,
      },
    }),
  })

  if (!res.ok) {
    const detail = await res.text().catch(() => "")
    let errorMessage = `Google AI API error (${res.status})`
    try {
      const errorJson = JSON.parse(detail)
      if (errorJson.error?.message) {
        errorMessage += `: ${errorJson.error.message}`
      }
    } catch {
      errorMessage += `: ${detail.slice(0, 100)}`
    }
    throw new Error(errorMessage)
  }

  const data = await res.json()
  const candidate = data.candidates?.[0]

  if (candidate?.finishReason === "SAFETY") {
    return "I'm sorry, I cannot respond to that due to safety guidelines. Please ask something else about nutrition."
  }

  const text = candidate?.content?.parts?.[0]?.text
  return text?.trim() ?? "I'm sorry, I couldn't generate a response. Please try again."
}
