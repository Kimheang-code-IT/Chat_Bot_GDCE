<template>
  <div
    class="chat-layout flex h-dvh max-h-screen min-h-0 bg-white pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)]"
  >
    <LayoutSidebar />
    <div class="flex min-h-0 min-w-0 flex-1 flex-col">
      <LayoutNavbar />
      <main class="relative z-0 min-h-0 flex-1 overflow-auto overflow-x-hidden p-0">
        <NuxtPage />
      </main>
    </div>
  </div>
</template>
