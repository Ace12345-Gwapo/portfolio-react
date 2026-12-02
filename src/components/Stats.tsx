import { ExternalLink, FolderGit2, Layers, Target } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { motion } from 'motion/react'
import { portfolio } from '../data/portfolio'
import type { Accent } from '../data/portfolio'
import { useCountUp } from '../hooks/useCountUp'
import { revealContainer, revealItem } from '../motion/variants'
import FadeInSection from './FadeInSection'

interface StatCardProps {
  label: string
  value: number
  icon: LucideIcon
  accent: Accent
}

function StatCard({ label, value, icon: Icon, accent }: StatCardProps) {
  const { ref, value: count } = useCountUp<HTMLDivElement>(value)

  return (
    <motion.div
      ref={ref}
      className={`tile stat-card stat-card-${accent}`}
      variants={revealItem}
    >
      <span className="stat-icon">
        <Icon size={20} strokeWidth={2.2} aria-hidden="true" />
      </span>
      <span className="stat-value" aria-label={`${value} ${label.toLowerCase()}`}>
        <span className="stat-value-number" aria-hidden="true">
          {count}
        </span>
      </span>
      <span className="stat-label" aria-hidden="true">
        {label}
      </span>
    </motion.div>
  )
}

function Stats() {
  const { stats, build, technologies, projects } = portfolio
  const cards = [
    { label: 'Build focus areas', value: build.items.length, icon: Target, accent: 'pink' as Accent },
    {
      label: 'Technologies',
      value: technologies.pills.length,
      icon: Layers,
      accent: 'cyan' as Accent,
    },
    {
      label: 'Projects',
      value: projects.items.length,
      icon: FolderGit2,
      accent: 'violet' as Accent,
    },
    {
      label: 'Live links',
      value: projects.items.filter((project) => project.href).length,
      icon: ExternalLink,
      accent: 'lime' as Accent,
    },
  ]

  return (
    <FadeInSection id="stats">
      <div className="wrap">
        <motion.div className="head-row" variants={revealItem}>
          <span className="tag-mark tag-pink" />
          <h2>{stats.title}</h2>
        </motion.div>
        <motion.p className="lede" variants={revealItem}>
          {stats.lede}
        </motion.p>

        <motion.div className="stats-grid" variants={revealContainer}>
          {cards.map((card) => (
            <StatCard key={card.label} {...card} />
          ))}
        </motion.div>
      </div>
    </FadeInSection>
  )
}

export default Stats
