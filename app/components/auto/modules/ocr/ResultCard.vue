<script setup lang="ts">
/**
 * OCR result card: one file per response type. Click to switch view (Text / Table / Markdown / JSON / List / XLSX).
 * Each view type = one component in auto/ocr.
 */
import type { OcrToolResult } from '~/types/tools/ocr'
import { copyTextToClipboard, notifySuccess, notifyError } from '~/utils'

const props = defineProps<{
  result: OcrToolResult
}>()

const addOcrActionMessage = inject<(content: string) => void>('addOcrActionMessage')

const copied = ref(false)
const viewMode = ref<'text' | 'table' | 'markdown' | 'json' | 'list' | 'xlsx'>('text')

const extractedText = computed(() => props.result?.data?.text?.trim() || '')
const hasText = computed(() => extractedText.value.length > 0)

const viewOptions = [
  { id: 'text' as const, label: 'Text', icon: 'mdi-format-text' },
  { id: 'table' as const, label: 'Table', icon: 'mdi-table' },
  { id: 'markdown' as const, label: 'Markdown', icon: 'mdi-language-markdown' },
  { id: 'json' as const, label: 'JSON', icon: 'mdi-code-json' },
  { id: 'list' as const, label: 'List', icon: 'mdi-format-list-bulleted' },
  { id: 'xlsx' as const, label: 'XLSX', icon: 'mdi-file-excel' },
]

async function handleCopy() {
  if (!extractedText.value) return
  try {
    await copyTextToClipboard(extractedText.value)
    copied.value = true
    notifySuccess('Text copied to clipboard')
    setTimeout(() => { copied.value = false }, 2000)
  } catch {
    notifyError('Failed to copy text')
  }
}

function handleAction(action: string) {
  if (!addOcrActionMessage || !extractedText.value) return
  const actions: Record<string, string> = {
    translate: `Translate this text to English:\n\n${extractedText.value}`,
    summarize: `Summarize this text:\n\n${extractedText.value}`,
    extract: `Extract key information from this text:\n\n${extractedText.value}`,
    questions: `Generate questions based on this text:\n\n${extractedText.value}`,
  }
  const message = actions[action]
  if (message) addOcrActionMessage(message)
}

function setView(mode: typeof viewMode.value) {
  viewMode.value = mode
}
</script>

<template>
  <v-card variant="outlined" class="rounded-lg border-slate-200 overflow-hidden">
    <v-card-text class="space-y-2 sm:space-y-3 p-3 sm:p-4">
      <!-- Header -->
      <div class="flex items-center gap-2 flex-wrap">
        <v-icon size="small" color="primary">mdi-text-recognition</v-icon>
        <span class="text-[11px] sm:text-xs font-semibold uppercase tracking-wide text-slate-600">
          OCR Result
        </span>
        <v-chip v-if="result.status" size="x-small"
          :color="result.status === 'success' ? 'success' : result.status === 'error' ? 'error' : 'warning'"
          variant="flat">
          {{ result.status }}
        </v-chip>
      </div>

      <!-- Error -->
      <v-alert v-if="result.status === 'error' && result.error?.message" type="error" density="compact" variant="tonal"
        class="text-xs">
        {{ result.error.message || 'OCR failed' }}
      </v-alert>

      <!-- Content: view switcher + current view -->
      <div v-if="hasText" class="space-y-2">
        <!-- View type tabs (click to switch); mobile: larger touch targets -->
        <div class="flex flex-wrap gap-1.5 sm:gap-1">
          <button v-for="opt in viewOptions" :key="opt.id" type="button"
            class="flex items-center gap-1.5 rounded-md px-3 py-2 sm:px-2.5 sm:py-1.5 text-xs font-medium transition-colors touch-manipulation min-h-[36px] sm:min-h-0"
            :class="viewMode === opt.id ? 'bg-primary text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200 active:bg-slate-300'"
            @click="setView(opt.id)">
            <v-icon :icon="opt.icon" size="x-small" />
            {{ opt.label }}
          </button>
        </div>

        <!-- One file per type: render the selected view (all live in auto/modules/ocr/ → ModulesOcr*) -->
        <ModulesOcrTextView v-if="viewMode === 'text'" :content="extractedText" />
        <ModulesOcrTableView v-else-if="viewMode === 'table'" :content="extractedText" />
        <ModulesOcrMarkdownView v-else-if="viewMode === 'markdown'" :content="extractedText" />
        <ModulesOcrJsonView v-else-if="viewMode === 'json'" :content="extractedText" />
        <ModulesOcrListView v-else-if="viewMode === 'list'" :content="extractedText" />
        <ModulesOcrXlsxView v-else-if="viewMode === 'xlsx'" :content="extractedText" />
      </div>

      <!-- No text -->
      <div v-else-if="result.status === 'success'" class="text-xs text-slate-500 italic">
        No text detected
      </div>

      <!-- Action buttons (Copy, Translate, Summarize, Extract); mobile: touch-friendly -->
      <div v-if="hasText" class="flex flex-wrap gap-1.5 sm:gap-2">
        <v-btn size="small" variant="outlined" prepend-icon="mdi-content-copy" @click="handleCopy">
          {{ copied ? 'Copied!' : 'Copy' }}
        </v-btn>
        <v-btn size="small" variant="outlined" prepend-icon="mdi-translate" @click="handleAction('translate')">
          Translate
        </v-btn>
        <v-btn size="small" variant="outlined" prepend-icon="mdi-text-box-outline" @click="handleAction('summarize')">
          Summarize
        </v-btn>
        <v-btn size="small" variant="outlined" prepend-icon="mdi-file-document-outline"
          @click="handleAction('extract')">
          Extract Info
        </v-btn>
      </div>

      <!-- Metadata -->
      <div v-if="result.data?.language || result.data?.pages || result.data?.tableDetected"
        class="pt-2 border-t border-slate-100">
        <div class="flex flex-wrap gap-3 text-xs text-slate-500">
          <span v-if="result.data.language" class="flex items-center gap-1">
            <v-icon size="x-small">mdi-translate</v-icon>
            {{ result.data.language }}
          </span>
          <span v-if="result.data.pages" class="flex items-center gap-1">
            <v-icon size="x-small">mdi-file-document</v-icon>
            {{ result.data.pages }} {{ result.data.pages === 1 ? 'page' : 'pages' }}
          </span>
          <span v-if="result.data.tableDetected" class="flex items-center gap-1">
            <v-icon size="x-small">mdi-table</v-icon>
            Table detected
          </span>
        </div>
      </div>
    </v-card-text>
  </v-card>
</template>
