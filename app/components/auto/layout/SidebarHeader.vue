<script setup lang="ts">
defineProps<{
  logoSrc: string
  title?: string
  collapsed?: boolean
}>()
</script>

<template>
  <div
    class="flex shrink-0 items-center gap-2 px-2 py-3.5"
    style="background-color: #164c67"
  >
    <div
      class="flex min-w-0 flex-1 items-center gap-2 overflow-hidden"
      :class="collapsed ? 'justify-center px-0' : 'justify-start pl-6 gap-2'"
    >
      <img :src="logoSrc" alt="GDCE" class="h-8 w-8 shrink-0 object-contain" />
      <span
        v-show="!collapsed"
        class="truncate text-lg font-semibold text-[#fba11f]"
      >
        {{ title ?? 'Chat Bot GDCE' }}
      </span>
    </div>
  </div>
</template>
