<script setup lang="ts">
/** Prediction — Details: volume, year, and other metric tiles. */
defineProps<{
    hsCode?: string | null
    predictedVolume?: number | null
    year?: number | null
    confidence?: number | null
}>()
</script>

<template>
    <div class="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <div v-for="(item, i) in [
            { label: 'HS Code', value: hsCode ?? '—', icon: 'mdi-barcode' },
            { label: 'Confidence', value: confidence != null ? `${Math.round(confidence * 100)}%` : '—', icon: 'mdi-brain' },
            { label: 'Pred. Volume', value: predictedVolume != null ? predictedVolume.toLocaleString() : '—', icon: 'mdi-chart-bar' },
            { label: 'Year', value: year != null ? String(year) : '—', icon: 'mdi-calendar' },
        ]" :key="i"
            class="rounded-lg bg-slate-50 border border-slate-200 px-3 py-2.5 flex flex-col items-center text-center gap-1">
            <v-icon size="small" color="primary">{{ item.icon }}</v-icon>
            <p class="text-[10px] text-slate-500 uppercase tracking-wide">{{ item.label }}</p>
            <p class="text-sm font-bold text-slate-800 font-mono">{{ item.value }}</p>
        </div>
    </div>
</template>
