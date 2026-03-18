<script setup lang="ts">
/** Default — Text view: prose display of chat stream text. */
defineProps<{ text: string }>()
</script>

<template>
    <div
        class="rounded-md bg-slate-50 border border-slate-100 p-3 text-[13px] leading-relaxed text-slate-700 max-h-60 overflow-y-auto whitespace-pre-wrap">
        {{ text }}
    </div>
</template>
