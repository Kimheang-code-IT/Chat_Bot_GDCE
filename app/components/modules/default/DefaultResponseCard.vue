<script setup lang="ts">
/**
 * DefaultResponseCard — slate accent, chat-bubble answer view, quick-reply chips.
 */
import type { AgentResponse } from '~/types/agent'
import { AgentResponseHelper } from '~/utils'
import { copyTextToClipboard, notifySuccess, notifyError } from '~/utils'

const props = defineProps<{ response: AgentResponse | null }>()

const text = computed(() => AgentResponseHelper.getPrimaryMessage(props.response, 'default'))
const hasText = computed(() => text.value.length > 0)
const chatTool = computed(() => AgentResponseHelper.findChatTool(props.response))
const copied = ref(false)
const addFollowUp = inject<(msg: string) => void>('addOcrActionMessage')

const quickReplies = ['Tell me more', 'Give an example', 'Explain simpler']

async function handleCopy() {
    try {
        await copyTextToClipboard(text.value)
        copied.value = true; notifySuccess('Copied!')
        setTimeout(() => { copied.value = false }, 2000)
    } catch { notifyError('Failed to copy') }
}
</script>

<template>
    <div class="w-full space-y-3">
        <ModulesSharedMessageText v-if="hasText" :text="text" />

        <ModulesSharedModuleCardShell v-if="chatTool" accent="slate" icon="mdi-robot-outline"
            title="Assistant Tool Data" :status="response?.status ?? null">

            <ModulesSharedJsonDataView :data="chatTool" />

            <template #actions>
                <div class="flex flex-wrap gap-1.5">
                    <v-btn size="small" variant="outlined" prepend-icon="mdi-content-copy" @click="handleCopy">
                        {{ copied ? 'Copied!' : 'Copy' }}
                    </v-btn>
                </div>
                <ModulesSharedQuickReplyChips :chips="quickReplies" />
            </template>
        </ModulesSharedModuleCardShell>

        <!-- If there is neither text nor a tool payload -->
        <p v-if="!hasText && !chatTool" class="text-xs text-slate-400 italic">No response yet.</p>
    </div>
</template>
