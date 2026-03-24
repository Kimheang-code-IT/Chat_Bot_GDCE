<script setup lang="ts">
/**
 * ReportResponseCard — orange accent, stat tiles, striped table, quick-replies.
 */
import type { AgentResponse, ReportToolResult, StructuredToolResult } from '~/types/agent'
import { AgentResponseHelper } from '~/utils'
import { copyTextToClipboard, notifySuccess, notifyError } from '~/utils'

const props = defineProps<{ response: AgentResponse | null }>()

type ViewId = 'summary' | 'details' | 'json'
const viewMode = ref<ViewId>('summary')
const viewOptions = [
    { id: 'summary', label: 'Summary', icon: 'mdi-view-grid-outline' },
    { id: 'details', label: 'Details', icon: 'mdi-table' },
    { id: 'json', label: 'JSON', icon: 'mdi-code-json' },
]

const chatText = computed(() => AgentResponseHelper.getPrimaryMessage(props.response, 'report'))

const reportTool = computed(() =>
    props.response?.tools?.find((t): t is ReportToolResult => t.type === 'report') ?? null,
)
const structuredTool = computed(() =>
    props.response?.tools?.find((t): t is StructuredToolResult => t.type === 'structured') ?? null,
)

const status = computed(() => reportTool.value?.status ?? null)
const isPending = computed(() => status.value === 'pending')
const isError = computed(() => status.value === 'error')
const isReady = computed(() => status.value === 'success')

const reportSections = computed<Array<{ label: string; value: string }>>(() => {
    const output = structuredTool.value?.data?.formattedOutput
    if (!output) return []
    return Object.entries(output)
        .filter(([, v]) => v != null)
        .map(([label, value]) => ({
            label: label.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
            value: String(value),
        }))
})

/** First 4 sections for stat tiles (likely numeric) */
const statTiles = computed(() => reportSections.value.slice(0, 4))
const tableSections = computed(() => reportSections.value)

const copied = ref(false)
const addFollowUp = inject<(msg: string) => void>('addOcrActionMessage')

const quickReplies = [
    'Compare with last month',
    'Show top-performing categories',
    'Export as PDF',
    'Generate executive summary',
]

async function handleCopy() {
    const text = reportSections.value.length
        ? reportSections.value.map((s) => `${s.label}: ${s.value}`).join('\n')
        : chatText.value
    try {
        await copyTextToClipboard(text)
        copied.value = true; notifySuccess('Report copied!')
        setTimeout(() => { copied.value = false }, 2000)
    } catch { notifyError('Failed to copy') }
}
</script>

<template>
    <div class="w-full space-y-3">
        <ModulesSharedMessageText v-if="chatText" :text="chatText" />

        <ModulesSharedModuleCardShell v-if="reportTool || structuredTool" accent="orange" icon="mdi-file-chart-outline"
            title="Trade Report" :status="status">
            <template #header-badge>
                <v-chip v-if="isReady && reportSections.length" size="x-small" variant="tonal" color="orange">
                    {{ reportSections.length }} fields
                </v-chip>
            </template>

            <!-- Pending -->
            <div v-if="isPending" class="flex items-center gap-3 py-2">
                <v-progress-circular indeterminate color="orange" size="20" width="2" />
                <span class="text-sm text-slate-500">Generating report…</span>
            </div>

            <!-- Error -->
            <v-alert v-else-if="isError" type="error" density="compact" variant="tonal" class="text-xs">
                Report generation failed. Please try again.
            </v-alert>

            <!-- Ready -->
            <template v-else-if="isReady">
                <ModulesSharedViewSwitcher v-model="viewMode" :options="viewOptions" />

                <!-- Summary: stat tiles grid -->
                <div v-if="viewMode === 'summary'">
                    <!-- Stat tiles (first 4) -->
                    <div v-if="statTiles.length" class="grid grid-cols-2 gap-2 mb-3">
                        <div v-for="(sec, i) in statTiles" :key="i"
                            class="rounded-lg border border-orange-100 bg-orange-50/40 px-3 py-2.5 hover:bg-orange-50 transition-colors">
                            <p class="text-[10px] uppercase tracking-wide text-orange-400 font-medium mb-0.5">{{
                                sec.label }}</p>
                            <p class="text-sm font-bold text-slate-800 wrap-break-word">{{ sec.value }}</p>
                        </div>
                    </div>
                    <!-- Remaining rows -->
                    <div v-if="reportSections.length > 4"
                        class="divide-y divide-slate-100 rounded-lg border border-slate-200 overflow-hidden">
                        <div v-for="(sec, i) in reportSections.slice(4)" :key="i"
                            class="flex items-center gap-3 px-3 py-2 odd:bg-slate-50/60 hover:bg-orange-50/40 transition-colors">
                            <span class="text-xs text-slate-500 font-medium w-40 shrink-0">{{ sec.label }}</span>
                            <span class="text-sm text-slate-800 font-medium wrap-break-word">{{ sec.value }}</span>
                        </div>
                    </div>
                    <p v-if="!reportSections.length" class="text-xs text-slate-400 italic">No report data.</p>
                </div>

                <!-- Details: full table / stacks on mobile -->
                <div v-else-if="viewMode === 'details'"
                    class="rounded-lg border border-slate-200 overflow-hidden bg-white">
                    <table class="w-full text-xs border-collapse block sm:table">
                        <thead class="hidden sm:table-header-group">
                            <tr class="bg-orange-50 border-b border-orange-100">
                                <th class="text-left px-3 py-2 text-orange-700 font-semibold w-1/3">Field</th>
                                <th class="text-left px-3 py-2 text-orange-700 font-semibold w-2/3">Value</th>
                            </tr>
                        </thead>
                        <tbody class="block sm:table-row-group">
                            <tr v-for="(sec, i) in tableSections" :key="i"
                                class="border-b border-slate-100 hover:bg-orange-50/40 transition-colors block sm:table-row py-1 sm:py-0">
                                <td
                                    class="px-3 py-1 sm:py-2 text-[10px] sm:text-xs text-slate-500 font-medium sm:font-normal uppercase tracking-wide sm:normal-case sm:tracking-normal block sm:table-cell">
                                    {{ sec.label }}</td>
                                <td
                                    class="px-3 pb-2 pt-0 sm:py-2 text-xs sm:text-base text-slate-800 font-medium block sm:table-cell wrap-break-word">
                                    {{ sec.value }}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <!-- JSON -->
                <ModulesSharedJsonDataView v-else-if="viewMode === 'json'" :data="structuredTool?.data" />
            </template>

            <!-- Actions: must be direct child of ModuleCardShell, not nested in v-else-if -->
            <template v-if="isReady" #actions>
                <div class="flex flex-wrap gap-1.5">
                    <v-btn size="small" variant="outlined" prepend-icon="mdi-content-copy" @click="handleCopy">
                        {{ copied ? 'Copied!' : 'Copy Report' }}
                    </v-btn>
                </div>
                <ModulesSharedQuickReplyChips :chips="quickReplies" />
            </template>
        </ModulesSharedModuleCardShell>

        <p v-else-if="!chatText" class="text-xs text-slate-400 italic">No report yet.</p>
    </div>
</template>
