import { useCallback, useEffect, useMemo, useState } from 'react'
import { AnimatePresence, LayoutGroup, motion } from 'motion/react'
import { portfolio } from '../data/portfolio'
import type { Project, ProjectFilterId } from '../data/portfolio'
import { revealItem } from '../motion/variants'
import { PROJECT_FILTER_EVENT } from '../projectFilter'
import FadeInSection from './FadeInSection'
import ProjectCard from './ProjectCard'
import ProjectModal from './ProjectModal'

function Projects() {
  const { projects } = portfolio
  const [activeFilter, setActiveFilter] = useState<ProjectFilterId>('all')
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const closeModal = useCallback(() => setSelectedProject(null), [])

  useEffect(() => {
    const handleFilterRequest = (event: Event) => {
      const filter = (event as CustomEvent<ProjectFilterId>).detail
      if (projects.filters.some((item) => item.id === filter)) {
        setActiveFilter(filter)
      }
    }

    window.addEventListener(PROJECT_FILTER_EVENT, handleFilterRequest)
    return () => window.removeEventListener(PROJECT_FILTER_EVENT, handleFilterRequest)
  }, [projects.filters])

  const visibleProjects = useMemo(
    () =>
      activeFilter === 'all'
        ? projects.items
        : projects.items.filter((project) => project.category === activeFilter),
    [activeFilter, projects.items],
  )
  const activeFilterLabel =
    projects.filters.find((filter) => filter.id === activeFilter)?.label ?? 'All'

  return (
    <FadeInSection id="projects">
      <div className="wrap">
        <motion.div className="head-row" variants={revealItem}>
          <span className="tag-mark tag-cyan" />
          <h2>{projects.title}</h2>
        </motion.div>
        <motion.p className="lede" variants={revealItem}>
          {projects.lede}
        </motion.p>

        <LayoutGroup id="project-filters">
          <motion.div
            className="project-filters"
            role="group"
            aria-label="Filter projects"
            variants={revealItem}
          >
            {projects.filters.map((filter) => (
              <button
                key={filter.id}
                type="button"
                className={activeFilter === filter.id ? 'active' : undefined}
                aria-pressed={activeFilter === filter.id}
                onClick={() => setActiveFilter(filter.id)}
              >
                {activeFilter === filter.id && (
                  <motion.span
                    layoutId="project-filter-active"
                    className="filter-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="filter-label">{filter.label}</span>
              </button>
            ))}
          </motion.div>
        </LayoutGroup>

        <p className="sr-only" role="status" aria-live="polite">
          {`Showing ${visibleProjects.length} ${visibleProjects.length === 1 ? 'project' : 'projects'} in ${activeFilterLabel}.`}
        </p>

        <motion.div className="project-grid" layout variants={revealItem}>
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project) => (
              <ProjectCard key={project.title} project={project} onOpen={setSelectedProject} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProjectModal project={selectedProject} onClose={closeModal} />
    </FadeInSection>
  )
}

export default Projects
