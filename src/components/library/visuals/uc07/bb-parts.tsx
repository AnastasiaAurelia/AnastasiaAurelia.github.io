import { type CSSProperties, type ReactNode } from 'react'
import { useContainerWidth } from '@/components/long-form/chart-kit'
import { layoutTree } from '@/components/library/tree-kit'
import { usePlane, type Series, type Vec2 } from '@/components/library/viz-kit'
import { ENUMERATION_NODES, frStr, heapIndex, type BBNode, type NodeStatus } from './math-ch07'

/** Outcome colours shared by f7-1 and i7-1: c1 branched, c2 integral, c3 pruned by bound, c4 infeasible, outline only = active. */
export const STATUS_SERIES: Record<Exclude<NodeStatus, 'active'>, Series> = { branched: 'lib-c1', integral: 'lib-c2', pruned: 'lib-c3', infeasible: 'lib-c4' }
export const STATUS_WORD: Record<NodeStatus, string> = {
  active: 'active (not solved yet)',
  branched: 'branched',
  integral: 'integral: incumbent',
  pruned: 'pruned by bound',
  infeasible: 'infeasible',
}

const mix = (series: Series, pct: number): string => `color-mix(in srgb, var(--${series}) ${pct}%, var(--color-paper))`

function nodeStyle(status: NodeStatus): CSSProperties {
  if (status === 'active') return { fill: 'var(--color-paper)', stroke: 'var(--color-ink)' }
  const s = STATUS_SERIES[status]
  return { fill: mix(s, status === 'infeasible' ? 18 : 38), stroke: `var(--${s})` }
}

const HALO = { paintOrder: 'stroke', stroke: 'var(--color-paper)', strokeWidth: 4, strokeLinejoin: 'round' } as const

/** Legend of the four outcome colours (HTML, so it wraps). */
export function StatusLegend({ withActive }: { withActive?: boolean }) {
  const items: { s: NodeStatus; text: string }[] = [
    { s: 'branched', text: 'branched (fractional LP: two children)' },
    { s: 'integral', text: 'integral: new incumbent' },
    { s: 'pruned', text: 'pruned by bound' },
    { s: 'infeasible', text: 'infeasible (dashed)' },
    ...(withActive ? [{ s: 'active' as NodeStatus, text: 'outline only: active, not solved yet' }] : []),
  ]
  return (
    <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
      {items.map((it) => (
        <li key={it.s} className="flex items-center gap-2">
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
            <circle cx="8" cy="8" r="6.5" style={nodeStyle(it.s)} strokeWidth={1.75} strokeDasharray={it.s === 'infeasible' ? '3 2' : undefined} />
          </svg>
          {it.text}
        </li>
      ))}
    </ul>
  )
}

/** The branch-and-bound tree drawn root-left; every node shows its label, its LP value and the branching edge labels. */
export function BBTree({ nodes, current, label }: { nodes: BBNode[]; current?: number; label: string }) {
  const [ref, width] = useContainerWidth(360)
  const lay = layoutTree(nodes.map((n) => ({ id: String(n.id), parent: n.parent === null ? null : String(n.parent) })))
  const rowH = 54
  const padL = 22
  const padR = 26
  const padT = 20
  const W = Math.max(280, width)
  const H = Math.max(1, lay.leaves) * rowH + padT + 22
  const colW = lay.maxDepth > 0 ? (W - padL - padR) / lay.maxDepth : 0
  const pos = (id: number) => ({ x: padL + lay.depth[String(id)] * colW, y: padT + lay.row[String(id)] * rowH + 14 })
  const R = 14
  return (
    <div ref={ref} className="w-full min-w-0">
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} className="lib-viz block max-w-full select-none">
        {nodes
          .filter((n) => n.parent !== null)
          .map((n) => {
            const a = pos(n.parent!)
            const b = pos(n.id)
            const lx = a.x + (b.x - a.x) * 0.55
            const ly = a.y + (b.y - a.y) * 0.55
            return (
              <g key={`e${n.id}`}>
                <line x1={a.x + R} y1={a.y} x2={b.x - R} y2={b.y} className="stroke-ink-muted" strokeWidth={1.5} />
                <text x={lx} y={ly - 5} textAnchor="middle" fontSize={11} className="fill-ink-muted" {...HALO}>
                  {`x${n.edge!.item + 1} = ${n.edge!.value}`}
                </text>
              </g>
            )
          })}
        {nodes.map((n) => {
          const p = pos(n.id)
          const z = n.lp ? (n.lp.feasible ? `z = ${frStr(n.lp.z)}` : 'infeasible') : ''
          return (
            <g key={n.id}>
              <title>{`Node ${n.id}: ${STATUS_WORD[n.status]}${z ? `, ${z}` : ''}`}</title>
              {current === n.id ? <circle cx={p.x} cy={p.y} r={R + 4} fill="none" className="stroke-ink" strokeWidth={1} strokeDasharray="2 3" /> : null}
              <circle cx={p.x} cy={p.y} r={R} style={nodeStyle(n.status)} strokeWidth={n.status === 'active' ? 1.75 : 2} strokeDasharray={n.status === 'infeasible' || n.status === 'active' ? '4 3' : undefined} />
              <text x={p.x} y={p.y + 4.5} textAnchor="middle" fontSize={13} className="fill-ink font-semibold">
                {n.id}
              </text>
              {z ? (
                <text x={p.x} y={p.y + R + 14} textAnchor="middle" fontSize={11} className="fill-ink" {...HALO}>
                  {z}
                </text>
              ) : null}
            </g>
          )
        })}
      </svg>
    </div>
  )
}

