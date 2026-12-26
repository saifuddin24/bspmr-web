import tailwindcss from '@tailwindcss/vite'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  ssr: true,

  modules: [
    ['@pinia/nuxt', { autoImports: ['defineStore', 'storeToRefs'] }],
  ],

  css: ['~/assets/css/main.css', '~/assets/css/fontAwesome5Pro.css'],

  vite: {
    plugins: [tailwindcss()],
    server: { allowedHosts: ['bspmr.org.test'] },
  },

  app: {
    head: {
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
    },
  },

  runtimeConfig: {
    public: {
      siteUrl: 'https://bspmr.org',
      apiBaseUrl: '',

      conferenceUrl: 'https://conference.bspmr.org',
      conferenceEventId: '32',
    },
  },
})
