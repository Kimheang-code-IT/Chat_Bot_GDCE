<script setup lang="ts">
import type { ChatSession } from '../../stores/chat-session'

interface SessionGroup {
  label: string
  sessions: ChatSession[]
}

const open = defineModel<boolean>('open', { default: false })
const searchQuery = defineModel<string>('searchQuery', { default: '' })

defineProps<{
  groups: SessionGroup[]
  totalSessions: number
}>()

const emit = defineEmits<{
  close: []
  newChat: []
  selectSession: [id: string]
}>()
</script>

<template>
  <Teleport to="body">
    <Transition name="dialog">
      <div
        v-if="open"
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
        aria-modal="true"
        role="dialog"
        aria-label="Search chats"
        @click.self="emit('close')"
      >
        <div
          class="flex w-full max-w-md flex-col overflow-hidden rounded-md bg-white shadow-xl"
          style="height: 500px;"
          @click.stop
        >
          <div class="flex items-center gap-2 border-b border-gray-100 px-4 py-2">
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Search chats..."
              class="min-w-0 flex-1 rounded-md px-3 py-2 text-sm text-gray-800 placeholder-gray-400 outline-none"
              autofocus
            >
            <button
              type="button"
              class="rounded-md p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700"
              aria-label="Close"
              @click="emit('close')"
            >
              <v-icon icon="mdi-close" size="small" />
            </button>
          </div>
          <div class="overflow-y-auto py-2 bg-white">
            <button
              type="button"
              class="flex w-full items-center gap-3 bg-white px-4 py-2.5 text-left text-sm text-gray-800 transition-colors hover:bg-gray-200"
              @click="emit('newChat')"
            >
              <v-icon icon="mdi-square-edit-outline" size="small" class="shrink-0 text-gray-600" />
              <span>New chat</span>
            </button>
            <template v-for="group in groups" :key="group.label">
              <div class="px-4 pb-1 pt-3 text-xs font-medium uppercase tracking-wide text-gray-500 bg-white">
                {{ group.label }}
              </div>
              <v-list density="compact" class="px-0 bg-white">
                <v-list-item
                  v-for="s in group.sessions"
                  :key="s.id"
                  @click="emit('selectSession', s.id)"
                  class="px-4 py-2.5 text-gray-800 bg-white hover:bg-gray-100 cursor-pointer"
                >
                  <template #prepend>
                    <v-icon icon="mdi-message-outline" size="small" class="text-gray-500" />
                  </template>
                  <v-list-item-title class="truncate">{{ s.title }}</v-list-item-title>
                </v-list-item>
              </v-list>
            </template>
            <div
              v-if="groups.length === 0 && totalSessions > 0"
              class="flex flex-col items-center justify-center py-8 gap-2 text-center bg-white"
            >
              <v-icon icon="mdi-magnify" size="32" class="text-gray-300 mb-1" />
              <div class="text-base font-medium text-gray-500">No results found</div>
              <div class="text-xs text-gray-400">Try a different search or start a new chat.</div>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.dialog-enter-active,
.dialog-leave-active {
  transition: opacity 0.2s ease;
}
.dialog-enter-from,
.dialog-leave-to {
  opacity: 0;
}
.dialog-enter-active .rounded-md,
.dialog-leave-active .rounded-md {
  transition: transform 0.2s ease;
}
.dialog-enter-from .rounded-md,
.dialog-leave-to .rounded-md {
  transform: scale(0.95);
}
</style>