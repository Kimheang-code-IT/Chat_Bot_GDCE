<script setup lang="ts">
defineProps<{
  sidebarOpen?: boolean
  sidebarCollapsed?: boolean
}>()

defineEmits<{
  click: []
}>()
</script>

<template>
  <button
    type="button"
    class="relative z-0 flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg text-white/90 transition-colors hover:bg-white/10"
    :aria-label="sidebarOpen ? (sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar') : 'Open sidebar'"
    @click="$emit('click')"
  >
    <v-icon icon="mdi-menu" size="default" class="pointer-events-none" />
  </button>
</template>
