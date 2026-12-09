import type { IconType } from 'react-icons'
import { Webhook } from 'lucide-react'
import {
  SiCss,
  SiDart,
  SiFirebase,
  SiFlutter,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiPhp,
  SiPython,
  SiReact,
  SiSqlite,
  SiSupabase,
  SiTypescript,
  SiVite,
} from 'react-icons/si'

/**
 * Maps the exact technology labels from `portfolio.ts` to an icon. Icons inherit
 * `currentColor` so they adapt to both light and dark themes. Only labels that
 * already exist in the data are listed; REST APIs use a lucide icon.
 */
const techIcons: Record<string, IconType> = {
  HTML: SiHtml5,
  CSS: SiCss,
  JavaScript: SiJavascript,
  React: SiReact,
  TypeScript: SiTypescript,
  Flutter: SiFlutter,
  Firebase: SiFirebase,
  'SQL / SQLite': SiSqlite,
  PHP: SiPhp,
  Git: SiGit,
  Python: SiPython,
  Dart: SiDart,
  Supabase: SiSupabase,
  'REST APIs': Webhook as unknown as IconType,
  Vite: SiVite,
  GitHub: SiGithub,
}

export function getTechIcon(label: string): IconType | null {
  return techIcons[label] ?? null
}
