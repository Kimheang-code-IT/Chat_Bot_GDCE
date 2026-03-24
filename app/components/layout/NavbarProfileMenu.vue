<script setup lang="ts">
import { UserProfileHelper } from "~/utils";

const authStore = useAuthStore();
const profileOpen = ref(false);

const menuItems = [
  {
    label: "Personalization",
    icon: "mdi-palette-outline",
    onClick: () => onPersonalization(),
  },
  {
    label: "Settings",
    icon: "mdi-cog-outline",
    onClick: () => onSettings(),
  },
  {
    label: "Help",
    icon: "mdi-help-circle-outline",
    onClick: () => onHelp(),
    trailingIcon: "mdi-chevron-right",
  },
];
function toggleProfile(e: Event) {
  e.stopPropagation();
  profileOpen.value = !profileOpen.value;
}

const userInitials = computed(() =>
  UserProfileHelper.getInitials(authStore.user),
);
const userDisplayName = computed(() =>
  UserProfileHelper.getDisplayName(authStore.user),
);
const userHandle = computed(() => UserProfileHelper.getHandle(authStore.user));

function closeProfile() {
  profileOpen.value = false;
}

const emit = defineEmits<{
  logout: [];
  upgrade: [];
  personalization: [];
  settings: [];
  help: [];
}>();

function onLogout() {
  closeProfile();
  emit("logout");
}
function onPersonalization() {
  closeProfile();
  emit("personalization");
}
function onSettings() {
  closeProfile();
  emit("settings");
}
function onHelp() {
  closeProfile();
  emit("help");
}

useClickOutside(profileOpen, closeProfile);
</script>

<template>
  <div class="relative shrink-0">
    <NuxtLink
      v-if="!authStore.user"
      to="/login"
      class="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-white/90 hover:bg-white/10"
    >
      <v-icon icon="mdi-login" size="small" />
      Sign in
    </NuxtLink>
    <template v-else>
      <button
        type="button"
        class="relative z-0 flex cursor-pointer items-center gap-2 rounded-full p-2 text-white/90 transition-colors hover:bg-white/10"
        aria-label="User menu"
        @click="toggleProfile"
      >
        <div
          class="pointer-events-none flex h-9 w-9 items-center justify-center rounded-full bg-white/20"
        >
          <v-icon
            icon="mdi-account"
            size="default"
            class="pointer-events-none"
          />
        </div>
      </button>
      <div
        v-if="profileOpen"
        class="absolute right-0 top-full z-20 mt-1.5 rounded-lg border border-gray-200 bg-white py-2 shadow-lg w-48"
        @click.stop
      >
        <!-- User block: avatar, name, handle -->
        <v-row no-gutters align="center" class="px-4 py-3" style="gap: 12px">
          <v-col cols="auto">
            <v-avatar
              size="40"
              color="#164c67"
              class="text-white text-sm font-medium"
            >
              {{ userInitials }}
            </v-avatar>
          </v-col>
          <v-col class="min-w-0 flex-1">
            <div class="truncate text-sm font-semibold text-gray-800">
              {{ userDisplayName }}
            </div>
            <div class="truncate text-xs text-gray-500">
              {{ userHandle }}
            </div>
          </v-col>
        </v-row>
        <div class="border-t border-gray-100" />
        <!-- Menu items -->
        <div class="py-1">
          <template v-for="(item, i) in menuItems" :key="item.label">
            <v-btn
              block
              variant="text"
              class="px-4 py-2.5 text-sm text-gray-800"
              style="gap: 12px; min-height: unset"
              @click="item.onClick"
            >
              <div class="flex items-center w-full">
                <v-icon :icon="item.icon" size="small" class="shrink-0 text-gray-600 mr-2" />
                <span>{{ item.label }}</span>
                <v-spacer />
                <v-icon v-if="item.trailingIcon" :icon="item.trailingIcon" size="x-small" class="text-gray-400" />
              </div>
            </v-btn>
            <div v-if="i === menuItems.length - 1" class="my-1 border-t border-gray-100" />
          </template>
          <v-btn
            block
            variant="text"
            color="error"
            class="px-4 py-2.5 text-sm text-gray-800"
            style="gap: 12px; min-height: unset"
            @click="onLogout"
          >
            <div class="flex items-center w-full">
              <v-icon icon="mdi-logout" size="small" color="error" class="shrink-0 text-gray-600 mr-2" />
              <span>Log out</span>
            </div>
          </v-btn>
        </div>
      </div>
    </template>
  </div>
</template>
