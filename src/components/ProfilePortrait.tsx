import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import darkPortrait from '../assets/Neon Purple Discipline Studio.png'
import lightPortrait from '../assets/Discipline Builds Freedom Portrait.png'
import type { Theme } from '../context/themeContext'
import { useTheme } from '../hooks/useTheme'

const portraits = [
  { theme: 'dark', src: darkPortrait },
  { theme: 'light', src: lightPortrait },
] as const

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
        draggable={false}
      />
    )
  })
}

// Circular theme-aware thumbnail that opens the complete portrait fullscreen.
export default function ProfilePortrait() {
  const { theme } = useTheme()
  const [isOpen, setIsOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!isOpen) return

    const trigger = triggerRef.current
    const bodyOverflow = document.body.style.overflow
    const htmlOverflow = document.documentElement.style.overflow
    document.body.style.overflow = 'hidden'
    document.documentElement.style.overflow = 'hidden'
    closeRef.current?.focus()

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false)
    }
    document.addEventListener('keydown', closeOnEscape)

    return () => {
      document.body.style.overflow = bodyOverflow
      document.documentElement.style.overflow = htmlOverflow
      document.removeEventListener('keydown', closeOnEscape)
      trigger?.focus()
    }
  }, [isOpen])

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className="avatar-frame"
        aria-label="View full-size portrait"
        onClick={() => setIsOpen(true)}
      >
        <span className="avatar-inner">
          <PortraitLayers theme={theme} className="portrait-layer" alt="" />
        </span>
      </button>

      {isOpen &&
        createPortal(
          <div
            className="portrait-viewer"
            role="dialog"
            aria-modal="true"
            aria-label="Full-size portrait"
            onClick={() => setIsOpen(false)}
          >
            <button
              ref={closeRef}
              type="button"
              className="portrait-close"
              aria-label="Close portrait"
              onClick={(event) => {
                event.stopPropagation()
                setIsOpen(false)
              }}
            >
              &times;
            </button>
            <div className="portrait-viewer-stack">
              <PortraitLayers
                theme={theme}
                className="portrait-viewer-layer"
                alt="Portrait of Ace F. Dumandagan"
              />
            </div>
          </div>,
          document.body,
        )}
    </>
  )
}
