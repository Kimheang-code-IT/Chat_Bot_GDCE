/**
 * Persist chat sessions and messages to localStorage so reload keeps history.
 * Runs client-only. Hydrates on load and saves on every store change (debounced).
 */
import type { ChatSession, ChatMessageInSession } from '../stores/chat-session'

const STORAGE_KEY = 'gdce-chat-sessions'

interface PersistedState {
  sessions: Array<{ id: string; title: string; createdAt: string }>
  currentSessionId: string | null
  sessionMessages: Record<string, ChatMessageInSession[]>
}

function loadFromStorage(): PersistedState | null {
  if (typeof localStorage === 'undefined') return null
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    return JSON.parse(raw) as PersistedState
  } catch {
    localStorage.removeItem(STORAGE_KEY)
    return null
  }
}

function saveToStorage(
  sessions: ChatSession[],
  currentSessionId: string | null,
  sessionMessages: Record<string, ChatMessageInSession[]>,
) {
  if (typeof localStorage === 'undefined') return
  try {
    const payload: PersistedState = {
      sessions: sessions.map((s) => ({
        id: s.id,
        title: s.title,
        createdAt: s.createdAt instanceof Date ? s.createdAt.toISOString() : String(s.createdAt),
      })),
      currentSessionId,
      sessionMessages,
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
  } catch {
    // Storage full or disabled
  }
}

export default defineNuxtPlugin(() => {
  const route = useRoute()
  const store = useChatSessionStore()

  // Hydrate from localStorage
  const loaded = loadFromStorage()
  if (loaded?.sessions?.length) {
    const sessions: ChatSession[] = loaded.sessions.map((s) => ({
      id: s.id,
      title: s.title,
      createdAt: new Date(s.createdAt),
    }))
    store.$patch((state) => {
      state.sessions = sessions
      state.currentSessionId = loaded!.currentSessionId
      state.sessionMessages = loaded!.sessionMessages ?? {}
    })
    // If URL has no session but we restored one, open that session in the URL
    if (loaded.currentSessionId && !route.query.session) {
      navigateTo({ path: route.path, query: { ...route.query, session: loaded.currentSessionId } })
    }
  }

  // Persist on change (debounced)
  let saveTimeout: ReturnType<typeof setTimeout> | null = null
  store.$subscribe(() => {
    if (saveTimeout) clearTimeout(saveTimeout)
    saveTimeout = setTimeout(() => {
      saveTimeout = null
      saveToStorage(store.sessions, store.currentSessionId, store.sessionMessages)
    }, 300)
  })
})
