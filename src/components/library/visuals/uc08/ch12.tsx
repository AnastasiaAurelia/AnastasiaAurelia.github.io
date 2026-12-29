import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton } from '@/components/long-form/chart-kit'
import { Arrow, LegendItem, Plane, PlaneText, PolyLine, Segment, usePlane, type Series } from '@/components/library/viz-kit'
import { Curve, HLine, TickGrid, VLine, sampleFn } from '@/components/library/plot-kit'
import { Fig, LegendList, Lines, LogPlot, NumField, Panel, PanelGrid, SDot, StarMark, ticks } from './shared'
import { dec, logClamp, sci } from './math-shared'
import type { Pt } from './math-shared'
import {
  F121_LEVELS,
  F122_N3,
  F122_N10,
  F122_N50,
  F122_NEWTON,
  F122_TOL,
  F123_D,
  F123_GUARANTEE,
  F123_POINTS,
  F124_COSTS,
  F124_EXACT,
  F124_SKETCH,
  I121_CAP,
  I121_DEFAULT_S,
  I121_TOL,
  arrowSpies,
  cgPath2,
  conditionBound,
  conditionL,
  ellipsePoints,
  gdAnormError,
  gdExactPath,
  hessianOps,
  scaledCg,
  sketchExpectedRatio,
  type Spy,
  type TnSeries,
} from './math-ch12'

const TXT = 'fill-ink text-[12px]'
const TXT_MUTED = 'fill-ink-muted text-[11px]'

/* ───────────────────────── f12-1 ───────────────────────── */

