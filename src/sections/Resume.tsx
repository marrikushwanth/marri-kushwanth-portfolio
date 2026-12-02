import { Download, FileText } from 'lucide-react'
import Button from '../components/Button'
import Reveal from '../components/Reveal'
import { site } from '../lib/site'

export default function Resume() {
  return (
    <section id="resume" aria-labelledby="resume-title" className="bg-transparent py-20">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <div className="flex flex-col gap-6 glass rounded-[2rem] p-8 sm:flex-row sm:items-center">
            <FileText size={44} strokeWidth={1.25} className="shrink-0 text-accent-cyan" />
            <div className="flex-1">
              <h2 id="resume-title" className="text-2xl font-bold text-white">Resume</h2>
              <p className="mt-1 text-muted">Marri Kushwanth · PDF, one page</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button href={site.resume} download><Download size={16} /> Download Resume</Button>
              <Button href={site.resume} external variant="ghost">View in browser</Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
