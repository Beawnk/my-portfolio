// Projects of the current language, used by the Projects page and the home preview.
// The join itself is the pure mergeProjects() from utils/projects.js.
import projectsData from '@/data/projects.json'

export default async function useProjects() {
  const { locale } = useI18n()

  const { data: content } = await useAsyncData(
    () => `projects-${locale.value}`,
    () => queryCollection('content').path(`/${locale.value}/projects`).first(),
    { watch: [locale] }
  )

  const projects = computed(() => mergeProjects(projectsData, content.value?.meta.projectsData))

  return { projects }
}
