import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import darkPortrait from '../assets/portrait-dark-640.webp'
import darkPortraitFull from '../assets/portrait-dark-1254.webp'
import lightPortrait from '../assets/portrait-light-640.webp'
import lightPortraitFull from '../assets/portrait-light-1254.webp'
import type { Theme } from '../context/themeContext'
import { portfolio } from '../data/portfolio'
import { useScrollLock } from '../hooks/useScrollLock'
import { useTheme } from '../hooks/useTheme'

const portraits = [
  { theme: 'dark', src: darkPortrait },
  { theme: 'light', src: lightPortrait },
] as const

const fullPortraits: Record<Theme, string> = {
  dark: darkPortraitFull,
  light: lightPortraitFull,
}

const ticks = Array.from({ length: 48 }, (_, index) => {
  const major = index % 6 === 0
  return (
    <line
      key={index}
      x1="200"
      y1={major ? 8 : 12}
      x2="200"
      y2={major ? 24 : 19}
      transform={`rotate(${index * 7.5} 200 200)`}
      stroke={major ? 'var(--hud-cyan)' : 'var(--hud-line)'}
      strokeWidth={major ? 1.6 : 1}
      opacity={major ? 0.85 : 0.55}
    />
  )
})

interface PortraitLayersProps {
  theme: Theme
  className: string
  alt: string
}

function PortraitLayers({ theme, className, alt }: PortraitLayersProps) {
  return portraits.map((portrait) => {
    const isActive = portrait.theme === theme
    return (
      <img
        key={portrait.theme}
        className={`${className} ${isActive ? 'is-active' : ''}`}
        src={portrait.src}
        alt={isActive ? alt : ''}
        aria-hidden={!isActive}
        width={640}
        height={640}
        loading={isActive ? 'eager' : 'lazy'}
        decoding="async"
        draggable={false}
      />
    )
  })
}

export default function ProfilePortrait() {
  const { theme } = useTheme()
  const { portrait } = portfolio.hero.hud
  const [isOpen, setIsOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  useScrollLock(isOpen)

  useEffect(() => {
    if (!isOpen) return

    const trigger = triggerRef.current
    closeRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
        return
      }
      if (event.key !== 'Tab' || !panelRef.current) return

      const focusable = panelRef.current.querySelectorAll<HTMLElement>('button:not([disabled])')
      if (!focusable.length) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      if (trigger && document.contains(trigger)) trigger.focus()
    }
  }, [isOpen])

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className="avatar-frame"
        aria-label={portrait.openLabel}
        onClick={() => setIsOpen(true)}
      >
        <span className="energy-core" aria-hidden="true" />
        <svg
          className="portrait-rings"
          viewBox="0 0 400 400"
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            <linearGradient id="portrait-ring-gradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="var(--hud-pink)" />
              <stop offset="48%" stopColor="var(--hud-violet)" />
              <stop offset="100%" stopColor="var(--hud-cyan)" />
            </linearGradient>
          </defs>
          <g className="portrait-ring portrait-ring-outer">
            <circle
              cx="200"
              cy="200"
              r="188"
              fill="none"
              stroke="url(#portrait-ring-gradient)"
              strokeWidth="1.5"
              strokeDasharray="18 10 4 10 30 12"
              strokeLinecap="round"
            />
          </g>
          <g className="portrait-ring portrait-ring-mid">
            <circle
              cx="200"
              cy="200"
              r="164"
              fill="none"
              stroke="var(--hud-line-strong)"
              strokeWidth="1.2"
              strokeDasharray="68 16 8 16"
              strokeLinecap="round"
            />
          </g>
          <g className="portrait-ring portrait-ring-inner">
            <circle
              cx="200"
              cy="200"
              r="144"
              fill="none"
              stroke="var(--hud-cyan)"
              strokeWidth="1"
              strokeDasharray="2 10"
              opacity="0.55"
            />
          </g>
          <g className="portrait-ticks">{ticks}</g>
        </svg>
        <span className="avatar-inner">
          <PortraitLayers theme={theme} className="portrait-layer" alt={portrait.alt} />
          <span className="portrait-grid" aria-hidden="true" />
          <span className="portrait-scan" aria-hidden="true" />
        </span>
      </button>

      {isOpen &&
        createPortal(
          <div
            ref={panelRef}
            className="portrait-viewer"
            role="dialog"
            aria-modal="true"
            aria-label={portrait.viewerLabel}
            onClick={() => setIsOpen(false)}
          >
            <button
              ref={closeRef}
              type="button"
              className="portrait-close"
              aria-label={portrait.closeLabel}
              onClick={(event) => {
                event.stopPropagation()
                setIsOpen(false)
              }}
            >
              &times;
            </button>
            <div className="portrait-viewer-stack">
              <img
                className="portrait-viewer-layer is-active"
                src={fullPortraits[theme]}
                alt={portrait.alt}
                width={1254}
                height={1254}
                decoding="async"
                draggable={false}
              />
            </div>
          </div>,
          document.body,
        )}
    </>
  )
}
