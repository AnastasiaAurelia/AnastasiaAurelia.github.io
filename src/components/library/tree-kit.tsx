import { type ReactNode } from 'react'
import { useContainerWidth } from '@/components/long-form/chart-kit'
import { useDeclutter } from './declutter'
import type { Series } from './viz-kit'

/**
 * Horizontal tree diagram (root at the left, leaves at the right): sample-space trees, probability trees,
 * counting trees. `layoutTree` is the pure part (depth and vertical row of every node); `TreeDiagram` draws it
 * with a measured width (columns spread over the width, leaf rows a fixed pixel height) so it is container-aware.
 *
 * Colours are design tokens / series variables only. Labelled internal nodes are drawn as small pills,
 * leaf labels are placed to the right of the leaf (reserve their width with `leafLabelWidth`).
 */

export type TreeColour = Series | 'lib-ink' | 'muted'
const colourOf = (c: TreeColour | undefined): string => (c === undefined || c === 'muted' ? 'var(--color-ink-muted)' : `var(--${c})`)

export interface TreeNodeSpec {
  id: string
  /** null for the single root. Children are drawn in the order they appear in `nodes`. */
  parent: string | null
  /** Text of the node: a pill for internal nodes, a label to the right for leaves. May contain <tspan>s. */
  label?: ReactNode
  /** Text on the branch leading into this node (e.g. a probability). */
  edge?: ReactNode
  /** Colour of the branch into this node and of the node; neutral grey (c4) when omitted. */
  colour?: TreeColour
  /** Branch stroke width in px (default 1.5, 2.25 when coloured). */
  width?: number
  dashed?: boolean
  /** Colour of the leaf label text only (defaults to ink). */
  labelColour?: TreeColour
  /** Second, smaller line under a leaf label (use with a taller `rowHeight`). */
  note?: ReactNode
}

export interface TreeLayout {
  depth: Record<string, number>
  /** Vertical position in units of rows: leaves 0, 1, 2 …; an internal node sits at the mean of its children. */
  row: Record<string, number>
  maxDepth: number
  leaves: number
}

export function layoutTree(nodes: { id: string; parent: string | null }[]): TreeLayout {
  const kids: Record<string, string[]> = {}
  let root: string | null = null
  for (const n of nodes) {
    if (n.parent === null) root = n.id
    else (kids[n.parent] ??= []).push(n.id)
  }
  if (root === null) throw new Error('layoutTree: no root')
  const depth: Record<string, number> = {}
  const row: Record<string, number> = {}
  let next = 0
  let maxDepth = 0
  const walk = (id: string, d: number): number => {
    depth[id] = d
    maxDepth = Math.max(maxDepth, d)
    const ch = kids[id] ?? []
    if (ch.length === 0) return (row[id] = next++)
    const ys = ch.map((c) => walk(c, d + 1))
    return (row[id] = ys.reduce((a, b) => a + b, 0) / ys.length)
  }
  walk(root, 0)
  return { depth, row, maxDepth, leaves: next }
}

export function TreeDiagram({
  nodes,
  label,
  rowHeight = 22,
  leafLabelWidth = 56,
  columns,
  edgeLabelAt = 0.58,
}: {
  nodes: TreeNodeSpec[]
  /** aria-label of the whole drawing. */
  label: string
  rowHeight?: number
  /** Pixels reserved at the right for leaf labels. */
  leafLabelWidth?: number
  /** Optional column captions under depth 1, 2, … (each entry is one or two short lines). */
  columns?: string[][]
  /** Where along a branch (0 = parent, 1 = child) its label sits. */
  edgeLabelAt?: number
}) {
  const [ref, width] = useContainerWidth(480)
  useDeclutter(ref)
  const { depth, row, maxDepth, leaves } = layoutTree(nodes)
  const padL = 16
  const padT = 14
  const captionH = columns ? 14 + 15 * Math.max(...columns.map((c) => c.length)) : 8
  const innerW = Math.max(120, width - padL - leafLabelWidth)
  const height = padT + Math.max(0, leaves - 1) * rowHeight + 14 + captionH
  const X = (id: string) => padL + (depth[id] / Math.max(1, maxDepth)) * innerW
  const Y = (id: string) => padT + row[id] * rowHeight
  const colX = (d: number) => padL + (d / Math.max(1, maxDepth)) * innerW
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]))
  const kidCount: Record<string, number> = {}
  for (const n of nodes) if (n.parent !== null) kidCount[n.parent] = (kidCount[n.parent] ?? 0) + 1
  // neutral branches first, coloured branches on top
  const edges = nodes.filter((n) => n.parent !== null)
  const ordered = [...edges.filter((n) => !n.colour), ...edges.filter((n) => n.colour)]
  return (
    <div ref={ref} className="lib-viz w-full min-w-0">
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label} className="block max-w-full select-none">
        {ordered.map((n) => {
          const p = byId[n.parent as string]
          const c = n.colour ? colourOf(n.colour) : 'var(--lib-c4)'
          return <line key={`e-${n.id}`} x1={X(p.id)} y1={Y(p.id)} x2={X(n.id)} y2={Y(n.id)} style={{ stroke: c }} strokeWidth={n.width ?? (n.colour ? 2.25 : 1.5)} strokeDasharray={n.dashed ? '5 4' : undefined} strokeLinecap="round" />
        })}
        {ordered.map((n) => {
          if (n.edge === undefined) return null
          const p = byId[n.parent as string]
          const x = X(p.id) + (X(n.id) - X(p.id)) * edgeLabelAt
          const y = Y(p.id) + (Y(n.id) - Y(p.id)) * edgeLabelAt
          return (
            <text key={`l-${n.id}`} x={x} y={y - 4} textAnchor="middle" className="text-[11px] font-medium" style={{ fill: n.colour ? colourOf(n.colour) : 'var(--color-ink-muted)' }} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={4}>
              {n.edge}
            </text>
          )
        })}
        {nodes.map((n) => {
          const leaf = !kidCount[n.id]
          const c = n.colour ? colourOf(n.colour) : 'var(--lib-c4)'
          if (!leaf && n.label !== undefined) {
            return (
              <g key={`n-${n.id}`}>
                <circle cx={X(n.id)} cy={Y(n.id)} r={11} style={{ fill: 'var(--color-paper)', stroke: c }} strokeWidth={1.75} />
                <text x={X(n.id)} y={Y(n.id) + 4} textAnchor="middle" className="fill-ink text-[11px] font-semibold">
                  {n.label}
                </text>
              </g>
            )
          }
          return (
            <g key={`n-${n.id}`}>
              <circle cx={X(n.id)} cy={Y(n.id)} r={leaf ? 3.5 : 4} style={{ fill: c }} />
              {leaf && n.label !== undefined ? (
                <text x={X(n.id) + 8} y={Y(n.id) + 4} className="text-[12px]" style={{ fill: n.labelColour ? colourOf(n.labelColour) : 'var(--color-ink)' }}>
                  {n.label}
                </text>
              ) : null}
              {leaf && n.note !== undefined ? (
                <text x={X(n.id) + 8} y={Y(n.id) + 18} className="fill-ink-muted text-[11px]">
                  {n.note}
                </text>
              ) : null}
            </g>
          )
        })}
        {columns?.map((lines, i) => (
          <text key={`c-${i}`} x={colX(i + 1)} y={height - captionH + 14} textAnchor="middle" className="fill-ink-muted text-[11px]">
            {lines.map((t, j) => (
              <tspan key={j} x={colX(i + 1)} dy={j === 0 ? 0 : 14}>
                {t}
              </tspan>
            ))}
          </text>
        ))}
      </svg>
    </div>
  )
}
