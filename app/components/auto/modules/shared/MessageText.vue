<script setup lang="ts">
/**
 * MessageText — clean text renderer for chat responses.
 * Now renders rich markdown natively without a background bubble to match ChatGPT.
 */
defineProps<{ text: string }>()

function toHtml(raw: string): string {
    if (!raw) return ''
    return raw
        .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.+?)\*/g, '<em>$1</em>')
        .replace(/`([^`]+)`/g, '<code class="bg-slate-100 text-pink-600 rounded px-1 py-0.5 text-xs font-mono">$1</code>')
        .replace(/^### (.+)$/gm, '<h4 class="font-bold text-slate-800 text-[15px] mt-3 mb-1">$1</h4>')
        .replace(/^## (.+)$/gm, '<h3 class="font-bold text-slate-800 text-base mt-4 mb-2">$1</h3>')
        .replace(/^# (.+)$/gm, '<h2 class="font-extrabold text-slate-900 text-lg mt-5 mb-3">$1</h2>')
        .replace(/^- (.+)$/gm, '<li class="ml-4 list-disc">$1</li>')
        .replace(/\n\n/g, '<br/><br/>')
        .replace(/(?<!<br\/>)\n(?!<br\/>)/g, '<br/>')
}
</script>

<template>
    <div class="text-[14px] sm:text-[15px] leading-relaxed text-slate-800 wrap-break-word overflow-wrap-anywhere markdown-body"
        v-html="toHtml(text)" />
</template>

<style scoped>
:deep(.markdown-body p) {
    margin-bottom: 0.75rem;
}

:deep(.markdown-body br + br) {
    display: block;
    content: "";
    margin-bottom: 0.5rem;
}
</style>
