import type { AgentResponse } from '../types/agent'

export interface ChatMessageAttachment {
  type: 'image' | 'file';
  url: string;
  name: string;
  mime: string;
}

export interface ChatMessageInSession {
  id: string
  role: 'user' | 'assistant'
  message?: string
  attachments?: ChatMessageAttachment[]
  isAgentResponse?: boolean
  response?: AgentResponse | null
  moduleId?: string | null
  /** Optional suggested follow-up line shown below the response (e.g. from AI). */
  suggestedResponse?: string
}

export interface ChatSession {
  id: string
  title: string
  createdAt: Date
}

export const useChatSessionStore = defineStore('chatSession', {
  state: () => ({
    sessions: [] as ChatSession[],
    currentSessionId: null as string | null,
    sessionMessages: {} as Record<string, ChatMessageInSession[]>,
    newChatDialogOpen: false,
    sidebarOpen: true,
    /** true = icon-only (narrow), false = full width */
    sidebarCollapsed: false,
  }),

  getters: {
    currentSession(state): ChatSession | null {
      if (!state.currentSessionId) return null
      return state.sessions.find((s) => s.id === state.currentSessionId) ?? null
    },

    sessionsByDate(state) {
      const byDay: { label: string; sessions: ChatSession[] }[] = []
      const today = new Date()
      today.setHours(0, 0, 0, 0)
      const sorted = [...state.sessions].sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      )
      for (const s of sorted) {
        const d = new Date(s.createdAt)
        d.setHours(0, 0, 0, 0)
        const diff = (today.getTime() - d.getTime()) / (24 * 60 * 60 * 1000)
        let label = 'Older'
        if (diff === 0) label = 'Today'
        else if (diff === 1) label = 'Yesterday'
        const group = byDay.find((g) => g.label === label)
        if (group) group.sessions.push(s)
        else byDay.push({ label, sessions: [s] })
      }
      return byDay
    },
  },

  actions: {
    createSession(title: string): ChatSession {
      const id = crypto.randomUUID()
      const session: ChatSession = {
        id,
        title: title.trim() || 'New chat',
        createdAt: new Date(),
      }
      this.sessions.unshift(session)
      this.sessionMessages[id] = []
      this.currentSessionId = id
      return session
    },

    setCurrentSession(id: string | null) {
      this.currentSessionId = id
    },

    setNewChatDialogOpen(open: boolean) {
      this.newChatDialogOpen = open
    },

    setSidebarOpen(open: boolean) {
      this.sidebarOpen = open
    },

    toggleSidebar() {
      this.sidebarOpen = !this.sidebarOpen
    },

    setSidebarCollapsed(collapsed: boolean) {
      this.sidebarCollapsed = collapsed
    },

    /** Toggle between icon-only (narrow) and full sidebar */
    toggleSidebarCollapsed() {
      this.sidebarCollapsed = !this.sidebarCollapsed
    },

    /** Open sidebar in icon-only mode, or cycle narrow ↔ full when already open */
    toggleSidebarFromNavbar() {
      if (!this.sidebarOpen) {
        this.sidebarOpen = true
        this.sidebarCollapsed = true
      } else {
        this.sidebarCollapsed = !this.sidebarCollapsed
      }
    },

    getMessages(sessionId: string): ChatMessageInSession[] {
      return this.sessionMessages[sessionId] ?? []
    },

    setMessages(sessionId: string, messages: ChatMessageInSession[]) {
      this.sessionMessages[sessionId] = messages
    },

    appendMessage(sessionId: string, message: ChatMessageInSession) {
      if (!this.sessionMessages[sessionId]) this.sessionMessages[sessionId] = []
      this.sessionMessages[sessionId].push(message)
    },

    updateMessage(sessionId: string, index: number, updates: Partial<ChatMessageInSession>) {
      const list = this.sessionMessages[sessionId]
      if (!list || index < 0 || index >= list.length) return
      const current = list[index]
      list[index] = { ...current, ...updates } as ChatMessageInSession
    },

    renameSession(sessionId: string, title: string) {
      const session = this.sessions.find((s) => s.id === sessionId)
      if (session) session.title = title.trim() || session.title
    },

    deleteSession(sessionId: string) {
      this.sessions = this.sessions.filter((s) => s.id !== sessionId)
      delete this.sessionMessages[sessionId]
      if (this.currentSessionId === sessionId) {
        const next = this.sessions[0]
        this.currentSessionId = next ? next.id : null
      }
    },
  },
})
