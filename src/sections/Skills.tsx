import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Boxes, Code2, Shield, Wrench, type LucideIcon } from 'lucide-react'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { skillGroups } from '../data/skills'

const groupIcons: Record<string, LucideIcon> = { Programming: Code2, Cybersecurity: Shield, 'Microsoft Technologies': Boxes, Tools: Wrench }

export default function Skills() {
  const [active, setActive] = useState(0)
  const group = skillGroups[active]

  return (
    <section id="skills" aria-labelledby="skills-title" className="py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading id="skills" title="Technical skills" intro="Choose a category. Everything here is listed on my resume." />
        <Reveal>
          <div className="glass grid overflow-hidden rounded-[2rem] md:grid-cols-[260px_1fr]">
            <div role="tablist" aria-label="Skill categories" className="flex gap-1 overflow-x-auto border-b border-edge p-3 md:flex-col md:border-b-0 md:border-r">
              {skillGroups.map((g, i) => {
                const Icon = groupIcons[g.title] ?? Code2
                const on = i === active
                return (
                  <button
                    key={g.title}
                    role="tab"
                    id={`tab-${i}`}
                    aria-selected={on}
                    aria-controls="skill-panel"
                    onClick={() => setActive(i)}
                    className={`relative flex min-h-[48px] shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold transition-colors ${on ? 'text-white' : 'text-muted hover:text-white'}`}
                  >
                    {on && <motion.span layoutId="skill-tab" className="absolute inset-0 rounded-xl border border-accent/40 bg-accent/15" />}
                    <Icon size={18} className="relative text-accent-cyan" />
                    <span className="relative whitespace-nowrap">{g.title}</span>
                    <span className="relative ml-auto hidden font-mono text-xs text-muted md:inline">{g.skills.length}</span>
                  </button>
                )
              })}
            </div>

            <div role="tabpanel" id="skill-panel" aria-labelledby={`tab-${active}`} className="min-h-[260px] p-6 sm:p-8">
              <AnimatePresence mode="wait">
                <motion.ul key={group.title} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }} className="flex flex-wrap gap-3">
                  {group.skills.map((s, i) => (
                    <motion.li
                      key={s}
                      initial={{ opacity: 0, scale: 0.92 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.05 }}
                      whileHover={{ y: -4, scale: 1.04 }}
                      className="rounded-full border border-accent/30 bg-gradient-to-r from-accent/10 to-accent-cyan/10 px-5 py-3 text-base font-semibold text-white hover:border-accent-cyan/70"
                    >
                      {s}
                    </motion.li>
                  ))}
                </motion.ul>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
