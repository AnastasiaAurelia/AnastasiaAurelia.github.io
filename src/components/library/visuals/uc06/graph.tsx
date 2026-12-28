import type { ReactNode } from 'react'
import { usePlane, type Series } from '@/components/library/viz-kit'
import { Curve, sampleFn, type Pt } from '@/components/library/plot-kit'
import { HaloText, INK_MUTED, PAPER } from './shared'

/**
 * Data-coordinate drawing helpers for UC06 figures, to be used inside a viz-kit <Plane> (every helper reads the
 * plane's mapping with usePlane, so positions are in data units; sizes in px).
 */

export type Ink = Series | 'lib-ink' | 'muted'
export const stroke = (s: Ink): string => (s === 'muted' ? INK_MUTED : `var(--${s})`)
const halo = (s: Ink): Series | undefined => (s === 'muted' || s === 'lib-ink' ? undefined : s)

/** A sampled function graph over [from, to] (breaks at non-finite values). */
export function Fx({ f, from, to, n = 400, series = 'lib-c1', width = 2.25, dashed, dotted, opacity }: { f: (x: number) => number; from: number; to: number; n?: number; series?: Ink; width?: number; dashed?: boolean; dotted?: boolean; opacity?: number }) {
  return <Curve pts={sampleFn(f, from, to, n)} series={series === 'muted' ? undefined : series} muted={series === 'muted'} width={width} dashed={dashed} dotted={dotted} opacity={opacity} />
}

/** Curve through explicit data points. */
export function Pts({ pts, series = 'lib-c1', width = 2.25, dashed, dotted, opacity }: { pts: Pt[]; series?: Ink; width?: number; dashed?: boolean; dotted?: boolean; opacity?: number }) {
  return <Curve pts={pts} series={series === 'muted' ? undefined : series} muted={series === 'muted'} width={width} dashed={dashed} dotted={dotted} opacity={opacity} />
}

/** Shaded rectangle between data bounds (defaults: the whole plane), with optional dashed edges. */
export function Band({ x, y, series = 'lib-c2', opacity = 0.16, edges, edgeSeries }: { x?: [number, number]; y?: [number, number]; series?: Ink; opacity?: number; edges?: 'h' | 'v' | 'all'; edgeSeries?: Ink }) {
  const { sx, sy, domain } = usePlane()
  const xs = x ?? domain.x
  const ys = y ?? domain.y
  const x0 = sx(xs[0])
  const x1 = sx(xs[1])
  const y0 = sy(ys[1])
  const y1 = sy(ys[0])
  const e = stroke(edgeSeries ?? series)
  return (
    <g>
      <rect x={Math.min(x0, x1)} y={Math.min(y0, y1)} width={Math.abs(x1 - x0)} height={Math.abs(y1 - y0)} style={{ fill: stroke(series) }} fillOpacity={opacity} />
      {edges === 'h' || edges === 'all' ? (
        <g style={{ stroke: e }} strokeWidth={1.4} strokeDasharray="6 4">
          <line x1={x0} x2={x1} y1={y0} y2={y0} />
          <line x1={x0} x2={x1} y1={y1} y2={y1} />
        </g>
      ) : null}
      {edges === 'v' || edges === 'all' ? (
        <g style={{ stroke: e }} strokeWidth={1.4} strokeDasharray="6 4">
          <line x1={x0} x2={x0} y1={y0} y2={y1} />
          <line x1={x1} x2={x1} y1={y0} y2={y1} />
        </g>
      ) : null}
    </g>
  )
}

