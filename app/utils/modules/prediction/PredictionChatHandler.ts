import type { AgentResponse } from "~/types/agent";
import { ChatModuleHandler } from "../base/ChatModuleHandler";
import { AgentResponseHelper } from "../../lib/agent";

export class PredictionChatHandler extends ChatModuleHandler {
  readonly moduleId = "prediction";
  readonly label = "Prediction";
  readonly icon = "mdi-chart-line";

  override buildRequestPayload(text: string, images?: File[]) {
    return {
      message: text,
      moduleId: this.moduleId,
      prediction: true,
      includeHsCode: true,
      ...(images?.length ? { hasImages: true } : {}),
    };
  }

  override getSuggestedFollowUp(response: AgentResponse): string {
    const chatText = AgentResponseHelper.getPrimaryMessage(
      response,
      this.moduleId,
    );
    if (
      chatText.toLowerCase().includes("hs code") ||
      chatText.toLowerCase().includes("prediction")
    ) {
      return "Would you like to see a confidence breakdown or compare with similar HS codes?";
    }
    return "Describe your product and I will predict the HS code and trade volume for you.";
  }

  /**
   * Extract HS code from a prediction response if present.
   */
  getHsCode(response: AgentResponse | null | undefined): string | null {
    const tool = response?.tools?.find((t) => t.type === "prediction");
    const data = (tool as { data?: { hsCode?: string } } | undefined)?.data;
    return data?.hsCode ?? null;
  }
}
