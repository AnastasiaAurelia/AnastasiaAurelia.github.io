import { useId, type ReactNode } from 'react'
import { Figure, useContainerWidth } from '@/components/long-form/chart-kit'
import { ChartPlot, seriesColour, type ChartColour, type ChartCtx } from '@/components/library/prob-kit'
import { HatchDef } from '../uc11/draw'
import { roundHalfUp } from './math-ch03'
import { pieAngles, pieShares } from './math-ch02'

/** Drawing helpers re-used from UC11/UC12 (cross-course imports): panels, live lines, markers, rules, clipping. */
export { Panel, PanelGrid, Lines, Badge } from '../uc11/shared'
export { Area, ClipBox, HRule, Trace, VRule } from '../uc11/chart'
export { ChartMarker } from '../uc11/bars'
export { Arr, EqualWrap, Lbl, OnOff, RectArea, Seg, equalHeight, equalMaxWidth } from '../uc12/shared'

type Evidence = 'FORMAL MODEL' | 'SYNTHESIS'

/** Figure wrapper for UC13 (`idPrefix` uc13-…); `evidence` defaults to FORMAL MODEL. */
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
    <Figure idPrefix={`uc13-${id}`} number={number} kind={kind} title={title} evidence={Array.isArray(evidence) ? evidence : [evidence]} note={note}>
      {children}
    </Figure>
  )
}

/** Fixed-decimal number with thousands separators, true minus, round-half-up and never "-0" or NaN ("—" when not finite). */
export function num(v: number, digits = 2): string {
  if (!Number.isFinite(v)) return '—'
  const r = roundHalfUp(v, digits)
  const s = (r === 0 ? 0 : r).toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits })
  return s.replace('-', '−')
}

/** Like `num` with an explicit + for positive values. */
export function snum(v: number, digits = 2): string {
  const s = num(v, digits)
  return v > 0 && s !== '—' && !/^[0.,]+$/.test(s) ? `+${s}` : s
}

/** A fraction as a percent string with `digits` decimals. */
export const pctText = (frac: number, digits = 1): string => (Number.isFinite(frac) ? `${num(frac * 100, digits)}%` : '—')

/** A share in percent with at most one decimal (70%, 59.5%, 3.2%). */
export const shareText = (percent: number): string => `${Number(percent.toFixed(1))}%`

/** HTML legend chip: a filled box in a series colour at a given opacity (shades of one series), optionally hatched. */
export function Chip({ series, opacity = 1, hatch }: { series: ChartColour; opacity?: number; hatch?: boolean }) {
  const colour = seriesColour(series)
  return (
    <span
      aria-hidden="true"
      className="inline-block h-3 w-4 shrink-0 translate-y-0.5 rounded-[2px] border"
      style={{
        borderColor: colour,
        background: hatch ? `repeating-linear-gradient(45deg, ${colour} 0 2px, var(--color-paper) 2px 5px)` : colour,
        opacity: hatch ? 1 : opacity,
      }}
    />
  )
}

/** Wrapping legend list of `Chip` + text items. */
export function KeyList({ items }: { items: { series: ChartColour; opacity?: number; hatch?: boolean; text: ReactNode }[] }) {
  return (
    <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
      {items.map((it, i) => (
        <li key={i} className="flex items-baseline gap-2">
          <Chip series={it.series} opacity={it.opacity} hatch={it.hatch} />
          <span>{it.text}</span>
        </li>
      ))}
    </ul>
  )
}

/* ───────────── pie chart ───────────── */

export interface PieSlice {
  label: string
  value: number
  series: ChartColour
  opacity?: number
  hatch?: boolean
}

const polar = (cx: number, cy: number, r: number, deg: number): [number, number] => {
  const a = (deg * Math.PI) / 180
  return [cx + r * Math.sin(a), cy - r * Math.cos(a)]
}

/**
 * Pie chart starting at 12 o'clock and running clockwise through `slices` in order. The diameter follows the
 * container (at most `maxDiameter`) unless `scale` is given: area then stays proportional to `scale * total`
 * (so two pies of equal total have equal radius). Slice values are printed inside slices of at least 7 % of the
 * pie; the HTML legend underneath always carries every label with its value and share.
 */
