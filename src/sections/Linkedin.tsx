import { Linkedin as LinkedinIcon } from 'lucide-react'
import Button from '../components/Button'
import Reveal from '../components/Reveal'
import { site } from '../lib/site'

export default function Linkedin() {
  return (
    <section id="linkedin" aria-labelledby="linkedin-title" className="py-20">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <div className="flex flex-col gap-6 glass rounded-[2rem] p-8 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-xl">
              <h2 id="linkedin-title" className="text-2xl font-bold text-white">Connect on LinkedIn</h2>
              <p className="mt-2 text-muted">Let's connect and explore opportunities to build, innovate, and grow together.</p>
            </div>
            <Button href={site.linkedin} external><LinkedinIcon size={16} /> Connect on LinkedIn</Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
