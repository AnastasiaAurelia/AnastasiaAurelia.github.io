import type { ReactNode } from 'react'
import { Figure } from '@/components/long-form/chart-kit'

/** Figure wrapper for UC01: every figure here is a formal model. */
export function Fig({ id, number, kind = 'Figure', title, note, children }: { id: string; number: string; kind?: 'Figure' | 'Interactive'; title: string; note: ReactNode; children: ReactNode }) {
  return (
    <Figure idPrefix={`uc01-${id}`} number={number} kind={kind} title={title} evidence={['FORMAL MODEL']} note={note}>
      {children}
    </Figure>
  )
}

/** Panels side by side once the figure itself is wide enough (container query), stacked otherwise. */
export function PanelGrid({ cols = 2, children }: { cols?: 2 | 3; children: ReactNode }) {
  return (
    <div className="@container">
      <div className={cols === 3 ? 'grid grid-cols-1 gap-8 @min-[56rem]:grid-cols-3 @min-[56rem]:gap-4' : 'grid grid-cols-1 gap-8 @min-[40rem]:grid-cols-2 @min-[40rem]:gap-6'}>{children}</div>
    </div>
  )
}

export function Panel({ title, children, footer }: { title: string; children: ReactNode; footer?: ReactNode }) {
  return (
    <div className="min-w-0">
      <p className="label-mono mb-2 text-ink-muted">{title}</p>
      {children}
      {footer ? <div className="mt-2 text-sm leading-relaxed text-ink-muted">{footer}</div> : null}
    </div>
  )
}

/** Live readout block: several lines announced politely together. */
export function Lines({ children, mono }: { children: ReactNode; mono?: boolean }) {
  return (
    <div aria-live="polite" className={`mt-4 space-y-1 text-sm leading-relaxed text-ink ${mono ? 'font-mono' : ''}`}>
      {children}
    </div>
  )
}

export function LegendList({ children }: { children: ReactNode }) {
  return <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">{children}</ul>
}
