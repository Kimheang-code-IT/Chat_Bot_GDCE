<script setup lang="ts">
/**
 * AgentResponsePanel — dispatches response rendering to per-module cards.
 * Each module owns its own card component in auto/modules/<module>/.
 */
import type { AgentResponse } from '~/types/agent'
import { AgentResponseHelper } from '~/utils'

const props = withDefaults(
  defineProps<{
    response: AgentResponse | null
    moduleId?: string | null
  }>(),
  { moduleId: null },
)

/** For OCR: derive the card-shaped result to pass into ModulesOcrResultCard */
const ocrCardResult = computed(() =>
  AgentResponseHelper.toOcrCardResult(AgentResponseHelper.findOcrTool(props.response)),
)
</script>

<template>
  <section class="w-full">
    <!-- Error -->
    <div v-if="response?.error"
      class="rounded-lg bg-red-50 border border-red-200 px-3 py-2 sm:px-4 sm:py-3 text-xs sm:text-sm text-red-700 wrap-break-word">
      {{ response.error }}
    </div>

    <!-- No response -->
    <div v-else-if="!response" class="text-xs sm:text-sm text-slate-400 italic">
      No response yet.
    </div>

    <!-- Dispatch to per-module card -->
    <template v-else>
      <!-- OCR: ModulesOcrResultCard lives in auto/modules/ocr/ → Nuxt name: ModulesOcrResultCard -->
      <template v-if="moduleId === 'ocr'">
        <ModulesOcrResultCard v-if="ocrCardResult" :result="ocrCardResult" />
        <ModulesDefaultResponseCard v-else :response="response" />
      </template>

      <!-- Prediction: HS code badge + confidence bar -->
      <ModulesPredictionResponseCard v-else-if="moduleId === 'prediction'" :response="response" />

      <!-- Workflow: numbered step list -->
      <ModulesWorkflowResponseCard v-else-if="moduleId === 'workflow'" :response="response" />

      <!-- Report: async pending → structured sections -->
      <ModulesReportResponseCard v-else-if="moduleId === 'report'" :response="response" />

      <!-- RAG: chat text + source chips -->
      <ModulesRagResponseCard v-else-if="moduleId === 'rag'" :response="response" />

      <!-- Default / any unknown module -->
      <ModulesDefaultResponseCard v-else :response="response" />
    </template>
  </section>
</template>