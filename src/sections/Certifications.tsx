import { Award, ExternalLink } from 'lucide-react'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { certifications } from '../data/certifications'

const notch = { clipPath: 'polygon(0 0, calc(100% - 28px) 0, 100% 28px, 100% 100%, 28px 100%, 0 calc(100% - 28px))' }

export default function Certifications() {
  return (
    <section id="certifications" aria-labelledby="certifications-title" className="py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading id="certifications" title="Certifications" />
        <div className="grid gap-6 md:grid-cols-2">
          {certifications.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08}>
              <div style={notch} className="bg-gradient-to-br from-accent/60 via-accent-cyan/30 to-accent-violet/40 p-px">
                <div style={notch} className="glass flex h-full items-center gap-5 bg-ink p-7">
                  <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full border border-accent-cyan/50 bg-accent/10">
                    <Award className="text-accent-cyan" size={28} />
                  </span>
                  <div>
                    <p className="text-sm text-muted">{c.date}</p>
                    <h3 className="text-xl font-bold text-white">{c.title}</h3>
                    <p className="text-slate-300">{c.issuer}</p>
                    {c.url && (
                      <a href={c.url} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-[44px] items-center gap-1.5 text-sm text-accent-cyan hover:underline">
                        Verify certificate <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
