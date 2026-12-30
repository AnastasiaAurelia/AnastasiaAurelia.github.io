import { useId, type ReactNode } from 'react'
import { seriesColour, type ChartColour, type ChartCtx } from '@/components/library/prob-kit'

/**
 * Small drawing helpers for UC11 figures built on the library's <ChartPlot> (axes on the left and bottom edges):
 * polylines that break at non-finite values, filled areas, clipping to the plot box, vertical/horizontal rules
 * and arrows. Colours come from the series variables only.
 */

type Pt = [number, number]
type Scale = Pick<ChartCtx, 'sx' | 'sy'>

/** Path data "M…L…" that starts a new sub-path after every non-finite point. */
export function pathOf(pts: Pt[], c: Scale): string {
  let d = ''
  let pen = false
  for (const [x, y] of pts) {
    if (!Number.isFinite(x) || !Number.isFinite(y)) {
      pen = false
      continue
    }
    // Pixel values past ±1e6 are far outside any viewport (the plot box clips them) and `toFixed` would print
    // them in exponent form ("1e+21"), which is invalid SVG path data; clamp so the path stays parseable.
    const px = Math.max(-1e6, Math.min(1e6, c.sx(x)))
    const py = Math.max(-1e6, Math.min(1e6, c.sy(y)))
    d += `${pen ? 'L' : 'M'}${px.toFixed(2)},${py.toFixed(2)}`
    pen = true
  }
  return d
}

export function Trace({ pts, c, series = 'lib-c1', colour, width = 2, dashed, dotted, opacity }: { pts: Pt[]; c: Scale; series?: ChartColour; /** Any CSS colour (overrides `series`), e.g. a colour-mix of design tokens. */ colour?: string; width?: number; dashed?: boolean; dotted?: boolean; opacity?: number }) {
  const d = pathOf(pts, c)
  if (!d) return null
  return <path d={d} className="fill-none" style={{ stroke: colour ?? seriesColour(series), opacity }} strokeWidth={width} strokeDasharray={dotted ? '2 4' : dashed ? '6 5' : undefined} strokeLinejoin="round" strokeLinecap={dotted ? 'round' : undefined} />
}

/** Closed filled polygon (data coordinates). */
export function Area({ pts, c, series = 'lib-c2', opacity = 0.3, fill }: { pts: Pt[]; c: Scale; series?: ChartColour; opacity?: number; fill?: string }) {
  const d = pathOf(pts, c)
  if (!d) return null
  return <path d={`${d}Z`} stroke="none" style={{ fill: fill ?? seriesColour(series), fillOpacity: opacity }} />
}

/** Area under y = f(x) between a and b down to the baseline `base`, from sampled points `pts` already restricted to [a, b]. */
export function areaUnder(pts: Pt[], base = 0): Pt[] {
  if (pts.length === 0) return []
  return [[pts[0][0], base], ...pts, [pts[pts.length - 1][0], base]]
}

/** Clips its children to the plot box (so curves running off the axes never leave the frame). */
export function ClipBox({ c, children }: { c: ChartCtx; children: ReactNode }) {
  const id = `uc11clip${useId().replace(/:/g, '')}`
  return (
    <>
      <clipPath id={id}>
        <rect x={c.box.l} y={c.box.t} width={c.box.r - c.box.l} height={c.box.b - c.box.t} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
    </>
  )
}

export function VRule({ c, x, y0, y1, series, dashed = true, dotted, width = 1.25 }: { c: ChartCtx; x: number; y0?: number; y1?: number; series?: ChartColour; dashed?: boolean; dotted?: boolean; width?: number }) {
  const top = y1 === undefined ? c.box.t : c.sy(y1)
  const bottom = y0 === undefined ? c.box.b : c.sy(y0)
  return <line x1={c.sx(x)} x2={c.sx(x)} y1={top} y2={bottom} style={{ stroke: seriesColour(series ?? 'muted') }} strokeWidth={width} strokeDasharray={dotted ? '2 4' : dashed ? '6 5' : undefined} strokeLinecap={dotted ? 'round' : undefined} />
}

export function HRule({ c, y, x0, x1, series, dashed = true, dotted, width = 1.25 }: { c: ChartCtx; y: number; x0?: number; x1?: number; series?: ChartColour; dashed?: boolean; dotted?: boolean; width?: number }) {
  const l = x0 === undefined ? c.box.l : c.sx(x0)
  const r = x1 === undefined ? c.box.r : c.sx(x1)
  return <line x1={l} x2={r} y1={c.sy(y)} y2={c.sy(y)} style={{ stroke: seriesColour(series ?? 'muted') }} strokeWidth={width} strokeDasharray={dotted ? '2 4' : dashed ? '6 5' : undefined} strokeLinecap={dotted ? 'round' : undefined} />
}

/** Horizontal arrow in pixel coordinates (x1 → x2 at pixel row y), arrow head at x2. */
export function PixelArrow({ x1, x2, y, series = 'lib-ink', width = 1.5 }: { x1: number; x2: number; y: number; series?: ChartColour; width?: number }) {
  const dir = x2 >= x1 ? 1 : -1
  const colour = seriesColour(series)
  return (
    <g>
      <line x1={x1} x2={x2 - dir * 5} y1={y} y2={y} style={{ stroke: colour }} strokeWidth={width} />
      <polygon points={`${x2},${y} ${x2 - dir * 7},${y - 3.5} ${x2 - dir * 7},${y + 3.5}`} style={{ fill: colour }} />
    </g>
  )
}

/** Small filled upward triangle sitting on pixel (x, y). */
export function AxisTriangle({ x, y, series = 'lib-ink', size = 6 }: { x: number; y: number; series?: ChartColour; size?: number }) {
  return <polygon points={`${x},${y - size * 1.4} ${x + size},${y} ${x - size},${y}`} style={{ fill: seriesColour(series), stroke: 'var(--color-paper)' }} strokeWidth={1} />
}

/** Samples f at n + 1 points on [a, b]. */
export function sample(f: (x: number) => number, a: number, b: number, n = 240): Pt[] {
  return Array.from({ length: n + 1 }, (_, i) => {
    const x = a + ((b - a) * i) / n
    return [x, f(x)] as Pt
  })
}

/**
 * Dimmed wrapper for controls that do not apply in the current mode. The controls stay operable (keyboard
 * included): using one calls `onUse`, which switches the figure to the mode the control belongs to, so a
 * dormant control is never a dead control.
 */
export function Inactive({ off, onUse, children }: { off: boolean; onUse?: () => void; children: ReactNode }) {
  return (
    <div className={`m-0 min-w-0 ${off ? 'opacity-60' : ''}`} onChange={off && onUse ? () => onUse() : undefined} title={off ? 'Adjusting this control switches the figure to the mode it belongs to.' : undefined}>
      {children}
    </div>
  )
}