export function Pie({ slices, label, maxDiameter = 250, total }: { slices: PieSlice[]; label: string; maxDiameter?: number; total?: number }) {
  const [ref, width] = useContainerWidth(maxDiameter)
  const hatchId = `uc13hatch${useId().replace(/:/g, '')}`
  const sum = slices.reduce((a, s) => a + s.value, 0)
  const d = Math.max(120, Math.min(maxDiameter, Math.floor(width)))
  const pad = 3
  const r = ((d - 2 * pad) / 2) * Math.sqrt(sum / (total ?? sum))
  const c = d / 2
  const angles = pieAngles(slices.map((s) => s.value))
  const shares = pieShares(slices.map((s) => s.value))
  let start = 0
  const hatchSeries = slices.find((s) => s.hatch)?.series
  return (
    <div ref={ref} className="min-w-0">
      <div className="mx-auto" style={{ width: d }}>
        <svg width={d} height={d} viewBox={`0 0 ${d} ${d}`} role="img" aria-label={label} className="block max-w-full select-none">
          {hatchSeries ? <HatchDef id={hatchId} series={hatchSeries} /> : null}
          {slices.map((s, i) => {
            const a0 = start
            const a1 = start + angles[i]
            start = a1
            if (s.value <= 0) return null
            const fill = s.hatch ? `url(#${hatchId})` : seriesColour(s.series)
            const style = { fill, fillOpacity: s.hatch ? 1 : (s.opacity ?? 1), stroke: s.hatch ? seriesColour(s.series) : 'var(--color-paper)' }
            const [mx, my] = polar(c, c, r * 0.64, (a0 + a1) / 2)
            const text = shares[i] >= 7 ? (
              <text x={mx} y={my + 4} textAnchor="middle" fontSize={12} fontWeight={600} paintOrder="stroke" style={{ fill: 'var(--color-ink)', stroke: 'var(--color-paper)' }} strokeWidth={3} strokeLinejoin="round">
                {Number(s.value.toFixed(2)).toLocaleString('en-US')}
              </text>
            ) : null
            if (angles[i] >= 359.999) {
              return (
                <g key={i}>
                  <circle cx={c} cy={c} r={r} style={style} strokeWidth={1.5} />
                  {text}
                </g>
              )
            }
            const [x0, y0] = polar(c, c, r, a0)
            const [x1, y1] = polar(c, c, r, a1)
            const large = angles[i] > 180 ? 1 : 0
            return (
              <g key={i}>
                <path d={`M${c},${c}L${x0},${y0}A${r},${r} 0 ${large} 1 ${x1},${y1}Z`} style={style} strokeWidth={1.5} strokeLinejoin="round" />
                {text}
              </g>
            )
          })}
        </svg>
      </div>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink">
        {slices.map((s, i) => (
          <li key={i} className="flex items-baseline gap-2">
            <Chip series={s.series} opacity={s.opacity} hatch={s.hatch} />
            <span>
              {s.label} {Number(s.value.toFixed(2)).toLocaleString('en-US')} ({shareText(shares[i])})
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

/* ───────────── grouped bars ───────────── */

export interface BarGroup {
  label: string
  values: number[]
  /** Index of a bar to outline in bold (the winner of a race). */
  outline?: number
}

/**
 * Grouped vertical bar chart on <ChartPlot>: group g sits at x = g, its bars share a band 0.8 wide. Value labels sit above
 * each bar (turned vertical when a bar is narrower than 30 px). `extra` draws on top, in pixel space (it receives the
 * plot context and `barX(group, k)` for the pixel centre of a bar).
 */
export function GroupedBars({
  groups,
  series,
  yDomain,
  yTicks,
  yLabel,
  xLabel,
  label,
  format = (v) => num(v, 1),
  height,
  extra,
}: {
  groups: BarGroup[]
  series: ChartColour[]
  yDomain: [number, number]
  yTicks: number[]
  yLabel: string
  xLabel?: string
  label: string
  format?: (v: number) => string
  height?: (w: number) => number
  extra?: (c: ChartCtx, barX: (group: number, k: number) => number) => ReactNode
}) {
  const n = series.length
  return (
    <ChartPlot
      x={[-0.5, groups.length - 0.5]}
      y={yDomain}
      xTicks={groups.map((_, i) => i)}
      xFormat={(v) => groups[Math.round(v)]?.label ?? ''}
      yTicks={yTicks}
      xLabel={xLabel}
      yLabel={yLabel}
      label={label}
      height={height ?? ((w) => Math.min(380, Math.max(280, w * 0.62)))}
    >
      {(c) => {
        const band = 0.8
        const bw = band / n
        const pxW = Math.abs(c.sx(bw) - c.sx(0))
        const barX = (g: number, k: number) => c.sx(g - band / 2 + bw * (k + 0.5))
        const vertical = pxW < 30
        return (
          <g>
            {groups.map((grp, g) =>
              grp.values.map((v, k) => {
                const x0 = c.sx(g - band / 2 + bw * k)
                const top = c.sy(Math.max(v, 0))
                const bottom = c.sy(Math.min(v, 0))
                const cx = barX(g, k)
                const outlined = grp.outline === k
                return (
                  <g key={`${g}-${k}`}>
                    <rect x={x0 + 1} y={top} width={Math.max(1, pxW - 2)} height={Math.max(0, bottom - top)} style={{ fill: seriesColour(series[k]), fillOpacity: 0.85, stroke: outlined ? 'var(--color-ink)' : seriesColour(series[k]) }} strokeWidth={outlined ? 3 : 1} />
                    {vertical ? (
                      <text transform={`translate(${cx + 4} ${top - 5}) rotate(-90)`} fontSize={11} style={{ fill: 'var(--color-ink)' }} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={3}>
                        {format(v)}
                      </text>
                    ) : (
                      <text x={cx} y={top - 5} textAnchor="middle" fontSize={11} style={{ fill: 'var(--color-ink)' }} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={3}>
                        {format(v)}
                      </text>
                    )}
                  </g>
                )
              }),
            )}
            {extra ? extra(c, barX) : null}
          </g>
        )
      }}
    </ChartPlot>
  )
}
