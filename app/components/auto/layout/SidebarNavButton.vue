<script setup lang="ts">
defineProps<{
  icon: string
  label: string
  collapsed?: boolean
  /** When true, use white background (e.g. New chat) */
  primary?: boolean
  ariaLabel?: string
}>()

defineEmits<{
  click: []
}>()
</script>

<template>
  <button
    type="button"
    class="relative z-0 flex w-full cursor-pointer items-center gap-3 rounded-md border border-gray-200 px-3 py-2.5 text-sm text-gray-900 transition-colors hover:border-gray-300 hover:bg-gray-50"
    :class="[
      collapsed && 'justify-center px-2',
      primary && 'bg-white',
    ]"
    :aria-label="ariaLabel ?? label"
    @click="$emit('click')"
  >
    <v-icon :icon="icon" size="small" class="pointer-events-none shrink-0 text-inherit" />
    <span v-show="!collapsed" class="pointer-events-none truncate">{{ label }}</span>
  </button>
</template>
