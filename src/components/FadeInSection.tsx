import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { revealContainer } from '../motion/variants'

interface FadeInSectionProps {
  id: string
  className?: string
  children: ReactNode
}

// Sections reveal once; reduced-motion users get the plain markup immediately.
export default function FadeInSection({ id, className = '', children }: FadeInSectionProps) {
  const reduceMotion = useReducedMotion()
  const classes = [className, 'fade-section'].filter(Boolean).join(' ')

  if (reduceMotion) {
    return (
      <section id={id} className={classes}>
        {children}
      </section>
    )
  }

  return (
    <motion.section
      id={id}
      className={classes}
      variants={revealContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
    >
      {children}
    </motion.section>
  )
}
