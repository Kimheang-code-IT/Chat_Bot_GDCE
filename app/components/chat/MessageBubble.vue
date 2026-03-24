<script setup lang="ts">
import { ModuleRegistry } from "~/utils/modules";

interface Attachment {
  type: "image" | "file";
  url: string;
  name: string;
  mime: string;
}
interface Props {
  message: string;
  role: "user" | "assistant";
  attachments?: Attachment[];
  moduleId?: string;
}
const props = withDefaults(defineProps<Props>(), { attachments: () => [] });

const emit = defineEmits<{
  "ask-about-image": [payload: { imageUrl: string; prompt: string }];
}>();

const {
  imageUrl: fullscreenImageUrl,
  isOpen: fullscreenOpen,
  openImage,
  closeImage: closeFullscreen,
} = useFullscreen();

// File preview dialog state
const filePreview = ref<{ url: string; name: string; mime: string } | null>(
  null,
);
const filePreviewOpen = computed(() => !!filePreview.value);
function openFilePreview(att: Attachment) {
  filePreview.value = { url: att.url, name: att.name, mime: att.mime };
}
function closeFilePreview() {
  filePreview.value = null;
}

const moduleHandler = computed(() => {
  if (!props.moduleId || props.moduleId === "default") return null;
  return ModuleRegistry.get(props.moduleId);
});
</script>

<template>
  <div
    class="flex min-w-0"
    :class="role === 'user' ? 'justify-end' : 'justify-start'"
  >
    <div
      class="flex gap-1.5 sm:gap-2 w-full max-w-full min-w-0"
      :class="role === 'user' ? 'flex-row-reverse' : 'flex-row-reverse'"
    >
      <!-- Message content: images + text (align right for user) -->
      <div
        class="flex flex-col gap-1.5 sm:gap-2 min-w-0 flex-1 overflow-hidden"
        :class="role === 'user' ? 'items-end' : 'items-start'"
        dir="ltr"
      >
        <!-- Sent attachments (show in chat) -->
        <div
          v-if="role === 'user' && attachments?.length"
          class="flex flex-wrap gap-1.5 sm:gap-2 rounded-xl border border-slate-200/60 w-fit max-w-full"
        >
          <template v-for="(att, i) in attachments" :key="i">
            <button
              v-if="att.type === 'image'"
              type="button"
              class="rounded-lg overflow-hidden border border-slate-200 p-0 block cursor-pointer hover:opacity-90 active:opacity-80 transition-opacity focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-1 shrink-0 touch-manipulation"
              @click="openImage(att.url)"
            >
              <img
                :src="att.url"
                :alt="att.name || `Attachment ${i + 1}`"
                class="rounded-lg object-cover w-24 h-24 sm:w-28 sm:h-28 pointer-events-none"
              />
            </button>
            <button
              v-else
              type="button"
              class="flex flex-col items-center justify-center w-24 h-24 sm:w-28 sm:h-28 rounded-lg border border-slate-200 bg-slate-50 text-gray-500 hover:bg-slate-100 transition cursor-pointer p-2 gap-1 shrink-0"
              @click="openFilePreview(att)"
            >
              <v-icon icon="mdi-file" size="32" class="mb-1" />
              <span
                class="text-xs text-gray-700 px-1 text-center truncate w-full block"
                style="
                  white-space: nowrap;
                  overflow: hidden;
                  text-overflow: ellipsis;
                "
                >{{ att.name }}</span
              >
            </button>
          </template>
        </div>
        <!-- File preview dialog for non-image files -->
        <v-dialog
          v-model="filePreviewOpen"
          fullscreen
          transition="dialog-bottom-transition"
          persistent
          @click:outside="closeFilePreview"
        >
          <template #default>
            <div v-if="filePreview" class="flex flex-col h-full bg-[#3c3c3c]">
              <div class="flex items-center justify-end p-2 shrink-0">
                <v-btn
                  icon="mdi-close"
                  variant="text"
                  color="white"
                  size="small"
                  @click="closeFilePreview"
                />
              </div>
              <div class="flex-1 overflow-auto">
                <template v-if="filePreview.mime === 'application/pdf'">
                  <iframe
                    :src="filePreview.url"
                    class="w-full h-full min-h-[60vh]"
                    frameborder="0"
                  ></iframe>
                </template>
                <template v-else>
                  <div
                    class="flex flex-col items-center justify-center h-60 text-gray-400"
                  >
                    <v-icon icon="mdi-file-alert" size="48" class="mb-3" />
                    <span class="mb-2">Preview not available</span>
                    <a
                      :href="filePreview.url"
                      :download="filePreview.name"
                      class="text-primary underline"
                      >Download</a
                    >
                  </div>
                </template>
              </div>
            </div>
          </template>
        </v-dialog>

        <!-- Message text -->
        <v-card
          v-if="message?.trim()"
          variant="flat"
          class="rounded-2xl! w-fit max-w-full overflow-wrap-anywhere"
          :class="
            role === 'user'
              ? 'bg-gray-300 text-gray-800 rounded-tr-sm!'
              : 'bg-grey-lighten-3 text-gray-800 rounded-tl-sm!'
          "
        >
          <div
            class="px-3 py-2 sm:px-4 sm:py-2.5 text-xs sm:text-sm whitespace-pre-wrap leading-relaxed"
          >
            {{ message }}
          </div>
        </v-card>
      </div>
    </div>

    <!-- Full-screen image viewer (ChatGPT-style) -->
    <v-dialog
      v-model="fullscreenOpen"
      fullscreen
      transition="dialog-bottom-transition"
      class="image-fullscreen-dialog"
      persistent
      @click:outside="closeFullscreen"
    >
      <div v-if="fullscreenImageUrl" class="flex flex-col h-full bg-black/70">
        <!-- Header: close -->
        <div class="flex items-center justify-end p-2 shrink-0">
          <v-btn
            icon="mdi-close"
            variant="text"
            color="white"
            size="small"
            @click="closeFullscreen"
          />
        </div>
        <!-- Image area -->
        <div
          class="flex-1 flex items-center justify-center min-h-0 p-4 overflow-auto"
        >
          <img
            :src="fullscreenImageUrl"
            alt="Full size attachment"
            class="max-w-full max-h-full object-contain"
          />
        </div>
      </div>
    </v-dialog>
  </div>
</template>
