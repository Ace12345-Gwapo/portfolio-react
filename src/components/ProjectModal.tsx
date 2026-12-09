import { useCallback, useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { ExternalLink, X } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { portfolio } from '../data/portfolio'
import type { Project } from '../data/portfolio'
import { useScrollLock } from '../hooks/useScrollLock'
import { useSound } from '../hooks/useSound'
import { GithubGlyph } from './BrandGlyphs'

interface ProjectModalProps {
  project: Project | null
  onClose: () => void
}

function CaseStudyBlock({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section className="case-study-block">
      <h4>{label}</h4>
      {children}
    </section>
  )
}

function ProjectModal({ project, onClose }: ProjectModalProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const wasOpenRef = useRef(false)
  const reduceMotion = useReducedMotion()
  const { play } = useSound()

  useScrollLock(Boolean(project))

  useEffect(() => {
    if (project && !wasOpenRef.current) play('open')
    wasOpenRef.current = Boolean(project)
  }, [project, play])

  const handleClose = useCallback(() => {
    play('close')
    onClose()
  }, [onClose, play])

  useEffect(() => {
    if (!project) return

    const previousFocus = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleClose()
        return
      }
      if (event.key !== 'Tab' || !panelRef.current) return

      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])',
      )
      if (!focusable.length) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      if (previousFocus && document.contains(previousFocus)) previousFocus.focus()
    }
  }, [project, handleClose])

  const githubHref =
    project?.githubUrl ??
    portfolio.contact.socials.find((social) => social.icon === 'github')?.href

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="project-modal"
          role="presentation"
          onClick={handleClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.2 }}
        >
          <motion.div
            ref={panelRef}
            className="project-modal-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            aria-describedby="project-modal-summary"
            onClick={(event) => event.stopPropagation()}
            initial={{ opacity: 0, y: reduceMotion ? 0 : 20, scale: reduceMotion ? 1 : 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: reduceMotion ? 0 : 12, scale: reduceMotion ? 1 : 0.98 }}
            transition={{ duration: reduceMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <button
              ref={closeRef}
              type="button"
              className="project-modal-close"
              aria-label="Close project details"
              onClick={handleClose}
              data-sound-ignore
            >
              <X size={20} aria-hidden="true" />
            </button>

            <div className={`project-modal-hero project-modal-hero-${project.accent}`}>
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
                <span className="project-modal-hero-fallback" aria-hidden="true">
                  {project.title
                    .split(' ')
                    .filter((word) => /^[A-Za-z0-9]/.test(word))
                    .slice(0, 3)
                    .map((word) => word[0])
                    .join('')}
                </span>
              )}
            </div>

            <div className="project-modal-heading">
              {project.badge && <span className="flagship-badge">{project.badge}</span>}
              {project.role && <span className="project-modal-role">{project.role}</span>}
            </div>
            <h3 id="project-modal-title">{project.title}</h3>
            <p id="project-modal-summary">{project.description}</p>

            {(project.liveUrl || githubHref) && (
              <div className="project-modal-actions">
                {project.liveUrl && (
                  <a
                    className="btn btn-primary project-modal-link"
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open live project <ExternalLink size={16} aria-hidden="true" />
                  </a>
                )}
                {githubHref && (
                  <a
                    className="btn btn-outline project-modal-link"
                    href={githubHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <GithubGlyph size={16} /> GitHub
                  </a>
                )}
              </div>
            )}

            <div className="project-case-study">
              {project.problem && (
                <CaseStudyBlock label="Problem">
                  <p>{project.problem}</p>
                </CaseStudyBlock>
              )}
              {project.solution && (
                <CaseStudyBlock label="Solution">
                  <p>{project.solution}</p>
                </CaseStudyBlock>
              )}
              {project.highlights?.length && (
                <CaseStudyBlock label="What I built">
                  <ul>
                    {project.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </CaseStudyBlock>
              )}
              <CaseStudyBlock label="Stack">
                <div className="tech-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tech-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </CaseStudyBlock>
              {project.learned && (
                <CaseStudyBlock label="What I learned">
                  <p>{project.learned}</p>
                </CaseStudyBlock>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default ProjectModal
