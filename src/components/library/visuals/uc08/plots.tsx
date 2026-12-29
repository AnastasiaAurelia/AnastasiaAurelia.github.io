/**
 * Drawing helpers shared by UC08 chapters 4–6 (inside a viz-kit <Plane>): log-axis point lists, hatching, histogram
 * bars, triangle marker, ellipse outline, and a measured number line. Pure data → SVG; no figure logic here.
 */
import { useId, type ReactNode } from 'react'
import { useContainerWidth } from '@/components/long-form/chart-kit'
import { Poly, usePlane, type Series, type Vec2 } from '@/components/library/viz-kit'
import type { Pt } from './math-shared'

const col = (s: Series | 'lib-ink') => `var(--${s})`

/** Points (x, log10 y) with y lifted to the axis floor (never log of zero or a negative number). */
export function logPts(pairs: Iterable<readonly [number, number]>, floorExp: number): Pt[] {
  const out: Pt[] = []
  for (const [x, y] of pairs) out.push([x, Number.isFinite(y) && y > 0 ? Math.max(Math.log10(y), floorExp) : floorExp])
  return out
}

/** Index-based convenience: x = x0 + step·i for the series y. */
export function logSeries(y: ArrayLike<number>, floorExp: number, x0 = 1, step = 1, stride = 1): Pt[] {
  const out: Pt[] = []
  for (let i = 0; i < y.length; i += stride) out.push(...logPts([[x0 + step * i, y[i]]], floorExp))
  if ((y.length - 1) % stride !== 0) out.push(...logPts([[x0 + step * (y.length - 1), y[y.length - 1]]], floorExp))
  return out
}

/** Right-continuous staircase through (x_i, y_i): horizontal to the next x, then vertical. */
export function stair(pts: Pt[], xEnd: number): Pt[] {
  const out: Pt[] = []
  pts.forEach((p, i) => {
    if (i > 0) out.push([p[0], pts[i - 1][1]])
    out.push(p)
  })
  if (pts.length) out.push([xEnd, pts[pts.length - 1][1]])
  return out
}

/** Diagonal hatching over a polygon (data coordinates): marks "removed / dead" regions. */
export function Hatch({ pts, series = 'lib-ink', gap = 7, opacity = 0.55, outline = false }: { pts: Vec2[]; series?: Series | 'lib-ink'; gap?: number; opacity?: number; outline?: boolean }) {
  const { sx, sy } = usePlane()
  const id = useId().replace(/:/g, '')
  if (pts.length < 3) return null
  const d = pts.map((p) => `${sx(p[0]).toFixed(2)},${sy(p[1]).toFixed(2)}`).join(' ')
  return (
    <g>
      <defs>
        <pattern id={`${id}-hatch`} width={gap} height={gap} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1={0} y1={0} x2={0} y2={gap} style={{ stroke: col(series) }} strokeWidth={1} opacity={opacity} />
        </pattern>
      </defs>
      <polygon points={d} fill={`url(#${id}-hatch)`} style={outline ? { stroke: col(series) } : undefined} strokeWidth={outline ? 1 : 0} />
    </g>
  )
}

/** Histogram bars: `counts[i]` over [x0 + i w, x0 + (i + 1) w], from the baseline y = 0. */
export function HistBars({ counts, x0, w, series, opacity = 0.7 }: { counts: number[]; x0: number; w: number; series: Series; opacity?: number }) {
  const { sx, sy } = usePlane()
  return (
    <g style={{ fill: col(series) }} opacity={opacity}>
      {counts.map((c, i) =>
        c > 0 ? <rect key={i} x={sx(x0 + i * w) + 0.5} y={sy(c)} width={Math.max(1, sx(x0 + (i + 1) * w) - sx(x0 + i * w) - 1)} height={Math.max(0, sy(0) - sy(c))} /> : null,
      )}
    </g>
  )
}

/** Filled upward triangle marker (pixel half-width r) in a series colour. */
export function TriangleMark({ at, series = 'lib-c3', r = 8 }: { at: Vec2; series?: Series; r?: number }) {
  const { sx, sy } = usePlane()
  const x = sx(at[0])
  const y = sy(at[1])
  return <polygon points={`${x},${y - r} ${x + r},${y + r * 0.8} ${x - r},${y + r * 0.8}`} style={{ fill: col(series), stroke: 'var(--color-paper)' }} strokeWidth={1.5} strokeLinejoin="round" />
}

