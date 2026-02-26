<script setup lang="ts">
defineProps<{
  message: string
}>()
</script>

<template>
  <v-alert
    type="error"
    variant="tonal"
    density="comfortable"
    class="rounded-sx border border-error/20"
    closable
  >
    {{ message }}
  </v-alert>
</template>
