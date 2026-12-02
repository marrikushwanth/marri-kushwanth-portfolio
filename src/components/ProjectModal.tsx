import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Github, X } from 'lucide-react'
import type { Project } from '../data/projects'
import Button from './Button'

export default function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  return (
    <motion.div
      className="fixed inset-0 z-[70] grid place-items-center bg-black/75 p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(e) => e.stopPropagation()}
        initial={{ y: 24, scale: 0.98 }}
        animate={{ y: 0, scale: 1 }}
        exit={{ y: 24, scale: 0.98 }}
        className="max-h-[88vh] w-full max-w-2xl overflow-y-auto glass rounded-[2rem] bg-panel p-6 sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <h3 id="modal-title" className="text-2xl font-bold text-white">{project.title}</h3>
          <button ref={closeRef} onClick={onClose} aria-label="Close project details" className="grid h-11 w-11 shrink-0 place-items-center rounded-lg text-muted hover:text-white">
            <X />
          </button>
        </div>

        {project.highlight && (
          <p className="mt-5 rounded-lg border border-accent/30 bg-accent/5 p-4">
            <span className="block text-3xl font-extrabold text-white">{project.highlight.value}</span>
            <span className="text-sm text-muted">{project.highlight.label}</span>
          </p>
        )}

        <div className="mt-5 space-y-3 text-slate-300">
          {project.details.map((d) => <p key={d}>{d}</p>)}
        </div>

        <h4 className="mt-6 font-semibold text-white">Key features</h4>
        <ul className="mt-2 grid gap-x-6 gap-y-1.5 text-sm text-slate-300 sm:grid-cols-2">
          {project.features.map((f) => <li key={f} className="flex gap-2"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-cyan" />{f}</li>)}
        </ul>

        <h4 className="mt-6 font-semibold text-white">Technology</h4>
        <ul className="mt-2 flex flex-wrap gap-2">
          {project.tech.map((t) => <li key={t} className="rounded-md bg-ink px-2.5 py-1 font-mono text-xs text-slate-300">{t}</li>)}
        </ul>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          {project.github ? (
            <Button href={project.github} external><Github size={16} /> View on GitHub</Button>
          ) : (
            <span className="text-sm text-muted">Repository link not available yet.</span>
          )}
          {project.demo && <Button href={project.demo} external variant="ghost">Live demo</Button>}
        </div>
      </motion.div>
    </motion.div>
  )
}
