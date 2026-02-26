/**
 * Injects $t in templates when @nuxtjs/i18n is not installed.
 * Remove this plugin when you add @nuxtjs/i18n.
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

function t(key: string): string {
  return messages[key] ?? key
}

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.config.globalProperties.$t = t
  return {
    provide: {
      t,
    },
  }
})
