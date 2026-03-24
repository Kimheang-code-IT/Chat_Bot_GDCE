<script setup lang="ts">
import type { AgentResponse } from '~/types/agent'

import type { ChatMessageAttachment } from '~/stores/chat-session'

interface Message {
  id: string
  role: 'user' | 'assistant'
  message?: string
  attachments?: ChatMessageAttachment[]
  isAgentResponse?: boolean
  response?: AgentResponse | null
  moduleId?: string | null
  suggestedResponse?: string
}

interface Props {
  messages: Message[]
  currentResponse?: AgentResponse | null
  loading?: boolean
  lastModuleId?: string | null
}

const props = withDefaults(defineProps<Props>(), {
  currentResponse: null,
  loading: false,
  lastModuleId: null,
})

const lastAgentMessageId = computed(() => {
  const last = [...props.messages].reverse().find((m) => m.isAgentResponse)
  return last?.id ?? null
})

const emit = defineEmits<{
  'ask-about-image': [payload: { imageUrl: string; prompt: string }]
}>()

function slotPropsFor(msg: Message) {
  const isLatest = msg.id === lastAgentMessageId.value
  // Only use the live store response when actively loading — once loading is false
  // we always use the message's own persisted data to prevent stale cross-message leakage.
  const useLive = isLatest && props.loading
  return {
    message: msg,
    isLatest,
    response: useLive ? props.currentResponse : msg.response,
    loading: isLatest && props.loading,
    moduleId: useLive ? props.lastModuleId : msg.moduleId,
    suggestedResponse: msg.suggestedResponse,
  }
}
</script>

<template>
  <div class="message-list flex flex-col gap-4 sm:gap-6 min-w-0">
    <template v-for="msg in messages" :key="msg.id">
      <ChatMessageBubble v-if="!msg.isAgentResponse && (msg.message || msg.attachments?.length)"
        :message="msg.message ?? ''" :role="msg.role" :attachments="msg.attachments"
        :module-id="msg.moduleId ?? undefined" @ask-about-image="emit('ask-about-image', $event)" />
      <slot v-else-if="msg.isAgentResponse" name="agent-response" v-bind="slotPropsFor(msg)" />
    </template>
  </div>
</template>
