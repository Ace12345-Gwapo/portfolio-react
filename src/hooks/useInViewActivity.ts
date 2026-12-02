import { useEffect, useRef, useState, type RefObject } from 'react'

interface InViewOptions {
  threshold?: number
  rootMargin?: string
}

interface InViewActivity<T extends HTMLElement> {
  ref: RefObject<T | null>
  /** Currently intersecting the viewport. */
  inView: boolean
  /** Has intersected at least once (used for one-shot entrances). */
  hasEntered: boolean
}

/**
 * Reports whether an element is on screen (continuous) and whether it has ever
 * been seen (one-shot) so components can pause work off screen but only play
 * entrance animations once.
 */
export function useInViewActivity<T extends HTMLElement>({
  threshold = 0.25,
  rootMargin = '0px',
}: InViewOptions = {}): InViewActivity<T> {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)
  const [hasEntered, setHasEntered] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (!entry) return
        setInView(entry.isIntersecting)
        if (entry.isIntersecting) setHasEntered(true)
      },
      { threshold, rootMargin },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [threshold, rootMargin])

  return { ref, inView, hasEntered }
}
