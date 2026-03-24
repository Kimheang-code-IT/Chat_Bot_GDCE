<script setup lang="ts">
import type { ChatSession } from '../../stores/chat-session'


const props = defineProps<{
  session: ChatSession
  selected?: boolean
  collapsed?: boolean
  menuOpen?: boolean
}>()

const menuItems = [
  { label: 'Share', icon: 'mdi-share-variant', event: 'share' },
  { label: 'Rename project', icon: 'mdi-pencil', event: 'rename' },
  { divider: true },
  { label: 'Delete project', icon: 'mdi-delete-outline', event: 'delete', class: 'text-red-600', titleClass: 'text-red-600' }
]

const emit = defineEmits([
  'select',
  'toggleMenu',
  'share',
  'rename',
  'delete',
  'renameConfirm',
])


</script>

<template>
  <div
    class="group relative flex w-full items-center gap-1 rounded-sm transition-colors bg-[#f9fafb] focus:bg-gray-200 focus:text-gray-700"
    :class="[
      collapsed && 'justify-center',
      selected
        ? 'bg-blue-50 font-medium text-gray-700'
        : 'text-gray-600 hover:bg-gray-200/80 ',
    ]"
  >
    <button
      type="button"
      class="flex min-w-0 flex-1 items-center gap-3 rounded-sm px-3 py-2.5 text-left text-sm font-medium transition-colors "
      :class="collapsed && 'justify-center px-2'"
      @click="emit('select', session.id)"
    >
      <v-icon icon="mdi-message-outline" size="small" class="shrink-0 text-gray-500" />
      <span v-show="!collapsed" class="truncate">{{ session.title }}</span>
    </button>
    <div v-show="!collapsed" class="relative shrink-0 ">
      <v-menu
        :close-on-content-click="false"
        location="bottom end"
      >
        <template #activator="{ props }">
          <v-btn
            v-bind="props"
            icon
            variant="text"
            aria-label="Session actions"
            @click.stop="emit('toggleMenu', session.id, $event)"
          >
            <v-icon icon="mdi-dots-horizontal"  size="x-small" />
          </v-btn>
        </template>
        <v-list min-width="150" class="bg-[#f9fafb]!">
          <template v-for="(item, i) in menuItems" :key="item.label || 'divider-' + i">
            <v-divider v-if="item.divider" />
            <v-list-item
              v-else
              :prepend-icon="item.icon"
              :class="item.class"
              @click="item.event && emit(item.event as 'share' | 'rename' | 'delete', session, $event)"
            >
              <v-list-item-title :class="item.titleClass">{{ item.label }}</v-list-item-title>
            </v-list-item>
          </template>
        </v-list>
      </v-menu>
    </div>
  </div>
</template>
