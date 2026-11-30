import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import darkPortrait from '../assets/Neon Faith and Focus Workspace.png'
import lightPortrait from '../assets/Royal White Aesthetic Workspace Portrait.png'
import type { Theme } from '../context/themeContext'
import { useScrollLock } from '../hooks/useScrollLock'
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
        width={1254}
        height={1254}
        decoding="async"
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
            ref={panelRef}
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
