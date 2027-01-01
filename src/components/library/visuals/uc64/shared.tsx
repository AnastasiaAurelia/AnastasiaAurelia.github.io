import { type ReactNode } from 'react'
import { Figure } from '@/components/long-form/chart-kit'
import type { EvidenceLabel } from '@/content/articles/parse-article-markdown'

/** Re-used building blocks (cross-course imports): chart parts, HTML legends, diagram parts, hatch pattern. */
export { Arr, Key, Lbl, Panel, PanelGrid, Lines, Reading, Seg, Trace, VRule, ClipBox, ChartMarker, Area, EqualWrap } from '../uc17/shared'
export { HRule } from '../uc11/chart'
export { HatchDef, HBracket } from '../uc11/draw'
export { SelectField } from '../uc02/shared'
export { DArrow, DBox, DText, StaticFrame, DiagramFrame, roleColour, type Pnt, type Role } from '../uc10/diagram'

/** Figure wrapper for UC64 (idPrefix uc64-<id>); evidence defaults to FORMAL MODEL. */
export function Fig({
  id,
  number,
  kind = 'Figure',
  title,
  note,
  evidence = ['FORMAL MODEL'],
  children,
}: {
  id: string
  number: string
  kind?: 'Figure' | 'Interactive'
  title: string
  note: ReactNode
  evidence?: EvidenceLabel[]
  children: ReactNode
}) {
  return (
    <Figure idPrefix={`uc64-${id}`} number={number} kind={kind} title={title} evidence={evidence} note={note}>
      {children}
    </Figure>
  )
}

/** Fixed decimals with a true minus; a dash instead of NaN/Infinity. */
export function f(v: number | null | undefined, digits = 2): string {
  if (v === null || v === undefined || !Number.isFinite(v)) return '—'
  const t = v.toFixed(digits)
  return Number(t) === 0 ? (0).toFixed(digits) : t.replace('-', '−')
}

/** Integer with thousands separators. */
export const thousands = (v: number): string => Math.round(v).toLocaleString('en-US')

/** Small coloured status chip. */
export function Chip({ tone = 'muted', children }: { tone?: 'ok' | 'warn' | 'muted'; children: ReactNode }) {
  const colour = tone === 'ok' ? 'var(--lib-c2)' : tone === 'warn' ? 'var(--lib-c4)' : 'var(--color-ink-muted)'
  return (
    <span aria-live="polite" className="inline-block rounded-sm border px-2 py-1 font-mono text-sm text-ink" style={{ borderColor: colour }}>
      {children}
    </span>
  )
}

/** Wide, multi-column text for notes under a figure. */
export function Note({ children }: { children: ReactNode }) {
  return <p className="mt-2 text-sm leading-snug text-ink-muted">{children}</p>
}
