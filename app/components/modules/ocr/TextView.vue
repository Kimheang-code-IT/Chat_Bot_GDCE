<script setup lang="ts">
/**
 * OCR response type: plain text. One file per type.
 */
defineProps<{ content: string }>()
</script>

<template>
  <div class="rounded-md bg-slate-50 p-3 text-[13px] leading-relaxed text-slate-700 max-h-50 overflow-y-auto whitespace-pre-wrap">
    {{ content }}
  </div>
</template>
