import { useEffect, useRef, useState, type RefObject } from 'react'

interface CountUpOptions {
  /** Animation length in milliseconds. */
  duration?: number
  /** Wait until the element scrolls into view before counting. */
  startOnView?: boolean
  /** Only run the animation the first time the element appears. */
  once?: boolean
}

interface CountUpResult<T extends HTMLElement> {
  ref: RefObject<T | null>
  value: number
}

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

const prefersSaveData = () => {
  if (typeof navigator === 'undefined') return false
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
  return connection?.saveData === true
}

const easeOutCubic = (progress: number) => 1 - Math.pow(1 - progress, 3)

/**
 * Animates a number from 0 to `target` with an ease-out curve, starting once the
 * attached element enters the viewport. Reduced-motion and Save-Data users get
 * the final value immediately.
 */
export function useCountUp<T extends HTMLElement = HTMLElement>(
  target: number,
  { duration = 1400, startOnView = true, once = true }: CountUpOptions = {},
): CountUpResult<T> {
  const [reduceMotion] = useState(() => prefersReducedMotion() || prefersSaveData())
  const ref = useRef<T>(null)
  const [value, setValue] = useState(() => (reduceMotion ? target : 0))
  const frameRef = useRef<number | null>(null)

  useEffect(() => {
    if (reduceMotion) return

    const element = ref.current
    if (!element) return

    const start = () => {
      const startedAt = performance.now()
      const step = (now: number) => {
        const progress = Math.min((now - startedAt) / duration, 1)
        setValue(Math.round(easeOutCubic(progress) * target))
        if (progress < 1) {
          frameRef.current = requestAnimationFrame(step)
        } else {
          setValue(target)
        }
      }
      frameRef.current = requestAnimationFrame(step)
    }

    if (!startOnView) {
      start()
      return () => {
        if (frameRef.current !== null) cancelAnimationFrame(frameRef.current)
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          start()
          if (once) observer.disconnect()
        }
      },
      { threshold: 0.4 },
    )
    observer.observe(element)

    return () => {
      observer.disconnect()
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current)
    }
  }, [duration, once, reduceMotion, startOnView, target])

  return { ref, value: reduceMotion ? target : value }
}
