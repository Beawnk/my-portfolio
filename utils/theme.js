// Theme rule, kept free of Vue/Nuxt so it can be tested on its own.
// preference: what the visitor chose ('light' | 'dark'), anything else means "no choice".
// systemPrefersDark: what the operating system asks for (prefers-color-scheme).

export const THEMES = ['light', 'dark']

export function resolveTheme(preference, systemPrefersDark) {
  if (THEMES.includes(preference)) return preference
  return systemPrefersDark ? 'dark' : 'light'
}

export function nextTheme(preference, systemPrefersDark) {
  return resolveTheme(preference, systemPrefersDark) === 'dark' ? 'light' : 'dark'
}
