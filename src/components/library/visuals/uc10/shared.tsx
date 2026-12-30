import { useState, type ReactNode } from 'react'
import { Figure } from '@/components/long-form/chart-kit'
import type { EvidenceLabel } from '@/content/articles/parse-article-markdown'

export {
  Area,
  BandRect,
  BoxClip,
  CheckField,
  Curve,
  HaloText,
  Hint,
  IntegerField,
  LegendList,
  Lines,
  Panel,
  PanelGrid,
  Pt,
  STROKE,
  SW,
  Seg,
  SelectField,
  Status,
  Tag,
  VLine,
  fx,
  sample,
  seriesColour,
  thinTicks,
  tidy,
  useSvgId,
  boxSw,
} from '../uc09/shared'
export type { ChartColour, ChartCtx } from '../uc09/shared'
import { BoxClip, useSvgId, type ChartCtx } from '../uc09/shared'

/** Clips its children to the plot box of a <ChartPlot> (curves that leave the axis range end at the frame). */
export function ClipG({ c, children }: { c: ChartCtx; children: ReactNode }) {
  const id = useSvgId()
  return (
    <g>
      <BoxClip c={c} id={id} />
      <g clipPath={`url(#${id})`}>{children}</g>
    </g>
  )
}

/** Figure wrapper for UC10 (idPrefix uc10-<id>); several evidence labels allowed. */
export function Fig({ id, number, kind = 'Figure', title, note, evidence = ['FORMAL MODEL'], children }: { id: string; number: string; kind?: 'Figure' | 'Interactive'; title: string; note: ReactNode; evidence?: EvidenceLabel[]; children: ReactNode }) {
  return (
    <Figure idPrefix={`uc10-${id}`} number={number} kind={kind} title={title} evidence={evidence} note={note}>
      {children}
    </Figure>
  )
}

/** Fixed decimals with a true minus sign, never "−0.00", never NaN (a dash instead). */
export function f(v: number | null | undefined, digits = 2): string {
  if (v === null || v === undefined || !Number.isFinite(v)) return '—'
  const t = v.toFixed(digits)
  return (Number(t) === 0 ? t.replace('-', '') : t).replace('-', '−')
}

/** Thin every n-th element so that very long series stay cheap to draw (always keeps the last point). */
export function decimate<T>(a: T[], max = 700): T[] {
  if (a.length <= max) return a
  const step = Math.ceil(a.length / max)
  const out = a.filter((_, i) => i % step === 0)
  if (out[out.length - 1] !== a[a.length - 1]) out.push(a[a.length - 1])
  return out
}

/**
 * Wraps number fields: when a typed value falls outside [min, max] a worded message is shown ("outside the allowed
 * range"). The field itself limits the value to the nearest end; the message tells the reader it did so.
 */
export function RangeGuard({ min, max, name, children }: { min: number; max: number; name: string; children: ReactNode }) {
  const [msg, setMsg] = useState<string | null>(null)
  const check = (el: EventTarget) => {
    if (!(el instanceof HTMLInputElement) || el.type !== 'text') return
    const v = Number(el.value.replace(/[,\s]/g, ''))
    if (el.value.trim() === '' || !Number.isFinite(v)) return
    setMsg(v < min || v > max ? `${name}: outside the allowed range (${min} to ${max}); the value was limited to the nearest end` : null)
  }
  return (
    <div onBlurCapture={(e) => check(e.target)} onKeyDownCapture={(e) => e.key === 'Enter' && check(e.target)} onChangeCapture={() => setMsg(null)} className="min-w-0">
      {children}
      <p role="status" aria-live="polite" className={`text-xs leading-snug text-accent ${msg ? 'mt-1' : 'sr-only'}`}>
        {msg ?? ''}
      </p>
    </div>
  )
}
