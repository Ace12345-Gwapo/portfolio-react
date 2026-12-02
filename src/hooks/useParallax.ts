import { useEffect, useRef } from 'react'

interface ParallaxOptions {
  /** Disable the hook entirely (e.g. off screen or reduced motion). */
  enabled?: boolean
  /** 0-1 smoothing factor; lower is smoother/slower. */
  lerp?: number
}

/**
 * Writes normalised (-0.5 to 0.5) cursor offsets to `--px` / `--py` so child
 * layers can translate at different depths. Desktop-only and inert for
 * reduced-motion users. Values are lerped with requestAnimationFrame.
 */
export function useParallax<T extends HTMLElement>({
  enabled = true,
  lerp = 0.12,
}: ParallaxOptions = {}) {
  const ref = useRef<T>(null)

  useEffect(() => {
    const element = ref.current
    if (!element || !enabled) return

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 640px)')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!finePointer.matches || reduceMotion.matches) return

    const target = { x: 0, y: 0 }
    const current = { x: 0, y: 0 }
    let frame: number | null = null

    const apply = () => {
      element.style.setProperty('--px', current.x.toFixed(4))
      element.style.setProperty('--py', current.y.toFixed(4))
    }

    const tick = () => {
      current.x += (target.x - current.x) * lerp
      current.y += (target.y - current.y) * lerp
      apply()

      if (Math.abs(target.x - current.x) < 0.0005 && Math.abs(target.y - current.y) < 0.0005) {
        current.x = target.x
        current.y = target.y
        apply()
        frame = null
        return
      }
      frame = requestAnimationFrame(tick)
    }

    const start = () => {
      if (frame === null) frame = requestAnimationFrame(tick)
    }

    const onPointerMove = (event: globalThis.PointerEvent) => {
      const rect = element.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      target.x = (event.clientX - rect.left) / rect.width - 0.5
      target.y = (event.clientY - rect.top) / rect.height - 0.5
      start()
    }

    const onPointerLeave = () => {
      target.x = 0
      target.y = 0
      start()
    }

    element.addEventListener('pointermove', onPointerMove)
    element.addEventListener('pointerleave', onPointerLeave)

    return () => {
      element.removeEventListener('pointermove', onPointerMove)
      element.removeEventListener('pointerleave', onPointerLeave)
      if (frame !== null) cancelAnimationFrame(frame)
    }
  }, [enabled, lerp])

  return ref
}
