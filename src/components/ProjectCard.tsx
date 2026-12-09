import { ArrowUpRight } from 'lucide-react'
import { motion } from 'motion/react'
import { portfolio } from '../data/portfolio'
import type { Project } from '../data/portfolio'
import { useTilt } from '../hooks/useTilt'
import { revealItem } from '../motion/variants'
import { GithubGlyph } from './BrandGlyphs'

interface ProjectCardProps {
  project: Project
  onOpen: (project: Project) => void
}

function getInitials(title: string) {
  return title
    .split(' ')
    .filter((word) => /^[A-Za-z0-9]/.test(word))
    .slice(0, 3)
    .map((word) => word[0])
    .join('')
    .toUpperCase()
}

function ProjectCard({ project, onOpen }: ProjectCardProps) {
  const { ref, onPointerMove, onPointerLeave, reduceMotion } = useTilt<HTMLElement>()
  const githubHref =
    project.githubUrl ?? portfolio.contact.socials.find((social) => social.icon === 'github')?.href
  const cardClasses = [
    'tile',
    'spotlight-card',
    'project-card',
    `project-card-${project.accent}`,
    project.featured ? 'is-featured' : '',
  ]
    .filter(Boolean)
    .join(' ')

  const openProject = () => onOpen(project)

  return (
    <motion.article
      ref={ref}
      layout
      className={cardClasses}
      data-sound-ignore
      variants={revealItem}
      initial={reduceMotion ? false : 'hidden'}
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      exit={{ opacity: 0, y: reduceMotion ? 0 : 12, transition: { duration: 0.2 } }}
      onClick={openProject}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <div className={`project-thumb project-thumb-${project.accent}`}>
        {project.image ? (
          <img
            src={project.image.src}
            alt={project.image.alt}
            width={project.image.width}
            height={project.image.height}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <span className="project-thumb-fallback" aria-hidden="true">
            <span className="project-thumb-grid" />
            <strong>{getInitials(project.title)}</strong>
            <small>{project.category}</small>
          </span>
        )}
        <span className="project-thumb-glow" aria-hidden="true" />
      </div>

      <div className="project-body">
        {project.badge && <span className="flagship-badge">{project.badge}</span>}
        <h3>
          <button type="button" className="project-open" onClick={(event) => {
            event.stopPropagation()
            openProject()
          }}>
            {project.title}
          </button>
        </h3>
        <p>{project.description}</p>

        <div className="tech-tags">
          {project.tags.map((tag) => (
            <span key={tag} className="tech-tag">
              {tag}
            </span>
          ))}
        </div>

        <div className="project-card-footer">
          <span className="project-link-hint">
            View case study <ArrowUpRight size={15} aria-hidden="true" />
          </span>

          <div className="project-actions" aria-label={`${project.title} links`}>
            {githubHref && (
              <a
                className="project-action"
                href={githubHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open GitHub profile for ${project.title} (opens in a new tab)`}
                onClick={(event) => event.stopPropagation()}
              >
                <GithubGlyph size={16} />
              </a>
            )}
            {project.liveUrl && (
              <a
                className="project-action project-action-live"
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open live demo of ${project.title} (opens in a new tab)`}
                onClick={(event) => event.stopPropagation()}
              >
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  )
}

export default ProjectCard
