import type { ReactNode } from 'react'
import { useContainerWidth } from '@/components/long-form/chart-kit'
import { useDeclutter } from './declutter'
import { fmtTick, type Series } from './viz-kit'

/**
 * Drawing primitives for probability figures (bars, stems, discrete series, histograms).
 *  - `ChartPlot`: a chart with axes on the LEFT and BOTTOM edges (not through the origin, unlike <Plane>), so bars
 *    and stems that start at 0 or at integer positions are never cut by an axis. Children get a scale context.
 *  - `seriesColour`: series name → CSS colour (design-token variables only).
 *  - `SlotRow`: one horizontal strip of equal-width cells (Bernoulli-process time slots), arrivals filled.
 * Colours come from the series variables and design tokens; text is ≥ 11 px.
 */

export type ChartColour = Series | 'lib-ink' | 'muted'
export const seriesColour = (s: ChartColour): string => (s === 'muted' ? 'var(--color-ink-muted)' : `var(--${s})`)

export interface ChartCtx {
  sx: (v: number) => number
  sy: (v: number) => number
  /** Plot-area rectangle in pixels. */
  box: { l: number; r: number; t: number; b: number }
  width: number
  height: number
}

export function ChartPlot({
  x,
  y,
  xTicks,
  yTicks,
  xFormat = fmtTick,
  yFormat = fmtTick,
  xLabel,
  yLabel,
  label,
  height,
  padBottom = 0,
  padRight = 14,
  children,
}: {
  /** Pixels reserved at the right of the plot box (default 14); use ~56 to draw a second y axis in the children. */
  padRight?: number
  /** Extra pixels reserved under the tick labels (for brackets drawn below the axis); the axis title stays at the bottom. */
  padBottom?: number
  x: [number, number]
  y: [number, number]
  /** Tick values, or a function of the measured width (to thin them on narrow screens). */
  xTicks: number[] | ((width: number) => number[])
  yTicks: number[]
  xFormat?: (v: number) => string
  yFormat?: (v: number) => string
  xLabel?: string
  yLabel?: string
  label: string
  /** Height as a function of the measured width (default: 55 % of the width, 240–380 px). */
  height?: (width: number) => number
  children: (c: ChartCtx) => ReactNode
}) {
  const [ref, width] = useContainerWidth(560)
  useDeclutter(ref)
  const pad = { l: yLabel ? 62 : 46, r: padRight, t: 12, b: (xLabel ? 48 : 28) + padBottom }
  const h = Math.round(height ? height(width) : Math.min(380, Math.max(240, width * 0.55)))
  // Floor of 60 px (not larger): a bigger floor pushes the right padding, where annotations live, outside the svg.
  const iw = Math.max(60, width - pad.l - pad.r)
  const ih = h - pad.t - pad.b
  const sx = (v: number) => pad.l + ((v - x[0]) / (x[1] - x[0])) * iw
  const sy = (v: number) => pad.t + (1 - (v - y[0]) / (y[1] - y[0])) * ih
  const xt = typeof xTicks === 'function' ? xTicks(width) : xTicks
  const box = { l: pad.l, r: pad.l + iw, t: pad.t, b: pad.t + ih }
  return (
    <div ref={ref} className="lib-viz w-full min-w-0">
      <svg width={width} height={h} viewBox={`0 0 ${width} ${h}`} role="img" aria-label={label} className="block max-w-full select-none">
        <g className="stroke-line" strokeWidth={1}>
          {yTicks.map((t) => (
            <line key={`gy${t}`} x1={box.l} x2={box.r} y1={sy(t)} y2={sy(t)} />
          ))}
        </g>
        <g className="stroke-ink-muted" strokeWidth={1.25}>
          <line x1={box.l} x2={box.r} y1={box.b} y2={box.b} />
          <line x1={box.l} x2={box.l} y1={box.t} y2={box.b} />
        </g>
        <g className="fill-ink-muted text-[11px]">
          {xt.map((t) => (
            <text key={`tx${t}`} x={sx(t)} y={box.b + 15} textAnchor="middle">
              {xFormat(t)}
            </text>
          ))}
          {yTicks.map((t) => (
            <text key={`ty${t}`} x={box.l - 6} y={sy(t) + 4} textAnchor="end">
              {yFormat(t)}
            </text>
          ))}
        </g>
        <g className="fill-ink-muted text-[12px]">
          {xLabel ? (
            <text x={(box.l + box.r) / 2} y={h - 6} textAnchor="middle">
              {xLabel}
            </text>
          ) : null}
          {yLabel ? (
            <text transform={`translate(13 ${(box.t + box.b) / 2}) rotate(-90)`} textAnchor="middle">
              {yLabel}
            </text>
          ) : null}
        </g>
        {children({ sx, sy, box, width, height: h })}
      </svg>
    </div>
  )
}

/** Text with a paper-coloured halo so it stays legible over bars and lines. */
export function HaloText({ x, y, children, anchor = 'start', series, size = 12, bold }: { x: number; y: number; children: ReactNode; anchor?: 'start' | 'middle' | 'end'; series?: ChartColour; size?: number; bold?: boolean }) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={bold || series ? 600 : 400} style={{ fill: series ? seriesColour(series) : 'var(--color-ink)' }} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={4}>
      {children}
    </text>
  )
}

/**
 * A strip of `slots` equal-width cells (x from `x0`, width `w`) at vertical position `y`; cells whose 1-based slot
 * number is in `filled` are painted in `series`, those in `outlined` get a heavy outline (collisions).
 */
export function SlotRow({
  slots,
  filled,
  series,
  x0,
  w,
  y,
  h = 20,
  outlined,
  outlineSeries = 'lib-ink',
  title,
}: {
  slots: number
  filled: number[]
  series: ChartColour
  x0: number
  w: number
  y: number
  h?: number
  outlined?: number[]
  outlineSeries?: ChartColour
  title?: string
}) {
  const cw = w / slots
  return (
    <g>
      {title ? <title>{title}</title> : null}
      <rect x={x0} y={y} width={w} height={h} className="fill-none stroke-line" strokeWidth={1} />
      {Array.from({ length: slots }, (_, i) => (
        <rect key={i} x={x0 + i * cw} y={y} width={cw} height={h} className="stroke-line" strokeWidth={0.75} style={{ fill: filled.includes(i + 1) ? seriesColour(series) : 'transparent', fillOpacity: filled.includes(i + 1) ? 0.9 : 0 }} />
      ))}
      {(outlined ?? []).map((s) => (
        <rect key={`o${s}`} x={x0 + (s - 1) * cw - 1} y={y - 2} width={cw + 2} height={h + 4} style={{ fill: 'none', stroke: seriesColour(outlineSeries) }} strokeWidth={2.5} />
      ))}
    </g>
  )
}
