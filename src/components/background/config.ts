// Scene ids, per-theme order, timing, and the developer-only ?scene override.

import type { Theme } from '../../context/themeContext'

export const SCENE_INTERVAL_MS = 15000
export const FADE_MS = 1800

export const DARK_SCENES = ['galaxy', 'aurora', 'synthwave', 'coderain', 'ocean'] as const
export const LIGHT_SCENES = ['sunrise', 'pastel', 'waves', 'garden', 'sakura'] as const

export type DarkSceneId = (typeof DARK_SCENES)[number]
export type LightSceneId = (typeof LIGHT_SCENES)[number]
export type SceneId = DarkSceneId | LightSceneId

export const SCENES: Record<Theme, readonly SceneId[]> = {
  dark: DARK_SCENES,
  light: LIGHT_SCENES,
}

export const SCENE_THEME: Record<SceneId, Theme> = {
  galaxy: 'dark',
  aurora: 'dark',
  synthwave: 'dark',
  coderain: 'dark',
  ocean: 'dark',
  sunrise: 'light',
  pastel: 'light',
  waves: 'light',
  garden: 'light',
  sakura: 'light',
}

export function isSceneId(value: string): value is SceneId {
  return Object.prototype.hasOwnProperty.call(SCENE_THEME, value)
}

/** Reads ?scene=<id> once; unknown ids fall back to normal rotation. */
export function readSceneOverride(): SceneId | null {
  if (typeof window === 'undefined') return null
  const value = new URLSearchParams(window.location.search).get('scene')
  return value && isSceneId(value) ? value : null
}
