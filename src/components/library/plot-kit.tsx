import type { ReactNode } from 'react'
import { usePlane, type Series } from './viz-kit'

/**
 * Plot helpers for curves and slope fields inside a viz-kit <Plane> (first used by UC05, differential
 * equations): broken curves, slope ticks that are correct on non-equal axes, and grids with custom
 * (e.g. logarithmic) tick labels. Pure sampling helpers live next to the components.
 */

export type Pt = [number, number]

/** Samples f on [a, b] at n + 1 points; non-finite values stay in the list as NaN so <Curve> breaks there. */
export function sampleFn(f: (x: number) => number, a: number, b: number, n = 240): Pt[] {
  const out: Pt[] = []
  for (let i = 0; i <= n; i++) {
    const x = a + ((b - a) * i) / n
    out.push([x, f(x)])
  }
  return out
}

/** Joins separate pieces into one point list with NaN separators (so a curve is never drawn across a gap). */
export function joinPieces(pieces: Pt[][]): Pt[] {
  const out: Pt[] = []
  pieces.forEach((p, i) => {
    if (i > 0) out.push([Number.NaN, Number.NaN])
    out.push(...p)
  })
  return out
}

/**
 * Path data for the points, split at non-finite values and trimmed where the curve leaves the box
 * [lo, hi] in y (the crossing is interpolated, so a curve running off to infinity ends exactly on the limit
 * instead of producing enormous pixel coordinates).
 */
export function curvePath(pts: Pt[], sx: (x: number) => number, sy: (y: number) => number, lo: number, hi: number): string {
  let d = ''
  let pen = false
  let prev: Pt | null = null
  const inside = (p: Pt) => p[1] >= lo && p[1] <= hi
  const edge = (a: Pt, b: Pt): Pt => {
    const lim = b[1] > hi ? hi : lo
    const t = (lim - a[1]) / (b[1] - a[1])
    return [a[0] + t * (b[0] - a[0]), lim]
  }
  const add = (p: Pt) => {
    d += `${pen ? 'L' : 'M'}${sx(p[0]).toFixed(2)},${sy(p[1]).toFixed(2)}`
    pen = true
  }
  for (const p of pts) {
    if (!Number.isFinite(p[0]) || !Number.isFinite(p[1])) {
      pen = false
      prev = null
      continue
    }
    const pin = inside(p)
    if (prev === null) {
      if (pin) add(p)
    } else {
      const qin = inside(prev)
      if (qin && pin) add(p)
      else if (qin) {
        add(edge(prev, p))
        pen = false
      } else if (pin) {
        pen = false
        add(edge(p, prev))
        add(p)
      } else pen = false
    }
    prev = p
  }
  return d
}

/** A curve through sampled points, in a series colour (or muted ink). Breaks at NaN and at off-scale values. */
export function Curve({
  pts,
  series = 'lib-c1',
  width = 2,
  dashed,
  dotted,
  opacity,
  muted,
}: {
  pts: Pt[]
  series?: Series | 'lib-ink'
  width?: number
  dashed?: boolean
  dotted?: boolean
  opacity?: number
  /** ink-muted instead of a series colour */
  muted?: boolean
}) {
  const { sx, sy, domain } = usePlane()
  const span = domain.y[1] - domain.y[0]
  const d = curvePath(pts, sx, sy, domain.y[0] - 2 * span, domain.y[1] + 2 * span)
  if (!d) return null
  return (
    <path
      d={d}
      className="fill-none"
      style={{ stroke: muted ? 'var(--color-ink-muted)' : `var(--${series})`, opacity }}
      strokeWidth={width}
      strokeDasharray={dotted ? '2 4' : dashed ? '6 5' : undefined}
      strokeLinejoin="round"
      strokeLinecap={dotted ? 'round' : undefined}
    />
  )
}

/** Vertical line at x across the whole plane (asymptotes, drop lines), dashed by default. */
export function VLine({ x, series, dotted, dashed = true, width = 1.25, from, to }: { x: number; series?: Series | 'lib-ink'; dotted?: boolean; dashed?: boolean; width?: number; from?: number; to?: number }) {
  const { sx, sy, domain } = usePlane()
  const y0 = from ?? domain.y[0]
  const y1 = to ?? domain.y[1]
  return (
    <line
      x1={sx(x)}
      x2={sx(x)}
      y1={sy(y0)}
      y2={sy(y1)}
      className={series ? undefined : 'stroke-ink-muted'}
      style={series ? { stroke: `var(--${series})` } : undefined}
      strokeWidth={width}
      strokeDasharray={dotted ? '2 4' : dashed ? '6 5' : undefined}
    />
  )
}

/** Horizontal line at y across the whole plane (levels, equilibria), dashed by default. */
export function HLine({ y, series, dotted, dashed = true, width = 1.25, from, to }: { y: number; series?: Series | 'lib-ink'; dotted?: boolean; dashed?: boolean; width?: number; from?: number; to?: number }) {
  const { sx, sy, domain } = usePlane()
  const x0 = from ?? domain.x[0]
  const x1 = to ?? domain.x[1]
  return (
    <line
      x1={sx(x0)}
      x2={sx(x1)}
      y1={sy(y)}
      y2={sy(y)}
      className={series ? undefined : 'stroke-ink-muted'}
      style={series ? { stroke: `var(--${series})` } : undefined}
      strokeWidth={width}
      strokeDasharray={dotted ? '2 4' : dashed ? '6 5' : undefined}
    />
  )
}

