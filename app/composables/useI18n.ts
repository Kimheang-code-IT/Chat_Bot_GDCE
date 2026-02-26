/**
 * Fallback i18n when @nuxtjs/i18n is not installed.
 * Replace with the module's useI18n when you add @nuxtjs/i18n.
 */
const messages: Record<string, string> = {
  'chat.title': 'How can I help you today?',
  'chat.subtitle': 'Ask anything. Try an example below.',
  'chat.attachedFiles': 'Attached files',
  'chat.placeholder': 'Message AI Agent…',
  'chat.placeholderMobile': 'Ask anything',
  'agent.demoTitle': 'Agent response (static demo)',
  'agent.thinking': 'Thinking…',
}

export function useI18n() {
  function t(key: string): string {
    return messages[key] ?? key
  }
  return { t }
}
