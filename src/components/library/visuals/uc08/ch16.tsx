import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, niceTicks, useContainerWidth } from '@/components/long-form/chart-kit'
import { ActionButton, ButtonRow, LegendItem, Plane, PlaneText, Poly, PolyLine, Arrow } from '@/components/library/viz-kit'
import { Curve, HLine, TickGrid, VLine, sampleFn } from '@/components/library/plot-kit'
import { LogRealSliderField } from '../uc03/shared'
import { Fig, LegendList, Lines, NumField, Panel, PanelGrid, SDot, SegToggle, Segments, ticks } from './shared'
import { stair } from './plots'
import { dec, type Pt } from './math-shared'
import {
  BB_DEFAULT,
  COVER_NODES,
  COVER_TABLE,
  F163_LPS,
  F163_RUN,
  F_STAR,
  X_HI,
  X_LEN,
  X_LO,
  bbAt,
  bbFacts,
  bbInit,
  bbRun,
  bbStep,
  coverRelax,
  mainYRange,
  mergeIntervals,
  pickLeaf,
  tentPts,
  wiggly,
  type BBParams,
  type BBState,
  type CoverNode,
  type Leaf,
  type SplitRule,
} from './math-ch16'

const TXT = 'fill-ink text-[12px]'
const TXT_MUTED = 'fill-ink-muted text-[11px]'
const WIGGLY: Pt[] = sampleFn(wiggly, X_LO, X_HI, 320)
const X_TICKS = ticks(X_LO, X_HI, 0.6, 1)

/** All tents as one polyline (NaN lifts the pen between leaves). */
const tentLine = (leaves: Leaf[]): Pt[] => leaves.flatMap((l) => [...tentPts(l), [NaN, NaN] as Pt])
const intervalPoly = (a: number, b: number, y: [number, number]): Pt[] => [[a, y[0]], [b, y[0]], [b, y[1]], [a, y[1]]]
const t4 = (v: number) => dec(v, 4)

/** A notice in the accent colour (tokens only): warnings and wrong certificates. */
function Notice({ children, role = 'status' }: { children: React.ReactNode; role?: 'status' | 'alert' }) {
  return (
    <p role={role} className="mt-3 rounded-sm border border-accent/60 bg-accent-soft px-4 py-3 text-sm leading-relaxed text-ink">
      {children}
    </p>
  )
}

/* ───────────────────────── f16-1 ───────────────────────── */

function TentPanel({ s, title, label }: { s: BBState; title: string; label: string }) {
  const Y: [number, number] = [-4.2, 1.2]
  const pruned = mergeIntervals(s.pruned)
  const prunedLen = pruned.reduce((a, [u, v]) => a + (v - u), 0)
  return (
    <Panel title={title}>
      <Plane x={[X_LO, X_HI]} y={Y} equal={false} bare aspect={0.8} maxHeight={380} label={label}>
        <TickGrid xTicks={X_TICKS} yTicks={ticks(-4, 1, 1, 0)} xLabel="x" />
        {pruned.map(([a, b]) => (
          <Poly key={a} pts={intervalPoly(a, b, Y)} series="lib-ink" opacity={0.25} width={0} />
        ))}
        {pruned.length ? <PlaneText at={[(pruned[pruned.length - 1][0] + X_HI) / 2, -3.7]} anchor="middle" className={TXT}>{`pruned (${dec(prunedLen, 1)} of ${dec(X_LEN, 1)})`}</PlaneText> : null}
        <Curve pts={WIGGLY} series="lib-c1" width={2} />
        <HLine y={s.U} series="lib-c3" width={1.75} />
        <HLine y={s.L} series="lib-c2" dotted dashed={false} width={1.75} />
        <PlaneText at={[X_HI, s.U]} anchor="end" offset={[-4, -6]} series="lib-c3">U</PlaneText>
        <PlaneText at={[X_HI, s.L]} anchor="end" offset={[-4, -6]} series="lib-c2">L</PlaneText>
        <Curve pts={tentLine(s.leaves)} series="lib-c2" width={1.5} />
        <Segments segs={s.leaves.flatMap((l) => [[[l.a, l.lb - 0.14], [l.a, l.lb + 0.14]], [[l.b, l.lb - 0.14], [l.b, l.lb + 0.14]]] as [Pt, Pt][])} series="lib-c2" width={1.5} />
        {s.leaves.map((l) => (
          <SDot key={l.a} at={[(l.a + l.b) / 2, l.ub]} series="lib-c2" r={3.5} />
        ))}
        <SDot at={[F_STAR.x, F_STAR.f]} series="lib-c4" r={5} ring />
        <PlaneText at={[F_STAR.x, F_STAR.f]} anchor="middle" offset={[0, 24]} className={TXT}>{`f⋆ = −${dec(-F_STAR.f, 4)}`}</PlaneText>
      </Plane>
    </Panel>
  )
}

