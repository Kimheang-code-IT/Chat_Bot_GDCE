<script setup lang="ts">
import logoImage from '../../../assets/image/logo.png'

const router = useRouter()
const authStore = useAuthStore()
const sessionStore = useChatSessionStore()

function onLogout() {
  authStore.logout()
  router.push('/login')
}

function onUpgrade() {
  // TODO: navigate to upgrade
}

function onPersonalization() {
  // TODO: navigate to personalization
}

function onSettings() {
  // TODO: navigate to settings
}

function onHelp() {
  // TODO: navigate to help
}
</script>

<template>
  <header
    class="relative z-10 flex shrink-0 items-center gap-3 px-4 py-1 text-white"
    style="background-color: #164c67"
    role="banner"
  >
    <LayoutNavbarSidebarToggle
      :sidebar-open="sessionStore.sidebarOpen"
      :sidebar-collapsed="sessionStore.sidebarCollapsed"
      @click="sessionStore.toggleSidebarFromNavbar()"
    />
    <LayoutNavbarBrand :logo-src="logoImage" />
    <LayoutNavbarProfileMenu
      @logout="onLogout"
      @upgrade="onUpgrade"
      @personalization="onPersonalization"
      @settings="onSettings"
      @help="onHelp"
    />
  </header>
</template>
