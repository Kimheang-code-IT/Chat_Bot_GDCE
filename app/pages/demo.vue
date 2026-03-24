<script setup lang="ts">
import staticResponse from '../data/agent-response.json'
import type { AgentResponse } from '../types/agent'

const { t } = useI18n()
const response = ref(staticResponse as AgentResponse)
</script>

<template>
  <AppPageLayout>
    <AppPageSection accent>
      <AppPageTitle
        :title="t('agent.demoTitle') || 'Agent response (static demo)'"
        use-moul
      />
      <AgentResponsePanel :response="response" />
    </AppPageSection>
  </AppPageLayout>
</template>
