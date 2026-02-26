<script setup lang="ts">
import type { ChatSession } from '../../../stores/chat-session'

defineProps<{
  session: ChatSession
  selected?: boolean
  collapsed?: boolean
  menuOpen?: boolean
}>()

const emit = defineEmits<{
  select: [id: string]
  toggleMenu: [id: string, e: Event]
  share: [session: ChatSession, e: Event]
  rename: [session: ChatSession, e: Event]
  delete: [session: ChatSession, e: Event]
}>()
</script>

<template>
  <div
    class="group relative flex w-full items-center gap-1 rounded-sm transition-colors"
    :class="[
      collapsed && 'justify-center',
      selected
        ? 'bg-blue-50 font-medium text-gray-700'
        : 'text-gray-600 hover:bg-gray-200/80',
    ]"
  >
    <button
      type="button"
      class="flex min-w-0 flex-1 items-center gap-3 rounded-sm px-3 py-2.5 text-left text-sm font-medium transition-colors"
      :class="collapsed && 'justify-center px-2'"
      @click="emit('select', session.id)"
    >
      <v-icon icon="mdi-message-outline" size="small" class="shrink-0 text-gray-500" />
      <span v-show="!collapsed" class="truncate">{{ session.title }}</span>
    </button>
    <div v-show="!collapsed" class="relative shrink-0">
      <button
        type="button"
        class="rounded-full p-1.5 px-2.5 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700"
        aria-label="Session actions"
        @click="emit('toggleMenu', session.id, $event)"
      >
        <v-icon icon="mdi-dots-horizontal" size="x-small" />
      </button>
      <div
        v-if="menuOpen"
        class="absolute right-0 top-full z-20 mt-0.5 min-w-[180px] rounded-lg border border-gray-200 bg-white py-1 shadow-lg"
        @click.stop
      >
        <button
          type="button"
          class="flex w-full items-center gap-2 px-3 py-2 text-left text-sm text-gray-700 transition-colors hover:bg-gray-100"
          @click="emit('share', session, $event)"
        >
          <v-icon icon="mdi-share-variant" size="small" />
          Share
        </button>
        <button
          type="button"
          class="flex w-full items-center gap-2 px-3 py-2 text-left text-sm text-gray-700 transition-colors hover:bg-gray-100"
          @click="emit('rename', session, $event)"
        >
          <v-icon icon="mdi-pencil" size="small" />
          Rename project
        </button>
        <div class="my-1 border-t border-gray-100" />
        <button
          type="button"
          class="flex w-full items-center gap-2 px-3 py-2 text-left text-sm text-red-600 transition-colors hover:bg-red-50"
          @click="emit('delete', session, $event)"
        >
          <v-icon icon="mdi-delete-outline" size="small" class="text-red-600" />
          Delete project
        </button>
      </div>
    </div>
  </div>
</template>
