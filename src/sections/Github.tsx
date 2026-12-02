import { useEffect, useState } from 'react'
import { Github as GithubIcon, Star } from 'lucide-react'
import Button from '../components/Button'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { site } from '../lib/site'

interface Repo { name: string; description: string | null; language: string | null; stargazers_count: number; html_url: string; fork: boolean }
interface Profile { public_repos: number; followers: number; bio: string | null }
type State = { status: 'loading' } | { status: 'error' } | { status: 'ok'; repos: Repo[] }

const api = `https://api.github.com/users/${site.githubUser}`

export default function Github() {
  const [state, setState] = useState<State>({ status: 'loading' })
  const [profile, setProfile] = useState<Profile | null>(null)

  useEffect(() => {
    const ctrl = new AbortController()
    const get = <T,>(url: string) =>
      fetch(url, { signal: ctrl.signal }).then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.json() as Promise<T> })

    get<Repo[]>(`${api}/repos?sort=updated&per_page=30`)
      .then((d) => setState({ status: 'ok', repos: d.filter((r) => !r.fork).slice(0, 6) }))
      .catch((e: unknown) => { if ((e as Error).name !== 'AbortError') setState({ status: 'error' }) })
    get<Profile>(api).then(setProfile).catch(() => undefined)
    return () => ctrl.abort()
  }, [])

  return (
    <section id="github" aria-labelledby="github-title" className="py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading id="github" title="GitHub" intro="Live from the GitHub API: my profile numbers and recently updated public repositories." />

        <Reveal>
          <div className="glass mb-8 flex flex-wrap items-center gap-x-10 gap-y-4 rounded-[2rem] rounded-bl-md p-6">
            <a href={site.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-white hover:text-accent-cyan">
              <GithubIcon size={28} /><span className="text-lg font-bold">@{site.githubUser}</span>
            </a>
            {profile && (
              <dl className="flex gap-8">
                <div className="flex flex-col"><dt className="order-2 text-xs text-muted">public repositories</dt><dd className="order-1 text-2xl font-extrabold text-white">{profile.public_repos}</dd></div>
                <div className="flex flex-col"><dt className="order-2 text-xs text-muted">followers</dt><dd className="order-1 text-2xl font-extrabold text-white">{profile.followers}</dd></div>
              </dl>
            )}
            {profile?.bio && <p className="max-w-md text-sm text-slate-300">{profile.bio}</p>}
          </div>
        </Reveal>

        <div aria-live="polite">
          {state.status === 'loading' && (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" role="status" aria-label="Loading repositories">
              {[0, 1, 2].map((i) => <div key={i} className="glass h-32 animate-pulse rounded-2xl" />)}
            </div>
          )}
          {state.status === 'error' && (
            <p className="glass rounded-2xl p-6 text-muted">
              Repositories could not be loaded right now. Browse them directly on <a className="text-accent-cyan underline" href={site.github} target="_blank" rel="noopener noreferrer">github.com/{site.githubUser}</a>.
            </p>
          )}
          {state.status === 'ok' && state.repos.length === 0 && <p className="glass rounded-2xl p-6 text-muted">No public repositories to show yet.</p>}
          {state.status === 'ok' && state.repos.length > 0 && (
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {state.repos.map((r, i) => (
                <li key={r.name} className="list-none">
                  <Reveal delay={i * 0.05} className="h-full">
                    <a href={r.html_url} target="_blank" rel="noopener noreferrer" className="glass flex h-full flex-col rounded-2xl rounded-tr-sm p-5 transition-colors hover:border-accent-cyan/50">
                      <span className="flex items-center gap-2 font-semibold text-white"><GithubIcon size={16} className="shrink-0 text-accent-cyan" /><span className="break-all">{r.name}</span></span>
                      <span className="mt-2 text-sm text-muted">{r.description ?? 'No description provided.'}</span>
                      <span className="mt-auto flex items-center gap-4 pt-4 text-xs text-muted">
                        {r.language && <span>{r.language}</span>}
                        {r.stargazers_count > 0 && <span className="inline-flex items-center gap-1"><Star size={12} /> {r.stargazers_count}</span>}
                      </span>
                    </a>
                  </Reveal>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="mt-8"><Button href={site.github} external>Explore My GitHub</Button></div>
      </div>
    </section>
  )
}
