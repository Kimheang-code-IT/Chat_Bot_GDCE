<script setup lang="ts">
/**
 * OCR response type: markdown. Simple render (newlines, **bold**, *italic*, lists). One file per type.
 */
const props = defineProps<{ content: string }>()

function simpleMarkdown(html: string): string {
  let s = html
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
  s = s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
  s = s.replace(/\*(.+?)\*/g, '<em>$1</em>')
  s = s.replace(/^-\s+(.+)$/gm, '<li>$1</li>')
  s = s.replace(/(<li>.*<\/li>\n?)+/g, (m) => `<ul>${m}</ul>`)
  s = s.replace(/\n/g, '<br>')
  return s
}

const html = computed(() => simpleMarkdown(props.content || ''))
</script>

<template>
  <div
    class="prose prose-sm max-h-60 overflow-y-auto rounded-md border border-slate-200 bg-slate-50 p-3 text-slate-700"
    style="max-width: none;"
  >
    <div v-html="html" />
  </div>
</template>
