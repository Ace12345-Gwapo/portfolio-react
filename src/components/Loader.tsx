import { useEffect, useId, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import darkPortrait from '../assets/Neon ACE Studio of Focus.png'
import lightPortrait from '../assets/Royal White Aesthetic Workspace Portrait.png'
import { useScrollLock } from '../hooks/useScrollLock'
import { markLoaderSeen } from '../loaderSession'
import './Loader.css'

const NAME = 'Ace F. Dumandagan'
const MIN_DURATION = 1600
const MAX_DURATION = 3000
const EXIT_DURATION = 840

interface LoaderProps {
  /** Fired when progress hits 100 and the exit begins; mounts the page. */
  onReveal: () => void
  /** Fired once the split halves finish; removes the loader and starts Lenis. */
  onDone: () => void
}

function waitForLoad() {
  if (document.readyState === 'complete') return Promise.resolve()
  return new Promise<void>((resolve) => {
    window.addEventListener('load', () => resolve(), { once: true })
  })
}

function waitForFonts() {
  if (typeof document.fonts === 'undefined') return Promise.resolve()
  return Promise.race([
    document.fonts.ready.then(() => undefined),
    new Promise<void>((resolve) => window.setTimeout(resolve, MAX_DURATION)),
  ]).catch(() => undefined)
}

function decodeImage(src: string) {
  return new Promise<void>((resolve) => {
    const image = new Image()
    image.decoding = 'async'
    image.onload = () => {
      if (typeof image.decode === 'function') {
        image.decode().then(() => resolve()).catch(() => resolve())
      } else {
        resolve()
      }
    }
    image.onerror = () => resolve()
    image.src = src
  })
}

interface LoaderSceneProps {
  progress: number
  markId: string
}

function LoaderScene({ progress, markId }: LoaderSceneProps) {
  return (
    <div className="loader-scene">
      <div className="loader-bg">
        <div className="loader-grid" />
        <div className="loader-orb loader-orb-one" />
        <div className="loader-orb loader-orb-two" />
        <div className="loader-grain" />
      </div>

      <div className="loader-center">
        <div className="loader-mark">
          <svg className="loader-mark-outline" viewBox="0 0 100 100" aria-hidden="true">
            <defs>
              <linearGradient id={markId} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#ff2e9a" />
                <stop offset="50%" stopColor="#9c5cff" />
                <stop offset="100%" stopColor="#31f1e0" />
              </linearGradient>
            </defs>
            <rect
              x="3"
              y="3"
              width="94"
              height="94"
              rx="24"
              pathLength={1}
              fill="none"
              stroke={`url(#${markId})`}
              strokeWidth={2.5}
              strokeLinecap="round"
            />
          </svg>
          <div className="loader-mark-face">AFD</div>
        </div>

        <p className="loader-name">
          {Array.from(NAME).map((letter, index) => (
            <span
              key={index}
              className="loader-name-letter"
              style={{ '--i': index } as CSSProperties}
            >
              {letter === ' ' ? '\u00A0' : letter}
            </span>
          ))}
        </p>
        <p className="loader-role">Computer Science Student</p>

        <div className="loader-meter">
          <div className="loader-bar">
            <span
              className="loader-bar-fill"
              style={{ transform: `scaleX(${progress / 100})` }}
            />
            <span className="loader-bar-shine" />
          </div>
          <span className="loader-percent">{progress}%</span>
        </div>
      </div>
    </div>
  )
}

export default function Loader({ onReveal, onDone }: LoaderProps) {
  const [progress, setProgress] = useState(0)
  const [isExiting, setIsExiting] = useState(false)
  const rawId = useId()
  const markId = `loader-mark-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`
  const revealRef = useRef(onReveal)
  const doneRef = useRef(onDone)

  useEffect(() => {
    revealRef.current = onReveal
  }, [onReveal])

  useEffect(() => {
    doneRef.current = onDone
  }, [onDone])

  useEffect(() => {
    markLoaderSeen()
  }, [])

  useScrollLock(true)

  useEffect(() => {
    let rafId = 0
    let cancelled = false
    let ready = false
    let finished = false
    let shown = 0
    const started = performance.now()
    const portrait =
      document.documentElement.dataset.theme === 'light' ? lightPortrait : darkPortrait

    void Promise.allSettled([waitForFonts(), waitForLoad(), decodeImage(portrait)]).then(() => {
      ready = true
    })

    const finish = () => {
      if (finished) return
      finished = true
      setProgress(100)
      setIsExiting(true)
      revealRef.current()
    }

    const tick = (now: number) => {
      if (cancelled) return

      const elapsed = now - started
      let target: number

      if (elapsed >= MAX_DURATION || (ready && elapsed >= MIN_DURATION)) {
        target = 100
      } else if (elapsed < MIN_DURATION) {
        const eased = 1 - Math.pow(1 - elapsed / MIN_DURATION, 3)
        target = eased * 92
      } else {
        const waiting = (elapsed - MIN_DURATION) / (MAX_DURATION - MIN_DURATION)
        target = 92 + waiting * 7
      }

      shown += (target - shown) * (target >= 100 ? 0.2 : 0.12)
      const display = target >= 100 && shown >= 99.5 ? 100 : Math.min(99, Math.round(shown))
      setProgress((previous) => (previous === display ? previous : display))

      if (display === 100) {
        finish()
        return
      }
      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)

    return () => {
      cancelled = true
      cancelAnimationFrame(rafId)
    }
  }, [])

  useEffect(() => {
    if (!isExiting) return
    const timer = window.setTimeout(() => doneRef.current(), EXIT_DURATION)
    return () => window.clearTimeout(timer)
  }, [isExiting])

  return (
    <div
      className={`loader${isExiting ? ' is-exiting' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
    >
      <div className="loader-half loader-half-top" aria-hidden="true">
        <LoaderScene progress={progress} markId={`${markId}-top`} />
      </div>
      <div className="loader-half loader-half-bottom" aria-hidden="true">
        <LoaderScene progress={progress} markId={`${markId}-bottom`} />
      </div>
    </div>
  )
}
