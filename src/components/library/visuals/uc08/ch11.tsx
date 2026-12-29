import { useMemo, useRef, useState } from 'react'
import { ControlGrid, ResetButton, niceTicks } from '@/components/long-form/chart-kit'
import { ActionButton, ButtonRow, DragPoint, LegendItem, Plane, PlaneText, Poly, PolyLine, Ring, Arrow, usePlane, type Series, type Vec2 } from '@/components/library/viz-kit'
import { Curve, HLine, TickGrid, sampleFn } from '@/components/library/plot-kit'
import { contourSegments } from '@/components/library/contour'
import { CLine, CrossMark, DiamondMark, Fig, LegendList, Lines, LogPlot, NumField, Panel, PanelGrid, SDot, Segments, SegToggle, StarMark, ticks } from './shared'
import { dec, logClamp, sci, sig } from './math-shared'
import type { Pt } from './math-shared'
import { ellipsePoints } from './math-ch12'
import {
  ANALYTIC_CENTER,
  EXP_FSTAR,
  EXP_XSTAR,
  F111_LEVELS,
  F111_START,
  F112_LEVELS,
  F112_START_X,
  F112_START_Y,
  F112_STRETCH,
  F113_CROSSINGS,
  I111_DEFAULTS,
  PATH_LOG_RANGE,
  PENTAGON,
  PENTAGON_DUAL_OPT,
  PENTAGON_OPT,
  PENTAGON_PSTAR,
  PENTAGON_VERTICES,
  PROBLEM_F,
  PROBLEM_G,
  barrierObjective,
  barrierRun,
  centralPathGrid,
  centralPoint,
  dualPoint,
  dualResidual,
  expF,
  fn1,
  gdQuadratic,
  gradientDescent2,
  heavyBallParams,
  heavyBallQuadratic,
  newton2,
  newtonRun,
  newtonStep,
  quadF,
  ratioExp,
  ratioInverse,
  ratioLogCosh,
  ratioXLogX,
  slacks,
  staircase,
  type FnId,
  type V2,
} from './math-ch11'

const TXT = 'fill-ink text-[12px]'
const TXT_MUTED = 'fill-ink-muted text-[11px]'

const toPts = (a: V2[]): Pt[] => a.map((p) => [p[0], p[1]])

/* ───────────────────────── f11-1 ───────────────────────── */

function F111() {
  const gd = useMemo(() => gdQuadratic(30), [])
  const hb = useMemo(() => heavyBallQuadratic(30), [])
  const { eta, beta } = heavyBallParams(1, 10)
  const ellipses = useMemo(() => F111_LEVELS.map((c) => ellipsePoints(c)), [])
  const logF = (a: V2[]): Pt[] => a.map((p, k) => [k, Math.log10(quadF(p))])
  const gdF = logF(gd)
  const hbF = logF(hb)
  return (
    <Fig
      id="f11-1"
      number="11.1"
      title="On a stretched bowl, gradient descent crawls along the valley, the heavy ball spirals but moves fast, and Newton's method lands in one step."
      note="Iterates of three methods on f(x) = ½(x₁² + 10x₂²) from (10, 1). Gradient descent removes the steep coordinate at once, then shrinks x₁ by 0.9 per step; the heavy ball overshoots across the valley but reaches f = 6 × 10⁻³ in 10 steps; Newton's method is exact on a quadratic and stops after one step. The left panel is drawn with unequal axis scales (horizontal 13 units, vertical 4 units) so the narrow valley is visible."
    >
      <PanelGrid cols={2}>
        <Panel title="paths in the plane (axes not to scale)">
          <Plane x={[-2, 11]} y={[-2, 2]} equal={false} aspect={0.6} maxHeight={380} tickStep={[2, 1]} axisLabels={['x₁', 'x₂']} label={`Level sets f = 0.5, 2, 8, 20, 40, 55 of the stretched bowl, drawn with unequal axis scales. Gradient descent from (10, 1) jumps to (9, 0) and then shrinks x1 by the factor 0.9 each step along the axis x2 = 0. The heavy ball starts (10, 1), (7.69, −1.31), (5.29, 1.09) and spirals toward the minimizer. Newton's method goes from (10, 1) straight to the origin in one step.`}>
            {ellipses.map((e, i) => <PolyLine key={i} pts={e} series="lib-ink" width={1} opacity={0.35} />)}
            <PolyLine pts={toPts(gd)} series="lib-c1" width={1.75} />
            {gd.slice(1).map((p, i) => <SDot key={`g${i}`} at={p} series="lib-c1" r={2.5} />)}
            <PolyLine pts={toPts(hb)} series="lib-c2" width={1.75} />
            {hb.slice(1).map((p, i) => <SDot key={`h${i}`} at={p} series="lib-c2" r={2.5} />)}
            <Arrow from={F111_START} to={[0.15, 0.015]} series="lib-c3" width={2.25} />
            <StarMark at={[0, 0]} series="lib-c4" r={9} />
            <PlaneText at={[0, 0]} anchor="start" offset={[12, 20]} className={TXT}>x*</PlaneText>
            <StartDot />
          </Plane>
        </Panel>
        <Panel title="f(xₖ) against k (log scale)">
          <LogPlot x={[0, 30]} yExp={[-14, 2]} yStep={2} xTicks={ticks(0, 30, 5, 0)} xLabel="k" yLabel="f(xₖ)" aspect={0.6} maxHeight={380} label="Objective value f of the iterates on a logarithmic axis for k = 0 to 30. Gradient descent: 55, 40.5, 32.8, then about 17.4 at k = 5, 6.08 at k = 10, 0.739 at k = 20 and 0.0899 at k = 30. Heavy ball: 55, 38.1, 19.9, 1.36 at k = 5, 0.00614 at k = 10, 4.4e-8 at k = 20 and 2e-13 at k = 30. Newton: 55 at k = 0 and then exactly zero, drawn as a drop off the bottom of the axis.">
            <PolyLine pts={gdF} series="lib-c1" width={2} />
            <PolyLine pts={hbF} series="lib-c2" width={2} />
            {gdF.map((p, i) => (i % 5 === 0 ? <SDot key={`g${i}`} at={p} series="lib-c1" r={3} /> : null))}
            {hbF.map((p, i) => (i % 5 === 0 ? <SDot key={`h${i}`} at={p} series="lib-c2" r={3} /> : null))}
            <Arrow from={[0, Math.log10(55)]} to={[1, -13.9]} series="lib-c3" width={2.25} />
            <SDot at={[0, Math.log10(55)]} series="lib-c3" r={3.5} />
            <PlaneText at={[1, -13.2]} anchor="start" offset={[8, 0]} className={TXT}>Newton: exact</PlaneText>
          </LogPlot>
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">gradient descent (η = 1/10): (9, 0), (8.1, 0), (7.29, 0), …; f = 55, 40.5, 32.805 at k = 0, 1, 2</LegendItem>
        <LegendItem series="lib-c2">heavy ball (η = {dec(eta, 4)}, β = {dec(beta, 4)}): x₁ = (7.691, −1.309), x₂ = (5.292, 1.090)</LegendItem>
        <LegendItem series="lib-c3">Newton: one step from x₀ = (10, 1) to the minimizer; its f drops from 55 to exactly 0</LegendItem>
        <LegendItem series="lib-ink">thin grey ellipses: f = 0.5, 2, 8, 20, 40, 55; black dot: start x₀ = (10, 1); star: minimizer x*</LegendItem>
      </LegendList>
    </Fig>
  )
}

