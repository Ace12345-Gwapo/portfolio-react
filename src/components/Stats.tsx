import { useEffect, useRef } from 'react'
import { ExternalLink, FolderGit2, Layers, Target } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from 'motion/react'
import { portfolio } from '../data/portfolio'
import type { Accent } from '../data/portfolio'
import { revealItem } from '../motion/variants'
import FadeInSection from './FadeInSection'

interface StatCardProps {
  label: string
  value: number
  icon: LucideIcon
  accent: Accent
}

function StatCard({ label, value, icon: Icon, accent }: StatCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })
  const reduceMotion = useReducedMotion()
  const count = useMotionValue(reduceMotion ? value : 0)
  const roundedCount = useTransform(count, (latest) => Math.round(latest))

  useEffect(() => {
    if (reduceMotion) {
      count.set(value)
      return
    }
    if (!inView) return

    const controls = animate(count, value, {
      duration: 1.1,
      ease: 'easeOut',
    })
    return () => controls.stop()
  }, [count, inView, reduceMotion, value])

  return (
    <div ref={ref} className={`tile stat-card stat-card-${accent}`}>
      <span className="stat-icon">
        <Icon size={20} strokeWidth={2.2} aria-hidden="true" />
      </span>
      <motion.span className="stat-value">{roundedCount}</motion.span>
      <span className="stat-label">{label}</span>
    </div>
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

        <motion.div className="stats-grid" variants={revealItem}>
          {cards.map((card) => (
            <StatCard key={card.label} {...card} />
          ))}
        </motion.div>
      </div>
    </FadeInSection>
  )
}

export default Stats