/**
 * SVG path data for short ticks of given slopes at the given points. Each tick is `len` plane x-units long
 * measured on screen along its own direction, and its direction is computed in PIXELS, so the drawn angle
 * is the true slope even when the two axes have different scales.
 */
export function slopeTicksPath(pts: { at: Pt; slope: number }[], len: number, sx: (x: number) => number, sy: (y: number) => number): string {
  const ux = sx(1) - sx(0)
  const uy = sy(0) - sy(1)
  const L = Math.abs(len * ux)
  let d = ''
  for (const { at, slope } of pts) {
    if (!Number.isFinite(slope)) continue
    const dx = ux
    const dy = slope * uy
    const n = Math.hypot(dx, dy)
    if (n === 0) continue
    const hx = ((dx / n) * L) / 2
    const hy = ((dy / n) * L) / 2
    const cx = sx(at[0])
    const cy = sy(at[1])
    d += `M${(cx - hx).toFixed(2)},${(cy + hy).toFixed(2)}L${(cx + hx).toFixed(2)},${(cy - hy).toFixed(2)}`
  }
  return d
}

/** Slope field of y' = f(x, y): ticks centred on the lattice points (multiples of stepX, stepY) inside the plane. */
export function SlopeField({
  f,
  step,
  stepY = step,
  len = 0.2,
  className = 'stroke-ink-muted',
  width = 1.25,
  opacity = 0.6,
}: {
  f: (x: number, y: number) => number
  step: number
  stepY?: number
  /** Tick length in x-units. */
  len?: number
  className?: string
  width?: number
  opacity?: number
}) {
  const { sx, sy, domain } = usePlane()
  const pts: { at: Pt; slope: number }[] = []
  for (let i = Math.ceil(domain.x[0] / step - 1e-9); i * step <= domain.x[1] + 1e-9; i++) {
    for (let j = Math.ceil(domain.y[0] / stepY - 1e-9); j * stepY <= domain.y[1] + 1e-9; j++) {
      const x = i * step
      const y = j * stepY
      pts.push({ at: [x, y], slope: f(x, y) })
    }
  }
  return <path d={slopeTicksPath(pts, len, sx, sy)} className={`fill-none ${className}`} strokeWidth={width} opacity={opacity} strokeLinecap="round" />
}

/** Bold slope ticks at chosen points (e.g. along an isocline), all of slope `slope`. */
export function SlopeTicks({ at, slope, len = 0.3, series, width = 2.5 }: { at: Pt[]; slope: number; len?: number; series: Series | 'lib-ink'; width?: number }) {
  const { sx, sy } = usePlane()
  return <path d={slopeTicksPath(at.map((p) => ({ at: p, slope })), len, sx, sy)} className="fill-none" style={{ stroke: `var(--${series})` }} strokeWidth={width} strokeLinecap="round" />
}

export interface Tick {
  v: number
  label?: string
}

/**
 * Grid, frame and custom tick labels for a <Plane bare>: for logarithmic axes (plot log10 of the quantity and
 * pass ticks at log10 values with labels such as "1e-6") or fractions of a year. Tick labels carry `data-tick`
 * so the label declutter treats them as fixed obstacles.
 */
export function TickGrid({ xTicks, yTicks, xLabel, yLabel, children }: { xTicks: Tick[]; yTicks: Tick[]; xLabel?: string; yLabel?: string; children?: ReactNode }) {
  const { sx, sy, domain } = usePlane()
  const [x0, x1] = domain.x
  const [y0, y1] = domain.y
  return (
    <g>
      <g className="stroke-line" strokeWidth={1}>
        {xTicks.map((t) => (
          <line key={`gx${t.v}`} x1={sx(t.v)} x2={sx(t.v)} y1={sy(y0)} y2={sy(y1)} />
        ))}
        {yTicks.map((t) => (
          <line key={`gy${t.v}`} y1={sy(t.v)} y2={sy(t.v)} x1={sx(x0)} x2={sx(x1)} />
        ))}
      </g>
      <rect x={sx(x0)} y={sy(y1)} width={sx(x1) - sx(x0)} height={sy(y0) - sy(y1)} className="fill-none stroke-ink-muted" strokeWidth={1.25} />
      <g className="fill-ink-muted text-[11px]">
        {xTicks.map((t) => (
          <text key={`tx${t.v}`} data-tick x={sx(t.v)} y={sy(y0) + 14} textAnchor="middle">
            {t.label ?? String(t.v)}
          </text>
        ))}
        {yTicks.map((t) => (
          <text key={`ty${t.v}`} data-tick x={sx(x0) - 5} y={sy(t.v) + 4} textAnchor="end">
            {t.label ?? String(t.v)}
          </text>
        ))}
      </g>
      <g className="fill-ink-muted text-[12px] italic">
        {xLabel ? (
          <text data-tick x={sx(x1) - 2} y={sy(y0) - 6} textAnchor="end">
            {xLabel}
          </text>
        ) : null}
        {yLabel ? (
          <text data-tick x={sx(x0) + 6} y={sy(y1) + 14} textAnchor="start">
            {yLabel}
          </text>
        ) : null}
      </g>
      {children}
    </g>
  )
}
