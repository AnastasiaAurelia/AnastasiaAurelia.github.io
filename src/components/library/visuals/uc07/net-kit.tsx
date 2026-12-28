import { useId, type KeyboardEvent, type ReactNode } from 'react'
import type { Series } from '@/components/library/viz-kit'

/**
 * Network drawing kit for UC07 chapters 8–10 (shortest paths, flows): nodes as circles, arcs as straight or curved
 * arrows trimmed to the node circles, labels with a paper halo. Coordinates are data coordinates (y up); the SVG
 * scales with its container (`viewBox`), authored at ~13 px text so labels stay ≥ 11 px down to a ~300 px figure.
 */

export type NetColour = Series | 'lib-ink' | 'muted' | 'accent'
export const netColour = (c: NetColour | undefined): string => (c === undefined || c === 'muted' ? 'var(--color-ink-muted)' : c === 'accent' ? 'var(--color-accent)' : `var(--${c})`)

export interface NetNode {
  id: string | number
  x: number
  y: number
  /** text inside the circle (default: the id) */
  text?: ReactNode
  /** fill colour; omitted = paper (hollow) */
  fill?: NetColour
  /** outline colour (default ink) */
  stroke?: NetColour
  /** extra outer ring (e.g. "visited twice") */
  ring?: NetColour
  /** dashed outline (temporary labels) */
  dashed?: boolean
  /** text beside the node: dx, dy in px from the centre and an anchor */
  note?: { text: ReactNode; dx: number; dy: number; anchor?: 'start' | 'middle' | 'end'; colour?: NetColour }
  /** ink colour of the text inside (default ink; white-ish on filled nodes is handled via `onFill`) */
  onFill?: boolean
  r?: number
}

export interface NetArc {
  from: string | number
  to: string | number
  label?: ReactNode
  colour?: NetColour
  width?: number
  dashed?: boolean
  dotted?: boolean
  /** bow in px (positive = to the left of the direction of travel); 0 = straight */
  curve?: number
  /** position of the label along the arc, 0…1 (default 0.5) */
  at?: number
  /** label offset in px from the point on the arc */
  dx?: number
  dy?: number
  labelColour?: NetColour
  /** font size of the label (default: figure font − 1) */
  labelSize?: number
  /** second line under the label (e.g. the flow value), same colour, size `subSize` */
  sub?: ReactNode
  subSize?: number
  /** false = plain link (undirected) */
  arrow?: boolean
  opacity?: number
}

interface Pt {
  x: number
  y: number
}

/** Geometry of an arc between two circle centres: start, end (trimmed to the circles) and the Bézier control point. */
export function arcGeometry(a: Pt, b: Pt, ra: number, rb: number, curve: number, arrow: boolean): { p0: Pt; p1: Pt; c: Pt; mid: (t: number) => Pt } {
  const dx = b.x - a.x
  const dy = b.y - a.y
  const len = Math.hypot(dx, dy) || 1
  const ux = dx / len
  const uy = dy / len
  // normal to the left of travel in screen coordinates (y down): (uy, -ux)
  const nx = uy
  const ny = -ux
  const c: Pt = { x: (a.x + b.x) / 2 + nx * curve * 2, y: (a.y + b.y) / 2 + ny * curve * 2 }
  const dirA = curve === 0 ? { x: ux, y: uy } : unit({ x: c.x - a.x, y: c.y - a.y })
  const dirB = curve === 0 ? { x: ux, y: uy } : unit({ x: b.x - c.x, y: b.y - c.y })
  const p0 = { x: a.x + dirA.x * ra, y: a.y + dirA.y * ra }
  const gap = rb + (arrow ? 2 : 0)
  const p1 = { x: b.x - dirB.x * gap, y: b.y - dirB.y * gap }
  // control point of the trimmed curve: keep the same bow
  const cc: Pt = curve === 0 ? { x: (p0.x + p1.x) / 2, y: (p0.y + p1.y) / 2 } : { x: (p0.x + p1.x) / 2 + nx * curve * 2, y: (p0.y + p1.y) / 2 + ny * curve * 2 }
  const mid = (t: number): Pt => ({
    x: (1 - t) * (1 - t) * p0.x + 2 * (1 - t) * t * cc.x + t * t * p1.x,
    y: (1 - t) * (1 - t) * p0.y + 2 * (1 - t) * t * cc.y + t * t * p1.y,
  })
  return { p0, p1, c: cc, mid }
}

const unit = (v: Pt): Pt => {
  const l = Math.hypot(v.x, v.y) || 1
  return { x: v.x / l, y: v.y / l }
}

const HALO = { paintOrder: 'stroke', stroke: 'var(--color-paper)', strokeWidth: 4, strokeLinejoin: 'round' } as const

