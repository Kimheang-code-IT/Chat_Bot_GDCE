<script setup lang="ts">
/** Report — Summary view: key/value pairs in a striped table. */
defineProps<{
    sections: Array<{ label: string; value: string }>
}>()
</script>

<template>
    <div v-if="sections.length" class="divide-y divide-slate-100 rounded-lg border border-slate-200 overflow-hidden">
        <div v-for="(sec, i) in sections" :key="i"
            class="flex items-start gap-3 px-3 py-2.5 odd:bg-slate-50/60 even:bg-white hover:bg-primary/5 transition-colors">
            <span class="text-xs text-slate-500 font-medium w-36 shrink-0 pt-0.5">
                {{ sec.label }}
            </span>
            <span class="text-sm text-slate-800 wrap-break-word font-medium">{{ sec.value }}</span>
        </div>
    </div>
    <p v-else class="text-xs text-slate-400 italic">No data available.</p>
</template>
