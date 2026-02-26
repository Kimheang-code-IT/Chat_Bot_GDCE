import { getAgentApiService } from '../services/agent-api.service'
import type { AgentResponse } from '../types/agent'

/**
 * Composable for fetching agent data. Integrates with Pinia store when used in components.
 */
export function useAgentApi() {
  const agentStore = useAgentStore()

  async function fetchAgentResponse(requestId?: string): Promise<AgentResponse | null> {
    agentStore.setLoading(true)
    agentStore.setError(null)
    try {
      const service = getAgentApiService()
      const response = await service.getAgentResponse(requestId)
      agentStore.setResponse(response)
      return response
    } catch (e) {
      const message = e instanceof Error ? e.message : 'Failed to load agent response'
      agentStore.setError(message)
      return null
    } finally {
      agentStore.setLoading(false)
    }
  }

  return {
    fetchAgentResponse,
    agentStore,
  }
}
