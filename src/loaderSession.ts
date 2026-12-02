const LOADER_SESSION_KEY = 'portfolio-loader-seen'

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Decides synchronously (before first paint) whether the loader should show. */
export function shouldShowLoader() {
  if (typeof window === 'undefined') return false
  if (prefersReducedMotion()) return false
  try {
    return window.sessionStorage.getItem(LOADER_SESSION_KEY) !== '1'
  } catch {
    return true
  }
}

export function markLoaderSeen() {
  try {
    window.sessionStorage.setItem(LOADER_SESSION_KEY, '1')
  } catch {
    // Storage can be blocked; the loader still works for this page view.
  }
}
