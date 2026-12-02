import { useState, type FormEvent } from 'react'
import { Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react'
import Button from '../components/Button'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { site } from '../lib/site'

interface Values { name: string; email: string; subject: string; message: string }
type Errors = Partial<Record<keyof Values, string>>
type Status = 'idle' | 'sending' | 'success' | 'error' | 'unconfigured'

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(v: Values): Errors {
  const e: Errors = {}
  if (v.name.trim().length < 2) e.name = 'Enter your name.'
  if (!emailRe.test(v.email.trim())) e.email = 'Enter a valid email address.'
  if (v.subject.trim().length < 3) e.subject = 'Enter a subject of at least 3 characters.'
  if (v.message.trim().length < 10) e.message = 'Write a message of at least 10 characters.'
  return e
}

const env = import.meta.env as Record<string, string | undefined>
const field = 'mt-1.5 w-full rounded-lg border border-edge bg-ink/70 px-3.5 py-3 text-slate-100 placeholder:text-slate-600 focus:border-accent'

export default function Contact() {
  const [values, setValues] = useState<Values>({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('idle')

  const set = (k: keyof Values) => (e: { target: { value: string } }) => setValues((v) => ({ ...v, [k]: e.target.value }))

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const errs = validate(values)
    setErrors(errs)
    if (Object.keys(errs).length) return

    const serviceId = env.VITE_EMAILJS_SERVICE_ID
    const templateId = env.VITE_EMAILJS_TEMPLATE_ID
    const publicKey = env.VITE_EMAILJS_PUBLIC_KEY
    if (!serviceId || !templateId || !publicKey) { setStatus('unconfigured'); return }

    setStatus('sending')
    try {
      const emailjs = (await import('@emailjs/browser')).default
      await emailjs.send(serviceId, templateId, {
        from_name: values.name, from_email: values.email, subject: values.subject, message: values.message,
      }, { publicKey })
      setStatus('success')
      setValues({ name: '', email: '', subject: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  const err = (k: keyof Values) => errors[k] && <p id={`${k}-err`} className="mt-1 text-sm text-red-400">{errors[k]}</p>
  const aria = (k: keyof Values) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${k}-err` : undefined })

  return (
    <section id="contact" aria-labelledby="contact-title" className="py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading id="contact" title="Contact" intro="Open to internships and graduate roles. Send a message or reach me directly." />
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <ul className="space-y-4 text-slate-300">
              <li className="flex items-center gap-3"><Mail size={18} className="text-accent-cyan" /><a className="hover:text-white" href={`mailto:${site.email}`}>{site.email}</a></li>
              <li className="flex items-center gap-3"><Phone size={18} className="text-accent-cyan" /><a className="hover:text-white" href={site.phoneHref}>{site.phone}</a></li>
              <li className="flex items-center gap-3"><MapPin size={18} className="text-accent-cyan" />{site.location}</li>
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href={`mailto:${site.email}`}><Mail size={16} /> Email</Button>
              <Button href={site.linkedin} external variant="ghost"><Linkedin size={16} /> LinkedIn</Button>
              <Button href={site.github} external variant="ghost"><Github size={16} /> GitHub</Button>
            </div>
          </Reveal>

          <Reveal>
            <form onSubmit={onSubmit} noValidate className="space-y-4 glass rounded-[2rem] p-6 sm:p-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="text-sm font-medium text-white">Name</label>
                  <input id="name" name="name" autoComplete="name" value={values.name} onChange={set('name')} className={field} {...aria('name')} />
                  {err('name')}
                </div>
                <div>
                  <label htmlFor="email" className="text-sm font-medium text-white">Email</label>
                  <input id="email" name="email" type="email" autoComplete="email" value={values.email} onChange={set('email')} className={field} {...aria('email')} />
                  {err('email')}
                </div>
              </div>
              <div>
                <label htmlFor="subject" className="text-sm font-medium text-white">Subject</label>
                <input id="subject" name="subject" value={values.subject} onChange={set('subject')} className={field} {...aria('subject')} />
                {err('subject')}
              </div>
              <div>
                <label htmlFor="message" className="text-sm font-medium text-white">Message</label>
                <textarea id="message" name="message" rows={5} value={values.message} onChange={set('message')} className={field} {...aria('message')} />
                {err('message')}
              </div>

              <Button type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send message'}</Button>

              <div aria-live="polite" className="min-h-[1.5rem] text-sm">
                {status === 'success' && <p className="text-emerald-400">Message sent. I'll reply to your email address soon.</p>}
                {status === 'error' && <p className="text-red-400">The message could not be sent. Try again, or email {site.email} directly.</p>}
                {status === 'unconfigured' && <p className="text-amber-300">The contact form is not connected to an email service yet. Please email <a className="underline" href={`mailto:${site.email}`}>{site.email}</a> directly.</p>}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
