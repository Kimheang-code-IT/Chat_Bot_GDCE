import type { AgentResponse } from "../types/agent";

// Per-module static mock responses
import defaultData from "../data/modules/default.json";
import ragData from "../data/modules/rag.json";
import ocrData from "../data/modules/ocr.json";
import predictionData from "../data/modules/prediction.json";
import workflowData from "../data/modules/workflow.json";
import reportData from "../data/modules/report.json";
import fallbackData from "../data/agent-response.json";

/** Map of moduleId → mock response */
const MODULE_RESPONSES: Record<string, AgentResponse> = {
  default: defaultData as AgentResponse,
  rag: ragData as AgentResponse,
  ocr: ocrData as AgentResponse,
  prediction: predictionData as AgentResponse,
  workflow: workflowData as AgentResponse,
  report: reportData as AgentResponse,
};

/**
 * Service for AI Agent responses.
 * Returns the per-module mock JSON from app/data/modules/<moduleId>.json.
 * Falls back to the legacy agent-response.json for unknown module IDs.
 */
export class AgentApiService {
  async getAgentResponse(
    _requestId?: string,
    moduleId?: string | null,
  ): Promise<AgentResponse> {
    const key = moduleId ?? "default";
    return MODULE_RESPONSES[key] ?? (fallbackData as AgentResponse);
  }
}

let instance: AgentApiService | null = null;

export function getAgentApiService(): AgentApiService {
  if (!instance) {
    instance = new AgentApiService();
  }
  return instance;
}
