import type { AgentResponse } from '../types/agent'

// Static data only: import from app/data (no server API)

import staticData from '../data/agent-response.json'

/**
 * Service for AI Agent responses.
 * Uses static JSON from app/data/agent-response.json only.
 */
export class AgentApiService {
  private staticResponse: AgentResponse = staticData as AgentResponse

  constructor() {}

  async getAgentResponse(_requestId?: string): Promise<AgentResponse> {
    return this.staticResponse
  }
}

let instance: AgentApiService | null = null

export function getAgentApiService(): AgentApiService {
  if (!instance) {
    instance = new AgentApiService()
  }
  return instance
}