/** Straight segment between data points; `dust` draws a row of tiny dots (schematic dense set). */
export function Seg({ a, b, series = 'lib-c1', width = 2, dashed, dotted, dust, opacity }: { a: Pt; b: Pt; series?: Ink; width?: number; dashed?: boolean; dotted?: boolean; dust?: boolean; opacity?: number }) {
  const { sx, sy } = usePlane()
  return (
    <line
      x1={sx(a[0])}
      y1={sy(a[1])}
      x2={sx(b[0])}
      y2={sy(b[1])}
      style={{ stroke: stroke(series), opacity }}
      strokeWidth={dust ? 2.6 : width}
      strokeDasharray={dust ? '0.1 5.5' : dotted ? '2 4' : dashed ? '6 5' : undefined}
      strokeLinecap={dust || dotted ? 'round' : undefined}
    />
  )
}

/** Filled dot, open circle (paper centre) or ring (no fill). */
export function Mk({ at, kind = 'dot', series = 'lib-c1', r = 4.5 }: { at: Pt; kind?: 'dot' | 'open' | 'ring'; series?: Ink; r?: number }) {
  const { sx, sy } = usePlane()
  const col = stroke(series)
  if (kind === 'ring') return <circle cx={sx(at[0])} cy={sy(at[1])} r={r} fill="none" style={{ stroke: col }} strokeWidth={2} />
  return <circle cx={sx(at[0])} cy={sy(at[1])} r={r} style={{ fill: kind === 'open' ? PAPER : col, stroke: kind === 'open' ? col : PAPER }} strokeWidth={kind === 'open' ? 2 : 1.25} />
}

/** × marker (a "bad point"). */
export function Cross({ at, series = 'lib-c4', size = 6 }: { at: Pt; series?: Ink; size?: number }) {
  const { sx, sy } = usePlane()
  const x = sx(at[0])
  const y = sy(at[1])
  return (
    <path d={`M${x - size},${y - size} L${x + size},${y + size} M${x - size},${y + size} L${x + size},${y - size}`} style={{ stroke: stroke(series) }} strokeWidth={2.4} fill="none" />
  )
}

/** Label with a paper halo at a data point plus a pixel offset. */
export function Lbl({ at, children, series, anchor = 'start', dx = 6, dy = -6, size = 12, bold }: { at: Pt; children: ReactNode; series?: Ink; anchor?: 'start' | 'middle' | 'end'; dx?: number; dy?: number; size?: number; bold?: boolean }) {
  const { sx, sy } = usePlane()
  return (
    <HaloText x={sx(at[0]) + dx} y={sy(at[1]) + dy} anchor={anchor} series={series ? halo(series) : undefined} size={size} bold={bold}>
      {children}
    </HaloText>
  )
}

/** Straight arrow between data points, head at `to` (head drawn in pixel space so it never skews on unequal axes). */
export function Arr({ from, to, series = 'lib-c3', width = 1.6, head = 7 }: { from: Pt; to: Pt; series?: Ink; width?: number; head?: number }) {
  const { sx, sy } = usePlane()
  const x1 = sx(from[0])
  const y1 = sy(from[1])
  const x2 = sx(to[0])
  const y2 = sy(to[1])
  const n = Math.hypot(x2 - x1, y2 - y1)
  if (n < 2) return null
  const ux = (x2 - x1) / n
  const uy = (y2 - y1) / n
  const bx = x2 - head * ux
  const by = y2 - head * uy
  return (
    <g>
      <line x1={x1} y1={y1} x2={bx} y2={by} style={{ stroke: stroke(series) }} strokeWidth={width} />
      <polygon points={`${x2},${y2} ${bx - 0.45 * head * uy},${by + 0.45 * head * ux} ${bx + 0.45 * head * uy},${by - 0.45 * head * ux}`} style={{ fill: stroke(series) }} />
    </g>
  )
}

/** Filled polygon through data points. */
export function Shade({ pts, series = 'lib-c2', opacity = 0.12 }: { pts: Pt[]; series?: Ink; opacity?: number }) {
  const { sx, sy } = usePlane()
  return <polygon points={pts.map((p) => `${sx(p[0])},${sy(p[1])}`).join(' ')} style={{ fill: stroke(series) }} fillOpacity={opacity} />
}

