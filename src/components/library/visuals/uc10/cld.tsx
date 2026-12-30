import type { ReactNode } from 'react'
import { DArrow, DBox, DText, DiagramFrame, Sign, Valve, roleColour, type Pnt, type Role } from './diagram'
import { linkGeom, nodeSize, type GLink, type GNode } from './cld-geom'
import type { Layout } from './cld-data'

/** Cloud outline (source or sink) centred on (x, y), about 52 × 34 px at scale 1. */
export function Cloud({ x, y, scale = 1, role = 'muted' }: { x: number; y: number; scale?: number; role?: Role }) {
  const c = roleColour(role)
  const d = 'M-14,12 C-26,12 -28,-4 -16,-5 C-16,-17 2,-20 8,-10 C16,-17 28,-8 22,2 C30,6 26,14 16,12 Z'
  return <path d={d} transform={`translate(${x} ${y}) scale(${scale * 1.05})`} style={{ fill: 'var(--color-paper)', stroke: c }} strokeWidth={2 / scale} strokeLinejoin="round" />
}

/** Two short parallel lines across a curve (a delay mark). */
export function DelayMark({ at, tangent, role = 'ink' }: { at: Pnt; tangent: Pnt; role?: Role }) {
  const [tx, ty] = tangent
  const nx = -ty
  const ny = tx
  const c = roleColour(role)
  const line = (o: number) => <line x1={at[0] + tx * o + nx * 7} y1={at[1] + ty * o + ny * 7} x2={at[0] + tx * o - nx * 7} y2={at[1] + ty * o - ny * 7} style={{ stroke: c }} strokeWidth={2} strokeLinecap="round" />
  return (
    <g>
      {line(-2.5)}
      {line(2.5)}
    </g>
  )
}

/** Plain-text node (or a box when `box`), text at the node size. */
export function NodeView({ n }: { n: GNode }) {
  const size = n.size ?? 13
  if (n.box) {
    const { w, h } = nodeSize(n)
    return <DBox x={n.x - w / 2} y={n.y - h / 2} w={w} h={h} lines={n.lines} role={n.role ?? 'c1'} size={size} bold={n.bold} titleLines={n.bold ? 1 : 0} />
  }
  return <DText x={n.x} y={n.y} lines={n.lines} size={size} lh={size + 2.5} role={n.role ?? 'ink'} bold={n.bold} />
}

/** One causal link: curved arrow, optional sign circle, delay mark and loop tag. */
export function LinkView({ nodes, l }: { nodes: Record<string, GNode>; l: GLink }) {
  const g = linkGeom(nodes, l)
  const role = l.role ?? 'c2'
  const s = g.at(l.signAt ?? 0.5)
  const d = g.at(0.3)
  const tagAt = l.tagAt ?? 0.2
  const side = l.tagSide ?? 1
  const tag = g.at(tagAt)
  const nrm = g.normal(tagAt)
  return (
    <g>
      <DArrow pts={g.pts} role={role} width={l.width ?? 1.8} dashed={l.dashed} />
      {l.delay ? <DelayMark at={d} tangent={g.tangent(0.3)} role="ink" /> : null}
      {l.sign ? <Sign x={s[0]} y={s[1]} s={l.sign} role={role} /> : null}
      {l.tag ? (
        <text x={tag[0] - nrm[0] * 14 * side} y={tag[1] - nrm[1] * 14 * side + 4.5} textAnchor="middle" fontSize={13.5} fontWeight={700} style={{ fill: roleColour(l.tag.role) }} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={3}>
          {l.tag.text}
        </text>
      ) : null}
    </g>
  )
}

/** Narrow-container drawing of a CldDiagram: its own layout (and extra marks), used below `minWidth`. */
export interface CldNarrow {
  layout: Layout
  over?: ReactNode
  under?: ReactNode
  hideNodes?: string[]
  maxWidth?: number
  /** HTML under the narrow drawing, typically a <SymbolKey> for short symbols drawn in the diagram. */
  after?: ReactNode
}

/** Always-visible key for short symbols or codes drawn inside a narrow diagram: the full names and equations. */
export function SymbolKey({ items, title }: { items: { sym: string; text: string }[]; title?: string }) {
  return (
    <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm text-ink" aria-label={title ?? 'Key to the symbols in the diagram'}>
      {items.map((it) => (
        <div key={it.sym} className="contents">
          <dt className="font-mono font-semibold">{it.sym}</dt>
          <dd>{it.text}</dd>
        </div>
      ))}
    </dl>
  )
}

export function CldBody({ layout, under, over, hideNodes }: { layout: Layout; under?: ReactNode; over?: ReactNode; hideNodes?: string[] }) {
  const map = Object.fromEntries(layout.nodes.map((n) => [n.id, n]))
  return (
    <>
      {under}
      {layout.links.map((l, i) => (
        <LinkView key={i} nodes={map} l={l} />
      ))}
      {layout.nodes.filter((n) => !hideNodes?.includes(n.id)).map((n) => (
        <NodeView key={n.id} n={n} />
      ))}
      {over}
    </>
  )
}

