import { useId, type ReactNode } from 'react'
import { niceTicks } from '@/components/long-form/chart-kit'
import { ChartPlot, HaloText, seriesColour, type ChartColour, type ChartCtx } from '@/components/library/prob-kit'
import { WidthBox } from '@/components/library/viz-kit'
import { HatchDef, VBracket } from '../uc11/draw'
import { wrapWords } from '../uc13/draw'

/**
 * Generic stacked bars for UC18 (chapters 4–6): vertical stacks with signed segments, hatching, value labels, category
 * labels, and horizontal single-bar stacks. Segment labels sit inside a block tall enough for 11 px text; thin blocks put
 * the label above (top block) or leave it to the readouts.
 */

export interface StackSeg {
  /** Signed value: the block runs from the running total to the running total + value. */
  value: number
  series: ChartColour
  opacity?: number
  /** Diagonal hatching in `series` (an amount that was already counted, a liquidation value …). */
  hatch?: boolean
  /** Label (default: the value, thousands-separated, true minus). */
  text?: string
  /** Bold outline. */
  outline?: boolean
}
export interface StackBar {
  /** Position on the x axis (data units). */
  x: number
  segs: StackSeg[]
  /** Category label under the bar. */
  cat?: string
  /** Text above the whole stack (total). */
  top?: string
  /** Bracket drawn left of the bar spanning [from, to] in data units (e.g. the inputs part of a revenue bar). */
  bracket?: [number, number]
}

export const fmtInt = (v: number): string => {
  const r = Math.round(v * 100) / 100
  return (r === 0 ? 0 : r).toLocaleString('en-US', { maximumFractionDigits: 2 }).replace('-', '−')
}

const extent = (bars: StackBar[]): [number, number] => {
  let lo = 0
  let hi = 0
  for (const b of bars) {
    let base = 0
    for (const s of b.segs) {
      base += s.value
      lo = Math.min(lo, base)
      hi = Math.max(hi, base)
    }
  }
  return [lo, hi]
}

