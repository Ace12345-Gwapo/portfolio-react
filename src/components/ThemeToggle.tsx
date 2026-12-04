import { useEffect, useRef } from 'react'
import type { MouseEvent } from 'react'
import { flushSync } from 'react-dom'
import { useReducedMotion } from 'motion/react'
import { useSound } from '../hooks/useSound'
import { useTheme } from '../hooks/useTheme'

type ViewTransitionDocument = Document & {
  startViewTransition?: (callback: () => void) => { finished: Promise<void> }
}

// Compact navbar control; the icon reflects the theme that will be shown after a click.
export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const { play } = useSound()
  const reduceMotion = useReducedMotion()
  const fadeTimeoutRef = useRef<number | null>(null)
  const nextTheme = theme === 'dark' ? 'light' : 'dark'

  useEffect(
    () => () => {
      if (fadeTimeoutRef.current !== null) window.clearTimeout(fadeTimeoutRef.current)
    },
    [],
  )

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    play('toggle')

    if (fadeTimeoutRef.current !== null) {
      window.clearTimeout(fadeTimeoutRef.current)
      fadeTimeoutRef.current = null
    }

    const rect = event.currentTarget.getBoundingClientRect()
    const x = rect.left + rect.width / 2
    const y = rect.top + rect.height / 2
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    )
    const root = document.documentElement
    root.classList.remove('theme-fading')
    root.style.setProperty('--reveal-x', `${x}px`)
    root.style.setProperty('--reveal-y', `${y}px`)
    root.style.setProperty('--reveal-radius', `${radius}px`)

    const applyTheme = () => flushSync(toggleTheme)
    const doc = document as ViewTransitionDocument

    if (!reduceMotion && doc.startViewTransition) {
      doc.startViewTransition(applyTheme)
      return
    }

    if (!reduceMotion) {
      root.classList.add('theme-fading')
      fadeTimeoutRef.current = window.setTimeout(() => {
        root.classList.remove('theme-fading')
        fadeTimeoutRef.current = null
      }, 800)
    }
    applyTheme()
  }

  return (
    <button
      type="button"
      className="theme-toggle"
      aria-label={`Switch to ${nextTheme} theme`}
      title={`Switch to ${nextTheme} theme`}
      onClick={handleClick}
      data-sound-ignore
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        {theme === 'dark' ? (
          <>
            <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.8" />
            <path
              d="M12 3v2M12 19v2M3 12h2M19 12h2M5.64 5.64l1.42 1.42M16.94 16.94l1.42 1.42M5.64 18.36l1.42-1.42M16.94 7.06l1.42-1.42"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </>
        ) : (
          <path d="M20.5 14.3A8.6 8.6 0 0 1 9.7 3.5 8.6 8.6 0 1 0 20.5 14.3Z" fill="currentColor" />
        )}
      </svg>
    </button>
  )
}
