import { Github } from 'lucide-react'
import type { Project } from '../data/projects'
import Button from './Button'
import ProjectVisual from './ProjectVisual'

interface Props { project: Project; index: number; onOpen: (p: Project) => void }

export default function ProjectCard({ project, index, onOpen }: Props) {
  const flip = index % 2 === 1
  return (
    <article className="grid items-stretch gap-6 lg:grid-cols-2 lg:gap-10">
      <div className={`glass min-h-[260px] overflow-hidden rounded-[2rem] ${flip ? 'lg:order-2 lg:rounded-tl-md' : 'lg:rounded-tr-md'}`}>
        <ProjectVisual project={project} />
      </div>

      <div className="flex flex-col justify-center py-2">
        <p className="font-mono text-sm text-accent-cyan">Project {index + 1}</p>
        <h3 className="mt-1 text-2xl font-extrabold leading-tight text-white sm:text-3xl">{project.title}</h3>

        {project.highlight && (
          <p className="mt-4 flex items-baseline gap-3">
            <span className="text-4xl font-extrabold text-grad">{project.highlight.value}</span>
            <span className="text-sm text-muted">average accuracy, five-fold subject-wise cross-validation, 785 recordings from 50 subjects</span>
          </p>
        )}

        <p className="mt-4 text-slate-300">{project.summary}</p>
        <ul className="mt-4 space-y-1.5 text-sm text-slate-300">
          {project.features.slice(0, 4).map((f) => <li key={f} className="flex gap-2"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-cyan" />{f}</li>)}
        </ul>

        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
          {project.tech.map((t) => <li key={t} className="rounded-full border border-edge bg-ink/60 px-2.5 py-1 font-mono text-[11px] text-slate-300">{t}</li>)}
        </ul>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Button onClick={() => onOpen(project)}>View details</Button>
          {project.github ? (
            <Button href={project.github} external variant="ghost"><Github size={16} /> GitHub</Button>
          ) : (
            <span className="text-xs text-muted">Repository link not available</span>
          )}
          {project.demo && <Button href={project.demo} external variant="ghost">Live demo</Button>}
        </div>
      </div>
    </article>
  )
}
