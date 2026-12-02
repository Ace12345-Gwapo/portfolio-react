import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import type { PillSize, SkillPill } from '../data/portfolio'
import { getTechIcon } from './techIcons'

interface MarqueeRowProps {
  pills: SkillPill[]
  tier: PillSize
  direction: 'left' | 'right'
  /** Seconds for one full loop. */
  duration: number
  paused: boolean
  ariaLabel: string
}

const MAX_SETS = 14

/**
 * One seamless marquee row. The item list is repeated into a "half" that is at
 * least as wide as the row, then the half is rendered twice inside a single
 * track. Translating the track by -50% loops forever with no visible seam.
 */
export default function MarqueeRow({
  pills,
  tier,
  direction,
  duration,
  paused,
  ariaLabel,
}: MarqueeRowProps) {
  const rowRef = useRef<HTMLDivElement>(null)
  const [sets, setSets] = useState(2)

  useEffect(() => {
    const row = rowRef.current
    if (!row || pills.length === 0) return

    const measure = () => {
      const track = row.querySelector<HTMLElement>('.tech-track')
      if (!track) return
      const perCopy = track.scrollWidth / (sets * 2)
      if (!perCopy || perCopy < 1) return
      const needed = Math.min(MAX_SETS, Math.max(2, Math.ceil(row.clientWidth / perCopy) + 1))
      if (needed > sets) setSets(needed)
    }

    const observer = new ResizeObserver(measure)
    observer.observe(row)
    measure()

    return () => observer.disconnect()
  }, [pills.length, sets])

  const half = Array.from({ length: sets }, () => pills).flat()
  const style = { '--marquee-duration': `${duration}s` } as CSSProperties

  return (
    <div
      ref={rowRef}
      className={`tech-marquee-row tech-row-${tier}`}
      data-direction={direction}
      tabIndex={0}
      role="group"
      aria-label={ariaLabel}
    >
      <div className={`tech-track${paused ? ' is-paused' : ''}`} style={style}>
        {[0, 1].map((copy) => (
          <div
            className="tech-half"
            key={copy}
            aria-hidden={copy === 1 ? true : undefined}
          >
            {half.map((pill, index) => {
              const Icon = getTechIcon(pill.label)
              return (
                <span
                  key={`${copy}-${pill.label}-${index}`}
                  className={`tech-chip tech-chip-${tier}`}
                >
                  {Icon && <Icon className="tech-chip-icon" aria-hidden="true" />}
                  <span className="tech-chip-label">{pill.label}</span>
                </span>
              )
            })}
          </div>
        ))}
      </div>
    </div>
  )
}
