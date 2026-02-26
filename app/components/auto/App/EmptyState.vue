<script setup lang="ts">
defineProps<{
  title: string
  subtitle?: string
}>()
</script>

<template>
  <div
    class="flex min-h-0 flex-1 flex-col items-center justify-center px-4 py-6 sm:px-6 sm:py-8"
  >
    <AppPageTitle :title="title" :subtitle="subtitle" />
    <div class="w-full max-w-2xl min-w-0">
      <slot />
    </div>
  </div>
</template>
