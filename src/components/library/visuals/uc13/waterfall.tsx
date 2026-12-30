import type { ReactNode } from 'react'
import { useContainerWidth } from '@/components/long-form/chart-kit'
import { ChartPlot, type ChartColour, type ChartCtx } from '@/components/library/prob-kit'
import { CatLabels, Segment, catLines } from './draw'
import { HRule, Seg, num } from './shared'

/** Drawing helpers for UC13 chapters 10–12: a vertical waterfall (bridge) chart and an axis-break mark. */

const halo = { paintOrder: 'stroke', stroke: 'var(--color-paper)' } as const

/** Zigzag on the y axis near the bottom of the plot: the axis does not start at zero. */
export function AxisBreak({ c, up = 12 }: { c: ChartCtx; up?: number }) {
  const x = c.box.l
  const y = c.box.b - up
  return (
    <g aria-hidden="true">
      <rect x={x - 7} y={y - 7} width={14} height={14} style={{ fill: 'var(--color-paper)' }} />
      <path d={`M${x - 7},${y + 5}L${x - 3},${y - 5}L${x + 1},${y + 5}L${x + 5},${y - 5}L${x + 7},${y}`} className="fill-none" style={{ stroke: 'var(--color-ink-muted)' }} strokeWidth={1.5} />
    </g>
  )
}

/** Value label for a bar of x-centre `cx` anchored at pixel `y`; vertical when `vertical`. `below` puts it under `y`. */
export function BarLabel({ cx, y, text, vertical, below, bold = true }: { cx: number; y: number; text: string; vertical?: boolean; below?: boolean; bold?: boolean }) {
  const common = { fontSize: 11, fontWeight: bold ? 600 : 400, ...halo, strokeWidth: 3.5, style: { fill: 'var(--color-ink)' } }
  if (vertical) {
    return (
      <text transform={`translate(${cx + 4} ${below ? y + 6 : y - 6}) rotate(-90)`} textAnchor={below ? 'end' : 'start'} {...common}>
        {text}
      </text>
    )
  }
  return (
    <text x={cx} y={below ? y + 14 : y - 6} textAnchor="middle" {...common}>
      {text}
    </text>
  )
}

export interface WaterStep {
  label: string
  value: number
  /** Total bar drawn from 0 to `value` (and resetting the running level); otherwise a floating change. */
  total?: boolean
  series: ChartColour
  /** Overrides the printed value. */
  text?: string
}

/** Running levels of a waterfall: for each step its [from, to] and the level after it. */
export function waterLevels(steps: WaterStep[]): { from: number; to: number }[] {
  let level = 0
  return steps.map((s) => {
    const from = s.total ? 0 : level
    const to = s.total ? s.value : level + s.value
    level = to
    return { from, to }
  })
}

/**
 * Vertical waterfall on <ChartPlot>: step i sits at x = i. Totals start at 0, changes float from the running level, thin
 * connectors join the bars, values are printed above (rising) or below (falling) each bar. When the slot is narrower than
 * 64 px the category labels become step numbers and an HTML ordered list carries the names.
 */
export function Waterfall({
  steps,
  y,
  yTicks,
  yLabel,
  label,
  format = (v) => num(v, 2),
  height = (w) => Math.min(420, Math.max(320, w * 0.8)),
  overlay,
  extraRight = 14,
}: {
  steps: WaterStep[]
  y: [number, number]
  yTicks: number[]
  yLabel: string
  label: string
  format?: (v: number) => string
  height?: (w: number) => number
  overlay?: (c: ChartCtx) => ReactNode
  extraRight?: number
}) {
  const [ref, width] = useContainerWidth(560)
  const n = steps.length
  const slot = Math.max(10, (width - 62 - extraRight) / (n + 0.2))
  const compact = slot < 64
  const labels = compact ? steps.map((_, i) => String(i + 1)) : steps.map((s) => s.label)
  const lines = catLines(labels, slot)
  const levels = waterLevels(steps)
  const vertical = slot < 40
  const bw = 0.64
  return (
    <div ref={ref} className="min-w-0">
      <ChartPlot x={[-0.6, n - 0.4]} y={y} xTicks={[]} yTicks={yTicks} yLabel={yLabel} label={label} padBottom={13 * (lines - 1)} padRight={extraRight} height={height}>
        {(c) => (
          <g>
            {y[0] < 0 ? <HRule c={c} y={0} series="lib-ink" dashed={false} width={1.75} /> : null}
            {steps.map((s, i) => {
              const { from, to } = levels[i]
              const rising = s.total ? s.value >= 0 : s.value >= 0
              const edge = rising ? Math.max(from, to) : Math.min(from, to)
              const text = s.text ?? (s.total ? format(s.value) : `${s.value > 0 ? '+' : s.value < 0 ? '−' : ''}${format(Math.abs(s.value))}`)
              return (
                <g key={i}>
                  <Segment c={c} x={i} w={bw} from={from} to={to} series={s.series} />
                  {i < n - 1 ? <Seg c={c} a={[i + bw / 2, to]} b={[i + 1 - bw / 2, to]} series="muted" width={1} /> : null}
                  <BarLabel cx={c.sx(i)} y={c.sy(edge)} text={text} vertical={vertical} below={!rising} />
                </g>
              )
            })}
            <CatLabels c={c} labels={labels} />
            {overlay?.(c)}
          </g>
        )}
      </ChartPlot>
      {compact ? (
        <ol className="mt-2 space-y-0.5 text-sm leading-snug text-ink-muted">
          {steps.map((s, i) => (
            <li key={i} className="flex gap-2">
              <span className="w-5 shrink-0 text-right tabular-nums">{i + 1}.</span>
              <span>{s.label}</span>
            </li>
          ))}
        </ol>
      ) : null}
    </div>
  )
}
