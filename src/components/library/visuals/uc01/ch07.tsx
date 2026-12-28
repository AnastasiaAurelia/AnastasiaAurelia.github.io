import { useMemo, useState, type KeyboardEvent, type ReactNode } from 'react'
import { ControlGrid, ResetButton } from '@/components/long-form/chart-kit'
import {
  ActionButton,
  ButtonRow,
  Dot,
  LegendItem,
  Plane,
  PlaneText,
  Poly,
  Segment,
  StrictSliderField,
  fmt,
  usePlane,
  WidthBox,
  type Series,
  type Vec2,
} from '@/components/library/viz-kit'
import { BoxLabel, CircArrow, GroundSymbol, NodeCircle, StraightArrow } from './graph-parts'
import { Fig, LegendList, Lines, Panel, PanelGrid } from './shared'
import {
  A_RUN,
  distanceStats,
  EDGES,
  eulerCounts,
  eulerMessage,
  F74_C,
  F74_X,
  GRID_BLOCKS,
  GRID_NON_TREE,
  GRID_POS,
  GRID_TREE,
  L1,
  L2,
  loopCurrents,
  LOOP_DEFAULT,
  nodeBalance,
  NODE_POS,
  NODE_R,
  pathEdges,
  PATH_RING,
  PATH_SHORT,
  physicalFlows,
  potentials,
  POT_DEFAULT,
  POT_PRESET_76,
  RING_EDGES,
  ringPos,
  SHORTCUTS,
  dot,
} from './math-ch07'

const SERIES4: Series[] = ['lib-c1', 'lib-c2', 'lib-c3', 'lib-c4']
const tuple = (v: number[], d = 2): string => `(${v.map((x) => fmt(x, d)).join(', ')})`
const num = (v: number): string => fmt(v, 0)

/** True when the plane is narrow enough that labels must be shortened (measured, container-aware). */
function useCompact(): boolean {
  return usePlane().width < 460
}

/** Unit normal of running-example edge k (0-based), pointing away from the rectangle; the diagonal uses (0.6, 0.8). */
function edgeNormal(k: number): Vec2 {
  return [[0, -1], [1, 0], [0, 1], [-1, 0], [0.6, 0.8]][k] as Vec2
}
const edgeMid = (k: number): Vec2 => {
  const [s, t] = EDGES[k]
  return [(NODE_POS[s - 1][0] + NODE_POS[t - 1][0]) / 2, (NODE_POS[s - 1][1] + NODE_POS[t - 1][1]) / 2]
}

/** Label beside edge k on the outer (+1) or inner (−1) side. */
function SideLabel({ k, side, children, series, dist = 0.3 }: { k: number; side: 1 | -1; children: ReactNode; series?: Series; dist?: number }) {
  const n = edgeNormal(k)
  const m = edgeMid(k)
  const at: Vec2 = [m[0] + side * n[0] * dist, m[1] + side * n[1] * dist]
  const nx = side * n[0]
  const ny = side * n[1]
  return (
    <PlaneText at={at} series={series} className="fill-ink-muted text-[11px]" anchor={nx > 0.3 ? 'start' : nx < -0.3 ? 'end' : 'middle'} offset={[0, ny > 0.5 ? -3 : ny < -0.5 ? 11 : 4]}>
      {children}
    </PlaneText>
  )
}

/** Rounded badge with text at a pixel offset from a plane point. */
function Badge({ at, offset, text, series, anchor = 'middle' }: { at: Vec2; offset: Vec2; text: string; series: Series; anchor?: 'start' | 'middle' | 'end' }) {
  const { sx, sy } = usePlane()
  const w = text.length * 6.6 + 10
  const cx = sx(at[0]) + offset[0]
  const x = anchor === 'middle' ? cx - w / 2 : anchor === 'start' ? cx : cx - w
  const y = sy(at[1]) + offset[1]
  return (
    <g>
      <rect x={x} y={y - 10} width={w} height={19} rx={5} style={{ fill: `var(--${series})`, fillOpacity: 0.22, stroke: `var(--${series})` }} strokeWidth={1.25} />
      <text x={x + w / 2} y={y + 4} textAnchor="middle" className="fill-ink text-[11px] font-semibold">
        {text}
      </text>
    </g>
  )
}

/** Outward pixel offsets for node labels and badges (node 1 bottom-left, 2 bottom-right, 3 top-right, 4 top-left). */
const NODE_LABEL: { off: Vec2; anchor: 'start' | 'end'; badge: Vec2 }[] = [
  { off: [-16, 4], anchor: 'end', badge: [-6, 32] },
  { off: [16, 4], anchor: 'start', badge: [6, 32] },
  { off: [16, 4], anchor: 'start', badge: [6, -26] },
  { off: [-16, 4], anchor: 'end', badge: [-6, -26] },
]

/* ───────────────────────── f7-1 ───────────────────────── */

