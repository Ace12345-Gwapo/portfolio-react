// Sticky navigation: floating pill, animated active state, dropdown, and full-screen mobile menu.

import { useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from 'motion/react'
import type { NavLink } from '../data/portfolio'
import { portfolio } from '../data/portfolio'
import { useActiveSection } from '../hooks/useActiveSection'
import { useScrollLock } from '../hooks/useScrollLock'
import { requestProjectFilter } from '../projectFilter'
import SoundToggle from './SoundToggle'
import ThemeToggle from './ThemeToggle'

interface NavAnchorProps {
  link: NavLink
  onNavigate: () => void
  isActive?: boolean
  layoutId?: string
}

function NavAnchor({ link, onNavigate, isActive = false, layoutId = 'nav-active' }: NavAnchorProps) {
  const handleClick = () => {
    if (link.projectFilter) requestProjectFilter(link.projectFilter)
    onNavigate()
  }

  return (
    <a
      href={link.href}
      onClick={handleClick}
      className={isActive ? 'active' : undefined}
      aria-current={isActive ? 'location' : undefined}
    >
      {isActive && (
        <motion.span
          layoutId={layoutId}
          className="nav-active-pill"
          transition={{ type: 'spring', stiffness: 420, damping: 34 }}
        />
      )}
      <span className="nav-link-label">{link.label}</span>
    </a>
  )
}

function Navbar() {
  const { navbar } = portfolio
  const activeSection = useActiveSection()
  const reduceMotion = useReducedMotion()
  const { scrollY } = useScroll()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const menuToggleRef = useRef<HTMLButtonElement>(null)
  const mobilePanelRef = useRef<HTMLDivElement>(null)

  useScrollLock(isMobileOpen)

  useMotionValueEvent(scrollY, 'change', (value) => {
    setIsScrolled(value > 40)
  })

  const closeMenus = () => {
    setIsDropdownOpen(false)
    setIsMobileOpen(false)
  }

  // Close the dropdown on outside click or Escape.
  useEffect(() => {
    if (!isDropdownOpen) return

    const closeOnOutsideClick = (event: PointerEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false)
      }
    }
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsDropdownOpen(false)
    }

    document.addEventListener('pointerdown', closeOnOutsideClick)
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsideClick)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [isDropdownOpen])

  // The full-screen menu locks scrolling and closes on Escape.
  useEffect(() => {
    if (!isMobileOpen) return

    const previousFocus = document.activeElement as HTMLElement | null
    mobilePanelRef.current?.querySelector<HTMLElement>('a[href]')?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMobileOpen(false)
        return
      }
      if (event.key !== 'Tab' || !mobilePanelRef.current) return

      const focusable = mobilePanelRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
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
      previousFocus?.focus()
    }
  }, [isMobileOpen])

  return (
    <header>
      <div className="wrap">
        <LayoutGroup id="site-nav">
          <motion.nav
            aria-label="Primary navigation"
            className={isScrolled ? 'is-scrolled' : undefined}
            animate={reduceMotion ? undefined : { scale: isScrolled ? 0.97 : 1, y: isScrolled ? -2 : 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: 'top center' }}
          >
            <a className="logo" href="#home" onClick={closeMenus}>
              <span className="logo-mark">AFD</span>
              <span className="logo-name">Ace F. Dumandagan</span>
            </a>

            <button
              ref={menuToggleRef}
              type="button"
              className={`menu-toggle ${isMobileOpen ? 'open' : ''}`}
              aria-label={isMobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMobileOpen}
              aria-controls="mobile-navigation"
              onClick={() => setIsMobileOpen((open) => !open)}
            >
              <span />
              <span />
              <span />
            </button>

            <div id="primary-navigation" className="nav-links">
              {navbar.primaryLinks.map((link) => (
                <NavAnchor
                  key={link.label}
                  link={link}
                  onNavigate={closeMenus}
                  isActive={link.href === `#${activeSection}`}
                />
              ))}

              <div className="nav-dropdown" ref={dropdownRef}>
                <button
                  type="button"
                  className={`dropdown-btn ${isDropdownOpen ? 'open' : ''} ${
                    activeSection === 'projects' ? 'active' : ''
                  }`}
                  aria-current={activeSection === 'projects' ? 'location' : undefined}
                  aria-expanded={isDropdownOpen}
                  aria-controls="projects-menu"
                  onClick={() => setIsDropdownOpen((open) => !open)}
                >
                  {activeSection === 'projects' && (
                    <motion.span
                      layoutId="nav-active"
                      className="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="nav-link-label">
                    {navbar.dropdownLabel} <span className="arrow">▼</span>
                  </span>
                </button>

                <AnimatePresence>
                  {isDropdownOpen && (
                    <motion.ul
                      id="projects-menu"
                      className="dropdown-menu"
                      initial={{ opacity: 0, y: -8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8, scale: 0.98 }}
                      transition={{ duration: 0.18, ease: 'easeOut' }}
                    >
                      {navbar.dropdownLinks.map((link) => (
                        <li key={link.label}>
                          <a
                            href={link.href}
                            onClick={() => {
                              if (link.projectFilter) requestProjectFilter(link.projectFilter)
                              closeMenus()
                            }}
                          >
                            {link.label}
                          </a>
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </div>

              {navbar.secondaryLinks.map((link) => (
                <NavAnchor
                  key={link.label}
                  link={link}
                  onNavigate={closeMenus}
                  isActive={link.href === `#${activeSection}`}
                />
              ))}
            </div>

            <div className="nav-actions">
              <SoundToggle />
              <ThemeToggle />
              <a href="#contact" className="btn btn-primary nav-cta" onClick={closeMenus}>
                {navbar.ctaLabel}
              </a>
            </div>
          </motion.nav>
        </LayoutGroup>
      </div>

      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            id="mobile-navigation"
            className="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            onClick={closeMenus}
          >
            <motion.div
              ref={mobilePanelRef}
              className="mobile-menu-panel"
              initial={{ opacity: 0, y: -24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 320, damping: 30 }}
              onClick={(event) => event.stopPropagation()}
            >
              <LayoutGroup id="mobile-nav">
                <div className="mobile-menu-links">
                  {navbar.primaryLinks.map((link) => (
                    <NavAnchor
                      key={link.label}
                      link={link}
                      onNavigate={closeMenus}
                      isActive={link.href === `#${activeSection}`}
                      layoutId="mobile-nav-active"
                    />
                  ))}

                  <span className="mobile-menu-label">{navbar.dropdownLabel}</span>
                  {navbar.dropdownLinks.map((link) => (
                    <NavAnchor
                      key={link.label}
                      link={link}
                      onNavigate={closeMenus}
                      isActive={false}
                      layoutId="mobile-nav-active"
                    />
                  ))}

                  {navbar.secondaryLinks.map((link) => (
                    <NavAnchor
                      key={link.label}
                      link={link}
                      onNavigate={closeMenus}
                      isActive={link.href === `#${activeSection}`}
                      layoutId="mobile-nav-active"
                    />
                  ))}
                </div>
              </LayoutGroup>

              <a href="#contact" className="btn btn-primary mobile-menu-cta" onClick={closeMenus}>
                {navbar.ctaLabel}
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Navbar
