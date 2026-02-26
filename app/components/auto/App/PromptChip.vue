<script setup lang="ts">
defineProps<{
  label: string
}>()

const emit = defineEmits<{
  click: []
}>()
</script>

<template>
  <v-btn
    variant="outlined"
    size="small"
    class="rounded-xl! border-slate-200/60! text-slate-600 hover:bg-slate-100! hover:border-slate-200/60!"
    @click="emit('click')"
  >
    {{ label }}
  </v-btn>
</template>
