<script setup lang="ts">
import { useDisplay } from "vuetify";
import {
  ChatInputController,
  CHAT_MODULES,
  ATTACH_MENU_ITEMS,
  DEFAULT_MODULE,
} from "~/utils";
import type { ChatModule, AttachMenuItem } from "~/utils";

const { t } = useI18n();
const model = defineModel<string>({ default: "" });

const emit = defineEmits<{
  send: [payload: { text: string; images?: File[]; moduleId?: string }];
}>();

const { mobile: isMobile } = useDisplay();
const fileInputRef = ref<HTMLInputElement | null>(null);
const attachedFiles = ref<File[]>([]);

// Remove imagePreviews, handled by FilePreviewChips
import FilePreviewChips from "../App/FilePreviewChips.vue";
const selectedModule = ref<ChatModule>({ ...DEFAULT_MODULE });
// Remove file handler for FilePreviewChips
function removeFile(index: number) {
  attachedFiles.value = ChatInputController.removeFile(
    attachedFiles.value,
    index,
  );
}

// ─── Derived ─────────────────────────────────────────────────────────────────

const canSend = computed(() =>
  ChatInputController.canSend(model.value ?? "", attachedFiles.value),
);

// ─── Actions ─────────────────────────────────────────────────────────────────

function submit() {
  if (!ChatInputController.canSend(model.value ?? "", attachedFiles.value))
    return;
  emit(
    "send",
    ChatInputController.buildPayload(
      model.value ?? "",
      attachedFiles.value,
      selectedModule.value.id,
    ),
  );
  model.value = "";
  attachedFiles.value = [];
}

function onMicClick() {
  console.info("Voice input coming soon");
}

function onKeydown(e: KeyboardEvent) {
  if (ChatInputController.isSubmitKey(e)) {
    e.preventDefault();
    submit();
  }
}

// ─── File picker ─────────────────────────────────────────────────────────────

function openFilePicker() {
  fileInputRef.value?.click();
}

function onFileChange(e: Event) {
  const input = e.target as HTMLInputElement;
  if (!input.files?.length) return;
  attachedFiles.value = ChatInputController.addFiles(
    attachedFiles.value,
    input.files,
  );
  input.value = "";
}

function onAttachAction(action: AttachMenuItem["action"]) {
  ChatInputController.handleAttachAction(action, openFilePicker);
}

// ─── Module selector ─────────────────────────────────────────────────────────

function selectModule(m: ChatModule) {
  selectedModule.value = m;
}
</script>

<template>
  <div
    class="relative rounded-xl border border-gray-200 bg-white shadow-sm transition-shadow focus-within:shadow-md sm:bg-gray-50 focus-within:sm:bg-white overflow-hidden"
  >
    <input
      ref="fileInputRef"
      type="file"
      accept="image/*,.pdf"
      multiple
      class="hidden"
      aria-hidden
      @change="onFileChange"
    />

    <!-- Attachment Thumbnails (Top) -->
    <FilePreviewChips :files="attachedFiles" @remove="removeFile" />

    <!-- Main Input Row -->
    <div class="flex items-end px-2 py-2 gap-1 sm:gap-2">
      <!-- Center: Auto-growing Textarea & Inner Toolbar -->
      <div class="flex flex-col w-full min-w-0">
        <v-textarea
          v-model="model"
          :placeholder="t('chat.placeholderMobile') || 'Ask anything'"
          variant="plain"
          auto-grow
          rows="1"
          max-rows="6"
          hide-details
          class="flex-1 mt-0 pt-0 pl-3 pb-1 text-sm sm:pt-1 sm:pb-2 text-left"
          density="compact"
          @keydown="onKeydown"
        />

        <!-- Inner Bottom Toolbar: Module Selector & Actions -->
        <div class="flex items-center justify-between pb-1">
          <!-- Module Selector -->
          <div>
            <!-- Left: Attach Menu -->
            <v-menu location="top start" :close-on-content-click="true">
              <template #activator="{ props: menuProps }">
                <v-btn
                  v-bind="menuProps"
                  :icon="isMobile ? 'mdi-plus' : 'mdi-paperclip'"
                  variant="text"
                  color="grey-darken-2"
                  class="mb-1"
                  size="small"
                />
              </template>
              <v-list density="compact" class="min-w-40 bg-[#f9fafb]!">
                <v-list-item
                  v-for="item in ATTACH_MENU_ITEMS"
                  :key="item.id"
                  :prepend-icon="item.icon"
                  :title="item.label"
                  @click="onAttachAction(item.action)"
                />
                <v-divider class="my-1" />
                <v-list-item
                  prepend-icon="mdi-dots-horizontal"
                  title="More"
                  append-icon="mdi-chevron-right"
                />
              </v-list>
            </v-menu>
            <v-menu location="top start" :close-on-content-click="true">
              <template #activator="{ props: menuProps }">
                <v-btn
                  v-bind="menuProps"
                  variant="flat"
                  color="primary"
                  size="small"
                  class="bg-white! text-primary! text-none tracking-normal px-2 ml-1 rounded-full! border border-gray-200 shadow-sm"
                  :prepend-icon="selectedModule.icon"
                  append-icon="mdi-chevron-down"
                >
                  {{ selectedModule.label }}
                </v-btn>
              </template>
              <v-list density="compact" class="min-w-40 bg-[#f9fafb]!">
                <v-list-item
                  v-for="m in CHAT_MODULES"
                  :key="m.id"
                  :prepend-icon="m.icon"
                  :title="m.label"
                  :active="selectedModule.id === m.id"
                  color="primary"
                  @click="selectModule(m)"
                />
              </v-list>
            </v-menu>
          </div>
          <!-- Right Toolbar: Mic & Send -->
          <div class="flex items-center gap-1">
            <v-btn
              icon="mdi-microphone"
              variant="text"
              color="grey-darken-2"
              size="small"
              @click.prevent="onMicClick"
            />
            <v-btn
              icon="mdi-arrow-up"
              variant="text"
              :color="canSend ? 'grey-lighten-3' : 'grey-lighten-2'"
              size="small"
              :disabled="!canSend"
              @click.prevent="submit"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Remove default padding from plain variant textarea to align perfectly */
:deep(.v-field__input) {
  padding-top: 8px !important;
  padding-bottom: 8px !important;
}
</style>
