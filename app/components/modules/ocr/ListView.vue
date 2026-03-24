<script setup lang="ts">
/**
 * OCR response type: bullet list. One file per type.
 */
const props = defineProps<{ content: string }>()

const items = computed(() => {
  const text = props.content?.trim() || ''
  return text
    ? text.split(/\r?\n/).map((s) => s.trim()).filter(Boolean)
    : []
})
</script>

<template>
  <ul class="list-disc list-inside space-y-1 rounded-md bg-slate-50 p-3 text-[13px] text-slate-700 max-h-60 overflow-y-auto">
    <li v-for="(item, i) in items" :key="i">
      {{ item }}
    </li>
  </ul>
</template>
