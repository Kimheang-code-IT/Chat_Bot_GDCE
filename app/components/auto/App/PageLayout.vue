<script setup lang="ts">
/**
 * Standard page wrapper: max-width container + padding.
 * Use for content pages (e.g. demo, settings) for consistent layout.
 */
const props = withDefaults(
  defineProps<{
    /** Tailwind max-width key (e.g. '4xl' → max-w-4xl) */
    maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | '5xl' | '6xl' | '7xl'
    /** Extra class for the wrapper div */
    class?: string
  }>(),
  { maxWidth: '4xl' },
)

const maxWidthClass = computed(() => `max-w-${props.maxWidth}`)
</script>

<template>
  <div :class="['mx-auto px-3 py-4 sm:px-4 sm:py-6 sm:gap-6 gap-4', maxWidthClass, props.class]">
    <slot />
  </div>
</template>
