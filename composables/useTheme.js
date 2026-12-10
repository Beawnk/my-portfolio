// Visitor's theme choice ('light' | 'dark'), or undefined while they haven't chosen
// (then the CSS follows the operating system, see assets/style/theme.scss).
// The choice lives in the "theme" cookie so the server can render <html data-theme>
// before anything is painted, and in shared state so every component sees changes.
// The decision itself is the pure nextTheme() from utils/theme.js.

const ONE_YEAR = 60 * 60 * 24 * 365
const TRANSITION_MS = 400

export default function useTheme() {
  const cookie = useCookie('theme', { maxAge: ONE_YEAR, sameSite: 'lax' })
  const preference = useState('theme-preference', () => cookie.value)

  function toggle() {
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches

    // Colors fade only during the switch, so the regular hover transitions of the site
    // are left alone. With "reduce motion" the same class turns every transition off
    // (see theme.scss), so the switch is instant.
    const root = document.documentElement
    root.classList.add('theme-transition')
    window.setTimeout(() => root.classList.remove('theme-transition'), TRANSITION_MS)

    preference.value = nextTheme(preference.value, systemPrefersDark)
    cookie.value = preference.value
  }

  return { preference, toggle }
}
