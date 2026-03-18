import { ChatModuleHandler } from "../base/ChatModuleHandler";

export class DefaultChatHandler extends ChatModuleHandler {
  readonly moduleId = "default";
  readonly label = "Default";
  readonly icon = "mdi-chat-outline";

  override buildRequestPayload(text: string, images?: File[]) {
    return {
      message: text,
      moduleId: this.moduleId,
      ...(images?.length ? { hasImages: true } : {}),
    };
  }

  override getSuggestedFollowUp(): string {
    return "Is there anything else I can help you with today?";
  }
}
