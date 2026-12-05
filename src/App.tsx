import { useEffect } from 'react'
import { MotionConfig, motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import About from './components/About'
import BackToTop from './components/BackToTop'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Journey from './components/Journey'
import Navbar from './components/Navbar'
import Projects from './components/Projects'
import Skills from './components/Skills'

function CursorGlow() {
  const shouldReduceMotion = useReducedMotion()
  const pointerX = useMotionValue(-500)
  const pointerY = useMotionValue(-500)
  const x = useSpring(pointerX, { stiffness: 90, damping: 24, mass: 0.4 })
  const y = useSpring(pointerY, { stiffness: 90, damping: 24, mass: 0.4 })

  useEffect(() => {
    if (shouldReduceMotion) return
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'mouse') {
        pointerX.set(event.clientX)
        pointerY.set(event.clientY)
      }
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    return () => window.removeEventListener('pointermove', onPointerMove)
  }, [pointerX, pointerY, shouldReduceMotion])

  if (shouldReduceMotion) return null

  return <motion.div aria-hidden="true" className="cursor-glow" style={{ x, y }} />
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <CursorGlow />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Journey />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </MotionConfig>
  )
}
