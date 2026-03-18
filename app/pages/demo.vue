<script setup lang="ts">
import staticResponse from '../data/agent-response.json'
import type { AgentResponse } from '../types/agent'

const { t } = useI18n()
const response = ref(staticResponse as AgentResponse)
</script>

<template>
  <AppPageLayout>
    <AppPageSection accent>
      <v-card-text class="p-4 sm:p-6">
        <AppPageTitle
          :title="t('agent.demoTitle') || 'Agent response (static demo)'"
          use-moul
        />
        <AgentResponsePanel :response="response" />
      </v-card-text>
    </AppPageSection>
  </AppPageLayout>
</template>
