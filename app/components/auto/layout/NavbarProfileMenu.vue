<script setup lang="ts">
import { UserProfileHelper } from '~/utils'

const authStore = useAuthStore()
const profileOpen = ref(false)

function toggleProfile(e: Event) {
  e.stopPropagation()
  profileOpen.value = !profileOpen.value
}

const userInitials = computed(() => UserProfileHelper.getInitials(authStore.user))
const userDisplayName = computed(() => UserProfileHelper.getDisplayName(authStore.user))
const userHandle = computed(() => UserProfileHelper.getHandle(authStore.user))

function closeProfile() {
  profileOpen.value = false
}

const emit = defineEmits<{
  logout: []
  upgrade: []
  personalization: []
  settings: []
  help: []
}>()

function onLogout() { closeProfile(); emit('logout') }
function onPersonalization() { closeProfile(); emit('personalization') }
function onSettings() { closeProfile(); emit('settings') }
function onHelp() { closeProfile(); emit('help') }

useClickOutside(profileOpen, closeProfile)
</script>

<template>
  <div class="relative shrink-0">
    <NuxtLink v-if="!authStore.user" to="/login"
      class="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-white/90 hover:bg-white/10">
      <v-icon icon="mdi-login" size="small" />
      Sign in
    </NuxtLink>
    <template v-else>
      <button type="button"
        class="relative z-0 flex cursor-pointer items-center gap-2 rounded-full p-2 text-white/90 transition-colors hover:bg-white/10"
        aria-label="User menu" @click="toggleProfile">
        <div class="pointer-events-none flex h-9 w-9 items-center justify-center rounded-full bg-white/20">
          <v-icon icon="mdi-account" size="default" class="pointer-events-none" />
        </div>
      </button>
      <div v-if="profileOpen"
        class="absolute right-0 top-full z-20 mt-1.5  rounded-lg border border-gray-200 bg-white py-2 shadow-lg"
        @click.stop>
        <!-- User block: avatar, name, handle -->
        <div class="flex items-center gap-3 px-4 py-3">
          <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-medium text-white"
            style="background-color: #164c67">
            {{ userInitials }}
          </div>
          <div class="min-w-0 flex-1">
            <p class="truncate text-sm font-semibold text-gray-800">
              {{ userDisplayName }}
            </p>
            <p class="truncate text-xs text-gray-500">
              {{ userHandle }}
            </p>
          </div>
        </div>
        <div class="border-t border-gray-100" />
        <!-- Menu items -->
        <div class="py-1">

          <button type="button"
            class="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-gray-800 transition-colors hover:bg-gray-100"
            @click="onPersonalization">
            <v-icon icon="mdi-palette-outline" size="small" class="shrink-0 text-gray-600" />
            <span>Personalization</span>
          </button>
          <button type="button"
            class="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-gray-800 transition-colors hover:bg-gray-100"
            @click="onSettings">
            <v-icon icon="mdi-cog-outline" size="small" class="shrink-0 text-gray-600" />
            <span>Settings</span>
          </button>
          <button type="button"
            class="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-gray-800 transition-colors hover:bg-gray-100"
            @click="onHelp">
            <v-icon icon="mdi-help-circle-outline" size="small" class="shrink-0 text-gray-600" />
            <span>Help</span>
            <v-icon icon="mdi-chevron-right" size="x-small" class="ml-auto text-gray-400" />
          </button>
          <div class="my-1 border-t border-gray-100" />
          <button type="button"
            class="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-gray-800 transition-colors hover:bg-gray-100"
            @click="onLogout">
            <v-icon icon="mdi-logout" size="small" class="shrink-0 text-gray-600" />
            <span>Log out</span>
          </button>
        </div>
      </div>
    </template>
  </div>
</template>
