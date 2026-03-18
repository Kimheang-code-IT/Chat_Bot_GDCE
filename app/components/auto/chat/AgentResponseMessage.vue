<script setup lang="ts">
import type { AgentResponse } from "~/types/agent";
import { AgentResponseHelper } from "~/utils";
import ResponseActionBar from "~/components/auto/chat/ResponseActionBar.vue";

interface Props {
  response: AgentResponse | null;
  loading?: boolean;
  moduleId?: string | null;
  suggestedResponse?: string;
}

const props = withDefaults(defineProps<Props>(), {
  loading: false,
  moduleId: null,
  suggestedResponse: "",
});


</script>
<template>
  <div class="flex w-full justify-start min-w-0">
    <div class="flex gap-2 sm:gap-3 w-full max-w-full min-w-0">
      <div
        class="flex flex-col gap-1.5 sm:gap-2 min-w-0 flex-1 overflow-hidden"
      >
        <div v-if="loading && !response" class="w-fit">
          <v-card
            variant="tonal"
            color="emerald-darken-2"
            class="px-4 py-3 rounded-2xl! rounded-tl-sm! animate-pulse"
          >
            <div class="flex items-center gap-2">
              <v-icon
                icon="mdi-robot-outline"
                size="small"
                class="text-emerald-600 animate-spin-slow"
              />
              <span class="text-sm font-medium bg-clip-text text-transparent"
                >Thinking...</span
              >
            </div>
          </v-card>
        </div>

        <template v-else>
          <ChatAgentResponsePanel :response="response" :module-id="moduleId" />
          <template v-if="response && !loading">
            <p
              v-if="suggestedResponse"
              class="mt-2 text-sm text-slate-700 leading-relaxed whitespace-pre-wrap"
            >
              {{ suggestedResponse }}
            </p>

            <div class="mt-1 flex items-center gap-1 sm:gap-2 flex-wrap">
              <ResponseActionBar :copyText="AgentResponseHelper.getCopyableText(response, moduleId)" :disabled="loading" />
            </div>
          </template>
        </template>
      </div>
    </div>
  </div>
</template>

<style scoped>
.animate-spin-slow {
  animation: spin 3s linear infinite;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }

  to {
    transform: rotate(360deg);
  }
}
</style>
