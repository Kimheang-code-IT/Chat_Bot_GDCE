<script setup lang="ts">
import { ref, onUnmounted, watch } from "vue";

const props = defineProps<{ files: File[] }>();
const emit = defineEmits(["remove"]);

const objectUrls = ref<string[]>([]);

function getPreviewUrl(file: File, idx: number) {
  if (!file.type.startsWith("image/")) return null;
  if (objectUrls.value[idx]) return objectUrls.value[idx];
  const url = URL.createObjectURL(file);
  objectUrls.value[idx] = url;
  return url;
}

function revokeUrl(idx: number) {
  const url = objectUrls.value[idx];
  if (url) {
    URL.revokeObjectURL(url);
    objectUrls.value[idx] = "";
  }
}

// Revoke all on unmount
onUnmounted(() => {
  objectUrls.value.forEach((url) => url && URL.revokeObjectURL(url));
  objectUrls.value = [];
});

// Watch for files removed externally
watch(
  () => props.files.length,
  (newLen, oldLen) => {
    if (oldLen > newLen) {
      for (let i = newLen; i < oldLen; i++) {
        revokeUrl(i);
      }
    }
  },
);
</script>

<template>
  <div v-if="files.length" class="px-3 pt-3 flex flex-wrap gap-2">
    <div
      v-for="(file, i) in files"
      :key="file.name + file.lastModified + i"
      class="relative"
    >
      <template v-if="file.type.startsWith('image/') && getPreviewUrl(file, i)">
        <v-img
          :src="getPreviewUrl(file, i) || ''"
          alt="preview"
          width="50"
          height="50"
          class="rounded"
          cover
        />
      </template>
      <template v-else>
        <div class="flex flex-col items-center justify-center min-w-15 max-w-20 h-14 rounded bg-slate-100 text-gray-400">
          <v-icon icon="mdi-file" size="25" class="text-gray-400 mb-1" />
          <span class="text-[9px] text-gray-700 px-1 text-center truncate w-full block" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">{{ file.name }}</span>
        </div>
      </template>
      <button
        type="button"
        @click="() => {revokeUrl(i);emit('remove', i);}"
        class="absolute -top-3 -right-3 z-10 m-1 bg-white/80 hover:bg-white p-0.5 rounded-full shadow"
        style="line-height: 0"
        aria-label="Remove file"
      >
        <v-icon icon="mdi-close-circle" size="22" color="red" />
      </button>
    </div>
  </div>
</template>
