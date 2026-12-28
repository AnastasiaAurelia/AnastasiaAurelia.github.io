import type { ReactNode } from 'react'
import { Figure } from '@/components/long-form/chart-kit'
import type { EvidenceLabel } from '@/content/articles/parse-article-markdown'

/** Figure wrapper for chapters 7–9 of UC02: like `Fig` in ./shared but accepts several evidence labels. */
export function Fig2({ id, number, kind = 'Figure', title, note, evidence = ['FORMAL MODEL'], children }: { id: string; number: string; kind?: 'Figure' | 'Interactive'; title: string; note: ReactNode; evidence?: EvidenceLabel[]; children: ReactNode }) {
  return (
    <Figure idPrefix={`uc02-${id}`} number={number} kind={kind} title={title} evidence={evidence} note={note}>
      {children}
    </Figure>
  )
}

/** Small italic helper text under a chart (a fixed note, not a live result). */
export function Hint({ children }: { children: ReactNode }) {
  return <p className="mt-3 text-sm leading-relaxed text-ink-muted">{children}</p>
}

/** Two-column layout (chart | side panel) once the figure is at least `min` wide (container query), stacked below. */
export function Split({ side, children }: { side: ReactNode; children: ReactNode }) {
  return (
    <div className="@container">
      <div className="grid grid-cols-1 gap-6 @min-[38rem]:grid-cols-[minmax(0,1fr)_13rem]">
        <div className="min-w-0">{children}</div>
        <div className="min-w-0">{side}</div>
      </div>
    </div>
  )
}
