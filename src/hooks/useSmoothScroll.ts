import { useEffect } from 'react'
import Lenis from 'lenis'

let lenisInstance: Lenis | null = null
let isScrollLocked = false

export function setLenisScrollLocked(locked: boolean) {
  isScrollLocked = locked
  if (!lenisInstance) return
  if (locked) lenisInstance.stop()
  else lenisInstance.start()
}

// Smooth scrolling. Skipped if the user prefers reduced motion or is gated off.
export function useSmoothScroll(enabled = true) {
  useEffect(() => {
    if (!enabled) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ anchors: true })
    lenisInstance = lenis
    if (isScrollLocked) lenis.stop()

    let rafId = 0
    const raf = (time: number) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      if (lenisInstance === lenis) lenisInstance = null
      lenis.destroy()
    }
  }, [enabled])
}
