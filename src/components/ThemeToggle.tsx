import { useState } from 'preact/hooks'

const root = document.documentElement
const isDark = () => root.dataset.theme === 'dark'

/** The first theme is set by the inline script in index.html. */
const ThemeToggle = () => {
  const [dark, setDark] = useState(isDark)

  const toggle = () => {
    const next = !isDark()
    const apply = () => {
      root.dataset.theme = next ? 'dark' : 'light'
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next ? '#141416' : '#ffffff')
    }
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (still || !('startViewTransition' in document)) apply()
    else document.startViewTransition(apply)
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light')
    } catch {
      // Storage can be blocked; the choice still applies to this visit.
    }
    setDark(next)
  }

  return (
    <button type="button" class="theme-toggle on-field" onClick={toggle} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}>
      <svg viewBox="0 0 26 26" width="26" height="26" aria-hidden="true">
        <circle cx="13" cy="13" r="11" fill="none" stroke="currentColor" stroke-width="2" />
        <path d="M13 2a11 11 0 0 1 0 22Z" fill="currentColor" />
      </svg>
    </button>
  )
}

export default ThemeToggle
