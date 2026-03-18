/**
 * utils/modules/index.ts
 * ModuleRegistry — maps moduleId → ChatModuleHandler.
 * Import from '~/utils/modules' or '~/utils' (re-exported from utils/index.ts).
 */

import type { ChatModuleHandler } from "./base/ChatModuleHandler";
import { DefaultChatHandler } from "./default/DefaultChatHandler";
import { RagChatHandler } from "./rag/RagChatHandler";
import { OcrChatHandler } from "./ocr/OcrChatHandler";
import { PredictionChatHandler } from "./prediction/PredictionChatHandler";
import { WorkflowChatHandler } from "./workflow/WorkflowChatHandler";
import { ReportChatHandler } from "./report/ReportChatHandler";

// ─── Registry ─────────────────────────────────────────────────────────────────

const _handlers: ChatModuleHandler[] = [
  new DefaultChatHandler(),
  new RagChatHandler(),
  new OcrChatHandler(),
  new PredictionChatHandler(),
  new WorkflowChatHandler(),
  new ReportChatHandler(),
];

const _map = new Map<string, ChatModuleHandler>(
  _handlers.map((h) => [h.moduleId, h]),
);

export class ModuleRegistry {
  /** Get all registered module handlers (ordered for UI display). */
  static getAll(): ChatModuleHandler[] {
    return _handlers;
  }

  /**
   * Get the handler for a given moduleId.
   * Falls back to DefaultChatHandler if moduleId is unknown.
   */
  static get(moduleId: string | null | undefined): ChatModuleHandler {
    return (
      _map.get(moduleId ?? "default") ??
      (_map.get("default") as ChatModuleHandler)
    );
  }

  /** Check if a moduleId has a registered handler. */
  static has(moduleId: string): boolean {
    return _map.has(moduleId);
  }
}

// Re-export key types and classes for convenience
export type { ChatModuleHandler };
export type { SendPayload } from "./base/ChatModuleHandler";
export { DefaultChatHandler } from "./default/DefaultChatHandler";
export { RagChatHandler } from "./rag/RagChatHandler";
export { OcrChatHandler } from "./ocr/OcrChatHandler";
export { PredictionChatHandler } from "./prediction/PredictionChatHandler";
export { WorkflowChatHandler } from "./workflow/WorkflowChatHandler";
export { ReportChatHandler } from "./report/ReportChatHandler";
