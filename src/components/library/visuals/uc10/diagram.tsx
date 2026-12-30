import { useState, type ReactNode } from 'react'
import { useContainerWidth } from '@/components/long-form/chart-kit'

/**
 * Drawing parts for stock-and-flow / causal-loop / block diagrams (UC10). Everything is drawn in a fixed viewBox
 * that scales with its container; below `minWidth` px the frame scrolls inside itself so that the text never drops
 * under ~11 px and the page never overflows. Colours: series variables and design tokens only.
 */

export type Pnt = [number, number]
export type Role = 'c1' | 'c2' | 'c3' | 'c4' | 'ink' | 'muted'

export const roleColour = (r: Role): string => (r === 'ink' ? 'var(--color-ink)' : r === 'muted' ? 'var(--color-ink-muted)' : `var(--lib-${r})`)

/** A second drawing for narrow containers: its own viewBox and content, sized so that its text renders at 11 px or more. */
export interface NarrowSpec {
  w: number
  h: number
  maxWidth?: number
  children: ReactNode
  /** HTML shown directly under the narrow drawing (for example a key to numbered marks). */
  after?: ReactNode
}

/**
 * Fixed-viewBox SVG that scales to its container (max `maxWidth`). Below `minWidth` px the drawing is either
 * replaced by `narrow` (a re-laid-out drawing whose text stays >= 11 px) or, without `narrow`, scaled to fit with an
 * optional "Enlarge to read" view that scrolls inside its own box.
 */
export function DiagramFrame({ w, h, label, minWidth = 300, maxWidth = 560, narrow, children }: { w: number; h: number; label: string; minWidth?: number; maxWidth?: number; narrow?: NarrowSpec; children: ReactNode }) {
  const [ref, cw] = useContainerWidth(minWidth)
  const [big, setBig] = useState(false)
  const small = cw < minWidth
  const useNarrow = small && !!narrow
  const scaled = small && !narrow
  const enlarged = scaled && big
  return (
    <div ref={ref} className="min-w-0 max-w-full">
      {scaled ? (
        <p className="mb-1 flex justify-end">
          <button type="button" aria-pressed={big} onClick={() => setBig((b) => !b)} className="rounded border border-line px-2 py-1 text-xs text-ink-muted hover:text-ink">
            {big ? 'Fit to screen' : 'Enlarge to read'}
          </button>
        </p>
      ) : null}
      <div className={enlarged ? 'overflow-x-auto' : undefined} tabIndex={enlarged ? 0 : undefined} role={enlarged ? 'group' : undefined} aria-label={enlarged ? `${label} (scrolls sideways)` : undefined}>
        {useNarrow && narrow ? (
          <>
            <svg viewBox={`0 0 ${narrow.w} ${narrow.h}`} role="img" aria-label={label} className="lib-viz mx-auto block h-auto w-full select-none" style={{ maxWidth: narrow.maxWidth ?? 480 }}>
              {narrow.children}
            </svg>
            {narrow.after}
          </>
        ) : (
          <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label} className="lib-viz mx-auto block h-auto w-full select-none" style={{ minWidth: enlarged ? minWidth : undefined, maxWidth }}>
            {children}
          </svg>
        )}
      </div>
    </div>
  )
}

/**
 * A drawing that has only one layout, designed so that its text is 11 px or more from the narrowest figure column up:
 * it scales to the container (never wider than `maxWidth`) and never needs enlarging.
 */
export function StaticFrame({ w, h, label, maxWidth = 420, children }: { w: number; h: number; label: string; maxWidth?: number; children: ReactNode }) {
  return (
    <div className="min-w-0 max-w-full">
      <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label} className="lib-viz mx-auto block h-auto w-full select-none" style={{ maxWidth }}>
        {children}
      </svg>
    </div>
  )
}

/** Multi-line text centred (or anchored) on (x, y); `y` is the vertical centre of the block. */
export function DText({ x, y, lines, anchor = 'middle', size = 12.5, lh = 15, role = 'ink', bold, italic, halo = true }: { x: number; y: number; lines: string[]; anchor?: 'start' | 'middle' | 'end'; size?: number; lh?: number; role?: Role; bold?: boolean; italic?: boolean; halo?: boolean }) {
  const y0 = y - ((lines.length - 1) * lh) / 2 + size * 0.35
  return (
    <text x={x} y={y0} textAnchor={anchor} fontSize={size} fontWeight={bold ? 700 : 400} fontStyle={italic ? 'italic' : undefined} style={{ fill: roleColour(role) }} paintOrder="stroke" stroke={halo ? 'var(--color-paper)' : undefined} strokeWidth={halo ? 3 : undefined}>
      {lines.map((l, i) => (
        <tspan key={i} x={x} y={y0 + i * lh}>
          {l}
        </tspan>
      ))}
    </text>
  )
}

