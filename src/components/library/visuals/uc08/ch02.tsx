import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, niceTicks } from '@/components/long-form/chart-kit'
import { AngleArc, ButtonRow, DragPoint, LegendItem, ParamPlot, Plane, PlaneText, Poly, PolyLine, Ring, StrictSliderField, fmtTrim, type Vec2 } from '@/components/library/viz-kit'
import { Curve, HLine, TickGrid, type Pt } from '@/components/library/plot-kit'
import { CLine, Fig, Guide, LegendList, Lines, LogPlot, Panel, PanelGrid, PointFields, SDot, Segments, SegToggle, StarMark, ticks } from './shared'
import {
  F21,
  F22_PSTAR,
  I21_DEFAULTS,
  I21_G,
  I21_LEVELS,
  I21_REGIME_TEXT,
  I22_DEFAULTS,
  I22_DIVERGED,
  f21Numbers,
  f22Run,
  f23F0,
  f23Gap,
  f23Run,
  f24Run,
  halfPlaneInBox,
  i21Regime,
  i21Run,
  i22Eigen,
  i22Run,
  i22Verdict,
  type I21Rule,
} from './math-ch02'
import { dec, decimateLog, logClamp, logTicks, sci } from './math-shared'

const circlePts = (c: Vec2, r: number, n = 120): Vec2[] => Array.from({ length: n }, (_, i) => [c[0] + r * Math.cos((2 * Math.PI * i) / n), c[1] + r * Math.sin((2 * Math.PI * i) / n)] as Vec2)
const pt4 = (p: Vec2) => `(${dec(p[0], 4)}, ${dec(p[1], 4)})`
const closedSegs = (pts: Vec2[]): [Vec2, Vec2][] => pts.map((p, i) => [p, pts[(i + 1) % pts.length]] as [Vec2, Vec2])

/* ───────────────────────── f2-1 ───────────────────────── */

