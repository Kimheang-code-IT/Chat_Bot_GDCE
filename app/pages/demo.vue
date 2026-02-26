<script setup lang="ts">
import staticResponse from '../data/agent-response.json'
import type { AgentResponse } from '../types/agent'

const response = ref(staticResponse as AgentResponse)
</script>

<template>
  <AppPageLayout>
    <AppPageSection accent>
      <v-card-text class="pa-4 sm:pa-6">
        <AppPageTitle
          :title="($t('agent.demoTitle') as string) || 'Agent response (static demo)'"
          use-moul
        />
        <AgentResponsePanel :response="response" />
      </v-card-text>
    </AppPageSection>
  </AppPageLayout>
</template>
