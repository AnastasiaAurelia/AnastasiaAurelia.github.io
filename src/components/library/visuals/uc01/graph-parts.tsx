import type { ReactNode } from 'react'
import { usePlane, type Series, type Vec2 } from '@/components/library/viz-kit'

/**
 * Drawing parts for graphs and networks inside a <Plane> (UC01 chapters 7 and 8): node circles whose radius is
 * given in plane units, straight arrows that start and stop at circle boundaries with a pixel-sized arrowhead
 * (so thick current arrows keep a sane head), counter-clockwise circular arrows, and boxed labels.
 */

type Colour = Series | 'lib-ink' | 'ink-muted'
const colourOf = (c: Colour): string => (c === 'ink-muted' ? 'var(--color-ink-muted)' : c === 'lib-ink' ? 'var(--color-ink)' : `var(--${c})`)

export function NodeCircle({ at, label, r = 0.22, fill, stroke = 'lib-ink', extra }: { at: Vec2; label: ReactNode; r?: number; fill?: Series; stroke?: Colour; extra?: ReactNode }) {
  const { sx, sy, unit } = usePlane()
  const rad = Math.max(8, r * unit)
  return (
    <g>
      <circle cx={sx(at[0])} cy={sy(at[1])} r={rad} style={{ fill: 'var(--color-paper)', stroke: colourOf(stroke) }} strokeWidth={1.75} />
      {fill ? <circle cx={sx(at[0])} cy={sy(at[1])} r={rad} style={{ fill: `var(--${fill})`, fillOpacity: 0.3, stroke: 'none' }} /> : null}
      <text x={sx(at[0])} y={sy(at[1]) + 4} textAnchor="middle" className="fill-ink text-[12px] font-semibold">
        {label}
      </text>
      {extra}
    </g>
  )
}

export interface StraightArrowProps {
  from: Vec2
  to: Vec2
  /** Plane-unit radii cut from each end (node circles). */
  r0?: number
  r1?: number
  colour?: Colour
  width?: number
  dashed?: boolean
  opacity?: number
  /** Where the arrowhead sits: at the end, in the middle of the segment, or nowhere. */
  head?: 'end' | 'mid' | 'none'
}

export function StraightArrow({ from, to, r0 = 0, r1 = 0, colour = 'lib-ink', width = 2, dashed, opacity, head = 'end' }: StraightArrowProps) {
  const { sx, sy, unit } = usePlane()
  const dx = to[0] - from[0]
  const dy = to[1] - from[1]
  const len = Math.hypot(dx, dy)
  if (len < 1e-9) return null
  const u: Vec2 = [dx / len, dy / len]
  const rr0 = Math.max(r0 * unit, r0 > 0 ? 8 : 0) / unit
  const rr1 = Math.max(r1 * unit, r1 > 0 ? 8 : 0) / unit
  const a: Vec2 = [from[0] + u[0] * rr0, from[1] + u[1] * rr0]
  const b: Vec2 = [to[0] - u[0] * rr1, to[1] - u[1] * rr1]
  const [ax, ay, bx, by] = [sx(a[0]), sy(a[1]), sx(b[0]), sy(b[1])]
  const col = colourOf(colour)
  const size = 7 + Math.min(width, 6) * 0.8
  // Direction on the page (y is flipped).
  const px = (bx - ax) / (Math.hypot(bx - ax, by - ay) || 1)
  const py = (by - ay) / (Math.hypot(bx - ax, by - ay) || 1)
  const tip: Vec2 = head === 'mid' ? [(ax + bx) / 2 + (px * size) / 2, (ay + by) / 2 + (py * size) / 2] : [bx, by]
  const arrowhead = `${tip[0]},${tip[1]} ${tip[0] - px * size - py * size * 0.5},${tip[1] - py * size + px * size * 0.5} ${tip[0] - px * size + py * size * 0.5},${tip[1] - py * size - px * size * 0.5}`
  return (
    <g style={{ opacity }}>
      <line x1={ax} y1={ay} x2={bx} y2={by} style={{ stroke: col }} strokeWidth={width} strokeDasharray={dashed ? '6 5' : undefined} />
      {head === 'none' ? null : <polygon points={arrowhead} style={{ fill: col }} />}
    </g>
  )
}

/**
 * A circular arrow around `at` with `radius` in plane units, about 300° long, counter-clockwise on the page when
 * `ccw` (default) and clockwise otherwise. Radius 0 draws nothing.
 */
