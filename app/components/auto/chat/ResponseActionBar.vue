<script setup lang="ts">
import BaseIconButton from "~/components/auto/App/BaseIconButton.vue";
import { computed, ref } from "vue";

const liked = ref(false);
const disliked = ref(false);
const copied = ref(false);

const props = withDefaults(
  defineProps<{
    copyText?: string;
    disabled?: boolean;
  }>(),
  {
    copyText: "",
    disabled: false,
  }
);

function getActionButtonClass(action: any) {
  return action.active ? ["text-primary", "bg-primary/10"] : undefined;
}

function getActionIcon(action: any) {
  // If icon is a computed ref, return its value, else return as is
  return typeof action.icon === 'object' && 'value' in action.icon ? action.icon.value : action.icon;
}

async function handleCopy() {
  if (!props.copyText) return;

  try {
    await navigator.clipboard.writeText(props.copyText);
    copied.value = true;
    setTimeout(() => {
      copied.value = false;
    }, 1500);
  } catch (error) {
    console.error("Copy failed:", error);
  }
}

function handleLike() {
  liked.value = !liked.value;
  if (liked.value) disliked.value = false;
}

function handleDislike() {
  disliked.value = !disliked.value;
  if (disliked.value) liked.value = false;
}

function handleRegenerate() {
  liked.value = false;
  disliked.value = false;
}

function openMenu() {
  console.log("Open more options menu");
}

const actions = computed(() => [
  {
    key: "copy",
    icon: computed(() => copied.value ? "mdi-check" : "mdi-content-copy"),
    ariaLabel: "Copy response",
    handler: handleCopy,
    disabled: props.disabled,
    active: false,
    color: "",
  },
  {
    key: "like",
    icon: liked.value ? "mdi-thumb-up" : "mdi-thumb-up-outline",
    ariaLabel: "Like",
    handler: handleLike,
    disabled: props.disabled,
    active: liked.value,
    color: liked.value ? "primary" : "",
  },
  {
    key: "dislike",
    icon: disliked.value ? "mdi-thumb-down" : "mdi-thumb-down-outline",
    ariaLabel: "Dislike",
    handler: handleDislike,
    disabled: props.disabled,
    active: disliked.value,
    color: disliked.value ? "error" : "",
  },
  {
    key: "regenerate",
    icon: "mdi-refresh",
    ariaLabel: "Regenerate",
    handler: handleRegenerate,
    disabled: props.disabled,
    active: false,
    color: "",
  },
  {
    key: "more",
    icon: "mdi-dots-horizontal",
    ariaLabel: "More options",
    handler: openMenu,
    disabled: false,
    active: false,
    color: "",
  },
]);
</script>

<template>
  <div class="flex items-center gap-0.5 sm:gap-0.5 text-slate-400 touch-manipulation">
    <BaseIconButton
      v-for="action in actions"
      :key="action.key"
      :icon="getActionIcon(action)"
      :ariaLabel="action.ariaLabel"
      :disabled="action.disabled"
      :class="getActionButtonClass(action)"
      :color="action.color"
      @click="action.handler"
    />
  </div>
</template>