import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Download, Github, Linkedin, Menu, X } from 'lucide-react'
import { navLinks, scrollToId, site } from '../lib/site'
import { useActiveSection } from '../hooks/useActiveSection'

const ids = navLinks.map((l) => l.id)

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(ids)

  const go = (id: string) => {
    setOpen(false)
    scrollToId(id)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-edge bg-ink/90 backdrop-blur">
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#home" onClick={(e) => { e.preventDefault(); go('home') }} className="text-xl font-extrabold text-white" aria-label="Marri Kushwanth, home">
          MK<span className="text-accent">.</span>
        </a>

        <ul className="hidden items-center gap-1 xl:flex">
          {navLinks.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                onClick={(e) => { e.preventDefault(); go(l.id) }}
                aria-current={active === l.id ? 'true' : undefined}
                className={`relative rounded-md px-3 py-2 text-sm transition-colors ${active === l.id ? 'text-white' : 'text-muted hover:text-white'}`}
              >
                {l.label}
                {active === l.id && <motion.span layoutId="nav-underline" className="absolute inset-x-3 -bottom-0.5 h-0.5 bg-accent" />}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 xl:flex">
          <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="p-2 text-muted hover:text-white"><Github size={18} /></a>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="p-2 text-muted hover:text-white"><Linkedin size={18} /></a>
          <a href={site.resume} download className="inline-flex items-center gap-2 rounded-lg border border-accent/60 px-4 py-2 text-sm font-semibold text-white hover:bg-accent/10">
            <Download size={16} /> Resume
          </a>
        </div>

        <button
          className="grid h-11 w-11 place-items-center rounded-lg text-white xl:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-edge bg-ink xl:hidden"
          >
            <ul className="mx-auto flex max-w-6xl flex-col px-5 py-3">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} onClick={(e) => { e.preventDefault(); go(l.id) }} className={`block py-3 text-base ${active === l.id ? 'text-white' : 'text-muted'}`}>
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="flex items-center gap-4 py-3">
                <a href={site.resume} download className="rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-white">Download Resume</a>
                <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="p-2 text-muted"><Github /></a>
                <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="p-2 text-muted"><Linkedin /></a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