/** The complete binary tree of depth 4 (31 nodes): nodes whose branch path was solved are coloured, the others are grey. */
export function EnumerationTree({ nodes }: { nodes: BBNode[] }) {
  const solved = new Map<number, NodeStatus>()
  for (const n of nodes) if (n.status !== 'active') solved.set(heapIndex(nodes, n.id), n.status)
  const W = 272
  const H = 112
  const leaf = W / 16
  const levelY = (lv: number) => 14 + lv * 21
  const xOf = (heap: number) => {
    const lv = Math.floor(Math.log2(heap))
    const idx = heap - 2 ** lv
    const span = 16 / 2 ** lv
    return (idx * span + span / 2) * leaf
  }
  const all = Array.from({ length: ENUMERATION_NODES }, (_, i) => i + 1)
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Full enumeration tree of four binary variables: ${ENUMERATION_NODES} nodes, ${solved.size} solved by branch and bound, ${ENUMERATION_NODES - solved.size} never created`} className="lib-viz mx-auto block h-auto w-full select-none" style={{ maxWidth: 360 }}>
      {all
        .filter((h) => h > 1)
        .map((h) => {
          const par = Math.floor(h / 2)
          const on = solved.has(h) && solved.has(par)
          return <line key={`l${h}`} x1={xOf(par)} y1={levelY(Math.floor(Math.log2(par)))} x2={xOf(h)} y2={levelY(Math.floor(Math.log2(h)))} className={on ? 'stroke-ink-muted' : 'stroke-line'} strokeWidth={on ? 1.5 : 1} />
        })}
      {all.map((h) => {
        const st = solved.get(h)
        return (
          <circle key={h} cx={xOf(h)} cy={levelY(Math.floor(Math.log2(h)))} r={st ? 5.5 : 4} style={st ? nodeStyle(st) : { fill: 'color-mix(in srgb, var(--color-ink-muted) 28%, var(--color-paper))', stroke: 'none' }} strokeWidth={1.75} strokeDasharray={st === 'infeasible' ? '3 2' : undefined} />
        )
      })}
    </svg>
  )
}

/** Open (or filled) square marker at a data point, inside a <Plane>: LP optima in the accent (red) colour. */
export function SquareMark({ at, filled, size = 6.5 }: { at: Vec2; filled?: boolean; size?: number }) {
  const { sx, sy } = usePlane()
  return <rect x={sx(at[0]) - size} y={sy(at[1]) - size} width={size * 2} height={size * 2} style={{ fill: filled ? 'var(--color-accent)' : 'var(--color-paper)', stroke: 'var(--color-accent)' }} strokeWidth={2.25} />
}

/** Two-column layout (visual | side panel) once the figure is wide enough (container query), stacked below. */
export function Split({ children }: { children: ReactNode }) {
  return (
    <div className="@container">
      <div className="grid grid-cols-1 gap-6 @min-[40rem]:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">{children}</div>
    </div>
  )
}

