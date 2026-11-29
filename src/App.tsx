// Page shell: ambient background plus the portfolio sections in order.

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import WhatIBuild from './components/WhatIBuild'
import Technologies from './components/Technologies'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CustomCursor from './components/CustomCursor'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import './App.css'

function App() {
  useSmoothScroll()

  return (
    <>
      <div className="bg-glow" aria-hidden="true" />
      <div className="grid-overlay" aria-hidden="true" />
      <div className="grain-overlay" aria-hidden="true" />

      <Navbar />
      <main>
        <Hero />
        <WhatIBuild />
        <Technologies />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <CustomCursor />
    </>
  )
}

export default App
