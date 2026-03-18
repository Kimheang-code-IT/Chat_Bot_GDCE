<!--
  Vuetify + Tailwind: use both in any page/component.
  See app/STYLES.md for guidelines.
-->
<script setup lang="ts">
// Favicon from public folder (add public/image/logo.png if needed)
const SITE_TITLE = 'អគ្គនាយកដ្ឋានគយនិងរដ្ឋាករកម្ពុជា'

useHead({
  title: SITE_TITLE,
  link: [{ rel: 'icon', type: 'image/png', href: '/image/logo.png' }],
})
</script>

<template>
  <v-app class="min-h-screen bg-slate-50">
    <NuxtRouteAnnouncer />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </v-app>
</template>