export function StackBars({
  bars,
  domain,
  y,
  yTicks,
  yLabel,
  label,
  barW = 0.8,
  height = 300,
  overlay,
  groups,
}: {
  bars: StackBar[]
  domain: [number, number]
  /** Fixed y domain (default: from the data, 0-based, with room for the labels above). */
  y?: [number, number]
  yTicks?: number[]
  yLabel: string
  label: string
  barW?: number
  height?: number
  /** Group labels drawn on a second row under the category labels, centred on `x`. */
  groups?: { x: number; text: string }[]
  overlay?: (c: ChartCtx) => ReactNode
}) {
  const uid = `uc18sb${useId().replace(/:/g, '')}`
  const [lo, hi] = extent(bars)
  const dom: [number, number] = y ?? [lo < 0 ? lo * 1.2 : 0, hi > 0 ? hi * 1.12 : 1]
  const ticks = yTicks ?? niceTicks(dom[0], dom[1], 5)
  const hatchSeries = Array.from(new Set(bars.flatMap((b) => b.segs.filter((s) => s.hatch).map((s) => s.series))))
  const xs = bars.map((b) => b.x).sort((a, b) => a - b)
  let gap = Infinity
  for (let i = 1; i < xs.length; i++) gap = Math.min(gap, xs[i] - xs[i - 1])
  if (!Number.isFinite(gap)) gap = 1
  return (
    <WidthBox>
      {(width) => {
        const slot = ((width - 76) / (domain[1] - domain[0])) * gap
        const chars = Math.max(3, Math.floor((slot - 2) / 5.9))
        const catLines = Math.max(0, ...bars.map((b) => (b.cat ? wrapWords(b.cat, chars).length : 0)))
        const groupRow = groups && groups.length > 0 ? 1 : 0
        const pad = 13 * catLines + (groupRow ? 18 : 0)
        return (
          <ChartPlot x={domain} y={dom} xTicks={[]} yTicks={ticks} yFormat={fmtInt} yLabel={yLabel} label={label} padBottom={pad} height={() => height + pad}>
            {(c) => (
              <g>
                {hatchSeries.map((s) => (
                  <HatchDef key={s} id={`${uid}${s}`} series={s} />
                ))}
                <line x1={c.box.l} x2={c.box.r} y1={c.sy(0)} y2={c.sy(0)} className="stroke-ink-muted" strokeWidth={1.25} />
                {bars.map((b, bi) => {
                  const l = c.sx(b.x - barW / 2)
                  const r = c.sx(b.x + barW / 2)
                  let base = 0
                  const topY = Math.min(...[0, ...b.segs.map((_, k) => b.segs.slice(0, k + 1).reduce((a, s) => a + s.value, 0))].map(c.sy))
                  return (
                    <g key={bi}>
                      {b.segs.map((s, k) => {
                        const from = base
                        base += s.value
                        if (s.value === 0) return null
                        const y0 = c.sy(from)
                        const y1 = c.sy(base)
                        const top = Math.min(y0, y1)
                        const h = Math.abs(y1 - y0)
                        const col = seriesColour(s.series)
                        const txt = s.text ?? fmtInt(s.value)
                        const last = k === b.segs.length - 1
                        return (
                          <g key={k}>
                            <rect x={l} y={top} width={Math.max(1, r - l)} height={h} style={{ fill: s.hatch ? `url(#${uid}${s.series})` : col, fillOpacity: s.hatch ? 1 : (s.opacity ?? 0.85), stroke: s.outline ? 'var(--color-ink)' : col }} strokeWidth={s.outline ? 2.5 : 1}>
                              <title>{txt}</title>
                            </rect>
                            {h >= 12 ? (
                              <text x={(l + r) / 2} y={top + h / 2 + 4} textAnchor="middle" fontSize={11} fontWeight={600} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={3.5} style={{ fill: 'var(--color-ink)' }}>
                                {txt}
                              </text>
                            ) : last && !b.top && s.value > 0 ? (
                              <HaloText x={(l + r) / 2} y={top - 5} anchor="middle" size={11} bold>
                                {txt}
                              </HaloText>
                            ) : null}
                          </g>
                        )
                      })}
                      {b.top ? (
                        <HaloText x={(l + r) / 2} y={topY - 5} anchor="middle" size={11} bold>
                          {b.top}
                        </HaloText>
                      ) : null}
                      {b.bracket ? <VBracket x={l - 3} y1={c.sy(b.bracket[0])} y2={c.sy(b.bracket[1])} dir={-1} series="lib-c4" /> : null}
                      {b.cat ? (
                        <text x={(l + r) / 2} y={c.box.b + 15} textAnchor="middle" className="fill-ink-muted text-[11px]">
                          {wrapWords(b.cat, chars).map((ln, k) => (
                            <tspan key={k} x={(l + r) / 2} dy={k === 0 ? 0 : 13}>
                              {ln}
                            </tspan>
                          ))}
                        </text>
                      ) : null}
                    </g>
                  )
                })}
                {groups?.map((g, gi) => (
                  <text key={gi} x={c.sx(g.x)} y={c.box.b + 15 + 13 * catLines + 4} textAnchor="middle" fontSize={11} fontWeight={700} style={{ fill: 'var(--color-ink)' }}>
                    {g.text}
                  </text>
                ))}
                {overlay?.(c)}
              </g>
            )}
          </ChartPlot>
        )
      }}
    </WidthBox>
  )
}

/* ───────────── horizontal stacked bar on a ChartPlot ───────────── */

export interface HSeg {
  from: number
  to: number
  series: ChartColour
  opacity?: number
  hatch?: boolean
  text?: string
}

/**
 * One horizontal bar (pixel row `row` of a ChartPlot whose x axis is the amount) split into segments. Labels sit inside a
 * segment wide enough for them, otherwise above it (`above`) — callers keep those short.
 */
export function HBar({ c, row, h = 26, segs, hatchId }: { c: ChartCtx; row: number; h?: number; segs: HSeg[]; hatchId?: (series: ChartColour) => string }) {
  return (
    <g>
      {segs.map((s, k) => {
        if (!(s.to > s.from)) return null
        const l = c.sx(s.from)
        const r = c.sx(s.to)
        const col = seriesColour(s.series)
        const wide = r - l >= (s.text?.length ?? 0) * 6.4 + 8
        return (
          <g key={k}>
            <rect x={l} y={row - h / 2} width={Math.max(1, r - l)} height={h} style={{ fill: s.hatch && hatchId ? `url(#${hatchId(s.series)})` : col, fillOpacity: s.hatch ? 1 : (s.opacity ?? 0.85), stroke: col }} strokeWidth={1}>
              <title>{s.text}</title>
            </rect>
            {s.text ? (
              wide ? (
                <text x={(l + r) / 2} y={row + 4} textAnchor="middle" fontSize={11} fontWeight={600} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={3.5} style={{ fill: 'var(--color-ink)' }}>
                  {s.text}
                </text>
              ) : (
                <HaloText x={(l + r) / 2} y={row - h / 2 - 5} anchor="middle" size={11} bold>
                  {s.text}
                </HaloText>
              )
            ) : null}
          </g>
        )
      })}
    </g>
  )
}
