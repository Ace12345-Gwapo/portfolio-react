import { motion } from 'motion/react'
import { portfolio } from '../data/portfolio'
import type { SkillPill } from '../data/portfolio'
import { revealItem } from '../motion/variants'
import FadeInSection from './FadeInSection'

function Technologies() {
  const { technologies } = portfolio
  const rows: SkillPill[][] = [
    technologies.pills.filter((pill) => pill.size === 'core'),
    technologies.pills.filter((pill) => pill.size === 'mid'),
    technologies.pills.filter((pill) => pill.size === 'light'),
  ]

  return (
    <FadeInSection id="skills">
      <div className="wrap">
        <motion.div className="tile skills-tile" variants={revealItem}>
          <div className="head-row">
            <span className="tag-mark tag-violet" />
            <h2>{technologies.title}</h2>
          </div>
          <p className="lede lede-flush">{technologies.lede}</p>
          <div className="marquee-stack" aria-label={technologies.title}>
            {rows.map((row, rowIndex) => (
              <div className="marquee-row" key={rowIndex}>
                <div className="marquee-track">
                  {[...row, ...row].map((pill, index) => (
                    <span
                      key={`${pill.label}-${index}`}
                      className={`pill ${pill.size}`}
                      aria-hidden={index >= row.length}
                    >
                      {pill.label}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </FadeInSection>
  )
}

export default Technologies
