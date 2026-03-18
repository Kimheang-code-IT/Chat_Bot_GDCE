/**
 * ChatModuleHandler — abstract base class for all module-specific chat handlers.
 * Each supported module (OCR, RAG, Prediction, etc.) extends this class.
 */
import type { AgentResponse } from "~/types/agent";

export interface SendPayload {
  text: string;
  images?: File[];
  moduleId: string;
}

export abstract class ChatModuleHandler {
  /** Unique module identifier — must match the id used in CHAT_MODULES. */
  abstract readonly moduleId: string;

  /** Human-readable label for this module. */
  abstract readonly label: string;

  /** Mdi icon used in the module selector. */
  abstract readonly icon: string;

  /**
   * Build the API request payload for this module.
   * Override to add module-specific fields (e.g. OCR flags, prediction params).
   */
  buildRequestPayload(text: string, images?: File[]): Record<string, unknown> {
    return {
      message: text,
      moduleId: this.moduleId,
      ...(images?.length ? { hasImages: true } : {}),
    };
  }

  /**
   * Returns a context-aware follow-up suggestion shown below the response.
   * Override in each handler to give module-specific hints.
   */
  getSuggestedFollowUp(_response: AgentResponse): string {
    return "";
  }

  /**
   * Optional: transform the raw AgentResponse for display purposes.
   * Default is identity (no transform).
   */
  transformResponse(response: AgentResponse): AgentResponse {
    return response;
  }
}
