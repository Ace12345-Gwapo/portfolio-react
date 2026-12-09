import { useEffect, useState } from 'react'
import type { CSSProperties } from 'react'
import { portfolio } from '../data/portfolio'
import type { HudReadout, OrbitIcon } from '../data/portfolio'
import { useInViewActivity } from '../hooks/useInViewActivity'
import { usePageHidden } from '../hooks/usePageHidden'
import { useParallax } from '../hooks/useParallax'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { useTilt } from '../hooks/useTilt'
import FloatingChip from './FloatingChip'
import LiveClock from './LiveClock'
import { useSaveData } from '../hooks/useSaveData'
import ProfilePortrait from './ProfilePortrait'

function useTypewriter(words: string[], enabled: boolean, paused: boolean) {
  const [wordIndex, setWordIndex] = useState(0)
  const [text, setText] = useState(() => words[0] ?? '')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (!enabled || paused) return

    const word = words[wordIndex] ?? ''
    let timer: number

    if (!deleting && text === word) {
      timer = window.setTimeout(() => setDeleting(true), 1500)
    } else if (deleting && text === '') {
      timer = window.setTimeout(() => {
        setDeleting(false)
        setWordIndex((index) => (index + 1) % words.length)
      }, 0)
    } else {
      timer = window.setTimeout(
        () => {
          setText((current) =>
            deleting
              ? word.slice(0, Math.max(0, current.length - 1))
              : word.slice(0, current.length + 1),
          )
        },
        deleting ? 32 : 62,
      )
    }

    return () => window.clearTimeout(timer)
  }, [deleting, enabled, paused, text, wordIndex, words])

  return enabled ? text : (words[0] ?? '')
}

function HudStat({
  readout,
  className = '',
  align = 'start',
}: {
  readout: HudReadout
  className?: string
  align?: 'start' | 'end'
}) {
  return (
    <span
      className={`hud-readout${align === 'end' ? ' hud-readout-right' : ''} ${className}`.trim()}
      aria-hidden="true"
    >
      <span className="hud-key">{readout.label}</span>
      <span className="hud-value">{readout.value}</span>
    </span>
  )
}

const orbitLanes = ([1, 2] as const).map((lane) => {
  const chips = portfolio.hero.orbitIcons.filter((chip) => chip.orbit.lane === lane)
  return { lane, radius: chips[0]?.orbit.radius ?? 0, chips }
})

function orbitStyle(chip: OrbitIcon, index: number): CSSProperties {
  const { duration, phase } = chip.orbit
  const delay = -((phase / 360) * duration)

  return {
    '--orbit-duration': `${duration}s`,
    '--orbit-delay': `${delay}s`,
    '--orbit-phase': `${phase}deg`,
    '--orbit-glow': `var(--${chip.accent}-glow)`,
    '--enter-delay': `${180 + index * 80}ms`,
  } as CSSProperties
}

export default function HeroVisual() {
  const reduceMotion = usePrefersReducedMotion()
  const saveData = useSaveData()
  const staticMode = reduceMotion || saveData
  const { ref: viewRef, inView, hasEntered } = useInViewActivity<HTMLDivElement>({ threshold: 0.2 })
  const pageHidden = usePageHidden()
  const tilt = useTilt<HTMLDivElement>()
  const paused = !inView || pageHidden
  const parallaxRef = useParallax<HTMLDivElement>({ enabled: !staticMode && !paused })
  const { hud } = portfolio.hero
  const typedRole = useTypewriter(hud.roles, !staticMode, paused)

  const classes = [
    'hero-visual-card',
    paused ? 'is-paused' : '',
    hasEntered ? 'is-entered' : '',
    staticMode ? 'is-static' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div
      ref={tilt.ref}
      className={classes}
      onPointerMove={staticMode ? undefined : tilt.onPointerMove}
      onPointerLeave={tilt.onPointerLeave}
    >
      <span className="hero-visual-glare" aria-hidden="true" />
      <span className="hud-bracket hud-bracket-tl" aria-hidden="true" />
      <span className="hud-bracket hud-bracket-tr" aria-hidden="true" />
      <span className="hud-bracket hud-bracket-bl" aria-hidden="true" />
      <span className="hud-bracket hud-bracket-br" aria-hidden="true" />

      <div ref={viewRef} className="hero-parallax-layer">
        <div className="hud-zone hud-header hud-topbar">
          <HudStat readout={hud.status} className="hud-status" />
          <LiveClock />
          <HudStat readout={hud.node} className="hud-node" align="end" />
        </div>

        <div className="hud-zone hud-center">
          <div ref={parallaxRef} className="hero-stage">
            <div className="photo-parallax">
              <span className="photo-glow" aria-hidden="true" />
              <ProfilePortrait />
            </div>

            <div className="orbit-field" role="group" aria-label={hud.orbitLabel}>
              {orbitLanes.map((orbitLane) => (
                <div
                  key={orbitLane.lane}
                  className={`orbit-lane orbit-lane-${orbitLane.lane}`}
                  style={{ '--lane-size': `${orbitLane.radius * 2}cqw` } as CSSProperties}
                >
                  {orbitLane.chips.map((chip, index) => (
                    <div
                      key={chip.className}
                      className={`orbit${chip.orbit.direction === -1 ? ' is-reverse' : ''}`}
                      style={orbitStyle(chip, index)}
                    >
                      <div className="orbit-rotor">
                        <span className="orbit-trail" aria-hidden="true" />
                        <div className="orbit-counter">
                          <FloatingChip chip={chip} />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="hud-zone hud-footer hud-bottombar">
          <HudStat readout={hud.coordinates} className="hud-coord" />
          <p className="photo-caption" aria-label={`${hud.roleLabel}: ${hud.roles.join(', ')}`}>
            <span className="caption-label" aria-hidden="true">
              {hud.roleLabel}
            </span>
            <span className="caption-role" aria-hidden="true">
              {typedRole}
              <span className="caption-caret" />
            </span>
          </p>
          <HudStat readout={hud.scan} className="hud-scan" align="end" />
        </div>
      </div>
    </div>
  )
}
