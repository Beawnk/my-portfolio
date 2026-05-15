// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-05-15',
  devtools: { enabled: true },
  experimental: {
    typedPages: true,
  },
  css: [
    '@/assets/style/main.css', // or .css
  ],
  modules: [
    '@vueuse/nuxt',
    '@nuxt/content',
    '@nuxtjs/i18n',
  ],

  i18n: {
    defaultLocale: 'pt',
    locales: [
      { code: 'pt', iso: 'pt-BR', file: 'pt.json' },
      { code: 'en', iso: 'en-US', file: 'en.json' }
    ],
    experimental: {
      preload: true
    },
    langDir: 'locales/',
    strategy: 'prefix_except_default',
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_redirected',
      fallbackLocale: 'pt',
      redirectOn: 'root',    
      alwaysRedirect: false 
    },
  }
})