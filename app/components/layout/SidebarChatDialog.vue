<template>
  <v-dialog max-width="420" v-model="open" persistent>
    <template #activator="{ props: activatorProps }">
      <slot name="activator" v-bind="activatorProps" />
    </template>
    <template #default="{ isActive }">
      <v-card class="bg-[#f9fafb]!">
        <v-card-title class="text-h6 font-semibold">
          {{ title || 'New chat' }}
        </v-card-title>
        <v-card-text>
          <v-text-field
            v-model="model"
            :placeholder="placeholder || 'Enter chat name'"
            variant="outlined"
            density="comfortable"
            autofocus
            @keydown.enter="emit('create')"
          />
        </v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn variant="text" color="grey-darken-1" @click="emit('cancel'); isActive.value = false">Cancel</v-btn>
          <v-btn color="primary" @click="emit('create'); isActive.value = false">{{ buttonText || 'Create' }}</v-btn>
        </v-card-actions>
      </v-card>
    </template>
  </v-dialog>
</template>

<script setup lang="ts">
const model = defineModel<string>({ default: '' })
const open = defineModel<boolean>('open', { default: false })

defineProps<{
  title?: string
  buttonText?: string
  placeholder?: string
}>()

const emit = defineEmits<{
  create: []
  cancel: []
}>()
</script>