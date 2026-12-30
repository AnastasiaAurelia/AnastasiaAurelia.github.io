import type { ReactNode } from 'react'
import { ChartPlot, seriesColour, type ChartColour, type ChartCtx } from '@/components/library/prob-kit'
import { HRule } from './chart'
import { SBar } from './draw'

/**
 * Vertical bars over integer positions (ACF / PACF stems) on a <ChartPlot>: zero line, one bar per entry of
 * `values` at x = first + i, optional per-bar colour, and a render prop for overlays (bands, markers, text).
 * Used by UC11 chapters 10 and 12.
 */
export function BarsChart({
  values,
  first = 0,
  series = 'lib-c1',
  colourOf,
  y = [-1, 1],
  yTicks = [-1, -0.5, 0, 0.5, 1],
  x,
  xLabel = 'lag k',
  yLabel,
  label,
  barWidth = 0.5,
  height = (w) => Math.min(300, Math.max(210, w * 0.5)),
  overlay,
}: {
  values: number[]
  first?: number
  series?: ChartColour
  colourOf?: (i: number) => ChartColour
  y?: [number, number]
  yTicks?: number[]
  x?: [number, number]
  xLabel?: string
  yLabel?: string
  label: string
  barWidth?: number
  height?: (w: number) => number
  overlay?: (c: ChartCtx) => ReactNode
}) {
  const last = first + values.length - 1
  const dom: [number, number] = x ?? [first - 0.5, last + 0.5]
  return (
    <ChartPlot
      x={dom}
      y={y}
      xTicks={(w) => {
        const step = w < 380 ? 5 : w < 520 ? 2 : 1
        const out: number[] = []
        for (let k = Math.ceil(dom[0]); k <= dom[1]; k++) if (k % step === 0 || k === first) out.push(k)
        return out
      }}
      yTicks={yTicks}
      xLabel={xLabel}
      yLabel={yLabel}
      label={label}
      height={height}
    >
      {(c) => (
        <g>
          <HRule c={c} y={0} series="muted" dashed={false} width={1} />
          {values.map((v, i) => (Number.isFinite(v) ? <SBar key={i} c={c} x={first + i} w={barWidth} to={v} series={colourOf ? colourOf(i) : series} /> : null))}
          {overlay?.(c)}
        </g>
      )}
    </ChartPlot>
  )
}

/** A point marker for <ChartPlot> children (pixel scales from the context): filled or hollow, several shapes. */
export function ChartMarker({ c, at, shape = 'circle', series = 'lib-c1', size = 5, title }: { c: ChartCtx; at: [number, number]; shape?: 'circle' | 'ring' | 'diamond' | 'square' | 'cross'; series?: ChartColour; size?: number; title?: string }) {
  const x = c.sx(at[0])
  const y = c.sy(at[1])
  const col = seriesColour(series)
  const filled = { fill: col, stroke: 'var(--color-paper)' }
  let body: ReactNode
  switch (shape) {
    case 'ring':
      body = <circle cx={x} cy={y} r={size} style={{ stroke: col, fill: 'var(--color-paper)' }} strokeWidth={2} />
      break
    case 'diamond':
      body = <polygon points={`${x},${y - size * 1.3} ${x + size * 1.3},${y} ${x},${y + size * 1.3} ${x - size * 1.3},${y}`} style={filled} strokeWidth={1.25} />
      break
    case 'square':
      body = <rect x={x - size} y={y - size} width={2 * size} height={2 * size} style={filled} strokeWidth={1.25} />
      break
    case 'cross':
      body = <path d={`M${x - size},${y - size}L${x + size},${y + size}M${x - size},${y + size}L${x + size},${y - size}`} style={{ stroke: col, fill: 'none' }} strokeWidth={2.5} strokeLinecap="round" />
      break
    default:
      body = <circle cx={x} cy={y} r={size} style={filled} strokeWidth={1.25} />
  }
  return (
    <g>
      {title ? <title>{title}</title> : null}
      {body}
    </g>
  )
}
