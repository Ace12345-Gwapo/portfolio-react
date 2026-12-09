// Page shell: ambient background plus the portfolio sections in order.

import { useState } from 'react'
import { MotionConfig } from 'motion/react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import WhatIBuild from './components/WhatIBuild'
import Technologies from './components/Technologies'
import Projects from './components/Projects'
import About from './components/About'
import Timeline from './components/Timeline'
import Stats from './components/Stats'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CustomCursor from './components/CustomCursor'
import Loader from './components/Loader'
import ScrollProgress from './components/ScrollProgress'
import ThemeBackground from './components/background/ThemeBackground'
import { useMagneticButtons } from './hooks/useMagneticButtons'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import { useSound } from './hooks/useSound'
import { shouldShowLoader } from './loaderSession'
import './App.css'

function App() {
  const [loaderActive, setLoaderActive] = useState(() => shouldShowLoader())
  const [revealed, setRevealed] = useState(() => !loaderActive)
  const [scrollReady, setScrollReady] = useState(() => !loaderActive)
  const { play } = useSound()

  useSmoothScroll(scrollReady)
  useMagneticButtons()

  const pageClasses = ['page-shell', loaderActive ? 'is-revealing' : '']
    .filter(Boolean)
    .join(' ')

  const revealPage = () => setRevealed(true)
  const finishLoader = () => {
    play('loaded')
    setLoaderActive(false)
    setScrollReady(true)
  }

  return (
    <MotionConfig reducedMotion="user">
      <ThemeBackground />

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
            <About />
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