/** Start point marker with its label (black dot). */
function StartDot() {
  const { sx, sy } = usePlane()
  return (
    <g>
      <circle cx={sx(F111_START[0])} cy={sy(F111_START[1])} r={5} className="fill-ink" style={{ stroke: 'var(--color-paper)' }} strokeWidth={1.5} />
      <PlaneText at={F111_START} anchor="end" offset={[-8, 18]} className={TXT}>x0 = (10, 1)</PlaneText>
    </g>
  )
}

/* ───────────────────────── i11-1 ───────────────────────── */

const WIN_A = { x: [-4, 4] as [number, number], y: [0, 4.5] as [number, number] }
const WIN_B = { x: [-1, 5] as [number, number], y: [0.9, 4] as [number, number] }

function fmtS(s: number | null, rho: number): string {
  if (s === null) return '—'
  if (s === 1) return '1'
  const j = Math.round(Math.log(s) / Math.log(rho))
  return `${dec(s, 6)} (= ${rho}^${j})`
}

function I111() {
  const D = I111_DEFAULTS
  const [fnId, setFnId] = useState<FnId>(D.fn)
  const [x0A, setX0A] = useState(D.x0A)
  const [x0B, setX0B] = useState(D.x0B)
  const [alpha, setAlpha] = useState(D.alpha)
  const [rho, setRho] = useState(D.rho)
  const [ls, setLs] = useState(D.lineSearch)
  const [count, setCount] = useState(0)
  const fn = fn1(fnId)
  const win = fnId === 'A' ? WIN_A : WIN_B
  const x0 = fnId === 'A' ? x0A : x0B
  const run = useMemo(() => newtonRun(fn, x0, alpha, rho, ls, 50), [fn, x0, alpha, rho, ls])
  const n = Math.min(count, run.xs.length - 1)
  const x = run.xs[n]
  const lastStep = n > 0 ? run.steps[n - 1] : null
  const flagged = lastStep && (lastStep.status === 'diverged' || lastStep.status === 'left-domain') ? lastStep.status : null
  const preview = flagged ? null : newtonStep(fn, x, alpha, rho, ls)
  const canStep = !flagged && preview !== null && (preview.status === 'ok' || preview.status === 'diverged' || preview.status === 'left-domain') && n < run.xs.length - 1
  const converged = preview !== null && n >= run.xs.length - 1 && preview.status === 'ok' && preview.lambda2 / 2 <= 1e-12
  const restart = (f: () => void) => {
    f()
    setCount(0)
  }
  const reset = () => {
    setFnId(D.fn)
    setX0A(D.x0A)
    setX0B(D.x0B)
    setAlpha(D.alpha)
    setRho(D.rho)
    setLs(D.lineSearch)
    setCount(0)
  }
  const setX0 = (v: number) => restart(() => (fnId === 'A' ? setX0A(v) : setX0B(v)))
  const curve = useMemo(() => sampleFn((t) => (fn.inDomain(t) ? fn.f(t) : NaN), win.x[0], win.x[1], 400), [fn, win])
  const model = useMemo(() => {
    if (!preview) return []
    return sampleFn((t) => preview.f + preview.g * (t - x) + 0.5 * preview.h * (t - x) ** 2, win.x[0], win.x[1], 200)
  }, [preview, x, win])
  const sSamples = useMemo(() => {
    if (!preview) return []
    return sampleFn((s) => (fn.inDomain(x + s * preview.delta) ? fn.f(x + s * preview.delta) : NaN), 0, 1, 160)
  }, [preview, fn, x])
  const fx = preview ? preview.f : fn.f(x)
  const lowS = fn.fStar - 0.2
  const highS = fx + 2
  const dragAt: Vec2 = flagged || !Number.isFinite(fx) ? [x0, fn.f(x0)] : [Math.min(win.x[1], Math.max(win.x[0], x)), Math.min(win.y[1], fx)]
  const inWin = (p: number) => p >= win.x[0] && p <= win.x[1]
  const gapOf = (v: number) => v - fn.fStar
  const rows = run.xs.slice(0, n + 1).map((xk, k) => {
    const st = k < n ? run.steps[k] : preview
    return { k, x: xk, gap: gapOf(fn.f(xk)), half: st ? st.lambda2 / 2 : NaN, s: st && st.status === 'ok' ? st.s : null, rej: st && st.status === 'ok' ? st.rejections : null }
  })
  let message: string | null = null
  if (flagged === 'diverged') message = `pure Newton diverged: |x| exceeded 50 (x = ${dec(x, 3)})`
  else if (flagged === 'left-domain') message = `full Newton step left the domain x > 0 (x = ${dec(x, 6)})`
  else if (preview?.status === 'stationary') message = 'stationary point: Newton step is zero'
  else if (preview?.status === 'line-search-failed') message = 'line search failed (more than 60 halvings)'
  else if (converged) message = 'converged: λ²/2 ≤ 1e-12'
  const phase = preview && preview.status === 'ok' ? (!ls ? 'full step, no line search' : preview.s === 1 ? 'quadratic phase (s = 1)' : 'damped (s < 1)') : '—'
  const acceptedTrial = preview?.trials.find((t) => t.accepted)
  return (
    <Fig
      id="i11-1"
      number="11.2"
      kind="Interactive"
      title="Newton's method with and without backtracking line search on a one-dimensional function."
      note="The curve is the function, the dashed parabola its second-order model at the current point. With the line search on, steps that overshoot (function A) or leave the domain (function B) are cut by the factor ρ until the Armijo test holds; near the minimizer the full step passes and the error is squared at each step."
    >
      <SegToggle label="Function" value={fnId} onChange={(v) => restart(() => setFnId(v as FnId))} options={[{ value: 'A', label: 'A: log(eᵡ + e⁻ˣ)' }, { value: 'B', label: 'B: x − log x' }]} />
      <div className="mt-3" />
      <Plane x={win.x} y={win.y} equal={false} aspect={0.55} maxHeight={380} tickStep={fnId === 'A' ? [1, 1] : [1, 0.5]} axisLabels={['x', fnId === 'A' ? 'φ' : 'f']} label={`Function ${fnId} ${fnId === 'A' ? 'log(e^x + e^−x)' : 'x − log x on x > 0'} with the current point x = ${dec(x, 6)}${preview ? `, its quadratic model, the model minimizer at ${dec(x + preview.delta, 6)} and ${preview.trials.length} line-search trial point${preview.trials.length === 1 ? '' : 's'} (${preview.rejections} rejected)` : ''}. ${message ?? ''}`}>
        {fnId === 'B' ? <Poly pts={[[win.x[0], win.y[0]], [0, win.y[0]], [0, win.y[1]], [win.x[0], win.y[1]]]} series="lib-ink" opacity={0.12} width={0} /> : null}
        {fnId === 'B' ? <PlaneText at={[win.x[0], win.y[1]]} anchor="start" offset={[6, 28]} className={TXT_MUTED}>x ≤ 0: outside the domain</PlaneText> : null}
        <Curve pts={curve} series="lib-c1" width={2.5} />
        {preview ? <Curve pts={model} series="lib-c3" width={2} dashed /> : null}
        {preview && inWin(x + preview.delta) ? <SDot at={[x + preview.delta, fx - preview.lambda2 / 2]} series="lib-c3" r={5} ring /> : null}
        {preview
          ? preview.trials.map((t, i) => {
              if (!inWin(t.point)) return null
              if (t.value === null) return <CrossMark key={i} at={[t.point, win.y[0] + 0.3 * (win.y[1] - win.y[0])]} series="lib-c4" />
              return t.accepted ? <SDot key={i} at={[t.point, t.value]} series="lib-c2" r={5.5} /> : <CrossMark key={i} at={[t.point, Math.min(t.value, win.y[1])]} series="lib-c4" />
            })
          : null}
        {run.xs.slice(0, n).map((xk, k) => (inWin(xk) && Number.isFinite(fn.f(xk)) ? (
          <g key={`tr${k}`}>
            <SDot at={[xk, fn.f(xk)]} series="lib-c1" r={3} />
            <PlaneText at={[xk, fn.f(xk)]} anchor="middle" offset={[0, -9]} className={TXT_MUTED}>{String(k)}</PlaneText>
          </g>
        ) : null))}
        <DragPoint at={dragAt} onChange={(p) => setX0(Math.round(Math.min(fnId === 'A' ? 3.5 : 5, Math.max(fnId === 'A' ? -3.5 : 0.05, p[0])) * 100) / 100)} label={`Current point of function ${fnId} (moving it restarts at the new start x0)`} series="lib-c2" snap={0.01} step={0.01} shiftFactor={10} />
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">the function; numbered dots: the iterates x₀, x₁, …</LegendItem>
        <LegendItem series="lib-c2">current point (draggable; arrow keys move it by 0.01, Shift by 0.1) and the accepted trial point (filled)</LegendItem>
        <LegendItem series="lib-c3">dashed parabola: second-order model; hollow dot: its minimizer x + Δ (the full Newton step)</LegendItem>
        <LegendItem series="lib-c4">crosses: rejected line-search trial points (a cross inside the shaded strip: a trial point outside the domain)</LegendItem>
      </LegendList>
      {ls && preview ? (
        <div className="mt-4">
          <Panel title="line-search picture: s ↦ f(x + sΔ) for s ∈ [0, 1]">
            <Plane x={[0, 1]} y={[lowS, highS]} equal={false} aspect={0.4} maxHeight={240} tickStep={[0.25, 1]} axisLabels={['s', 'f(x + sΔ)']} label={`Line-search picture at x = ${dec(x, 6)}: f(x + sΔ) against s from 0 to 1, the Armijo line f(x) − α s λ² with α = ${dec(alpha, 2)}, and the tangent f(x) − s λ². Trial step sizes ${preview.trials.map((t) => dec(t.s, 4)).join(', ')}; ${acceptedTrial ? `accepted s = ${dec(acceptedTrial.s, 4)}` : 'none accepted'}.`}>
              <PolyLine pts={[[0, fx], [1, fx - preview.lambda2]]} series="lib-ink" width={1} dashed opacity={0.5} />
              <PolyLine pts={[[0, fx], [1, fx - alpha * preview.lambda2]]} series="lib-c4" width={2.25} />
              <Curve pts={sSamples} series="lib-c1" width={2.5} />
              {preview.trials.slice(0, 12).map((t, i) => {
                const y = t.value === null ? highS - 0.15 * (highS - lowS) : Math.min(t.value, highS)
                return t.accepted ? <SDot key={i} at={[t.s, y]} series="lib-c2" r={5.5} /> : <CrossMark key={i} at={[t.s, y]} series="lib-c4" size={5} />
              })}
            </Plane>
          </Panel>
          <LegendList>
            <LegendItem series="lib-c1">s ↦ f(x + sΔ) (curve breaks where x + sΔ leaves the domain)</LegendItem>
            <LegendItem series="lib-c4">Armijo line f(x) − α s λ²; trial values of s are marked on the curve (crosses rejected, dot accepted; first 12 shown)</LegendItem>
            <LegendItem series="lib-ink">thin dashed grey line: tangent f(x) − s λ²</LegendItem>
          </LegendList>
        </div>
      ) : null}
      <div className="mt-6 space-y-6">
        <ControlGrid max={3}>
          <NumField label={`Start x₀ (function ${fnId})`} value={x0} min={fnId === 'A' ? -3.5 : 0.05} max={fnId === 'A' ? 3.5 : 5} step={0.01} onChange={setX0} format={(v) => dec(v, 2)} />
          <NumField label="Armijo α" value={alpha} min={0.01} max={0.49} step={0.01} onChange={(v) => restart(() => setAlpha(Math.round(v * 100) / 100))} format={(v) => dec(v, 2)} />
          <NumField label="Backtracking factor ρ" value={rho} min={0.1} max={0.9} step={0.05} onChange={(v) => restart(() => setRho(Math.round(v * 100) / 100))} format={(v) => dec(v, 2)} />
        </ControlGrid>
        <ButtonRow label="actions">
          <ActionButton pressed={ls} onClick={() => restart(() => setLs((s) => !s))}>line search</ActionButton>
          <ActionButton onClick={() => setCount((c) => Math.min(c + 1, run.xs.length - 1))} disabled={!canStep}>Step</ActionButton>
          <ActionButton onClick={() => setCount(run.xs.length - 1)} disabled={!canStep}>Run to convergence</ActionButton>
        </ButtonRow>
        <ResetButton onClick={reset} />
      </div>
      <Lines>
        <p>iteration k = {n}: xₖ = {Number.isFinite(x) ? dec(x, 6) : '—'}</p>
        <p>f(xₖ) − f* = {Number.isFinite(gapOf(fn.f(x))) ? sci(gapOf(fn.f(x)), 3) : '—'}</p>
        <p>λ(xₖ)² = {preview ? dec(preview.lambda2, 6) : '—'}; Δ = {preview ? dec(preview.delta, 6) : '—'}</p>
        <p>accepted step s = {preview && preview.status === 'ok' ? fmtS(preview.s, rho) : '—'}; rejected trials: {preview && preview.status === 'ok' ? preview.rejections : '—'}</p>
        <p>phase: {phase}</p>
        {message ? <p className="font-semibold">{message}</p> : null}
      </Lines>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[22rem] border-collapse text-left text-sm tabular-nums">
          <caption className="label-mono mb-1 text-left text-ink-muted">iterations so far</caption>
          <thead>
            <tr className="border-b border-line text-ink-muted">
              <th className="py-1 pr-3 font-normal">k</th>
              <th className="py-1 pr-3 font-normal">xₖ</th>
              <th className="py-1 pr-3 font-normal">f(xₖ) − f*</th>
              <th className="py-1 pr-3 font-normal">λ²/2</th>
              <th className="py-1 pr-3 font-normal">s</th>
              <th className="py-1 font-normal">rejected</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.k} className="border-b border-line/60">
                <td className="py-1 pr-3">{r.k}</td>
                <td className="py-1 pr-3">{Number.isFinite(r.x) ? dec(r.x, 6) : '—'}</td>
                <td className="py-1 pr-3">{Number.isFinite(r.gap) ? sci(r.gap, 3) : '—'}</td>
                <td className="py-1 pr-3">{Number.isFinite(r.half) ? sci(r.half, 3) : '—'}</td>
                <td className="py-1 pr-3">{r.s === null ? '—' : dec(r.s, 6)}</td>
                <td className="py-1">{r.rej === null ? '—' : r.rej}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Fig>
  )
}

