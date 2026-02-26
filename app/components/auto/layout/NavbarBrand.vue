<script setup lang="ts">
withDefaults(
  defineProps<{
    logoSrc: string
    title?: string
    shortTitle?: string
  }>(),
  {
    title: 'General Department of Customs and Excise of Cambodia',
    shortTitle: 'GDCE',
  },
)
</script>

<template>
  <img
    :src="logoSrc"
    alt="GDCE"
    class="h-7 w-7 shrink-0 object-contain sm:h-8 sm:w-8"
  >
  <h1 class="min-w-0 flex-1 truncate text-sm font-semibold leading-tight text-[#fba11f] sm:text-base md:text-lg">
    <span class="sm:hidden">{{ shortTitle }}</span>
    <span class="hidden sm:inline truncate">{{ title }}</span>
  </h1>
</template>