const EDGE_LABEL_POS: Vec2[] = [[2, -0.35], [4.35, 1.5], [2, 3.35], [-0.35, 1.5], [2.18, 1.74]]

function DirectedGraph({ edgeLabels = true, label }: { edgeLabels?: boolean; label: string }) {
  return (
    <Plane x={[-1, 5]} y={[-0.8, 3.8]} bare maxHeight={380} label={label}>
      {EDGES.map(([s, t], k) => (
        <StraightArrow key={k} from={NODE_POS[s - 1]} to={NODE_POS[t - 1]} r0={NODE_R} r1={NODE_R} width={2} />
      ))}
      {edgeLabels ? EDGE_LABEL_POS.map((p, k) => <BoxLabel key={k} at={p}>{String(k + 1)}</BoxLabel>) : null}
      {NODE_POS.map((p, j) => (
        <NodeCircle key={j} at={p} label={String(j + 1)} />
      ))}
    </Plane>
  )
}

function F71() {
  const tint = (v: number) => (v === 0 ? undefined : { background: `color-mix(in srgb, var(--${v < 0 ? 'lib-c2' : 'lib-c1'}) 22%, transparent)`, color: `var(--${v < 0 ? 'lib-c2' : 'lib-c1'})` })
  return (
    <Fig
      id="f7-1"
      number="7.1"
      title="The running example: a directed graph with four nodes and five edges, and its 5 by 4 incidence matrix."
      note="Row k of A describes edge k: −1 (c2) under its start node, +1 (c1) under its end node, so every row adds to zero. Column j lists the edges at node j; the number of nonzeros in a column is the degree of the node (2, 3, 2, 3 here)."
    >
      <PanelGrid>
        <Panel title="The graph">
          <DirectedGraph label="Directed graph with nodes 1 at (0, 0), 2 at (4, 0), 3 at (4, 3), 4 at (0, 3) and edges 1: 1 to 2, 2: 2 to 3, 3: 3 to 4, 4: 4 to 1, 5: 2 to 4 (the diagonal)" />
        </Panel>
        <Panel
          title="The incidence matrix A"
          footer={
            <>
              <p className="font-mono">row sums: 0, 0, 0, 0, 0</p>
              <p className="font-mono">column counts (degrees): 2, 3, 2, 3</p>
              <LegendList>
                <LegendItem series="lib-c2">−1: edge leaves the node</LegendItem>
                <LegendItem series="lib-c1">+1: edge enters the node</LegendItem>
              </LegendList>
            </>
          }
        >
          <table className="w-full border-collapse font-mono text-xs tabular-nums" aria-label="Incidence matrix of the running example, one row per edge and one column per node">
            <thead>
              <tr className="text-ink-muted">
                <th scope="col" className="p-1" />
                {[1, 2, 3, 4].map((j) => (
                  <th key={j} scope="col" className="p-1 text-center font-normal">
                    node {j}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {A_RUN.map((row, k) => (
                <tr key={k}>
                  <th scope="row" className="whitespace-nowrap p-1 text-left font-normal text-ink-muted">
                    edge {k + 1}: {EDGES[k][0]} → {EDGES[k][1]}
                  </th>
                  {row.map((v, j) => (
                    <td key={j} className="border border-line p-1 text-center" style={tint(v)}>
                      {v === 0 ? <span className="text-ink-muted">0</span> : v > 0 ? `+${v}` : '−1'}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>
      </PanelGrid>
    </Fig>
  )
}

/* ───────────────────────── i7-1 ───────────────────────── */

type Tab = 'pot' | 'loop' | 'tree'
const ALL_ON = [true, true, true, true, true]

/** Edge drawn with the physical direction of current y (arrow along the edge when y > 0, against it when y < 0). */
function CurrentEdge({ k, y, dead, labelE, labelY }: { k: number; y: number; dead: boolean; labelE?: string; labelY?: string }) {
  const [s, t] = EDGES[k]
  const zero = dead || Math.abs(y) < 1e-9
  const from = y >= 0 ? NODE_POS[s - 1] : NODE_POS[t - 1]
  const to = y >= 0 ? NODE_POS[t - 1] : NODE_POS[s - 1]
  return (
    <g>
      {zero ? (
        <StraightArrow from={NODE_POS[s - 1]} to={NODE_POS[t - 1]} r0={NODE_R} r1={NODE_R} colour="ink-muted" width={1} head="none" />
      ) : (
        <StraightArrow from={from} to={to} r0={NODE_R} r1={NODE_R} colour="lib-c3" width={Math.min(6, 1 + 0.8 * Math.abs(y))} head="mid" />
      )}
      {labelE ? <SideLabel k={k} side={-1}>{labelE}</SideLabel> : null}
      {labelY ? <SideLabel k={k} side={1} series={zero ? undefined : 'lib-c3'}>{zero ? '0' : labelY}</SideLabel> : null}
    </g>
  )
}

function PotentialsDrawing({ x, grounded, pot }: { x: number[]; grounded: boolean; pot: ReturnType<typeof potentials> }) {
  const compact = useCompact()
  return (
    <>
      {EDGES.map((_, k) => (
        <CurrentEdge
          key={k}
          k={k}
          y={pot.y[k]}
          dead={pot.allEqual}
          labelE={compact ? fmt(pot.e[k], 1) : `e = ${fmt(pot.e[k])}`}
          labelY={compact ? fmt(Math.abs(pot.y[k]), 1) : `|y| = ${fmt(Math.abs(pot.y[k]))}`}
        />
      ))}
      {NODE_POS.map((p, j) => (
        <g key={j}>
          <NodeCircle at={p} label={String(j + 1)} />
          <PlaneText at={p} anchor={NODE_LABEL[j].anchor} offset={NODE_LABEL[j].off}>
            {compact ? fmt(x[j], 1) : `x = ${fmt(x[j])}`}
          </PlaneText>
          {Math.abs(pot.f[j]) > 1e-9 ? <Badge at={p} offset={NODE_LABEL[j].badge} text={`f = ${fmt(pot.f[j], compact ? 1 : 2)}`} series={pot.f[j] > 0 ? 'lib-c1' : 'lib-c2'} /> : null}
        </g>
      ))}
      {grounded ? <GroundSymbol at={NODE_POS[3]} offset={[0, -48]} /> : null}
    </>
  )
}

function LoopDrawing({ y, w1, w2, bal }: { y: number[]; w1: number; w2: number; bal: number[] }) {
  const compact = useCompact()
  return (
    <>
      {EDGES.map((_, k) => (
        <CurrentEdge key={k} k={k} y={y[k]} dead={false} labelY={compact ? fmt(Math.abs(y[k]), 1) : `|y| = ${fmt(Math.abs(y[k]))}`} />
      ))}
      <CircArrow at={[4 / 3, 1]} radius={0.15 * Math.abs(w1)} ccw={w1 > 0} colour="lib-c4" opacity={0.5} label="w1" />
      <CircArrow at={[8 / 3, 2]} radius={0.15 * Math.abs(w2)} ccw={w2 > 0} colour="lib-c4" opacity={0.5} label="w2" />
      {NODE_POS.map((p, j) => (
        <g key={j}>
          <NodeCircle at={p} label={String(j + 1)} />
          <PlaneText at={p} anchor={NODE_LABEL[j].anchor} offset={NODE_LABEL[j].off} className="fill-ink-muted text-[11px]">
            {compact ? '✓' : `in − out = ${fmt(bal[j])} ✓`}
          </PlaneText>
        </g>
      ))}
    </>
  )
}

function TreeDrawing({ on, label, onToggle }: { on: boolean[]; label: number[]; onToggle: (k: number) => void }) {
  const key = (k: number) => (e: KeyboardEvent<SVGGElement>) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault()
      onToggle(k)
    }
  }
  const { sx, sy } = usePlane()
  return (
    <>
      {EDGES.map(([s, t], k) => {
        const a = NODE_POS[s - 1]
        const b = NODE_POS[t - 1]
        return (
          <g key={k} tabIndex={0} role="button" aria-pressed={on[k]} aria-label={`Edge ${k + 1}, from node ${s} to node ${t}: ${on[k] ? 'on' : 'off'}. Press Space to switch.`} onClick={() => onToggle(k)} onKeyDown={key(k)} className="cursor-pointer outline-none focus-visible:[&_.hit]:stroke-[var(--color-focus)]">
            <line className="hit" x1={sx(a[0])} y1={sy(a[1])} x2={sx(b[0])} y2={sy(b[1])} style={{ stroke: 'transparent' }} strokeWidth={18} strokeLinecap="round" />
            {on[k] ? <StraightArrow from={a} to={b} r0={NODE_R} r1={NODE_R} width={2} /> : <StraightArrow from={a} to={b} r0={NODE_R} r1={NODE_R} colour="ink-muted" width={1.5} dashed opacity={0.4} head="none" />}
            <BoxLabel at={EDGE_LABEL_POS[k]}>{String(k + 1)}</BoxLabel>
          </g>
        )
      })}
      {NODE_POS.map((p, j) => (
        <NodeCircle key={j} at={p} label={String(j + 1)} fill={SERIES4[label[j] % 4]} />
      ))}
    </>
  )
}

function I71() {
  const [tab, setTab] = useState<Tab>('pot')
  const [x, setX] = useState<number[]>(POT_DEFAULT.x)
  const [grounded, setGrounded] = useState(POT_DEFAULT.grounded)
  const [c, setC] = useState<number[]>(POT_DEFAULT.c)
  const [w, setW] = useState<[number, number]>([LOOP_DEFAULT.w1, LOOP_DEFAULT.w2])
  const [on, setOn] = useState<boolean[]>(ALL_ON)
  const [cOpen, setCOpen] = useState<boolean | null>(null)
  const xs = useMemo(() => [x[0], x[1], x[2], grounded ? 0 : x[3]], [x, grounded])
  const pot = useMemo(() => potentials(xs, c), [xs, c])
  const y = useMemo(() => loopCurrents(w[0], w[1]), [w])
  const bal = useMemo(() => nodeBalance(y), [y])
  const euler = useMemo(() => eulerCounts(EDGES, on, 4), [on])
  const setXi = (i: number, v: number) => setX((p) => p.map((q, j) => (j === i ? v : q)))
  const setCi = (i: number, v: number) => setC((p) => p.map((q, j) => (j === i ? v : q)))
  const toggleEdge = (k: number) => setOn((p) => p.map((q, j) => (j === k ? !q : q)))
  const reset = () => {
    setTab('pot')
    setX(POT_DEFAULT.x)
    setGrounded(POT_DEFAULT.grounded)
    setC(POT_DEFAULT.c)
    setW([LOOP_DEFAULT.w1, LOOP_DEFAULT.w2])
    setOn(ALL_ON)
  }
  const preset = () => {
    setX(POT_PRESET_76.x)
    setGrounded(POT_PRESET_76.grounded)
    setC(POT_PRESET_76.c)
  }
  const yDotE = dot(y, pot.e)
  const planeLabel =
    tab === 'pot'
      ? `Running example with potentials ${tuple(xs)}: currents flow from higher to lower potential`
      : tab === 'loop'
        ? `Running example with loop currents w1 = ${fmt(w[0])} and w2 = ${fmt(w[1])}; every node balances`
        : `Running example with ${euler.m} of 5 edges switched on, in ${euler.p} connected ${euler.p === 1 ? 'piece' : 'pieces'}`
  return (
    <Fig
      id="i7-1"
      number="7.2"
      kind="Interactive"
      title="Graph explorer: potentials and currents, loop currents, and the tree and Euler counts on the running example."
      note="Potentials tab: only differences of potential matter; the badges show which current sources would hold the chosen potentials, and they always add to zero. Loop currents tab: any mixture of the two triangle currents balances at every node and has zero dot product with the differences. Trees and Euler tab: nodes − edges + independent loops counts the connected pieces, so it equals 1 for every connected choice of edges."
    >
      <WidthBox>
        {(width) => (
          <>
            <ButtonRow label="Tab">
              <ActionButton pressed={tab === 'pot'} onClick={() => setTab('pot')}>Potentials</ActionButton>
              <ActionButton pressed={tab === 'loop'} onClick={() => setTab('loop')}>Loop currents</ActionButton>
              <ActionButton pressed={tab === 'tree'} onClick={() => setTab('tree')}>Trees and Euler</ActionButton>
            </ButtonRow>
            <div className="mt-4">
              <Plane x={[-1.2, 5.2]} y={[-1, 4]} bare maxHeight={460} label={planeLabel}>
                {tab === 'pot' ? <PotentialsDrawing x={xs} grounded={grounded} pot={pot} /> : null}
                {tab === 'loop' ? <LoopDrawing y={y} w1={w[0]} w2={w[1]} bal={bal} /> : null}
                {tab === 'tree' ? <TreeDrawing on={on} label={euler.label} onToggle={toggleEdge} /> : null}
              </Plane>
            </div>

            {tab === 'pot' ? (
              <>
                <div className="mt-5">
                  <ControlGrid max={2}>
                    {[0, 1, 2].map((i) => (
                      <StrictSliderField key={i} name="potentials" label={`x${i + 1}`} value={x[i]} min={-5} max={5} step={0.5} onChange={(v) => setXi(i, v)} format={(v) => fmt(v, 1)} />
                    ))}
                    {grounded ? null : <StrictSliderField name="potentials" label="x4" value={x[3]} min={-5} max={5} step={0.5} onChange={(v) => setXi(3, v)} format={(v) => fmt(v, 1)} />}
                  </ControlGrid>
                </div>
                <details
                  className="mt-4 rounded-sm border border-line p-3"
                  open={cOpen ?? width >= 560}
                  onToggle={(e) => setCOpen((e.currentTarget as HTMLDetailsElement).open)}
                >
                  <summary className="label-mono cursor-pointer text-ink-muted">Conductances</summary>
                  <div className="mt-3">
                    <ControlGrid max={3}>
                      {c.map((v, i) => (
                        <StrictSliderField key={i} name="conductances" label={`c${i + 1}`} value={v} min={0.5} max={4} step={0.5} onChange={(q) => setCi(i, q)} format={(q) => fmt(q, 1)} />
                      ))}
                    </ControlGrid>
                  </div>
                </details>
                <ButtonRow label="Potential options">
                  <ActionButton pressed={grounded} onClick={() => setGrounded((g) => !g)}>Ground node 4: {grounded ? 'on' : 'off'}</ActionButton>
                  <ActionButton onClick={preset}>Worked example 7.6</ActionButton>
                  <ResetButton onClick={reset} />
                </ButtonRow>
                <Lines mono>
                  {pot.allEqual ? (
                    <p className="font-sans font-semibold text-accent">All potentials are equal: x is in the nullspace N(A). Every difference and every current is zero, and no sources are needed.</p>
                  ) : null}
                  <p className="break-words">e = A x = {tuple(pot.e)}</p>
                  <p className="break-words">y = −C e = {tuple(pot.y)}</p>
                  <p className="break-words">sources f = Aᵀ C A x = {tuple(pot.f)}</p>
                  <p>f1 + f2 + f3 + f4 = {fmt(pot.fSum)}</p>
                  <p>power Σ c e² = fᵀ x = {fmt(pot.power)}</p>
                  <p className="font-sans text-xs text-ink-muted">Arrows show the physical current (from higher to lower potential); grey numbers are e, coloured numbers are |y|. Blue-toned badges feed current in, the others draw it out.</p>
                </Lines>
              </>
            ) : null}

            {tab === 'loop' ? (
              <>
                <div className="mt-5">
                  <ControlGrid max={2}>
                    <StrictSliderField name="loop currents" message="loop currents must be between −3 and 3" label="w1" value={w[0]} min={-3} max={3} step={0.5} onChange={(v) => setW(([, b]) => [v, b])} format={(v) => fmt(v, 1)} />
                    <StrictSliderField name="loop currents" message="loop currents must be between −3 and 3" label="w2" value={w[1]} min={-3} max={3} step={0.5} onChange={(v) => setW(([a]) => [a, v])} format={(v) => fmt(v, 1)} />
                  </ControlGrid>
                </div>
                <ButtonRow label="Loop options">
                  <ResetButton onClick={reset} />
                </ButtonRow>
                <Lines mono>
                  {w[0] === 0 && w[1] === 0 ? <p className="font-sans font-semibold">No current is flowing.</p> : null}
                  {w[0] === w[1] && w[0] !== 0 ? <p className="font-sans font-semibold">The diagonal carries w1 − w2 = 0: the current circles the outer rectangle.</p> : null}
                  <p className="break-words">y = w1 ℓ1 + w2 ℓ2 = {tuple(y)}</p>
                  <p className="font-sans text-xs text-ink-muted">ℓ1 = {tuple(L1, 0)} (triangle 1 → 2 → 4 → 1), ℓ2 = {tuple(L2, 0)} (triangle 2 → 3 → 4 → 2).</p>
                  <p className="break-words">Aᵀ y = {tuple(bal)}</p>
                  <p className="break-words">y · e = {fmt(yDotE)} <span className="font-sans text-ink-muted">(loop currents are orthogonal to every list of potential differences; e is taken from the Potentials tab)</span></p>
                </Lines>
              </>
            ) : null}

            {tab === 'tree' ? (
              <>
                <ButtonRow label="Edges on or off">
                  {on.map((v, k) => (
                    <ActionButton key={k} pressed={v} onClick={() => toggleEdge(k)}>
                      Edge {k + 1}: {v ? 'on' : 'off'}
                    </ActionButton>
                  ))}
                  <ResetButton onClick={reset} />
                </ButtonRow>
                <Lines>
                  <p className="font-semibold">{eulerMessage(euler)}</p>
                  <p>edges m = {euler.m}</p>
                  <p>rank r = 4 − pieces = {euler.r}</p>
                  <p>independent loops m − r = {euler.loops}</p>
                  <p>nodes − edges + loops = 4 − m + (m − r) = {euler.count}</p>
                  <p>connected pieces = {euler.p}</p>
                  <p className="text-xs text-ink-muted">Click an edge in the drawing (or focus it and press Space) to switch it. Nodes are coloured by connected piece.</p>
                </Lines>
              </>
            ) : null}
          </>
        )}
      </WidthBox>
    </Fig>
  )
}

/* ───────────────────────── f7-2 ───────────────────────── */

/** Panel for the four subspaces: the running example with its own overlays. */
function SubspacePanel({ title, kind, children, label, footer }: { title: string; kind: string; children: ReactNode; label: string; footer: ReactNode }) {
  return (
    <div className="min-w-0 @min-[40rem]:odd:border-r @min-[40rem]:odd:border-line @min-[40rem]:odd:pr-4">
      <p className="label-mono text-ink-muted">{kind}</p>
      <p className="mb-2 text-sm font-semibold text-ink">{title}</p>
      <Plane x={[-1, 5]} y={[-0.8, 3.8]} bare maxHeight={300} label={label}>
        {children}
      </Plane>
      <div className="mt-2 text-sm leading-relaxed text-ink-muted">{footer}</div>
    </div>
  )
}

/** Value labels beside the nodes (outward pixel offsets) in the four-subspace panels. */
function NodeValues({ values, series, muted }: { values: string[]; series?: Series; muted?: boolean }) {
  return (
    <>
      {NODE_POS.map((p, j) => (
        <PlaneText key={j} at={p} series={muted ? undefined : series} anchor={NODE_LABEL[j].anchor} offset={[NODE_LABEL[j].off[0], NODE_LABEL[j].off[1] + (j < 2 ? 12 : -10)]} className={muted ? 'fill-ink-muted text-[11px]' : 'fill-ink text-[12px]'}>
          {values[j]}
        </PlaneText>
      ))}
    </>
  )
}

function ThinEdges({ dashedFrom = [] as number[], thick = [] as number[] }: { dashedFrom?: number[]; thick?: number[] }) {
  return (
    <>
      {EDGES.map(([s, t], k) => {
        const dashed = dashedFrom.includes(k)
        const bold = thick.includes(k)
        return (
          <StraightArrow
            key={k}
            from={NODE_POS[s - 1]}
            to={NODE_POS[t - 1]}
            r0={NODE_R}
            r1={NODE_R}
            colour={bold ? 'lib-c3' : dashed ? 'ink-muted' : 'lib-ink'}
            width={bold ? 3.5 : dashed ? 1.5 : 1.25}
            dashed={dashed}
            opacity={dashed ? 0.6 : undefined}
          />
        )
      })}
    </>
  )
}

const NODE_CIRCLES = (
  <>
    {NODE_POS.map((p, j) => (
      <NodeCircle key={j} at={p} label={String(j + 1)} />
    ))}
  </>
)

function EdgeValues({ values, series }: { values: string[]; series?: Series }) {
  return (
    <>
      {EDGE_LABEL_POS.map((p, k) => (
        <PlaneText key={k} at={p} series={series} anchor="middle" offset={[0, 4]}>
          {values[k]}
        </PlaneText>
      ))}
    </>
  )
}

function F72() {
  return (
    <Fig
      id="f7-2"
      number="7.3"
      title="The four fundamental subspaces of the incidence matrix, drawn on the graph."
      note="Left: vectors with one number per node — the constants (nullspace) and the row space, whose basis is the rows of a spanning tree (bold). Right: vectors with one number per edge — potential differences (column space), which add to zero around loops, and loop currents (left nullspace), which balance at every node."
    >
      <div className="@container">
        <div className="grid grid-cols-1 gap-8 @min-[40rem]:grid-flow-col @min-[40rem]:grid-cols-2 @min-[40rem]:grid-rows-2 @min-[40rem]:gap-x-4">
          <SubspacePanel
            kind="on the nodes: R⁴"
            title="N(A): constant potentials"
            label="Nullspace N(A): every node carries the same potential 2, so every edge carries the difference 0"
            footer={<p>x = (2, 2, 2, 2): every difference is 0.</p>}
          >
            <ThinEdges />
            <EdgeValues values={['0', '0', '0', '0', '0']} />
            {NODE_CIRCLES}
            <NodeValues values={['2', '2', '2', '2']} series="lib-c3" />
          </SubspacePanel>
          <SubspacePanel
            kind="on the nodes: R⁴"
            title="C(Aᵀ): spanned by the rows of a spanning tree"
            label="Row space C(Aᵀ): edges 1, 2 and 3 drawn thick form a spanning tree; edges 4 and 5 are dashed"
            footer={<p>rows 1, 2, 3 are a basis; every vector in C(Aᵀ) has f1 + f2 + f3 + f4 = 0</p>}
          >
            <ThinEdges thick={[0, 1, 2]} dashedFrom={[3, 4]} />
            {NODE_CIRCLES}
          </SubspacePanel>
          <SubspacePanel
            kind="on the edges: R⁵"
            title="C(A): differences obeying the voltage law"
            label="Column space C(A): edge differences b = (1, 2, −1, −2, 1) coming from node potentials x = (−2, −1, 1, 0)"
            footer={<p>around the triangles: 1 − 2 + 1 = 0 and 2 − 1 − 1 = 0 (b = A x with x = (−2, −1, 1, 0)).</p>}
          >
            <ThinEdges />
            <EdgeValues values={['1', '2', '−1', '−2', '1']} series="lib-c3" />
            {NODE_CIRCLES}
            <NodeValues values={['−2', '−1', '1', '0']} muted />
          </SubspacePanel>
          <SubspacePanel
            kind="on the edges: R⁵"
            title="N(Aᵀ): loop currents"
            label="Left nullspace N(Aᵀ): two counter-clockwise loop currents ℓ1 around the triangle 1, 2, 4 and ℓ2 around the triangle 2, 3, 4"
            footer={
              <>
                <p>inflow = outflow at every node</p>
                <p className="font-mono text-xs">ℓ1 = (1, 0, 0, 1, 1), ℓ2 = (0, 1, 1, 0, −1)</p>
              </>
            }
          >
            <ThinEdges />
            <CircArrow at={[4 / 3, 1]} radius={0.45} colour="lib-c4" label="ℓ1" width={2.5} />
            <CircArrow at={[8 / 3, 2]} radius={0.45} colour="lib-c4" label="ℓ2" width={2.5} />
            {NODE_CIRCLES}
          </SubspacePanel>
        </div>
      </div>
    </Fig>
  )
}

/* ───────────────────────── f7-3 ───────────────────────── */

function F73() {
  return (
    <Fig
      id="f7-3"
      number="7.4"
      title="A 3 by 3 street grid: a spanning tree with 8 edges and 4 independent loops, so 9 − 12 + 4 = 1."
      note="The bold edges form a spanning tree (8 = 9 − 1 edges, no loop). Each dashed street outside the tree closes one loop with tree edges; the four shaded blocks are an equally good basis of loops. Nodes − edges + loops = 9 − 12 + 4 = 1."
    >
      <Plane x={[-0.5, 2.5]} y={[-0.6, 2.5]} bare maxHeight={420} label="Street grid of nine nodes numbered 1 to 9 and twelve one-way streets pointing right and up. Eight edges forming a spanning tree are drawn bold; four dashed streets 2 to 5, 5 to 8, 3 to 6 and 6 to 9 are outside the tree; four unit blocks are shaded as the loops">
        {GRID_BLOCKS.map((p, i) => (
          <g key={i}>
            <Poly pts={[[p[0] - 0.5, p[1] - 0.5], [p[0] + 0.5, p[1] - 0.5], [p[0] + 0.5, p[1] + 0.5], [p[0] - 0.5, p[1] + 0.5]]} series="lib-c4" opacity={0.12} width={0} />
            <PlaneText at={p} series="lib-c4" anchor="middle" offset={[0, 4]}>{`loop ${i + 1}`}</PlaneText>
          </g>
        ))}
        {GRID_TREE.map(([s, t], i) => (
          <StraightArrow key={`t${i}`} from={GRID_POS(s)} to={GRID_POS(t)} r0={0.09} r1={0.09} colour="lib-c3" width={3.5} />
        ))}
        {GRID_NON_TREE.map(([s, t], i) => (
          <StraightArrow key={`n${i}`} from={GRID_POS(s)} to={GRID_POS(t)} r0={0.09} r1={0.09} colour="lib-c2" width={2} dashed />
        ))}
        {Array.from({ length: 9 }, (_, i) => <NodeCircle key={i} at={GRID_POS(i + 1)} label={String(i + 1)} r={0.09} />)}
      </Plane>
      <Lines>
        <p className="font-mono">nodes 9, edges 12, rank 8, independent loops 12 − 8 = 4, and 9 − 12 + 4 = 1</p>
        <LegendList>
          <LegendItem series="lib-c3">spanning tree (8 edges)</LegendItem>
          <LegendItem series="lib-c2">edges outside the tree (4, dashed)</LegendItem>
          <LegendItem series="lib-c4">unit blocks used as loops</LegendItem>
        </LegendList>
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f7-4 ───────────────────────── */

function F74() {
  const pot = potentials(F74_X, F74_C)
  const flows = physicalFlows(EDGES, pot.y)
  return (
    <Fig
      id="f7-4"
      number="7.5"
      title="The solved network of Worked example 7.6: potentials at the nodes and the currents that actually flow."
      note="Arrows show the direction in which current really flows (from higher to lower potential) and their size. At every node inflow equals outflow, for example node 2 receives 2 + 1 and sends out 3. The two current sources supply 5·3 = 15 units of power, all of it dissipated in the edges."
    >
      <Plane x={[-1.4, 5.4]} y={[-1, 4]} bare maxHeight={460} label="Solved network: potentials x = (3, 1, 0, 2); 5 units enter at node 1 and leave at node 3; current flows 1 to 2 (2 units), 2 to 3 (3 units), 4 to 3 (2 units), 1 to 4 (3 units) and 4 to 2 (1 unit)">
        {flows.map((f, k) => (
          <StraightArrow key={k} from={NODE_POS[f.from - 1]} to={NODE_POS[f.to - 1]} r0={NODE_R} r1={NODE_R} colour="lib-c3" width={1 + 0.8 * f.size} head="mid" />
        ))}
        {flows.map((f, k) => (
          <g key={`l${k}`}>
            <SideLabel k={k} side={1} series="lib-c3">{num(f.size)}</SideLabel>
            <SideLabel k={k} side={-1}>{`c = ${num(F74_C[k])}`}</SideLabel>
          </g>
        ))}
        <StraightArrow from={[-1.1, -0.7]} to={NODE_POS[0]} r1={NODE_R} colour="lib-c1" width={3} />
        <PlaneText at={[-1.1, -0.7]} series="lib-c1" offset={[2, -8]}>5 in</PlaneText>
        <StraightArrow from={NODE_POS[2]} to={[5.1, 3.7]} r0={NODE_R} colour="lib-c1" width={3} />
        <PlaneText at={[5.1, 3.7]} series="lib-c1" anchor="end" offset={[0, -8]}>5 out</PlaneText>
        {NODE_POS.map((p, j) => (
          <g key={j}>
            <NodeCircle at={p} label={String(j + 1)} />
            <PlaneText at={p} anchor={NODE_LABEL[j].anchor} offset={[NODE_LABEL[j].off[0], j === 0 ? -14 : j === 1 ? 20 : NODE_LABEL[j].off[1]]}>{`x${j + 1} = ${num(F74_X[j])}`}</PlaneText>
          </g>
        ))}
        <GroundSymbol at={NODE_POS[2]} offset={[34, 10]} />
      </Plane>
      <Lines>
        <p className="font-mono">power: 15 = fᵀx = Σ c e²</p>
        <p className="text-xs text-ink-muted">15 = 4 + 3 + 4 + 3 + 1 (one term per edge); equivalent resistance (x₁ − x₃)/5 = 3/5. Node 3 is grounded (x₃ = 0).</p>
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f7-5 ───────────────────────── */

function RingPanel({ shortcuts, path, ends, label }: { shortcuts: boolean; path: number[]; ends: [number, number]; label: string }) {
  const pe = pathEdges(path)
  const onPath = (a: number, b: number) => pe.some(([p, q]) => (p === a && q === b) || (p === b && q === a))
  return (
    <Plane x={[-1.4, 1.4]} y={[-1.4, 1.4]} bare maxHeight={340} label={label}>
      {RING_EDGES.map(([a, b], i) => (
        <Segment key={i} a={ringPos(a)} b={ringPos(b)} className="stroke-ink" width={onPath(a, b) ? 0 : 1.5} />
      ))}
      {shortcuts ? SHORTCUTS.map(([a, b], i) => <Segment key={`s${i}`} a={ringPos(a)} b={ringPos(b)} className="stroke-[var(--lib-c2)]" width={onPath(a, b) ? 0 : 2.5} />) : null}
      {pe.map(([a, b], i) => (
        <Segment key={`p${i}`} a={ringPos(a)} b={ringPos(b)} className="stroke-[var(--lib-c3)]" width={3.5} />
      ))}
      {Array.from({ length: 12 }, (_, i) => i + 1).map((k) => (
        <g key={k}>
          <Dot at={ringPos(k)} className={k === ends[0] || k === ends[1] ? 'fill-[var(--lib-c3)] stroke-ink' : 'fill-paper stroke-ink'} r={k === ends[0] || k === ends[1] ? 6.5 : 5} />
          <PlaneText at={ringPos(k, 1.17)} anchor="middle" offset={[0, 4]}>{String(k)}</PlaneText>
        </g>
      ))}
    </Plane>
  )
}

function F75() {
  const ring = distanceStats(RING_EDGES, 12)
  const plus = distanceStats([...RING_EDGES, ...SHORTCUTS], 12)
  return (
    <Fig
      id="f7-5"
      number="7.6"
      title="Small worlds: two shortcuts in a ring of twelve friends cut the largest distance from 6 to 4."
      note="Each dot is a person and each edge a friendship. In the plain ring the farthest people are 6 steps apart; adding just two long-range friendships (c2) brings everyone within 4 steps and lowers the mean distance from 36/11 to 7/3."
    >
      <PanelGrid>
        <Panel title="Ring" footer={<p className="font-mono">largest distance {ring.largest}, mean 36/11 ≈ {fmt(ring.mean)}</p>}>
          <RingPanel shortcuts={false} path={PATH_RING} ends={[1, 7]} label="Ring of twelve people numbered clockwise from the top; the path 1, 2, 3, 4, 5, 6, 7 between the farthest pair 1 and 7 is highlighted, 6 edges long" />
        </Panel>
        <Panel title="Ring + 2 shortcuts" footer={<p className="font-mono">largest distance {plus.largest}, mean 7/3 ≈ {fmt(plus.mean)}</p>}>
          <RingPanel shortcuts path={PATH_SHORT} ends={[2, 9]} label="The same ring with shortcut chords 1 to 7 and 4 to 10; the path 2, 1, 7, 8, 9 between people 2 and 9, now 4 steps apart, is highlighted" />
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c2">shortcut friendships 1–7 and 4–10</LegendItem>
        <LegendItem series="lib-c3">a shortest path between the highlighted pair; the other farthest pairs at distance 4 are (3, 8), (5, 12), (6, 11)</LegendItem>
      </LegendList>
    </Fig>
  )
}

export function Ch07Visual({ id }: { id: string }) {
  switch (id) {
    case 'f7-1':
      return <F71 />
    case 'i7-1':
      return <I71 />
    case 'f7-2':
      return <F72 />
    case 'f7-3':
      return <F73 />
    case 'f7-4':
      return <F74 />
    case 'f7-5':
      return <F75 />
    default:
      return null
  }
}