/** Closed outline of the ellipse {c + B u : ‖u‖ = 1}, B = [[b11, b12], [b12, b22]], mapped through `map` (e.g. back from stretched coordinates). */
export function EllipseOutline({ c, B, series, width = 1.75, dashed, map }: { c: Vec2; B: [number, number, number]; series: Series; width?: number; dashed?: boolean; map?: (p: Vec2) => Vec2 }) {
  const pts: Vec2[] = Array.from({ length: 120 }, (_, i) => {
    const t = (2 * Math.PI * i) / 120
    const u = [Math.cos(t), Math.sin(t)]
    const p: Vec2 = [c[0] + B[0] * u[0] + B[1] * u[1], c[1] + B[1] * u[0] + B[2] * u[1]]
    return map ? map(p) : p
  })
  return <Poly pts={pts} series={series} opacity={0} width={width} dashed={dashed} />
}

/** Small hollow cap (open end) drawn at pixel position of a data point: marks an error bar clipped at the axis floor. */
export function OpenCap({ at, series, r = 3.5 }: { at: Vec2; series: Series; r?: number }) {
  const { sx, sy } = usePlane()
  return <circle cx={sx(at[0])} cy={sy(at[1])} r={r} style={{ fill: 'var(--color-paper)', stroke: col(series) }} strokeWidth={1.5} />
}

/** Vertical error bar from (x, lo) to (x, hi) in data coordinates with small end caps. */
export function ErrorBar({ x, lo, hi, series, width = 1.5 }: { x: number; lo: number; hi: number; series: Series; width?: number }) {
  const { sx, sy } = usePlane()
  const px = sx(x)
  return (
    <g style={{ stroke: col(series) }} strokeWidth={width}>
      <line x1={px} x2={px} y1={sy(lo)} y2={sy(hi)} />
      <line x1={px - 3} x2={px + 3} y1={sy(hi)} y2={sy(hi)} />
      <line x1={px - 3} x2={px + 3} y1={sy(lo)} y2={sy(lo)} />
    </g>
  )
}

/** Nice count ticks 0 … top for histogram axes (≈4 ticks). */
export function countTicks(top: number): { v: number; label: string }[] {
  const raw = top / 4
  const mag = Math.pow(10, Math.floor(Math.log10(raw)))
  const step = [1, 2, 5, 10].map((m) => m * mag).find((s) => s >= raw) ?? mag * 10
  const out: { v: number; label: string }[] = []
  for (let v = 0; v <= top + 1e-9; v += step) out.push({ v, label: String(Math.round(v)) })
  return out
}

/** A measured horizontal number line [lo, hi] with ticks and an interval [a, b] highlighted (f5-4 insets). */
export function NumberLine({ lo, hi, a, b, label, series = 'lib-c3', ticks = [-1.5, -1, -0.5, 0, 0.5, 1, 1.5] }: { lo: number; hi: number; a: number; b: number; label: string; series?: Series; ticks?: number[] }): ReactNode {
  const [ref, width] = useContainerWidth(280)
  const pad = 14
  const px = (v: number) => pad + ((v - lo) / (hi - lo)) * (width - 2 * pad)
  return (
    <div ref={ref} className="w-full">
      <svg width={width} height={46} viewBox={`0 0 ${width} 46`} role="img" aria-label={label} className="block max-w-full">
        <line x1={px(lo)} x2={px(hi)} y1={18} y2={18} className="stroke-ink-muted" strokeWidth={1.25} />
        {ticks.map((t) => (
          <g key={t}>
            <line x1={px(t)} x2={px(t)} y1={14} y2={22} className="stroke-ink-muted" strokeWidth={1} />
            <text x={px(t)} y={38} textAnchor="middle" className="fill-ink-muted text-[11px]">
              {t === 0 ? '0' : String(t).replace('-', '−')}
            </text>
          </g>
        ))}
        <line x1={px(a)} x2={px(b)} y1={18} y2={18} style={{ stroke: col(series) }} strokeWidth={6} strokeLinecap="round" />
        <circle cx={px(0)} cy={18} r={4} className="fill-paper stroke-ink" strokeWidth={1.5} />
      </svg>
    </div>
  )
}
