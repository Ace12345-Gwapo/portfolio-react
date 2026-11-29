// Page shell: ambient background plus the portfolio sections in order.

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
import IntroOverlay from './components/IntroOverlay'
import ScrollProgress from './components/ScrollProgress'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import './App.css'

function App() {
  useSmoothScroll()

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <ScrollProgress />
      <div className="bg-glow" aria-hidden="true" />
      <div className="bg-orb bg-orb-one" aria-hidden="true" />
      <div className="bg-orb bg-orb-two" aria-hidden="true" />
      <div className="bg-orb bg-orb-three" aria-hidden="true" />
      <div className="grid-overlay" aria-hidden="true" />
      <div className="grain-overlay" aria-hidden="true" />
      <div className="theme-fade-layer" aria-hidden="true" />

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
      <IntroOverlay />
      <CustomCursor />
    </MotionConfig>
  )
}

export default App
