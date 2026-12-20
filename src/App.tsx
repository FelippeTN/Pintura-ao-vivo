import { MotionConfig } from 'framer-motion'
import { useEffect } from 'react'
import { Contact } from './components/Contact'
import { Faq, Quote } from './components/Faq'
import { FloatingWhatsApp, Footer } from './components/Footer'
import { Gallery } from './components/Gallery'
import { Hero } from './components/Hero'
import { FullBleed, Intro } from './components/Intro'
import { Navbar } from './components/Navbar'
import { Process } from './components/Process'
import { Services } from './components/Services'
import { startLenis } from './lenis'

export default function App() {
  useEffect(() => startLenis(), [])

  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main>
        <Hero />
        <Intro />
        <FullBleed id="41" caption="Casamento no jardim" />
        <Services />
        <Process />
        <Gallery />
        <Quote />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </MotionConfig>
  )
}
