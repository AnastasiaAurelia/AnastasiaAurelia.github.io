import { useId, useMemo, useState } from 'react'
import { ControlGrid, ResetButton } from '@/components/long-form/chart-kit'
import { ActionButton, ButtonRow, LegendItem, Plane, PlaneText, Poly, PolyLine, Arrow, usePlane, type Series } from '@/components/library/viz-kit'
import { Curve, HLine, TickGrid, VLine, sampleFn } from '@/components/library/plot-kit'
import { contourSegments } from '@/components/library/contour'
import { CLine, Fig, LegendList, Lines, LogPlot, NumField, Panel, PanelGrid, SDot, Segments, SegToggle, StarMark, ticks } from './shared'
import { dec, sci, sig } from './math-shared'
import type { Pt } from './math-shared'
import { clipPoly, lineInWindow } from './math-ch06'
import {

  R2_BOUND,
  R2_NEUTRAL,
  RUN_LIMIT,
  XSTAR,
  bisectionQueries,
  det2,
  ellipsePts,
  ellipsoidUpdate,
  f72Floor,
  f72G,
  fA,
  mahal,

  r2,
  rimPoints,
  runEllipsoid,
  sectorPts,
  semiAxes,
  type EState,
  type ProblemId,
  type Sym,
  type V2,
} from './math-ch07'
import {
  F73_BASIC,
  F73_BOX,
  F73_DEEP,
  F73_HITS_BASIC,
  F73_HITS_BOX,
  F73_HITS_DEEP,
  F73_HITVAL_BASIC,
  F73_HITVAL_BOX,
  F73_HITVAL_DEEP,
  F73_STEP,
  F75_ACTIVE,
  F75_RANDOM,
  F75_RANDOM_SKIPPED,
} from './data-ch07'

const col = (s: Series | 'lib-ink') => `var(--${s})`
const unit = (deg: number): V2 => [Math.cos((deg * Math.PI) / 180), Math.sin((deg * Math.PI) / 180)]
const box = (x: [number, number], y: [number, number]): V2[] => [[x[0], y[0]], [x[1], y[0]], [x[1], y[1]], [x[0], y[1]]]

/** Ellipse outline (and optional fill) with a stroke opacity of its own, so older ellipses can fade. */
function EllipseLine({ x, P, series = 'lib-c1', width = 2, opacity = 1, fill = 0, dashed }: { x: V2; P: Sym; series?: Series; width?: number; opacity?: number; fill?: number; dashed?: boolean }) {
  const { sx, sy } = usePlane()
  const pts = ellipsePts(x, P, 140)
  return (
    <polygon
      points={pts.map((p) => `${sx(p[0]).toFixed(2)},${sy(p[1]).toFixed(2)}`).join(' ')}
      style={{ fill: col(series), fillOpacity: fill, stroke: col(series), strokeOpacity: opacity }}
      strokeWidth={width}
      strokeDasharray={dashed ? '6 5' : undefined}
    />
  )
}

/** Hatching (colour `series`) over the part of the polygon `outer` that lies outside the polygon `inner`. */
function Slivers({ outer, inner, series = 'lib-c4', gap = 6 }: { outer: V2[]; inner: V2[]; series?: Series; gap?: number }) {
  const { sx, sy } = usePlane()
  const id = useId().replace(/:/g, '')
  const pts = (poly: V2[]) => poly.map((p) => `${sx(p[0]).toFixed(2)},${sy(p[1]).toFixed(2)}`).join(' ')
  return (
    <g>
      <defs>
        <pattern id={`${id}-h`} width={gap} height={gap} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1={0} y1={0} x2={0} y2={gap} style={{ stroke: col(series) }} strokeWidth={2} />
        </pattern>
        <mask id={`${id}-m`} maskUnits="userSpaceOnUse" x={-5000} y={-5000} width={10000} height={10000}>
          <rect x={-5000} y={-5000} width={10000} height={10000} fill="white" />
          <polygon points={pts(inner)} fill="black" />
        </mask>
      </defs>
      <polygon points={pts(outer)} fill={`url(#${id}-h)`} mask={`url(#${id}-m)`} />
    </g>
  )
}

const kept = (x: V2, P: Sym, g: V2, h: number): V2[] => clipPoly(ellipsePts(x, P, 160), g, g[0] * x[0] + g[1] * x[1] - h)

/** Boundary point of `outer` that sticks out farthest beyond `inner` (anchor for the "points let back in" label). */
function farthestOut(x1: V2, P1: Sym, x0: V2, P0: Sym): V2 {
  let best: V2 = x1
  let bv = -Infinity
  for (const p of ellipsePts(x1, P1, 240)) {
    const v = mahal(p, x0, P0)
    if (v > bv) {
      bv = v
      best = p
    }
  }
  return best
}

/* ───────────────────────── f7-1 ───────────────────────── */

