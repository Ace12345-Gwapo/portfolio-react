import { useContext } from 'react'
import { ThemeContext } from '../context/themeContext'
import type { ThemeContextValue } from '../context/themeContext'

export type { Theme } from '../context/themeContext'

// Shared theme state for the navbar toggle and the theme-aware portrait.
export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext)
  if (!context) throw new Error('useTheme must be used inside ThemeProvider')
  return context
}
