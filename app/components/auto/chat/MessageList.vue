<script setup lang="ts">
import type { AgentResponse } from '~/types/agent'

interface Message {
  id: string
  role: 'user' | 'assistant'
  message?: string
  isAgentResponse?: boolean
  response?: AgentResponse | null
  moduleId?: string | null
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

function slotPropsFor(msg: Message) {
  const isLatest = msg.id === lastAgentMessageId.value
  return {
    message: msg,
    isLatest,
    response: isLatest ? props.currentResponse : msg.response,
    loading: isLatest && props.loading,
    moduleId: isLatest ? props.lastModuleId : msg.moduleId,
  }
}
</script>

<template>
  <div class="message-list flex flex-col gap-4 sm:gap-6">
    <template v-for="msg in messages" :key="msg.id">
      <ChatMessageBubble
        v-if="!msg.isAgentResponse && msg.message"
        :message="msg.message"
        :role="msg.role"
      />
      <slot
        v-else-if="msg.isAgentResponse"
        name="agent-response"
        v-bind="slotPropsFor(msg)"
      />
    </template>
  </div>
</template>
