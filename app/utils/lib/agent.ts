/**
 * AgentResponseHelper — OOP helpers for rendering agent responses in the UI.
 * Centralises all the logic that was duplicated across AgentResponseMessage + AgentResponsePanel.
 * Import from '~/utils'.
 */

import type {
  AgentResponse,
  AgentToolResult,
  ChatToolResult,
  OcrToolResult,
  ChatStreamChunk,
} from "~/types/agent";
import type { OcrToolResult as OcrCardResult } from "~/types/tools/ocr";

// ─── Types ────────────────────────────────────────────────────────────────────

export type PrimarySource = "ocr" | "chat" | "none";

// ─── Class ────────────────────────────────────────────────────────────────────

export class AgentResponseHelper {
  /**
   * Join an array of stream chunks into a single string.
   * Returns '' for empty/undefined input.
   */
  static joinChunks(chunks?: ChatStreamChunk[]): string {
    return (chunks ?? []).map((c) => c.chunk).join("");
  }

  /**
   * Find the OCR tool result in a response's tools array.
   */
  static findOcrTool(
    response: AgentResponse | null | undefined,
  ): OcrToolResult | null {
    const tool = response?.tools?.find(
      (t): t is OcrToolResult => t?.type === "ocr",
    );
    return tool ?? null;
  }

  /**
   * Find the Chat (streaming) tool result in a response's tools array.
   */
  static findChatTool(
    response: AgentResponse | null | undefined,
  ): ChatToolResult | null {
    const tool = response?.tools?.find(
      (t): t is ChatToolResult =>
        t?.type === "chat" && Array.isArray((t as ChatToolResult).streamChunks),
    );
    return tool ?? null;
  }

  /**
   * Determine which source is the primary display for this response.
   * OCR module → ocr tool wins; otherwise chat stream wins.
   */
  static getPrimarySource(
    response: AgentResponse | null | undefined,
    moduleId?: string | null,
  ): PrimarySource {
    const ocrTool = AgentResponseHelper.findOcrTool(response);
    const chatTool = AgentResponseHelper.findChatTool(response);
    if (moduleId === "ocr" && ocrTool?.data?.text?.trim()) return "ocr";
    if (
      chatTool &&
      AgentResponseHelper.joinChunks(chatTool.streamChunks).trim()
    )
      return "chat";
    return "none";
  }

  /**
   * Returns the primary text content to render in the message area.
   */
  static getPrimaryMessage(
    response: AgentResponse | null | undefined,
    moduleId?: string | null,
  ): string {
    const source = AgentResponseHelper.getPrimarySource(response, moduleId);
    if (source === "ocr") {
      return (
        AgentResponseHelper.findOcrTool(response)?.data?.text?.trim() ?? ""
      );
    }
    if (source === "chat") {
      const chatTool = AgentResponseHelper.findChatTool(response);
      return AgentResponseHelper.joinChunks(chatTool?.streamChunks).trim();
    }
    return "";
  }

  /**
   * Returns the text to use for the Copy action in the ResponseActionBar.
   * Same logic as getPrimaryMessage but falls back to OCR text even outside OCR module.
   */
  static getCopyableText(
    response: AgentResponse | null | undefined,
    moduleId?: string | null,
  ): string {
    if (!response?.tools?.length) return "";
    const ocrTool = AgentResponseHelper.findOcrTool(response);
    const chatTool = AgentResponseHelper.findChatTool(response);
    if (moduleId === "ocr" && ocrTool?.data?.text?.trim())
      return ocrTool.data.text.trim();
    if (chatTool?.streamChunks?.length)
      return AgentResponseHelper.joinChunks(chatTool.streamChunks).trim();
    if (ocrTool?.data?.text?.trim()) return ocrTool.data.text.trim();
    return "";
  }

  /**
   * Maps an OCR AgentToolResult to the UI's OcrToolResult card shape.
   * Returns null if no OCR tool is present.
   */
  static toOcrCardResult(
    tool: AgentToolResult | null | undefined,
  ): OcrCardResult | null {
    const t = tool as OcrToolResult | null;
    if (!t) return null;
    return {
      toolName: "OCR",
      type: "ocr",
      mode: ((t as { mode?: string }).mode ?? "sync") as
        | "sync"
        | "async"
        | "stream",
      status: ((t as { status?: string }).status ?? "success") as
        | "success"
        | "pending"
        | "error",
      data: {
        text: t.data?.text,
        language: (t.data as { language?: string } | undefined)?.language,
        pages: (t.data as { pages?: number } | undefined)?.pages,
        tableDetected: (t.data as { tableDetected?: boolean } | undefined)
          ?.tableDetected,
      },
      error: (t as { error?: { message?: string } }).error,
    };
  }
}
