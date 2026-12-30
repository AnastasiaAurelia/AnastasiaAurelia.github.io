import type { CSSProperties, ReactNode } from 'react'
import { useContainerWidth } from '@/components/long-form/chart-kit'

/**
 * Event tree drawn left to right with HTML boxes and an SVG of branches (pixel layout from the measured width).
 * Used by f10-4 and f11-3. Nodes sit at (column, row-unit); a branch runs from the right edge of the source box to the
 * left edge of the target box and may carry a label (centred on the branch). Below `stackBelow` px the tree is
 * replaced by a list grouped by date, each node card carrying its `reached` text, so nothing overflows at 320 px.
 */
export type TreeSeries = 'lib-c1' | 'lib-c2' | 'lib-c3' | 'muted'

export interface TreeNodeSpec {
  id: string
  /** Column index (0-based) and vertical position in row units. */
  col: number
  row: number
  /** Box height in px (wide layout). */
  h: number
  series: TreeSeries
  /** Group heading used by the stacked layout. */
  group: string
  /** Stacked layout only: how this node is reached. */
  reached?: string
  children: ReactNode
}

export interface TreeEdgeSpec {
  from: string
  to: string
  label?: ReactNode
  series: TreeSeries
  /** Label placed above (default) or below the branch midpoint. */
  side?: 'on' | 'above' | 'below'
}

const colour = (s: TreeSeries): string => (s === 'muted' ? 'var(--color-ink-muted)' : `var(--${s})`)
const nodeStyle = (s: TreeSeries): CSSProperties => ({
  background: s === 'muted' ? 'color-mix(in srgb, var(--color-ink-muted) 10%, var(--color-paper))' : `color-mix(in srgb, var(--${s}) 13%, var(--color-paper))`,
  borderColor: colour(s),
})

export interface Pos {
  cx: number
  cy: number
  w: number
  h: number
}

export function TreeGrid({
  nodes,
  edges,
  cols,
  rowPx,
  label,
  stackBelow = 560,
  boxFrac = 0.22,
  extra,
}: {
  /** Box width as a fraction of the tree width (clamped to 104–170 px). */
  boxFrac?: number
  nodes: TreeNodeSpec[]
  edges: TreeEdgeSpec[]
  cols: number
  rowPx: number
  /** Accessible description of the whole tree. */
  label: string
  stackBelow?: number
  /** Extra SVG drawn over the branches, given the pixel box of every node (e.g. an arrow). */
  extra?: (pos: (id: string) => Pos) => ReactNode
}) {
  const [ref, width] = useContainerWidth(640)
  const stacked = width < stackBelow
  if (stacked) {
    const groups = [...new Set(nodes.map((n) => n.group))]
    return (
      <div ref={ref} role="group" aria-label={label} className="min-w-0">
        {groups.map((g) => (
          <div key={g} className="mb-3">
            <p className="label-mono mb-1 text-ink-muted">{g}</p>
            <div className="space-y-2">
              {nodes
                .filter((n) => n.group === g)
                .map((n) => (
                  <div key={n.id} className="rounded-sm border-2 px-3 py-2 text-xs leading-snug text-ink" style={nodeStyle(n.series)}>
                    {n.reached ? <p className="mb-1 text-ink-muted">{n.reached}</p> : null}
                    {n.children}
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>
    )
  }
  const bw = Math.min(170, Math.max(104, Math.round(width * boxFrac)))
  const colX = (c: number): number => bw / 2 + ((width - bw) * c) / Math.max(1, cols - 1)
  const top = Math.min(...nodes.map((n) => n.row * rowPx - n.h / 2))
  const bottom = Math.max(...nodes.map((n) => n.row * rowPx + n.h / 2))
  const height = Math.ceil(bottom - top) + 4
  const pos = (id: string): Pos => {
    const n = nodes.find((m) => m.id === id)!
    return { cx: colX(n.col), cy: n.row * rowPx - top + 2, w: bw, h: n.h }
  }
  const gap = (width - bw) / Math.max(1, cols - 1) - bw
  return (
    <div ref={ref} className="relative w-full min-w-0" style={{ height }}>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label} className="absolute left-0 top-0 block max-w-full">
        {edges.map((e) => {
          const a = pos(e.from)
          const b = pos(e.to)
          const x1 = a.cx + a.w / 2
          const y1 = a.cy
          const x2 = b.cx - b.w / 2
          const y2 = b.cy
          const len = Math.hypot(x2 - x1, y2 - y1)
          const ux = (x2 - x1) / len
          const uy = (y2 - y1) / len
          const hx = x2 - ux * 9
          const hy = y2 - uy * 9
          const col = colour(e.series)
          return (
            <g key={`${e.from}-${e.to}`}>
              <line x1={x1} y1={y1} x2={hx} y2={hy} style={{ stroke: col }} strokeWidth={2} />
              <polygon points={`${x2},${y2} ${hx - uy * 4},${hy + ux * 4} ${hx + uy * 4},${hy - ux * 4}`} style={{ fill: col }} />
            </g>
          )
        })}
        {extra ? extra(pos) : null}
      </svg>
      {edges.map((e) => {
        if (!e.label) return null
        const a = pos(e.from)
        const b = pos(e.to)
        const mx = (a.cx + a.w / 2 + b.cx - b.w / 2) / 2
        const my = (a.cy + b.cy) / 2
        const side = e.side ?? 'on'
        const shift = side === 'above' ? 'translate(-50%, calc(-100% - 4px))' : side === 'below' ? 'translate(-50%, 4px)' : 'translate(-50%, -50%)'
        return (
          <div
            key={`l-${e.from}-${e.to}`}
            className="pointer-events-none absolute rounded-sm px-1 text-center text-[11px] font-medium leading-tight text-ink"
            style={{ left: mx, top: my, width: Math.max(64, Math.min(gap - 6, 120)), transform: shift, background: 'color-mix(in srgb, var(--color-paper) 88%, transparent)' }}
          >
            {e.label}
          </div>
        )
      })}
      {nodes.map((n) => {
        const p = pos(n.id)
        return (
          <div key={n.id} className="absolute rounded-sm border-2 px-2 py-1 text-xs leading-snug text-ink" style={{ ...nodeStyle(n.series), left: p.cx - p.w / 2, top: p.cy - p.h / 2, width: p.w, height: p.h }}>
            {n.children}
          </div>
        )
      })}
    </div>
  )
}
