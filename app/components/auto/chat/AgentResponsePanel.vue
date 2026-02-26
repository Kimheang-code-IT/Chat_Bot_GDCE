<script setup lang="ts">
import type { AgentResponse, AgentToolResult, ChatStreamChunk } from '~/types/agent'

const props = defineProps<{
  response: AgentResponse | null
  moduleId?: string | null
}>()

/** Get main message text from first chat tool's streamChunks (ChatGPT-style primary content) */
const primaryMessage = computed(() => {
  if (!props.response?.tools?.length) return ''
  const chatTool = props.response.tools.find(
    (t: AgentToolResult) => t.type === 'chat' && 'streamChunks' in t && Array.isArray((t as { streamChunks?: ChatStreamChunk[] }).streamChunks),
  ) as { streamChunks?: ChatStreamChunk[] } | undefined
  const chunks = chatTool?.streamChunks
  if (!chunks?.length) return ''
  return chunks.map((c) => c.chunk).join('').trim()
})

/** Other tools (non-chat) to show in a compact section */
const otherTools = computed(() => {
  if (!props.response?.tools?.length) return []
  return props.response.tools.filter((t: AgentToolResult) => {
    if (t.type === 'chat') return false
    return true
  })
})

const hasPrimaryMessage = computed(() => primaryMessage.value.length > 0)
/** Always show all non-chat tools so the full agent-response.json is visible */
const showOtherTools = computed(() => otherTools.value.length > 0)
</script>

<template>
  <div class="agent-response-panel">
    <!-- Error -->
    <div
      v-if="response?.error"
      class="rounded-lg bg-red-50 px-3 py-3 text-sm text-red-700 border border-red-100 sm:px-4"
    >
      {{ response.error }}
    </div>

    <!-- No response -->
    <template v-else-if="!response">
      <p class="px-3 py-3 text-sm text-gray-500 sm:px-4">No response.</p>
    </template>

    <template v-else>
      <!-- Primary message (ChatGPT-style: main text from chat tool) -->
      <div
        v-if="hasPrimaryMessage"
        class="prose-panel px-3 py-3 text-sm leading-relaxed text-gray-800 whitespace-pre-wrap wrap-break-word sm:px-4 sm:py-4 sm:text-[15px]"
      >
        {{ primaryMessage }}
      </div>

      <!-- Fallback when no chat text: show status -->
      <div
        v-else-if="response.tools?.length"
        class="px-3 py-3 text-sm text-gray-500 sm:px-4"
      >
        <span class="font-medium text-gray-700">Status:</span> {{ response.status }}
      </div>

      <!-- All other tools: workflow, ocr, prediction, report, chart, image, structured -->
      <div
        v-if="showOtherTools"
        class="border-t border-gray-100 mt-3 pt-3 space-y-2 px-3 pb-4 sm:px-4"
      >
        <p class="text-xs font-medium text-gray-400 uppercase tracking-wide mb-2">
          Details
        </p>
        <div
          v-for="(tool, i) in otherTools"
          :key="i"
          class="rounded-lg bg-white/80 border border-gray-100 px-3 py-2.5 text-sm"
        >
          <div class="font-medium text-gray-700 mb-1 wrap-break-word">
            {{ tool.toolName }}
            <span class="ml-1.5 text-xs font-normal text-gray-400">({{ tool.type }})</span>
          </div>
          <!-- Workflow: intent + steps -->
          <div v-if="tool.type === 'workflow' && 'data' in tool && tool.data" class="text-gray-600 space-y-0.5">
            <p v-if="'intent' in tool.data" class="text-gray-800">{{ (tool.data as { intent?: string }).intent }}</p>
            <ul v-if="'workflowSteps' in tool.data" class="list-disc list-inside text-gray-600">
              <li v-for="(step, j) in (tool.data as { workflowSteps?: string[] }).workflowSteps" :key="j">{{ step }}</li>
            </ul>
          </div>
          <!-- OCR: text -->
          <p v-else-if="tool.type === 'ocr' && 'data' in tool && tool.data && 'text' in tool.data" class="text-gray-600">
            {{ (tool.data as { text?: string }).text }}
          </p>
          <!-- Prediction: hsCode, confidence, etc. -->
          <div v-else-if="tool.type === 'prediction' && 'data' in tool && tool.data" class="text-gray-600">
            <template v-if="'hsCode' in (tool.data as object)">
              <span class="text-gray-800 font-medium">HS Code:</span> {{ (tool.data as { hsCode?: string }).hsCode }}
              <span v-if="'confidence' in (tool.data as object)" class="ml-2 text-gray-500">
                ({{ ((tool.data as { confidence?: number }).confidence ?? 0) * 100 }}%)
              </span>
            </template>
            <template v-else-if="'predictedVolume' in (tool.data as object)">
              <span class="text-gray-800 font-medium">Predicted:</span> {{ (tool.data as { predictedVolume?: number }).predictedVolume }}
              <span v-if="'year' in (tool.data as object)" class="text-gray-500"> ({{ (tool.data as { year?: number }).year }})</span>
            </template>
          </div>
          <!-- Structured: formatted output summary -->
          <div v-else-if="tool.type === 'structured' && 'data' in tool && tool.data && 'formattedOutput' in (tool.data as object)" class="text-gray-600">
            <pre class="text-xs bg-gray-50 rounded p-2 overflow-x-auto max-w-full overflow-y-hidden touch-pan-x select-text">{{ JSON.stringify((tool.data as { formattedOutput?: object }).formattedOutput, null, 2) }}</pre>
          </div>
          <!-- Report/Chart/Image: task id or pending -->
          <p v-else-if="'taskId' in tool" class="text-gray-500">
            {{ tool.status === 'pending' ? 'Pending…' : '' }} <span class="text-gray-400">{{ (tool as { taskId?: string }).taskId }}</span>
          </p>
          <p v-else class="text-gray-500">—</p>
        </div>
      </div>

      <!-- No tools at all -->
      <p v-if="!response.tools?.length" class="px-3 py-3 text-sm text-gray-500 sm:px-4">No tools in response.</p>
    </template>
  </div>
</template>

<style scoped>
.agent-response-panel {
  @apply w-full;
}
.prose-panel {
  line-height: 1.7;
  max-width: 100%;
}
@media (min-width: 640px) {
  .prose-panel {
    max-width: 65ch;
  }
}
</style>
