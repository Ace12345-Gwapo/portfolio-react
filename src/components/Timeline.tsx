import { BriefcaseBusiness, FileText, FolderGit2, GraduationCap } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { motion } from 'motion/react'
import { portfolio } from '../data/portfolio'
import type { TimelineIconName, TimelineItem } from '../data/portfolio'
import { revealItem } from '../motion/variants'
import { useTilt } from '../hooks/useTilt'
import FadeInSection from './FadeInSection'

const timelineIcons: Record<TimelineIconName, LucideIcon> = {
  current: GraduationCap,
  projects: FolderGit2,
  opportunities: BriefcaseBusiness,
}

function TimelineCard({ item }: { item: TimelineItem }) {
  const { ref, onPointerMove, onPointerLeave } = useTilt<HTMLElement>()
  const Icon = timelineIcons[item.icon]

  return (
    <article
      ref={ref}
      className="tile spotlight-card timeline-card"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <span className={`timeline-icon timeline-icon-${item.accent}`}>
        <Icon size={20} strokeWidth={2.2} aria-hidden="true" />
      </span>
      <h3>{item.title}</h3>
      <p>{item.text}</p>
    </article>
  )
}

function Timeline() {
  const { timeline, resume } = portfolio

  return (
    <FadeInSection id="journey">
      <div className="wrap">
        <motion.div className="head-row" variants={revealItem}>
          <span className="tag-mark tag-lime" />
          <h2>{timeline.title}</h2>
        </motion.div>
        <motion.p className="lede" variants={revealItem}>
          {timeline.lede}
        </motion.p>

        <motion.div className="timeline-grid" variants={revealItem}>
          {timeline.items.map((item) => (
            <TimelineCard key={item.title} item={item} />
          ))}
        </motion.div>

        <motion.div className="tile resume-tile" variants={revealItem}>
          <FileText size={24} aria-hidden="true" />
          <div>
            <h3>{resume.label}</h3>
            <p>{resume.placeholderLabel}</p>
          </div>
        </motion.div>
      </div>
    </FadeInSection>
  )
}

export default Timeline
