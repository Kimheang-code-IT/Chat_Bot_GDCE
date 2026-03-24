<script setup lang="ts">
/** Prediction — Overview: HS code badge + confidence bar. */
defineProps<{
    hsCode: string | null
    confidencePct: number | null
    confidenceColor: string
}>()
</script>

<template>
    <div class="space-y-3">
        <!-- HS Code badge -->
        <div v-if="hsCode" class="flex items-center gap-3 flex-wrap">
            <div class="inline-flex items-center gap-2 rounded-xl bg-primary/10 border border-primary/20 px-4 py-2.5">
                <v-icon color="primary" size="small">mdi-barcode</v-icon>
                <span class="text-xl font-bold text-primary tracking-widest font-mono">{{ hsCode }}</span>
            </div>
            <p class="text-xs text-slate-500">Harmonized System Code</p>
        </div>

        <!-- Confidence bar -->
        <div v-if="confidencePct != null" class="space-y-1.5">
            <div class="flex justify-between items-center text-xs text-slate-500">
                <span class="flex items-center gap-1">
                    <v-icon size="x-small">mdi-brain</v-icon>
                    AI Confidence
                </span>
                <span class="font-bold text-sm" :class="`text-${confidenceColor}`">
                    {{ confidencePct }}%
                </span>
            </div>
            <v-progress-linear :model-value="confidencePct" :color="confidenceColor" rounded height="10"
                bg-color="#f1f5f9" />
            <p class="text-[11px] text-slate-400">
                {{
                    confidencePct >= 80
                        ? 'High confidence — recommended for submission'
                        : confidencePct >= 60
                            ? 'Moderate confidence — review before submission'
                            : 'Low confidence — manual review required'
                }}
            </p>
        </div>
    </div>
</template>
