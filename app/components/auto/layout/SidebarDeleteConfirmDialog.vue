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
  <Teleport to="body">
    <Transition name="dialog">
      <div
        v-if="open"
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
        aria-modal="true"
        role="dialog"
        aria-labelledby="delete-confirm-title"
        aria-describedby="delete-confirm-desc"
        @click.self="emit('cancel')"
      >
        <div class="w-full max-w-md rounded-lg bg-white p-6 shadow-xl" @click.stop>
          <h2 id="delete-confirm-title" class="mb-2 text-lg font-semibold text-gray-800">
            Delete chat?
          </h2>
          <p id="delete-confirm-desc" class="mb-4 text-sm text-gray-600">
            <template v-if="sessionTitle">
              This will permanently delete "{{ sessionTitle }}". This action cannot be undone.
            </template>
            <template v-else>
              This will permanently delete this chat. This action cannot be undone.
            </template>
          </p>
          <div class="flex justify-end gap-2">
            <button
              type="button"
              class="rounded-lg px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100"
              @click="emit('cancel')"
            >
              Cancel
            </button>
            <button
              type="button"
              class="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-red-700"
              @click="emit('confirm')"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.dialog-enter-active,
.dialog-leave-active {
  transition: opacity 0.2s ease;
}
.dialog-enter-from,
.dialog-leave-to {
  opacity: 0;
}
.dialog-enter-active .rounded-lg,
.dialog-leave-active .rounded-lg {
  transition: transform 0.2s ease;
}
.dialog-enter-from .rounded-lg,
.dialog-leave-to .rounded-lg {
  transform: scale(0.95);
}
</style>
