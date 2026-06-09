import { useCallback, useEffect, useState } from 'react'

const THEME_KEY = 'rapidaide_citizen_theme'

export type CitizenTheme = 'light' | 'dark'

export function useCitizenTheme() {
  const [theme, setThemeState] = useState<CitizenTheme>(() => {
    const stored = localStorage.getItem(THEME_KEY) as CitizenTheme | null
    if (stored === 'light' || stored === 'dark') return stored
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-citizen-theme', theme)
    localStorage.setItem(THEME_KEY, theme)
  }, [theme])

  const toggleTheme = useCallback(() => {
    setThemeState((t) => (t === 'dark' ? 'light' : 'dark'))
  }, [])

  const setTheme = useCallback((t: CitizenTheme) => {
    setThemeState(t)
  }, [])

  return { theme, toggleTheme, setTheme, isDark: theme === 'dark' }
}
