import { useMemo, type ReactNode } from 'react'
import { useContainerWidth } from '@/components/long-form/chart-kit'
import { layoutTree } from '@/components/library/tree-kit'
import { fmtTrim } from '@/components/library/viz-kit'
import { solveTree, type TreeNode } from './math-ch11'

/**
 * Decision-tree diagram for UC07 chapter 11: squares are decisions, circles are chance nodes, small filled squares
 * are leaves. Each node carries its rolled-back value in a box; at a decision node the chosen branch is thick (c1)
 * and the rejected ones are thin grey with a double bar; chance branches are c2 and carry their probability.
 * The tree is laid out at `minWidth` or wider (container width). In a narrower container (phones, high zoom) the
 * diagram would need sideways scrolling or unreadably small text, so the same tree is shown as a nested outline
 * (decision / chance / leaf, rolled-back value, chosen branch) that always fits.
 */

interface Flat {
  id: string
  parent: string | null
  node: TreeNode
  edge?: { label: string; p?: number; chosen?: boolean; fromDecision: boolean }
}

function flatten(root: TreeNode, solved: ReturnType<typeof solveTree>): Flat[] {
  const out: Flat[] = []
  const walk = (n: TreeNode, parent: string | null, edge?: Flat['edge']) => {
    out.push({ id: n.id, parent, node: n, edge })
    if (n.kind === 'chance') n.branches.forEach((b) => walk(b.child, n.id, { label: b.label, p: b.p, fromDecision: false }))
    else if (n.kind === 'decision') n.branches.forEach((b, k) => walk(b.child, n.id, { label: b.label, chosen: solved.chosen[n.id] === k, fromDecision: true }))
  }
  walk(root, null)
  return out
}

function Outline({ node, solved, fmt, edge }: { node: TreeNode; solved: ReturnType<typeof solveTree>; fmt: (v: number) => string; edge?: Flat['edge'] }): ReactNode {
  const head = edge ? `${edge.label}${edge.p !== undefined ? ` (p = ${fmtTrim(edge.p, 3)})` : ''}${edge.fromDecision ? (edge.chosen ? ' — chosen' : ' — rejected') : ''}: ` : ''
  if (node.kind === 'leaf') {
    return (
      <li className="min-w-0 [overflow-wrap:anywhere]">
        {head}
        <strong>{fmt(node.value)}</strong>
        {node.note ? ` (${node.note})` : ''}
      </li>
    )
  }
  return (
    <li className="min-w-0 [overflow-wrap:anywhere]">
      {head}
      {node.kind === 'decision' ? 'Decision' : 'Chance'} {node.id}, value <strong>{fmt(solved.value[node.id])}</strong>
      <ul className="mt-1 space-y-1 border-l border-line-strong pl-3">
        {node.branches.map((b, k) => (
          <Outline
            key={b.label + k}
            node={b.child}
            solved={solved}
            fmt={fmt}
            edge={node.kind === 'chance' ? { label: b.label, p: (b as { p: number }).p, fromDecision: false } : { label: b.label, chosen: solved.chosen[node.id] === k, fromDecision: true }}
          />
        ))}
      </ul>
    </li>
  )
}

const HALO = { paintOrder: 'stroke', stroke: 'var(--color-paper)', strokeWidth: 4, strokeLinejoin: 'round' } as const

