<script setup lang="ts">
const model = defineModel<string>({ default: '' })
const open = defineModel<boolean>('open', { default: false })

const emit = defineEmits<{
  create: []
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
        aria-labelledby="new-chat-title"
        @click.self="emit('cancel')"
      >
        <div class="w-full max-w-md rounded-md bg-white px-4 py-6 shadow-xl" @click.stop>
          <h2 id="new-chat-title" class="mb-4 text-lg font-semibold text-gray-800">
            New chat
          </h2>
          <input
            v-model="model"
            type="text"
            placeholder="Enter chat name"
            class="w-full rounded-md border border-gray-300 px-3 py-2 text-gray-800 placeholder-gray-400 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            @keydown.enter="emit('create')"
          >
          <div class="mt-4 flex justify-end gap-2">
            <button
              type="button"
              class="rounded-lg px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100"
              @click="emit('cancel')"
            >
              Cancel
            </button>
            <button
              type="button"
              class="rounded-sm bg-[#174d67] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#174c67b1]"
              @click="emit('create')"
            >
              Create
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
.dialog-enter-active .rounded-md,
.dialog-leave-active .rounded-md {
  transition: transform 0.2s ease;
}
.dialog-enter-from .rounded-md,
.dialog-leave-to .rounded-md {
  transform: scale(0.95);
}
</style>
