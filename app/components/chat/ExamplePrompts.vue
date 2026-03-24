<script setup lang="ts">
const props = defineProps<{
  prompts: string[]
}>();
const emit = defineEmits<{
  send: [payload: { text: string }]
}>();
</script>

<template>
  <div class="flex flex-wrap gap-2 justify-center px-2">
    <button
      v-for="(prompt, i) in prompts"
      :key="i"
      type="button"
      class="px-3 py-2 sm:px-4 sm:py-2.5 rounded-full border border-gray-200 bg-white text-gray-700 text-xs sm:text-sm hover:bg-gray-50 active:bg-gray-100 hover:border-gray-300 transition-colors touch-manipulation min-h-11 sm:min-h-0"
      @click="emit('send', { text: prompt })"
    >
      {{ prompt }}
    </button>
  </div>
</template>
