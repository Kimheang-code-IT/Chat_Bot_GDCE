import type { AgentResponse } from "~/types/agent";
import { ChatModuleHandler } from "../base/ChatModuleHandler";

export class WorkflowChatHandler extends ChatModuleHandler {
  readonly moduleId = "workflow";
  readonly label = "Workflow";
  readonly icon = "mdi-sitemap";

  override buildRequestPayload(text: string, images?: File[]) {
    return {
      message: text,
      moduleId: this.moduleId,
      workflow: true,
      ...(images?.length ? { hasImages: true } : {}),
    };
  }

  override getSuggestedFollowUp(_response: AgentResponse): string {
    return "Want me to add more steps, automate a part of this workflow, or export it?";
  }

  /**
   * Extract workflow steps from a response if present.
   */
  getWorkflowSteps(response: AgentResponse | null | undefined): string[] {
    const tool = response?.tools?.find((t) => t.type === "workflow");
    const data = (tool as { data?: { workflowSteps?: string[] } } | undefined)
      ?.data;
    return data?.workflowSteps ?? [];
  }
}
