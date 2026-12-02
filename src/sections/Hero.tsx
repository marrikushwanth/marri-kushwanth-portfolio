import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, Download, Github, Linkedin, Mail } from 'lucide-react'
import Button from '../components/Button'
import Photo from '../components/Photo'
import { scrollToId, site } from '../lib/site'

const phrases = ['secure applications', 'intelligent solutions', 'automated workflows']
const chips = ['Python', 'Flask', 'Power Automate', 'Kali Linux', 'Wireshark']
const chipPos = ['left-[-8%] top-[8%]', 'right-[-10%] top-[22%]', 'left-[-14%] top-[58%]', 'right-[-8%] bottom-[10%]', 'left-[12%] bottom-[-6%]']

const container = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } }
const item = { hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } } }

export default function Hero() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % phrases.length), 2600)
    return () => clearInterval(t)
  }, [])

  return (
    <section id="home" aria-labelledby="hero-title" className="relative flex min-h-screen items-center pt-24 pb-20">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-5 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div variants={container} initial="hidden" animate="show" className="order-2 lg:order-1">
          <motion.p variants={item} className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm text-slate-300">
            <span className="h-2 w-2 rounded-full bg-accent-cyan" aria-hidden="true" /> Open to internships and graduate roles
          </motion.p>
          <motion.p variants={item} className="mt-6 text-lg text-muted">Hi, I'm</motion.p>
          <motion.h1 id="hero-title" variants={item} className="mt-1 text-5xl font-extrabold leading-[1.02] tracking-tight text-white sm:text-7xl">
            Marri <span className="text-grad">Kushwanth</span>
          </motion.h1>
          <motion.h2 variants={item} className="mt-5 text-lg font-semibold text-slate-100 sm:text-2xl">
            Cybersecurity Enthusiast <span className="text-accent-cyan">|</span> Full Stack Developer <span className="text-accent-cyan">|</span> AI/ML Engineer
          </motion.h2>
          <motion.p variants={item} className="mt-5 flex h-8 items-center gap-2 font-mono text-base text-muted" aria-live="off">
            <span>I build</span>
            <span className="relative inline-block h-7 min-w-[13rem] overflow-hidden text-accent-cyan">
              <AnimatePresence mode="wait">
                <motion.span key={phrases[i]} initial={{ y: 22, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -22, opacity: 0 }} transition={{ duration: 0.35 }} className="absolute left-0">
                  {phrases[i]}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.p>
          <motion.p variants={item} className="mt-5 max-w-xl leading-relaxed text-muted">
            Computer Science undergraduate passionate about building secure applications, developing intelligent solutions, and automating workflows, from enterprise SharePoint apps to blockchain-verified evidence systems and speech-based disease detection.
          </motion.p>
          <motion.div variants={item} className="mt-8 flex flex-wrap gap-3">
            <Button onClick={() => scrollToId('projects')}><ArrowDown size={16} /> Explore My Work</Button>
            <Button href={site.resume} download variant="ghost"><Download size={16} /> Download Resume</Button>
          </motion.div>
          <motion.ul variants={item} className="mt-5 flex flex-wrap items-center gap-x-6 text-sm text-muted">
            <li><a href={site.github} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center gap-2 hover:text-white"><Github size={16} /> GitHub</a></li>
            <li><a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center gap-2 hover:text-white"><Linkedin size={16} /> LinkedIn</a></li>
            <li><a href="#contact" onClick={(e) => { e.preventDefault(); scrollToId('contact') }} className="inline-flex min-h-[44px] items-center gap-2 hover:text-white"><Mail size={16} /> Contact Me</a></li>
          </motion.ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.15 }}
          className="relative order-1 mx-auto w-full max-w-[270px] sm:max-w-[340px] lg:order-2 lg:max-w-[380px]"
        >
          <div className="absolute -inset-6 rounded-full bg-accent/20 blur-3xl" aria-hidden="true" />
          <div className="relative rounded-[2rem] p-[3px]">
            <div className="absolute inset-0 overflow-hidden rounded-[2rem]" aria-hidden="true">
              <div className="absolute left-1/2 top-1/2 aspect-square w-[160%] -translate-x-1/2 -translate-y-1/2 animate-spin360 bg-[conic-gradient(from_0deg,#2f7bff,#22d3ee,transparent_40%,#7c5cff,#2f7bff)]" />
            </div>
            <div className="relative rounded-[1.85rem] bg-ink p-2">
              <Photo size={380} priority className="rounded-[1.5rem]" />
            </div>
          </div>
          {chips.map((c, n) => (
            <span key={c} aria-hidden="true" style={{ animationDelay: `${n * 0.8}s` }} className={`glass absolute hidden animate-floaty rounded-full px-3.5 py-1.5 font-mono text-xs text-slate-200 sm:block ${chipPos[n]}`}>
              {c}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
