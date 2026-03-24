<script setup lang="ts">
/**
 * RagResponseCard — blue accent, rendered markdown answer, rich source cards, quick-replies.
 */
import type { AgentResponse, AgentToolResult } from '~/types/agent'
import { AgentResponseHelper } from '~/utils'
import { copyTextToClipboard, notifySuccess, notifyError } from '~/utils'

const props = defineProps<{ response: AgentResponse | null }>()

type ViewId = 'sources' | 'json'
const viewMode = ref<ViewId>('sources')
const viewOptions = [
    { id: 'sources', label: 'Sources', icon: 'mdi-book-open-page-variant-outline' },
    { id: 'json', label: 'JSON', icon: 'mdi-code-json' },
]

const text = computed(() => AgentResponseHelper.getPrimaryMessage(props.response, 'rag'))
const hasText = computed(() => text.value.length > 0)

const sources = computed<string[]>(() => {
    const tool = props.response?.tools?.find(
        (t): t is AgentToolResult & { data?: { sources?: string[] } } => t.type === 'tool',
    )
    return (tool as { data?: { sources?: string[] } } | undefined)?.data?.sources ?? []
})

const copied = ref(false)
const addFollowUp = inject<(msg: string) => void>('addOcrActionMessage')

const quickReplies = computed(() => [
    'Which source is most relevant?',
    'Summarize the sources',
    ...(sources.value.length ? ['List all retrieved documents'] : []),
])

async function handleCopy() {
    try {
        await copyTextToClipboard(text.value)
        copied.value = true; notifySuccess('Answer copied!')
        setTimeout(() => { copied.value = false }, 2000)
    } catch { notifyError('Failed to copy') }
}

function searchMore() {
    addFollowUp?.('Search for more documents related to this topic and provide additional details.')
}
</script>

<template>
    <div class="w-full space-y-3">
        <!-- Native Markdown Answer always visible on top -->
        <ModulesSharedMessageText v-if="hasText" :text="text" />

        <!-- Card only displays if we have RAG tool data (sources or raw json) -->
        <ModulesSharedModuleCardShell v-if="sources.length || response?.tools" accent="blue"
            icon="mdi-database-search-outline" title="RAG — Document Retrieval" :status="response?.status ?? null">
            <template #header-badge>
                <v-chip v-if="sources.length" size="x-small" variant="tonal" color="blue">
                    {{ sources.length }} source{{ sources.length !== 1 ? 's' : '' }}
                </v-chip>
            </template>

            <template v-if="sources.length">
                <ModulesSharedViewSwitcher v-model="viewMode" :options="viewOptions" />

                <!-- Sources: rich doc cards -->
                <div v-if="viewMode === 'sources'" class="space-y-2">
                    <div v-if="sources.length" v-for="(src, i) in sources" :key="i"
                        class="flex items-start gap-3 rounded-lg border border-blue-100 bg-blue-50/40 px-3 py-2.5 hover:bg-blue-50 transition-colors">
                        <div class="shrink-0 w-8 h-8 rounded-md bg-blue-100 flex items-center justify-center">
                            <v-icon size="small" color="blue">mdi-file-document-outline</v-icon>
                        </div>
                        <div class="flex-1 min-w-0">
                            <p
                                class="text-xs font-semibold text-slate-700 leading-snug wrap-break-word whitespace-normal">
                                {{ src }}</p>
                            <p class="text-[11px] text-slate-400 mt-0.5">Retrieved document</p>
                        </div>
                        <v-chip size="x-small" variant="flat" color="blue" class="shrink-0 mt-0.5">
                            #{{ i + 1 }}
                        </v-chip>
                    </div>
                    <p v-else class="text-xs text-slate-400 italic">No source documents retrieved.</p>
                </div>

                <!-- JSON -->
                <ModulesSharedJsonDataView v-else-if="viewMode === 'json'" :data="response?.tools" />
            </template>
            <p v-else class="text-xs text-slate-400 italic">No response yet.</p>

            <template #actions>
                <div class="flex flex-wrap gap-1.5">
                    <v-btn size="small" variant="outlined" prepend-icon="mdi-content-copy" @click="handleCopy">
                        {{ copied ? 'Copied!' : 'Copy Answer' }}
                    </v-btn>
                    <v-btn size="small" variant="outlined" color="blue" prepend-icon="mdi-magnify" @click="searchMore">
                        Search More
                    </v-btn>
                </div>
                <ModulesSharedQuickReplyChips :chips="quickReplies" />
            </template>
        </ModulesSharedModuleCardShell>
    </div>
</template>
