import tailwindcss from "@tailwindcss/vite";
import vuetify, { transformAssetUrls } from "vite-plugin-vuetify";

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  ssr: false,
  devtools: { enabled: true },
  app: {
    head: {
      title: 'អគ្គនាយកដ្ឋានគយនិងរដ្ឋាករកម្ពុជា',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
      ],
      link: [
        { rel: 'icon', type: 'image/png', href: '/logo.png' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Moul&display=swap',
        },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Siemreap&display=swap',
        },
      ],
    },
  },
  modules: ["@pinia/nuxt", "@nuxtjs/i18n"],
  i18n: {
    defaultLocale: "en",
    locales: [
      { code: "en", name: "English", file: "en.json" },
      { code: "km", name: "ភាសាខ្មែរ", file: "km.json" },
    ],
    restructureDir: "app/i18n",
    langDir: "locales",
    strategy: "no_prefix",
  },
  components: [
    {
      path: "~/components/auto",
    },
  ],
  // Order: Tailwind first (utilities + base), then Vuetify (components), then global. Use both in any page/component.
  css: [
    "./app/assets/styles/tailwind.css",
    "./app/assets/styles/vuetify.scss",
    "./app/assets/styles/index.scss",
  ],
  build: {
    transpile: ["vuetify"],
  },
  vite: {
    // Plugin types from tailwind/vuetify can conflict with Nuxt's bundled Vite types
    plugins: [
      tailwindcss(),
      vuetify({
        autoImport: true,
      }),
    ] as any,
    vue: {
      template: {
        transformAssetUrls,
      },
    },
  },
});