/* ───────────────────────── f11-2 ───────────────────────── */

const FLOOR_ERR = 1e-16

function Diamond({ at, series }: { at: Pt; series: Series }) {
  return <DiamondMark at={at} series={series} r={7} />
}

function F112() {
  const nf = useMemo(() => newton2(PROBLEM_F, F112_START_X, 10), [])
  const ng = useMemo(() => newton2(PROBLEM_G, F112_START_Y, 10), [])
  const gf = useMemo(() => gradientDescent2(PROBLEM_F, F112_START_X, 10), [])
  const gg = useMemo(() => gradientDescent2(PROBLEM_G, F112_START_Y, 10), [])
  const contoursF = useMemo(() => F112_LEVELS.flatMap((c) => contourSegments((a, b) => expF([a, b]), [-1.5, 2], [-0.6, 1.4], 200, 140, c)), [])
  const contoursG = useMemo(() => F112_LEVELS.flatMap((c) => contourSegments((a, b) => PROBLEM_G.f([a, b]), [-1.5, 2], [-2.4, 5.6], 200, 140, c)), [])
  const err = (p: { f: (v: V2) => number }, path: V2[]): Pt[] => path.slice(0, 11).map((v, k) => [k, logClamp(Math.max(p.f(v) - EXP_FSTAR, 0), FLOOR_ERR).y])
  const eNf = err(PROBLEM_F, nf)
  const eNg = err(PROBLEM_G, ng)
  const eGf = err(PROBLEM_F, gf)
  const eGg = err(PROBLEM_G, gg)
  const optG: Pt = [EXP_XSTAR[0], 0]
  return (
    <Fig
      id="f11-2"
      number="11.3"
      title="Newton's method is affine invariant: stretching the coordinates stretches its iterates, while gradient descent changes its path."
      note="Left: coordinates x; right: coordinates y = (x₁, 4x₂). The Newton paths (series c1) are the same path drawn in two coordinate systems, and their error curves overlap exactly; the gradient paths (c2) are different, and after 10 steps gradient descent is at error 2 × 10⁻⁸ on f but 0.034 on g. The right panel's vertical range is exactly four times the left one's, drawn at equal pixel heights so the stretch is visible."
    >
      <PanelGrid cols={2}>
        <Panel title="coordinates x (f)">
          <Plane x={[-1.5, 2]} y={[-0.6, 1.4]} equal={false} aspect={0.62} maxHeight={360} tickStep={[0.5, 0.5]} axisLabels={['x₁', 'x₂']} label="Level sets f = 3, 4, 6, 10, 20, 35 of f(x) = e^(x1+2x2) + e^(x1−2x2) + e^(−x1). Newton path from (1.5, 1): (0.671, 0.917), (0.262, 0.637), (−0.012, 0.326), (−0.243, 0.106), (−0.335, 0.011), then the optimum (−0.3466, 0). Gradient descent with backtracking from the same start ends close to the optimum after 10 steps.">
            <Segments segs={contoursF} muted width={1} opacity={0.6} />
            <PolyLine pts={toPts(gf)} series="lib-c2" width={1.75} />
            {gf.map((p, i) => <SDot key={`g${i}`} at={p} series="lib-c2" r={2.5} />)}
            <PolyLine pts={toPts(nf.slice(0, 8))} series="lib-c1" width={2.25} />
            {nf.slice(0, 8).map((p, i) => <SDot key={`n${i}`} at={p} series="lib-c1" r={3.5} />)}
            <Diamond at={[EXP_XSTAR[0], EXP_XSTAR[1]]} series="lib-c3" />
            <PlaneText at={F112_START_X} anchor="start" offset={[8, 4]} className={TXT}>start</PlaneText>
          </Plane>
        </Panel>
        <Panel title="coordinates y = (x₁, 4x₂) (g)">
          <Plane x={[-1.5, 2]} y={[-2.4, 5.6]} equal={false} aspect={0.62} maxHeight={360} tickStep={[0.5, 2]} axisLabels={['y₁', 'y₂']} label="Level sets of g(y) = f(y1, y2/4) in coordinates stretched four times vertically. Newton path from (1.5, 4): the same points as on the left with the second coordinate multiplied by 4, marked also by faint crosses at A x_k. Gradient descent from the same start follows a different path and is still at error 0.034 after 10 steps.">
            <Segments segs={contoursG} muted width={1} opacity={0.6} />
            <PolyLine pts={toPts(gg)} series="lib-c2" width={1.75} />
            {gg.map((p, i) => <SDot key={`g${i}`} at={p} series="lib-c2" r={2.5} />)}
            <PolyLine pts={toPts(ng.slice(0, 8))} series="lib-c1" width={2.25} />
            {ng.slice(0, 8).map((p, i) => <SDot key={`n${i}`} at={p} series="lib-c1" r={3.5} />)}
            {nf.slice(0, 8).map((p, i) => (
              <g key={`x${i}`} opacity={0.55}>
                <CrossMark at={[p[0], F112_STRETCH * p[1]]} series="lib-c1" size={6} />
              </g>
            ))}
            <Diamond at={optG} series="lib-c3" />
            <PlaneText at={F112_START_Y} anchor="start" offset={[8, 4]} className={TXT}>start</PlaneText>
          </Plane>
        </Panel>
      </PanelGrid>
      <Panel title="error f(x) − f* against iteration k (log scale)">
        <LogPlot x={[0, 10]} yExp={[-16, 2]} yStep={2} xTicks={ticks(0, 10, 1, 0)} xLabel="iteration k" yLabel="error" aspect={0.42} maxHeight={300} label="Error against iteration for k = 0 to 10 on a logarithmic axis. Newton on f and Newton on g coincide: 31.1, 10.3, 2.95, 0.596, 0.0506, 5.4e-4, 6.9e-8, then machine precision. Gradient descent on f reaches 2.2e-8 after 10 steps; on g it is at 0.034.">
          <Curve pts={eGg} series="lib-c2" width={2} dashed />
          <Curve pts={eGf} series="lib-c2" width={2.25} />
          <Curve pts={eNg} series="lib-c1" width={2} dashed />
          <Curve pts={eNf} series="lib-c1" width={2.25} />
          {eNf.map((p, i) => (i < 8 ? <SDot key={i} at={p} series="lib-c1" r={3} /> : null))}
          <PlaneText at={[10, -16]} anchor="end" offset={[-4, -6]} className={TXT_MUTED}>machine precision: drawn at 10⁻¹⁶</PlaneText>
        </LogPlot>
      </Panel>
      <LegendList>
        <LegendItem series="lib-c1">Newton with backtracking (α = 0.25, ρ = 0.5): solid on f, dashed on g (the two error curves overlap exactly)</LegendItem>
        <LegendItem series="lib-c2">gradient descent with the same line search: solid on f, dashed on g</LegendItem>
        <LegendItem series="lib-c3">filled diamond: optimum f* = 2√2 at x* = (−0.3466, 0); faint crosses in the right panel: A xₖ</LegendItem>
        <LegendItem series="lib-ink">grey curves: level sets f = 3, 4, 6, 10, 20, 35</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f11-3 ───────────────────────── */

const CURVE_START = 0.01

function F113() {
  const win: [number, number] = [-3, 4]
  const inv = useMemo(() => sampleFn(ratioInverse, CURVE_START, 4, 200), [])
  const xl = useMemo(() => sampleFn(ratioXLogX, CURVE_START, 4, 300), [])
  const ex = useMemo(() => sampleFn(ratioExp, -3, 4, 200), [])
  const lc = useMemo(() => sampleFn(ratioLogCosh, -3, 4, 400), [])
  const c = F113_CROSSINGS
  return (
    <Fig
      id="f11-3"
      number="11.4"
      title="The self-concordance ratio: a function is self-concordant where its ratio stays at or below 1."
      note="For each function the curve is |f‴|/(2f″^(3/2)). Where it lies at or below the line at height 1 the function is self-concordant. The logarithm sits exactly on the line, which is why the constant 2 is used in the definition."
    >
      <Plane x={win} y={[0, 2.5]} equal={false} aspect={0.62} maxHeight={420} tickStep={[1, 0.5]} axisLabels={['x', 'ratio']} label={`Self-concordance ratio |f'''|/(2 f''^(3/2)) against x from −3 to 4, vertical range 0 to 2.5. The line at height 1 is the bound; the region above it is not self-concordant. −log x and x − log x sit exactly on the line for x > 0. 1/x rises as 1.0607 times the square root of x and crosses 1 at x = ${dec(c.inverse, 3)}. x log x − log x falls from near 1 at small x to 0.268 at x = 4. e^x falls from 2.24 at x = −3, crossing 1 at x = ${dec(c.exp, 3)}. log(e^x + e^−x) equals |sinh x| and crosses 1 at x = ±${dec(c.logCosh, 3)}.`}>
        <Poly pts={[[win[0], 1], [win[1], 1], [win[1], 2.5], [win[0], 2.5]]} series="lib-c4" opacity={0.1} width={0} />
        <PlaneText at={[win[0], 2.5]} anchor="start" offset={[8, 28]} className={TXT_MUTED}>not self-concordant</PlaneText>
        <Curve pts={lc} series="lib-ink" width={2} dashed />
        <Curve pts={ex} series="lib-c4" width={2.5} />
        <Curve pts={inv} series="lib-c2" width={2.5} />
        <Curve pts={xl} series="lib-c3" width={2.5} />
        <HLine y={1} series="lib-ink" dashed={false} width={1.75} />
        <PolyLine pts={[[CURVE_START, 1], [win[1], 1]]} series="lib-c1" width={4.5} />
        <PlaneText at={[win[0], 1]} anchor="start" offset={[8, 16]} className={TXT}>self-concordance bound</PlaneText>
        <Ring at={[c.exp, 1]} series="lib-c4" r={5.5} label={dec(c.exp, 3)} labelOffset={[-4, -12]} />
        <Ring at={[-c.logCosh, 1]} series="lib-ink" r={5.5} label={`−${dec(c.logCosh, 3)}`} labelOffset={[-6, 20]} />
        <Ring at={[c.logCosh, 1]} series="lib-ink" r={5.5} label={`${dec(c.logCosh, 3)}`} labelOffset={[-30, 24]} />
        <Ring at={[c.inverse, 1]} series="lib-c2" r={5.5} label={dec(c.inverse, 3)} labelOffset={[8, -12]} />
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">−log x and x − log x: ratio exactly 1 for x &gt; 0 (thick, on the line)</LegendItem>
        <LegendItem series="lib-c2">1/x: ratio 1.0607 √x, above the bound for x &gt; 8/9 (crossing at {dec(c.inverse, 3)})</LegendItem>
        <LegendItem series="lib-c3">x log x − log x: ratio at most 1 on the plotted range, tending to 1 as x → 0⁺</LegendItem>
        <LegendItem series="lib-c4">eˣ: ratio ½e^(−x/2), above the bound for x &lt; −2 ln 2 = {dec(c.exp, 3)}</LegendItem>
        <LegendItem series="lib-ink">log(eˣ + e⁻ˣ) (dashed): ratio |sinh x|, crossing at x = ±{dec(c.logCosh, 3)}; hollow circles mark the crossings</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i11-2 ───────────────────────── */

function HollowSquare({ at, s = 6, series = 'lib-c3' }: { at: Pt; s?: number; series?: Series }) {
  const { sx, sy } = usePlane()
  return <rect x={sx(at[0]) - s} y={sy(at[1]) - s} width={2 * s} height={2 * s} style={{ fill: 'var(--color-paper)', stroke: `var(--${series})` }} strokeWidth={2.25} />
}

const EDGE_LABELS: { at: Vec2; off: Vec2; text: string }[] = [
  { at: [0, 1], off: [-12, 4], text: '1' },
  { at: [1, 0], off: [0, 18], text: '2' },
  { at: [2, 2], off: [10, -6], text: '3' },
  { at: [2.5, 0.5], off: [12, 14], text: '4' },
  { at: [0.5, 2.5], off: [-12, -6], text: '5' },
]

function I112() {
  const [logT, setLogT] = useState(0)
  const [contours, setContours] = useState(false)
  const [showPath, setShowPath] = useState(true)
  const grid = useMemo(() => centralPathGrid(), [])
  const t = 10 ** logT
  const cen = centralPoint(logT, grid)
  const good = useRef(cen.x)
  const failed = !cen.converged
  if (!failed) good.current = cen.x
  const x = failed ? good.current : cen.x
  const r = slacks(PENTAGON, x)
  const lam = dualPoint(PENTAGON, t, x)
  const cx = PENTAGON.c[0] * x[0] + PENTAGON.c[1] * x[1]
  const trueGap = cx - PENTAGON_PSTAR
  const dualVal = -PENTAGON.b.reduce((s, b, i) => s + b * lam[i], 0)
  const gap = cx - dualVal
  const bound = 5 / t
  const resid = dualResidual(PENTAGON, lam)
  const pathPts: Pt[] = grid.map((g) => [g.x[0], g.x[1]])
  const levelSegs = useMemo(() => {
    if (!contours) return []
    const psi0 = barrierObjective(PENTAGON, t, x)
    return [0.5, 1, 2, 4].flatMap((d) => contourSegments((a, b) => barrierObjective(PENTAGON, t, [a, b]), [-0.5, 3.5], [-0.5, 3.5], 160, 160, psi0 + d))
  }, [contours, t, x])
  const lamMax = Math.max(1.8, ...lam) * 1.1
  const barTicks = niceTicks(0, lamMax, 4).filter((v) => v <= lamMax)
  const reset = () => {
    setLogT(0)
    setContours(false)
    setShowPath(true)
  }
  const shift = (d: number) => setLogT((v) => Math.round(Math.min(PATH_LOG_RANGE[1], Math.max(PATH_LOG_RANGE[0], v + d)) * 100) / 100)
  return (
    <Fig
      id="i11-2"
      number="11.5"
      kind="Interactive"
      title="Slide along the central path of a linear program and watch the duality gap certificate."
      note="The shaded pentagon is the feasible set and the curve is the central path, from the analytic center (square) to the optimal vertex (diamond). For every t the dual bars are feasible multipliers whose value is exactly 5/t below the primal value, so the true gap (readout) is always at most 5/t."
    >
      <PanelGrid cols={2}>
        <Panel title="feasible set and central path">
          <Plane x={[-0.5, 3.5]} y={[-0.5, 3.5]} tickStep={1} axisLabels={['x₁', 'x₂']} maxHeight={420} label={`Linear program: minimise −x1 − 2 x2 over the pentagon with vertices (0,0), (2,0), (3,1), (1,3), (0,2); edges numbered 1 to 5. The central path runs from the analytic center (1.333, 1.333) to the optimal vertex (1, 3). The central point for t = ${sig(t, 4)} is at (${dec(x[0], 6)}, ${dec(x[1], 6)}); the dashed line is the objective level through it.`}>
            <Poly pts={PENTAGON_VERTICES} series="lib-c1" opacity={0.15} width={2} />
            {EDGE_LABELS.map((e) => <PlaneText key={e.text} at={e.at} anchor="middle" offset={e.off} className={TXT}>{e.text}</PlaneText>)}
            {contours ? <Segments segs={levelSegs} muted width={1} opacity={0.7} /> : null}
            {showPath ? <Curve pts={pathPts} series="lib-c3" width={2.5} /> : null}
            <CLine p={x} d={[2, -1]} series="lib-c2" width={1.75} dash="6 5" />
            <HollowSquare at={ANALYTIC_CENTER} />
            <Diamond at={PENTAGON_OPT} series="lib-c1" />
            <SDot at={x} series="lib-c2" r={6} />
          </Plane>
        </Panel>
        <Panel title="dual point λᵢ = 1/(t rᵢ) (bars) and optimal duals (marks)">
          <Plane x={[0.4, 5.6]} y={[0, lamMax]} equal={false} bare aspect={0.9} maxHeight={420} label={`Bars of the five dual values ${lam.map((l) => dec(l, 4)).join(', ')} for t = ${sig(t, 4)}, with markers at the optimal dual values 0, 0, 1.5, 0, 0.5.`}>
            <TickGrid xTicks={[1, 2, 3, 4, 5].map((v) => ({ v, label: `λ${'₁₂₃₄₅'[v - 1]}` }))} yTicks={barTicks.map((v) => ({ v, label: String(v) }))} />
            {lam.map((l, i) => <Poly key={i} pts={[[i + 1 - 0.3, 0], [i + 1 + 0.3, 0], [i + 1 + 0.3, l], [i + 1 - 0.3, l]]} series="lib-c4" opacity={0.7} width={0} />)}
            {PENTAGON_DUAL_OPT.map((v, i) => <PolyLine key={i} pts={[[i + 1 - 0.42, v], [i + 1 + 0.42, v]]} series="lib-ink" width={3} />)}
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">pentagon (feasible set; edges 1 to 5 as numbered) and the optimal vertex (1, 3), filled diamond</LegendItem>
        <LegendItem series="lib-c3">central path for log₁₀ t from −2 to 4; hollow square: the analytic center (4/3, 4/3)</LegendItem>
        <LegendItem series="lib-c2">current central point x*(t) and its objective level line (dashed)</LegendItem>
        <LegendItem series="lib-c4">dual bars λᵢ; dark marks: optimal duals 0, 0, 1.5, 0, 0.5</LegendItem>
      </LegendList>
      <div className="mt-6 space-y-6">
        <ControlGrid max={1}>
          <NumField label="log₁₀ t" value={logT} min={-2} max={4} step={0.01} onChange={(v) => setLogT(Math.round(v * 100) / 100)} format={(v) => dec(v, 2)} />
        </ControlGrid>
        <ButtonRow label="t controls">
          <ActionButton onClick={() => shift(1)} disabled={logT >= PATH_LOG_RANGE[1]}>×10</ActionButton>
          <ActionButton onClick={() => shift(-1)} disabled={logT <= PATH_LOG_RANGE[0]}>÷10</ActionButton>
          <ActionButton pressed={contours} onClick={() => setContours((v) => !v)}>show barrier contours</ActionButton>
          <ActionButton pressed={showPath} onClick={() => setShowPath((v) => !v)}>show central path</ActionButton>
        </ButtonRow>
        <ResetButton onClick={reset} />
      </div>
      <Lines>
        <p>t = {sig(t, 4)}; x*(t) = ({dec(x[0], 6)}, {dec(x[1], 6)})</p>
        <p>slacks r = ({r.map((v) => dec(v, 6)).join(', ')})</p>
        <p>cᵀx* = {dec(cx, 6)}; true gap cᵀx* + 7 = {sci(trueGap, 4)}; guaranteed gap 5/t = {sci(bound, 4)}</p>
        <p>dual value −bᵀλ = {dec(dualVal, 6)}; duality gap cᵀx* + bᵀλ = {dec(gap, 6)}</p>
        <p>dual residual ‖Aᵀλ + c‖∞ = {sci(resid, 3)}; Newton iterations for this centering: {cen.newtonSteps}</p>
        {failed ? <p className="font-semibold">centering did not converge: showing the previous point</p> : null}
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f11-4 ───────────────────────── */

const MUS = [2, 10, 50, 150]
const MU_SERIES: Series[] = ['lib-c1', 'lib-c2', 'lib-c3', 'lib-c4']

function F114() {
  const runs = useMemo(() => MUS.map((mu) => barrierRun(mu)), [])
  const lines = useMemo(() => runs.map((r) => staircase(r).map((p): Pt => [p[0], Math.log10(p[1])])), [runs])
  const insetTicks = MUS.map((mu) => ({ v: Math.log10(mu), label: String(mu) }))
  return (
    <Fig
      id="f11-4"
      number="11.6"
      title="The barrier method's trade-off: duality gap against total Newton steps for several values of mu."
      note="Each staircase is one run of the barrier method on a 50-constraint LP; horizontal runs are Newton steps inside one centering, vertical drops are the increases t → μt. Small μ (2) needs 27 cheap centerings; μ = 10 to 150 need 5 to 9 centerings of 2 to 8 Newton steps each."
    >
      <LogPlot x={[0, 80]} yExp={[-9, 2]} yStep={1} xTicks={ticks(0, 80, 10, 0)} xLabel="Newton steps" yLabel="duality gap bound n/t" aspect={0.62} maxHeight={420} label={`Duality gap bound n/t against cumulative Newton steps for four values of mu on a logarithmic axis from 1e-9 to 100. ${runs.map((r) => `mu ${r.mu}: ${r.steps.length} centerings, ${r.total} Newton steps in total`).join('; ')}. A dotted line marks the target 1e-6.`}>
        <HLine y={-6} dotted width={1.5} />
        <PlaneText at={[80, -6]} anchor="end" offset={[-4, -6]} className={TXT_MUTED}>ε = 10⁻⁶</PlaneText>
        {lines.map((l, i) => <PolyLine key={MUS[i]} pts={l} series={MU_SERIES[i]} width={2.25} />)}
      </LogPlot>
      <LegendList>
        {runs.map((r, i) => (
          <LegendItem key={r.mu} series={MU_SERIES[i]}>μ = {r.mu} ({r.steps.length}, {r.total}): (centerings, total Newton steps)</LegendItem>
        ))}
      </LegendList>
      <div className="mt-4 max-w-md">
        <Panel title="inset: total Newton steps against μ (log scale)">
          <Plane x={[Math.log10(1.5), Math.log10(220)]} y={[0, 90]} equal={false} bare aspect={0.5} maxHeight={220} label={`Total Newton steps against mu on a logarithmic horizontal axis: ${runs.map((r) => `mu ${r.mu}: ${r.total}`).join(', ')}.`}>
            <TickGrid xTicks={insetTicks} yTicks={ticks(0, 80, 20, 0)} xLabel="μ" yLabel="total" />
            <PolyLine pts={runs.map((r): Pt => [Math.log10(r.mu), r.total])} series="lib-ink" width={1} opacity={0.6} />
            {runs.map((r, i) => (
              <g key={r.mu}>
                <SDot at={[Math.log10(r.mu), r.total]} series={MU_SERIES[i]} r={5} />
                <PlaneText at={[Math.log10(r.mu), r.total]} anchor="middle" offset={[0, -10]} className={TXT}>{String(r.total)}</PlaneText>
              </g>
            ))}
          </Plane>
        </Panel>
      </div>
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch11Visual({ id }: { id: string }) {
  switch (id) {
    case 'f11-1':
      return <F111 />
    case 'i11-1':
      return <I111 />
    case 'f11-2':
      return <F112 />
    case 'f11-3':
      return <F113 />
    case 'i11-2':
      return <I112 />
    case 'f11-4':
      return <F114 />
    default:
      return null
  }
}