function F21Fig() {
  const n = f21Numbers()
  const { z, x } = F21
  const p = n.proj
  const win = { x: [-1.6, 2.6] as [number, number], y: [-1.4, 2] as [number, number] }
  const wash = halfPlaneInBox([0.8, 0.6], 1, win.x, win.y)
  const dirZ = Math.atan2(z[1] - p[1], z[0] - p[0])
  const dirX = Math.atan2(x[1] - p[1], x[0] - p[0])
  let sweep = dirX - dirZ
  while (sweep > Math.PI) sweep -= 2 * Math.PI
  while (sweep < -Math.PI) sweep += 2 * Math.PI
  const mid = (a: Vec2, b: Vec2): Vec2 => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
  return (
    <Fig
      id="f2-1"
      number="2.1"
      title="Projection onto a convex set never moves a point farther from anything in the set."
      note="The disk is the feasible set C. Projecting z to its nearest point Π(z) cuts the distance to the feasible point x from 3.47 to 1.98. The whole disk lies on the far side of the dashed line through Π(z), which is the obtuse-angle condition of Theorem 2.1."
    >
      <Plane
        x={win.x}
        y={win.y}
        tickStep={0.5}
        axisLabels={['x1', 'x2']}
        maxHeight={520}
        label={`The unit disk C, the point z = (2, 1.5), its projection Π(z) = (0.8, 0.6) and the point x = (−0.6, −0.8) in C. The dashed tangent line through Π(z) is perpendicular to z − Π(z); the whole disk and x lie on its far side, the angle at Π(z) between the directions to z and to x is at least 90 degrees. The distance from z to x is ${dec(n.distZX, 2)} and from Π(z) to x it is ${dec(n.distPX, 2)}.`}
      >
        <Poly pts={wash} series="lib-c2" opacity={0.08} width={0} />
        <Poly pts={circlePts([0, 0], 1)} series="lib-c1" opacity={0.2} width={2} />
        <CLine p={p} d={[-0.6, 0.8]} dash="6 5" width={1.5} opacity={0.7} />
        <PolyLine pts={[z, p]} series="lib-c2" width={2.25} />
        <PolyLine pts={[z, x]} series="lib-c2" width={1.75} dashed />
        <PolyLine pts={[p, x]} series="lib-c3" width={2.5} />
        <AngleArc at={p} from={dirZ} sweep={sweep} r={0.3} series="lib-c3" width={1.75} arrow={false} />
        <PlaneText at={[p[0] + 0.3 * Math.cos(dirZ + sweep / 2), p[1] + 0.3 * Math.sin(dirZ + sweep / 2)]} anchor="start" offset={[8, 14]} className="fill-ink text-[12px]">≥ 90°</PlaneText>
        <PlaneText at={mid(z, x)} anchor="start" offset={[8, 18]} series="lib-c2">{dec(n.distZX, 2)}</PlaneText>
        <PlaneText at={mid(p, x)} anchor="end" offset={[-8, 14]} series="lib-c3">{dec(n.distPX, 2)}</PlaneText>
        <SDot at={z} series="lib-c2" r={5.5} />
        <PlaneText at={z} anchor="start" offset={[9, -8]} className="fill-ink text-[13px]">z</PlaneText>
        <SDot at={p} series="lib-c3" r={5.5} />
        <PlaneText at={p} anchor="start" offset={[9, -12]} className="fill-ink text-[13px]">Π(z)</PlaneText>
        <SDot at={x} series="lib-c4" r={5.5} />
        <PlaneText at={x} anchor="end" offset={[-9, 16]} className="fill-ink text-[13px]">x ∈ C</PlaneText>
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">set C: the unit disk</LegendItem>
        <LegendItem series="lib-c2">z = (2, 1.5); solid: z → Π(z), length 1.5; dashed: z → x, length {dec(n.distZX, 2)}</LegendItem>
        <LegendItem series="lib-c3">Π(z) = (0.8, 0.6); solid: Π(z) → x, length {dec(n.distPX, 2)}; the arc at Π(z) marks the angle between the directions to z and to x, at least 90°</LegendItem>
        <LegendItem series="lib-c4">x = (−0.6, −0.8) in C; (z − Π(z))ᵀ(x − Π(z)) = {dec(n.inner, 2)}</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i2-1 ───────────────────────── */

const D21 = I21_DEFAULTS
const RULES21: { value: I21Rule; label: string }[] = [
  { value: 'const', label: 'constant' },
  { value: 'inv', label: 'α0/k' },
  { value: 'sqrt', label: 'α0/√k' },
]

function I21() {
  const [r, setR] = useState(D21.r)
  const [rule, setRule] = useState<I21Rule>(D21.rule)
  const [alpha0, setAlpha0] = useState(D21.alpha0)
  const [K, setK] = useState(D21.K)
  const [start, setStart] = useState<Vec2>(D21.start)
  const reset = () => {
    setR(D21.r)
    setRule(D21.rule)
    setAlpha0(D21.alpha0)
    setK(D21.K)
    setStart(D21.start)
  }
  const run = useMemo(() => i21Run(r, alpha0, rule, K, start), [r, alpha0, rule, K, start])
  const regime = i21Regime(r)
  const FLOOR = 1e-12
  const gapK = run.gap[K - 1]
  const gapZero = gapK <= FLOOR
  const gapPts: Pt[] = run.gap.map((g, i) => [i + 1, logClamp(g, FLOOR).y])
  const boundPts: Pt[] = run.bound.map((b, i) => [i + 1, b > 0 && Number.isFinite(b) ? Math.log10(b) : NaN])
  const firstFloor = run.gap.findIndex((g) => g <= FLOOR)
  const xT = niceTicks(1, K, 5).map((v) => ({ v, label: String(v) }))
  const diamonds = useMemo(
    () =>
      I21_LEVELS.map((L) => closedSegs([[2 + L, 2], [2, 2 + L / 2], [2 - L, 2], [2, 2 - L / 2]])),
    [],
  )
  const xK = run.xs[K - 1]
  return (
    <Fig
      id="i2-1"
      number="2.2"
      kind="Interactive"
      title="Projected subgradient method on a disk of adjustable radius."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note="Grey curves are level sets of f; the shaded disk is the feasible set. Change the radius to move the optimum from a smooth boundary point to a kink, and compare the record value with the guarantee of Theorem 2.3."
    >
      <PanelGrid cols={2}>
        <Panel title="Level sets, disk and iterates">
          <Plane
            x={[-3.6, 3.6]}
            y={[-3.6, 3.6]}
            tickStep={1}
            axisLabels={['x1', 'x2']}
            maxHeight={520}
            label={`Level sets of f(x) = |x1 − 2| + 2|x2 − 2|, the feasible disk of radius ${fmtTrim(r, 2)} and ${K} projected-subgradient iterates from (${fmtTrim(start[0], 2)}, ${fmtTrim(start[1], 2)}). The optimum on the disk is (${dec(run.xstar[0], 4)}, ${dec(run.xstar[1], 4)}) with value ${dec(run.fstar, 4)}; the last iterate is ${pt4(xK)}.`}
          >
            {diamonds.map((segs, i) => (
              <Segments key={i} segs={segs} muted width={1} opacity={0.7} />
            ))}
            <Poly pts={circlePts([0, 0], r)} series="lib-c1" opacity={0.15} width={2} />
            <Guide a={[2, -3.6]} b={[2, 3.6]} />
            <Guide a={[-3.6, 2]} b={[3.6, 2]} />
            <Ring at={[2, 2]} series="lib-ink" r={6} width={1.75} />
            {run.trials.map((t, i) =>
              run.moved[i] ? (
                <g key={`t${i}`}>
                  <PolyLine pts={[t, run.xs[i + 1]]} series="lib-c4" width={1} dashed opacity={0.8} />
                  <Ring at={t} series="lib-c4" r={3.5} width={1.25} />
                </g>
              ) : null,
            )}
            <PolyLine pts={run.xs} series="lib-c2" width={1.5} />
            {run.xs.map((p, i) => (
              <SDot key={i} at={p} series="lib-c2" r={i === 0 || i === K - 1 ? 4 : 2.4} />
            ))}
            <StarMark at={run.xstar} series="lib-c3" r={9} />
            <DragPoint at={start} onChange={setStart} label="Start point x1" series="lib-c2" snap={0.05} step={0.05} shiftFactor={10} />
          </Plane>
        </Panel>
        <Panel title="Record gap f_best − f⋆ (log scale) and the Theorem 2.3 bound">
          <LogPlot
            x={[1, K]}
            yExp={[-12, 1]}
            yStep={2}
            xTicks={xT}
            xLabel="iteration k"
            yLabel="gap"
            aspect={0.95}
            maxHeight={420}
            label={`Record gap f_best minus f star against iteration k on a log scale from 10 to the power −12 up to 10, with the bound of Theorem 2.3 dashed. After ${K} iterations the gap is ${gapZero ? '0 to machine precision' : sci(gapK, 3)}.`}
          >
            <Curve pts={boundPts} series="lib-c3" width={1.75} dashed />
            <Curve pts={gapPts} series="lib-c2" width={2.25} />
            {firstFloor >= 0 ? <Ring at={[firstFloor + 1, Math.log10(FLOOR)]} series="lib-c2" r={5} /> : null}
          </LogPlot>
          <LegendList>
            <LegendItem series="lib-c2">gap f_best^(k) − f⋆ (drawn at the floor 10⁻¹² when it is 0)</LegendItem>
            <LegendItem series="lib-c3">bound (R² + G² Σ αᵢ²) / (2 Σ αᵢ) of Theorem 2.3 (dashed)</LegendItem>
          </LegendList>
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">feasible disk C_r; dotted lines: the kinks x1 = 2 and x2 = 2; hollow ring: the unconstrained minimizer (2, 2)</LegendItem>
        <LegendItem series="lib-c2">iterates, joined by a polyline; hollow c4 dots: the unprojected trial points x − αg, joined to their projections by thin dashed segments whenever the projection moved them</LegendItem>
        <LegendItem series="lib-c3">star: the constrained optimum x⋆</LegendItem>
      </LegendList>
      <div className="mt-6 space-y-6">
        <SegToggle label="Step rule" value={rule} onChange={(v) => setRule(v as I21Rule)} options={RULES21} />
        <ControlGrid max={2}>
          <StrictSliderField name="Radius r" label="Radius r" value={r} min={0.5} max={3.5} step={0.01} onChange={setR} format={(v) => fmtTrim(v, 2)} />
          <StrictSliderField name="Step scale α0" label="Step scale α0" value={alpha0} min={0.01} max={1} step={0.01} onChange={setAlpha0} format={(v) => fmtTrim(v, 2)} />
          <StrictSliderField name="Iterations K" label="Iterations K" value={K} min={5} max={500} step={1} onChange={setK} format={(v) => String(v)} />
          <PointFields name="Start x^(1)" value={start} onChange={setStart} x={[-3.6, 3.6]} y={[-3.6, 3.6]} labels={['x1', 'x2']} />
        </ControlGrid>
        <ButtonRow label="Reset">
          <ResetButton onClick={reset} />
        </ButtonRow>
      </div>
      <Lines>
        <p>x^({K}) = {pt4(xK)}</p>
        <p>f(x^({K})) = {dec(run.f[K - 1], 4)}; f_best^({K}) = {dec(run.fBest[K - 1], 4)}</p>
        <p>f⋆ = {dec(run.fstar, 4)}</p>
        <p>f_best^({K}) − f⋆ = {gapZero ? '0 (to machine precision)' : sci(gapK, 3)}</p>
        <p>R = {dec(run.R, 4)}; G = √5 = {dec(I21_G, 4)}; bound = {dec(run.bound[K - 1], 4)}</p>
        <p className="font-semibold">{I21_REGIME_TEXT[regime]}</p>
        {run.startProjected ? <p>start projected onto the disk</p> : null}
        {run.zeroGradAt !== null ? <p>exact hit of the kink: sign(0) = 0 gives g = 0 (from k = {run.zeroGradAt}; the iteration stops there)</p> : null}
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f2-2 ───────────────────────── */

function F22() {
  const run = useMemo(() => f22Run(30), [])
  const ks = Array.from({ length: 30 }, (_, i) => i + 1)
  const lowerPts: Vec2[] = ks.map((k, i) => [k, run.lower[i]])
  const upperPts: Vec2[] = ks.map((k, i) => [k, run.upper[i]])
  const band: Vec2[] = [...lowerPts, ...upperPts.slice().reverse()]
  const lamPts: Vec2[] = ks.map((k, i) => [k, run.lambda1[i]])
  return (
    <Fig
      id="f2-2"
      number="2.3"
      title="Dual values and feasible primal values bracket the optimal value from both sides."
      note="Lower curve: dual values (lower bounds); upper curve: objective at the clipped primal iterate (upper bounds). The true optimum −3 always lies in the shaded interval, which shrinks to width about 0.0002 by k = 15."
    >
      <Panel title="Certificate interval">
        <Plane
          x={[0, 31]}
          y={[-4.5, -1.8]}
          equal={false}
          bare
          aspect={0.62}
          maxHeight={420}
          label="Dual lower bounds g of lambda k and primal upper bounds f0 of the clipped iterate against k from 1 to 30. The lower curve rises from −4.3333 and the upper curve falls from −2.5556; both converge to the optimal value −3, which is inside the shaded certificate interval; at k = 15 the interval has width about 0.0002."
        >
          <TickGrid xTicks={ticks(0, 30, 5, 0)} yTicks={ticks(-4.5, -2, 0.5, 1)} xLabel="iteration k" yLabel="bound" />
          <Poly pts={band} series="lib-c3" opacity={0.15} width={0} />
          <HLine y={F22_PSTAR} dashed width={1.25} />
          <PlaneText at={[30.8, F22_PSTAR]} anchor="end" offset={[0, -6]} className="fill-ink-muted text-[12px]">p⋆ = −3</PlaneText>
          <PolyLine pts={lowerPts} series="lib-c1" width={2} />
          <PolyLine pts={upperPts} series="lib-c2" width={2} />
          {lowerPts.map((p, i) => (
            <SDot key={`l${i}`} at={p} series="lib-c1" r={2.8} />
          ))}
          {upperPts.map((p, i) => (
            <SDot key={`u${i}`} at={p} series="lib-c2" r={2.8} />
          ))}
          <PlaneText at={[18, -3.5]} anchor="start" series="lib-c3">certificate interval</PlaneText>
        </Plane>
        <LegendList>
          <LegendItem series="lib-c1">lower bound g(λ^(k)), the dual value</LegendItem>
          <LegendItem series="lib-c2">upper bound f0(x̃^(k)), the objective at the clipped primal iterate</LegendItem>
          <LegendItem series="lib-c3">shaded band between them: the certificate interval; the dashed line is p⋆ = −3</LegendItem>
        </LegendList>
      </Panel>
      <Panel title="Inset: the multiplier λ1 and its overshoot">
        <Plane
          x={[0, 31]}
          y={[0, 2.5]}
          equal={false}
          bare
          aspect={0.3}
          maxHeight={220}
          label="The first multiplier of the dual method against k: it overshoots to 2.2222 at k = 2 and settles at the optimal value 1, drawn as a dashed line."
        >
          <TickGrid xTicks={ticks(0, 30, 5, 0)} yTicks={ticks(0, 2.5, 0.5, 1)} xLabel="k" yLabel="λ1" />
          <HLine y={1} dashed width={1.25} />
          <PolyLine pts={lamPts} series="lib-c4" width={2} />
          {lamPts.slice(0, 12).map((p, i) => (
            <SDot key={i} at={p} series="lib-c4" r={2.8} />
          ))}
          <PlaneText at={[2, run.lambda1[1]]} anchor="start" offset={[8, -4]} className="fill-ink text-[12px]">{dec(run.lambda1[1], 4)} at k = 2</PlaneText>
          <PlaneText at={[30.8, 1]} anchor="end" offset={[0, 16]} className="fill-ink-muted text-[12px]">λ1⋆ = 1</PlaneText>
        </Plane>
      </Panel>
    </Fig>
  )
}

/* ───────────────────────── f2-3 ───────────────────────── */

function F23() {
  const run = useMemo(() => f23Run(60), [])
  const gap = useMemo(() => f23Gap(10000), [])
  const insetCurve = useMemo(() => decimateLog(gap), [gap])
  const diamonds = [2, 2.5, 3, 4].map((L) => closedSegs([[2 + L, 2], [2, 2 + L], [2 - L, 2], [2, 2 - L]]))
  return (
    <Fig
      id="f2-3"
      number="2.4"
      title="The constrained subgradient method zigzags along the constraint towards the optimum."
      note="Shaded: feasible region; dots: iterates (hollow = infeasible). Each solid jump along (1, 1) is an optimality step and each dashed jump back is a Polyak feasibility step; together they slide along the line towards x⋆ = (2, 0). The inset shows the feasible record value approaching f⋆ = 2."
    >
      <Plane
        x={[-0.2, 2.4]}
        y={[-0.3, 1.2]}
        tickStep={0.2}
        axisLabels={['x1', 'x2']}
        maxHeight={460}
        label="The feasible half-plane x1 + 2 x2 ≤ 2 shaded, level sets of f0 = |x1 − 2| + |x2 − 2| at 2, 2.5, 3 and 4, and the first 60 iterates from (0, 0): optimality steps (solid) alternate with Polyak feasibility steps (dashed) and slide along the line x1 + 2 x2 = 2 towards the optimum (2, 0). Infeasible iterates are hollow dots."
      >
        {diamonds.map((segs, i) => (
          <Segments key={i} segs={segs} muted width={1} opacity={0.7} />
        ))}
        <Poly pts={[[-0.2, -0.3], [2.4, -0.3], [2.4, -0.2], [-0.2, 1.1]]} series="lib-c1" opacity={0.15} width={0} />
        <CLine p={[2, 0]} d={[-2, 1]} series="lib-c1" width={2} />
        {run.slice(0, -1).map((s, i) => (
          <PolyLine key={i} pts={[s.x, run[i + 1].x]} series="lib-c2" width={1.1} dashed={s.kind === 'f'} opacity={0.9} />
        ))}
        {run.map((s, i) => (
          <SDot key={i} at={s.x} series={s.feasible ? 'lib-c2' : 'lib-c4'} r={s.feasible ? 3.2 : 3.8} ring={!s.feasible} />
        ))}
        <StarMark at={[2, 0]} series="lib-c3" r={9} />
        <PlaneText at={[1, 1]} anchor="start" offset={[8, -6]} className="fill-ink text-[12px]">x^(2) = (1, 1)</PlaneText>
        <PlaneText at={[2, 0]} anchor="end" offset={[-10, -10]} className="fill-ink text-[12px]">x⋆ = (2, 0)</PlaneText>
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">feasible half-plane x1 + 2 x2 ≤ 2 (boundary solid); grey diamonds: level sets f0 = 2, 2.5, 3, 4 centred at (2, 2)</LegendItem>
        <LegendItem series="lib-c2">filled dots: feasible iterates; solid segments: optimality steps; dashed segments: feasibility steps</LegendItem>
        <LegendItem series="lib-c4">hollow dots: infeasible iterates. x^(2) = (1, 1) has f0 = 2 but is infeasible, so it is not counted in the record value</LegendItem>
        <LegendItem series="lib-c3">star: the optimum x⋆ = (2, 0), f⋆ = 2</LegendItem>
      </LegendList>
      <Panel title="Inset: feasible record gap f_best − f⋆ (log-log)">
        <LogPlot
          x={[0, 4]}
          yExp={[-9, 1]}
          yStep={2}
          xLogTicks
          xLabel="iteration k"
          yLabel="gap"
          aspect={0.5}
          maxHeight={300}
          label="Log-log plot of the feasible record gap f_best minus f star for k from 1 to 10000: 0.4648 at k = 10, 0.2145 at k = 100, 1.0e-4 at k = 1000 and 2.4e-8 at k = 10000; f_best at k = 1 is 4."
        >
          <Curve pts={insetCurve} series="lib-c2" width={2} />
        </LogPlot>
        <Lines>
          <p>f_best^(1) = {f23F0([0, 0])} (the start (0, 0) is feasible); gap 0.4648 at k = 10, 0.2145 at k = 100, 1.0×10⁻⁴ at k = 1000, 2.4×10⁻⁸ at k = 10⁴.</p>
        </Lines>
      </Panel>
    </Fig>
  )
}

/* ───────────────────────── i2-2 ───────────────────────── */

const D22 = I22_DEFAULTS

function I22() {
  const [alpha, setAlpha] = useState(D22.alpha)
  const [rho, setRho] = useState(D22.rho)
  const [start, setStart] = useState<Vec2>(D22.start)
  const [K, setK] = useState(D22.K)
  const reset = () => {
    setAlpha(D22.alpha)
    setRho(D22.rho)
    setStart(D22.start)
    setK(D22.K)
  }
  const eig = useMemo(() => i22Eigen(alpha, rho), [alpha, rho])
  const run = useMemo(() => i22Run(alpha, rho, start, K), [alpha, rho, start, K])
  const verdict = i22Verdict(eig.radius)
  const last = run.pts[run.pts.length - 1]
  const lastN2 = run.norm2[run.norm2.length - 1]
  const startR = Math.hypot(start[0], start[1])
  const atSolution = startR === 0
  const FLOOR = 1e-16
  const logPts: Pt[] = run.norm2.map((v, i) => [i, logClamp(v, FLOOR).y])
  const finite = logPts.map((p) => p[1])
  const lo = Math.floor(Math.min(...finite, 0))
  const hi = Math.max(lo + 1, Math.ceil(Math.max(...finite, 0.5)))
  const n0 = run.norm2[0]
  const refPts: Pt[] = n0 > 0 ? [[0, Math.log10(n0)], [K, Math.log10(n0) + K * Math.log10(Math.max(eig.radius * eig.radius, 1e-300))]] : []
  const fmtMu = (re: number, im: number) => (Math.abs(im) < 1e-12 ? dec(re, 4) : `${dec(re, 4)} ${im < 0 ? '−' : '+'} ${dec(Math.abs(im), 4)}i`)
  const xT = niceTicks(0, K, 5).map((v) => ({ v, label: String(v) }))
  return (
    <Fig
      id="i2-2"
      number="2.5"
      kind="Interactive"
      title="The augmentation parameter decides whether the primal-dual iteration spirals in or out."
      note="Each dot is one primal-dual step in shifted coordinates, so the solution is the origin. Slide ρ to zero and the spiral turns outwards; for complex eigenvalues it turns inwards exactly when α < ρ."
    >
      <PanelGrid cols={2}>
        <Panel title="Phase plane (u, w)">
          <Plane
            x={[-3, 3]}
            y={[-3, 3]}
            tickStep={1}
            axisLabels={['u', 'w']}
            maxHeight={460}
            label={`Phase plane of the shifted primal-dual iteration (u, w) = (x − 1, ν + 1) with α = ${fmtTrim(alpha, 2)} and ρ = ${fmtTrim(rho, 2)}: ${run.steps} steps from (${fmtTrim(start[0], 2)}, ${fmtTrim(start[1], 2)}). The solution is the origin; the spectral radius is ${dec(eig.radius, 4)}, so the iteration ${verdict === 'contracts' ? 'spirals in' : verdict === 'expands' ? 'spirals out' : 'neither shrinks nor grows'}.`}
          >
            {startR > 0 ? <ParamPlot p={(t) => [startR * Math.cos(t), startR * Math.sin(t)]} t={[0, 2 * Math.PI]} muted dashed width={1.25} samples={120} /> : null}
            {run.pts.slice(0, -1).map((p, i) => (
              <PolyLine key={i} pts={[p, run.pts[i + 1]]} series="lib-c2" width={1.5} opacity={1 - 0.75 * (i / Math.max(1, run.pts.length - 1))} />
            ))}
            {run.pts.map((p, i) => (
              <g key={i} opacity={1 - 0.75 * (i / Math.max(1, run.pts.length - 1))}>
                <SDot at={p} series="lib-c2" r={i === 0 ? 4.5 : 2.8} />
              </g>
            ))}
            <StarMark at={[0, 0]} series="lib-c3" r={9} />
            <PlaneText at={[0, 0]} anchor="start" offset={[11, 18]} className="fill-ink text-[12px]">solution</PlaneText>
            <DragPoint at={start} onChange={setStart} label="Start point (u, w)" series="lib-c2" snap={0.05} step={0.05} shiftFactor={10} />
          </Plane>
        </Panel>
        <Panel title="log10(u² + w²) against the step k">
          <Plane
            x={[0, K]}
            y={[lo, hi]}
            equal={false}
            bare
            aspect={0.95}
            maxHeight={420}
            label={`Logarithm of u squared plus w squared against the step number from 0 to ${K}${run.diverged ? ' (the run diverged and was stopped)' : ''}, with a dashed reference line whose slope is log10 of the squared spectral radius ${dec(eig.radius * eig.radius, 4)}.`}
          >
            <TickGrid xTicks={xT} yTicks={ticks(lo, hi, Math.max(1, Math.ceil((hi - lo) / 6)), 0)} xLabel="step k" yLabel="log10(u² + w²)" />
            {refPts.length ? <Curve pts={refPts} series="lib-c4" width={1.75} dashed /> : null}
            <Curve pts={logPts} series="lib-c2" width={2.25} />
          </Plane>
          <LegendList>
            <LegendItem series="lib-c2">log10(u² + w²) after k steps</LegendItem>
            <LegendItem series="lib-c4">dashed reference: slope log10(ρ(M)²), through the starting value</LegendItem>
          </LegendList>
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c2">iterates (dark = early, light = late) joined by a polyline; the draggable handle is the start (u¹, w¹)</LegendItem>
        <LegendItem series="lib-c3">star: the solution (x, ν) = (1, −1), i.e. the origin of the shifted coordinates; the dashed grey circle has the radius of the starting point</LegendItem>
      </LegendList>
      <div className="mt-6 space-y-6">
        <ControlGrid max={2}>
          <StrictSliderField name="Step α" label="Step α" value={alpha} min={0.01} max={2} step={0.01} onChange={setAlpha} format={(v) => fmtTrim(v, 2)} />
          <StrictSliderField name="Augmentation ρ" label="Augmentation ρ" value={rho} min={0} max={3} step={0.01} onChange={setRho} format={(v) => fmtTrim(v, 2)} />
          <StrictSliderField name="Steps K" label="Steps K" value={K} min={5} max={200} step={1} onChange={setK} format={(v) => String(v)} />
          <PointFields name="Start" value={start} onChange={setStart} x={[-3, 3]} y={[-3, 3]} labels={['u', 'w']} />
        </ControlGrid>
        <ButtonRow label="Reset">
          <ResetButton onClick={reset} />
        </ButtonRow>
      </div>
      <Lines>
        <p>
          eigenvalues of M: μ1 = {fmtMu(eig.re[0], eig.im[0])}
          {eig.complex ? <>, μ2 = {fmtMu(eig.re[1], eig.im[1])}</> : <>, μ2 = {dec(eig.re[1], 4)}</>}
        </p>
        <p>spectral radius max|μ| = {dec(eig.radius, 4)}; det M = {dec(eig.det, 4)}</p>
        <p className="font-semibold">{verdict === 'contracts' ? 'contracts' : verdict === 'expands' ? 'expands' : 'neutral (|μ| = 1)'}</p>
        {run.diverged ? (
          <p className="font-semibold">diverged (distance &gt; 10^6): drawing stopped after {run.steps} steps (u² + w² would exceed {sci(I22_DIVERGED, 1)})</p>
        ) : null}
        <p>
          after {run.steps} steps: (x, ν) = ({dec(1 + last[0], 4)}, {dec(last[1] - 1, 4)}); u² + w² = {sci(lastN2, 3)}
        </p>
        {rho === 0 ? <p>no augmentation: pure rotation scaled by sqrt(1 + α²)</p> : null}
        {atSolution ? <p>already at the solution</p> : null}
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f2-4 ───────────────────────── */

function F24() {
  const res = useMemo(() => f24Run(100000), [])
  const refPts: Pt[] = [[0, 0], [5, -5]]
  return (
    <Fig
      id="f2-4"
      number="2.6"
      title="The primal-dual subgradient method drives both suboptimality and infeasibility to zero on a small LP."
      note="One curve shows the distance of the objective from p⋆ = −3.5, the other the largest constraint violation (see legend). Both fall roughly like 1/k. The inset shows the multipliers rising above the classical values 1, which Theorem 2.9 allows."
    >
      <Panel title="Suboptimality and violation (log-log)">
        <LogPlot
          x={[0, 5]}
          yExp={[-6, 1]}
          xLogTicks
          xLabel="iteration k"
          yLabel="error"
          aspect={0.7}
          maxHeight={460}
          label="Log-log plot for k from 1 to 100000 of the objective error |c^T x − p⋆| and the largest constraint violation of the primal-dual subgradient method on a small LP; both decay roughly like the dashed 1/k reference line, with spikes when the iterate crosses a constraint boundary. Iterations with zero violation are not drawn."
        >
          <Curve pts={refPts} muted dashed width={1.25} />
          <Curve pts={res.subCurve} series="lib-c1" width={1.1} />
          <Curve pts={res.violCurve} series="lib-c2" width={1.1} />
        </LogPlot>
        <LegendList>
          <LegendItem series="lib-c1">suboptimality |cᵀx^(k) − p⋆|, p⋆ = −3.5</LegendItem>
          <LegendItem series="lib-c2">violation max(maxᵢ(aᵢᵀx^(k) − bᵢ), 0); iterations where it is exactly 0 are omitted</LegendItem>
          <li className="text-ink-muted">dashed grey: the reference 1/k</li>
        </LegendList>
      </Panel>
      <Panel title="Inset: the multipliers λ1, λ2">
        <Plane
          x={[0, 5]}
          y={[0, 1.4]}
          equal={false}
          bare
          aspect={0.4}
          maxHeight={300}
          label={`The multipliers of the primal-dual method against k on a log axis from 1 to 100000: they rise from 0 and settle at ${dec(res.lambdaFinal[0], 4)} and ${dec(res.lambdaFinal[1], 4)}, above the classical multiplier 1 drawn as a dashed line.`}
        >
          <TickGrid xTicks={logTicks(0, 5)} yTicks={ticks(0, 1.4, 0.2, 1)} xLabel="iteration k" yLabel="λ" />
          <HLine y={1} dashed width={1.25} />
          <PlaneText at={[0.1, 1]} anchor="start" offset={[0, -6]} className="fill-ink-muted text-[12px]">classical multiplier</PlaneText>
          <Curve pts={res.l1Curve.map(([x, y]) => [x, 10 ** y] as Pt)} series="lib-c3" width={2} />
          <Curve pts={res.l2Curve.map(([x, y]) => [x, 10 ** y] as Pt)} series="lib-c4" width={2} />
        </Plane>
        <LegendList>
          <LegendItem series="lib-c3">λ1^(k), final value {dec(res.lambdaFinal[0], 4)}</LegendItem>
          <LegendItem series="lib-c4">λ2^(k), final value {dec(res.lambdaFinal[1], 4)} (λ3 stays 0)</LegendItem>
        </LegendList>
      </Panel>
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch02Visual({ id }: { id: string }) {
  switch (id) {
    case 'f2-1':
      return <F21Fig />
    case 'i2-1':
      return <I21 />
    case 'f2-2':
      return <F22 />
    case 'f2-3':
      return <F23 />
    case 'i2-2':
      return <I22 />
    case 'f2-4':
      return <F24 />
    default:
      return null
  }
}
