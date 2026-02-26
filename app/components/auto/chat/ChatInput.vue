<script setup lang="ts">
import { useDisplay } from 'vuetify'

const model = defineModel<string>({ default: '' })

const emit = defineEmits<{
  send: [payload: { text: string; images?: File[]; moduleId?: string }]
}>()

const { mobile: isMobile } = useDisplay()
const fileInputRef = ref<HTMLInputElement | null>(null)
const textareaRef = ref<HTMLTextAreaElement | null>(null)
const textareaRefDesktop = ref<HTMLTextAreaElement | null>(null)
const attachedFiles = ref<File[]>([])
const TEXTAREA_MIN_H = 80
const TEXTAREA_MAX_H = 240
const moduleDropdownOpen = ref(false)
const attachMenuOpen = ref(false)
const selectedModule = ref<{ id: string; label: string; icon: string }>({ id: 'default', label: 'Default', icon: 'mdi-chat-outline' })

const attachMenuItems = [
  { id: 'files', label: 'Add photos & files', icon: 'mdi-paperclip', action: 'files' as const },
  { id: 'image', label: 'Create image', icon: 'mdi-image-edit-outline', action: 'image' as const },
  { id: 'deep', label: 'Deep research', icon: 'mdi-telescope', action: 'deep' as const },
  { id: 'shopping', label: 'Shopping research', icon: 'mdi-shopping-outline', action: 'shopping' as const },
  { id: 'web', label: 'Web search', icon: 'mdi-earth', action: 'web' as const },
]

const modules = [
  { id: 'default', label: 'Default', icon: 'mdi-chat-outline' },
  { id: 'rag', label: 'RAG', icon: 'mdi-database-search-outline' },
  { id: 'workflow', label: 'Workflow', icon: 'mdi-sitemap' },
  { id: 'ocr', label: 'OCR', icon: 'mdi-text-recognition' },
  { id: 'prediction', label: 'Prediction', icon: 'mdi-chart-line' },
  { id: 'report', label: 'Report', icon: 'mdi-file-document-outline' },
]

const canSend = computed(
  () => (model.value?.trim()?.length ?? 0) > 0 || attachedFiles.value.length > 0,
)

function submit() {
  const text = model.value?.trim()
  if (!text && attachedFiles.value.length === 0) return
  emit('send', {
    text: text || '',
    images: attachedFiles.value.length > 0 ? [...attachedFiles.value] : undefined,
    moduleId: selectedModule.value.id,
  })
  model.value = ''
  attachedFiles.value = []
}

function onMicClick() {
  // Placeholder: voice input not implemented yet
  console.info('Voice input coming soon')
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault()
    submit()
  }
}

function getActiveTextarea(): HTMLTextAreaElement | null {
  return isMobile.value ? textareaRef.value : (textareaRefDesktop.value ?? textareaRef.value)
}

function adjustTextareaHeight() {
  nextTick(() => {
    const ta = getActiveTextarea()
    if (!ta) return
    const isMobileTa = isMobile.value
    ta.style.height = 'auto'
    const minH = isMobileTa ? 24 : TEXTAREA_MIN_H
    const maxH = isMobileTa ? 120 : TEXTAREA_MAX_H
    const h = Math.min(Math.max(ta.scrollHeight, minH), maxH)
    ta.style.height = `${h}px`
  })
}

watch(model, () => adjustTextareaHeight(), { flush: 'post' })
onMounted(() => adjustTextareaHeight())

function openFilePicker() {
  attachMenuOpen.value = false
  fileInputRef.value?.click()
}

function toggleAttachMenu(e: Event) {
  e.stopPropagation()
  moduleDropdownOpen.value = false
  attachMenuOpen.value = !attachMenuOpen.value
}

function onAttachAction(action: string) {
  attachMenuOpen.value = false
  if (action === 'files') openFilePicker()
  else if (action === 'image') console.info('Create image – coming soon')
  else if (action === 'deep') console.info('Deep research – coming soon')
  else if (action === 'shopping') console.info('Shopping research – coming soon')
  else if (action === 'web') console.info('Web search – coming soon')
}

function closeAttachMenu() {
  attachMenuOpen.value = false
}

let attachClickOutside: (() => void) | null = null
watch(attachMenuOpen, (open) => {
  if (attachClickOutside) {
    document.removeEventListener('click', attachClickOutside)
    attachClickOutside = null
  }
  if (open) {
    attachClickOutside = () => closeAttachMenu()
    nextTick(() => document.addEventListener('click', attachClickOutside!))
  }
})
onUnmounted(() => {
  if (attachClickOutside) document.removeEventListener('click', attachClickOutside)
})

function onFileChange(e: Event) {
  const input = e.target as HTMLInputElement
  const files = input.files
  if (!files?.length) return
  attachedFiles.value = [...attachedFiles.value, ...Array.from(files)]
  input.value = ''
}

function removeFile(index: number) {
  attachedFiles.value = attachedFiles.value.filter((_, i) => i !== index)
}

function selectModule(m: { id: string; label: string; icon: string }) {
  selectedModule.value = m
  moduleDropdownOpen.value = false
}

