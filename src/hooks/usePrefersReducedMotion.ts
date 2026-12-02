import { useEffect, useState } from 'react'

const QUERY = '(prefers-reduced-motion: reduce)'

const getInitial = () =>
  typeof window !== 'undefined' && window.matchMedia(QUERY).matches

/** Tracks the user's reduced-motion preference and keeps it live. */
export function usePrefersReducedMotion() {
  const [reduceMotion, setReduceMotion] = useState(getInitial)

  useEffect(() => {
    const media = window.matchMedia(QUERY)
    const update = () => setReduceMotion(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  return reduceMotion
}
