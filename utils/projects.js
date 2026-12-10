// Projects = shared data (data/projects.json: link, image, tech, layout) + the texts of the
// current language (content/<locale>/projects.md: title, description), joined by id.
// Kept free of Vue/Nuxt so it can be tested on its own.

export function mergeProjects(projectsData, texts) {
  if (!texts) return []

  return projectsData
    .map(project => ({ ...project, ...texts.find(text => text.id === project.id) }))
    .filter(project => project.title)
}
