import type { ReactNode } from 'react'
import { Figure, niceTicks } from '@/components/long-form/chart-kit'
import { SW } from '../uc03/shared'
import type { EvidenceLabel } from '@/content/articles/parse-article-markdown'

export {
  Area,
  BandRect,
  BarLayer,
  BoxClip,
  CheckField,
  ChoiceRow,
  Curve,
  HaloText,
  Pt,
  STROKE,
  SW,
  Seg,
  Tag,
  VLine,
  fmtProb4,
  fx,
  sample,
  seriesColour,
  useSvgId,
} from '../uc03/shared'
export type { ChartColour, ChartCtx } from '../uc03/shared'
export { Hint, IntegerField, LegendList, Lines, Panel, PanelGrid, SelectField, Status } from '../uc03/shared'

/** Figure wrapper for UC09 (idPrefix uc09-<id>); several evidence labels allowed. */
export function Fig({ id, number, kind = 'Figure', title, note, evidence = ['FORMAL MODEL'], children }: { id: string; number: string; kind?: 'Figure' | 'Interactive'; title: string; note: ReactNode; evidence?: EvidenceLabel[]; children: ReactNode }) {
  return (
    <Figure idPrefix={`uc09-${id}`} number={number} kind={kind} title={title} evidence={evidence} note={note}>
      {children}
    </Figure>
  )
}

/** Dollars with thousands separators and no decimals (true minus sign). */
export function usd(v: number, decimals = 0): string {
  if (!Number.isFinite(v)) return '—'
  const t = Math.abs(v).toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
  return `${v < 0 && Number(t.replace(/,/g, '')) !== 0 ? '−' : ''}$${t}`
}

/** Legend swatch: filled box in series colour i (0 = c1 … 3 = c4), optionally pale. */
export function boxSw(i: 0 | 1 | 2 | 3, pale?: boolean): ReactNode {
  return <span className={`block h-3 w-5 rounded-[2px] ${SW[i]} ${pale ? 'opacity-30' : ''}`} />
}

/** Tick values in [lo, hi] only (niceTicks can overshoot the domain). */
export const tidy = (lo: number, hi: number, target = 5): number[] => niceTicks(lo, hi, target).filter((t) => t >= lo - 1e-9 && t <= hi + 1e-9)

/** Plain integer with thousands separators. */
export const thousands = (v: number) => Math.round(v).toLocaleString('en-US')

/** Small "tick" marks for thinning an integer x axis on narrow plots: every `step`-th value of 0..n. */
export function thinTicks(n: number, width: number): number[] {
  const per = Math.max(1, Math.ceil(((n + 1) * 26) / Math.max(120, width - 70)))
  const out: number[] = []
  for (let k = 0; k <= n; k += per) out.push(k)
  return out
}
