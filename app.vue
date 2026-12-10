<template>
  <div id="app" class="">
    <Header />
    <TranslateButton />
    <main>
      <NuxtPage />
    </main>
  </div>
</template>

<script setup>
const { public: { siteUrl } } = useRuntimeConfig()

// lang="pt-BR"/"en-US", canonical and hreflang links, og:locale
const i18nHead = useLocaleHead()

useHead(() => ({
  htmlAttrs: { lang: i18nHead.value.htmlAttrs?.lang },
  link: [...(i18nHead.value.link || [])],
  meta: [...(i18nHead.value.meta || [])],
}))

useSeoMeta({
  titleTemplate: (title) => (title ? `${title} | Bianca Sineleck` : 'Bianca Sineleck'),
  ogSiteName: 'Bianca Sineleck',
  ogType: 'website',
  ogImage: `${siteUrl}/images/perfil2.jpg`,
  twitterCard: 'summary',
})
</script>

<style lang="scss">
.fade-in-on-scroll {
  opacity: 0;
  transform: translateX(20px);
  transition: opacity 0.6s ease-out, 
              transform 0.6s ease-out, 
              background-color 0.3s ease;
              
  transition-delay: var(--animation-delay, 0s);
}

.fade-in-on-scroll.is-visible {
  opacity: 1;
  transform: translateX(0);
}

.fade-in-on-scroll.has-animated {
  transition-delay: 0s !important;
}

// Content shows up at once, without sliding, for people who turned on "reduce motion"
@media (prefers-reduced-motion: reduce) {
  .fade-in-on-scroll {
    opacity: 1;
    transform: none;
    transition: none;
  }
}
.btn {
  padding: 20px;
  border-radius: var(--border-radius);
  background-color: var(--highlight-color);
  color: var(--background-color);
  font-size: var(--text-small);
  font-family: var(--font-family-semi-bold);
  border: none;
  cursor: pointer;
  transition: var(--transition);
}
</style>
