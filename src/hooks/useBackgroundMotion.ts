import { useEffect, useRef } from 'react'
import type { RefObject } from 'react'

export interface BackgroundMotion {
  cx: number
  cy: number
  sy: number
}

/**
 * Smooths mouse parallax into the --mx/--my CSS variables and tracks scroll in
 * --sy, exactly like the prototype. One requestAnimationFrame loop feeds both
 * the CSS layers and the canvas scenes.
 */
export function useBackgroundMotion(
  containerRef: RefObject<HTMLElement | null>,
  paused: boolean,
) {
  const motionRef = useRef<BackgroundMotion>({ cx: 0, cy: 0, sy: 0 })

  useEffect(() => {
    const container = containerRef.current
    if (!container || paused) return

    const motion = motionRef.current
    let frame = 0
    let targetX = 0
    let targetY = 0

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      targetX = (event.clientX / window.innerWidth - 0.5) * -30
      targetY = (event.clientY / window.innerHeight - 0.5) * -20
    }

    const tick = () => {
      // Keep the prototype's per-frame smoothing rather than tying it to dt.
      motion.cx += (targetX - motion.cx) * 0.06
      motion.cy += (targetY - motion.cy) * 0.06
      motion.sy = window.scrollY

      container.style.setProperty('--mx', motion.cx.toFixed(2))
      container.style.setProperty('--my', motion.cy.toFixed(2))
      container.style.setProperty('--sy', motion.sy.toFixed(0))

      frame = requestAnimationFrame(tick)
    }

    container.style.setProperty('--mx', motion.cx.toFixed(2))
    container.style.setProperty('--my', motion.cy.toFixed(2))
    container.style.setProperty('--sy', motion.sy.toFixed(0))

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    frame = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', handlePointerMove)
    }
  }, [containerRef, paused])

  return motionRef
}
