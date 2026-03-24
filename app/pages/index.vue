<script setup lang="ts">
definePageMeta({ middleware: "auth" });
import ChatInput from "~/components/chat/ChatInput.vue";

const messagesEndRef = ref<HTMLDivElement | null>(null);
const { t } = useI18n();
const {
  messages,
  addOcrActionMessage,
  onSend,
  onAskAboutImage,
  hasMessages,
  agentStore,
} = useChat(messagesEndRef);

provide("addOcrActionMessage", addOcrActionMessage);

const examplePrompts = [
  "Generate HS report",
  "Extract text from an image",
  "Predict HS code for my product",
];
</script>

<template>
  <main class="flex flex-col h-full mx-auto" role="main" aria-label="Chat">
    <chatEmptyState
      v-if="!hasMessages"
      :example-prompts="examplePrompts"
      :on-send="onSend"
      :t="t"
    >
      <template #input>
        <ChatInput @send="onSend" />
      </template>
    </chatEmptyState>

    <!-- With messages: scrollable list + fixed bottom input -->
    <ChatWithMessages
      v-else
      :messages="messages"
      :agent-store="agentStore"
      :on-send="onSend"
      :on-ask-about-image="onAskAboutImage"
      :messages-end-ref="messagesEndRef"
    />
  </main>
</template>
