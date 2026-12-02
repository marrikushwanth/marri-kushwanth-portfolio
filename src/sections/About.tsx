import { GraduationCap } from 'lucide-react'
import Counter from '../components/Counter'
import Photo from '../components/Photo'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'

const stats = [
  { to: 3, suffix: '', decimals: 0, label: 'enterprise web applications engineered' },
  { to: 100, suffix: '+', decimals: 0, label: 'employees supported' },
  { to: 8, suffix: '+', decimals: 0, label: 'workflow automations optimized' },
  { to: 95.8, suffix: '%', decimals: 2, label: 'average accuracy, Parkinson’s speech model' },
]

const education = [
  { title: 'B.Tech in Computer Science and Engineering', place: 'Amrita Vishwa Vidyapeetham, Amaravati', meta: 'Expected May 2027 · CGPA 7.3 / 10.0' },
  { title: 'Intermediate (MPC)', place: 'Sri Chaitanya Junior Kalasala, Narsingi', meta: '2023 · 93.9%' },
  { title: 'SSC', place: 'Dr. KKR’s Gowtham School, Kushaiguda', meta: '2021 · 100%' },
]

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading id="about" title="About me" />

        <div className="grid items-start gap-12 lg:grid-cols-[1.25fr_0.75fr]">
          <div>
            <Reveal>
              <div className="max-w-prose space-y-4 text-lg leading-relaxed text-slate-300">
                <p>I'm a Computer Science undergraduate who likes problems where security, software and automation meet. My foundation is Python, C, networking, vulnerability assessment and secure software development.</p>
                <p className="text-muted">As a part-time Full Stack Intern at LeMiCi IQ Pvt. Ltd., I build enterprise applications and workflow automations with SharePoint, SPFx and Microsoft Power Automate. Outside work I build security and machine learning projects, from a tamper-evident evidence system to a speech-based Parkinson's classifier. I'm looking for internship and graduate roles where I can keep building secure, reliable software.</p>
              </div>
            </Reveal>

            <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 border-y border-edge py-8 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col">
                  <dt className="order-2 mt-1 text-sm leading-snug text-muted">{s.label}</dt>
                  <dd className="order-1 text-4xl font-extrabold text-grad sm:text-[2.6rem]"><Counter to={s.to} decimals={s.decimals} suffix={s.suffix} /></dd>
                </div>
              ))}
            </dl>
          </div>

          <Reveal>
            <div className="glass rounded-[2rem] rounded-tr-lg p-6">
              <div className="flex items-center gap-4">
                <div className="w-20 shrink-0"><Photo size={80} className="rounded-2xl" /></div>
                <div>
                  <p className="font-bold text-white">Marri Kushwanth</p>
                  <p className="text-sm text-muted">Karimnagar, Telangana, India</p>
                </div>
              </div>
              <h3 className="mt-6 flex items-center gap-2 font-semibold text-white"><GraduationCap size={18} className="text-accent-cyan" /> Education</h3>
              <ol className="mt-4 space-y-5 border-l border-edge pl-5">
                {education.map((e) => (
                  <li key={e.title} className="relative">
                    <span className="absolute -left-[25px] top-1.5 h-2 w-2 rounded-full bg-accent-cyan" aria-hidden="true" />
                    <p className="text-sm font-semibold text-white">{e.title}</p>
                    <p className="text-sm text-slate-300">{e.place}</p>
                    <p className="text-xs text-muted">{e.meta}</p>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
