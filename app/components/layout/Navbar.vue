<script setup lang="ts">
import logoImage from '../../assets/image/logo.png'

const router = useRouter()
const authStore = useAuthStore()
const sessionStore = useChatSessionStore()

// NavbarBrand props (defaults)
const brandTitle = 'General Department of Customs and Excise of Cambodia'
const brandShortTitle = 'GDCE'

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
    class="relative z-10 flex shrink-0 items-center gap-3 px-4 text-white"
    style="background-color: #164c67"
    role="banner"
  >
    <v-icon
      icon="mdi-menu"
      size="default"
      class="mr-2 cursor-pointer"
      :aria-label="sessionStore.sidebarOpen ? (sessionStore.sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar') : 'Open sidebar'"
      tabindex="0"
      @click="sessionStore.toggleSidebarFromNavbar()"
      @keydown.enter.space="sessionStore.toggleSidebarFromNavbar()"
      role="button"
    />
    <v-avatar size="30" class="mr-2">
      <img :src="logoImage" alt="GDCE" />
    </v-avatar>
    <v-responsive class="flex-1 min-w-0">
      <v-row no-gutters align="center">
        <v-col class="flex align-center">
          <v-toolbar-title class="text-[#fba11f]  text-truncate text-sm sm:text-base" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
            <span v-show="$vuetify.display.xs || $vuetify.display.xs" class="text-lg font-semibold text-[#fba11f] sm:text-sm">{{ brandShortTitle }}</span>
            <span v-show="$vuetify.display.xlAndDown" class="text-lg font-semibold text-[#fba11f]sm:text-base">{{ brandTitle }}</span>
          </v-toolbar-title>
        </v-col>
      </v-row>
    </v-responsive>
    <LayoutNavbarProfileMenu
      @logout="onLogout"
      @upgrade="onUpgrade"
      @personalization="onPersonalization"
      @settings="onSettings"
      @help="onHelp"
    />
  </header>
</template>