function F161() {
  const left = useMemo(() => bbAt(BB_DEFAULT, 4), [])
  const right = useMemo(() => bbAt(BB_DEFAULT, 11), [])
  return (
    <Fig
      id="f16-1"
      number="16.1"
      title="Lipschitz tents under a wiggly curve: wide intervals have loose lower bounds, narrow ones are tight, and pruning removes most of the interval."
      note="Each leaf's lower bound is the height of the ends of its tent (slope ±K = 13/3 below the value at the centre); its upper bound is the apex. On the left four wide leaves give L = −3.7577; on the right narrower leaves and pruning give L = −2.3337. The global minimum −1.8996 always stays between L and U."
    >
      <PanelGrid>
        <TentPanel
          s={left}
          title={`after iteration 4: ${left.leaves.length} leaves, nothing pruned, L = ${t4(left.L)}, U = ${t4(left.U)}`}
          label={`The curve sin x + sin(10x/3) on [2.7, 7.5] with four tents, one per leaf [2.7, 3.9], [3.9, 5.1], [5.1, 6.3], [6.3, 7.5]. The dashed line U = ${t4(left.U)} and the dotted line L = ${t4(left.L)} bracket the global minimum −1.8996; nothing is pruned.`}
        />
        <TentPanel
          s={right}
          title={`after iteration 11: ${right.leaves.length} leaves, L = ${t4(right.L)}, U = ${t4(right.U)}`}
          label={`The same curve after iteration 11: four narrow tents on [3.3, 3.9], [4.8, 5.1], [5.1, 5.25], [5.25, 5.4]; the pruned region [2.7, 3.3], [3.9, 4.8] and [5.4, 7.5], 3.6 of 4.8, is shaded grey. The dashed line U = ${t4(right.U)} and the dotted line L = ${t4(right.L)} bracket the global minimum −1.8996 at x = 5.1457, which lies in the leaf [5.1, 5.25].`}
        />
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">f(x) = sin x + sin(10x/3)</LegendItem>
        <LegendItem series="lib-c2">tent of one leaf (apex = upper bound, base = lower bound); dotted line L, the smallest base</LegendItem>
        <LegendItem series="lib-c3">U, the smallest apex found so far (dashed)</LegendItem>
        <LegendItem series="lib-c4">ringed: the global minimum f⋆ = −1.8996 at x = 5.1457</LegendItem>
        <li>grey shading: pruned, the tent base is above U</li>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i16-1 ───────────────────────── */

const fmtEps = (v: number) => String(Number(v.toFixed(3)))

function I161() {
  const [p, setP] = useState<BBParams>(BB_DEFAULT)
  const [s, setS] = useState<BBState>(() => bbInit(BB_DEFAULT))
  const change = (patch: Partial<BBParams>) => {
    const np = { ...p, ...patch }
    setP(np)
    setS(bbInit(np))
  }
  const reset = () => {
    setP(BB_DEFAULT)
    setS(bbInit(BB_DEFAULT))
  }
  const facts = bbFacts(s, p)
  const gap = s.U - s.L
  const yMain = mainYRange(p.K)
  const pruned = useMemo(() => mergeIntervals(s.pruned), [s.pruned])
  const nextIdx = s.status === 'running' ? pickLeaf(s.leaves, p.rule) : -1
  const next = nextIdx >= 0 ? s.leaves[nextIdx] : null
  const mainTicks = niceTicks(yMain[0], yMain[1], 7).map((v) => ({ v, label: String(v).replace('-', '−') }))
  // second plot: U_k and L_k against the iteration (decimated to ≤ 400 points)
  const kMax = Math.max(2, s.k)
  const stride = Math.max(1, Math.ceil(s.hist.length / 400))
  const hist = s.hist.filter((_, i) => i % stride === 0 || i === s.hist.length - 1)
  const lo = Math.min(...s.hist.map((h) => h[1]), F_STAR.f)
  const hi = Math.max(...s.hist.map((h) => h[2]), F_STAR.f)
  const pad = Math.max(0.3, (hi - lo) * 0.06)
  const y2: [number, number] = [Math.floor((lo - pad) * 2) / 2, Math.ceil((hi + pad) * 2) / 2]
  const firstOk = s.hist.findIndex((h) => h[2] - h[1] <= p.eps)
  const status =
    s.status === 'converged'
      ? 'converged: U − L ≤ ε'
      : s.status === 'allPruned'
        ? 'all leaves pruned: L = U'
        : s.status === 'limit'
          ? `iteration limit reached; gap = ${dec(gap, 3)}`
          : 'running: press Step or Run to end'
  const fin = s.status !== 'running'
  const stat = (v: number) => t4(v)
  return (
    <Fig
      id="i16-1"
      number="16.2"
      kind="Interactive"
      title="Run branch and bound on the wiggly curve one iteration at a time, and see what a wrong Lipschitz constant does."
      note="Each step splits the leaf with the smallest lower bound. The grey regions are provably useless for the chosen K; the lines U and L bracket the global minimum only if K is a valid Lipschitz constant."
    >
      <Plane
        x={[X_LO, X_HI]}
        y={yMain}
        equal={false}
        bare
        aspect={0.7}
        maxHeight={440}
        label={`Branch and bound on sin x + sin(10x/3), iteration ${s.k}: ${s.leaves.length} unpruned leaves drawn as tents, ${dec(s.prunedLen, 1)} of 4.8 pruned (grey), upper bound U = ${stat(s.U)}, lower bound L = ${stat(s.L)}, true minimum −1.8996.`}
      >
        <TickGrid xTicks={X_TICKS} yTicks={mainTicks} xLabel="x" />
        {pruned.map(([a, b]) => (
          <Poly key={a} pts={intervalPoly(a, b, yMain)} series="lib-ink" opacity={0.25} width={0} />
        ))}
        <Curve pts={WIGGLY} series="lib-c1" width={2} />
        <Curve pts={tentLine(s.leaves)} series="lib-c2" width={1.25} />
        {next ? <Curve pts={tentPts(next)} series="lib-c3" width={3} /> : null}
        {s.leaves.length <= 80 ? s.leaves.map((l) => <SDot key={l.a} at={[(l.a + l.b) / 2, l.ub]} series="lib-c2" r={3} />) : null}
        <HLine y={s.U} series="lib-c3" width={1.75} />
        <HLine y={s.L} series="lib-c2" dotted dashed={false} width={1.75} />
        <PlaneText at={[X_HI, s.U]} anchor="end" offset={[-4, -6]} series="lib-c3">U</PlaneText>
        <PlaneText at={[X_HI, s.L]} anchor="end" offset={[-4, -6]} series="lib-c2">L</PlaneText>
        <SDot at={[F_STAR.x, F_STAR.f]} series="lib-c4" r={5} ring />
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">f(x); ringed (c4): the global minimum −1.8996 at x = 5.1457, shown as a reference</LegendItem>
        <LegendItem series="lib-c2">tents of the unpruned leaves; dotted line: L, the smallest tent base</LegendItem>
        <LegendItem series="lib-c3">U, the smallest apex found (solid line); the leaf about to be split is drawn thick in this colour</LegendItem>
        <li>grey shading: pruned regions</li>
      </LegendList>
      <Plane
        x={[1, kMax]}
        y={y2}
        equal={false}
        bare
        aspect={0.42}
        maxHeight={260}
        label={`Upper bound U_k and lower bound L_k against the iteration k = 1 … ${s.k}; the true minimum −1.8996 is a dashed reference.`}
      >
        <TickGrid xTicks={niceTicks(1, kMax, 6).map((v) => ({ v, label: String(v) }))} yTicks={niceTicks(y2[0], y2[1], 5).map((v) => ({ v, label: String(v).replace('-', '−') }))} xLabel="iteration k" />
        {firstOk >= 0 ? <Poly pts={[[s.hist[firstOk][0], s.hist[firstOk][1]], ...s.hist.slice(firstOk).map((h) => [h[0], h[1]] as Pt), ...s.hist.slice(firstOk).reverse().map((h) => [h[0], h[2]] as Pt)]} series="lib-c4" opacity={0.3} width={0} /> : null}
        <HLine y={F_STAR.f} series="lib-c4" width={1.25} />
        <Curve pts={hist.map((h) => [h[0], h[2]] as Pt)} series="lib-c1" width={2} />
        <Curve pts={hist.map((h) => [h[0], h[1]] as Pt)} series="lib-c2" width={2} />
        {firstOk >= 0 ? <PlaneText at={[s.hist[firstOk][0], (s.hist[firstOk][1] + s.hist[firstOk][2]) / 2]} anchor="end" offset={[-6, -8]} className={TXT}>{`gap ≤ ε = ${fmtEps(p.eps)}`}</PlaneText> : null}
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">U_k, nonincreasing</LegendItem>
        <LegendItem series="lib-c2">L_k, nondecreasing</LegendItem>
        <LegendItem series="lib-c4">dashed reference: the true minimum; the shaded band marks the iterations with U_k − L_k ≤ ε</LegendItem>
      </LegendList>
      <div className="mt-6 space-y-6">
        <ControlGrid max={2}>
          <NumField label="Lipschitz constant K" value={p.K} min={0.5} max={8} step={0.01} onChange={(v) => change({ K: v })} format={(v) => dec(v, 4)} hint="safe value: 13/3 = 4.3333 (since |f′| ≤ 1 + 10/3)" />
          <LogRealSliderField label="Tolerance ε" value={p.eps} min={0.001} max={2} step={0.001} onChange={(v) => change({ eps: v })} format={fmtEps} rangeMessage="ε must be between 0.001 and 2" hint="Logarithmic slider; type any value from 0.001 to 2." />
        </ControlGrid>
        <SegToggle label="Split rule" value={p.rule} onChange={(v) => change({ rule: v as SplitRule })} options={[{ value: 'lb', label: 'smallest lower bound' }, { value: 'width', label: 'widest interval' }]} />
        <SegToggle label="Pruning" value={p.prune ? 'on' : 'off'} onChange={(v) => change({ prune: v === 'on' })} options={[{ value: 'on', label: 'on' }, { value: 'off', label: 'off' }]} />
        <ButtonRow label="Run">
          <ActionButton onClick={() => setS(bbStep(s, p))} disabled={fin}>Step</ActionButton>
          <ActionButton onClick={() => setS(bbRun(s, p))} disabled={fin}>Run to end</ActionButton>
          <ActionButton onClick={() => setS(bbInit(p))}>Reset run</ActionButton>
          <ResetButton onClick={reset} />
        </ButtonRow>
      </div>
      {facts.kBelowSafe ? <Notice>K is below the proved bound 13/3; certificates may be wrong</Notice> : null}
      <StatGrid cols={3}>
        <Stat label="iteration k" value={String(s.k)} />
        <Stat label="lower bound L" value={s.status === 'allPruned' ? `${stat(s.L)}` : stat(s.L)} sub={s.status === 'allPruned' ? 'all leaves pruned: L = U' : undefined} />
        <Stat label="upper bound U" value={stat(s.U)} />
        <Stat label="gap U − L" value={dec(gap, 3)} />
        <Stat label="unpruned leaves" value={String(s.leaves.length)} />
        <Stat label="pruned length" value={`${dec(s.prunedLen, 1)} of 4.8`} />
      </StatGrid>
      <Lines>
        <p>{`Status: ${status}`}</p>
        <p>{`Stopping rule: stop when U − L ≤ ε = ${fmtEps(p.eps)}; the current gap is ${gap <= p.eps ? 'within' : 'still above'} it`}</p>
        <p>{`True minimum −1.8996 lies in [L, U]: ${facts.containsTruth && s.status !== 'allPruned' ? 'yes' : 'NO'}`}</p>
      </Lines>
      {facts.wrong ? <Notice role="alert">WRONG CERTIFICATE: the lower bound is above the true minimum</Notice> : null}
    </Fig>
  )
}

/* ───────────────────────── f16-2 ───────────────────────── */

const NODE_W = 112
const NODE_H = 76
const COL = 118
const LEVEL = 118
const COL_X: Record<string, number> = { A0: 62, E0: 62 + COL, E1: 62 + 2 * COL, C: 62 + 3 * COL, D: 62 + 4 * COL }
const NODE_LEVEL: Record<string, number> = { root: 0, A: 1, B: 1, A0: 2, E: 2, C: 2, D: 2, E0: 3, E1: 3 }
const kids = (id: string) => COVER_NODES.filter((n) => n.parent === id)
function nodeX(id: string): number {
  if (COL_X[id] !== undefined) return COL_X[id]
  const ks = kids(id).map((k) => nodeX(k.id))
  return ks.reduce((a, b) => a + b, 0) / ks.length
}
const nodeY = (id: string) => 52 + NODE_LEVEL[id] * LEVEL
const TREE_W = 62 * 2 + 4 * COL
const TREE_H = 52 + 3 * LEVEL + 90
const t3 = (v: number) => String(Number(v.toFixed(3)))

function nodeFacts(n: CoverNode) {
  const r = coverRelax(n.fixed)
  const fixedText = Object.entries(n.fixed)
    .sort((a, b) => Number(a[0]) - Number(b[0]))
    .map(([i, v]) => `z${'₁₂₃'[Number(i)]} = ${v}`)
    .join(', ')
  return { r, fixedText: fixedText || 'no fixed z', zText: `z = (${r.z.map(t3).join(', ')})`, xText: `x = ${t3(r.x)}`, bounds: `L = ${t3(r.value)}, U = ${n.U === null ? '–' : n.U}` }
}

function CoverTreeSvg() {
  return (
    <svg width={TREE_W} height={TREE_H} viewBox={`0 0 ${TREE_W} ${TREE_H}`} role="img" aria-label="Branch-and-bound tree of the three-supplier coverage problem with nine nodes: root, A, B, C, D, A0, E, E0, E1. Splits in order: root on z2, B on z3, A on z1, E on z3. Node C is the integral optimum 9; nodes D, A0, E0 and E1 are pruned because their lower bound exceeds 9." className="mx-auto block max-w-full select-none">
      {COVER_NODES.filter((n) => n.parent).map((n) => {
        const x1 = nodeX(n.parent as string)
        const y1 = nodeY(n.parent as string) + NODE_H / 2
        const x2 = nodeX(n.id)
        const y2 = nodeY(n.id) - NODE_H / 2
        return (
          <g key={`e-${n.id}`}>
            <line x1={x1} y1={y1} x2={x2} y2={y2} className="stroke-ink-muted" strokeWidth={1.5} />
            <text x={(x1 + x2) / 2 + (x2 < x1 ? -4 : 4)} y={(y1 + y2) / 2 + 4} textAnchor={x2 < x1 ? 'end' : 'start'} className={TXT_MUTED} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={4}>
              {n.edge}
            </text>
          </g>
        )
      })}
      {COVER_NODES.map((n) => {
        const f = nodeFacts(n)
        const x = nodeX(n.id)
        const y = nodeY(n.id)
        const isOpt = n.id === 'C'
        const pruned = !!n.pruned
        return (
          <g key={n.id}>
            <rect
              x={x - NODE_W / 2}
              y={y - NODE_H / 2}
              width={NODE_W}
              height={NODE_H}
              rx={8}
              style={{ fill: isOpt ? 'var(--lib-c3)' : pruned ? 'var(--color-ink-muted)' : 'var(--color-paper)', fillOpacity: isOpt ? 0.22 : pruned ? 0.18 : 1, stroke: isOpt ? 'var(--lib-c3)' : pruned ? 'var(--color-ink-muted)' : 'var(--lib-c1)' }}
              strokeWidth={isOpt ? 3.5 : 1.75}
            />
            <g className="fill-ink text-[11px]">
              <text x={x} y={y - 22} textAnchor="middle" className="font-semibold">{n.id === 'root' ? 'root' : `${n.id}: ${f.fixedText}`}</text>
              <text x={x} y={y - 6} textAnchor="middle">{f.zText}</text>
              <text x={x} y={y + 10} textAnchor="middle">{f.xText}</text>
              <text x={x} y={y + 27} textAnchor="middle" className="font-semibold">{f.bounds}</text>
            </g>
            {pruned ? (
              <g className="stroke-ink-muted" strokeWidth={1.5}>
                <line x1={x - NODE_W / 2 + 6} y1={y - NODE_H / 2 + 6} x2={x + NODE_W / 2 - 6} y2={y + NODE_H / 2 - 6} />
                <line x1={x - NODE_W / 2 + 6} y1={y + NODE_H / 2 - 6} x2={x + NODE_W / 2 - 6} y2={y - NODE_H / 2 + 6} />
              </g>
            ) : null}
            {pruned ? <text x={x} y={y + NODE_H / 2 + 15} textAnchor="middle" className={TXT_MUTED}>pruned: L &gt; U</text> : null}
            {isOpt ? <text x={x} y={y + NODE_H / 2 + 15} textAnchor="middle" className="fill-ink text-[11px] font-semibold">optimum 9: z = (1, 1, 0), x = 0</text> : null}
            {n.order ? (
              <g>
                <circle cx={x - NODE_W / 2} cy={y - NODE_H / 2} r={11} style={{ fill: 'var(--lib-c2)', stroke: 'var(--color-paper)' }} strokeWidth={1.5} />
                <text x={x - NODE_W / 2} y={y - NODE_H / 2 + 4} textAnchor="middle" className="text-[11px] font-bold" style={{ fill: 'var(--color-paper)' }}>{n.order}</text>
              </g>
            ) : null}
          </g>
        )
      })}
      <text x={TREE_W / 2} y={TREE_H - 8} textAnchor="middle" className={TXT_MUTED}>numbered badges: the order in which nodes were split</text>
    </svg>
  )
}

function CoverOutline({ id }: { id: string }) {
  const n = COVER_NODES.find((c) => c.id === id) as CoverNode
  const f = nodeFacts(n)
  const ks = kids(id)
  return (
    <li className="mt-2">
      <p className={n.pruned ? 'text-ink-muted' : 'text-ink'}>
        {n.order ? <span className="mr-1 font-semibold">{`[split ${n.order}]`}</span> : null}
        {n.edge ? `${n.edge} → ` : ''}
        <span className="font-semibold">{id === 'root' ? 'root' : id}</span>
        {`: ${f.zText}, ${f.xText}, ${f.bounds}`}
        {n.pruned ? ' — pruned: L > U' : ''}
        {id === 'C' ? ' — optimum 9: z = (1, 1, 0), x = 0' : ''}
      </p>
      {ks.length ? (
        <ul className="ml-4 border-l border-line pl-3">
          {ks.map((k) => (
            <CoverOutline key={k.id} id={k.id} />
          ))}
        </ul>
      ) : null}
    </li>
  )
}

function F162() {
  const [ref, width] = useContainerWidth(TREE_W)
  const wide = width >= TREE_W
  return (
    <Fig
      id="f16-2"
      number="16.3"
      title="The branch-and-bound tree of the three-supplier coverage problem, from [8.5, 10] to the proved optimum 9."
      evidence={['SYNTHESIS']}
      note="Each box shows the relaxation of its subproblem (fractional z) and the resulting bounds. After four splits the lower bound has climbed from 8.5 to 9 and meets the upper bound: the optimum is proved to be 9 with 9 relaxations, against 8 convex problems for brute force at this tiny size."
    >
      <p className="mb-3 text-sm leading-relaxed text-ink-muted">
        Problem: minimize 4z₁ + 5z₂ + 6z₃ + 2x subject to 3z₁ + 4z₂ + 5z₃ + x ≥ 7, x ≥ 0, z ∈ {'{0, 1}³'}.
      </p>
      <div ref={ref} className="w-full min-w-0">
        {wide ? (
          <CoverTreeSvg />
        ) : (
          <ul role="tree" aria-label="Branch-and-bound tree of the coverage problem, as an outline" className="text-sm leading-snug">
            <CoverOutline id="root" />
          </ul>
        )}
      </div>
      <div className="mt-4 overflow-hidden rounded-sm border border-line">
        <table className="w-full border-collapse text-left text-sm">
          <caption className="label-mono px-3 pt-2 text-left text-ink-muted">after split: global [L, U]</caption>
          <thead>
            <tr className="text-ink-muted">
              <th scope="col" className="px-3 py-1 font-normal">step</th>
              <th scope="col" className="px-3 py-1 font-normal">L</th>
              <th scope="col" className="px-3 py-1 font-normal">U</th>
            </tr>
          </thead>
          <tbody>
            {COVER_TABLE.map((r) => (
              <tr key={r.label} className="border-t border-line">
                <th scope="row" className="px-3 py-1 font-normal">{r.label}</th>
                <td className="px-3 py-1">{t3(r.L)}</td>
                <td className="px-3 py-1">{t3(r.U)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <LegendList>
        <li>outlined boxes: nodes still active when they are split; thick filled box: the integral node C, the optimum</li>
        <li>crossed grey boxes: pruned, because the lower bound of the node exceeds the best value 9 found</li>
        <li>edge labels: the Boolean fixed on that branch; badges: order of the splits</li>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f16-3 ───────────────────────── */

const RUN_X: [number, number] = [1, 33]
const RUN_TICKS = [1, 4, 8, 12, 16, 20, 24, 28, 32].map((v) => ({ v, label: String(v) }))
const lg = Math.log10

function RunPanel({ title, children, y, yTicks, label, xLabel }: { title: string; children: React.ReactNode; y: [number, number]; yTicks: { v: number; label: string }[]; label: string; xLabel?: string }) {
  return (
    <Panel title={title}>
      <Plane x={RUN_X} y={y} equal={false} bare aspect={0.34} maxHeight={240} label={label}>
        <TickGrid xTicks={RUN_TICKS} yTicks={yTicks} xLabel={xLabel} />
        <VLine x={32} dotted dashed={false} width={1.5} />
        {children}
      </Plane>
    </Panel>
  )
}

function F163() {
  const upper: Pt[] = F163_RUN.map(([k, , u]) => [k, u])
  const lower: Pt[] = F163_RUN.map(([k, l]) => [k, l])
  const frac: Pt[] = F163_RUN.filter((r) => r[0] >= 2 && r[0] <= 31).map((r) => [r[0], lg(r[4])])
  const leaves: Pt[] = F163_RUN.map((r) => [r[0], r[3]])
  const floor = lg(0.05)
  const last = F163_RUN[30]
  return (
    <Fig
      id="f16-3"
      number="16.4"
      title="A complete branch-and-bound run for minimum cardinality: the bounds, the staircase of ⌈L⌉, and the fraction of sparsity patterns still alive."
      evidence={['SYNTHESIS']}
      note="One random instance with 16 variables and 40 constraints. Top: the cardinality of the best point found (U) and the ceiling of the best proved lower bound; the gap closes at iteration 32 (cardinality 12). Middle: the fraction of the 1024 free sparsity patterns that still lie under an unpruned leaf. Bottom: number of unpruned leaves."
    >
      <div className="space-y-6">
        <RunPanel title="bounds on the minimum cardinality" y={[6, 15]} yTicks={ticks(6, 15, 1, 0)} label="Upper bound U_k and the ceiling of the lower bound L_k against the iteration k = 1 … 32. U falls from 14 to 13 at iteration 13 and to 12 at iteration 32; the ceiling of L rises 8, 9, 10, 11, 12 at iterations 1, 2, 6, 12 and 27; both equal 12 at iteration 32 (proved: 12).">
          <PolyLine pts={stair(upper, 33)} series="lib-c1" width={2.25} />
          <PolyLine pts={stair(lower, 33)} series="lib-c2" width={2.25} />
          <PlaneText at={[32, 6.8]} anchor="end" offset={[-6, 0]} className={TXT}>proved: 12</PlaneText>
        </RunPanel>
        <RunPanel title="fraction of the 1024 patterns still alive (log scale)" y={[floor, 0]} yTicks={[0.05, 0.1, 0.2, 0.5, 1].map((v) => ({ v: lg(v), label: String(v) }))} label="Fraction of non-pruned sparsity patterns on a logarithmic axis from 0.05 to 1: 1 at iteration 2, 0.75 at 3, 0.3125 at 13, 0.1367 at 27, 0.0898 at 31, and 0 at iteration 32 when every leaf is pruned.">
          <PolyLine pts={frac} series="lib-c3" width={2.25} />
          <Arrow from={[31, lg(last[4])]} to={[32, floor + 0.02]} series="lib-c3" width={2} />
          <PlaneText at={[32, floor + 0.2]} anchor="end" offset={[-8, 0]} className={TXT}>0 at k = 32</PlaneText>
        </RunPanel>
        <RunPanel title="number of unpruned leaves" y={[0, 11]} yTicks={ticks(0, 10, 2, 0)} xLabel="iteration k" label="Number of unpruned leaves against the iteration: 1, 2, 4 at iteration 6, 6 at 12, 7 at 13, 10 at 26, 9 at 31 and 0 at iteration 32.">
          <PolyLine pts={stair(leaves, 33)} series="lib-c4" width={2.25} />
          <PlaneText at={[1, 11]} anchor="start" offset={[8, 14]} className={TXT}>{`${F163_LPS} LPs = 32 + 1 + 2 × 31`}</PlaneText>
        </RunPanel>
      </div>
      <LegendList>
        <LegendItem series="lib-c1">upper bound U</LegendItem>
        <LegendItem series="lib-c2">ceil(lower bound)</LegendItem>
        <LegendItem series="lib-c3">fraction of patterns not pruned (arrow: all pruned at k = 32)</LegendItem>
        <LegendItem series="lib-c4">unpruned leaves; the dotted vertical line at k = 32 marks the proof</LegendItem>
      </LegendList>
    </Fig>
  )
}

export function Ch16Visual({ id }: { id: string }) {
  switch (id) {
    case 'f16-1':
      return <F161 />
    case 'i16-1':
      return <I161 />
    case 'f16-2':
      return <F162 />
    case 'f16-3':
      return <F163 />
    default:
      return null
  }
}
