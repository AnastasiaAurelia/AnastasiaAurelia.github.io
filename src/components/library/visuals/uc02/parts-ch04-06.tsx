import type { ReactNode } from 'react'
import { HaloText, seriesColour, type ChartColour, type ChartCtx } from '@/components/library/prob-kit'

/**
 * Drawing helpers shared by UC02 chapters 4–6 for <ChartPlot> figures (pixel scales): bars, stems with dots,
 * dashed vertical markers and fraction tick labels. Colours come from the series variables only.
 */

/** Filled bars centred at `xs` with pixel width `w`; a mass above 0 never collapses below 1.5 px (flat stem, never clipped). */
export function Bars({ c, xs, ys, w, series = 'lib-c1', colours, opacity = 0.85 }: { c: ChartCtx; xs: number[]; ys: number[]; w: number; series?: ChartColour; colours?: ChartColour[]; opacity?: number }) {
  return (
    <g>
      {xs.map((x, i) => {
        const top = c.sy(ys[i])
        const h = Math.max(ys[i] > 0 ? 1.5 : 0, c.box.b - top)
        return <rect key={i} x={c.sx(x) - w / 2} y={c.box.b - h} width={w} height={h} style={{ fill: seriesColour(colours ? colours[i] : series), fillOpacity: opacity }} />
      })}
    </g>
  )
}

/** Stems (vertical lines from 0) topped by dots. */
export function Stems({ c, xs, ys, series = 'lib-c1', r = 3.5 }: { c: ChartCtx; xs: number[]; ys: number[]; series?: ChartColour; r?: number }) {
  return (
    <g>
      {xs.map((x, i) => (
        <g key={i}>
          <line x1={c.sx(x)} x2={c.sx(x)} y1={c.box.b} y2={Math.min(c.box.b - 1.5, c.sy(ys[i]))} style={{ stroke: seriesColour(series) }} strokeWidth={2} />
          <circle cx={c.sx(x)} cy={Math.min(c.box.b - 1.5, c.sy(ys[i]))} r={r} style={{ fill: seriesColour(series) }} />
        </g>
      ))}
    </g>
  )
}

/** Dashed vertical line at data x with an optional label at the top of the plot. */
export function VMark({ c, x, series = 'lib-c3', label, dash = '5 4', labelDy = 12, anchor = 'start' }: { c: ChartCtx; x: number; series?: ChartColour; label?: string; dash?: string; labelDy?: number; anchor?: 'start' | 'end' }) {
  return (
    <g>
      <line x1={c.sx(x)} x2={c.sx(x)} y1={c.box.t} y2={c.box.b} style={{ stroke: seriesColour(series) }} strokeWidth={2} strokeDasharray={dash} />
      {label ? (
        <HaloText x={c.sx(x) + (anchor === 'start' ? 5 : -5)} y={c.box.t + labelDy} anchor={anchor} series={series} size={12}>
          {label}
        </HaloText>
      ) : null}
    </g>
  )
}

const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b))
/** m/den as a reduced fraction text ("0", "1/8", "7/16"; "1" for m = den). */
export function fracLabel(m: number, den: number): string {
  if (m === 0) return '0'
  const g = gcd(Math.abs(m), den)
  const n = m / g
  const d = den / g
  return d === 1 ? String(n) : `${n}/${d}`
}

/** A small caption line under a drawing. */
export function Note({ children }: { children: ReactNode }) {
  return <p className="mt-2 text-sm leading-relaxed text-ink-muted">{children}</p>
}
