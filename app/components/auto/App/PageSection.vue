<script setup lang="ts">
defineProps<{
  /** Optional top accent border (theme color) */
  accent?: boolean
  /** Extra class for the card */
  class?: string
}>()
</script>

<template>
  <v-card
    class="overflow-hidden rounded-2xl border border-slate-200/60 shadow-sm"
    elevation="0"
    :class="$props.class"
  >
    <div
      v-if="accent"
      class="border-t-4 border-secondary2"
      style="border-top-width: 4px"
    />
    <slot />
  </v-card>
</template>
