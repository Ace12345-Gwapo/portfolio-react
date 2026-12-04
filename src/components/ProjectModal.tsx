import { useCallback, useEffect, useRef } from 'react'
import { ExternalLink, X } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import type { Project } from '../data/portfolio'
import { useScrollLock } from '../hooks/useScrollLock'
import { useSound } from '../hooks/useSound'

interface ProjectModalProps {
  project: Project | null
  onClose: () => void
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

            {project.badge && <span className="flagship-badge">{project.badge}</span>}
            <h3 id="project-modal-title">{project.title}</h3>
            <p>{project.description}</p>
            <div className="tech-tags">
              {project.tags.map((tag) => (
                <span key={tag} className="tech-tag">
                  {tag}
                </span>
              ))}
            </div>

            {project.href ? (
              <a
                className="btn btn-primary project-modal-link"
                href={project.href}
                target="_blank"
                rel="noreferrer"
              >
                Open live project <ExternalLink size={16} aria-hidden="true" />
              </a>
            ) : (
              <span className="project-modal-note">No public link provided.</span>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default ProjectModal
