<script setup lang="ts">
/** Workflow — Steps view: animated numbered step list. */
defineProps<{ steps: string[] }>()
</script>

<template>
    <ol v-if="steps.length" class="space-y-1.5">
        <li v-for="(step, i) in steps" :key="i"
            class="flex items-start gap-3 rounded-lg border border-slate-100 bg-slate-50 px-3 py-2.5 transition-colors hover:bg-slate-100">
            <span
                class="shrink-0 inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary text-white text-[11px] font-bold mt-0.5">
                {{ i + 1 }}
            </span>
            <span class="text-sm text-slate-700 leading-relaxed">{{ step }}</span>
        </li>
    </ol>
    <p v-else class="text-xs text-slate-400 italic">No steps available.</p>
</template>
