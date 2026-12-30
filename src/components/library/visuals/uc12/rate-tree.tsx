import type { ReactNode } from 'react'
import { ChartPlot, type ChartCtx } from '@/components/library/prob-kit'
import { Trace } from './shared'

/**
 * Binomial interest-rate tree drawn as dots: dates on the horizontal axis, the rate (percent) on a log vertical axis.
 * Used by f8-2, i8-2 and i9-2. Hollow dots are ordinary nodes, filled dots are exercise (call / prepay) nodes; an
 * optional walked path is drawn as a polyline and the current node is ringed. `children` draws annotations on top.
 */
export interface RateDot {
  t: number
  /** Rate in percent. */
  rate: number
  exercise: boolean
}

const lg = (v: number): number => Math.log10(v)
const decadeLabel = (v: number): string => {
  const x = Math.pow(10, v)
  return x >= 1 ? x.toLocaleString('en-US', { maximumFractionDigits: 0 }) : String(Number(x.toPrecision(1)))
}

export function RateTreeChart({
  dots,
  dateMax,
  label,
  path,
  current,
  yRange,
  height,
  children,
}: {
  dots: RateDot[]
  /** Last date drawn on the horizontal axis (the dots are at dates 0 … dateMax). */
  dateMax: number
  label: string
  /** Walked path as (date, rate in percent) points. */
  path?: { t: number; rate: number }[]
  current?: { t: number; rate: number }
  /** Override of the log10 range of the vertical axis (percent). */
  yRange?: [number, number]
  height?: (w: number) => number
  children?: (c: ChartCtx) => ReactNode
}) {
  const rates = dots.map((d) => d.rate).filter((r) => r > 0 && Number.isFinite(r))
  const lo = yRange ? yRange[0] : Math.floor(lg(Math.min(...rates, 1)) * 2) / 2 - 0.15
  const hi = yRange ? yRange[1] : Math.ceil(lg(Math.max(...rates, 1)) * 2) / 2 + 0.15
  const ticks: number[] = []
  for (let k = Math.ceil(lo); k <= Math.floor(hi); k++) ticks.push(k)
  const small = dateMax > 30
  const step = dateMax > 20 ? 5 : dateMax > 10 ? 2 : 1
  const xTicks = Array.from({ length: Math.floor(dateMax / step) + 1 }, (_, i) => i * step)
  return (
    <ChartPlot
      x={[-0.6, dateMax + 0.6]}
      y={[lo, hi]}
      xTicks={(w) => (w < 400 ? xTicks.filter((t) => t % (step * 2) === 0) : xTicks)}
      yTicks={ticks}
      xFormat={(v) => String(v)}
      yFormat={decadeLabel}
      xLabel="date t (years)"
      yLabel="interest rate, percent (log scale)"
      label={label}
      height={height ?? ((w) => Math.min(440, Math.max(300, w * 0.7)))}
    >
      {(c) => (
        <g>
          {dots.map((d, i) =>
            d.rate > 0 && Number.isFinite(d.rate) ? (
              <circle
                key={i}
                cx={c.sx(d.t)}
                cy={c.sy(lg(d.rate))}
                r={small ? 1.9 : 2.9}
                style={d.exercise ? { fill: 'var(--lib-c3)', stroke: 'var(--lib-c3)' } : { fill: 'var(--color-paper)', stroke: 'var(--lib-c1)' }}
                strokeWidth={1.25}
              />
            ) : null,
          )}
          {path && path.length > 1 ? <Trace pts={path.map((p) => [p.t, lg(p.rate)])} c={c} series="lib-c2" width={2.5} /> : null}
          {path?.map((p, i) => (
            <circle key={`p${i}`} cx={c.sx(p.t)} cy={c.sy(lg(p.rate))} r={4} style={{ fill: 'var(--lib-c2)', stroke: 'var(--color-paper)' }} strokeWidth={1.25} />
          ))}
          {current ? <circle cx={c.sx(current.t)} cy={c.sy(lg(current.rate))} r={8} className="fill-none" style={{ stroke: 'var(--lib-c2)' }} strokeWidth={2.5} /> : null}
          {children ? children(c) : null}
        </g>
      )}
    </ChartPlot>
  )
}
