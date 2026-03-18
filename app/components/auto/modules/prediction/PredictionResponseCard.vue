<script setup lang="ts">
/**
 * PredictionResponseCard — green accent, animated confidence ring, risk chip, quick-replies.
 * Fixed: static tile colors (no Tailwind class-splitting), computed riskTextClass.
 */
import type { AgentResponse, PredictionToolResult } from '~/types/agent'
import { AgentResponseHelper } from '~/utils'
import { copyTextToClipboard, notifySuccess, notifyError } from '~/utils'

const props = defineProps<{ response: AgentResponse | null }>()

type ViewId = 'overview' | 'details' | 'json'
const viewMode = ref<ViewId>('overview')
const viewOptions = [
    { id: 'overview', label: 'Overview', icon: 'mdi-chart-donut' },
    { id: 'details', label: 'Details', icon: 'mdi-table' },
    { id: 'json', label: 'JSON', icon: 'mdi-code-json' },
]

const chatText = computed(() => AgentResponseHelper.getPrimaryMessage(props.response, 'prediction'))
const predictionTool = computed(() =>
    props.response?.tools?.find((t): t is PredictionToolResult => t.type === 'prediction') ?? null,
)
const hsCode = computed(() => predictionTool.value?.data?.hsCode ?? null)
const confidence = computed(() => predictionTool.value?.data?.confidence ?? null)
const predictedVolume = computed(() => predictionTool.value?.data?.predictedVolume ?? null)
const year = computed(() => predictionTool.value?.data?.year ?? null)
const status = computed(() => predictionTool.value?.status ?? null)
const confidencePct = computed(() =>
    confidence.value != null ? Math.round(confidence.value * 100) : null,
)

const confidenceColor = computed(() => {
    const p = confidencePct.value
    if (p == null) return 'success'
    return p >= 75 ? 'success' : p >= 50 ? 'warning' : 'error'
})

const riskLabel = computed(() => {
    const p = confidencePct.value
    if (p == null) return null
    return p >= 75 ? 'Low Risk' : p >= 50 ? 'Medium Risk' : 'High Risk'
})

const riskColor = computed(() => {
    const p = confidencePct.value
    if (p == null) return 'default'
    return p >= 75 ? 'success' : p >= 50 ? 'warning' : 'error'
})

/** Static class — avoids dynamic Tailwind class generation which won't be purged */
const riskTextClass = computed(() => {
    const p = confidencePct.value
    if (p == null) return 'text-slate-500'
    return p >= 75 ? 'text-green-600' : p >= 50 ? 'text-amber-600' : 'text-red-600'
})

const confidenceHint = computed(() => {
    const p = confidencePct.value
    if (p == null) return ''
    if (p >= 80) return 'High confidence — safe to submit'
    if (p >= 60) return 'Moderate — review before submitting'
    return 'Low — manual review required'
})

const copied = ref(false)
const addFollowUp = inject<(msg: string) => void>('addOcrActionMessage')

const quickReplies = computed(() => [
    ...(hsCode.value ? [`What does HS Code ${hsCode.value} cover?`, `Duty rate for ${hsCode.value}`] : []),
    'Check similar HS codes',
    'Show import regulations',
])

async function handleCopy() {
    const parts = [
        hsCode.value ? `HS Code: ${hsCode.value}` : '',
        confidencePct.value != null ? `Confidence: ${confidencePct.value}%` : '',
        predictedVolume.value != null ? `Predicted Volume: ${predictedVolume.value.toLocaleString()}` : '',
        year.value != null ? `Year: ${year.value}` : '',
        chatText.value ? `\nExplanation:\n${chatText.value}` : '',
    ].filter(Boolean).join('\n')
    try {
        await copyTextToClipboard(parts)
        copied.value = true
        notifySuccess('Prediction copied!')
        setTimeout(() => { copied.value = false }, 2000)
    } catch { notifyError('Failed to copy') }
}

function askAbout() {
    if (!hsCode.value) return
    addFollowUp?.(`Can you explain more about HS Code ${hsCode.value} — what products it covers, import duty rates, and any restrictions?`)
}

import { useDisplay } from 'vuetify'
const { mobile: isMobile } = useDisplay()
</script>