export function DecisionTree({
  root,
  label,
  minWidth = 640,
  rowHeight = 44,
  leafLabelWidth = 70,
  fmt = (v: number) => fmtTrim(v, 4),
  nodeNames = true,
}: {
  root: TreeNode
  label: string
  minWidth?: number
  rowHeight?: number
  /** px reserved at the right for leaf labels */
  leafLabelWidth?: number
  fmt?: (v: number) => string
  /** draw the node letter inside decision and chance nodes */
  nodeNames?: boolean
}): ReactNode {
  const [ref, cw] = useContainerWidth(minWidth)
  const solved = useMemo(() => solveTree(root), [root])
  const flat = useMemo(() => flatten(root, solved), [root, solved])
  const { depth, row, maxDepth, leaves } = useMemo(() => layoutTree(flat.map((f) => ({ id: f.id, parent: f.parent }))), [flat])
  const width = Math.max(cw, minWidth)
  const padL = 30
  const padT = 50
  const innerW = width - padL - leafLabelWidth
  const height = padT + Math.max(0, leaves - 1) * rowHeight + 28
  const X = (id: string) => padL + (depth[id] / Math.max(1, maxDepth)) * innerW
  const Y = (id: string) => padT + row[id] * rowHeight
  const byId = Object.fromEntries(flat.map((f) => [f.id, f]))
  const onPath = new Set<string>() // nodes reached through chosen branches only
  const mark = (id: string, ok: boolean) => {
    const f = byId[id]
    const here = ok && (f.edge === undefined || !f.edge.fromDecision || f.edge.chosen === true)
    if (here) onPath.add(id)
    flat.filter((c) => c.parent === id).forEach((c) => mark(c.id, here))
  }
  mark(root.id, true)
  const edges = flat.filter((f) => f.parent !== null)
  if (cw < minWidth) {
    return (
      <div ref={ref} className="lib-viz w-full min-w-0 text-sm" role="group" aria-label={`${label} (shown as an outline because the figure is narrow)`}>
        <ul className="space-y-1">
          <Outline node={root} solved={solved} fmt={fmt} />
        </ul>
      </div>
    )
  }
  return (
    <div ref={ref} className="lib-viz w-full min-w-0 overflow-x-auto" tabIndex={0} role="group" aria-label={`${label} (scrolls sideways when the figure is narrow)`}>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label} className="block max-w-none select-none">
        {/* rejected and chance branches first, optimal branches on top */}
        {[...edges.filter((e) => !(e.edge?.fromDecision && e.edge.chosen)), ...edges.filter((e) => e.edge?.fromDecision && e.edge.chosen)].map((e) => {
          const p = e.parent as string
          const x1 = X(p)
          const y1 = Y(p)
          const x2 = X(e.id)
          const y2 = Y(e.id)
          const ed = e.edge as NonNullable<Flat['edge']>
          const rejected = ed.fromDecision && !ed.chosen
          const stroke = ed.fromDecision ? (ed.chosen ? 'var(--lib-c1)' : 'var(--color-ink-muted)') : 'var(--lib-c2)'
          const mx = x1 + (x2 - x1) * 0.5
          const my = y1 + (y2 - y1) * 0.5
          const ang = Math.atan2(y2 - y1, x2 - x1)
          const nx = -Math.sin(ang)
          const ny = Math.cos(ang)
          // double bar across a rejected branch, near the child end
          const bx = x1 + (x2 - x1) * 0.82
          const by = y1 + (y2 - y1) * 0.82
          return (
            <g key={e.id}>
              <line x1={x1} y1={y1} x2={x2} y2={y2} style={{ stroke, opacity: rejected ? 0.7 : 1 }} strokeWidth={ed.fromDecision ? (ed.chosen ? 4 : 1.25) : 2} strokeLinecap="round" />
              {rejected
                ? [-3, 3].map((o) => (
                    <line key={o} x1={bx + Math.cos(ang) * o + nx * 7} y1={by + Math.sin(ang) * o + ny * 7} x2={bx + Math.cos(ang) * o - nx * 7} y2={by + Math.sin(ang) * o - ny * 7} style={{ stroke: 'var(--color-ink-muted)' }} strokeWidth={1.5} />
                  ))
                : null}
              <text x={mx} y={my - 7} textAnchor="middle" fontSize={11.5} fontWeight={500} style={{ fill: ed.fromDecision ? (ed.chosen ? 'var(--lib-c1)' : 'var(--color-ink-muted)') : 'var(--lib-c2)' }} {...HALO}>
                {ed.label}
              </text>
              {ed.p !== undefined ? (
                <text x={mx} y={my + 8} textAnchor="middle" fontSize={11.5} fontWeight={600} style={{ fill: 'var(--lib-c2)' }} {...HALO}>
                  {`p = ${fmtTrim(ed.p, 3)}`}
                </text>
              ) : null}
            </g>
          )
        })}
        {flat.map((f) => {
          const x = X(f.id)
          const y = Y(f.id)
          const n = f.node
          const v = solved.value[f.id]
          const optimal = onPath.has(f.id)
          if (n.kind === 'leaf') {
            return (
              <g key={f.id}>
                <rect x={x - 4.5} y={y - 4.5} width={9} height={9} style={{ fill: optimal ? 'var(--lib-c1)' : 'var(--color-ink-muted)' }} />
                <text x={x + 10} y={y + 4.5} fontSize={13} fontWeight={600} className="fill-ink" {...HALO}>
                  {fmt(n.value)}
                </text>
                {n.note ? (
                  <text x={x + 10} y={y + 19} fontSize={11.5} className="fill-ink-muted" {...HALO}>
                    {n.note}
                  </text>
                ) : null}
              </g>
            )
          }
          const txt = fmt(v)
          const bw = Math.max(34, txt.length * 7.5 + 12)
          return (
            <g key={f.id}>
              {n.kind === 'decision' ? (
                <rect x={x - 12} y={y - 12} width={24} height={24} style={{ fill: 'var(--color-paper)', stroke: 'var(--color-ink)' }} strokeWidth={1.75} />
              ) : (
                <circle cx={x} cy={y} r={12.5} style={{ fill: 'var(--color-paper)', stroke: 'var(--color-ink)' }} strokeWidth={1.75} />
              )}
              {nodeNames ? (
                <text x={x} y={y + 4.5} textAnchor="middle" fontSize={13} fontWeight={600} className="fill-ink">
                  {f.id.length === 1 ? f.id : ''}
                </text>
              ) : null}
              <rect x={x - bw / 2} y={y - 36} width={bw} height={19} rx={3} style={{ fill: 'var(--color-paper)', stroke: optimal ? 'var(--lib-c1)' : 'var(--color-line-strong)' }} strokeWidth={optimal ? 2 : 1.25} />
              <text x={x} y={y - 22} textAnchor="middle" fontSize={12.5} fontWeight={700} className="fill-ink">
                {txt}
              </text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}
