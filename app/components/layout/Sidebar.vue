<script setup lang="ts">
// Sidebar action buttons config
const sidebarActions = [
    {
        label: 'Search Chat',
        icon: 'mdi-magnify',
        aria: 'Search chats',
        onClick: openSearchDialog,
        class: '',
        bg: '',
    },
    {
        label: 'New chat',
        icon: 'mdi-square-edit-outline',
        aria: 'New chat',
        onClick: openNewChatDialog,
        class: 'bg-white',
        bg: 'bg-white',
    },
]
import { SidebarController } from '~/utils'

const logoImage = '/image/logo.png'

// SidebarHeader props (defaults)
const sidebarTitle = 'Chat Bot GDCE'

const router = useRouter()
const sessionStore = useChatSessionStore()
const dialogOpen = ref(false)
const dialogValue = ref('')
const dialogMode = ref<'new' | 'rename' | null>(null)
const searchDialogOpen = ref(false)
const searchQuery = ref('')
const openMenuId = ref<string | null>(null)
const renameSessionId = ref<string | null>(null)
const sessionToDelete = ref<{ id: string; title: string } | null>(null)

// ─── Search ──────────────────────────────────────────────────────────────────

const filteredSessionsByDate = computed(() =>
    SidebarController.filterSessionsByDate(sessionStore.sessionsByDate, searchQuery.value),
)


// ─── New chat/rename dialog ─────────────────────────────────────────
function openNewChatDialog() {
    dialogValue.value = ''
    dialogMode.value = 'new'
    dialogOpen.value = true
}

function openRename(s: { id: string; title: string }, e: Event) {
    e.stopPropagation()
    closeMenu()
    renameSessionId.value = s.id
    dialogValue.value = s.title
    dialogMode.value = 'rename'
    dialogOpen.value = true
}

function closeDialog() {
    dialogOpen.value = false
    dialogValue.value = ''
    dialogMode.value = null
    renameSessionId.value = null
}

function handleDialogAction() {
    if (dialogMode.value === 'new') {
        const session = sessionStore.createSession(dialogValue.value || 'New chat')
        closeDialog()
        router.push({ path: '/', query: { session: session.id } })
    } else if (dialogMode.value === 'rename' && renameSessionId.value) {
        sessionStore.renameSession(renameSessionId.value, dialogValue.value)
        closeDialog()
    }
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
            class="sidebar flex h-full min-h-full shrink-0 flex-col  border-r border-gray-200 bg-gray-50 transition-[transform] duration-200 ease-out md:transition-[width] md:min-h-0"
            :class="[
                'fixed inset-y-0 left-0 z-20 w-65 md:relative md:inset-auto md:z-10 md:translate-x-0',
                sessionStore.sidebarOpen ? 'translate-x-0' : '-translate-x-full',
                sessionStore.sidebarOpen
                    ? sessionStore.sidebarCollapsed
                        ? 'md:w-18'
                        : 'md:w-65'
                    : 'md:w-0 md:min-w-0 md:border-r-0',
            ]" role="navigation" aria-label="Chat sidebar">
            <div class="flex shrink-0 items-center gap-2 px-2 py-2.5" style="background-color: #164c67">
                <div class="flex min-w-0 flex-1 items-center gap-2 "
                    :class="!showNavLabels ? 'justify-center px-0' : 'justify-start pl-6 gap-2'">
                    <img :src="logoImage" alt="GDCE" class="h-8 w-8 shrink-0 object-contain" />
                    <span v-show="showNavLabels" class="truncate text-lg font-semibold text-[#fba11f]">
                        {{ sidebarTitle }}
                    </span>
                </div>
            </div>

            <div v-for="(action, i) in sidebarActions" :key="action.label" :class="i === 0 ? 'shrink-0 px-2 pt-3' : 'shrink-0 p-2'">
                <button
                    type="button"
                    class="relative z-0 flex w-full cursor-pointer items-center gap-3 rounded-md border border-gray-200 px-3 py-2.5 text-sm text-gray-900 transition-colors hover:border-gray-300 hover:bg-gray-50"
                    :class="[!showNavLabels && 'justify-center px-2', action.bg]"
                    :aria-label="action.aria" 
                    @click="action.onClick"
                > 
                    <v-icon :icon="action.icon" size="small" class="pointer-events-none shrink-0 text-inherit" />
                    <span v-show="showNavLabels" class="pointer-events-none truncate">{{ action.label }}</span>
                </button>
            </div>

            <LayoutSidebarSessionList :groups="sessionStore.sessionsByDate"
                :current-session-id="sessionStore.currentSessionId" :collapsed="!showNavLabels"
                :open-menu-id="openMenuId" @select="selectSession" @toggle-menu="toggleMenu" @share="onShare"
                @rename="openRename" @delete="onDelete">
                <template #empty>
                    <div v-if="sessionStore.sessions.length === 0"
                        class="flex flex-col items-center justify-center gap-2 px-3 py-4 text-center">
                        <v-icon icon="mdi-chat-outline" size="small" class="text-gray-300" />
                        <p v-show="showNavLabels" class="text-xs text-gray-400">No chats yet</p>
                    </div>
                </template>
            </LayoutSidebarSessionList>
        </aside>
        <LayoutSidebarChatDialog v-model="dialogValue" :open="dialogOpen" @cancel="closeDialog "
            @create="handleDialogAction" :placeholder="dialogMode === 'rename' ? 'Project name' : 'Enter chat name'"
            :title="dialogMode === 'rename' ? 'Rename project' : 'New chat'"
            :button-text="dialogMode === 'rename' ? 'Save' : 'Create'" />
        <LayoutSidebarSearchDialog v-model:open="searchDialogOpen" v-model:search-query="searchQuery"
            :groups="filteredSessionsByDate" :total-sessions="sessionStore.sessions.length" @close="closeSearchDialog"
            @new-chat="onSearchNewChat" @select-session="onSearchSelectSession" />
        <LayoutSidebarDeleteConfirmDialog :open="!!sessionToDelete" :session-title="sessionToDelete?.title"
            @confirm="confirmDelete" @cancel="cancelDelete" />
    </div>
</template>