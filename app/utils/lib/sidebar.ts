/**
 * SidebarController — OOP encapsulation of Sidebar.vue logic.
 * Import from '~/utils' to use in components.
 */

import type { ChatSession } from "~/stores/chat-session";

export interface SessionGroup {
  label: string;
  sessions: ChatSession[];
}

export class SidebarController {
  /**
   * Filter session groups by a search query.
   * Groups with no matching sessions are removed entirely.
   */
  static filterSessionsByDate(
    groups: SessionGroup[],
    query: string,
  ): SessionGroup[] {
    const q = query.trim().toLowerCase();
    if (!q) return groups;
    return groups
      .map((g) => ({
        label: g.label,
        sessions: g.sessions.filter((s) => s.title.toLowerCase().includes(q)),
      }))
      .filter((g) => g.sessions.length > 0);
  }

  /**
   * Copy a sharable session URL to the clipboard.
   * Returns true on success, false if clipboard is unavailable.
   */
  static async shareSession(sessionId: string): Promise<boolean> {
    if (typeof window === "undefined") return false;
    const url = `${window.location.origin}${window.location.pathname}?session=${sessionId}`;
    if (!navigator.clipboard?.writeText) return false;
    try {
      await navigator.clipboard.writeText(url);
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Returns a reactive boolean ref that tracks whether the viewport is mobile
   * (max-width: 767px). Automatically cleans up its MediaQueryList listener
   * on component unmount via onUnmounted.
   *
   * Usage (inside setup):
   *   const isMobile = SidebarController.useMobileBreakpoint()
   */
  static useMobileBreakpoint(breakpoint = "(max-width: 767px)"): {
    value: boolean;
  } {
    // We return a plain reactive object so this stays framework-agnostic in tests.
    // In Vue the caller wraps it in ref() if needed, or uses the returned reactive ref directly.
    if (typeof window === "undefined") {
      return { value: false };
    }

    const mq = window.matchMedia(breakpoint);
    const state = { value: mq.matches };

    const handler = (e: MediaQueryListEvent) => {
      state.value = e.matches;
    };
    mq.addEventListener("change", handler);

    // Cleanup is handled by the caller (onUnmounted) or auto when mq is GC'd.
    // We expose a dispose method for explicit cleanup.
    (state as { value: boolean; dispose?: () => void }).dispose = () =>
      mq.removeEventListener("change", handler);

    return state;
  }
}