function closeDropdown() {
  moduleDropdownOpen.value = false
}

let clickOutsideHandler: (() => void) | null = null
watch(moduleDropdownOpen, (open) => {
  if (clickOutsideHandler) {
    document.removeEventListener('click', clickOutsideHandler)
    clickOutsideHandler = null
  }
  if (open) {
    clickOutsideHandler = () => closeDropdown()
    nextTick(() => document.addEventListener('click', clickOutsideHandler!))
  }
})

onUnmounted(() => {
  if (clickOutsideHandler) document.removeEventListener('click', clickOutsideHandler)
  if (attachClickOutside) document.removeEventListener('click', attachClickOutside)
})

function formatFileSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}
</script>

<template>
  <div class="relative rounded-xl border border-gray-200 bg-white shadow-sm transition-colors focus-within:border-gray-300 focus-within:shadow-md sm:rounded-[8px] sm:bg-gray-50 focus-within:sm:bg-white">
    <input
      ref="fileInputRef"
      type="file"
      accept="image/*,.pdf"
      multiple
      class="hidden"
      aria-hidden
      @change="onFileChange"
    >

    <!-- Mobile: single horizontal bar — [+] [Ask anything] [mic] [send] -->
    <div class="flex sm:hidden flex-col gap-1.5">
      <div class="flex items-center gap-2 px-3 py-2.5 rounded-xl border-0">
        <div class="relative shrink-0">
          <button
            type="button"
            class="flex h-10 w-10 items-center justify-center rounded-full text-gray-700 transition-colors hover:bg-gray-100"
            aria-label="Attach or add options"
            :aria-expanded="attachMenuOpen"
            @click="toggleAttachMenu"
          >
            <v-icon icon="mdi-plus" size="default" class="text-inherit" />
          </button>
          <div
            v-if="attachMenuOpen"
            class="absolute left-0 bottom-full mb-1 z-20 min-w-[140px] max-w-[min(200px,calc(100vw-2rem))] rounded-lg border border-gray-200 bg-white py-1 shadow-lg"
            role="menu"
            @click.stop
          >
            <button
              v-for="item in attachMenuItems"
              :key="item.id"
              type="button"
              role="menuitem"
              class="flex w-full items-center gap-3 px-3 py-2.5 text-left text-sm text-gray-800 hover:bg-gray-100"
              @click="onAttachAction(item.action)"
            >
              <v-icon :icon="item.icon" size="small" class="text-gray-600 shrink-0" />
              <span>{{ item.label }}</span>
            </button>
            <div class="border-t border-gray-100 my-1" />
            <button
              type="button"
              role="menuitem"
              class="flex w-full items-center justify-between gap-2 px-3 py-2.5 text-left text-sm text-gray-800 hover:bg-gray-100"
              @click="attachMenuOpen = false"
            >
              <span class="flex items-center gap-3">
                <v-icon icon="mdi-dots-horizontal" size="small" class="text-gray-600 shrink-0" />
                More
              </span>
              <v-icon icon="mdi-chevron-right" size="x-small" class="text-gray-400" />
            </button>
          </div>
        </div>
      <textarea
        ref="textareaRef"
        v-model="model"
        :placeholder="$t('chat.placeholderMobile') || 'Ask anything'"
        rows="1"
        class="min-h-0 flex-1 resize-none border-0 bg-transparent py-2 text-sm text-gray-800 placeholder-gray-400 outline-none"
        style="height: 24px; min-height: 24px"
        aria-label="Message input"
        @keydown="onKeydown"
        @input="adjustTextareaHeight"
      />
      <button
        type="button"
        class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-gray-600 transition-colors hover:bg-gray-100"
        aria-label="Voice input"
        @click.prevent="onMicClick"
      >
        <v-icon icon="mdi-microphone" size="default" class="text-inherit" />
      </button>
      <button
        type="button"
        :disabled="!canSend"
        class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gray-800 text-white transition-colors hover:bg-gray-700 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-gray-800"
        aria-label="Send message"
        @click.prevent="submit"
      >
        <v-icon icon="mdi-arrow-up" size="small" class="text-inherit" />
      </button>
      </div>
      <!-- Mobile: attached files below bar -->
      <div v-if="attachedFiles.length" class="flex flex-wrap gap-1.5 px-1">
        <div
          v-for="(file, i) in attachedFiles"
          :key="i"
          class="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-gray-100 border border-gray-200 text-xs text-gray-700 max-w-full"
        >
          <span class="truncate max-w-[80px]">{{ file.name }}</span>
          <span class="text-gray-400">{{ formatFileSize(file.size) }}</span>
          <button
            type="button"
            class="p-0.5 rounded hover:bg-gray-200 text-gray-500"
            aria-label="Remove file"
            @click="removeFile(i)"
          >
            <v-icon icon="mdi-close" size="x-small" class="text-inherit" />
          </button>
        </div>
      </div>
    </div>

    <!-- Desktop: stacked textarea + toolbar -->
    <div class="hidden sm:block">
      <textarea
        ref="textareaRefDesktop"
        v-model="model"
        :placeholder="$t('chat.placeholder') || 'Message AI Agent…'"
        rows="1"
        class="w-full min-h-[20px] max-h-[240px] resize-none text-sm font-normal overflow-y-auto border-0 bg-transparent px-4 pt-3 pb-1 text-gray-800 placeholder-gray-400 outline-none rounded-t-2xl"
        style="height: 40px"
        aria-label="Message input"
        @keydown="onKeydown"
        @input="adjustTextareaHeight"
      />

      <div v-if="attachedFiles.length" class="px-4 pb-2 flex flex-wrap gap-2">
        <div
          v-for="(file, i) in attachedFiles"
          :key="i"
          class="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-white border border-gray-200 text-sm text-gray-700"
        >
          <span class="truncate max-w-[120px]">{{ file.name }}</span>
          <span class="text-gray-400 text-xs">{{ formatFileSize(file.size) }}</span>
          <button
            type="button"
            class="p-0.5 rounded hover:bg-gray-100 text-gray-500 hover:text-gray-700"
            aria-label="Remove file"
            @click="removeFile(i)"
          >
            <v-icon icon="mdi-close" size="x-small" class="text-inherit" />
          </button>
        </div>
      </div>

      <div class="flex items-center justify-between px-2 pb-2 pt-0 min-h-[44px]">
        <div class="flex items-center gap-1">
          <div class="relative">
            <button
              type="button"
              class="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg p-2 text-gray-600 transition-colors hover:bg-gray-200 hover:text-gray-800"
              aria-label="Attach or add options"
              :aria-expanded="attachMenuOpen"
              @click="toggleAttachMenu"
            >
              <v-icon icon="mdi-paperclip" size="small" class="text-inherit" />
            </button>
            <div
              v-if="attachMenuOpen"
              class="absolute left-0 bottom-full mb-1 z-20 min-w-[140px] max-w-[min(200px,calc(100vw-2rem))] rounded-lg border border-gray-200 bg-white py-1 shadow-lg"
              role="menu"
              @click.stop
            >
              <button
                v-for="item in attachMenuItems"
                :key="item.id"
                type="button"
                role="menuitem"
                class="flex w-full items-center gap-3 px-3 py-2.5 text-left text-sm text-gray-800 hover:bg-gray-100"
                @click="onAttachAction(item.action)"
              >
                <v-icon :icon="item.icon" size="small" class="text-gray-600 shrink-0" />
                <span>{{ item.label }}</span>
              </button>
              <div class="border-t border-gray-100 my-1" />
              <button
                type="button"
                role="menuitem"
                class="flex w-full items-center justify-between gap-2 px-3 py-2.5 text-left text-sm text-gray-800 hover:bg-gray-100"
                @click="attachMenuOpen = false"
              >
                <span class="flex items-center gap-3">
                  <v-icon icon="mdi-dots-horizontal" size="small" class="text-gray-600 shrink-0" />
                  More
                </span>
                <v-icon icon="mdi-chevron-right" size="x-small" class="text-gray-400" />
              </button>
            </div>
          </div>
          <div class="relative">
            <button
              type="button"
              class="flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-md px-2.5 py-1.5 text-sm font-medium text-primary transition-colors hover:bg-blue-50"
              aria-haspopup="listbox"
              :aria-expanded="moduleDropdownOpen"
              @click.stop="moduleDropdownOpen = !moduleDropdownOpen"
            >
              <v-icon :icon="selectedModule.icon" size="x-small" class="shrink-0 text-inherit" />
              <span>{{ selectedModule.label }}</span>
              <v-icon
                icon="mdi-chevron-down"
                size="x-small"
                class="text-inherit transition-transform"
                :class="moduleDropdownOpen && 'rotate-180'"
              />
            </button>
            <div
              v-if="moduleDropdownOpen"
              class="absolute left-0 bottom-full mb-1 py-1 min-w-[140px] max-w-[min(200px,calc(100vw-2rem))] rounded-md border border-gray-200 bg-white shadow-lg z-10"
              role="listbox"
              @click.stop
            >
              <button
                v-for="m in modules"
                :key="m.id"
                type="button"
                role="option"
                class="flex w-full items-center gap-2.5 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-sm"
                :class="{ 'bg-blue-50 text-blue-700': selectedModule.id === m.id }"
                @click="selectModule(m)"
              >
                <v-icon :icon="m.icon" size="x-small" class="shrink-0 text-inherit" />
                <span>{{ m.label }}</span>
              </button>
            </div>
          </div>
        </div>
        <div class="flex items-center gap-1">
          <button
            type="button"
            class="flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-lg p-2 text-gray-600 transition-colors hover:bg-gray-200 hover:text-gray-800"
            aria-label="Voice input"
            @click.prevent="onMicClick"
          >
            <v-icon icon="mdi-microphone" size="small" class="text-inherit" />
          </button>
          <button
            type="button"
            :disabled="!canSend"
            class="flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full bg-gray-200 p-3 text-gray-600 transition-colors hover:bg-gray-300 hover:text-gray-800 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-gray-200 disabled:hover:text-gray-600"
            aria-label="Send message"
            @click.prevent="submit"
          >
            <v-icon icon="mdi-send" size="default" class="text-inherit" />
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