<template>
    <div class="w-full space-y-3">
        <ModulesSharedMessageText v-if="chatText" :text="chatText" />

        <ModulesSharedModuleCardShell v-if="predictionTool" accent="green" icon="mdi-barcode-scan"
            title="HS Code Prediction" :status="status">
            <!-- Badge slot -->
            <template #header-badge>
                <v-chip v-if="riskLabel" size="x-small" variant="flat" :color="riskColor">{{ riskLabel }}</v-chip>
                <v-chip v-if="hsCode" size="x-small" variant="flat" color="green" class="font-mono font-bold">
                    {{ hsCode }}
                </v-chip>
            </template>

            <!-- View switcher -->
            <ModulesSharedViewSwitcher v-model="viewMode" :options="viewOptions" />

            <!-- ── Overview: animated confidence ring + HS code hero ─────────────── -->
            <div v-if="viewMode === 'overview'" class="space-y-4">
                <div class="flex items-center gap-3 sm:gap-4 flex-wrap">
                    <div v-if="confidencePct != null" class="flex items-center justify-center shrink-0">
                        <v-progress-circular :model-value="confidencePct" :color="confidenceColor"
                            :size="isMobile ? 56 : 72" width="6" bg-color="#f0fdf4">
                            <span class="text-xs sm:text-sm font-bold text-green-700">{{ confidencePct }}%</span>
                        </v-progress-circular>
                    </div>
                    <div class="space-y-1.5 min-w-0">
                        <div v-if="hsCode" class="flex items-center gap-2">
                            <v-icon size="small" color="green">mdi-barcode</v-icon>
                            <span class="text-2xl font-bold text-green-700 font-mono tracking-widest">{{ hsCode
                            }}</span>
                        </div>
                        <p class="text-xs text-slate-500">Harmonized System Code</p>
                        <p v-if="riskLabel" class="text-[11px] sm:text-xs font-medium" :class="riskTextClass">
                            {{ riskLabel }} — {{ confidencePct }}% confidence
                        </p>
                    </div>
                </div>

                <div v-if="confidencePct != null" class="space-y-1">
                    <div class="flex justify-between text-xs text-slate-500">
                        <span>AI Confidence</span>
                        <span class="font-semibold">{{ confidencePct }}%</span>
                    </div>
                    <v-progress-linear :model-value="confidencePct" :color="confidenceColor" rounded height="8"
                        bg-color="#f0fdf4" />
                    <p class="text-[11px] text-slate-400">{{ confidenceHint }}</p>
                </div>
            </div>

            <!-- ── Details: 4 static color tiles ────────────────────────────────── -->
            <div v-else-if="viewMode === 'details'" class="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <div
                    class="rounded-lg border border-green-100 bg-green-50 px-3 py-2.5 flex flex-col items-center text-center gap-1">
                    <v-icon size="small" color="green">mdi-barcode</v-icon>
                    <p class="text-[10px] text-slate-500 uppercase tracking-wide">HS Code</p>
                    <p class="text-sm font-bold font-mono text-green-700">{{ hsCode ?? '—' }}</p>
                </div>
                <div
                    class="rounded-lg border border-blue-100 bg-blue-50 px-3 py-2.5 flex flex-col items-center text-center gap-1">
                    <v-icon size="small" color="blue">mdi-brain</v-icon>
                    <p class="text-[10px] text-slate-500 uppercase tracking-wide">Confidence</p>
                    <p class="text-sm font-bold font-mono text-blue-700">
                        {{ confidencePct != null ? `${confidencePct}%` : '—' }}
                    </p>
                </div>
                <div
                    class="rounded-lg border border-purple-100 bg-purple-50 px-3 py-2.5 flex flex-col items-center text-center gap-1">
                    <v-icon size="small" color="purple">mdi-chart-bar</v-icon>
                    <p class="text-[10px] text-slate-500 uppercase tracking-wide">Volume</p>
                    <p class="text-sm font-bold font-mono text-purple-700">
                        {{ predictedVolume != null ? predictedVolume.toLocaleString() : '—' }}
                    </p>
                </div>
                <div
                    class="rounded-lg border border-orange-100 bg-orange-50 px-3 py-2.5 flex flex-col items-center text-center gap-1">
                    <v-icon size="small" color="orange">mdi-calendar</v-icon>
                    <p class="text-[10px] text-slate-500 uppercase tracking-wide">Year</p>
                    <p class="text-sm font-bold font-mono text-orange-700">{{ year != null ? String(year) : '—' }}</p>
                </div>
            </div>

            <!-- ── JSON ──────────────────────────────────────────────────────────── -->
            <ModulesSharedJsonDataView v-else-if="viewMode === 'json'" :data="predictionTool" />

            <!-- ── Actions ───────────────────────────────────────────────────────── -->
            <template #actions>
                <div class="flex flex-wrap gap-1.5">
                    <v-btn size="small" variant="outlined" prepend-icon="mdi-content-copy" @click="handleCopy">
                        {{ copied ? 'Copied!' : 'Copy Result' }}
                    </v-btn>
                    <v-btn v-if="hsCode" size="small" variant="outlined" color="green"
                        prepend-icon="mdi-information-outline" @click="askAbout">
                        Explain HS Code
                    </v-btn>
                </div>
                <ModulesSharedQuickReplyChips :chips="quickReplies" />
            </template>
        </ModulesSharedModuleCardShell>

        <p v-else-if="!chatText" class="text-xs text-slate-400 italic">No prediction yet.</p>
    </div>
</template>