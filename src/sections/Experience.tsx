import { BadgeCheck } from 'lucide-react'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { experience } from '../data/experience'

const stack = ['SharePoint', 'SPFx', 'Power Automate']
const metrics = [
  { v: '3', l: 'enterprise web apps' },
  { v: '100+', l: 'employees supported' },
  { v: '8+', l: 'automations optimized' },
  { v: '~60%', l: 'less workflow time and manual effort' },
]

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading id="experience" title="Experience" />
        <ol className="relative ml-3 space-y-12 border-l-2 border-accent/30 pl-8 sm:ml-6 sm:pl-12">
          {experience.map((x) => (
            <li key={x.company} className="relative">
              <span className="absolute -left-[43px] top-6 grid h-5 w-5 place-items-center rounded-full bg-ink ring-2 ring-accent-cyan sm:-left-[59px]" aria-hidden="true">
                <span className="h-2 w-2 rounded-full bg-accent-cyan" />
              </span>
              <Reveal>
                <div className="glass rounded-[2rem] rounded-tl-md p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-2xl font-bold text-white">{x.role}</h3>
                      <p className="text-lg text-grad font-semibold">{x.company}</p>
                    </div>
                    <p className="rounded-full border border-edge px-4 py-1.5 text-sm text-slate-300">{x.period} · {x.type}</p>
                  </div>

                  <ul className="mt-6 space-y-3 text-slate-300">
                    {x.points.slice(0, 2).map((p) => <li key={p} className="flex gap-3"><span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-cyan" />{p}</li>)}
                  </ul>

                  <dl className="mt-7 grid grid-cols-2 gap-4 border-t border-edge pt-6 sm:grid-cols-4">
                    {metrics.map((m) => (
                      <div key={m.l} className="flex flex-col">
                        <dt className="order-2 text-xs text-muted">{m.l}</dt>
                        <dd className="order-1 text-2xl font-extrabold text-white">{m.v}</dd>
                      </div>
                    ))}
                  </dl>

                  <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies used">
                    {stack.map((t) => <li key={t} className="rounded-full bg-accent/10 px-3 py-1 font-mono text-xs text-slate-200">{t}</li>)}
                  </ul>
                </div>
              </Reveal>

              <Reveal delay={0.1}>
                <p className="mt-6 flex items-start gap-3 text-slate-300">
                  <BadgeCheck className="mt-0.5 shrink-0 text-accent-cyan" size={20} />
                  <span>{x.points[2]}</span>
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
