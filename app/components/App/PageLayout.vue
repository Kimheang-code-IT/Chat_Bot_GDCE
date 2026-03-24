<script setup lang="ts">
/**
 * Standard page wrapper: max-width container + padding.
 * Use for content pages (e.g. demo, settings) for consistent layout.
 */
import { maxWidthClass, MAX_WIDTH_DEFAULT } from '~/utils'
import type { MaxWidthKey } from '~/utils'

const props = withDefaults(
  defineProps<{
    /** Tailwind max-width key (e.g. '4xl' → max-w-4xl) */
    maxWidth?: MaxWidthKey
    /** Extra class for the wrapper div */
    class?: string
  }>(),
  { maxWidth: MAX_WIDTH_DEFAULT },
)

const widthClass = computed(() => maxWidthClass(props.maxWidth!))
</script>

<template>
  <div :class="['mx-auto px-3 py-4 sm:px-4 sm:py-6 sm:gap-6 gap-4 overflow-y-auto', widthClass, props.class]">
    <slot />
  </div>
</template>
