import type { CSSProperties, RefObject } from 'react'
import type { BackgroundMotion } from '../../hooks/useBackgroundMotion'

export interface SceneProps {
  paused: boolean
  staticFrame: boolean
  motion: RefObject<BackgroundMotion>
}

/** Allows CSS custom properties alongside normal inline styles. */
export type SceneStyle = CSSProperties & Record<`--${string}`, string | number>
