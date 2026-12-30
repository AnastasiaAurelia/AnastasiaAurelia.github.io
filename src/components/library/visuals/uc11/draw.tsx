import type { ReactNode } from 'react'
import { seriesColour, type ChartColour, type ChartCtx } from '@/components/library/prob-kit'

/**
 * Drawing helpers shared by UC11 chapters 7–9 for <ChartPlot> figures (pixel scales from the scale context):
 * vertical arrows in data units, brackets / braces, a hatch pattern, and a small bar layer with signed bars.
 * Colours come from the series variables and design tokens only.
 */

/** Vertical arrow from data (x, y0) to (x, y1) with a head at y1; `bar` draws it as a thick bar of that pixel width. */
export function VArrow({ c, x, y0, y1, series = 'lib-c1', width = 2.5, fill, bar }: { c: ChartCtx; x: number; y0: number; y1: number; series?: ChartColour; width?: number; fill?: string; bar?: number }) {
  const px = c.sx(x)
  const a = c.sy(y0)
  const b = c.sy(y1)
  const dir = b < a ? -1 : 1
  const len = Math.abs(b - a)
  if (len < 1) return null
  const head = Math.min(9, len * 0.5)
  const col = seriesColour(series)
  const half = bar ? bar / 2 : 0
  return (
    <g>
      {bar ? (
        <rect x={px - half} y={Math.min(a, b - dir * head)} width={bar} height={Math.abs(b - dir * head - a)} style={{ fill: fill ?? col, stroke: col }} strokeWidth={1.25} fillOpacity={fill ? 1 : 0.85} />
      ) : (
        <line x1={px} x2={px} y1={a} y2={b - dir * head} style={{ stroke: col }} strokeWidth={width} />
      )}
      <polygon points={`${px},${b} ${px - Math.max(5.5, half + 3)},${b - dir * head} ${px + Math.max(5.5, half + 3)},${b - dir * head}`} style={{ fill: col }} />
    </g>
  )
}

/** Diagonal hatch pattern definition; use with `fill="url(#id)"`. */
export function HatchDef({ id, series }: { id: string; series: ChartColour }) {
  return (
    <defs>
      <pattern id={id} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width="6" height="6" style={{ fill: 'var(--color-paper)' }} />
        <line x1="0" y1="0" x2="0" y2="6" style={{ stroke: seriesColour(series) }} strokeWidth={3} />
      </pattern>
    </defs>
  )
}

/** Horizontal bracket in pixel space at row y between x1 and x2 (ends turn toward `dir`: +1 = down, −1 = up). */
export function HBracket({ x1, x2, y, dir = 1, series = 'muted', width = 1.5 }: { x1: number; x2: number; y: number; dir?: 1 | -1; series?: ChartColour; width?: number }) {
  return <path d={`M${x1},${y + dir * 6}L${x1},${y}L${x2},${y}L${x2},${y + dir * 6}`} className="fill-none" style={{ stroke: seriesColour(series) }} strokeWidth={width} />
}

/** Vertical bracket in pixel space at column x between y1 and y2 (ends turn toward `dir`: +1 = right, −1 = left). */
export function VBracket({ x, y1, y2, dir = 1, series = 'muted', width = 1.5 }: { x: number; y1: number; y2: number; dir?: 1 | -1; series?: ChartColour; width?: number }) {
  return <path d={`M${x + dir * 6},${y1}L${x},${y1}L${x},${y2}L${x + dir * 6},${y2}`} className="fill-none" style={{ stroke: seriesColour(series) }} strokeWidth={width} />
}

/** A signed vertical bar centred at data x with data width w, from `from` (default 0) to `to`. */
export function SBar({ c, x, w, to, from = 0, series, opacity = 0.85, title, minH = 1.5 }: { c: ChartCtx; x: number; w: number; to: number; from?: number; series: ChartColour; opacity?: number; title?: string; minH?: number }) {
  const l = c.sx(x - w / 2)
  const r = c.sx(x + w / 2)
  const y0 = c.sy(from)
  let y1 = c.sy(to)
  if (Math.abs(y1 - y0) < minH && to !== from) y1 = y0 + (to > from ? -minH : minH)
  return (
    <rect x={l} y={Math.min(y0, y1)} width={Math.max(1, r - l)} height={Math.abs(y1 - y0)} style={{ fill: seriesColour(series), fillOpacity: opacity }}>
      {title ? <title>{title}</title> : null}
    </rect>
  )
}

/** Plain note block under a figure (role="note"). */
export function NoteBox({ children }: { children: ReactNode }) {
  return (
    <p className="mt-3 rounded-sm border border-line px-3 py-2 text-sm text-ink" role="note">
      {children}
    </p>
  )
}