/** An infinite line y = y0 + slope (x − x0) across the whole plane, optionally restricted to [from, to] in x. */
export function SlopeLine({ x0, y0, slope, series = 'lib-c2', width = 1.6, dashed, dotted, opacity, from, to }: { x0: number; y0: number; slope: number; series?: Ink; width?: number; dashed?: boolean; dotted?: boolean; opacity?: number; from?: number; to?: number }) {
  const { domain } = usePlane()
  const a = from ?? domain.x[0]
  const b = to ?? domain.x[1]
  return <Seg a={[a, y0 + slope * (a - x0)]} b={[b, y0 + slope * (b - x0)]} series={series} width={width} dashed={dashed} dotted={dotted} opacity={opacity} />
}

/**
 * Path data for a dense sampled curve (sorted by x): one point per pixel column plus that column's minimum and
 * maximum, so a 10⁵-point oscillation is drawn faithfully without a 10⁵-point path. Values outside [lo, hi] are clipped.
 */
export function columnPath(xs: ArrayLike<number>, ys: ArrayLike<number>, sx: (x: number) => number, sy: (y: number) => number, lo = -Infinity, hi = Infinity): string {
  let d = ''
  let col = Number.NaN
  let first = 0
  let last = 0
  let imin = 0
  let imax = 0
  const emit = () => {
    const order = imin < imax ? [first, imin, imax, last] : [first, imax, imin, last]
    let prev = -1
    for (const i of order) {
      if (i === prev) continue
      prev = i
      d += `${d ? 'L' : 'M'}${sx(xs[i]).toFixed(1)},${sy(Math.min(hi, Math.max(lo, ys[i]))).toFixed(1)}`
    }
  }
  for (let i = 0; i < xs.length; i++) {
    const c = Math.round(sx(xs[i]))
    if (c !== col) {
      if (!Number.isNaN(col)) emit()
      col = c
      first = last = imin = imax = i
    } else {
      last = i
      if (ys[i] < ys[imin]) imin = i
      if (ys[i] > ys[imax]) imax = i
    }
  }
  if (!Number.isNaN(col)) emit()
  return d
}

/** A dense sampled curve drawn with `columnPath`. */
export function DenseCurve({ xs, ys, series = 'lib-c1', width = 1.4, dashed, opacity, lo, hi }: { xs: ArrayLike<number>; ys: ArrayLike<number>; series?: Ink; width?: number; dashed?: boolean; opacity?: number; lo?: number; hi?: number }) {
  const { sx, sy } = usePlane()
  const d = columnPath(xs, ys, sx, sy, lo, hi)
  return <path d={d} fill="none" style={{ stroke: stroke(series), opacity }} strokeWidth={width} strokeDasharray={dashed ? '4 3' : undefined} strokeLinejoin="round" />
}

/** Grid that goes from 1 to 3 columns by the figure's own width (container query), for rows of small panels. */
export function MiniGrid({ children }: { children: ReactNode }) {
  return (
    <div className="@container">
      <div className="grid grid-cols-1 gap-x-4 gap-y-6 @min-[22rem]:grid-cols-2 @min-[40rem]:grid-cols-3">{children}</div>
    </div>
  )
}

/** Compact bordered table for the small data tables beside figures (scrolls sideways inside its own box if needed). */
export function MiniTable({ head, rows, caption }: { head: ReactNode[]; rows: ReactNode[][]; caption?: string }) {
  return (
    <div className="mt-3 max-w-full overflow-x-auto">
      <table className="w-full border-collapse text-left font-mono text-xs text-ink">
        {caption ? <caption className="pb-1 text-left text-sm text-ink-muted">{caption}</caption> : null}
        <thead>
          <tr>
            {head.map((h, i) => (
              <th key={i} scope="col" className="border-b border-line-strong px-2 py-1 font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (
                <td key={j} className="border-b border-line px-2 py-1">
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
