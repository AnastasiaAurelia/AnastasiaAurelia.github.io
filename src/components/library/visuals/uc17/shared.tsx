import { useId, type ReactNode } from 'react'
import { Figure } from '@/components/long-form/chart-kit'
import type { ChartColour, ChartCtx } from '@/components/library/prob-kit'
import { LegendItem, type Series } from '@/components/library/viz-kit'
import { Arr } from '../uc12/shared'
import { HatchDef, VBracket } from '../uc11/draw'

/** Drawing helpers shared with UC11/UC12/UC13 (cross-course imports): panels, rules, markers, labels, areas. */
export { Panel, PanelGrid, Lines } from '../uc11/shared'
export { Area, ClipBox, HRule, Trace, VRule } from '../uc11/chart'
export { ChartMarker } from '../uc11/bars'
export { Arr, EqualWrap, Lbl, RectArea, Seg, equalHeight, equalMaxWidth } from '../uc12/shared'
export { num, snum } from '../uc13/shared'
export { SelectField } from '../uc02/shared'
export { SBar } from '../uc11/draw'

type Evidence = 'FORMAL MODEL' | 'SYNTHESIS'

/** Figure wrapper for UC17 (`idPrefix` uc17-…); `evidence` defaults to FORMAL MODEL. */
export function Fig({
  id,
  number,
  kind = 'Figure',
  title,
  note,
  evidence = 'FORMAL MODEL',
  children,
}: {
  id: string
  number: string
  kind?: 'Figure' | 'Interactive'
  title: string
  note: ReactNode
  evidence?: Evidence | Evidence[]
  children: ReactNode
}) {
  return (
    <Figure idPrefix={`uc17-${id}`} number={number} kind={kind} title={title} evidence={Array.isArray(evidence) ? evidence : [evidence]} note={note}>
      {children}
    </Figure>
  )
}

/** Double-headed arrow between two data points of a <ChartPlot>. */
export function DArr({ c, a, b, series = 'muted', width = 1.5 }: { c: ChartCtx; a: [number, number]; b: [number, number]; series?: ChartColour; width?: number }) {
  return (
    <g>
      <Arr c={c} from={a} to={b} series={series} width={width} />
      <Arr c={c} from={b} to={a} series={series} width={width} />
    </g>
  )
}

/** HTML legend (series swatch + text), wrapping, for figures whose in-chart labels are kept short. */
export function Key({ items }: { items: { series: Series | 'lib-ink'; text: ReactNode }[] }) {
  return (
    <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
      {items.map((it, i) => (
        <LegendItem key={i} series={it.series}>
          {it.text}
        </LegendItem>
      ))}
    </ul>
  )
}

/** Full-sentence descriptions of what a figure labels (the in-chart labels are short so they stay ≥ 11 px at any width). */
export function Reading({ items }: { items: ReactNode[] }) {
  return (
    <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-snug text-ink-muted">
      {items.map((t, i) => (
        <li key={i}>{t}</li>
      ))}
    </ul>
  )
}

/** True while the measured chart is too narrow for long labels (container-aware, never viewport-based). */
export const narrow = (c: ChartCtx, limit = 430): boolean => c.width < limit

/** Horizontal tick helper: every `step` from `lo` to `hi` (inclusive), thinned to every second tick below `thinBelow` px. */
export const ticks = (lo: number, hi: number, step: number): number[] => {
  const out: number[] = []
  for (let v = lo; v <= hi + 1e-9; v += step) out.push(Number(v.toFixed(10)))
  return out
}
export const thin = (all: number[], width: number, below = 380): number[] => (width < below ? all.filter((_, i) => i % 2 === 0) : all)

/** Closed polygon (data coordinates) filled with a diagonal hatch in `series` — marks transfers and "given up" regions. */
export function HatchArea({ pts, c, series = 'lib-c3' }: { pts: [number, number][]; c: ChartCtx; series?: ChartColour }) {
  const pid = `uc17hatch${useId().replace(/:/g, '')}`
  const d = pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${c.sx(x).toFixed(2)},${c.sy(y).toFixed(2)}`).join('')
  return (
    <g>
      <HatchDef id={pid} series={series} />
      <path d={`${d}Z`} style={{ fill: `url(#${pid})`, fillOpacity: 0.55 }} stroke="none" />
    </g>
  )
}

/** Vertical bracket spanning data y1…y2, drawn at pixel offset `dx` from the data x = `at`, ends turned right. */
export function YBracket({ c, at = 0, dx = 8, y1, y2, series = 'muted' }: { c: ChartCtx; at?: number; dx?: number; y1: number; y2: number; series?: ChartColour }) {
  return <VBracket x={c.sx(at) + dx} y1={c.sy(y1)} y2={c.sy(y2)} dir={1} series={series} />
}

/** Small captioned table under a figure (header row + rows whose first cell is a row header). */
export function InsetTable({ caption, head, rows }: { caption: string; head: string[]; rows: (string | number)[][] }) {
  return (
    <div className="mt-3 overflow-x-auto">
      <table className="w-full text-left text-sm text-ink-muted">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>
            {head.map((h, i) => (
              <th key={i} className="pr-3 font-medium text-ink">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody aria-live="polite">
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((v, j) =>
                j === 0 ? (
                  <th key={j} className="pr-3 font-medium text-ink">
                    {v}
                  </th>
                ) : (
                  <td key={j} className="pr-3">
                    {v}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
