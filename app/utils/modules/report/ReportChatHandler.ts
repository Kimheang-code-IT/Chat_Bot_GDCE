import type { AgentResponse } from "~/types/agent";
import { ChatModuleHandler } from "../base/ChatModuleHandler";

export class ReportChatHandler extends ChatModuleHandler {
  readonly moduleId = "report";
  readonly label = "Report";
  readonly icon = "mdi-file-document-outline";

  override buildRequestPayload(text: string, images?: File[]) {
    return {
      message: text,
      moduleId: this.moduleId,
      generateReport: true,
      format: "structured",
      ...(images?.length ? { hasImages: true } : {}),
    };
  }

  override getSuggestedFollowUp(_response: AgentResponse): string {
    return "Would you like to export this report as PDF, or refine any section?";
  }

  /**
   * Check whether the report is ready (task completed, not async-pending).
   */
  isReportReady(response: AgentResponse | null | undefined): boolean {
    const tool = response?.tools?.find((t) => t.type === "report");
    return tool?.status === "success";
  }
}
