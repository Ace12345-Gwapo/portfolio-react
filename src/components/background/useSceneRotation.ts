import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { Theme } from '../../context/themeContext'
import { usePageHidden } from '../../hooks/usePageHidden'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { useTheme } from '../../hooks/useTheme'
import {
  FADE_MS,
  SCENE_INTERVAL_MS,
  SCENES,
  SCENE_THEME,
  readSceneOverride,
} from './config'
import type { SceneId } from './config'

interface RotationState {
  current: SceneId
  previous: SceneId | null
}

interface SessionState {
  override: SceneId | null
  current: SceneId
  lastIndex: Record<Theme, number>
}

const randomIndex = (length: number) => Math.floor(Math.random() * length)

function readSaveData(): boolean {
  const connection = (
    navigator as Navigator & { connection?: { saveData?: boolean } }
  ).connection
  return connection?.saveData === true
}

/**
 * Owns the active/outgoing scene pair, theme-following rotation, the crossfade
 * cleanup, and the ?scene=<id> developer override.
 */
export function useSceneRotation() {
  const { theme } = useTheme()
  const reduceMotion = usePrefersReducedMotion()
  const pageHidden = usePageHidden()
  const [saveData] = useState(readSaveData)
  const staticFrame = reduceMotion || saveData

  // Resolve the starting scene once per visit so every page load differs.
  const [session] = useState<SessionState>(() => {
    const override = readSceneOverride()
    const lastIndex: Record<Theme, number> = {
      dark: randomIndex(SCENES.dark.length),
      light: randomIndex(SCENES.light.length),
    }
    const current = override ?? SCENES[theme][lastIndex[theme]]
    const sceneTheme = SCENE_THEME[current]
    lastIndex[sceneTheme] = SCENES[sceneTheme].indexOf(current)
    return { override, current, lastIndex }
  })

  const lastIndexRef = useRef(session.lastIndex)
  const [state, setState] = useState<RotationState>({
    current: session.current,
    previous: null,
  })
  const currentRef = useRef<SceneId>(session.current)
  const cleanupRef = useRef<number | null>(null)
  const previousThemeRef = useRef(theme)
  const { current, previous } = state

  // Exposes the active scene to CSS. The ?scene override also pins the theme;
  // the microtask re-asserts it after ThemeProvider's own layout effect runs.
  useLayoutEffect(() => {
    const root = document.documentElement
    root.dataset.scene = current

    if (session.override) {
      const forcedTheme = SCENE_THEME[current]
      const applyForcedTheme = () => {
        root.dataset.theme = forcedTheme
        const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
        if (meta) meta.content = forcedTheme === 'light' ? '#f6f3ff' : '#0a0716'
      }

      applyForcedTheme()
      queueMicrotask(applyForcedTheme)
    }
  }, [session.override, current, theme])

  const showScene = useCallback(
    (id: SceneId) => {
      if (id === currentRef.current) return

      const previous = currentRef.current
      currentRef.current = id
      const sceneTheme = SCENE_THEME[id]
      lastIndexRef.current[sceneTheme] = SCENES[sceneTheme].indexOf(id)
      setState({ current: id, previous })

      if (cleanupRef.current !== null) window.clearTimeout(cleanupRef.current)
      cleanupRef.current = window.setTimeout(
        () => {
          cleanupRef.current = null
          setState((latest) =>
            latest.current === id ? { current: latest.current, previous: null } : latest,
          )
        },
        staticFrame ? 0 : FADE_MS,
      )
    },
    [staticFrame],
  )

  useEffect(
    () => () => {
      if (cleanupRef.current !== null) window.clearTimeout(cleanupRef.current)
    },
    [],
  )

  // Follow the navbar toggle, resuming that theme's last scene.
  useEffect(() => {
    if (previousThemeRef.current === theme) return
    previousThemeRef.current = theme
    if (session.override) return

    const list = SCENES[theme]
    const index = Math.min(lastIndexRef.current[theme], list.length - 1)
    showScene(list[index])
  }, [theme, session.override, showScene])

  // A fresh timeout on every scene change, tab visibility change, or setting
  // change. Hidden tabs and static modes never schedule the next scene.
  useEffect(() => {
    if (staticFrame || pageHidden || session.override) return

    const timer = window.setTimeout(() => {
      const list = SCENES[theme]
      const index = Math.min(lastIndexRef.current[theme], list.length - 1)
      showScene(list[(index + 1) % list.length])
    }, SCENE_INTERVAL_MS)

    return () => window.clearTimeout(timer)
  }, [current, theme, pageHidden, staticFrame, session.override, showScene])

  return {
    current,
    previous,
    staticFrame,
    paused: pageHidden || staticFrame,
  }
}
