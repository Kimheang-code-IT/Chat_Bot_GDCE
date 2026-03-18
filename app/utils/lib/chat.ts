/**
 * ChatInputController — OOP encapsulation of all ChatInput.vue logic.
 * Import from '~/utils' to use in components.
 */

// ─── Types ──────────────────────────────────────────────────────────────────

export interface ChatModule {
  id: string;
  label: string;
  icon: string;
}

export interface AttachMenuItem {
  id: string;
  label: string;
  icon: string;
  action: "files" | "image" | "deep" | "shopping" | "web";
}

export interface ChatSendPayload {
  text: string;
  images?: File[];
  moduleId?: string;
}

// ─── Constants ───────────────────────────────────────────────────────────────

export const CHAT_MODULES: ChatModule[] = [
  { id: "default", label: "Default", icon: "mdi-chat-outline" },
  { id: "rag", label: "RAG", icon: "mdi-database-search-outline" },
  { id: "workflow", label: "Workflow", icon: "mdi-sitemap" },
  { id: "ocr", label: "OCR", icon: "mdi-text-recognition" },
  { id: "prediction", label: "Prediction", icon: "mdi-chart-line" },
  { id: "report", label: "Report", icon: "mdi-file-document-outline" },
];

export const ATTACH_MENU_ITEMS: AttachMenuItem[] = [
  {
    id: "files",
    label: "Add photos & files",
    icon: "mdi-paperclip",
    action: "files",
  },
  {
    id: "image",
    label: "Create image",
    icon: "mdi-image-edit-outline",
    action: "image",
  },
  { id: "deep", label: "Deep research", icon: "mdi-telescope", action: "deep" },
  {
    id: "shopping",
    label: "Shopping research",
    icon: "mdi-shopping-outline",
    action: "shopping",
  },
  { id: "web", label: "Web search", icon: "mdi-earth", action: "web" },
];

export const DEFAULT_MODULE: ChatModule = CHAT_MODULES[0]!;

const TEXTAREA_MIN_H = 60;
const TEXTAREA_MAX_H = 240;
const TEXTAREA_MOBILE_MIN_H = 24;
const TEXTAREA_MOBILE_MAX_H = 120;

// ─── Class ───────────────────────────────────────────────────────────────────

export class ChatInputController {
  /** Check whether submit should be enabled. */
  static canSend(text: string, files: File[]): boolean {
    return text.trim().length > 0 || files.length > 0;
  }

  /** Build the send payload from current input state. */
  static buildPayload(
    text: string,
    files: File[],
    moduleId: string,
  ): ChatSendPayload {
    return {
      text: text.trim(),
      images: files.length > 0 ? [...files] : undefined,
      moduleId,
    };
  }

  /**
   * Resize textarea to fit its content, clamped to min/max heights.
   * Call from a nextTick-safe context (or pass a nextTick wrapper).
   */
  static adjustTextareaHeight(
    textarea: HTMLTextAreaElement | null | undefined,
    isMobile: boolean,
  ): void {
    if (!textarea) return;
    const minH = isMobile ? TEXTAREA_MOBILE_MIN_H : TEXTAREA_MIN_H;
    const maxH = isMobile ? TEXTAREA_MOBILE_MAX_H : TEXTAREA_MAX_H;
    textarea.style.height = "auto";
    textarea.style.height = `${Math.min(Math.max(textarea.scrollHeight, minH), maxH)}px`;
  }

  /** Add new files to an existing list (returns a new array — immutable). */
  static addFiles(existing: File[], incoming: FileList | File[]): File[] {
    return [...existing, ...Array.from(incoming)];
  }

  /** Remove a file at index (returns a new array — immutable). */
  static removeFile(files: File[], index: number): File[] {
    return files.filter((_, i) => i !== index);
  }

  /**
   * Dispatch an attach-menu action.
   * @param action    — The action key from AttachMenuItem.action
   * @param openFiles — Callback for the 'files' action (opens the file picker)
   */
  static handleAttachAction(
    action: AttachMenuItem["action"],
    openFiles: () => void,
  ): void {
    switch (action) {
      case "files":
        openFiles();
        break;
      case "image":
        console.info("Create image – coming soon");
        break;
      case "deep":
        console.info("Deep research – coming soon");
        break;
      case "shopping":
        console.info("Shopping research – coming soon");
        break;
      case "web":
        console.info("Web search – coming soon");
        break;
    }
  }

  /** Check if Enter (without Shift) was pressed — used for textarea keydown. */
  static isSubmitKey(e: KeyboardEvent): boolean {
    return e.key === "Enter" && !e.shiftKey;
  }
}
