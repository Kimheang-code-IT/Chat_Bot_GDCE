<script setup lang="ts">
definePageMeta({ middleware: 'auth' })

import ChatMessageList from '~/components/auto/chat/MessageList.vue'
import ChatAgentResponseMessage from '~/components/auto/chat/AgentResponseMessage.vue'
import ChatInput from '~/components/auto/chat/ChatInput.vue'

const messagesEndRef = ref<HTMLDivElement | null>(null)
const { t } = useI18n()
const {
  messages,
  addOcrActionMessage,
  onSend,
  onAskAboutImage,
  hasMessages,
  agentStore,
} = useChat(messagesEndRef)

provide('addOcrActionMessage', addOcrActionMessage)

const examplePrompts = [
  'Generate HS report',
  'Extract text from an image',
  'Predict HS code for my product',
]
</script>

<template>
  <main class="flex flex-col h-full max-w-3xl mx-auto px-3 sm:px-4" role="main" aria-label="Chat">
    <!-- First-time: title + input + chips centered in the screen -->
    <div
      v-if="!hasMessages"
      class="flex flex-1 flex-col items-center justify-center px-3 py-4 min-h-0 sm:px-4 sm:py-8"
    >
      <h2 class="text-xl sm:text-3xl font-semibold text-gray-800 mb-3 sm:mb-4 text-center max-w-full px-1">
        {{ t('chat.title') || 'How can I help you today?' }}
      </h2>
      <p class="text-gray-500 font-normal text-xs sm:text-sm mb-4 sm:mb-6 text-center max-w-full px-1">
        {{ t('chat.subtitle') || 'Ask anything. Try an example below.' }}
      </p>
      <div class="w-full max-w-2xl mb-4 sm:mb-6 px-0 min-w-0">
        <ChatInput @send="onSend" />
      </div>
      <div class="flex flex-wrap gap-2 justify-center px-2">
        <button
          v-for="(prompt, i) in examplePrompts"
          :key="i"
          type="button"
          class="px-3 py-2 sm:px-4 sm:py-2.5 rounded-full border border-gray-200 bg-white text-gray-700 text-xs sm:text-sm hover:bg-gray-50 active:bg-gray-100 hover:border-gray-300 transition-colors touch-manipulation min-h-11 sm:min-h-0"
          @click="onSend({ text: prompt })"
        >
          {{ prompt }}
        </button>
      </div>
    </div>

    <!-- With messages: scrollable list + fixed bottom input -->
    <template v-else>
      <div class="flex-1 overflow-y-auto scrollbar-hide min-h-0 overflow-x-hidden">
        <div class="px-2 py-3 space-y-3 sm:px-4 sm:py-4 sm:space-y-4">
          <ChatMessageList
            :messages="messages"
            :current-response="agentStore.currentResponse"
            :loading="agentStore.loading"
            :last-module-id="agentStore.lastModuleId"
            @ask-about-image="onAskAboutImage"
          >
            <template #agent-response="{ response, loading, moduleId, suggestedResponse }">
              <ChatAgentResponseMessage
                :response="response ?? null"
                :loading="loading"
                :module-id="moduleId ?? null"
                :suggested-response="suggestedResponse ?? ''"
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

      <div class="shrink-0 bg-white px-2 py-2 sm:px-3 sm:py-3 min-w-0 pb-[env(safe-area-inset-bottom,0)]">
        <ChatInput @send="onSend" />
      </div>
      <!-- Disclaimer (ChatGPT-style): smaller on mobile -->
      <p class="px-2 sm:px-3 pb-1 pt-0 text-center text-[10px] sm:text-xs font-normal text-gray-400">
        Chat Bot can make mistakes. Check important info.
      </p>
    </template>
  </main>
</template>
