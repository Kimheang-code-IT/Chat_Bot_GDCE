<script setup lang="ts">
defineProps<{
  open?: boolean
  sessionTitle?: string
}>()

const emit = defineEmits<{
  confirm: []
  cancel: []
}>()
</script>

<template>
  <v-dialog
    :model-value="open"
    max-width="420"
    persistent
    @update:model-value="val => { if (!val) emit('cancel') }"
  >
    <v-card>
      <v-card-title class="text-h6 font-semibold">
        Delete chat?
      </v-card-title>
      <v-card-text>
        <span v-if="sessionTitle">
          This will permanently delete "{{ sessionTitle }}". This action cannot be undone.
        </span>
        <span v-else>
          This will permanently delete this chat. This action cannot be undone.
        </span>
      </v-card-text>
      <v-card-actions>
        <v-spacer />
        <v-btn variant="text" color="grey-darken-1" @click="emit('cancel')">Cancel</v-btn>
        <v-btn color="red-darken-2" variant="flat" @click="emit('confirm')">Delete</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

