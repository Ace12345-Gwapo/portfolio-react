import { BookOpen, FlaskConical, GraduationCap, Smartphone } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { motion } from 'motion/react'
import { portfolio } from '../data/portfolio'
import type { BuildIconName } from '../data/portfolio'
import { revealItem } from '../motion/variants'
import { useTilt } from '../hooks/useTilt'
import FadeInSection from './FadeInSection'
import SectionHeading from './SectionHeading'

const buildIcons: Record<BuildIconName, LucideIcon> = {
  campus: GraduationCap,
  mobile: Smartphone,
  learning: BookOpen,
  practice: FlaskConical,
}

function BuildCard({ item }: { item: (typeof portfolio.build.items)[number] }) {
  const { ref, onPointerMove, onPointerLeave } = useTilt<HTMLElement>()
  const Icon = buildIcons[item.icon]

  return (
    <motion.article
      ref={ref}
      className={`tile spotlight-card build-card ${item.className}`}
      variants={revealItem}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <span className={`swatch swatch-${item.accent}`}>
        <Icon size={22} strokeWidth={2.1} aria-hidden="true" />
      </span>
      <h3>{item.title}</h3>
      <p className={item.mutedOnDark ? 'muted-on-dark' : undefined}>{item.description}</p>
      <span className="build-highlight">{item.highlight}</span>
    </motion.article>
  )
}

function WhatIBuild() {
  const { build } = portfolio

  return (
    <FadeInSection id="build">
      <div className="wrap">
        <SectionHeading
          accent="pink"
          eyebrow={build.eyebrow}
          title={build.title}
          highlight={build.highlight}
          lede={build.lede}
        />

        <div className="build-grid">
          {build.items.map((item) => (
            <BuildCard key={item.title} item={item} />
          ))}
        </div>
      </div>
    </FadeInSection>
  )
}

export default WhatIBuild