function HalfPanel({ title, x, P, g, win, label }: { title: string; x: V2; P: Sym; g: V2; win: { x: [number, number]; y: [number, number] }; label: string }) {
  const u = ellipsoidUpdate(x, P, g, 0)
  const rim = rimPoints(x, P, g, 0) as [V2, V2]
  const gn = u.gn
  const gt: V2 = [g[0] / gn, g[1] / gn]
  const oldPts = ellipsePts(x, P, 200)
  const newPts = ellipsePts(u.x, u.P, 200)
  const anchor = farthestOut(u.x, u.P, x, P)
  const ratio = Math.sqrt(det2(u.P) / det2(P))
  const gLen = 0.55 * Math.min(win.x[1] - win.x[0], win.y[1] - win.y[0]) * 0.5
  return (
    <Panel title={title}>
      <Plane x={win.x} y={win.y} tickStep={1} axisLabels={['z1', 'z2']} maxHeight={420} label={label}>
        <Poly pts={kept(x, P, g, 0)} series="lib-c1" opacity={0.2} width={0} />
        <Slivers outer={newPts} inner={oldPts} />
        <EllipseLine x={x} P={P} series="lib-c1" width={2} />
        <CLine p={x} d={[-gt[1], gt[0]]} series="lib-c2" width={2} dash="6 5" />
        <EllipseLine x={u.x} P={u.P} series="lib-c3" width={3.25} />
        <Arrow from={x} to={[x[0] + gt[0] * gLen, x[1] + gt[1] * gLen]} series="lib-c2" width={2.5} label="g" labelOffset={[-4, -10]} />
        {[u.tip, rim[0], rim[1]].map((p, i) => (
          <SDot key={i} at={p} series="lib-c3" r={3.5} />
        ))}
        <SDot at={x} series="lib-c1" r={4.5} />
        <PlaneText at={x} anchor="start" offset={[7, 16]} series="lib-c1">x</PlaneText>
        <SDot at={u.x} series="lib-c3" r={4.5} />
        <PlaneText at={u.x} anchor="start" offset={[7, -8]} series="lib-c3">x+</PlaneText>
        <PlaneText at={anchor} anchor="start" offset={[8, -8]} className="fill-ink text-[11px]">points let back in</PlaneText>
        <PlaneText at={[win.x[0], win.y[0]]} anchor="start" offset={[6, -8]} className="fill-ink text-[12px]">area ratio {dec(ratio, 4)}</PlaneText>
      </Plane>
    </Panel>
  )
}

