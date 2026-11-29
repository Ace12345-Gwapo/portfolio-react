// Hero section with the animated avatar frame and orbiting technology badges.

import { portfolio } from '../data/portfolio'
import FadeInSection from './FadeInSection'
import LiveClock from './LiveClock'
import ProfilePortrait from './ProfilePortrait'

function Hero() {
  const { hero } = portfolio

  return (
    <FadeInSection className="hero" id="home">
      <div className="wrap hero-grid">
        <div className="hero-intro">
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
        </div>

        <div className="hero-photo-tile">
          <LiveClock />
          {hero.orbitIcons.map((icon) => (
            <span key={icon.label} className={`orbit-icon ${icon.className}`}>
              {icon.label}
            </span>
          ))}
          <ProfilePortrait />
          <div className="photo-caption">{hero.caption}</div>
        </div>
      </div>
    </FadeInSection>
  )
}

export default Hero
