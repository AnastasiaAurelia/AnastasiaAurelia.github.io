import { usePlane, type Series, type Vec2 } from '@/components/library/viz-kit'

/**
 * Small drawing helpers shared by UC02 chapters 10–12 (limit theorems, Bayesian inference, classical statistics).
 * Pure functions are exported separately so ChartPlot-based figures (pixel scales) can use them too.
 */

export const f4 = (v: number): string => (Number.isFinite(v) ? v.toFixed(4).replace('-', '−') : '—')
export const f3 = (v: number): string => (Number.isFinite(v) ? v.toFixed(3).replace('-', '−') : '—')

/** n + 1 evenly spaced samples of f on [a, b], merged (sorted, de-duplicated) with the `extra` abscissae (kinks, jumps). */
export function sampleFn(f: (x: number) => number, a: number, b: number, n = 240, extra: number[] = []): Vec2[] {
  const xs = new Set<number>()
  for (let i = 0; i <= n; i++) xs.add(a + ((b - a) * i) / n)
  for (const e of extra) if (e >= a && e <= b) xs.add(e)
  return [...xs].sort((p, q) => p - q).map((x) => [x, f(x)] as Vec2)
}

/** SVG path text of a polyline in pixel space. */
export function pathOf(pts: Vec2[], sx: (v: number) => number, sy: (v: number) => number, close = false): string {
  const d = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(2)},${sy(y).toFixed(2)}`).join('')
  return close ? `${d}Z` : d
}

/** Closed path for the area between f and the baseline over [a, b] (data coordinates mapped through sx / sy). */
export function areaPath(f: (x: number) => number, a: number, b: number, sx: (v: number) => number, sy: (v: number) => number, n = 160, base = 0): string {
  if (!(b > a)) return ''
  const pts = sampleFn(f, a, b, n)
  const top = pts.map(([x, y]) => `L${sx(x).toFixed(2)},${sy(y).toFixed(2)}`).join('')
  return `M${sx(a).toFixed(2)},${sy(base).toFixed(2)}${top}L${sx(b).toFixed(2)},${sy(base).toFixed(2)}Z`
}

/** Colour of a series name or the muted ink. */
export const colourOf = (s: Series | 'lib-ink' | 'muted'): string => (s === 'muted' ? 'var(--color-ink-muted)' : `var(--${s})`)

/** Shaded area under f between a and b inside a <Plane>. */
export function AreaUnder({ f, a, b, series = 'lib-c1', opacity = 0.2, base = 0, samples = 160 }: { f: (x: number) => number; a: number; b: number; series?: Series | 'lib-ink' | 'muted'; opacity?: number; base?: number; samples?: number }) {
  const { sx, sy } = usePlane()
  return <path d={areaPath(f, a, b, sx, sy, samples, base)} style={{ fill: colourOf(series), fillOpacity: opacity }} stroke="none" />
}

/** Shaded vertical band (x from lo to hi, full height) inside a <Plane>. */
export function VBand({ lo, hi, series = 'muted', opacity = 0.14 }: { lo: number; hi: number; series?: Series | 'lib-ink' | 'muted'; opacity?: number }) {
  const { sx, sy, domain } = usePlane()
  const x0 = Math.max(lo, domain.x[0])
  const x1 = Math.min(hi, domain.x[1])
  if (!(x1 > x0)) return null
  return <rect x={sx(x0)} y={sy(domain.y[1])} width={sx(x1) - sx(x0)} height={sy(domain.y[0]) - sy(domain.y[1])} style={{ fill: colourOf(series), fillOpacity: opacity }} />
}

/** Filled polygon (data coordinates) with optional outline, inside a <Plane>. */
export function PlaneArea({ pts, series = 'muted', opacity = 0.14 }: { pts: Vec2[]; series?: Series | 'lib-ink' | 'muted'; opacity?: number }) {
  const { sx, sy } = usePlane()
  return <path d={pathOf(pts, sx, sy, true)} style={{ fill: colourOf(series), fillOpacity: opacity }} stroke="none" />
}

/** A cross marker (×) in a series colour inside a <Plane>-like pixel space. */
export function Cross({ x, y, size = 4, series, width = 1.75 }: { x: number; y: number; size?: number; series: Series | 'lib-ink' | 'muted'; width?: number }) {
  return (
    <path
      d={`M${x - size},${y - size}L${x + size},${y + size}M${x - size},${y + size}L${x + size},${y - size}`}
      style={{ stroke: colourOf(series) }}
      strokeWidth={width}
      fill="none"
    />
  )
}

/** Upward-pointing triangle marker (pixel space). */
export function Triangle({ x, y, size = 7, series, filled = true }: { x: number; y: number; size?: number; series: Series | 'lib-ink' | 'muted'; filled?: boolean }) {
  return <path d={`M${x},${y - size}L${x + size},${y + size * 0.7}L${x - size},${y + size * 0.7}Z`} style={{ fill: filled ? colourOf(series) : 'var(--color-paper)', stroke: colourOf(series) }} strokeWidth={2} />
}

/** A polyline in data coordinates with free dash control (dotted / dashed) and opacity, inside a <Plane>. */
export function Curve({ pts, series = 'lib-c1', width = 2.25, dash, opacity }: { pts: Vec2[]; series?: Series | 'lib-ink' | 'muted'; width?: number; dash?: string; opacity?: number }) {
  const { sx, sy } = usePlane()
  return <path d={pathOf(pts, sx, sy)} fill="none" style={{ stroke: colourOf(series), opacity }} strokeWidth={width} strokeDasharray={dash} strokeLinejoin="round" />
}
