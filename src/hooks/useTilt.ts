import { useEffect, useRef } from 'react'
import type { PointerEvent } from 'react'
import { useReducedMotion } from 'motion/react'

const LERP = 0.16
const MAX_TILT = 5

interface TiltPoint {
  x: number
  y: number
}

/**
 * Smoothly tilts an element toward the cursor (max 5deg) and tracks the pointer
 * position in `--spot-x` / `--spot-y` for a glare highlight. Pointer moves are
 * lerped with requestAnimationFrame and the tilt eases back on leave. Touch and
 * small screens are ignored.
 */
export function useTilt<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const reduceMotion = useReducedMotion()
  const targetRef = useRef<TiltPoint>({ x: 0.5, y: 0.5 })
  const currentRef = useRef<TiltPoint>({ x: 0.5, y: 0.5 })
  const frameRef = useRef<number | null>(null)

  const tick = () => {
    const target = targetRef.current
    const current = currentRef.current
    current.x += (target.x - current.x) * LERP
    current.y += (target.y - current.y) * LERP

    const element = ref.current
    if (element) {
      element.style.setProperty('--spot-x', `${(current.x * 100).toFixed(2)}%`)
      element.style.setProperty('--spot-y', `${(current.y * 100).toFixed(2)}%`)
      element.style.setProperty('--tilt-x', `${((0.5 - current.y) * MAX_TILT).toFixed(3)}deg`)
      element.style.setProperty('--tilt-y', `${((current.x - 0.5) * MAX_TILT).toFixed(3)}deg`)
    }

    const settled =
      Math.abs(target.x - current.x) < 0.0008 && Math.abs(target.y - current.y) < 0.0008
    if (settled) {
      current.x = target.x
      current.y = target.y
      frameRef.current = null
      return
    }
    frameRef.current = requestAnimationFrame(tick)
  }

  const start = () => {
    if (frameRef.current === null) frameRef.current = requestAnimationFrame(tick)
  }

  useEffect(
    () => () => {
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current)
    },
    [],
  )

  const onPointerMove = (event: PointerEvent<T>) => {
    const element = ref.current
    if (!element || reduceMotion) return
    if (event.pointerType !== 'mouse') return
    if (!window.matchMedia('(min-width: 640px)').matches) return

    const rect = element.getBoundingClientRect()
    if (!rect.width || !rect.height) return

    targetRef.current.x = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width))
    targetRef.current.y = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height))
    start()
  }

  const onPointerLeave = () => {
    targetRef.current.x = 0.5
    targetRef.current.y = 0.5
    start()
  }

  return { ref, onPointerMove, onPointerLeave, reduceMotion }
}
