import { useCallback, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import ProjectCard from '../components/ProjectCard'
import ProjectModal from '../components/ProjectModal'
import { projects, type Project } from '../data/projects'

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null)
  const close = useCallback(() => setSelected(null), [])

  return (
    <section id="projects" aria-labelledby="projects-title" className="bg-transparent py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading id="projects" title="Projects" intro="Security, machine learning and automation work. The diagrams are overviews drawn from my resume; open a project for details." />
        <div className="space-y-20">
          {projects.map((p, i) => (
            <Reveal key={p.id}>
              <ProjectCard project={p} index={i} onOpen={setSelected} />
            </Reveal>
          ))}
        </div>
      </div>
      <AnimatePresence>{selected && <ProjectModal project={selected} onClose={close} />}</AnimatePresence>
    </section>
  )
}
