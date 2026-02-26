<script setup lang="ts">
definePageMeta({ middleware: 'auth' })

import type { ChatMessageInSession } from '~/stores/chat-session'
import ChatMessageList from '~/components/auto/chat/MessageList.vue'
import ChatAgentResponseMessage from '~/components/auto/chat/AgentResponseMessage.vue'
import ChatInput from '~/components/auto/chat/ChatInput.vue'

const { t } = useI18n()
const route = useRoute()
const agentStore = useAgentStore()
const sessionStore = useChatSessionStore()
const { fetchAgentResponse } = useAgentApi()

const messagesEndRef = ref<HTMLDivElement | null>(null)

// Sync current session from route; preserve restored session when route has no ?session (reload)
const sessionId = computed(() => (route.query.session as string) || null)
watch(
  sessionId,
  (id) => {
    if (id) {
      sessionStore.setCurrentSession(id)
    } else {
      // Route has no session: keep restored current session and sync URL, or clear if no sessions
      if (sessionStore.sessions.length && sessionStore.currentSessionId) {
        navigateTo({ path: route.path, query: { ...route.query, session: sessionStore.currentSessionId } })
      } else {
        sessionStore.setCurrentSession(null)
      }
    }
  },
  { immediate: true },
)

// Local messages ref, synced from store when session changes; persisted back on change
const messages = ref<ChatMessageInSession[]>([])
watch(
  () => sessionStore.currentSessionId,
  (id) => {
    messages.value = id ? [...sessionStore.getMessages(id)] : []
  },
  { immediate: true },
)
function persistMessages() {
  if (sessionStore.currentSessionId)
    sessionStore.setMessages(sessionStore.currentSessionId, [...messages.value])
}

function scrollToBottom() {
  nextTick(() => {
    messagesEndRef.value?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  })
}

function onSend(payload: { text: string; images?: File[]; moduleId?: string }) {
  const displayText = payload.text?.trim() || (payload.images?.length ? t('chat.attachedFiles') : '')
  if (!displayText && !payload.images?.length) return
  // Ensure we have a session (create one if none)
  if (!sessionStore.currentSessionId) {
    const session = sessionStore.createSession('New chat')
    navigateTo({ path: '/', query: { ...route.query, session: session.id } })
  }
  messages.value.push({
    id: crypto.randomUUID(),
    role: 'user',
    message: displayText || t('chat.attachedFiles'),
  })
  messages.value.push({
    id: crypto.randomUUID(),
    role: 'assistant',
    isAgentResponse: true,
  })
  persistMessages()
  scrollToBottom()
  agentStore.setLastModuleId(payload.moduleId ?? null)
  agentStore.setLoading(true)
  const messagesCopy = messages.value
  const lastAgentIndex = messagesCopy.findLastIndex((m) => m.isAgentResponse)
  setTimeout(() => {
    fetchAgentResponse().then(() => {
      if (lastAgentIndex >= 0 && agentStore.currentResponse != null) {
        const next = [...messages.value]
        const prev = next[lastAgentIndex]
        if (prev?.isAgentResponse) {
          next[lastAgentIndex] = {
            ...prev,
            response: agentStore.currentResponse,
            moduleId: agentStore.lastModuleId,
          }
          messages.value = next
          persistMessages()
        }
      }
      scrollToBottom()
    })
  }, 400)
}

const hasMessages = computed(() => messages.value.length > 0)

const examplePrompts = [
  'Generate HS report',
  'Extract text from an image',
  'Predict HS code for my product',
]

watch(() => agentStore.currentResponse, () => scrollToBottom(), { flush: 'post' })
</script>

<template>
  <main class="flex flex-col h-full max-w-3xl mx-auto px-3 sm:px-4" role="main" aria-label="Chat">
    <!-- First-time: title + input + chips centered in the screen -->
    <div
      v-if="!hasMessages"
      class="flex flex-1 flex-col items-center justify-center px-3 py-6 min-h-0 sm:px-4 sm:py-8"
    >
      <h2 class="text-2xl font-semibold text-gray-800 mb-1 text-center">
        {{ $t('chat.title') || 'How can I help you today?' }}
      </h2>
      <p class="text-gray-500 text-sm mb-6 text-center">
        {{ $t('chat.subtitle') || 'Ask anything. Try an example below.' }}
      </p>
      <div class="w-full max-w-2xl mb-6">
        <ChatInput @send="onSend" />
      </div>
      <div class="flex flex-wrap gap-2 justify-center">
        <button
          v-for="(prompt, i) in examplePrompts"
          :key="i"
          type="button"
          class="px-4 py-2.5 rounded-full border border-gray-200 bg-white text-gray-700 text-sm hover:bg-gray-50 hover:border-gray-300 transition-colors"
          @click="onSend({ text: prompt })"
        >
          {{ prompt }}
        </button>
      </div>
    </div>

    <!-- With messages: scrollable list + fixed bottom input -->
    <template v-else>
      <div class="flex-1 overflow-y-auto scrollbar-hide min-h-0">
        <div class="px-3 py-4 space-y-6 sm:px-4 sm:py-6">
          <ChatMessageList
            :messages="messages"
            :current-response="agentStore.currentResponse"
            :loading="agentStore.loading"
            :last-module-id="agentStore.lastModuleId"
          >
            <template #agent-response="{ response, loading, moduleId }">
              <ChatAgentResponseMessage
                :response="response ?? null"
                :loading="loading"
                :module-id="moduleId ?? null"
              />
            </template>
          </ChatMessageList>

          <div ref="messagesEndRef" class="h-2 shrink-0" aria-hidden />

          <div
            v-if="agentStore.hasError"
            class="rounded-lg bg-red-50 border border-red-200 px-3 py-3 text-sm text-red-700 sm:px-4"
          >
            {{ agentStore.error }}
          </div>
        </div>
      </div>

      <div class="shrink-0 border-t border-gray-200 bg-white px-3 py-3 sm:px-4 sm:py-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
        <ChatInput @send="onSend" />
      </div>
      <!-- Disclaimer (ChatGPT-style): smaller on mobile -->
      <p class="px-3 pb-2 pt-1 text-center text-xs font-normal text-gray-400 sm:text-sm">
        Chat Bot can make mistakes. Check important info.
      </p>
    </template>
  </main>
</template>