export function CircArrow({ at, radius, ccw = true, colour = 'lib-c4', opacity = 1, width = 2.5, label, labelOffset = [0, 0] }: { at: Vec2; radius: number; ccw?: boolean; colour?: Colour; opacity?: number; width?: number; label?: ReactNode; labelOffset?: Vec2 }) {
  const { sx, sy } = usePlane()
  if (radius < 1e-9) return null
  const sign = ccw ? 1 : -1
  const start = Math.PI * 0.75
  const sweep = sign * (Math.PI * 5) / 3
  const pts: Vec2[] = Array.from({ length: 41 }, (_, i) => {
    const th = start + (sweep * i) / 40
    return [sx(at[0] + radius * Math.cos(th)), sy(at[1] + radius * Math.sin(th))]
  })
  const [p1, p2] = [pts[pts.length - 2], pts[pts.length - 1]]
  const d = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) || 1
  const px = (p2[0] - p1[0]) / d
  const py = (p2[1] - p1[1]) / d
  const size = 9
  const col = colourOf(colour)
  const head = `${p2[0] + px * 3},${p2[1] + py * 3} ${p2[0] - px * size - py * size * 0.5},${p2[1] - py * size + px * size * 0.5} ${p2[0] - px * size + py * size * 0.5},${p2[1] - py * size - px * size * 0.5}`
  return (
    <g style={{ opacity }}>
      <polyline points={pts.map((p) => p.join(',')).join(' ')} className="fill-none" style={{ stroke: col }} strokeWidth={width} />
      <polygon points={head} style={{ fill: col }} />
      {label ? (
        <text x={sx(at[0]) + labelOffset[0]} y={sy(at[1]) + labelOffset[1] + 4} textAnchor="middle" className="text-[12px] font-semibold" style={{ fill: col }} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={4}>
          {label}
        </text>
      ) : null}
    </g>
  )
}

/** Small label in a paper-coloured rounded box (edge numbers). Width is estimated from the text length. */
export function BoxLabel({ at, children, offset = [0, 0], colour }: { at: Vec2; children: string; offset?: Vec2; colour?: Colour }) {
  const { sx, sy } = usePlane()
  const w = children.length * 7 + 10
  const x = sx(at[0]) + offset[0]
  const y = sy(at[1]) + offset[1]
  return (
    <g>
      <rect x={x - w / 2} y={y - 9} width={w} height={18} rx={4} style={{ fill: 'var(--color-paper)', stroke: 'var(--color-line-strong, var(--color-ink-muted))' }} strokeWidth={1} />
      <text x={x} y={y + 4} textAnchor="middle" className={colour ? 'text-[11px] font-semibold' : 'fill-ink text-[11px] font-semibold'} style={colour ? { fill: colourOf(colour) } : undefined}>
        {children}
      </text>
    </g>
  )
}

/** Ground symbol (three decreasing bars) hanging below the plane point `at`. */
export function GroundSymbol({ at, offset = [0, 0] }: { at: Vec2; offset?: Vec2 }) {
  const { sx, sy } = usePlane()
  const x = sx(at[0]) + offset[0]
  const y = sy(at[1]) + offset[1]
  return (
    <g className="stroke-ink" strokeWidth={1.75} strokeLinecap="round">
      <line x1={x} y1={y} x2={x} y2={y + 5} />
      <line x1={x - 8} y1={y + 5} x2={x + 8} y2={y + 5} />
      <line x1={x - 5} y1={y + 9} x2={x + 5} y2={y + 9} />
      <line x1={x - 2} y1={y + 13} x2={x + 2} y2={y + 13} />
    </g>
  )
}

/**
 * Dashed curved arrow from `from` to `to` (quadratic curve bowing by `bow` plane units to the left of the chord
 * direction; negative bows right) with the label at the curve's middle. For mapping arrows between panels.
 */
export function CurvedArrow({ from, to, bow = 1, colour = 'ink-muted', label, labelOffset = [0, -6], anchor = 'middle' }: { from: Vec2; to: Vec2; bow?: number; colour?: Colour; label?: ReactNode; labelOffset?: Vec2; anchor?: 'start' | 'middle' | 'end' }) {
  const { sx, sy } = usePlane()
  const dx = to[0] - from[0]
  const dy = to[1] - from[1]
  const len = Math.hypot(dx, dy) || 1
  const ctrl: Vec2 = [(from[0] + to[0]) / 2 - (dy / len) * bow * 2, (from[1] + to[1]) / 2 + (dx / len) * bow * 2]
  const mid: Vec2 = [0.25 * from[0] + 0.5 * ctrl[0] + 0.25 * to[0], 0.25 * from[1] + 0.5 * ctrl[1] + 0.25 * to[1]]
  const col = colourOf(colour)
  const [x0, y0, cx, cy, x1, y1] = [sx(from[0]), sy(from[1]), sx(ctrl[0]), sy(ctrl[1]), sx(to[0]), sy(to[1])]
  const tx = x1 - cx
  const ty = y1 - cy
  const tl = Math.hypot(tx, ty) || 1
  const [px, py] = [tx / tl, ty / tl]
  const size = 9
  const head = `${x1},${y1} ${x1 - px * size - py * size * 0.5},${y1 - py * size + px * size * 0.5} ${x1 - px * size + py * size * 0.5},${y1 - py * size - px * size * 0.5}`
  return (
    <g>
      <path d={`M${x0},${y0} Q${cx},${cy} ${x1 - px * 4},${y1 - py * 4}`} className="fill-none" style={{ stroke: col }} strokeWidth={1.5} strokeDasharray="6 5" />
      <polygon points={head} style={{ fill: col }} />
      {label ? (
        <text x={sx(mid[0]) + labelOffset[0]} y={sy(mid[1]) + labelOffset[1]} textAnchor={anchor} className="fill-ink text-[12px]" paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={4}>
          {label}
        </text>
      ) : null}
    </g>
  )
}
