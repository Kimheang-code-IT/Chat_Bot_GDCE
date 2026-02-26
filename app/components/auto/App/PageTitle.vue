<script setup lang="ts">
defineProps<{
  title: string
  subtitle?: string
  /** Use Moul font for title */
  useMoul?: boolean
}>()
</script>

<template>
  <div class="mb-4 px-1 text-center sm:mb-6">
    <h1
      :class="[
        'mb-1 text-xl font-semibold text-slate-900 sm:text-2xl',
        useMoul ? 'font-moul text-secondary2' : '',
      ]"
    >
      {{ title }}
    </h1>
    <p v-if="subtitle" class="text-sm text-slate-500 base-font-sans text-xs sm:text-sm">
      {{ subtitle }}
    </p>
  </div>
</template>
