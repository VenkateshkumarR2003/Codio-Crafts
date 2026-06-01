import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

import ScrollProgress from './components/ui/ScrollProgress'
import CustomCursor   from './components/ui/CustomCursor'
import Navbar         from './components/Navbar'
import Hero           from './components/Hero'
import Marquee        from './components/Marquee'
import Intro          from './components/Intro'
import Expertise      from './components/Expertise'
import Services       from './components/Services'
import Showcase       from './components/Showcase'
import About          from './components/About'
import Process        from './components/Process'
import Testimonials   from './components/Testimonials'
import Partners       from './components/Partners'
import Contact        from './components/Contact'
import Footer         from './components/Footer'

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.88,
      touchMultiplier: 1.8,
    })

    window.lenis = lenis; // Expose globally for robust scroll navigation

    // 1. Sync ScrollTrigger with Lenis scroll updates
    lenis.on('scroll', ScrollTrigger.update)

    // 2. Synchronize GSAP ticker loop with Lenis
    const updateRaf = (time) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(updateRaf)
    
    // 3. Prevent syncing lag/stutters
    gsap.ticker.lagSmoothing(0)

    // 4. Force a ScrollTrigger refresh once everything is laid out to prevent premature pinning
    const refreshTimer = setTimeout(() => {
      ScrollTrigger.refresh()
    }, 800)

    return () => {
      lenis.destroy();
      window.lenis = null;
      gsap.ticker.remove(updateRaf);
      clearTimeout(refreshTimer);
    }
  }, [])

  return (
    <>
      {/* Global UI layer */}
      <CustomCursor />
      <ScrollProgress />

      <Navbar />

      <main>
        <Hero />
        <Marquee />
        <Intro />
        <Expertise />
        <Services />
        <Showcase />
        <About />
        <Process />
        <Testimonials />
        <Partners />
        <Contact />
      </main>

      <Footer />
    </>
  )
}
