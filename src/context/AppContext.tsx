import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react"
import type { FastingStatus, Gender } from "../locales/types"
import {
  migrateConditionLabel,
  migrateFastingType,
  migrateGoal,
  normalizeConditions,
} from "../lib/health-conditions"

export interface UserProfile {
  name: string
  age: number
  gender: Gender | ""
  conditions: string[]
  fastingType: FastingStatus
  goal: string
  weight: number
  height: number
}

export interface LoggedMeal {
  id: string
  dishName: string
  dishNameAm: string
  time: string
  calories: number
  protein: number
  carbs: number
  fat: number
}

export interface Message {
  role: "user" | "assistant"
  content: string
  timestamp: string
}

export interface AuthUser {
  email: string
  name: string
}

interface StoredAccount {
  email: string
  password: string
  name: string
}

interface AppContextValue {
  userProfile: UserProfile
  setUserProfile: (p: UserProfile) => void
  loggedMeals: LoggedMeal[]
  addMeal: (m: LoggedMeal) => void
  removeMeal: (id: string) => void
  chatMessages: Message[]
  addChatMessage: (m: Message) => void
  isOnboarded: boolean
  setIsOnboarded: (v: boolean) => void
  isAuthenticated: boolean
  authUser: AuthUser | null
  signUp: (email: string, password: string, name: string) => string | null
  login: (email: string, password: string) => string | null
  logout: () => void
  isChatOpen: boolean
  setIsChatOpen: (v: boolean) => void
  unreadCount: number
  setUnreadCount: (v: number) => void
  googleAiApiKey: string
  setGoogleAiApiKey: (v: string) => void
}

const defaultProfile: UserProfile = {
  name: "",
  age: 30,
  gender: "",
  conditions: ["none"],
  fastingType: "non-fasting",
  goal: "maintenance",
  weight: 68,
  height: 168,
}

const defaultMeals: LoggedMeal[] = []

const STORAGE_KEY = "nutrilife_state_v2"
const ACCOUNTS_KEY = "nutrilife_accounts_v1"
const SESSION_KEY = "nutrilife_session_v1"

const AppContext = createContext<AppContextValue | undefined>(undefined)

function loadPersisted() {
  if (typeof window === "undefined") return null
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

function loadAccounts(): StoredAccount[] {
  try {
    const raw = window.localStorage.getItem(ACCOUNTS_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function loadSession(): AuthUser | null {
  try {
    const raw = window.localStorage.getItem(SESSION_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

function migrateProfile(raw: Partial<UserProfile> | undefined): UserProfile {
  if (!raw) return { ...defaultProfile }

  const gender: Gender | "" =
    raw.gender === "male" || raw.gender === "female" ? raw.gender : ""

  const conditions = (raw.conditions ?? [])
    .map((c) => migrateConditionLabel(c))
    .filter(
      (c): c is NonNullable<ReturnType<typeof migrateConditionLabel>> =>
        Boolean(c),
    )

  const normalized = normalizeConditions(
    conditions.length > 0 ? conditions : ["none"],
    gender,
  )

  return {
    name: raw.name ?? defaultProfile.name,
    age: raw.age ?? defaultProfile.age,
    gender,
    conditions: normalized.length > 0 ? normalized : ["none"],
    fastingType: migrateFastingType(raw.fastingType ?? "non-fasting"),
    goal: migrateGoal(raw.goal ?? "maintenance"),
    weight: raw.weight ?? defaultProfile.weight,
    height: raw.height ?? defaultProfile.height,
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const persisted = loadPersisted()

  const [userProfile, setUserProfile] = useState<UserProfile>(() =>
    migrateProfile(persisted?.userProfile),
  )
  const [loggedMeals, setLoggedMeals] = useState<LoggedMeal[]>(
    persisted?.loggedMeals ?? defaultMeals,
  )
  const [chatMessages, setChatMessages] = useState<Message[]>(
    persisted?.chatMessages ?? [],
  )
  const [isOnboarded, setIsOnboarded] = useState<boolean>(
    persisted?.isOnboarded ?? false,
  )
  const [authUser, setAuthUser] = useState<AuthUser | null>(loadSession)
  const [isChatOpen, setIsChatOpen] = useState(false)
  const [unreadCount, setUnreadCount] = useState(0)
  const [googleAiApiKey, setGoogleAiApiKey] = useState<string>(
    persisted?.googleAiApiKey ?? "",
  )

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          userProfile,
          loggedMeals,
          chatMessages,
          isOnboarded,
          googleAiApiKey,
        }),
      )
    } catch {
      /* ignore quota errors */
    }
  }, [userProfile, loggedMeals, chatMessages, isOnboarded, googleAiApiKey])

  useEffect(() => {
    try {
      if (authUser) {
        window.localStorage.setItem(SESSION_KEY, JSON.stringify(authUser))
      } else {
        window.localStorage.removeItem(SESSION_KEY)
      }
    } catch {
      /* ignore */
    }
  }, [authUser])

  const signUp = (email: string, password: string, name: string): string | null => {
    const normalizedEmail = email.trim().toLowerCase()
    const accounts = loadAccounts()
    if (accounts.some((a) => a.email === normalizedEmail)) {
      return "emailTaken"
    }
    accounts.push({ email: normalizedEmail, password, name: name.trim() })
    window.localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts))
    setAuthUser({ email: normalizedEmail, name: name.trim() })
    setUserProfile((prev) => ({ ...prev, name: name.trim() }))
    setIsOnboarded(false)
    return null
  }

  const login = (email: string, password: string): string | null => {
    const normalizedEmail = email.trim().toLowerCase()
    const account = loadAccounts().find((a) => a.email === normalizedEmail)
    if (!account || account.password !== password) {
      return "invalidCredentials"
    }
    setAuthUser({ email: account.email, name: account.name })
    setUserProfile((prev) => ({ ...prev, name: account.name }))
    return null
  }

  const logout = () => {
    setAuthUser(null)
    setIsChatOpen(false)
  }

  const addMeal = (m: LoggedMeal) => setLoggedMeals((prev) => [...prev, m])
  const removeMeal = (id: string) =>
    setLoggedMeals((prev) => prev.filter((meal) => meal.id !== id))
  const addChatMessage = (m: Message) =>
    setChatMessages((prev) => [...prev, m])

  return (
    <AppContext.Provider
      value={{
        userProfile,
        setUserProfile,
        loggedMeals,
        addMeal,
        removeMeal,
        chatMessages,
        addChatMessage,
        isOnboarded,
        setIsOnboarded,
        isAuthenticated: Boolean(authUser),
        authUser,
        signUp,
        login,
        logout,
        isChatOpen,
        setIsChatOpen,
        unreadCount,
        setUnreadCount,
        googleAiApiKey,
        setGoogleAiApiKey,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error("useApp must be used within AppProvider")
  return ctx
}