/** Rounded box with centred text; outline in `role`, a pale fill of the same colour. */
export function DBox({ x, y, w, h, lines, role = 'c1', dashed, size = 12.5, bold, fill = 0.14, titleLines }: { x: number; y: number; w: number; h: number; lines: string[]; role?: Role; dashed?: boolean; size?: number; bold?: boolean; fill?: number; titleLines?: number }) {
  const c = roleColour(role)
  const lh = size + 2.5
  const y0 = y + h / 2 - ((lines.length - 1) * lh) / 2 + size * 0.35
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={6} style={{ fill: c, fillOpacity: fill, stroke: c }} strokeWidth={2} strokeDasharray={dashed ? '6 4' : undefined} />
      <text x={x + w / 2} y={y0} textAnchor="middle" fontSize={size} style={{ fill: 'var(--color-ink)' }}>
        {lines.map((l, i) => (
          <tspan key={i} x={x + w / 2} y={y0 + i * lh} fontWeight={bold || i < (titleLines ?? 0) ? 700 : 400}>
            {l}
          </tspan>
        ))}
      </text>
    </g>
  )
}

const HEAD = 9

function headPoints(tip: Pnt, from: Pnt, size: number): string {
  const dx = tip[0] - from[0]
  const dy = tip[1] - from[1]
  const len = Math.hypot(dx, dy) || 1
  const ux = dx / len
  const uy = dy / len
  const bx = tip[0] - ux * size
  const by = tip[1] - uy * size
  return `${tip[0]},${tip[1]} ${bx - uy * size * 0.42},${by + ux * size * 0.42} ${bx + uy * size * 0.42},${by - ux * size * 0.42}`
}

/** Point on a polyline/quadratic at parameter 0.5 (used to place sign labels). */
export function arrowMid(pts: Pnt[]): Pnt {
  if (pts.length === 3) return [0.25 * pts[0][0] + 0.5 * pts[1][0] + 0.25 * pts[2][0], 0.25 * pts[0][1] + 0.5 * pts[1][1] + 0.25 * pts[2][1]]
  if (pts.length === 2) return [(pts[0][0] + pts[1][0]) / 2, (pts[0][1] + pts[1][1]) / 2]
  const m = Math.floor(pts.length / 2)
  return [(pts[m - 1][0] + pts[m][0]) / 2, (pts[m - 1][1] + pts[m][1]) / 2]
}

/**
 * Arrow along 2 points (straight), 3 points (quadratic Bézier with the middle point as control) or more points
 * (polyline). The head sits on the last point.
 */
export function DArrow({ pts, role = 'ink', width = 1.6, dashed, head = HEAD }: { pts: Pnt[]; role?: Role; width?: number; dashed?: boolean; head?: number }) {
  const c = roleColour(role)
  const n = pts.length
  const d = n === 3 ? `M${pts[0]} Q${pts[1]} ${pts[2]}` : `M${pts.map((p) => p.join(',')).join(' L')}`
  const tip = pts[n - 1]
  const from = pts[n - 2]
  // shorten the line so that it ends at the base of the head
  const dx = tip[0] - from[0]
  const dy = tip[1] - from[1]
  const len = Math.hypot(dx, dy) || 1
  const base: Pnt = [tip[0] - (dx / len) * head * 0.8, tip[1] - (dy / len) * head * 0.8]
  const dd = n === 3 ? `M${pts[0]} Q${pts[1]} ${base}` : `M${[...pts.slice(0, -1), base].map((p) => p.join(',')).join(' L')}`
  return (
    <g>
      <path d={dd || d} fill="none" style={{ stroke: c }} strokeWidth={width} strokeDasharray={dashed ? '5 4' : undefined} strokeLinecap="round" strokeLinejoin="round" />
      <polygon points={headPoints(tip, from, head)} style={{ fill: c }} />
    </g>
  )
}

/** Small circled polarity sign ("+" or "−") centred at (x, y). */
export function Sign({ x, y, s, role = 'ink' }: { x: number; y: number; s: '+' | '−'; role?: Role }) {
  const c = roleColour(role)
  return (
    <g>
      <circle cx={x} cy={y} r={8} style={{ fill: 'var(--color-paper)', stroke: c }} strokeWidth={1.4} />
      <text x={x} y={y + 4.2} textAnchor="middle" fontSize={13} fontWeight={700} style={{ fill: c }}>
        {s}
      </text>
    </g>
  )
}