export function NetSvg({
  nodes,
  arcs,
  x,
  y,
  label,
  maxWidth = 420,
  unit: px = 56,
  pad = 26,
  r = 15,
  font = 13,
  children,
  below,
  onNodeClick,
}: {
  /** makes every node a keyboard-operable button */
  onNodeClick?: (id: string | number) => void
  nodes: NetNode[]
  arcs: NetArc[]
  /** data x range */
  x: [number, number]
  /** data y range (y up) */
  y: [number, number]
  label: string
  maxWidth?: number
  /** px per data unit at the authored size */
  unit?: number
  pad?: number
  r?: number
  font?: number
  /** extra drawing in px coordinates: receives the data → px mapping */
  children?: (map: (x: number, y: number) => Pt) => ReactNode
  /** extra px of room below the drawing for captions inside the SVG */
  below?: number
}) {
  const uid = useId().replace(/:/g, '')
  const W = (x[1] - x[0]) * px + 2 * pad
  const H = (y[1] - y[0]) * px + 2 * pad + (below ?? 0)
  const map = (dx: number, dy: number): Pt => ({ x: pad + (dx - x[0]) * px, y: pad + (y[1] - dy) * px })
  const byId = new Map(nodes.map((n) => [n.id, n]))
  const used = new Set<string>(arcs.filter((a) => a.arrow !== false).map((a) => netColour(a.colour)))
  const markers = Array.from(used)
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} className="lib-viz mx-auto block h-auto w-full select-none" style={{ maxWidth: Math.min(maxWidth, W * 1.25) }}>
      <defs>
        {markers.map((c, i) => (
          <marker key={c} id={`${uid}-m${i}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" style={{ fill: c }} />
          </marker>
        ))}
      </defs>
      {arcs.map((a, i) => {
        const na = byId.get(a.from)
        const nb = byId.get(a.to)
        if (!na || !nb) return null
        const pa = map(na.x, na.y)
        const pb = map(nb.x, nb.y)
        const arrow = a.arrow !== false
        const g = arcGeometry(pa, pb, (na.r ?? r) + (na.ring ? 3 : 0), (nb.r ?? r) + (nb.ring ? 3 : 0), a.curve ?? 0, arrow)
        const col = netColour(a.colour)
        const lp = g.mid(a.at ?? 0.5)
        const dash = a.dotted ? '1 5' : a.dashed ? '6 4' : undefined
        const d = (a.curve ?? 0) === 0 ? `M${g.p0.x},${g.p0.y} L${g.p1.x},${g.p1.y}` : `M${g.p0.x},${g.p0.y} Q${g.c.x},${g.c.y} ${g.p1.x},${g.p1.y}`
        return (
          <g key={i}>
            <path d={d} fill="none" style={{ stroke: col, opacity: a.opacity }} strokeWidth={a.width ?? 1.5} strokeDasharray={dash} strokeLinecap={a.dotted ? 'round' : undefined} markerEnd={arrow ? `url(#${uid}-m${markers.indexOf(col)})` : undefined} />
            {/* label and sub-label are ONE <text> (two tspans) so label-layout/declutter move them together and never stack them */}
            {(a.label !== undefined && a.label !== null) || (a.sub !== undefined && a.sub !== null) ? (
              <text x={lp.x + (a.dx ?? 0)} y={lp.y + (a.dy ?? 0) + 4} textAnchor="middle" fontSize={a.labelSize ?? font - 1} className="fill-ink font-semibold" style={{ fill: a.labelColour ? netColour(a.labelColour) : undefined }} {...HALO}>
                {a.label !== undefined && a.label !== null ? (
                  <>
                    <tspan x={lp.x + (a.dx ?? 0)}>{a.label}</tspan>
                    {a.sub !== undefined && a.sub !== null ? (
                      <tspan x={lp.x + (a.dx ?? 0)} dy={(a.subSize ?? font - 1) + 5} fontSize={a.subSize ?? font - 1}>
                        {a.sub}
                      </tspan>
                    ) : null}
                  </>
                ) : (
                  <tspan fontSize={a.subSize ?? font - 1}>{a.sub}</tspan>
                )}
              </text>
            ) : null}
          </g>
        )
      })}
      {nodes.map((n) => {
        const p = map(n.x, n.y)
        const rr = n.r ?? r
        const fill = n.fill ? netColour(n.fill) : 'var(--color-paper)'
        return (
          <g
            key={String(n.id)}
            {...(onNodeClick
              ? {
                  role: 'button',
                  tabIndex: 0,
                  'aria-label': `Node ${n.id}`,
                  className: 'cursor-pointer focus-visible:outline-2 focus-visible:outline-focus',
                  onClick: () => onNodeClick(n.id),
                  onKeyDown: (e: KeyboardEvent<SVGGElement>) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      onNodeClick(n.id)
                    }
                  },
                }
              : {})}
          >
            {n.ring ? <circle cx={p.x} cy={p.y} r={rr + 4} fill="none" style={{ stroke: netColour(n.ring) }} strokeWidth={2} /> : null}
            <circle cx={p.x} cy={p.y} r={rr} style={{ fill, stroke: n.stroke ? netColour(n.stroke) : 'var(--color-ink)' }} strokeWidth={1.75} strokeDasharray={n.dashed ? '4 3' : undefined} />
            <text data-fixed x={p.x} y={p.y + 4.5} textAnchor="middle" fontSize={font} className={n.onFill ? 'font-semibold' : 'fill-ink font-semibold'} style={n.onFill ? { fill: 'var(--color-paper)' } : undefined}>
              {n.text ?? n.id}
            </text>
            {n.note ? (
              <text x={p.x + n.note.dx} y={p.y + n.note.dy} textAnchor={n.note.anchor ?? 'middle'} fontSize={font - 1} className="fill-ink-muted" style={n.note.colour ? { fill: netColour(n.note.colour) } : undefined} {...HALO}>
                {n.note.text}
              </text>
            ) : null}
          </g>
        )
      })}
      {children ? children(map) : null}
    </svg>
  )
}
