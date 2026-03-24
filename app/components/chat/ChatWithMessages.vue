<script setup lang="ts">
import ChatMessageList from './MessageList.vue'
import ChatAgentResponseMessage from './AgentResponseMessage.vue'
import ChatInput from './ChatInput.vue'

const props = defineProps<{
    messages: any[]
    agentStore: any
    onSend: (payload: { text: string }) => void
    onAskAboutImage: (payload: any) => void
    messagesEndRef: any
}>()
</script>

<template>
    <div class=" overflow-y-auto min-h-0 ">
        <div class="px-2 py-3 space-y-3 sm:px-4 sm:py-4 sm:space-y-4 w-full max-w-3xl mx-auto">
            <ChatMessageList :messages="props.messages" :current-response="props.agentStore.currentResponse"
                :loading="props.agentStore.loading" :last-module-id="props.agentStore.lastModuleId"
                @ask-about-image="props.onAskAboutImage">
                <template #agent-response="{
                    response,
                    loading,
                    moduleId,
                    suggestedResponse,
                }">
                    <ChatAgentResponseMessage :response="response ?? null" :loading="loading"
                        :module-id="moduleId ?? null" :suggested-response="suggestedResponse ?? ''" />
                </template>
            </ChatMessageList>
            <div ref="props.messagesEndRef" class="h-2 shrink-0" aria-hidden />
            <div v-if="props.agentStore.hasError"
                class="rounded-lg bg-red-50 border border-red-200 px-3 py-3 text-sm text-red-700 sm:px-4">
                {{ props.agentStore.error }}
            </div>
        </div>
        <div class="sticky bottom-0 w-full max-w-3xl mx-auto px-2 sm:px-0 bg-white backdrop-blur-3xl">
            <div class="shrink-0  py-2 sm:py-3 min-w-0 pb-[env(safe-area-inset-bottom,0)]">
                <ChatInput @send="props.onSend" />
            </div>
            <p class="px-2 sm:px-3 pb-1 pt-0 text-center text-[10px] sm:text-xs font-normal text-gray-400">
                Chat Bot can make mistakes. Check important info.
            </p>
        </div>
    </div>

</template>
