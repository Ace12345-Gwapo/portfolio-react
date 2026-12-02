import { useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { motion } from 'motion/react'
import { portfolio } from '../data/portfolio'
import type { PillSize } from '../data/portfolio'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { useSpotlight } from '../hooks/useSpotlight'
import { revealItem } from '../motion/variants'
import MarqueeRow from './MarqueeRow'
import { getTechIcon } from './techIcons'

interface TechTier {
  tier: PillSize
  label: string
  direction: 'left' | 'right'
  duration: number
}

const tiers: TechTier[] = [
  { tier: 'core', label: 'Most used', direction: 'left', duration: 38 },
  { tier: 'mid', label: 'Often used', direction: 'right', duration: 52 },
  { tier: 'light', label: 'Also used', direction: 'left', duration: 68 },
]

/**
 * "Technologies I work with" card: three seamless marquee rows grouped by the
 * existing usage tiers, a pause control, a cursor spotlight and a slowly moving
 * gradient border. Reduced-motion users get a static wrapped list instead.
 */
export default function TechMarquee() {
  const { technologies } = portfolio
  const [paused, setPaused] = useState(false)
  const reduceMotion = usePrefersReducedMotion()
  const cardRef = useSpotlight<HTMLDivElement>()

  const rows = tiers.map((tier) => ({
    ...tier,
    pills: technologies.pills.filter((pill) => pill.size === tier.tier),
  }))

  return (
    <motion.div ref={cardRef} className="tile tech-card" variants={revealItem}>
      <span className="tech-card-border" aria-hidden="true" />
      <span className="tech-spotlight" aria-hidden="true" />

      <div className="tech-card-inner">
        <div className="head-row">
          <span className="tag-mark tag-violet" />
          <h2>{technologies.title}</h2>
        </div>
        <p className="lede lede-flush">{technologies.lede}</p>

        {!reduceMotion && (
          <div className="tech-toolbar">
            <button
              type="button"
              className="tech-pause-btn"
              aria-pressed={paused}
              onClick={() => setPaused((value) => !value)}
            >
              {paused ? (
                <Play size={14} aria-hidden="true" />
              ) : (
                <Pause size={14} aria-hidden="true" />
              )}
              <span>{paused ? 'Resume motion' : 'Pause motion'}</span>
            </button>
          </div>
        )}

        {reduceMotion ? (
          <div className="tech-static">
            {rows.map((row) => (
              <div className="tech-static-tier" key={row.tier}>
                <span className={`tech-static-label tech-chip-${row.tier}`}>{row.label}</span>
                <ul className="tech-static-list">
                  {row.pills.map((pill) => {
                    const Icon = getTechIcon(pill.label)
                    return (
                      <li key={pill.label} className={`tech-chip tech-chip-${row.tier}`}>
                        {Icon && <Icon className="tech-chip-icon" aria-hidden="true" />}
                        <span className="tech-chip-label">{pill.label}</span>
                      </li>
                    )
                  })}
                </ul>
              </div>
            ))}
          </div>
        ) : (
          <div className="tech-marquee-stack">
            {rows.map((row) => (
              <MarqueeRow
                key={row.tier}
                pills={row.pills}
                tier={row.tier}
                direction={row.direction}
                duration={row.duration}
                paused={paused}
                ariaLabel={`${row.label} technologies`}
              />
            ))}
          </div>
        )}
      </div>

      <ul className="sr-only">
        {technologies.pills.map((pill) => (
          <li key={pill.label}>{pill.label}</li>
        ))}
      </ul>
    </motion.div>
  )
}
