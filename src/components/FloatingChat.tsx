import { useEffect, useRef, useState } from "react"
import {
  MessageCircle,
  ChevronDown,
  Send,
  Loader2,
  Sparkles,
} from "lucide-react"
import ChatMessageContent from "./ChatMessageContent"
import { useApp, type Message } from "../context/AppContext"
import { useI18n } from "../context/I18nContext"
import {
  chatWithAssistant,
  isGoogleAiConfigured,
} from "../lib/google-ai"

function nowTime() {
  return new Date().toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  })
}

export default function FloatingChat() {
  const {
    chatMessages,
    addChatMessage,
    userProfile,
    loggedMeals,
    isChatOpen,
    setIsChatOpen,
    unreadCount,
    setUnreadCount,
    googleAiApiKey,
    isAuthenticated,
  } = useApp()
  const { t, locale } = useI18n()

  const [input, setInput] = useState("")
  const [sending, setSending] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  const suggestions = t.chat.suggestions

  useEffect(() => {
    if (isChatOpen && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [chatMessages, isChatOpen, sending])

  useEffect(() => {
    if (isChatOpen) setUnreadCount(0)
  }, [isChatOpen, setUnreadCount])

  if (!isAuthenticated) return null

  const send = async (text: string) => {
    const trimmed = text.trim()
    if (!trimmed || sending) return

    setError(null)
    const userMsg: Message = {
      role: "user",
      content: trimmed,
      timestamp: nowTime(),
    }
    addChatMessage(userMsg)
    setInput("")
    setSending(true)

    try {
      const reply = await chatWithAssistant(
        [...chatMessages, userMsg],
        userProfile,
        loggedMeals,
        locale,
        googleAiApiKey,
      )
      const assistantMsg: Message = {
        role: "assistant",
        content: reply,
        timestamp: nowTime(),
      }
      addChatMessage(assistantMsg)
      if (!isChatOpen) setUnreadCount(unreadCount + 1)
    } catch (err) {
      setError(err instanceof Error ? err.message : t.common.error)
    } finally {
      setSending(false)
    }
  }

  if (!isChatOpen) {
    return (
      <button
        onClick={() => setIsChatOpen(true)}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-elevated transition-transform hover:scale-105 active:scale-95"
        aria-label={t.chat.open}
      >
        <MessageCircle size={26} />
        {unreadCount > 0 && (
          <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-error text-[10px] font-bold text-white">
            {unreadCount}
          </span>
        )}
      </button>
    )
  }

  return (
    <div className="fixed bottom-20 right-3 z-50 flex h-[580px] max-h-[calc(100vh-6rem)] w-[calc(100vw-24px)] animate-slide-up flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-elevated sm:bottom-6 sm:right-6 sm:w-[400px]">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
          <span className="font-semibold text-foreground">{t.chat.title}</span>
        </div>
        <button
          onClick={() => setIsChatOpen(false)}
          className="rounded-lg p-1.5 text-muted hover:bg-canvas hover:text-foreground"
          aria-label={t.chat.minimize}
        >
          <ChevronDown size={20} />
        </button>
      </div>

      <div
        ref={scrollRef}
        className="nutri-scroll flex-1 space-y-4 overflow-y-auto bg-canvas p-4"
      >
        {chatMessages.length === 0 && (
          <AssistantBubble content={t.chat.initialMessage} />
        )}

        {chatMessages.map((m, i) =>
          m.role === "user" ? (
            <div key={i} className="flex animate-fade-up flex-col items-end opacity-0" style={{ animationDelay: `${Math.min(i, 6) * 40}ms` }}>
              <div className="max-w-[85%] rounded-2xl rounded-br-md bg-primary px-4 py-2.5 text-sm text-white">
                {m.content}
              </div>
              <span className="mr-1 mt-1 text-[10px] text-muted">{m.timestamp}</span>
            </div>
          ) : (
            <div key={i} className="animate-fade-up opacity-0" style={{ animationDelay: `${Math.min(i, 6) * 40}ms` }}>
              <AssistantBubble content={m.content} timestamp={m.timestamp} />
            </div>
          ),
        )}

        {sending && (
          <div className="flex items-center gap-2 text-sm text-muted">
            <Loader2 size={14} className="animate-spin" /> {t.chat.thinking}
          </div>
        )}

        {error && (
          <div className="rounded-xl bg-red-50 p-3 text-xs text-error">
            {error.includes("429") ? t.chat.quotaError : error}
          </div>
        )}

        {!isGoogleAiConfigured(googleAiApiKey) && chatMessages.length === 0 && (
          <div className="rounded-xl border border-line bg-surface p-3 text-xs text-muted">
            {t.chat.apiKeyHint}
          </div>
        )}

        {chatMessages.length === 0 && (
          <div className="flex flex-wrap gap-2 pt-1">
            {suggestions.map((s) => (
              <button
                key={s}
                onClick={() => send(s)}
                className="inline-flex items-center gap-1 rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-primary/40 hover:bg-primary-light"
              >
                <Sparkles size={11} className="text-primary" />
                {s}
              </button>
            ))}
          </div>
        )}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault()
          send(input)
        }}
        className="flex items-center gap-2 border-t border-line bg-surface p-3"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t.chat.placeholder}
          className="flex-1 rounded-xl border border-line bg-canvas px-4 py-2.5 text-sm text-foreground outline-none placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
        <button
          type="submit"
          disabled={sending || !input.trim()}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-white transition-opacity disabled:opacity-40"
          aria-label="Send"
        >
          <Send size={18} />
        </button>
      </form>
    </div>
  )
}

function AssistantBubble({
  content,
  timestamp,
}: {
  content: string
  timestamp?: string
}) {
  return (
    <div className="flex flex-col items-start">
      <div className="max-w-[90%] rounded-2xl rounded-bl-md border border-line bg-surface px-4 py-2.5 text-sm text-foreground shadow-card">
        <ChatMessageContent content={content} />
      </div>
      {timestamp && (
        <span className="ml-1 mt-1 text-[10px] text-muted">{timestamp}</span>
      )}
    </div>
  )
}
