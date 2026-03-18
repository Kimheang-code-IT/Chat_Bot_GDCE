import { AgentResponseModel } from "../types/agent";
import type {
  AgentResponse,
  AgentToolResult,
  AgentToolType,
} from "../types/agent";
import { getAgentApiService } from "../services/agent-api.service";

export const useAgentStore = defineStore("agent", {
  state: () => ({
    currentResponse: null as AgentResponse | null,
    loading: false,
    error: null as string | null,
    requestId: null as string | null,
    lastModuleId: null as string | null,
  }),

  getters: {
    hasError(state): boolean {
      return state.error != null;
    },

    isPending(state): boolean {
      return state.loading;
    },

    model(state): AgentResponseModel | null {
      if (!state.currentResponse) return null;
      return new AgentResponseModel(state.currentResponse);
    },

    toolsByType() {
      return (type: AgentToolType | string): AgentToolResult[] => {
        const response = this.currentResponse;
        if (!response) return [];
        return response.tools.filter((t) => t.type === type);
      };
    },

    workflowTools(): AgentToolResult[] {
      return this.toolsByType("workflow");
    },

    chatTools(): AgentToolResult[] {
      return this.toolsByType("chat");
    },
  },

  actions: {
    setResponse(payload: AgentResponse | null) {
      this.currentResponse = payload;
    },

    resetResponse() {
      this.currentResponse = null;
    },

    setLoading(value: boolean) {
      this.loading = value;
    },

    setError(message: string | null) {
      this.error = message;
    },

    setLastModuleId(moduleId: string | null) {
      this.lastModuleId = moduleId;
    },

    async fetchAgentResponse(requestId?: string) {
      this.setLoading(true);
      this.setError(null);
      this.resetResponse(); // clear stale response before each new fetch
      this.requestId = requestId ?? null;
      try {
        const service = getAgentApiService();
        const response = await service.getAgentResponse(
          requestId,
          this.lastModuleId,
        );
        this.setResponse(response);
        return response;
      } catch (e) {
        const message =
          e instanceof Error ? e.message : "Failed to load agent response";
        this.setError(message);
        return null;
      } finally {
        this.setLoading(false);
      }
    },
  },
});
