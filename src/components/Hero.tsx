// Hero section with the animated avatar frame and orbiting technology badges.

import { motion } from 'motion/react'
import { portfolio } from '../data/portfolio'
import { revealItem } from '../motion/variants'
import FadeInSection from './FadeInSection'
import HeroVisual from './HeroVisual'

function Hero() {
  const { hero } = portfolio

  return (
    <FadeInSection className="hero" id="home">
      <div className="wrap hero-grid">
        <motion.div className="hero-intro" variants={revealItem}>
          <span className="eyebrow-glow">{hero.eyebrow}</span>
          <h1>
            {hero.headingStart}
            <span className="glow-word">{hero.glowWord}</span>
            {hero.headingEnd}
          </h1>
          <p>{hero.description}</p>
          <div className="hero-ctas">
            <a href={hero.primaryCta.href} className="btn btn-primary">
              {hero.primaryCta.label}
            </a>
            <a href={hero.secondaryCta.href} className="btn btn-outline">
              {hero.secondaryCta.label}
            </a>
          </div>
        </motion.div>

        <motion.div className="hero-photo-wrap" variants={revealItem}>
          <HeroVisual />
        </motion.div>
      </div>
    </FadeInSection>
  )
}

export default Hero
