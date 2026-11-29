import { useEffect } from 'react'
import { setLenisScrollLocked } from './useSmoothScroll'

let lockCount = 0
let previousBodyOverflow = ''
let previousHtmlOverflow = ''

export function useScrollLock(active: boolean) {
  useEffect(() => {
    if (!active) return

    if (lockCount === 0) {
      previousBodyOverflow = document.body.style.overflow
      previousHtmlOverflow = document.documentElement.style.overflow
      document.body.style.overflow = 'hidden'
      document.documentElement.style.overflow = 'hidden'
      setLenisScrollLocked(true)
    }
    lockCount += 1

    return () => {
      lockCount -= 1
      if (lockCount === 0) {
        document.body.style.overflow = previousBodyOverflow
        document.documentElement.style.overflow = previousHtmlOverflow
        setLenisScrollLocked(false)
      }
    }
  }, [active])
}
