<script setup lang="ts">
import type { ChatSession } from '../../stores/chat-session'

interface SessionGroup {
  label: string
  sessions: ChatSession[]
}

defineProps<{
  groups: SessionGroup[]
  currentSessionId: string | null
  collapsed?: boolean
  openMenuId: string | null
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
  <v-sheet class="mt-4 flex min-h-0 flex-1 flex-col overflow-y-auto py-2 bg-[#f9fafb]!" elevation="0" color="transparent">
    <template v-for="group in groups" :key="group.label">
      <div v-if="group.sessions.length > 0" class="px-2 pb-1">
        <v-label
          v-show="!collapsed"
          class="px-2 py-1 text-xs! font-semibold uppercase tracking-wide text-gray-700"
        >
          {{ group.label }}
        </v-label>
        <LayoutSidebarSessionItem
          v-for="s in group.sessions"
          :key="s.id"
          :session="s"
          :selected="currentSessionId === s.id"
          :collapsed="collapsed"
          :menu-open="openMenuId === s.id"
          @select="emit('select', $event)"
          @toggle-menu="(id: string, e: Event) => emit('toggleMenu', id, e)"
          @share="(session: ChatSession, e: Event) => emit('share', session, e)"
          @rename="(session: ChatSession, e: Event) => emit('rename', session, e)"
          @delete="(session: ChatSession, e: Event) => emit('delete', session, e)"
        />
      </div>
    </template>
    <slot name="empty" />
  </v-sheet>
</template>
