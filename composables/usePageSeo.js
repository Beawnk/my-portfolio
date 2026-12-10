// Title and description of a page, read from the "seo.<key>" block of the locale files.
// Getters keep the tags in sync when the language changes.
export default function usePageSeo(key) {
  const { t } = useI18n()

  useSeoMeta({
    title: () => t(`seo.${key}.title`),
    description: () => t(`seo.${key}.description`),
    ogTitle: () => `${t(`seo.${key}.title`)} | Bianca Sineleck`,
    ogDescription: () => t(`seo.${key}.description`),
  })
}
