import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'

const STORAGE_KEY = 'portfolio-intro-seen'

function hasSeenIntro() {
  try {
    return window.sessionStorage.getItem(STORAGE_KEY) === '1'
  } catch {
    return false
  }
}

// One short intro per browser session; skipped entirely for reduced motion.
export default function IntroOverlay() {
  const reduceMotion = useReducedMotion()
  const [isVisible, setIsVisible] = useState(() => !reduceMotion && !hasSeenIntro())

  const skip = useCallback(() => {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, '1')
    } catch {
      // The intro still closes even when storage is blocked.
    }
    setIsVisible(false)
  }, [])

  useEffect(() => {
    if (reduceMotion) {
      try {
        window.sessionStorage.setItem(STORAGE_KEY, '1')
      } catch {
        // The intro simply won't be recorded when storage is blocked.
      }
      return
    }
    if (!isVisible) return

    const timerId = window.setTimeout(skip, 1050)
    return () => window.clearTimeout(timerId)
  }, [isVisible, reduceMotion, skip])

  useEffect(() => {
    if (!isVisible) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') skip()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isVisible, skip])

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="intro-overlay"
          role="status"
          aria-live="polite"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          onClick={skip}
        >
          <motion.div
            className="intro-card"
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.04, y: -8 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="intro-mark">AFD</span>
            <span className="intro-name">Ace F. Dumandagan</span>
          </motion.div>
          <motion.button
            type="button"
            className="intro-skip"
            aria-label="Skip intro"
            autoFocus
            onClick={(event) => {
              event.stopPropagation()
              skip()
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            Skip
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
