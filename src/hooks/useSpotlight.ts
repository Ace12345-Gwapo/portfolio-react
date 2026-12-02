import { useEffect, useRef } from 'react'

/**
 * Tracks the cursor over a card and exposes its position as `--mx` / `--my`
 * percentages for a soft spotlight highlight. Desktop pointers only; updates are
 * coalesced into a single requestAnimationFrame per frame.
 */
export function useSpotlight<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

    const next = { x: 50, y: 50 }
    let frame: number | null = null

    const apply = () => {
      element.style.setProperty('--mx', `${next.x.toFixed(2)}%`)
      element.style.setProperty('--my', `${next.y.toFixed(2)}%`)
    }

    const schedule = () => {
      if (frame !== null) return
      frame = requestAnimationFrame(() => {
        frame = null
        apply()
      })
    }

    const onPointerMove = (event: globalThis.PointerEvent) => {
      const rect = element.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      next.x = ((event.clientX - rect.left) / rect.width) * 100
      next.y = ((event.clientY - rect.top) / rect.height) * 100
      schedule()
    }

    const onPointerLeave = () => {
      next.x = 50
      next.y = 50
      schedule()
    }

    element.addEventListener('pointermove', onPointerMove)
    element.addEventListener('pointerleave', onPointerLeave)

    return () => {
      element.removeEventListener('pointermove', onPointerMove)
      element.removeEventListener('pointerleave', onPointerLeave)
      if (frame !== null) cancelAnimationFrame(frame)
    }
  }, [])

  return ref
}
