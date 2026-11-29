import { BookOpen, FlaskConical, GraduationCap, Smartphone } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { motion } from 'motion/react'
import { portfolio } from '../data/portfolio'
import type { BuildIconName } from '../data/portfolio'
import { revealItem } from '../motion/variants'
import { useTilt } from '../hooks/useTilt'
import FadeInSection from './FadeInSection'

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
    <article
      ref={ref}
      className={`tile spotlight-card build-card ${item.className}`}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <span className={`swatch swatch-${item.accent}`}>
        <Icon size={16} strokeWidth={2.2} aria-hidden="true" />
      </span>
      <h3>{item.title}</h3>
      <p className={item.mutedOnDark ? 'muted-on-dark' : undefined}>{item.description}</p>
    </article>
  )
}

function WhatIBuild() {
  const { build } = portfolio

  return (
    <FadeInSection id="build">
      <div className="wrap">
        <motion.div className="head-row" variants={revealItem}>
          <span className="tag-mark tag-pink" />
          <h2>{build.title}</h2>
        </motion.div>
        <motion.p className="lede" variants={revealItem}>
          {build.lede}
        </motion.p>

        <motion.div className="build-grid" variants={revealItem}>
          {build.items.map((item) => (
            <BuildCard key={item.title} item={item} />
          ))}
        </motion.div>
      </div>
    </FadeInSection>
  )
}

export default WhatIBuild
