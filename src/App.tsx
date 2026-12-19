import { MotionConfig } from 'framer-motion'
import { About, Marquee } from './components/About'
import { Contact } from './components/Contact'
import { Faq } from './components/Faq'
import { FloatingWhatsApp, Footer } from './components/Footer'
import { Gallery } from './components/Gallery'
import { Hero } from './components/Hero'
import { HowItWorks } from './components/HowItWorks'
import { Navbar } from './components/Navbar'
import { MomentToArt, Services } from './components/Services'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="grain">
        <Navbar />
        <main>
          <Hero />
          <Marquee />
          <About />
          <Services />
          <MomentToArt />
          <HowItWorks />
          <Gallery />
          <Faq />
          <Contact />
        </main>
        <Footer />
        <FloatingWhatsApp />
      </div>
    </MotionConfig>
  )
}
