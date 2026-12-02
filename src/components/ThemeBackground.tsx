import type { CSSProperties } from 'react'
import spaceBg from '../assets/space-bg.webp'
import spaceBgSm from '../assets/space-bg-sm.webp'
import { usePageHidden } from '../hooks/usePageHidden'
import { useParallaxScroll } from '../hooks/useParallaxScroll'
import './ThemeBackground.css'

/**
 * Single fixed backdrop for the whole site. The dark space photo and the light
 * aurora live in the same container and crossfade through the html data-theme
 * attribute, so switching themes never swaps or remounts the backdrop.
 */
export default function ThemeBackground() {
  const scrollY = useParallaxScroll()
  const pageHidden = usePageHidden()
  const darkStyle = { '--bg-scroll-dark': `${scrollY * 0.04}px` } as CSSProperties
  const lightStyle = { '--bg-scroll-light': `${scrollY * 0.02}px` } as CSSProperties

  return (
    <div className={`theme-background${pageHidden ? ' is-paused' : ''}`} aria-hidden="true">
      <div className="theme-layer theme-layer-dark" style={darkStyle}>
        <div className="space-parallax">
          <picture className="space-photo">
            <source media="(max-width: 700px)" srcSet={spaceBgSm} />
            <img src={spaceBg} alt="" decoding="async" />
          </picture>
          <span className="space-shade" />
        </div>
        <div className="theme-grid theme-grid-dark" />
      </div>

      <div className="theme-layer theme-layer-light" style={lightStyle}>
        <div className="light-parallax">
          <div className="aurora">
            <span className="aurora-blob aurora-blob-1" />
            <span className="aurora-blob aurora-blob-2" />
            <span className="aurora-blob aurora-blob-3" />
            <span className="aurora-blob aurora-blob-4" />
          </div>
          <div className="theme-grid theme-grid-light" />
        </div>
      </div>

      <div className="theme-grain" />
    </div>
  )
}