function F121() {
  const cg = useMemo(() => cgPath2().path, [])
  const gd = useMemo(() => gdExactPath(6), [])
  const ellipses = useMemo(() => F121_LEVELS.map((c) => ellipsePoints(c)), [])
  const gdOff: [number, number][] = [[10, 16], [0, -10], [0, 16], [0, -10], [0, 16], [0, -10]]
  return (
    <Fig
      id="f12-1"
      number="12.1"
      title="On a two-dimensional quadratic, conjugate gradients reaches the minimizer in two steps while gradient descent only creeps toward it."
      note="Contours are level sets of q; the long axis is the flat direction. Both methods take the same first step; the second CG direction includes the correction β₀p₀ and points at the minimizer, whereas gradient descent keeps zig-zagging. Horizontal and vertical axes are drawn at different scales (axes not to scale) so the ellipses are visible."
    >
      <Plane x={[-2, 11]} y={[-3, 3]} equal={false} aspect={0.55} maxHeight={400} tickStep={[1, 1]} axisLabels={['x₁', 'x₂']} label="Contours q = 2, 10, 30 and 55 of q(x) = ½(x1² + 10 x2²), drawn with unequal axis scales. Conjugate gradients goes from x0 = (10, 1) to x1 = (8.18, −0.82) and then exactly to the minimizer (0, 0) in two steps. Gradient descent with exact line search starts with the same step and then zig-zags: (6.69, 0.67), (5.48, −0.55), (4.48, 0.45), (3.67, −0.37), (3.00, 0.30).">
        {ellipses.map((e, i) => <PolyLine key={i} pts={e} series="lib-ink" width={1} opacity={0.4} />)}
        <PolyLine pts={gd} series="lib-c2" width={1.75} dashed />
        {gd.slice(1).map((p, i) => (
          <g key={i}>
            <SDot at={p} series="lib-c2" r={3.25} />
            <PlaneText at={p} anchor="middle" offset={gdOff[i]} className={TXT_MUTED}>{String(i + 1)}</PlaneText>
          </g>
        ))}
        <PolyLine pts={cg} series="lib-c1" width={2.5} />
        {cg.map((p, i) => (i < 2 ? <SDot key={i} at={p} series="lib-c1" r={5} /> : null))}
        <StarMark at={[0, 0]} series="lib-c4" r={9} />
        <PlaneText at={cg[0]} anchor="end" offset={[-8, -10]} className={TXT}>CG 0</PlaneText>
        <PlaneText at={cg[1]} anchor="start" offset={[10, -12]} className={TXT}>CG 1</PlaneText>
        <PlaneText at={[0, 0]} anchor="start" offset={[12, -12]} className={TXT}>CG 2 = x*</PlaneText>
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">conjugate gradients: x₀ = (10, 1), x₁ = (90/11, −9/11) = (8.1818, −0.8182), x₂ = (0, 0); α₀ = 2/11, α₁ = 11/20, β₀ = 81/121</LegendItem>
        <LegendItem series="lib-c2">gradient descent with exact line search (dashed), steps 1 to 6; its first step equals CG's first step</LegendItem>
        <LegendItem series="lib-c4">star: the minimizer; grey ellipses: q = 2, 10, 30, 55 (q(x₀) = 55)</LegendItem>
      </LegendList>
      <Lines>
        <p>A-norm error after k steps: GD {dec(Math.sqrt(110), 3)} (9/11)ᵏ (for example {dec(gdAnormError(6), 3)} at k = 6), CG exactly 0 at k = 2</p>
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── i12-1 ───────────────────────── */

function I121() {
  const [s, setS] = useState(I121_DEFAULT_S)
  const cg = useMemo(() => scaledCg(s, false), [s])
  const pcg = useMemo(() => scaledCg(s, true), [s])
  const kappaL = conditionL()
  const bound = conditionBound(s)
  const longest = Math.max(cg.history.length, pcg.history.length) - 1
  const kmax = Math.max(40, longest)
  const step = kmax <= 60 ? 10 : kmax <= 150 ? 25 : kmax <= 300 ? 50 : 100
  const toPts = (h: number[]): Pt[] => h.map((v, k) => [k, logClamp(v, 1e-8).y])
  const fmtSteps = (v: number | null) => (v === null ? `more than ${I121_CAP}` : String(v))
  const ratio = cg.steps !== null && pcg.steps !== null && pcg.steps > 0 ? (cg.steps / pcg.steps).toFixed(1) : '—'
  return (
    <Fig
      id="i12-1"
      number="12.2"
      kind="Interactive"
      title="Scale the variables of a tridiagonal system and compare the number of steps of plain CG and diagonally preconditioned CG."
      note="The matrix underneath the scaling has condition number about 21 and that value is what PCG sees at every scaling; plain CG sees a matrix whose condition number grows roughly like 10²ˢ. What stays constant: n = 100, the right-hand side and the tolerance; what changes: the scaling spread s."
    >
      <LogPlot x={[0, kmax]} yExp={[-8, 1]} yStep={1} xTicks={ticks(0, Math.floor(kmax / step) * step, step, 0)} xLabel="iteration k" yLabel="‖rₖ‖/‖b‖" aspect={0.6} maxHeight={400} label={`Relative residual of plain CG and of Jacobi-preconditioned CG against the iteration number on a logarithmic axis, scaling spread s = ${dec(s, 1)}. Plain CG first drops below 1e-6 at step ${fmtSteps(cg.steps)}; preconditioned CG at step ${fmtSteps(pcg.steps)}.`}>
        <HLine y={Math.log10(I121_TOL)} dotted width={1.5} />
        <PlaneText at={[kmax, Math.log10(I121_TOL)]} anchor="end" offset={[-4, -6]} className={TXT_MUTED}>10⁻⁶</PlaneText>
        {cg.steps !== null ? <VLine x={cg.steps} series="lib-c1" dashed width={1.5} /> : null}
        {pcg.steps !== null ? <VLine x={pcg.steps} series="lib-c2" dashed width={1.5} /> : null}
        <Curve pts={toPts(cg.history)} series="lib-c1" width={2} />
        <Curve pts={toPts(pcg.history)} series="lib-c2" width={2.25} />
      </LogPlot>
      <LegendList>
        <LegendItem series="lib-c1">plain CG; dashed vertical line: first step below 10⁻⁶</LegendItem>
        <LegendItem series="lib-c2">CG with the diagonal (Jacobi) preconditioner M = diag(H)⁻¹; dashed vertical line: first step below 10⁻⁶</LegendItem>
      </LegendList>
      <div className="mt-6 space-y-6">
        <ControlGrid max={1}>
          <NumField label="Scaling spread s (decades)" unit="decades" value={s} min={0} max={2} step={0.1} onChange={(v) => setS(Math.round(v * 10) / 10)} format={(v) => dec(v, 1)} />
        </ControlGrid>
        <ResetButton onClick={() => setS(I121_DEFAULT_S)} />
      </div>
      <Lines>
        <p>scaling spread: the diagonal D spans 10⁰ to 10^{dec(s, 1)}, i.e. {dec(s, 1)} decades</p>
        <p>CG steps to 10⁻⁶: {fmtSteps(cg.steps)}</p>
        <p>PCG steps to 10⁻⁶: {fmtSteps(pcg.steps)}</p>
        <p>condition number of the preconditioned matrix, κ(L) = λmax(L)/λmin(L): {dec(kappaL, 3)} (independent of s)</p>
        <p>upper bound on κ(H): (10ˢ)² κ(L) = {sci(bound, 4)}</p>
        <p>ratio CG/PCG: {ratio}</p>
        {s === 0 ? <p className="font-semibold">no scaling: the diagonal is constant, so the preconditioner is a multiple of the identity and PCG equals CG</p> : null}
        {cg.steps === null || pcg.steps === null ? <p className="font-semibold">a method did not reach 10⁻⁶ within {I121_CAP} iterations: its curve stops there</p> : null}
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f12-2 ───────────────────────── */

const TN_COLOURS: [TnSeries, Series][] = [
  [F122_NEWTON, 'lib-c4'],
  [F122_N50, 'lib-c1'],
  [F122_N10, 'lib-c2'],
  [F122_N3, 'lib-c3'],
]

function F122() {
  const logOf = (v: number): number => Math.log10(v)
  const left = (t: TnSeries): Pt[] => t.grad.map((g, k) => [k, logOf(g)])
  const right = (t: TnSeries): Pt[] => t.grad.map((g, k) => [t.cum[k], logOf(g)])
  const tol = logOf(F122_TOL)
  return (
    <Fig
      id="f12-2"
      number="12.3"
      title="Truncated Newton on a small logistic regression: iteration counts look the same, but the work in CG steps differs."
      note="Each marker is one Newton iteration. Left: gradient norm against iteration number; right: the same runs against the number of CG steps spent. Same problem and starting point throughout; only the cap N_max on CG steps per iteration changes."
      evidence={['SYNTHESIS']}
    >
      <PanelGrid cols={2}>
        <Panel title="per Newton iteration">
          <LogPlot x={[0, 21.5]} yExp={[-11, 0]} yStep={1} xTicks={ticks(0, 21, 3, 0)} xLabel="Newton iteration k" yLabel="‖∇f‖" aspect={0.85} maxHeight={380} label="Gradient norm against Newton iteration for k = 0 to 21 on a logarithmic axis. Exact Newton and truncated Newton with at most 50 or 10 CG steps per iteration fall together from 0.326 to about 1e-11 or 1e-10 at k = 13; with at most 3 CG steps the norm falls more slowly and reaches 7e-10 at k = 21. A dotted line marks the tolerance 1e-9.">
            <HLine y={tol} dotted width={1.5} />
            {TN_COLOURS.slice().reverse().map(([t, c]) => (
              <g key={t.name}>
                <PolyLine pts={left(t)} series={c} width={2} />
                {left(t).map((p, i) => <SDot key={i} at={p} series={c} r={2.75} />)}
              </g>
            ))}
          </LogPlot>
        </Panel>
        <Panel title="per CG step spent">
          <LogPlot x={[0, 350]} yExp={[-11, 0]} yStep={1} xTicks={ticks(0, 350, 50, 0)} xLabel="cumulative CG steps" yLabel="‖∇f‖" aspect={0.85} maxHeight={380} label="The same runs against the cumulative number of CG steps, 0 to 350, on a logarithmic axis. With at most 3 CG steps per iteration the tolerance 1e-9 is reached after 63 CG steps, with at most 10 after 130 and with at most 50 after 344. A dotted line marks the tolerance 1e-9.">
            <HLine y={tol} dotted width={1.5} />
            {TN_COLOURS.slice(1).reverse().map(([t, c]) => (
              <g key={t.name}>
                <PolyLine pts={right(t)} series={c} width={2} />
                {right(t).map((p, i) => <SDot key={i} at={p} series={c} r={2.75} />)}
              </g>
            ))}
          </LogPlot>
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c4">exact Newton (one linear solve per iteration; left panel only)</LegendItem>
        <LegendItem series="lib-c1">N_max = 50: 13 iterations, 344 CG steps</LegendItem>
        <LegendItem series="lib-c2">N_max = 10: 13 iterations, 130 CG steps</LegendItem>
        <LegendItem series="lib-c3">N_max = 3: 21 iterations, 63 CG steps (63 / 130 / 344 CG steps for N_max = 3 / 10 / 50); dotted line: stopping tolerance 10⁻⁹</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f12-3 ───────────────────────── */

function F123() {
  const theory = useMemo(() => sampleFn((r) => sketchExpectedRatio(r) ?? NaN, 2, 17, 200), [])
  return (
    <Fig
      id="f12-3"
      number="12.4"
      title="A Gaussian sketch with a few times more rows than unknowns solves least squares to within a few percent of the optimal cost."
      note="Dots: average of 200 independent sketches; whiskers: worst of the 200. The curve is the exact expected ratio for Gaussian sketches. At m = 4d the worst case (1.60) is below the guarantee (2.25)."
      evidence={['SYNTHESIS']}
    >
      <Plane x={[1.5, 17]} y={[1, 3.2]} equal={false} bare aspect={0.62} maxHeight={420} label={`Cost ratio f(x̂)/f(x*) of sketched least squares against m/d from 1.5 to 17 for d = ${F123_D}. Mean over 200 sketches and worst case: ${F123_POINTS.map((p) => `m/d = ${p.ratio}: ${dec(p.mean, 2)} and ${dec(p.max, 2)}`).join('; ')}. The curve 1 + d/(m − d − 1) passes through 2.02, 1.34, 1.14 and 1.07. A dashed line marks the guarantee 2.25 and a dotted vertical line marks m/d = 4.`}>
        <TickGrid xTicks={ticks(2, 16, 2, 0)} yTicks={ticks(1, 3, 0.5, 1)} xLabel="m/d" yLabel="cost ratio" />
        <VLine x={4} dotted width={1.5} />
        <HLine y={F123_GUARANTEE} series="lib-c4" dashed width={1.75} />
        <PlaneText at={[17, F123_GUARANTEE]} anchor="end" offset={[-4, -22]} className={TXT_MUTED}>guarantee for δ = 0.5</PlaneText>
        <PlaneText at={[17, F123_GUARANTEE]} anchor="end" offset={[-4, -8]} className={TXT_MUTED}>(slides: m ≈ 4d)</PlaneText>
        <Curve pts={theory} series="lib-c2" width={2.5} />
        {F123_POINTS.map((p) => (
          <g key={p.ratio}>
            <Segment a={[p.ratio, p.mean]} b={[p.ratio, p.max]} className="stroke-ink" width={1.75} />
            <PolyLine pts={[[p.ratio - 0.18, p.max], [p.ratio + 0.18, p.max]]} series="lib-ink" width={1.75} />
            <SDot at={[p.ratio, p.mean]} series="lib-c1" r={5.5} />
            <PlaneText at={[p.ratio, p.mean]} anchor="start" offset={[10, 16]} className={TXT}>{dec(p.mean, 2)}</PlaneText>
            <PlaneText at={[p.ratio, p.max]} anchor="start" offset={[8, -6]} className={TXT_MUTED}>{`max ${dec(p.max, 2)}`}</PlaneText>
          </g>
        ))}
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">mean cost ratio over 200 sketches; whisker up to the worst of the 200</LegendItem>
        <LegendItem series="lib-c2">expected ratio 1 + d/(m − d − 1), d = {F123_D}</LegendItem>
        <LegendItem series="lib-c4">dashed: guarantee (1 + 0.5)² = 2.25; dotted vertical line: m/d = 4</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f12-4 ───────────────────────── */

function F124() {
  const exact: Pt[] = F124_EXACT.map((v, i) => [i + 1, Math.log10(v)])
  const sketch: Pt[] = F124_SKETCH.map((v, i) => [i + 1, Math.log10(v)])
  const exactOps = hessianOps(F124_COSTS.exact.steps, F124_COSTS.exact.perStep)
  const sketchOps = hessianOps(F124_COSTS.sketch.steps, F124_COSTS.sketch.perStep)
  const fmtInt = (v: number) => v.toLocaleString('en-US').replace(/,/g, '\u202f')
  return (
    <Fig
      id="f12-4"
      number="12.5"
      title="Newton sketch converges linearly where exact Newton converges in two steps, but each step is far cheaper to set up."
      note="Vertical axis: suboptimality of the barrier objective. Horizontal: Newton iteration. The costs are the slides' counts nd² and md²; they assume the sketch can be applied cheaply (see the warning in the text)."
      evidence={['SYNTHESIS']}
    >
      <LogPlot x={[1, 14.5]} yExp={[-10, 1]} yStep={1} xTicks={ticks(1, 14, 1, 0)} xLabel="Newton iteration k" yLabel="f(xₖ) − f*" aspect={0.62} maxHeight={400} label="Suboptimality f(xk) − f* of the barrier objective against Newton iteration k = 1 to 14 on a logarithmic axis. Exact Newton: 2.1e-3 at k = 1 and 2.5e-9 at k = 2, then at machine precision (arrow to the bottom). Newton sketch: 2.43, 0.803, 0.128, 0.0413, 0.0132, 0.00427, 3.66e-4, 1.24e-4, 4.08e-5, 6.08e-6, 7.94e-7, 2.4e-7, 7.38e-8, 1.67e-8. A dotted line marks 1e-6.">
        <HLine y={-6} dotted width={1.5} />
        <PlaneText at={[14.5, -6]} anchor="end" offset={[-4, -6]} className={TXT_MUTED}>10⁻⁶</PlaneText>
        <PolyLine pts={sketch} series="lib-c2" width={2.25} />
        {sketch.map((p, i) => <SDot key={i} at={p} series="lib-c2" r={3.5} />)}
        <PolyLine pts={exact} series="lib-c1" width={2.25} />
        <Arrow from={exact[1]} to={[3, -9.85]} series="lib-c1" width={2.25} />
        {exact.map((p, i) => <SDot key={i} at={p} series="lib-c1" r={4.5} />)}
        <PlaneText at={[3, -9.85]} anchor="start" offset={[8, -4]} className={TXT}>exact Newton: at machine precision</PlaneText>
      </LogPlot>
      <LegendList>
        <LegendItem series="lib-c1">exact Newton: 2.1 × 10⁻³ at k = 1, 2.5 × 10⁻⁹ at k = 2, then machine precision</LegendItem>
        <LegendItem series="lib-c2">Newton sketch (S has 40 rows): linear convergence, below 10⁻⁶ at k = 11; dotted line: 10⁻⁶</LegendItem>
      </LegendList>
      <div className="mt-3 flex flex-wrap gap-3 text-sm">
        <p className="rounded-sm border border-line px-3 py-2">exact: {F124_COSTS.exact.steps} steps × {fmtInt(F124_COSTS.exact.perStep)} = {fmtInt(exactOps)} Hessian operations</p>
        <p className="rounded-sm border border-line px-3 py-2">sketch: {F124_COSTS.sketch.steps} steps × {fmtInt(F124_COSTS.sketch.perStep)} = {fmtInt(sketchOps)}</p>
      </div>
    </Fig>
  )
}

/* ───────────────────────── f12-5 ───────────────────────── */

/** Nonzero pattern as one path of unit squares (row index increasing downward in a 0..n square). */
function SpyCells({ spy, n = 50, series = 'lib-c1' }: { spy: Spy; n?: number; series?: Series }) {
  const { sx, sy } = usePlane()
  const w = sx(1) - sx(0)
  const d = spy.cells
    .map(([i, j]) => {
      const x = sx(j)
      const y = sy(n - i)
      return `M${x.toFixed(2)},${y.toFixed(2)}h${w.toFixed(2)}v${w.toFixed(2)}h${(-w).toFixed(2)}z`
    })
    .join('')
  return <path d={d} style={{ fill: `var(--${series})`, stroke: 'none' }} />
}

function F125() {
  const spies = useMemo(() => arrowSpies(), [])
  const panels: { title: string; spy: Spy; text: string }[] = [
    { title: 'A', spy: spies.A, text: 'nonzeros in row 1, column 1 and the diagonal' },
    { title: 'L (no permutation)', spy: spies.natural, text: 'every entry on or below the diagonal' },
    { title: 'L (reversal permutation)', spy: spies.reversed, text: 'the diagonal and the last row only' },
  ]
  const xt = ticks(0, 50, 10, 0)
  const yt = ticks(0, 50, 10, 0, (v) => String(50 - v))
  return (
    <Fig
      id="f12-5"
      number="12.6"
      title="The same arrow matrix factored with two orderings: a full triangular factor or an almost empty one."
      note="Black marks are nonzero entries. The matrix and the linear system are identical in all cases; only the order of elimination differs. Eliminating the dense variable first couples every other variable to every other (fill-in); eliminating it last couples nothing."
    >
      <PanelGrid cols={3}>
        {panels.map((p) => (
          <Panel key={p.title} title={p.title} footer={<span className="font-mono">nz = {p.spy.nnz}</span>}>
            <Plane x={[0, 50]} y={[0, 50]} bare maxHeight={300} label={`Nonzero pattern of ${p.title === 'A' ? 'the 50 by 50 arrow matrix A' : `the Cholesky factor, ${p.title}`}: ${p.text}. nz = ${p.spy.nnz}. Row index increases downward.`}>
              <TickGrid xTicks={xt} yTicks={yt} />
              <SpyCells spy={p.spy} />
            </Plane>
          </Panel>
        ))}
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">nonzero entry of the 50 × 50 matrix (row index increases downward); A has 148 nonzeros, the factors 1275 and 99</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch12Visual({ id }: { id: string }) {
  switch (id) {
    case 'f12-1':
      return <F121 />
    case 'i12-1':
      return <I121 />
    case 'f12-2':
      return <F122 />
    case 'f12-3':
      return <F123 />
    case 'f12-4':
      return <F124 />
    case 'f12-5':
      return <F125 />
    default:
      return null
  }
}
