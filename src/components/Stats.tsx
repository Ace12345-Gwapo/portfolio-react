import { ExternalLink, FolderGit2, Layers, Target } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { motion } from 'motion/react'
import { portfolio } from '../data/portfolio'
import type { Accent } from '../data/portfolio'
import type { StatLabel } from '../data/portfolio'
import { useCountUp } from '../hooks/useCountUp'
import { revealContainer, revealItem } from '../motion/variants'
import FadeInSection from './FadeInSection'
import SectionHeading from './SectionHeading'

interface StatCardProps {
  label: StatLabel
  value: number
  icon: LucideIcon
  accent: Accent
}

function StatCard({ label, value, icon: Icon, accent }: StatCardProps) {
  const { ref, value: count } = useCountUp<HTMLDivElement>(value)
  const accessibleLabel = value === 1 ? label.singular : label.plural

  return (
    <motion.div
      ref={ref}
      className={`tile stat-card stat-card-${accent}`}
      variants={revealItem}
    >
      <span className="stat-icon">
        <Icon size={20} strokeWidth={2.2} aria-hidden="true" />
      </span>
      <span className="stat-value" aria-label={`${value} ${accessibleLabel.toLowerCase()}`}>
        <span className="stat-value-number" aria-hidden="true">
          {count}
        </span>
      </span>
      <span className="stat-label" aria-hidden="true">
        {accessibleLabel}
      </span>
    </motion.div>
  )
}

function Stats() {
  const { stats, build, technologies, projects } = portfolio
  const cards = [
    {
      label: stats.labels.build,
      value: build.items.length,
      icon: Target,
      accent: 'pink' as Accent,
    },
    {
      label: stats.labels.technologies,
      value: technologies.pills.length,
      icon: Layers,
      accent: 'cyan' as Accent,
    },
    {
      label: stats.labels.projects,
      value: projects.items.length,
      icon: FolderGit2,
      accent: 'violet' as Accent,
    },
    {
      label: stats.labels.liveLinks,
      value: projects.items.filter((project) => project.liveUrl).length,
      icon: ExternalLink,
      accent: 'lime' as Accent,
    },
  ]

  return (
    <FadeInSection id="stats">
      <div className="wrap">
        <SectionHeading
          accent="pink"
          eyebrow={stats.eyebrow}
          title={stats.title}
          highlight={stats.highlight}
          lede={stats.lede}
        />

        <motion.div className="stats-grid" variants={revealContainer}>
          {cards.map((card) => (
            <StatCard key={card.label.plural} {...card} />
          ))}
        </motion.div>
      </div>
    </FadeInSection>
  )
}

export default Stats
