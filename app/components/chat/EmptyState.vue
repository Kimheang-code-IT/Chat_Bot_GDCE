<script setup lang="ts">
const props = defineProps<{
  examplePrompts: string[]
  onSend: (payload: { text: string }) => void
  t: (key: string) => string
}>()
</script>

<template>
  <div class="flex flex-1 flex-col items-center justify-center px-3 py-4 min-h-0 sm:px-4 sm:py-8">
    <h2 class="text-xl sm:text-3xl font-semibold text-gray-800 mb-3 sm:mb-4 text-center max-w-full px-1" >
      {{ props.t("chat.title") || "How can I help you today?" }}
    </h2>
    <p class="text-gray-500 font-normal text-xs sm:text-sm mb-4 sm:mb-6 text-center max-w-full px-1">
      {{ props.t("chat.subtitle") || "Ask anything. Try an example below." }}
    </p>
    <div class="mb-4 sm:mb-6 px-0 sm:px-2 w-full mx-auto max-w-3xl">
      <slot name="input" />
    </div>
    <div class="flex flex-wrap gap-2 justify-center px-2">
      <button
        v-for="(prompt, i) in props.examplePrompts"
        :key="i"
        type="button"
        class="px-3 py-2 sm:px-4 sm:py-2.5 rounded-full border border-gray-200 bg-white text-gray-700 text-xs sm:text-sm hover:bg-gray-50 active:bg-gray-100 hover:border-gray-300 transition-colors touch-manipulation min-h-11 sm:min-h-0"
        @click="props.onSend({ text: prompt })"
      >
        {{ prompt }}
      </button>
    </div>
  </div>
</template>
