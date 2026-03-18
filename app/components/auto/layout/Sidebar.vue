<script setup lang="ts">
import { SidebarController } from '~/utils'

const logoImage = '/image/logo.png'

const router = useRouter()
const sessionStore = useChatSessionStore()
const dialogOpen = ref(false)
const newChatName = ref('')
const searchDialogOpen = ref(false)
const searchQuery = ref('')
const openMenuId = ref<string | null>(null)
const renameSessionId = ref<string | null>(null)
const renameTitle = ref('')
const sessionToDelete = ref<{ id: string; title: string } | null>(null)

// ─── Search ──────────────────────────────────────────────────────────────────

const filteredSessionsByDate = computed(() =>
  SidebarController.filterSessionsByDate(sessionStore.sessionsByDate, searchQuery.value),
)

// ─── New chat dialog ─────────────────────────────────────────────────────────

watch(
  () => sessionStore.newChatDialogOpen,
  (open) => {
    if (open) {
      newChatName.value = ''
      dialogOpen.value = true
      sessionStore.setNewChatDialogOpen(false)
    }
  },
)

function openNewChatDialog() {
  newChatName.value = ''
  dialogOpen.value = true
}

function closeDialog() {
  dialogOpen.value = false
  newChatName.value = ''
}

function createSession() {
  const session = sessionStore.createSession(newChatName.value || 'New chat')
  closeDialog()
  router.push({ path: '/', query: { session: session.id } })
}

// ─── Search dialog ────────────────────────────────────────────────────────────

function openSearchDialog() {
  searchQuery.value = ''
  searchDialogOpen.value = true
}

function closeSearchDialog() {
  searchDialogOpen.value = false
  searchQuery.value = ''
}

function onSearchNewChat() {
  closeSearchDialog()
  openNewChatDialog()
}

function onSearchSelectSession(id: string) {
  selectSession(id)
  closeSearchDialog()
}

// ─── Session actions ──────────────────────────────────────────────────────────

function selectSession(id: string) {
  sessionStore.setCurrentSession(id)
  router.push({ path: '/', query: { session: id } })
}

function toggleMenu(sessionId: string, e: Event) {
  e.stopPropagation()
  openMenuId.value = openMenuId.value === sessionId ? null : sessionId
}

function closeMenu() {
  openMenuId.value = null
}

async function onShare(s: { id: string }, e: Event) {
  e.stopPropagation()
  closeMenu()
  await SidebarController.shareSession(s.id)
}

function openRename(s: { id: string; title: string }, e: Event) {
  e.stopPropagation()
  closeMenu()
  renameSessionId.value = s.id
  renameTitle.value = s.title
}

function submitRename() {
  if (renameSessionId.value) {
    sessionStore.renameSession(renameSessionId.value, renameTitle.value)
    renameSessionId.value = null
    renameTitle.value = ''
  }
}

function cancelRename() {
  renameSessionId.value = null
  renameTitle.value = ''
}

function onDelete(s: { id: string; title: string }, e: Event) {
  e.stopPropagation()
  closeMenu()
  sessionToDelete.value = { id: s.id, title: s.title }
}

function confirmDelete() {
  if (!sessionToDelete.value) return
  const id = sessionToDelete.value.id
  sessionToDelete.value = null
  sessionStore.deleteSession(id)
  if (sessionStore.currentSessionId === id) {
    const first = sessionStore.sessions[0]
    router.push({ path: '/', query: first ? { session: first.id } : {} })
  }
}

function cancelDelete() {
  sessionToDelete.value = null
}

const menuOpenRef = computed(() => openMenuId.value != null)
useClickOutside(menuOpenRef, closeMenu)

// ─── Mobile breakpoint ────────────────────────────────────────────────────────

const isMobileViewport = shallowRef(false)

onMounted(() => {
  const mq = window.matchMedia('(max-width: 767px)')
  isMobileViewport.value = mq.matches
  const handler = (e: MediaQueryListEvent) => { isMobileViewport.value = e.matches }
  mq.addEventListener('change', handler)
  onUnmounted(() => mq.removeEventListener('change', handler))
})

const showNavLabels = computed(() => !sessionStore.sidebarCollapsed || isMobileViewport.value)
</script>

<template>
  <div class="shrink-0 h-full min-h-0">
    <!-- Mobile backdrop: visible only when sidebar open, below md -->
    <div v-if="sessionStore.sidebarOpen" class="fixed inset-0 z-11 bg-black/40 md:hidden" aria-hidden
      @click="sessionStore.setSidebarOpen(false)" />

    <aside
      class="sidebar flex h-full min-h-full shrink-0 flex-col overflow-hidden border-r border-gray-200 bg-gray-50 transition-[transform] duration-200 ease-out md:transition-[width] md:min-h-0"
      :class="[
        'fixed inset-y-0 left-0 z-20 w-65 md:relative md:inset-auto md:z-10 md:translate-x-0',
        sessionStore.sidebarOpen ? 'translate-x-0' : '-translate-x-full',
        sessionStore.sidebarOpen
          ? sessionStore.sidebarCollapsed
            ? 'md:w-18'
            : 'md:w-65'
          : 'md:w-0 md:min-w-0 md:border-r-0',
      ]" role="navigation" aria-label="Chat sidebar">
      <LayoutSidebarHeader :logo-src="logoImage" :collapsed="!showNavLabels" />

      <div class="shrink-0 px-2 pt-3">
        <LayoutSidebarNavButton icon="mdi-magnify" label="Search Chat" :collapsed="!showNavLabels"
          aria-label="Search chats" @click="openSearchDialog" />
      </div>

      <div class="shrink-0 p-2">
        <LayoutSidebarNavButton icon="mdi-square-edit-outline" label="New chat" :collapsed="!showNavLabels" primary
          aria-label="New chat" @click="openNewChatDialog" />
      </div>

      <LayoutSidebarSessionList :groups="sessionStore.sessionsByDate"
        :current-session-id="sessionStore.currentSessionId" :collapsed="!showNavLabels" :open-menu-id="openMenuId"
        @select="selectSession" @toggle-menu="toggleMenu" @share="onShare" @rename="openRename" @delete="onDelete">
        <template #empty>
          <div v-if="sessionStore.sessions.length === 0"
            class="flex flex-col items-center justify-center gap-2 px-3 py-4 text-center">
            <v-icon icon="mdi-chat-outline" size="small" class="text-gray-300" />
            <p v-show="showNavLabels" class="text-xs text-gray-400">No chats yet</p>
          </div>
        </template>
      </LayoutSidebarSessionList>
    </aside>

    <LayoutSidebarRenameDialog v-model="renameTitle" :open="!!renameSessionId" @save="submitRename"
      @cancel="cancelRename" />

    <LayoutSidebarSearchDialog v-model:open="searchDialogOpen" v-model:search-query="searchQuery"
      :groups="filteredSessionsByDate" :total-sessions="sessionStore.sessions.length" @close="closeSearchDialog"
      @new-chat="onSearchNewChat" @select-session="onSearchSelectSession" />

    <LayoutSidebarNewChatDialog v-model="newChatName" v-model:open="dialogOpen" @create="createSession"
      @cancel="closeDialog" />

    <LayoutSidebarDeleteConfirmDialog :open="!!sessionToDelete" :session-title="sessionToDelete?.title"
      @confirm="confirmDelete" @cancel="cancelDelete" />
  </div>
</template>
