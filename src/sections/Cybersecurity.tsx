import { Fingerprint, KeyRound, Link2, ScrollText, ShieldCheck, Wrench, Award, Lock, type LucideIcon } from 'lucide-react'
import { motion } from 'framer-motion'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { certifications } from '../data/certifications'

const domains = ['Network Security', 'Vulnerability Assessment', 'Ethical Hacking', 'Computer Networking']
const tools = ['Kali Linux', 'Wireshark']

const controls: { icon: LucideIcon; label: string }[] = [
  { icon: KeyRound, label: 'Role-based access control' },
  { icon: Fingerprint, label: 'Multi-factor authentication' },
  { icon: Lock, label: 'AES-256 encryption at rest' },
  { icon: ShieldCheck, label: 'SHA-256 tamper detection' },
  { icon: Link2, label: 'Blockchain integrity verification' },
  { icon: ScrollText, label: 'Audit logging and chain of custody' },
]

export default function Cybersecurity() {
  return (
    <section id="cybersecurity" aria-labelledby="cybersecurity-title" className="py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading id="cybersecurity" title="Cybersecurity" intro="The security topics I study, the tools I use, and where I've applied them." />

        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className="relative mx-auto aspect-square w-full max-w-[380px]">
              <div className="absolute inset-0 rounded-full bg-accent/10 blur-3xl" aria-hidden="true" />
              <svg viewBox="0 0 400 400" className="relative h-full w-full" role="img" aria-label="Four security focus areas around a central shield">
                {[170, 125, 80].map((r, i) => <circle key={r} cx="200" cy="200" r={r} fill="none" stroke="#2f7bff" strokeOpacity={0.18 + i * 0.08} strokeDasharray={i === 1 ? '4 6' : undefined} />)}
                <motion.g animate={{ rotate: 360 }} transition={{ duration: 40, repeat: Infinity, ease: 'linear' }} style={{ transformOrigin: '200px 200px' }}>
                  {[0, 90, 180, 270].map((a) => <circle key={a} cx={200 + 170 * Math.cos((a * Math.PI) / 180)} cy={200 + 170 * Math.sin((a * Math.PI) / 180)} r="5" fill="#22d3ee" />)}
                </motion.g>
                <path d="M200 140 L246 158 V204 C246 232 226 250 200 262 C174 250 154 232 154 204 V158 Z" fill="#2f7bff" fillOpacity="0.18" stroke="#22d3ee" strokeWidth="2" />
                <path d="M180 202 l14 14 l28 -30" fill="none" stroke="#22d3ee" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </Reveal>

          <div className="space-y-10">
            <Reveal>
              <h3 className="font-semibold text-white">Focus areas</h3>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {domains.map((d) => (
                  <li key={d} className="glass rounded-2xl rounded-bl-sm px-5 py-4 font-semibold text-white">{d}</li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.05}>
              <div className="grid gap-8 sm:grid-cols-2">
                <div>
                  <h3 className="flex items-center gap-2 font-semibold text-white"><Wrench size={16} className="text-accent-cyan" /> Tools</h3>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {tools.map((t) => <li key={t} className="rounded-full border border-accent/30 bg-accent/10 px-4 py-2 font-mono text-sm text-slate-100">{t}</li>)}
                  </ul>
                </div>
                <div>
                  <h3 className="flex items-center gap-2 font-semibold text-white"><Award size={16} className="text-accent-cyan" /> Certifications</h3>
                  <ul className="mt-3 space-y-1 text-sm text-slate-300">
                    {certifications.map((c) => <li key={c.title}>{c.title} · {c.issuer}</li>)}
                  </ul>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <h3 className="font-semibold text-white">Applied in the Digital Evidence Integrity Management System</h3>
              <ul className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                {controls.map(({ icon: Icon, label }) => (
                  <li key={label} className="flex items-center gap-3 text-sm text-slate-300"><Icon size={16} className="shrink-0 text-accent-cyan" />{label}</li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
