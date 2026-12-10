// https://nuxt.com/docs/api/configuration/nuxt-config
const siteUrl = 'https://biancasineleck.vercel.app'

export default defineNuxtConfig({
  compatibilityDate: '2025-05-15',
  devtools: { enabled: true },
  experimental: {
    typedPages: true,
  },
  css: [
    '@/assets/style/main.css', // or .css
    '@/assets/style/theme.scss',
  ],
  modules: [
    '@vueuse/nuxt',
    '@nuxt/content',
    '@nuxtjs/i18n',
  ],

  runtimeConfig: {
    public: {
      siteUrl,
    },
  },

  i18n: {
    baseUrl: siteUrl,
    defaultLocale: 'pt',
    locales: [
      { code: 'pt', language: 'pt-BR', file: 'pt.json' },
      { code: 'en', language: 'en-US', file: 'en.json' }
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