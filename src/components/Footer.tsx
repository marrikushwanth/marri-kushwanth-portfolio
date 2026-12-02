import { Github, Linkedin, Mail } from 'lucide-react'
import { navLinks, scrollToId, site } from '../lib/site'

export default function Footer() {
  return (
    <footer className="border-t border-edge bg-transparent">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xl font-extrabold text-white">MK<span className="text-accent">.</span></p>
          <p className="mt-1 text-sm text-muted">© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
        </div>
        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
          {navLinks.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`} onClick={(e) => { e.preventDefault(); scrollToId(l.id) }} className="hover:text-white">{l.label}</a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2 text-muted">
          <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="p-2 hover:text-white"><Github size={18} /></a>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="p-2 hover:text-white"><Linkedin size={18} /></a>
          <a href={`mailto:${site.email}`} aria-label="Email Marri Kushwanth" className="p-2 hover:text-white"><Mail size={18} /></a>
        </div>
      </div>
    </footer>
  )
}
