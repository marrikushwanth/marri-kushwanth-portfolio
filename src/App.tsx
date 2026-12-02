import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Experience from './sections/Experience'
import Projects from './sections/Projects'
import Cybersecurity from './sections/Cybersecurity'
import Certifications from './sections/Certifications'
import Github from './sections/Github'
import Linkedin from './sections/Linkedin'
import Resume from './sections/Resume'
import Contact from './sections/Contact'

export default function App() {
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="sr-only focus:not-sr-only fixed left-3 top-3 z-[60] rounded bg-accent px-3 py-2 text-white">
        Skip to content
      </a>
      <motion.div style={{ scaleX: progress }} className="fixed inset-x-0 top-0 z-[55] h-0.5 origin-left bg-gradient-to-r from-accent to-accent-cyan" aria-hidden="true" />
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Cybersecurity />
        <Certifications />
        <Github />
        <Linkedin />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}