function F71() {
  return (
    <Fig
      id="f7-1"
      number="7.1"
      title="The smallest ellipse covering half an ellipse touches it at the tip and along the rim, and lets some discarded points back in."
      note="Left, the half-disk z1 ≥ 0 (shaded) and its smallest covering ellipse, centered a third of the way to the tip; right, the same construction for a general ellipse, the image of the left panel under v ↦ x + P^½ Qᵀ v. In both, the new ellipse has 76.98% of the old area, and the hatched slivers are points the method lets back in."
    >
      <PanelGrid cols={2}>
        <HalfPanel
          title="normalized: unit disk, cut z1 ≥ 0"
          x={[0, 0]}
          P={[1, 0, 1]}
          g={[-1, 0]}
          win={{ x: [-1.4, 1.4], y: [-1.4, 1.4] }}
          label="Normalized picture: the unit disk centered at the origin, the kept half z1 ≥ 0 shaded, the cut line z1 = 0 with the normal g pointing left, and the covering ellipse with center (1/3, 0) and semi-axes 2/3 and 1.1547 touching the disk at the tip (1, 0) and the rim points (0, ±1). Hatched slivers of the new ellipse lie outside the disk. Area ratio 0.7698."
        />
        <HalfPanel
          title="general: E(x, P), cut g = (1, 0)"
          x={[1, 1]}
          P={[5, 2, 2]}
          g={[1, 0]}
          win={{ x: [-2, 4], y: [-1.5, 3.5] }}
          label="General picture: the old ellipse with center (1, 1) and P = [[5, 2], [2, 2]], the kept half z1 ≤ 1 shaded, the cut line z1 = 1 with normal g = (1, 0), and the new ellipse with center (0.2546, 0.7019) through the tip (−1.2361, 0.1056) and the rim points (1, 1 ± 1.0954). Hatched slivers of the new ellipse lie outside the old one. Area ratio 0.7698."
        />
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">old ellipse, centre x; the kept half is shaded</LegendItem>
        <LegendItem series="lib-c2">cut line (dashed) and the subgradient direction g</LegendItem>
        <LegendItem series="lib-c3">new ellipse (thick), centre x+; dots: the tip and the two rim points it touches</LegendItem>
        <LegendItem series="lib-c4">hatched slivers: points the new ellipse lets back in</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i7-2 ───────────────────────── */

const WIN72: Record<ProblemId, { x: [number, number]; y: [number, number] }> = {
  A: { x: [-2.5, 3.5], y: [-2.5, 3.5] },
  B: { x: [-1.8, 4.8], y: [-3.3, 3.3] },
}
const LEVELS_A = [0.05, 0.2, 0.5, 1, 2, 4]
const circlePts = Array.from({ length: 160 }, (_, i): V2 => [Math.cos((2 * Math.PI * i) / 160), Math.sin((2 * Math.PI * i) / 160)])

function fmtBound(v: number | null): string {
  return v === null ? 'none yet' : dec(v, 4)
}
function fmtGap(u: number | null, l: number | null): string {
  if (u === null || l === null) return '—'
  const g = u - l
  return Math.abs(g) < 1e-3 ? sci(g, 3) : dec(g, 4)
}

function I72() {
  const [problem, setProblem] = useState<ProblemId>('A')
  const [deep, setDeep] = useState(false)
  const [k, setK] = useState(0)
  const [showAll, setShowAll] = useState(false)
  const states = useMemo(() => runEllipsoid(problem, problem === 'A' && deep), [problem, deep])
  const last = states.length - 1
  const kk = Math.min(k, last)
  const st: EState = states[kk]
  const win = WIN72[problem]
  const contours = useMemo(() => (problem === 'A' ? LEVELS_A.flatMap((c) => contourSegments((x, y) => fA([x, y]), win.x, win.y, 120, 120, c)) : []), [problem, win.x, win.y])
  const first = Math.max(0, kk - 5)
  const olderFrom = showAll ? 0 : first
  const cutB = st.g[0] * st.x[0] + st.g[1] * st.x[1] - st.alpha * st.gn
  const cutLine = st.gn > 1e-12 ? lineInWindow(st.g, cutB, win.x, win.y) : null
  const discarded = st.gn > 1e-12 ? clipPoly(box(win.x, win.y), [-st.g[0], -st.g[1]], -cutB) : []
  const reset = () => {
    setK(0)
    setDeep(false)
    setShowAll(false)
  }
  const pick = (p: ProblemId) => {
    setProblem(p)
    setK(0)
  }
  const done = st.stop !== null
  return (
    <Fig
      id="i7-2"
      number="7.2"
      kind="Interactive"
      title="Run the ellipsoid method one iteration at a time on two small problems."
      note="Each step draws the current ellipse, the cut through (or, for deep cuts, beyond) its center and the iterate path. The area shrinks by a fixed factor 0.7698 per neutral cut, the ellipses align with the level curves, and the optimum stays inside every ellipse even when the center moves away from it."
    >
      <SegToggle label="Problem" value={problem} onChange={(v) => pick(v as ProblemId)} options={[{ value: 'A', label: 'A: unconstrained quadratic' }, { value: 'B', label: 'B: disk-constrained' }]} />
      <div className="mt-4">
        <Plane
          x={win.x}
          y={win.y}
          tickStep={1}
          axisLabels={['x1', 'x2']}
          maxHeight={480}
          label={`Problem ${problem} after ${kk} iterations of the ellipsoid method: the current ellipse centered at (${dec(st.x[0], 4)}, ${dec(st.x[1], 4)}) with semi-axes ${dec(st.axes[0], 4)} and ${dec(st.axes[1], 4)}, ${st.gn > 1e-12 ? `the ${st.kind} cut line with depth ${dec(st.alpha, 4)}` : 'no cut'}, and the iterate path. The optimum ${problem === 'A' ? '(1, 1)' : '(−0.7071, −0.7071)'} is ${st.inside ? 'inside' : 'outside'} the ellipse.`}
        >
          {problem === 'A' ? <Segments segs={contours} muted width={1} opacity={0.6} /> : <Poly pts={circlePts} series="lib-ink" opacity={0.1} width={1.5} />}
          {problem === 'B'
            ? [-2, -1, 0, 1, 2].map((c) => <CLine key={c} p={[c / 2, c / 2]} d={[1, -1]} dash="2 4" opacity={0.45} width={1} />)
            : null}
          {discarded.length > 2 ? <Slivers outer={discarded} inner={[]} series="lib-c2" gap={9} /> : null}
          {Array.from({ length: Math.max(0, kk - olderFrom) }, (_, i) => olderFrom + i).map((i) => (
            <EllipseLine key={i} x={states[i].x} P={states[i].P} series="lib-c1" width={1.25} opacity={i === kk - 1 ? 0.45 : 0.22} />
          ))}
          <EllipseLine x={st.x} P={st.P} series="lib-c1" width={2.5} />
          {cutLine ? <PolyLine pts={cutLine} series="lib-c2" width={2.5} dashed /> : null}
          <PolyLine pts={states.slice(0, kk + 1).map((s) => s.x)} series="lib-ink" width={1} opacity={0.5} />
          {states.slice(0, kk + 1).map((s, i) => (
            <SDot key={i} at={s.x} series={problem === 'B' && s.kind === 'constraint' ? 'lib-c2' : 'lib-c3'} r={i === kk ? 6 : 3.5} />
          ))}
          <StarMark at={XSTAR[problem]} series="lib-c4" r={9} />
        </Plane>
      </div>
      <LegendList>
        <LegendItem series="lib-c1">current ellipse (thick); the previous one and up to four earlier ones faded</LegendItem>
        <LegendItem series="lib-c2">cut line (dashed); the discarded side is hatched</LegendItem>
        <LegendItem series="lib-c3">iterates x(0), x(1), …{problem === 'B' ? ' (objective iterations); dots in the cut-line colour are constraint iterations' : ''}; the larger dot is the current center</LegendItem>
        <LegendItem series="lib-c4">star: the optimum x⋆; {problem === 'A' ? 'thin grey curves: level sets of f' : 'grey disk: the feasible set; dotted lines: level lines of x1 + x2'}</LegendItem>
      </LegendList>
      <ButtonRow label="Run controls">
        <ActionButton onClick={() => setK(Math.min(last, kk + 1))} disabled={done}>Step</ActionButton>
        <ActionButton onClick={() => setK(Math.min(last, kk + 10))} disabled={done}>Run 10</ActionButton>
        <ActionButton onClick={() => setK(Math.max(0, kk - 1))} disabled={kk === 0}>Back</ActionButton>
        <ResetButton onClick={reset} />
      </ButtonRow>
      {problem === 'A' ? <SegToggle label="Deep cuts" value={deep ? 'on' : 'off'} onChange={(v) => { setDeep(v === 'on'); setK(0) }} options={[{ value: 'off', label: 'Off (neutral)' }, { value: 'on', label: 'On' }]} /> : <p className="mt-3 text-sm text-ink-muted">Problem B always uses the algorithm's own cuts: constraint cuts when x is infeasible, objective cuts otherwise.</p>}
      <SegToggle label="Show all ellipses" value={showAll ? 'on' : 'off'} onChange={(v) => setShowAll(v === 'on')} options={[{ value: 'off', label: 'Last five' }, { value: 'on', label: 'All' }]} />
      <Lines>
        <p>k = {kk}; x(k) = ({dec(st.x[0], 4)}, {dec(st.x[1], 4)}){problem === 'B' ? `; iteration type: ${st.kind}` : ''}</p>
        <p>{problem === 'A' ? `f(x(k)) = ${dec(st.f0, 4)}` : `f0 = ${dec(st.f0, 4)}; f1 = ${dec(st.f1 as number, 4)}`}</p>
        <p>√(gᵀPg) = {dec(st.gn, 4)}; α = {dec(st.alpha, 4)}</p>
        <p>u = {fmtBound(st.u)}; l = {fmtBound(st.l)}; gap u − l = {fmtGap(st.u, st.l)}</p>
        <p>area ratio √(det P(k)/det P(0)) = {sci(st.areaRatio, 3)}; semi-axes {sig(st.axes[0], 4)} and {sig(st.axes[1], 4)}</p>
        <p>x⋆ inside: {st.inside ? 'yes' : 'no'}</p>
        {st.simpleStop ? <p>√(gᵀPg) ≤ 10⁻³: the simple stopping criterion holds (ε = 10⁻³)</p> : null}
        {st.combinedStop ? <p>u − l ≤ 10⁻³: the combined stopping criterion holds</p> : null}
        {st.stop ? <p className="font-semibold">{st.stop}</p> : null}
        {kk >= RUN_LIMIT && !st.stop ? <p className="font-semibold">200 iterations shown</p> : null}
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f7-2 ───────────────────────── */

function F72() {
  const run = useMemo(() => runEllipsoid('A', false), [])
  const floor = useMemo(() => f72Floor(), [])
  const G = useMemo(() => f72G(), [])
  const e3 = run[3]
  const bound = -floor * 4
  const actual = -floor / -Math.log(R2_NEUTRAL)
  const radius = 0.12 / G
  const sEps: Sym = [0.12 / 1.5, 0, 0.12 / 2]
  const insetWin: [number, number] = [0.86, 1.14]
  const iterLabelOffset: [number, number][] = [[8, 16], [8, 16], [8, 16], [8, -8]]
  const xs = Array.from({ length: 51 }, (_, i) => i)
  const circ: Sym = [4, 0, 4]
  return (
    <Fig
      id="f7-2"
      number="7.3"
      title="The convergence proof in one picture: a ball of nearly optimal points is trapped while the volume falls on a straight line."
      note="Left: the iterates x(0), x(1), x(2) all have f > 0.12, so the sublevel set S₀.₁₂ (shaded) and the tiny ball B of radius 0.0095 (inset) lie inside E(3). Right: the log-volume falls by 0.2616 per step, faster than the guaranteed 0.25, and cannot pass the floor set by B; the bound line reaches it at k ≈ 42.8."
    >
      <PanelGrid cols={2}>
        <Panel title="geometry: the ellipsoids, S_ε and the ball B">
          <Plane x={[-2.3, 3.3]} y={[-2.3, 3.3]} tickStep={1} axisLabels={['x1', 'x2']} maxHeight={420} label="The initial circle E(0) of radius 2, the ellipse E(3) with center (0.7859, 1.1731) and semi-axes 0.6167 and 2.9588, the iterates x(0) = (0, 0), x(1) = (0.4, 0.5333), x(2) = (0.7904, 0.7837) and x(3), the shaded sublevel set S of f ≤ 0.12 around the optimum (1, 1) with semi-axes 0.2828 and 0.2449, all inside E(3). The ball B of radius 0.0095 around (1, 1) is shown in the magnified inset below.">
            <EllipseLine x={[0, 0]} P={circ} series="lib-c1" width={1.25} />
            <EllipseLine x={e3.x} P={e3.P} series="lib-c1" width={3} />
            <Poly pts={ellipsePts([1, 1], sEps, 100)} series="lib-c3" opacity={0.3} width={1.5} />
            {run.slice(0, 4).map((s, i) => (
              <g key={i}>
                <SDot at={s.x} series="lib-c2" r={4} />
                <PlaneText at={s.x} anchor="start" offset={iterLabelOffset[i]} className="fill-ink text-[11px]">{`x(${i})`}</PlaneText>
              </g>
            ))}
            <StarMark at={[1, 1]} series="lib-c4" r={8} />
            <PlaneText at={[-2.3, -2.3]} anchor="start" offset={[6, -8]} className="fill-ink text-[11px]">E(0): thin; E(3): thick</PlaneText>
          </Plane>
          <p className="mt-3 text-xs text-ink-muted">Inset ×20 around x⋆ = (1, 1): the ball B (radius {dec(radius, 4)}) and the edge of S_ε.</p>
          <Plane x={insetWin} y={insetWin} tickStep={0.1} maxHeight={220} label="Magnified inset, twenty times, around the optimum (1, 1): the tiny ball B of radius 0.0095 filled, inside the larger sublevel set S of f ≤ 0.12.">
            <Poly pts={ellipsePts([1, 1], sEps, 100)} series="lib-c3" opacity={0.3} width={1.5} />
            <Poly pts={Array.from({ length: 60 }, (_, i): V2 => [1 + radius * Math.cos((2 * Math.PI * i) / 60), 1 + radius * Math.sin((2 * Math.PI * i) / 60)])} series="lib-c4" opacity={0.9} width={1.5} />
            <StarMark at={[1, 1]} series="lib-c4" r={6} />
          </Plane>
        </Panel>
        <Panel title="volumes: ln(vol E(k) / vol E(0))">
          <Plane x={[0, 50]} y={[-13, 0.5]} equal={false} bare aspect={0.85} maxHeight={420} label={`Log-volume of the ellipsoids against the iteration k from 0 to 50. Actual: ${dec(Math.log(R2_NEUTRAL), 4)} k (points at integers). Guaranteed bound: −k/4, dashed. The floor ln(vol B / vol E(0)) = ${dec(floor, 3)} is the horizontal line; the actual line reaches it at k = ${dec(actual, 2)} and the bound at k = ${dec(bound, 2)}.`}>
            <TickGrid xTicks={ticks(0, 50, 10, 0)} yTicks={ticks(-12, 0, 4, 0)} xLabel="k" yLabel="ln vol ratio" />
            <HLine y={floor} series="lib-c4" dashed={false} width={2} />
            <PlaneText at={[0, floor]} anchor="start" offset={[8, 16]} series="lib-c4">ln vol B (relative)</PlaneText>
            <VLine x={bound} dotted dashed={false} width={1.5} />
            <PlaneText at={[bound, -6]} anchor="end" offset={[-6, 0]} className="fill-ink text-[11px]">{`2n² ln(RG/ε) = ${dec(bound, 1)}`}</PlaneText>
            <Curve pts={xs.map((k): Pt => [k, -k / 4])} series="lib-c2" width={2} dashed />
            {xs.map((k) => (
              <SDot key={k} at={[k, k * Math.log(R2_NEUTRAL)]} series="lib-c1" r={2.5} />
            ))}
          </Plane>
          <LegendList>
            <LegendItem series="lib-c1">actual: k ln r₂ = −0.2616 k</LegendItem>
            <LegendItem series="lib-c2">guaranteed bound −k/4 (dashed)</LegendItem>
            <LegendItem series="lib-c4">floor ln(vol B / vol E(0)) = {dec(floor, 3)}; the actual line reaches it at k = {dec(actual, 2)}</LegendItem>
          </LegendList>
        </Panel>
      </PanelGrid>
    </Fig>
  )
}

/* ───────────────────────── i7-1 ───────────────────────── */

const P71: Sym = [2, 0.6, 1]
const D71 = { theta: 0, alpha: 0, general: true }
const WIN71: [number, number] = [-2, 2]

function I71() {
  const [theta, setTheta] = useState(D71.theta)
  const [alpha, setAlpha] = useState(D71.alpha)
  const [general, setGeneral] = useState(D71.general)
  const P: Sym = general ? P71 : [1, 0, 1]
  const g = unit(theta)
  const a = Math.round(alpha * 100) / 100
  const upd = ellipsoidUpdate([0, 0], P, g, a)
  const gn = upd.gn
  const h = a * gn
  const lowSkip = a <= -0.5 + 1e-9
  const mode: 'ok' | 'skip' | 'point' | 'empty' = a > 1 + 1e-9 ? 'empty' : Math.abs(a - 1) <= 1e-9 ? 'point' : lowSkip ? 'skip' : 'ok'
  const rim = mode === 'ok' || mode === 'skip' ? rimPoints([0, 0], P, g, a) : null
  const cut = lineInWindow(g, -h, WIN71, WIN71)
  const mid = lineInWindow(g, 0, WIN71, WIN71)
  const ratio = mode === 'ok' ? Math.sqrt(det2(upd.P) / det2(P)) : mode === 'skip' ? 1 : mode === 'point' ? 0 : null
  const formula = mode === 'empty' ? null : r2(a)
  const curve = useMemo(() => sampleFn((v) => r2(v), -0.5, 1, 120), [])
  const reset = () => {
    setTheta(D71.theta)
    setAlpha(D71.alpha)
    setGeneral(D71.general)
  }
  const newAxes = mode === 'ok' ? semiAxes(upd.P) : mode === 'skip' ? semiAxes(P) : null
  const resultEllipse = mode === 'ok' ? upd : mode === 'skip' ? { x: [0, 0] as V2, P } : null
  return (
    <Fig
      id="i7-1"
      number="7.4"
      kind="Interactive"
      title="Explore one ellipsoid update: change the cut direction and depth and watch the new ellipse and its volume ratio."
      note="The old ellipse and the half-plane kept by a cut at depth α (distance of the cut line from the center, as a fraction of the half-width in the direction g). The new ellipse is the smallest containing the kept part; its volume ratio depends only on α: rotate the cut or switch shapes and the ratio does not change."
    >
      <PanelGrid cols={2}>
        <Panel title="old ellipse, cut and new ellipse">
          <Plane x={WIN71} y={WIN71} tickStep={1} axisLabels={['z1', 'z2']} maxHeight={420} label={`The old ellipse centered at the origin, the cut with normal at ${theta} degrees and depth ${dec(a, 2)}, ${mode === 'ok' ? `and the new ellipse centered at (${dec(upd.x[0], 4)}, ${dec(upd.x[1], 4)}) with area ratio ${dec(ratio as number, 4)}` : mode === 'skip' ? 'with no smaller ellipse (the update is skipped)' : mode === 'point' ? 'where the kept set is a single point' : 'where the cut misses the ellipse and the kept set is empty'}.`}>
            {mode !== 'empty' ? <Poly pts={kept([0, 0], P, g, h)} series="lib-c1" opacity={0.2} width={0} /> : null}
            <EllipseLine x={[0, 0]} P={P} series="lib-c1" width={2} />
            {mid ? <PolyLine pts={mid} series="lib-ink" width={1} opacity={0.4} /> : null}
            {cut ? <PolyLine pts={cut} series="lib-c2" width={2.5} dashed /> : null}
            <Arrow from={[0, 0]} to={[0.8 * g[0], 0.8 * g[1]]} series="lib-c2" width={2.5} label="g" labelOffset={[6, -8]} />
            {resultEllipse ? <EllipseLine x={resultEllipse.x} P={resultEllipse.P} series="lib-c3" width={mode === 'skip' ? 2 : 3.25} dashed={mode === 'skip'} /> : null}
            {mode === 'ok' ? <SDot at={upd.x} series="lib-c3" r={4.5} /> : null}
            {mode === 'point' ? <SDot at={upd.tip} series="lib-c3" r={5.5} /> : null}
            {mode === 'ok' || mode === 'point' ? <SDot at={upd.tip} series="lib-c3" r={3.5} /> : null}
            {mode === 'ok' && rim ? rim.map((p, i) => <SDot key={i} at={p} series="lib-c3" r={3.5} />) : null}
            <SDot at={[0, 0]} series="lib-c1" r={3.5} />
          </Plane>
        </Panel>
        <Panel title="volume ratio r₂(α)">
          <Plane x={[-0.6, 1.2]} y={[0, 1.1]} equal={false} bare aspect={0.8} maxHeight={300} label={`The volume ratio r2 of the update as a function of the depth α from −0.5 to 1, falling from 1 to 0, with the bound e^(−1/4) = 0.7788 dashed and the current α = ${dec(a, 2)} marked.`}>
            <TickGrid xTicks={ticks(-0.5, 1, 0.5, 1)} yTicks={ticks(0, 1, 0.25, 2)} xLabel="α" yLabel="ratio" />
            <HLine y={R2_BOUND} series="lib-c2" dashed width={1.5} />
            <PlaneText at={[1.2, R2_BOUND]} anchor="end" offset={[-4, -6]} series="lib-c2">e^(−1/4)</PlaneText>
            <Curve pts={curve} series="lib-c1" width={2.25} />
            {ratio !== null ? <SDot at={[Math.max(-0.6, Math.min(1.2, a)), ratio]} series="lib-c3" r={5.5} /> : null}
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">old ellipse; shaded: the kept part; the thin grey line through the centre is parallel to the cut, so depth is visible</LegendItem>
        <LegendItem series="lib-c2">cut line (dashed) and the normal g from the old centre</LegendItem>
        <LegendItem series="lib-c3">new ellipse (thick), its centre and the tip and rim points it touches</LegendItem>
      </LegendList>
      <div className="mt-6 space-y-6">
        <ControlGrid max={2}>
          <NumField label="Cut direction θ" value={theta} min={0} max={360} step={1} unit="degrees" onChange={setTheta} format={(v) => String(Math.round(v))} />
          <NumField label="Depth α" value={alpha} min={-0.6} max={1.2} step={0.01} onChange={(v) => setAlpha(Math.round(v * 100) / 100)} format={(v) => dec(v, 2)} />
        </ControlGrid>
        <ButtonRow label="Shape">
          <ActionButton pressed={general} onClick={() => setGeneral(!general)}>Show general shape</ActionButton>
          <ResetButton onClick={reset} />
        </ButtonRow>
      </div>
      <Lines>
        <p>α = {dec(a, 2)}; h = α√(gᵀPg) = {dec(h, 4)}</p>
        {mode === 'ok' ? (
          <>
            <p>new center x+ = ({dec(upd.x[0], 4)}, {dec(upd.x[1], 4)})</p>
            <p>P+ = [[{dec(upd.P[0], 4)}, {dec(upd.P[1], 4)}], [{dec(upd.P[1], 4)}, {dec(upd.P[2], 4)}]]</p>
          </>
        ) : null}
        {newAxes ? <p>semi-axes of the new ellipse: {dec(newAxes[0], 4)} and {dec(newAxes[1], 4)}</p> : null}
        <p>volume ratio √(det P+/det P) = {ratio === null ? '—' : dec(ratio, 4)}; formula r₂(α) = {formula === null ? '—' : dec(formula, 4)}; neutral cut ratio {dec(R2_NEUTRAL, 4)}; bound e^(−1/4) = {dec(R2_BOUND, 4)}</p>
        {mode === 'skip' ? <p className="font-semibold">α ≤ −1/n: no smaller ellipsoid exists; the update is skipped (ratio 1)</p> : null}
        {mode === 'point' ? <p className="font-semibold">α = 1: the kept set is one point; the ellipsoid degenerates</p> : null}
        {mode === 'empty' ? <p className="font-semibold">α &gt; 1: the cut misses the ellipsoid; the kept set is empty (infeasibility certificate)</p> : null}
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f7-3 ───────────────────────── */

const curvePts = (c: number[]): Pt[] => c.map((v, i): Pt => [i < 300 ? i * F73_STEP : 2999, v > 0 ? Math.max(Math.log10(v), -4) : -4])
const marks = (hits: readonly number[], vals: number[]): Pt[] => hits.map((k, i): Pt => [k, Math.log10(vals[i])])

function F73() {
  const basic = useMemo(() => curvePts(F73_BASIC), [])
  const deep = useMemo(() => curvePts(F73_DEEP), [])
  const boxc = useMemo(() => curvePts(F73_BOX), [])
  return (
    <Fig
      id="f7-3"
      number="7.5"
      title="On a 20-variable piecewise-linear problem the ellipsoid method is slow but steady, and deep cuts help only a little."
      evidence={['SYNTHESIS']}
      note="Best objective gap versus iteration for n = 20, m = 100 (our random data, seed 3). Each extra digit costs on the order of a thousand iterations; deep cuts reach 10⁻³ at k = 2157 instead of 2531, and the box-constrained problem takes 2800."
    >
      <LogPlot x={[0, 3000]} yExp={[-4, 1]} xTicks={ticks(0, 3000, 500, 0)} xLabel="k" yLabel="f_best − f⋆" aspect={0.62} maxHeight={420} label="Log-scale best objective gap f_best minus f star against the iteration k from 0 to 3000 for three runs: neutral cuts crossing 0.1, 0.01 and 0.001 at k = 90, 934 and 2531; deep objective cuts at 90, 641 and 2157; and the box-constrained problem at 172, 1323 and 2800.">
        {[-1, -2, -3].map((e) => (
          <HLine key={e} y={e} width={1} dashed />
        ))}
        <Curve pts={boxc} series="lib-c3" width={2} />
        <Curve pts={basic} series="lib-c1" width={2} />
        <Curve pts={deep} series="lib-c2" width={2} />
        {marks(F73_HITS_BOX, F73_HITVAL_BOX).map((p, i) => <SDot key={`c${i}`} at={p} series="lib-c3" r={4} />)}
        {marks(F73_HITS_BASIC, F73_HITVAL_BASIC).map((p, i) => <SDot key={`a${i}`} at={p} series="lib-c1" r={4} />)}
        {marks(F73_HITS_DEEP, F73_HITVAL_DEEP).map((p, i) => <SDot key={`b${i}`} at={p} series="lib-c2" r={4} />)}
      </LogPlot>
      <LegendList>
        <LegendItem series="lib-c1">neutral cuts: first reach 10⁻¹, 10⁻², 10⁻³ at k = {F73_HITS_BASIC.join(', ')}</LegendItem>
        <LegendItem series="lib-c2">deep objective cuts: k = {F73_HITS_DEEP.join(', ')}</LegendItem>
        <LegendItem series="lib-c3">box-constrained (|xᵢ| ≤ 0.1): k = {F73_HITS_BOX.join(', ')}</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f7-4 ───────────────────────── */

const TRUE_DIR = 70

function F74() {
  const qs = useMemo(() => bisectionQueries(TRUE_DIR), [])
  const wTrue = unit(TRUE_DIR)
  return (
    <Fig
      id="f7-4"
      number="7.6"
      title="Querying the point orthogonal to the center direction halves the version space whatever the label."
      note="Each panel shows the sector of classifier directions consistent with the labels so far (darker) and before the latest query (lighter). The queried point is orthogonal to the center direction, so its decision boundary passes through the center and the label, whichever it is, removes exactly half the sector."
    >
      <PanelGrid cols={2}>
        {qs.map((q, i) => {
          const size = q.next.to - q.next.from
          const qd = unit(q.query)
          return (
            <Panel key={i} title={`query ${i + 1}: arc ${sig(size, 4).replace(/\.?0+$/, '')}°`}>
              <Plane x={[-1.2, 1.2]} y={[-1.2, 1.2]} tickStep={0.5} axisLabels={['w1', 'w2']} maxHeight={300} label={`Query ${i + 1}: the unit disk of classifier directions. The sector from ${q.prev.from}° to ${q.prev.to}° before the query is drawn light, and the sector from ${q.next.from}° to ${q.next.to}° (arc ${size}°) after the label ${q.label > 0 ? '+1' : '−1'} is drawn dark. The queried point lies in direction ${q.query}°, its decision boundary runs along ${q.center}°, and the true direction is 70°.`}>
                <Poly pts={sectorPts(q.prev.from, q.prev.to)} series="lib-c1" opacity={0.15} width={0} />
                <Poly pts={sectorPts(q.next.from, q.next.to)} series="lib-c1" opacity={0.4} width={0} />
                <Poly pts={sectorPts(0, 360, 120).slice(1)} series="lib-ink" opacity={0} width={1} />
                <CLine p={[0, 0]} d={unit(q.center)} series="lib-c2" width={2} dash="6 5" />
                <Arrow from={[0, 0]} to={wTrue} series="lib-c4" width={2.5} label="w" labelOffset={[8, 2]} />
                <Arrow from={[0, 0]} to={qd} series="lib-c3" width={2.5} label={q.label > 0 ? '+1' : '−1'} labelOffset={[qd[0] < 0 ? -28 : 8, qd[1] > 0.5 ? -6 : 14]} />
              </Plane>
            </Panel>
          )
        })}
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">sector of classifier directions before (light) and after (dark) the label</LegendItem>
        <LegendItem series="lib-c2">dashed line: decision boundary of the queried point, along the previous center direction</LegendItem>
        <LegendItem series="lib-c3">arrow: direction of the queried point, with its label</LegendItem>
        <LegendItem series="lib-c4">arrow w: the true classifier direction, 70°</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f7-5 ───────────────────────── */

const LABELS_MARK = [10, 25, 50, 100]

function F75() {
  const act: Pt[] = F75_ACTIVE.map((e, i): Pt => [i + 1, e])
  const pas: Pt[] = F75_RANDOM.map((e, i): Pt => [i + 1, e])
  const firstActive = F75_ACTIVE.findIndex((e) => e <= 15) + 1
  const firstPassive = F75_RANDOM.findIndex((e) => e <= 15) + 1
  return (
    <Fig
      id="f7-5"
      number="7.7"
      title="Active querying with an ellipsoid version space learns a 10-dimensional classifier much faster than random labeling."
      evidence={['SYNTHESIS']}
      note="Angle between the ellipsoid center and the true classifier as labels are acquired, for a pool of 2000 points in R¹⁰. The active rule reaches 15° after 35 labels, random labeling after 88; most random labels confirm confident predictions and cannot shrink the version space."
    >
      <Plane x={[0, 106]} y={[0, 95]} equal={false} bare aspect={0.62} maxHeight={420} label={`Angle error in degrees against the number of labels from 1 to 100. Active querying: ${LABELS_MARK.map((n) => `${dec(F75_ACTIVE[n - 1], 1)}° at ${n}`).join(', ')}. Random order: ${LABELS_MARK.map((n) => `${dec(F75_RANDOM[n - 1], 1)}° at ${n}`).join(', ')}. The active curve first reaches 15° at ${firstActive} labels, the random one at ${firstPassive}.`}>
        <TickGrid xTicks={ticks(0, 100, 20, 0)} yTicks={ticks(0, 90, 15, 0)} xLabel="labels" yLabel="angle error (degrees)" />
        <HLine y={15} dashed width={1.25} />
        <VLine x={firstActive} from={0} to={15} dashed width={1.25} />
        <VLine x={firstPassive} from={0} to={15} dashed width={1.25} />
        <PlaneText at={[firstActive, 0]} anchor="end" offset={[-4, -6]} className="fill-ink text-[11px]">{String(firstActive)}</PlaneText>
        <PlaneText at={[firstPassive, 0]} anchor="start" offset={[4, -6]} className="fill-ink text-[11px]">{String(firstPassive)}</PlaneText>
        <Curve pts={pas} series="lib-c2" width={2.25} />
        <Curve pts={act} series="lib-c1" width={2.25} />
        {LABELS_MARK.map((n) => (
          <g key={n}>
            <SDot at={[n, F75_RANDOM[n - 1]]} series="lib-c2" r={4} />
            <SDot at={[n, F75_ACTIVE[n - 1]]} series="lib-c1" r={4} />
            <PlaneText at={[n, F75_RANDOM[n - 1]]} anchor={n === 100 ? 'end' : 'middle'} offset={[n === 100 ? -6 : 0, -9]} series="lib-c2">{dec(F75_RANDOM[n - 1], 1)}°</PlaneText>
            <PlaneText at={[n, F75_ACTIVE[n - 1]]} anchor={n === 100 ? 'end' : 'middle'} offset={[n === 100 ? -6 : 0, 18]} series="lib-c1">{dec(F75_ACTIVE[n - 1], 1)}°</PlaneText>
          </g>
        ))}
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">active (smallest margin)</LegendItem>
        <LegendItem series="lib-c2">passive (random order)</LegendItem>
      </LegendList>
      <p className="mt-3 text-sm text-ink-muted">passive: {F75_RANDOM_SKIPPED} of 100 labels gave no update. Dashed guides: 15°, reached after {firstActive} (active) and {firstPassive} (passive) labels.</p>
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch07Visual({ id }: { id: string }) {
  switch (id) {
    case 'f7-1':
      return <F71 />
    case 'i7-2':
      return <I72 />
    case 'f7-2':
      return <F72 />
    case 'i7-1':
      return <I71 />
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

