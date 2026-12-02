import { ChevronRight } from 'lucide-react'
import type { ReactNode } from 'react'

export interface FlowColumn { title: string; items: string[]; tone?: 'blue' | 'cyan' | 'violet' }

const tones = {
  blue: 'border-accent/40 bg-accent/10',
  cyan: 'border-accent-cyan/40 bg-accent-cyan/10',
  violet: 'border-accent-violet/40 bg-accent-violet/10',
}

export default function FlowVisual({ columns, footer }: { columns: FlowColumn[]; footer?: ReactNode }) {
  return (
    <div className="flex h-full flex-col justify-center gap-5 p-5 sm:p-7">
      <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
        {columns.map((col, i) => (
          <div key={col.title} className="flex flex-1 flex-col items-stretch gap-3 sm:flex-row sm:items-center">
            <div className="flex-1">
              <p className="mb-2 text-xs font-semibold text-muted">{col.title}</p>
              <ul className="space-y-2">
                {col.items.map((it) => (
                  <li key={it} className={`rounded-xl border px-3 py-2 text-center font-mono text-xs text-slate-100 ${tones[col.tone ?? 'blue']}`}>{it}</li>
                ))}
              </ul>
            </div>
            {i < columns.length - 1 && <ChevronRight aria-hidden="true" className="mx-auto shrink-0 rotate-90 text-accent-cyan sm:rotate-0" size={20} />}
          </div>
        ))}
      </div>
      {footer}
    </div>
  )
}
