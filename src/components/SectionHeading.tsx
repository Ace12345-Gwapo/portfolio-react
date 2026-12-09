import { motion } from 'motion/react'
import type { Accent } from '../data/portfolio'
import { revealItem } from '../motion/variants'

interface SectionHeadingProps {
  accent: Accent
  eyebrow: string
  title: string
  highlight?: string
  lede?: string
  animate?: boolean
  ledeClassName?: string
}

function HighlightedTitle({ title, highlight }: { title: string; highlight?: string }) {
  if (!highlight) return title

  const index = title.toLowerCase().indexOf(highlight.toLowerCase())
  if (index === -1) return title

  return (
    <>
      {title.slice(0, index)}
      <span className="title-glow">{title.slice(index, index + highlight.length)}</span>
      {title.slice(index + highlight.length)}
    </>
  )
}

function HeadingContent({
  accent,
  eyebrow,
  title,
  highlight,
}: Pick<SectionHeadingProps, 'accent' | 'eyebrow' | 'title' | 'highlight'>) {
  return (
    <>
      <span className={`tag-mark tag-${accent}`} aria-hidden="true" />
      <div className="head-copy">
        <span className="section-eyebrow">{eyebrow}</span>
        <h2>
          <HighlightedTitle title={title} highlight={highlight} />
        </h2>
      </div>
    </>
  )
}

export default function SectionHeading({
  accent,
  eyebrow,
  title,
  highlight,
  lede,
  animate = true,
  ledeClassName = '',
}: SectionHeadingProps) {
  const heading = (
    <HeadingContent accent={accent} eyebrow={eyebrow} title={title} highlight={highlight} />
  )
  const ledeClasses = ['lede', ledeClassName].filter(Boolean).join(' ')

  if (!animate) {
    return (
      <>
        <div className="head-row">{heading}</div>
        {lede && <p className={ledeClasses}>{lede}</p>}
      </>
    )
  }

  return (
    <>
      <motion.div className="head-row" variants={revealItem}>
        {heading}
      </motion.div>
      {lede && (
        <motion.p className={ledeClasses} variants={revealItem}>
          {lede}
        </motion.p>
      )}
    </>
  )
}
