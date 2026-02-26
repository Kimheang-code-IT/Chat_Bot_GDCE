<script setup lang="ts">
import type { AgentResponse } from '~/types/agent'
import AgentResponsePanel from '~/components/auto/chat/AgentResponsePanel.vue'

interface Props {
  response: AgentResponse | null
  loading?: boolean
  moduleId?: string | null
}

withDefaults(defineProps<Props>(), { loading: false, moduleId: null })
</script>

<template>
  <div class="flex gap-2 w-full justify-start sm:gap-3">
    <!-- Avatar -->
    <div class="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gray-100 flex items-center justify-center shrink-0 text-gray-600">
      <v-icon icon="mdi-robot-outline" size="small" class="text-inherit" />
    </div>
    <!-- Content: loading state or actual response (ChatGPT-style bubble) -->
    <div class="flex-1 min-w-0 max-w-[92%] sm:max-w-[80%] rounded-2xl rounded-bl-sm bg-white border border-gray-200/80 shadow-sm overflow-hidden">
      <!-- Thinking UI: show before response is back -->
      <div
        v-if="!response"
        class="px-3 py-4 sm:px-4 sm:py-5 flex items-center gap-2.5 text-gray-500"
        aria-live="polite"
      >
        <div class="flex gap-1.5" :class="{ 'opacity-100': loading, 'opacity-70': !loading }">
          <span class="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style="animation-delay: 0ms" />
          <span class="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style="animation-delay: 150ms" />
          <span class="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style="animation-delay: 300ms" />
        </div>
        <span class="text-sm">{{ loading ? ($t('agent.thinking') || 'Thinking…') : 'Preparing…' }}</span>
      </div>
      <!-- AI response (only one mode / tool type) -->
      <AgentResponsePanel v-else :response="response" :module-id="moduleId" />
    </div>
  </div>
</template>
