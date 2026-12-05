import type { ProjectFilterId } from './data/portfolio'

export const PROJECT_FILTER_EVENT = 'portfolio:project-filter'

// Lets navigation links apply a project filter before the anchor scrolls.
export function requestProjectFilter(filter: ProjectFilterId) {
  window.dispatchEvent(new CustomEvent(PROJECT_FILTER_EVENT, { detail: filter }))
}
