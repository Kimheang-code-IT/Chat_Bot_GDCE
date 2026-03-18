import type { AgentResponse } from "~/types/agent";
import { ChatModuleHandler } from "../base/ChatModuleHandler";

export class RagChatHandler extends ChatModuleHandler {
  readonly moduleId = "rag";
  readonly label = "RAG";
  readonly icon = "mdi-database-search-outline";

  override buildRequestPayload(text: string, images?: File[]) {
    return {
      message: text,
      moduleId: this.moduleId,
      retrieval: true,
      ...(images?.length ? { hasImages: true } : {}),
    };
  }

  override getSuggestedFollowUp(_response: AgentResponse): string {
    return "Want me to search for more documents related to this topic?";
  }
}
