import { motion } from 'motion/react'
import { portfolio } from '../data/portfolio'
import { revealItem } from '../motion/variants'
import FadeInSection from './FadeInSection'
import SectionHeading from './SectionHeading'

function About() {
  const { about } = portfolio

  return (
    <FadeInSection id="about">
      <div className="wrap">
        <SectionHeading
          accent="violet"
          eyebrow={about.eyebrow}
          title={about.title}
          highlight={about.highlight}
          lede={about.lede}
        />

        <motion.div className="tile about-card" variants={revealItem}>
          <div className="about-copy">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <dl className="about-facts">
            {about.facts.map((fact) => (
              <div key={fact.label} className="about-fact">
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </div>
    </FadeInSection>
  )
}

export default About
