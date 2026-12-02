// Page shell: ambient background plus the portfolio sections in order.

import { useState } from 'react'
import { MotionConfig } from 'motion/react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import WhatIBuild from './components/WhatIBuild'
import Technologies from './components/Technologies'
import Projects from './components/Projects'
import Timeline from './components/Timeline'
import Stats from './components/Stats'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CustomCursor from './components/CustomCursor'
import Loader from './components/Loader'
import ScrollProgress from './components/ScrollProgress'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import { shouldShowLoader } from './loaderSession'
import './App.css'

function App() {
  const [loaderActive, setLoaderActive] = useState(() => shouldShowLoader())
  const [revealed, setRevealed] = useState(() => !loaderActive)
  const [scrollReady, setScrollReady] = useState(() => !loaderActive)

  useSmoothScroll(scrollReady)

  const pageClasses = ['page-shell', loaderActive ? 'is-revealing' : '']
    .filter(Boolean)
    .join(' ')

  const revealPage = () => setRevealed(true)
  const finishLoader = () => {
    setLoaderActive(false)
    setScrollReady(true)
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-glow" aria-hidden="true" />
      <div className="bg-orb bg-orb-one" aria-hidden="true" />
      <div className="bg-orb bg-orb-two" aria-hidden="true" />
      <div className="bg-orb bg-orb-three" aria-hidden="true" />
      <div className="grid-overlay" aria-hidden="true" />
      <div className="grain-overlay" aria-hidden="true" />
      <div className="theme-fade-layer" aria-hidden="true" />

      {revealed && (
        <div className={pageClasses}>
          <a className="skip-link" href="#main">
            Skip to content
          </a>
          <ScrollProgress />
          <Navbar />
          <main id="main" tabIndex={-1}>
            <Hero />
            <WhatIBuild />
            <Technologies />
            <Projects />
            <Timeline />
            <Stats />
            <Contact />
          </main>
          <Footer />
          <CustomCursor />
        </div>
      )}

      {loaderActive && <Loader onReveal={revealPage} onDone={finishLoader} />}
    </MotionConfig>
  )
}

export default App
