<script setup lang="ts">
import type { ChatSession } from '../../../stores/chat-session'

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
  <div class="mt-4 flex min-h-0 flex-1 flex-col overflow-y-auto py-2 scrollbar-hide">
    <template v-for="group in groups" :key="group.label">
      <div v-if="group.sessions.length > 0" class="px-2 pb-1">
        <p
          v-show="!collapsed"
          class="px-2 py-1 text-xs font-medium uppercase tracking-wide text-gray-500"
        >
          {{ group.label }}
        </p>
        <LayoutSidebarSessionItem
          v-for="s in group.sessions"
          :key="s.id"
          :session="s"
          :selected="currentSessionId === s.id"
          :collapsed="collapsed"
          :menu-open="openMenuId === s.id"
          @select="emit('select', $event)"
          @toggle-menu="(id, e) => emit('toggleMenu', id, e)"
          @share="(session, e) => emit('share', session, e)"
          @rename="(session, e) => emit('rename', session, e)"
          @delete="(session, e) => emit('delete', session, e)"
        />
      </div>
    </template>
    <slot name="empty" />
  </div>
</template>
