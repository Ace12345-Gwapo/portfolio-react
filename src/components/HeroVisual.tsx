import type { CSSProperties } from 'react'
import { portfolio } from '../data/portfolio'
import type { Accent, OrbitIconClass } from '../data/portfolio'
import { useInViewActivity } from '../hooks/useInViewActivity'
import { usePageHidden } from '../hooks/usePageHidden'
import { useParallax } from '../hooks/useParallax'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { useTilt } from '../hooks/useTilt'
import FloatingChip from './FloatingChip'
import type { FloatingChipData } from './FloatingChip'
import LiveClock from './LiveClock'
import ProfilePortrait from './ProfilePortrait'

interface ChipMotion {
  tip: string
  accent: Accent
  duration: number
  delay: number
  rise: number
  drift: number
}

const chipMeta: Record<OrbitIconClass, ChipMotion> = {
  html: { tip: 'HTML — structure', accent: 'pink', duration: 5.2, delay: 0, rise: 8, drift: 3 },
  css: { tip: 'CSS — styling', accent: 'violet', duration: 6.1, delay: 0.4, rise: 6, drift: -4 },
  js: { tip: 'JavaScript — behavior', accent: 'lime', duration: 4.4, delay: 0.8, rise: 9, drift: 2 },
  php: { tip: 'PHP — server logic', accent: 'cyan', duration: 5.7, delay: 1.2, rise: 7, drift: -3 },
  sql: { tip: 'SQL — data', accent: 'violet', duration: 6.6, delay: 0.6, rise: 6, drift: 4 },
  py: { tip: 'Python — scripting', accent: 'pink', duration: 4.9, delay: 1.6, rise: 10, drift: -2 },
}

interface Sparkle {
  top: string
  left: string
  delay: number
  duration: number
}

const sparkles: Sparkle[] = [
  { top: '14%', left: '24%', delay: 0, duration: 3.2 },
  { top: '22%', left: '78%', delay: 0.7, duration: 4.1 },
  { top: '46%', left: '14%', delay: 1.3, duration: 3.7 },
  { top: '40%', left: '86%', delay: 0.4, duration: 4.6 },
  { top: '72%', left: '22%', delay: 1.8, duration: 3.4 },
  { top: '66%', left: '74%', delay: 1.1, duration: 4.2 },
  { top: '84%', left: '52%', delay: 2.2, duration: 3.9 },
]

const chips: FloatingChipData[] = portfolio.hero.orbitIcons.map((icon, index) => {
  const motion = chipMeta[icon.className]
  return {
    label: icon.label,
    position: icon.className,
    tip: motion.tip,
    accent: motion.accent,
    duration: motion.duration,
    delay: motion.delay,
    rise: motion.rise,
    drift: motion.drift,
    enterDelay: 160 + index * 90,
  }
})

/**
 * Hero photo card: theme-aware portrait ring, floating tech chips, live clock,
 * tilt + glare, cursor parallax and decorative orbit rings. All continuous
 * motion pauses when the card is off screen or the tab is hidden.
 */
export default function HeroVisual() {
  const reduceMotion = usePrefersReducedMotion()
  const { ref: viewRef, inView, hasEntered } = useInViewActivity<HTMLDivElement>({ threshold: 0.2 })
  const pageHidden = usePageHidden()
  const tilt = useTilt<HTMLDivElement>()
  const paused = !inView || pageHidden
  const parallaxRef = useParallax<HTMLDivElement>({ enabled: !reduceMotion && !paused })

  const classes = [
    'hero-visual-card',
    paused ? 'is-paused' : '',
    hasEntered ? 'is-entered' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div
      ref={tilt.ref}
      className={classes}
      onPointerMove={tilt.onPointerMove}
      onPointerLeave={tilt.onPointerLeave}
    >
      <span className="hero-visual-glare" aria-hidden="true" />

      <div ref={viewRef} className="hero-parallax-layer">
        <div className="hero-clock-row">
          <LiveClock />
        </div>

        <div ref={parallaxRef} className="hero-stage">
          <span className="deco-ring deco-ring-a" aria-hidden="true" />
          <span className="deco-ring deco-ring-b" aria-hidden="true" />

          {sparkles.map((sparkle) => (
            <span
              key={`${sparkle.top}-${sparkle.left}`}
              className="spark"
              aria-hidden="true"
              style={
                {
                  top: sparkle.top,
                  left: sparkle.left,
                  '--tw-delay': `${sparkle.delay}s`,
                  '--tw-duration': `${sparkle.duration}s`,
                } as CSSProperties
              }
            />
          ))}

          <div className="photo-parallax">
            <span className="photo-glow" aria-hidden="true" />
            <ProfilePortrait />
          </div>

          {chips.map((chip) => (
            <FloatingChip key={chip.position} chip={chip} />
          ))}
        </div>

        <p className="photo-caption">{portfolio.hero.caption}</p>
      </div>
    </div>
  )
}
