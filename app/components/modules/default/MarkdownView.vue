<script setup lang="ts">
/** Default — Markdown view: renders text as simple markdown-style paragraphs. */
defineProps<{ text: string }>()

function toHtml(raw: string): string {
    return raw
        .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.+?)\*/g, '<em>$1</em>')
        .replace(/^# (.+)$/gm, '<h3 class="font-bold text-slate-800 text-sm mt-2">$1</h3>')
        .replace(/^## (.+)$/gm, '<p class="font-semibold text-slate-700 text-xs mt-1.5">$1</p>')
        .replace(/\n/g, '<br/>')
}
</script>

<template>
    <div class="rounded-md bg-slate-50 border border-slate-100 p-3 text-[13px] leading-relaxed text-slate-700 max-h-60 overflow-y-auto"
        v-html="toHtml(text)" />
</template>
