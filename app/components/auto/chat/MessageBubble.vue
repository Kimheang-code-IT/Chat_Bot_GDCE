<script setup lang="ts">
interface Props {
  message: string
  role: 'user' | 'assistant'
  avatar?: string
}

withDefaults(defineProps<Props>(), { avatar: '' })
</script>

<template>
  <div
    class="flex gap-2 w-full sm:gap-3"
    :class="role === 'user' ? 'justify-end' : 'justify-start'"
  >
    <!-- Assistant: avatar on left -->
    <div
      v-if="role === 'assistant'"
      class="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gray-100 flex items-center justify-center shrink-0 text-gray-600"
    >
      <v-icon icon="mdi-robot-outline" size="small" class="text-inherit" />
    </div>

    <!-- Message content -->
    <div
      class="max-w-[92%] sm:max-w-[85%] px-3 py-2.5 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap sm:px-4 sm:py-3 sm:text-[15px]"
      :class="role === 'user'
        ? 'bg-gray-800 text-white rounded-br-md'
        : 'bg-gray-100 text-gray-800 rounded-bl-md'"
    >
      {{ message }}
    </div>

    <!-- User: avatar on right -->
    <div
      v-if="role === 'user'"
      class="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gray-200 flex items-center justify-center shrink-0 text-gray-600"
    >
      <v-icon icon="mdi-account" size="small" class="text-inherit" />
    </div>
  </div>
</template>
