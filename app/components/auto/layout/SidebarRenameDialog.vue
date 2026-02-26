<script setup lang="ts">
const model = defineModel<string>({ required: true })

defineProps<{
  open?: boolean
}>()

const emit = defineEmits<{
  save: []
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
        aria-labelledby="rename-title"
        @click.self="emit('cancel')"
      >
        <div class="w-full max-w-md rounded-lg bg-white p-6 shadow-xl" @click.stop>
          <h2 id="rename-title" class="mb-4 text-lg font-semibold text-gray-800">
            Rename project
          </h2>
          <input
            v-model="model"
            type="text"
            placeholder="Project name"
            class="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-gray-800 placeholder-gray-400 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            @keydown.enter="emit('save')"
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
              class="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
              @click="emit('save')"
            >
              Save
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
