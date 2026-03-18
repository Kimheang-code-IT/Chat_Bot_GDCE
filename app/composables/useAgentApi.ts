import type { AgentResponse } from '../types/agent'

/**
 * Composable for agent API. Delegates to agent store (single implementation).
 */
export function useAgentApi() {
  const agentStore = useAgentStore()

  async function fetchAgentResponse(requestId?: string): Promise<AgentResponse | null> {
    return agentStore.fetchAgentResponse(requestId)
  }

  return {
    fetchAgentResponse,
    agentStore,
  }
}
