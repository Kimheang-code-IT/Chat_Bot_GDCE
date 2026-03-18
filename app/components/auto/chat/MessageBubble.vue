<script setup lang="ts">
import { ModuleRegistry } from '~/utils/modules'

interface Attachment {
  type: 'image'
  url: string
}
interface Props {
  message: string
  role: 'user' | 'assistant'
  attachments?: Attachment[]
  moduleId?: string
}
const props = withDefaults(defineProps<Props>(), { attachments: () => [] })

const emit = defineEmits<{
  'ask-about-image': [payload: { imageUrl: string; prompt: string }]
}>()

const { imageUrl: fullscreenImageUrl, isOpen: fullscreenOpen, openImage, closeImage: closeFullscreen } = useFullscreen()

const moduleHandler = computed(() => {
  if (!props.moduleId || props.moduleId === 'default') return null
  return ModuleRegistry.get(props.moduleId)
})
</script>

<template>
  <div class="flex min-w-0" :class="role === 'user' ? 'justify-end' : 'justify-start'">
    <div class="flex gap-1.5 sm:gap-2 w-full max-w-full min-w-0"
      :class="role === 'user' ? 'flex-row-reverse' : 'flex-row-reverse'">
      <!-- Avatar -->
      <v-avatar v-if="role === 'assistant'" color="emerald-darken-1" size="32" class="shrink-0 mt-0.5">
        <v-icon icon="mdi-robot-outline" color="white" size="small" />
      </v-avatar>
      <div v-else class="w-8 h-8 shrink-0"></div> <!-- Placeholder for alignment -->
      <!-- Message content: images + text (align right for user) -->
      <div class="flex flex-col gap-1.5 sm:gap-2 min-w-0 flex-1 overflow-hidden"
        :class="role === 'user' ? 'items-end' : 'items-start'" dir="ltr">

        <!-- Module Badge -->
        <div v-if="moduleHandler && role === 'user'" class="flex justify-end mb-0.5 mt-1">
          <v-chip size="x-small" variant="tonal"
            class="bg-indigo-50/50! text-[10px] font-semibold text-indigo-700! border border-indigo-100 uppercase tracking-wider"
            :prepend-icon="moduleHandler.icon">
            <span class="ml-1">{{ moduleHandler.label }}</span>
          </v-chip>
        </div>

        <!-- Sent images (show in chat) -->
        <div v-if="role === 'user' && attachments?.length"
          class="flex flex-wrap gap-1.5 sm:gap-2 rounded-xl border border-slate-200/60 w-fit max-w-full">
          <button v-for="(att, i) in attachments" :key="i" type="button"
            class="rounded-lg overflow-hidden border border-slate-200 p-0 block cursor-pointer hover:opacity-90 active:opacity-80 transition-opacity focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-1 shrink-0 touch-manipulation"
            @click="openImage(att.url)">
            <img :src="att.url" :alt="`Attachment ${i + 1}`"
              class="rounded-lg object-cover w-24 h-24 sm:w-28 sm:h-28 pointer-events-none" />
          </button>
        </div>
        <!-- Message text -->
        <v-card v-if="message?.trim()" variant="flat" class="rounded-2xl! w-fit max-w-full overflow-wrap-anywhere"
          :class="role === 'user' ? 'bg-gray-300 text-gray-800 rounded-tr-sm!' : 'bg-grey-lighten-3 text-gray-800 rounded-tl-sm!'">
          <div class="px-3 py-2 sm:px-4 sm:py-2.5 text-xs sm:text-sm whitespace-pre-wrap leading-relaxed">
            {{ message }}
          </div>
        </v-card>
      </div>
    </div>

    <!-- Full-screen image viewer (ChatGPT-style) -->
    <v-dialog v-model="fullscreenOpen" fullscreen transition="dialog-bottom-transition" class="image-fullscreen-dialog"
      persistent @click:outside="closeFullscreen">
      <div v-if="fullscreenImageUrl" class="flex flex-col h-full bg-primary">
        <!-- Header: close -->
        <div class="flex items-center justify-end p-2 shrink-0">
          <v-btn icon="mdi-close" variant="text" color="white" size="small" @click="closeFullscreen" />
        </div>
        <!-- Image area -->
        <div class="flex-1 flex items-center justify-center min-h-0 p-4 overflow-auto">
          <img :src="fullscreenImageUrl" alt="Full size attachment" class="max-w-full max-h-full object-contain" />
        </div>
      </div>
    </v-dialog>
  </div>
</template>
