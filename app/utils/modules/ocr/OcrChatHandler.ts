import type { AgentResponse } from "~/types/agent";
import type { OcrToolResult } from "~/types/tools/ocr";
import { ChatModuleHandler } from "../base/ChatModuleHandler";
import { AgentResponseHelper } from "../../lib/agent";

export class OcrChatHandler extends ChatModuleHandler {
  readonly moduleId = "ocr";
  readonly label = "OCR";
  readonly icon = "mdi-text-recognition";

  override buildRequestPayload(text: string, images?: File[]) {
    return {
      message: text,
      moduleId: this.moduleId,
      ocr: true,
      extractTables: true,
      ...(images?.length ? { hasImages: true } : {}),
    };
  }

  override getSuggestedFollowUp(response: AgentResponse): string {
    const ocrTool = AgentResponseHelper.findOcrTool(response);
    const text = ocrTool?.data?.text?.trim();
    if (text) {
      return "Would you like me to summarize, translate, or format the extracted text?";
    }
    return "Upload an image or PDF and I will extract the text for you.";
  }

  /**
   * Returns the extracted OCR text from a response, or empty string.
   */
  getExtractedText(response: AgentResponse | null | undefined): string {
    return AgentResponseHelper.findOcrTool(response)?.data?.text?.trim() ?? "";
  }

  /**
   * Returns the UI OcrToolResult card for rendering.
   */
  toCardResult(
    response: AgentResponse | null | undefined,
  ): OcrToolResult | null {
    return AgentResponseHelper.toOcrCardResult(
      AgentResponseHelper.findOcrTool(response),
    );
  }
}
