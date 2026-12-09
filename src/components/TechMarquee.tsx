import { motion } from 'motion/react'
import { portfolio } from '../data/portfolio'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { useSaveData } from '../hooks/useSaveData'
import { useSpotlight } from '../hooks/useSpotlight'
import { revealItem } from '../motion/variants'
import MarqueeRow from './MarqueeRow'
import SectionHeading from './SectionHeading'
import { getTechIcon } from './techIcons'

/**
 * "Technologies I work with" card: marquee rows grouped by discipline, a cursor
 * spotlight, and a slowly moving gradient border. Rows pause on hover/focus;
 * reduced-motion and Save-Data users get a static wrapped list.
 */
export default function TechMarquee() {
  const { technologies } = portfolio
  const reduceMotion = usePrefersReducedMotion()
  const saveData = useSaveData()
  const staticMode = reduceMotion || saveData
  const cardRef = useSpotlight<HTMLDivElement>()

  const rows = technologies.groups.map((group) => ({
    ...group,
    pills: technologies.pills.filter((pill) => pill.category === group.id),
  }))

  return (
    <motion.div
      ref={cardRef}
      className="tile tech-card"
      variants={revealItem}
      data-static={staticMode ? 'true' : undefined}
    >
      <span className="tech-card-border" aria-hidden="true" />
      <span className="tech-spotlight" aria-hidden="true" />

      <div className="tech-card-inner">
        <SectionHeading
          accent="violet"
          eyebrow={technologies.eyebrow}
          title={technologies.title}
          highlight={technologies.highlight}
          lede={technologies.lede}
          animate={false}
          ledeClassName="lede-flush"
        />

        {staticMode ? (
          <div className="tech-static">
            {rows.map((row) => (
              <div className="tech-static-tier" key={row.id}>
                <span className="tech-static-label">{row.label}</span>
                <ul className="tech-static-list">
                  {row.pills.map((pill) => {
                    const Icon = getTechIcon(pill.label)
                    return (
                      <li key={pill.label} className={`tech-chip tech-chip-${pill.size}`}>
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
              <div className="tech-marquee-group" key={row.id}>
                <span className="tech-row-label">{row.label}</span>
                <MarqueeRow
                  pills={row.pills}
                  direction={row.direction}
                  duration={row.duration}
                  ariaLabel={`${row.label} technologies`}
                />
              </div>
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
