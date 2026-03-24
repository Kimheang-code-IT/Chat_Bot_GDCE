<script setup lang="ts">
/**
 * WorkflowResponseCard — purple accent, vertical timeline steps, status icons, quick-replies.
 */
import type { AgentResponse, WorkflowToolResult } from '~/types/agent'
import { AgentResponseHelper } from '~/utils'
import { copyTextToClipboard, notifySuccess, notifyError } from '~/utils'

const props = defineProps<{ response: AgentResponse | null }>()

type ViewId = 'timeline' | 'intent' | 'json'
const viewMode = ref<ViewId>('timeline')
const viewOptions = [
    { id: 'timeline', label: 'Timeline', icon: 'mdi-timeline-outline' },
    { id: 'intent', label: 'Intent', icon: 'mdi-lightbulb-outline' },
    { id: 'json', label: 'JSON', icon: 'mdi-code-json' },
]

const chatText = computed(() => AgentResponseHelper.getPrimaryMessage(props.response, 'workflow'))

const workflowTool = computed(() =>
    props.response?.tools?.find((t): t is WorkflowToolResult => t.type === 'workflow') ?? null,
)
const steps = computed<string[]>(() => workflowTool.value?.data?.workflowSteps ?? [])
const intent = computed<string>(() => workflowTool.value?.data?.intent ?? '')
const status = computed(() => workflowTool.value?.status ?? null)

const copied = ref(false)
const addFollowUp = inject<(msg: string) => void>('addOcrActionMessage')

const quickReplies = computed(() => [
    ...(steps.value.length ? [`Explain step 1: ${steps.value[0]?.slice(0, 30)}…`] : []),
    'Run all steps automatically',
    'Which step takes longest?',
    'Export workflow as JSON',
])

async function copyWorkflow() {
    const text = [
        intent.value ? `Intent: ${intent.value}` : 'Workflow Steps',
        '',
        ...steps.value.map((s, i) => `${i + 1}. ${s}`),
    ].join('\n')
    try {
        await copyTextToClipboard(text)
        copied.value = true; notifySuccess('Workflow copied!')
        setTimeout(() => { copied.value = false }, 2000)
    } catch { notifyError('Failed to copy') }
}
</script>

<template>
    <div class="w-full space-y-3">
        <ModulesSharedMessageText v-if="chatText" :text="chatText" />

        <ModulesSharedModuleCardShell v-if="workflowTool" accent="purple" icon="mdi-sitemap" title="Workflow Planner"
            :status="status">
            <template #header-badge>
                <v-chip v-if="steps.length" size="x-small" variant="tonal" color="purple">
                    {{ steps.length }} steps
                </v-chip>
            </template>

            <ModulesSharedViewSwitcher v-model="viewMode" :options="viewOptions" />

            <!-- Timeline view -->
            <div v-if="viewMode === 'timeline'" class="relative pl-8 space-y-0 max-h-72 overflow-y-auto pr-1">
                <!-- Vertical connector line -->
                <div class="absolute left-3.5 top-3 bottom-3 w-0.5 bg-purple-100" />

                <div v-for="(step, i) in steps" :key="i" class="relative flex items-start gap-3 pb-3 last:pb-0 group">
                    <!-- Step circle -->
                    <div
                        class="absolute -left-5 w-7 h-7 rounded-full border-2 border-purple-300 bg-white flex items-center justify-center z-10 shadow-sm group-hover:border-purple-500 transition-colors">
                        <v-icon size="x-small" color="purple">mdi-check</v-icon>
                    </div>

                    <!-- Step card -->
                    <div
                        class="flex-1 rounded-lg border border-purple-100 bg-purple-50/40 px-3 py-2.5 hover:bg-purple-50 hover:border-purple-200 transition-colors cursor-default">
                        <div class="flex items-start gap-2">
                            <span class="shrink-0 text-[10px] font-bold text-purple-400 mt-0.5 w-4">{{ i + 1 }}</span>
                            <p class="text-sm text-slate-700 leading-snug">{{ step }}</p>
                        </div>
                    </div>
                </div>

                <p v-if="!steps.length" class="text-xs text-slate-400 italic">No steps available.</p>
            </div>

            <!-- Intent view -->
            <div v-else-if="viewMode === 'intent'"
                class="rounded-lg bg-purple-50/40 border border-purple-100 px-4 py-3 space-y-2">
                <div class="flex items-center gap-2">
                    <v-icon size="small" color="purple">mdi-lightbulb-outline</v-icon>
                    <span class="text-xs font-semibold uppercase tracking-wide text-purple-600">Detected Intent</span>
                </div>
                <p class="text-sm text-slate-700 leading-relaxed">{{ intent || 'No intent detected.' }}</p>
            </div>

            <!-- JSON -->
            <ModulesSharedJsonDataView v-else-if="viewMode === 'json'" :data="workflowTool" />

            <template #actions>
                <div class="flex flex-wrap gap-1.5">
                    <v-btn size="small" variant="outlined" prepend-icon="mdi-content-copy" @click="copyWorkflow">
                        {{ copied ? 'Copied!' : 'Copy Workflow' }}
                    </v-btn>
                </div>
                <ModulesSharedQuickReplyChips :chips="quickReplies" />
            </template>
        </ModulesSharedModuleCardShell>

        <p v-else-if="!chatText" class="text-xs text-slate-400 italic">No workflow yet.</p>
    </div>
</template>
