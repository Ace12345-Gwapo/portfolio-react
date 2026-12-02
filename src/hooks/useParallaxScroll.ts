import { useEffect, useState } from 'react'

/**
 * Tracks window scroll on a requestAnimationFrame tick so background layers can
 * translate at different depths. Passive listener, one update per frame, and
 * inert for reduced-motion users.
 */
export function useParallaxScroll() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reduceMotion.matches) return

    let frame: number | null = null

    const update = () => {
      frame = null
      setScrollY(window.scrollY)
    }

    const handleScroll = () => {
      if (frame === null) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (frame !== null) cancelAnimationFrame(frame)
    }
  }, [])

  return scrollY
}
