import { ArrowUpRight } from 'lucide-react'
import { motion } from 'motion/react'
import type { Project } from '../data/portfolio'
import { useTilt } from '../hooks/useTilt'

interface ProjectCardProps {
  project: Project
  onOpen: (project: Project) => void
}

function ProjectCard({ project, onOpen }: ProjectCardProps) {
  const { ref, onPointerMove, onPointerLeave, reduceMotion } = useTilt<HTMLElement>()

  return (
    <motion.article
      ref={ref}
      layout
      className={`tile spotlight-card project-card ${project.variant}`}
      role="button"
      tabIndex={0}
      aria-label={`View details for ${project.title}`}
      data-sound-ignore
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.25, ease: [0.22, 1, 0.36, 1] }}
      onClick={() => onOpen(project)}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          onOpen(project)
        }
      }}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      {project.badge && <span className="flagship-badge">{project.badge}</span>}
      <div className="project-body">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="tech-tags">
          {project.tags.map((tag) => (
            <span key={tag} className="tech-tag">
              {tag}
            </span>
          ))}
        </div>
        {project.href && (
          <span className="project-link-hint">
            View live project <ArrowUpRight size={15} aria-hidden="true" />
          </span>
        )}
      </div>
    </motion.article>
  )
}

export default ProjectCard