/** Flow valve (bow-tie) with the pipe passing through it. */
export function Valve({ x, y, role = 'muted', size = 11 }: { x: number; y: number; role?: Role; size?: number }) {
  const c = roleColour(role)
  return <path d={`M${x - size},${y - size * 0.8} L${x + size},${y + size * 0.8} L${x + size},${y - size * 0.8} L${x - size},${y + size * 0.8} Z`} style={{ fill: 'var(--color-paper)', stroke: c }} strokeWidth={2} />
}

/** Thick grey pipe between two x positions at height y with an arrow head on the right end. */
export function Pipe({ x1, x2, y, role = 'muted', width = 7 }: { x1: number; x2: number; y: number; role?: Role; width?: number }) {
  const c = roleColour(role)
  return (
    <g>
      <line x1={x1} y1={y} x2={x2 - 10} y2={y} style={{ stroke: c }} strokeWidth={width} strokeOpacity={0.55} />
      <polygon points={headPoints([x2, y], [x2 - 12, y], 15)} style={{ fill: c, fillOpacity: 0.7 }} />
    </g>
  )
}

/** Vertical thick pipe at x from y1 down to y2 (arrow head on the lower end; `up` flips it). */
export function VPipe({ x, y1, y2, role = 'muted', width = 7, up }: { x: number; y1: number; y2: number; role?: Role; width?: number; up?: boolean }) {
  const c = roleColour(role)
  const dir = up ? -1 : 1
  return (
    <g>
      <line x1={x} y1={y1} x2={x} y2={y2 - dir * 10} style={{ stroke: c }} strokeWidth={width} strokeOpacity={0.55} />
      <polygon points={headPoints([x, y2], [x, y2 - dir * 12], 15)} style={{ fill: c, fillOpacity: 0.7 }} />
    </g>
  )
}

/**
 * Circular loop marker: an arc of about 300° with an arrow head, drawn clockwise or counter-clockwise, and a letter
 * or short code inside. A caption goes above it (so that nothing collides with the elements below).
 */
export function LoopMark({ cx, cy, r = 21, clockwise, code, caption, role, width = 2.2 }: { cx: number; cy: number; r?: number; clockwise: boolean; code: string; caption?: string; role: Role; width?: number }) {
  const c = roleColour(role)
  const sweep = 300
  // angles in screen space (y down): clockwise = increasing angle. Start at 20° past the top-right so that the gap sits at the top.
  const a0 = -90 + 30
  const dir = clockwise ? 1 : -1
  const pt = (a: number): Pnt => [cx + r * Math.cos((a * Math.PI) / 180), cy + r * Math.sin((a * Math.PI) / 180)]
  const a1 = a0 + dir * sweep
  const start = pt(a0)
  const end = pt(a1)
  const large = sweep > 180 ? 1 : 0
  const sweepFlag = clockwise ? 1 : 0
  const prev = pt(a1 - dir * 6)
  return (
    <g>
      <path d={`M${start} A${r},${r} 0 ${large} ${sweepFlag} ${end}`} fill="none" style={{ stroke: c }} strokeWidth={width} strokeLinecap="round" />
      <polygon points={headPoints(end, prev, 9)} style={{ fill: c }} />
      <text x={cx} y={cy + 4.5} textAnchor="middle" fontSize={code.length > 2 ? 12 : 13.5} fontWeight={700} style={{ fill: c }}>
        {code}
      </text>
      {caption ? (
        <text x={cx} y={cy - r - 7} textAnchor="middle" fontSize={12} fontWeight={600} style={{ fill: c }} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={3}>
          {caption}
        </text>
      ) : null}
    </g>
  )
}

/** Tiny stick-person icon (head + shoulders) with its top-left at (x, y); 22 × 24 px. */
export function PersonIcon({ x, y, role = 'ink' }: { x: number; y: number; role?: Role }) {
  const c = roleColour(role)
  return (
    <g style={{ stroke: c, fill: 'none' }} strokeWidth={2} strokeLinecap="round">
      <circle cx={x + 11} cy={y + 6} r={5} />
      <path d={`M${x + 1},${y + 23} Q${x + 1},${y + 13} ${x + 11},${y + 13} Q${x + 21},${y + 13} ${x + 21},${y + 23}`} />
    </g>
  )
}
