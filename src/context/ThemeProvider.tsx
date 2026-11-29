import { useCallback, useEffect, useLayoutEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { ThemeContext } from './themeContext'
import type { Theme } from './themeContext'

const STORAGE_KEY = 'portfolio-theme'

// Storage can be unavailable (private mode, embedded previews), so reads are guarded.
function readStoredTheme(): Theme | null {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === 'light' || stored === 'dark') return stored
  } catch {
    // Fall through to the system preference.
  }

  return null
}

function readSystemTheme(event?: MediaQueryListEvent): Theme {
  if (event) return event.matches ? 'light' : 'dark'

  try {
    if (window.matchMedia('(prefers-color-scheme: light)').matches) return 'light'
  } catch {
    // Fall through to the dark default.
  }

  return 'dark'
}

interface ThemeState {
  theme: Theme
  explicit: boolean
}

export default function ThemeProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ThemeState>(() => {
    const stored = readStoredTheme()
    return { theme: stored ?? readSystemTheme(), explicit: stored !== null }
  })
  const { theme } = state

  // Applied before paint to avoid a flash of the wrong palette.
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme
    const themeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
    if (themeColor) themeColor.content = theme === 'light' ? '#f6f3ff' : '#0a0716'
    try {
      if (state.explicit) window.localStorage.setItem(STORAGE_KEY, theme)
      else window.localStorage.removeItem(STORAGE_KEY)
    } catch {
      // The theme still works for this session when storage is blocked.
    }
  }, [theme, state.explicit])

  useEffect(() => {
    if (state.explicit) return

    const media = window.matchMedia('(prefers-color-scheme: light)')
    const handleChange = (event: MediaQueryListEvent) => {
      setState({ theme: readSystemTheme(event), explicit: false })
    }
    media.addEventListener('change', handleChange)
    return () => media.removeEventListener('change', handleChange)
  }, [state.explicit])

  const toggleTheme = useCallback(() => {
    setState((current) => ({
      theme: current.theme === 'dark' ? 'light' : 'dark',
      explicit: true,
    }))
  }, [])

  const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme])

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
