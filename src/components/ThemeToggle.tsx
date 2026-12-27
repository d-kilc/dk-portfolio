import { useState } from 'preact/hooks'

const isDark = () => document.documentElement.dataset.theme === 'dark'

/** The first theme is set by the inline script in index.html. */
const ThemeToggle = () => {
  const [dark, setDark] = useState(isDark)

  const toggle = () => {
    const next = !isDark()
    document.documentElement.dataset.theme = next ? 'dark' : 'light'
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next ? '#0b0e2a' : '#ffffff')
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light')
    } catch {
      // Storage can be blocked; the choice still applies to this visit.
    }
    setDark(next)
  }

  return (
    <button type="button" class="theme-toggle" onClick={toggle} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}>
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        {dark
          ? <><circle cx="12" cy="12" r="4" /><path d="M12 3v1.5M12 19.5V21M3 12h1.5M19.5 12H21M5.6 5.6l1.1 1.1M17.3 17.3l1.1 1.1M5.6 18.4l1.1-1.1M17.3 6.7l1.1-1.1" /></>
          : <path d="M20.3 14.6A8.5 8.5 0 0 1 9.4 3.7a8.5 8.5 0 1 0 10.9 10.9Z" />}
      </svg>
    </button>
  )
}

export default ThemeToggle
