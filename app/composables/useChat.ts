import type { Ref } from "vue";
import type { AgentResponse } from "~/types/agent";
import type { ChatMessageInSession } from "~/stores/chat-session";
import { ModuleRegistry } from "~/utils/modules";

const MAX_IMAGES_PER_MESSAGE = 10;


function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

function dataUrlToFile(dataUrl: string, filename = "image.png"): Promise<File> {
  return fetch(dataUrl)
    .then((r) => r.blob())
    .then(
      (blob) => new File([blob], filename, { type: blob.type || "image/png" }),
    );
}

/**
 * Chat page logic: session sync, messages, send, image helpers, OCR action.
 * Use in pages that need the main chat flow (e.g. index.vue).
 * Pass a ref for the scroll anchor (e.g. div at bottom of message list) for scrollToBottom.
 */
export function useChat(messagesEndRef?: Ref<HTMLDivElement | null>) {
  const route = useRoute();
  const sessionStore = useChatSessionStore();
  const agentStore = useAgentStore();
  const { fetchAgentResponse } = useAgentApi();
  const { t } = useI18n();

  const scrollAnchorRef = messagesEndRef ?? ref<HTMLDivElement | null>(null);
  const messages = ref<ChatMessageInSession[]>([]);

  // Sync current session from route; preserve restored session when route has no ?session (reload)
  const sessionId = computed(() => (route.query.session as string) || null);
  watch(
    sessionId,
    (id) => {
      if (id) {
        sessionStore.setCurrentSession(id);
      } else {
        if (sessionStore.sessions.length && sessionStore.currentSessionId) {
          navigateTo({
            path: route.path,
            query: { ...route.query, session: sessionStore.currentSessionId },
          });
        } else {
          sessionStore.setCurrentSession(null);
        }
      }
    },
    { immediate: true },
  );

  /** Trim trailing agent placeholders that have no response (avoids "No response yet." after reload/login). */
  function trimEmptyAgentTail(
    list: ChatMessageInSession[],
  ): ChatMessageInSession[] {
    const result = [...list];
    let last = result[result.length - 1];
    while (result.length > 0 && last?.isAgentResponse && !last.response) {
      result.pop();
      last = result[result.length - 1];
    }
    return result;
  }

  watch(
    () => sessionStore.currentSessionId,
    (id) => {
      const raw = id ? sessionStore.getMessages(id) : [];
      const trimmed = trimEmptyAgentTail(raw);
      messages.value = trimmed;
      if (id && trimmed.length !== raw.length) {
        sessionStore.setMessages(id, trimmed);
      }
    },
    { immediate: true },
  );

  function persistMessages() {
    if (sessionStore.currentSessionId)
      sessionStore.setMessages(sessionStore.currentSessionId, [
        ...messages.value,
      ]);
  }

  function scrollToBottom() {
    nextTick(() => {
      scrollAnchorRef.value?.scrollIntoView({
        behavior: "smooth",
        block: "end",
      });
    });
  }

  function addOcrActionMessage(content: string) {
    const syntheticResponse: AgentResponse = {
      requestId: crypto.randomUUID(),
      mode: "sync",
      status: "success",
      tools: [
        {
          toolName: "Chat",
          type: "chat",
          mode: "sync",
          status: "success",
          streamChunks: [{ chunk: content, done: true }],
        },
      ],
      timestamp: new Date().toISOString(),
      error: null,
    };
    messages.value.push({
      id: crypto.randomUUID(),
      role: "assistant",
      isAgentResponse: true,
      response: syntheticResponse,
    });
    persistMessages();
    scrollToBottom();
  }

  async function buildAttachments(
    files: File[] | undefined,
  ): Promise<{ type: "image" | "file"; url: string; name: string; mime: string }[]> {
    if (!files?.length) return [];
    const capped = files.slice(0, MAX_IMAGES_PER_MESSAGE);
    const out: { type: "image" | "file"; url: string; name: string; mime: string }[] = [];
    for (const file of capped) {
      try {
        const url = await fileToDataUrl(file);
        if (file.type.startsWith('image/')) {
          out.push({ type: "image", url, name: file.name, mime: file.type });
        } else {
          out.push({ type: "file", url, name: file.name, mime: file.type });
        }
      } catch {
        // skip failed reads
      }
    }
    return out;
  }

  async function onSend(payload: {
    text: string;
    images?: File[];
    moduleId?: string;
  }) {
    const displayText =
      payload.text?.trim() ||
      (payload.images?.length ? t("chat.attachedFiles") : "");
    if (!displayText && !payload.images?.length) return;
    if (!sessionStore.currentSessionId) {
      const session = sessionStore.createSession("New chat");
      navigateTo({ path: "/", query: { ...route.query, session: session.id } });
    }
    const attachments = await buildAttachments(payload.images);
    messages.value.push({
      id: crypto.randomUUID(),
      role: "user",
      message: displayText || t("chat.attachedFiles"),
      moduleId: payload.moduleId ?? "default",
      ...(attachments.length ? { attachments } : {}),
    });
    messages.value.push({
      id: crypto.randomUUID(),
      role: "assistant",
      isAgentResponse: true,
    });
    persistMessages();
    scrollToBottom();
    agentStore.setLastModuleId(payload.moduleId ?? null);
    agentStore.setLoading(true);
    const messagesCopy = messages.value;
    const lastAgentIndex = messagesCopy.findLastIndex((m) => m.isAgentResponse);
    setTimeout(() => {
      fetchAgentResponse().then(() => {
        if (lastAgentIndex >= 0 && agentStore.currentResponse != null) {
          const next = [...messages.value];
          const prev = next[lastAgentIndex];
          if (prev?.isAgentResponse) {
            const handler = ModuleRegistry.get(payload.moduleId);
            const suggestedResponse = handler.getSuggestedFollowUp(
              agentStore.currentResponse,
            );
            next[lastAgentIndex] = {
              ...prev,
              response: agentStore.currentResponse,
              moduleId: agentStore.lastModuleId,
              suggestedResponse,
            };
            messages.value = next;
            persistMessages();
          }
        }
        scrollToBottom();
      });
    }, 400);
  }

  async function onAskAboutImage(payload: {
    imageUrl: string;
    prompt: string;
  }) {
    const file = await dataUrlToFile(payload.imageUrl);
    await onSend({ text: payload.prompt, images: [file] });
  }

  const hasMessages = computed(() => messages.value.length > 0);

  watch(
    () => agentStore.currentResponse,
    () => scrollToBottom(),
    { flush: "post" },
  );

  return {
    messages,
    messagesEndRef: scrollAnchorRef,
    persistMessages,
    scrollToBottom,
    addOcrActionMessage,
    onSend,
    onAskAboutImage,
    hasMessages,
    agentStore,
  };
}