/**
 * A whole node-and-link layout inside a DiagramFrame; `under` is drawn beneath, `over` above the layout. `narrow` is
 * a separate layout that replaces it when the container is narrower than `minWidth`.
 */
export function CldDiagram({ layout, label, under, over, hideNodes, narrow, minWidth = 560, maxWidth = 680 }: { layout: Layout; label: string; under?: ReactNode; over?: ReactNode; hideNodes?: string[]; narrow?: CldNarrow; minWidth?: number; maxWidth?: number }) {
  return (
    <DiagramFrame
      w={layout.w}
      h={layout.h}
      label={label}
      minWidth={minWidth}
      maxWidth={maxWidth}
      narrow={narrow ? { w: narrow.layout.w, h: narrow.layout.h, maxWidth: narrow.maxWidth ?? 420, children: <CldBody layout={narrow.layout} under={narrow.under} over={narrow.over} hideNodes={narrow.hideNodes} />, after: narrow.after } : undefined}
    >
      <CldBody layout={layout} under={under} over={over} hideNodes={hideNodes} />
    </DiagramFrame>
  )
}

/** Pipe network drawing: thick curved pipes with a valve at the middle and a label. `narrow` swaps in a ring layout with numbered pipes and a key. */
export function PipeNet({ layout, label, values, nets, minWidth = 560, maxWidth = 700, over, narrow }: { layout: Layout; label: string; values: (string | number)[]; nets: { text: string; role: Role }[]; minWidth?: number; maxWidth?: number; over?: ReactNode; narrow?: { layout: Layout; over?: ReactNode; maxWidth?: number } }) {
  return (
    <DiagramFrame
      w={layout.w}
      h={layout.h}
      label={label}
      minWidth={minWidth}
      maxWidth={maxWidth}
      narrow={
        narrow
          ? {
              w: narrow.layout.w,
              h: narrow.layout.h,
              maxWidth: narrow.maxWidth ?? 400,
              children: <PipeNetBody layout={narrow.layout} values={values} nets={nets} numbered size={12} over={narrow.over} />,
              after: (
                <ol className="mt-2 grid gap-1 text-sm text-ink" aria-label="Key to the numbered pipes">
                  {layout.links.map((l, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-line-strong font-mono text-xs">{i + 1}</span>
                      <span>
                        {l.label?.lines.join(' ')}: <span className="font-mono">{values[i]}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              ),
            }
          : undefined
      }
    >
      <PipeNetBody layout={layout} values={values} nets={nets} size={13} over={over} />
    </DiagramFrame>
  )
}

function PipeNetBody({ layout, values, nets, numbered, size, over }: { layout: Layout; values: (string | number)[]; nets: { text: string; role: Role }[]; numbered?: boolean; size: number; over?: ReactNode }) {
  const map = Object.fromEntries(layout.nodes.map((n) => [n.id, n]))
  return (
    <>
      {layout.links.map((l, i) => {
        const g = linkGeom(map, l)
        const m = g.at(0.5)
        const lab = l.label
        const nrm = g.normal(0.5)
        const side = (l.bend ?? 0) > 0 ? 1 : -1
        return (
          <g key={i}>
            <DArrow pts={g.pts} role="c2" width={5} />
            <Valve x={m[0]} y={m[1]} role="c2" size={9} />
            {numbered ? (
              <g>
                <circle cx={m[0] + nrm[0] * 19 * side} cy={m[1] + nrm[1] * 19 * side} r={9} style={{ fill: 'var(--color-paper)', stroke: 'var(--color-ink)' }} strokeWidth={1.2} />
                <text x={m[0] + nrm[0] * 19 * side} y={m[1] + nrm[1] * 19 * side + 4.2} textAnchor="middle" fontSize={12} fontWeight={700} style={{ fill: 'var(--color-ink)' }}>
                  {i + 1}
                </text>
              </g>
            ) : lab ? (
              <DText x={m[0] + lab.dx} y={m[1] + lab.dy} lines={[...lab.lines, String(values[i])]} anchor={lab.anchor ?? 'middle'} size={12.5} lh={15} />
            ) : null}
          </g>
        )
      })}
      {layout.nodes.map((n, i) => {
        const { w, h } = nodeSize(n)
        const lh = size + 4.5
        return (
          <g key={n.id}>
            <rect x={n.x - w / 2} y={n.y - h / 2} width={w} height={h} rx={6} style={{ fill: 'var(--lib-c1)', fillOpacity: 0.14, stroke: 'var(--lib-c1)' }} strokeWidth={2} />
            <text x={n.x} y={n.y - lh + size * 0.35} textAnchor="middle" fontSize={size} fontWeight={700} style={{ fill: 'var(--color-ink)' }}>
              {n.lines[0]}
            </text>
            <text x={n.x} y={n.y + size * 0.35} textAnchor="middle" fontSize={size} style={{ fill: 'var(--color-ink)' }}>
              {nets[i].text.split('|')[0]}
            </text>
            <text x={n.x} y={n.y + lh + size * 0.35} textAnchor="middle" fontSize={size} fontWeight={700} style={{ fill: roleColour(nets[i].role) }}>
              {nets[i].text.split('|')[1]}
            </text>
          </g>
        )
      })}
      {over}
    </>
  )
}
