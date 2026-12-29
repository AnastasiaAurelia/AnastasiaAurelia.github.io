import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton } from '@/components/long-form/chart-kit'
import { ActionButton, Arrow, ButtonRow, DragPoint, LegendItem, ParamPlot, Plane, PlaneText, Poly, PolyLine, Segment, usePlane, FnPlot, type Vec2 } from '@/components/library/viz-kit'
import { HLine, TickGrid, VLine } from '@/components/library/plot-kit'
import { CLine, Fig, LegendList, Lines, LogPlot, NumField, Panel, PanelGrid, SDot, StarMark, ticks } from './shared'
import { clipHalfPlane, dec, rectPoly, sci, type Pt } from './math-shared'
import {
  F141_ACCEPTED_PATH,
  F141_PANELS,
  F142_XK,
  F143_LEVELS,
  I142_DEFAULT,
  I142_STATIONARY_TOL,
  MULTIPLIER,
  OPTIMUM,
  SCP_DEFAULTS,
  angleDeg,
  biconvexContour,
  biconvexF,
  ccpHat,
  ccpIterates,
  ccpNext,
  ccpPhi,
  eig2,
  eigPath,
  eigStep,
  isPD,
  levelEllipse,
  norm2,
  quad,
  scpRun,
  sinAngle,
  type Sym2,
} from './math-ch14'

const TXT = 'fill-ink text-[12px]'
const TXT_MUTED = 'fill-ink-muted text-[11px]'

const box = (c: Pt, rho: number): Pt[] => rectPoly([c[0] - rho, c[0] + rho], [c[1] - rho, c[1] + rho])
const snap = (v: number, step: number): number => Number((Math.round(v / step) * step).toFixed(6))

/** Small grey × marking a rejected trial point. */
function GreyCross({ at, size = 4.5 }: { at: Pt; size?: number }) {
  const { sx, sy } = usePlane()
  const x = sx(at[0])
  const y = sy(at[1])
  return (
    <g style={{ stroke: 'var(--color-ink-muted)' }} strokeWidth={1.75} strokeLinecap="round">
      <line x1={x - size} y1={y - size} x2={x + size} y2={y + size} />
      <line x1={x - size} y1={y + size} x2={x + size} y2={y - size} />
    </g>
  )
}

/** Level lines x₁ + x₂ = c, c = −1, 0, 1, as thin dotted grey lines. */
function LevelLines() {
  return (
    <>
      {[-1, 0, 1].map((c) => <CLine key={c} p={[c / 2, c / 2]} d={[1, -1]} width={1} dash="2 4" opacity={0.45} />)}
    </>
  )
}

/* ───────────────────────── f14-1 ───────────────────────── */

function F141Panel({ idx }: { idx: 0 | 1 }) {
  const P = F141_PANELS[idx]
  const x0: Pt = [1, 0]
  const nearest: Pt = [P.xTilde[0] / Math.hypot(...P.xTilde), P.xTilde[1] / Math.hypot(...P.xTilde)]
  return (
    <Panel title={`ρ = ${P.rho}`}>
      <Plane x={[-1.8, 1.8]} y={[-1.8, 1.8]} tickStep={1} maxHeight={360} label={`Trust-region step on the circle problem with box half-width ${P.rho} around x(0) = (1, 0): the linearised constraint is the vertical line x1 = 1, the subproblem solution is (${dec(P.xTilde[0], 2)}, ${dec(P.xTilde[1], 2)}) at radius ${dec(Math.hypot(...P.xTilde), 4)}. The step is ${P.accepted ? 'accepted' : 'rejected'}: predicted decrease ${dec(P.dHat, 2)}, actual decrease ${dec(P.delta, 3)}.${idx === 1 ? ' The path of accepted iterates of Worked example 14.8 runs from (1, 0) along the circle towards the optimum (−0.7071, −0.7071).' : ''}`}>
        <LevelLines />
        <Poly pts={box(x0, P.rho)} series="lib-c3" opacity={0.15} width={2} />
        <ParamPlot p={(t) => [Math.cos(t), Math.sin(t)]} t={[0, 2 * Math.PI]} series="lib-c1" width={2.25} />
        <CLine p={[1, 0]} d={[0, 1]} series="lib-c2" dash="7 5" width={2} />
        {idx === 1 ? (
          <>
            <PolyLine pts={F141_ACCEPTED_PATH} series="lib-c4" width={1.5} />
            {F141_ACCEPTED_PATH.slice(1).map((p, i) => <SDot key={i} at={p} series="lib-c4" r={3} />)}
          </>
        ) : null}
        <Segment a={P.xTilde} b={nearest} className="stroke-ink-muted" width={2} />
        <StarMark at={OPTIMUM} series="lib-c4" r={8} />
        <SDot at={x0} series="lib-c1" r={5} />
        <SDot at={P.xTilde} series="lib-c3" r={5.5} />
        <PlaneText at={x0} anchor="start" offset={[8, -8]} className={TXT}>x(0)</PlaneText>
        <PlaneText at={P.xTilde} anchor="start" offset={[8, 16]} className={TXT}>x̃</PlaneText>
        {idx === 0 ? <PlaneText at={[1.8, -1.2]} anchor="end" offset={[-4, 0]} className={TXT_MUTED}>true constraint error</PlaneText> : null}
        <PlaneText at={[-1.8, 1.8]} anchor="start" offset={[6, 18]} className={TXT}>{`${P.accepted ? 'accepted' : 'rejected'}: δ̂ = ${dec(P.dHat, 2)}, δ = ${P.delta === 0 ? '0' : dec(P.delta, 3)}`}</PlaneText>
      </Plane>
    </Panel>
  )
}

function F141() {
  return (
    <Fig
      id="f14-1"
      number="14.1"
      title="The linearised circle leaves the true circle, and a box that is too large gives a step the true merit function rejects."
      note="The circle is the feasible set; the dashed line is the linearised constraint at x(0) = (1, 0) and the box is the trust region. The model is exact at the current point, and its error is the squared distance moved, so a large box lets the solution drift far off the circle. Left: rejected; right: accepted."
    >
      <PanelGrid cols={2}>
        <F141Panel idx={0} />
        <F141Panel idx={1} />
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">unit circle (feasible set) and the current point x(0) = (1, 0); star: the optimum (−0.7071, −0.7071); thin dotted lines: x₁ + x₂ = −1, 0, 1</LegendItem>
        <LegendItem series="lib-c2">dashed: the linearised constraint ĥ = 2(x₁ − 1) = 0</LegendItem>
        <LegendItem series="lib-c3">trust box (shaded) and the subproblem solution x̃; the grey segment from x̃ to the nearest circle point is the true constraint error (h(x̃) = 0.25 at radius 1.1180 left, 0.0625 at radius 1.0308 right)</LegendItem>
        <LegendItem series="lib-c4">right panel: the accepted iterates of Worked example 14.8</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i14-1 ───────────────────────── */

type ScpControls = { x1: number; x2: number; rho0: number; lambda: number; alpha: number; betaS: number; betaF: number }
const SCP_CTRL_DEFAULT: ScpControls = { x1: 1, x2: 0, rho0: 0.5, lambda: 2, alpha: 0.1, betaS: 1.1, betaF: 0.5 }

function I141() {
  const [c, setC] = useState<ScpControls>(SCP_CTRL_DEFAULT)
  const [steps, setSteps] = useState(0)
  const params = useMemo(() => ({ ...SCP_DEFAULTS, x0: [c.x1, c.x2] as Pt, rho0: c.rho0, lambda: c.lambda, alpha: c.alpha, betaS: c.betaS, betaF: c.betaF }), [c])
  const s = useMemo(() => scpRun(params, steps), [params, steps])
  const set = (patch: Partial<ScpControls>) => {
    setC((p) => ({ ...p, ...patch }))
    setSteps(0)
  }
  const last = s.trials.length ? s.trials[s.trials.length - 1] : null
  const [xk1, xk2] = s.x
  const nx = norm2(s.x)
  const tangentP: Pt | null = nx > 1e-12 ? [(xk1 * (nx + 1)) / (2 * nx), (xk2 * (nx + 1)) / (2 * nx)] : null
  const violation = Math.abs(nx - 1)
  const blocked = s.stalled || s.exhausted || s.capped
  const advance = (n: number) => setSteps(scpRun(params, s.k + n).k)
  const kMax = Math.max(10, s.k)
  const phiLo = Math.min(-1.5, ...s.phiHistory) - 0.1
  const phiHi = Math.max(...s.phiHistory, 0.5) + 0.1
  const logRho = s.rhoHistory.map((r) => Math.log10(Math.max(r, 1e-12)))
  const eLo = Math.floor(Math.min(...logRho, -1)) - 0
  const eHi = Math.max(Math.ceil(Math.max(...logRho)), eLo + 1)
  const xt = ticks(0, kMax, kMax <= 20 ? 5 : kMax <= 60 ? 10 : 50, 0)
  const lowLam = c.lambda <= MULTIPLIER
  return (
    <Fig
      id="i14-1"
      number="14.2"
      kind="Interactive"
      title="Run sequential convex programming on the circle problem and watch the trust region grow and shrink."
      note="The path shows accepted iterates; crosses mark rejected trial points. The box is the trust region. Accepting enlarges the box by βs, rejecting shrinks it by βf. The merit function φ includes the constraint violation, so it can fall while the iterate is still off the circle."
    >
      <Plane x={[-2, 2]} y={[-2, 2]} tickStep={1} maxHeight={460} label={`Sequential convex programming on the circle problem, iteration ${s.k}: current point (${dec(xk1, 4)}, ${dec(xk2, 4)}), trust-box half-width ${dec(s.rho, 4)}, merit φ = ${dec(s.phi, 4)}, constraint violation ${violation < 1e-3 ? sci(violation, 3) : dec(violation, 4)}. ${s.path.length - 1} accepted and ${s.rejected.length} rejected steps so far.`}>
        <LevelLines />
        <ParamPlot p={(t) => [Math.cos(t), Math.sin(t)]} t={[0, 2 * Math.PI]} series="lib-c1" width={2} />
        {!s.exhausted ? <Poly pts={box(s.x, s.rho)} series="lib-c3" opacity={0.12} width={1.75} /> : null}
        {tangentP ? <CLine p={tangentP} d={[-xk2, xk1]} series="lib-c2" dash="7 5" width={1.75} /> : null}
        <PolyLine pts={s.path} series="lib-c4" width={1.75} />
        {s.path.slice(0, -1).map((p, i) => <SDot key={i} at={p} series="lib-c4" r={2.75} />)}
        {s.rejected.map((p, i) => <GreyCross key={i} at={p} />)}
        {last ? <SDot at={last.xTilde} series="lib-c3" r={5.5} ring /> : null}
        <StarMark at={OPTIMUM} series="lib-c4" r={7} />
        <SDot at={s.x} series="lib-c1" r={5.5} />
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">unit circle and the current point; dotted grey lines: x₁ + x₂ = −1, 0, 1; star: the optimum</LegendItem>
        <LegendItem series="lib-c3">trust box (shaded); hollow dot: the last subproblem solution x̃</LegendItem>
        <LegendItem series="lib-c2">dashed: the linearised constraint at the current point</LegendItem>
        <LegendItem series="lib-c4">path of accepted iterates; grey crosses: rejected trial points</LegendItem>
      </LegendList>
      <PanelGrid cols={2}>
        <Panel title="merit function φ(x(k)) against k">
          <Plane x={[0, kMax]} y={[phiLo, phiHi]} equal={false} bare aspect={0.6} maxHeight={240} label={`Merit function against iteration k: from ${dec(s.phiHistory[0], 4)} at k = 0 to ${dec(s.phiHistory[s.phiHistory.length - 1], 4)} at k = ${s.k}.`}>
            <TickGrid xTicks={xt} yTicks={ticks(Math.ceil(phiLo), Math.floor(phiHi), 1, 0)} xLabel="k" />
            <HLine y={-Math.SQRT2} dotted width={1.25} />
            <PolyLine pts={s.phiHistory.map((v, k) => [k, v] as Pt)} series="lib-c1" width={2} />
            <SDot at={[s.k, s.phiHistory[s.phiHistory.length - 1]]} series="lib-c1" r={4.5} />
          </Plane>
        </Panel>
        <Panel title="trust radius ρ_k against k (logarithmic)">
          <LogPlot x={[0, kMax]} yExp={[eLo, eHi]} xTicks={xt} xLabel="k" aspect={0.6} maxHeight={240} label={`Trust-region half-width against iteration k on a logarithmic axis: ${dec(s.rhoHistory[0], 4)} at k = 0 and ${dec(s.rho, 4)} at k = ${s.k}.`}>
            <PolyLine pts={logRho.map((v, k) => [k, v] as Pt)} series="lib-c3" width={2} />
            <SDot at={[s.k, logRho[logRho.length - 1]]} series="lib-c3" r={4.5} />
          </LogPlot>
        </Panel>
      </PanelGrid>
      <div className="mt-6 space-y-6">
        <ControlGrid max={3}>
          <NumField label="Start x₁⁽⁰⁾" value={c.x1} min={-2} max={2} step={0.05} onChange={(v) => set({ x1: snap(v, 0.05) })} format={(v) => dec(v, 2)} />
          <NumField label="Start x₂⁽⁰⁾" value={c.x2} min={-2} max={2} step={0.05} onChange={(v) => set({ x2: snap(v, 0.05) })} format={(v) => dec(v, 2)} />
          <NumField label="Initial radius ρ₀" value={c.rho0} min={0.02} max={1.5} step={0.01} onChange={(v) => set({ rho0: snap(v, 0.01) })} format={(v) => dec(v, 2)} />
          <NumField label="Penalty λ" value={c.lambda} min={0.1} max={5} step={0.1} onChange={(v) => set({ lambda: snap(v, 0.1) })} format={(v) => dec(v, 1)} />
          <NumField label="Acceptance threshold α" value={c.alpha} min={0.01} max={0.5} step={0.01} onChange={(v) => set({ alpha: snap(v, 0.01) })} format={(v) => dec(v, 2)} />
          <NumField label="Success factor βs" value={c.betaS} min={1} max={2} step={0.05} onChange={(v) => set({ betaS: snap(v, 0.05) })} format={(v) => dec(v, 2)} />
          <NumField label="Failure factor βf" value={c.betaF} min={0.1} max={0.9} step={0.05} onChange={(v) => set({ betaF: snap(v, 0.05) })} format={(v) => dec(v, 2)} />
        </ControlGrid>
        <ButtonRow label="Run">
          <ActionButton onClick={() => advance(1)} disabled={blocked}>Step</ActionButton>
          <ActionButton onClick={() => advance(10)} disabled={blocked}>Run 10</ActionButton>
          <ResetButton onClick={() => { setC(SCP_CTRL_DEFAULT); setSteps(0) }} />
        </ButtonRow>
      </div>
      <Lines>
        <p>{`k = ${s.k} · x(k) = (${dec(xk1, 4)}, ${dec(xk2, 4)}) · ρ_k = ${dec(s.rho, 4)} · φ(x(k)) = ${dec(s.phi, 4)}`}</p>
        <p>{`next trial: accept if δ ≥ α δ̂ with α = ${dec(c.alpha, 2)}, then ρ → βs ρ = ${dec(s.rho * c.betaS, 4)}; otherwise ρ → βf ρ = ${dec(s.rho * c.betaF, 4)} · penalty weight λ = ${dec(c.lambda, 1)}`}</p>
        <p>{last ? `last trial: δ̂ = ${dec(last.dHat, 4)}, δ = ${dec(last.delta, 4)}: ${last.accepted ? 'accepted' : 'rejected'}` : 'last trial: none yet (press Step)'}</p>
        <p>{`constraint violation |‖x‖² − 1| = ${violation < 1e-3 ? sci(violation, 3) : dec(violation, 4)}`}</p>
        {!lowLam ? <p>{`gap φ(x(k)) + √2 = ${dec(s.phi + Math.SQRT2, 4)}`}</p> : null}
        {lowLam ? <p className="font-semibold">λ is below the multiplier 0.7071: the penalty minimiser is not on the circle</p> : null}
        {s.stalled ? <p className="font-semibold">no predicted decrease: stationary point of the model</p> : null}
        {s.exhausted ? <p className="font-semibold">trust region has shrunk to numerical precision; Reset</p> : null}
        {s.capped ? <p className="font-semibold">history limit of 200 iterations reached; Reset to start again</p> : null}
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f14-2 ───────────────────────── */

function F142() {
  const xk = F142_XK
  const xp = ccpNext(xk)
  const it = ccpIterates()
  const fHatAt = ccpHat(xp, xk)
  const phiAt = ccpPhi(xp)
  const offs: Vec2[] = [[-10, -12], [12, -12], [-12, -14], [0, -28], [14, -14]]
  return (
    <Fig
      id="f14-2"
      number="14.3"
      title="The convex-concave procedure replaces the subtracted convex part by its tangent, and the convexified function lies above the true one."
      note="The solid blue curve is the true function x⁴ − 2x²; the orange curve is the convexified function built at x_k = 0.5 by linearising the subtracted part 2x². It touches the true curve at x_k and lies above it everywhere, so no trust region is needed. The orange minimiser is x = 0.794, where the true value is even lower than the orange minimum."
    >
      <Plane x={[-1.6, 1.6]} y={[-1.2, 1.5]} equal={false} aspect={0.62} maxHeight={430} tickStep={[0.5, 0.5]} axisLabels={['x', 'y']} label={`The true function φ(x) = x⁴ − 2x² (minima −1 at x = ±1, local maximum 0 at x = 0) and the convexified function x⁴ − 2x + 0.5 built at x_k = 0.5. Both equal ${dec(ccpPhi(xk), 4)} at x_k; the convexified minimum is at x = ${dec(xp, 4)} with value ${dec(fHatAt, 5)}, where the true value is ${dec(phiAt, 5)}, an extra decrease of ${dec(fHatAt - phiAt, 4)}. The iterates 0.5, 0.7937, 0.9259, 0.9747, 0.9915 climb down the true curve towards x = 1.`}>
        {[xk, xp, 1].map((v, i) => <VLine key={i} x={v} dotted width={1.25} />)}
        <FnPlot f={(x) => ccpHat(x, xk)} series="lib-c2" width={2.5} />
        <FnPlot f={ccpPhi} series="lib-c1" width={3} />
        <Segment a={[xp, fHatAt]} b={[xp, phiAt]} className="stroke-ink" width={2.25} />
        <PlaneText at={[xp, (fHatAt + phiAt) / 2]} anchor="start" offset={[8, 4]} className={TXT}>{`extra decrease ${dec(fHatAt - phiAt, 4)}`}</PlaneText>
        <SDot at={[xk, ccpPhi(xk)]} series="lib-c1" r={5.5} />
        <SDot at={[xp, fHatAt]} series="lib-c2" r={5} />
        {it.map((v, k) => <SDot key={k} at={[v, ccpPhi(v)]} series="lib-c3" r={k === 0 ? 3 : 4} />)}
        {it.map((v, k) => <PlaneText key={`n${k}`} at={[v, ccpPhi(v)]} anchor="middle" offset={offs[k]} className={TXT_MUTED}>{String(k)}</PlaneText>)}
        <SDot at={[0, 0]} series="lib-c1" r={5} ring />
        <PlaneText at={[0, 0]} anchor="middle" offset={[0, -12]} className={TXT}>stuck if x₀ = 0</PlaneText>
        <PlaneText at={[xk, 1.5]} anchor="end" offset={[-4, 14]} className={TXT_MUTED}>x_k</PlaneText>
        <PlaneText at={[1, 1.5]} anchor="start" offset={[4, 14]} className={TXT_MUTED}>x = 1</PlaneText>
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">φ(x) = x⁴ − 2x² (true function); dot at x_k = 0.5, φ = −0.4375; hollow dot: the fixed point x = 0</LegendItem>
        <LegendItem series="lib-c2">f̂(x) = x⁴ − 2x + 0.5 (convexified at x_k); its minimiser x⁺ = 0.5^(1/3) = {dec(xp, 5)} has f̂ = {dec(fHatAt, 5)} and φ = {dec(phiAt, 5)}</LegendItem>
        <LegendItem series="lib-c3">iterates x(k+1) = (x(k))^(1/3) on the true curve, numbered k = 0…4: {it.map((v) => dec(v, 5)).join(', ')}; dotted verticals at x_k, x⁺ and the limit x = 1 (φ = −1)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f14-3 ───────────────────────── */

function SliceInset({ title, label }: { title: string; label: string }) {
  return (
    <Panel title={title}>
      <Plane x={[-1, 3]} y={[0, 10]} equal={false} bare aspect={0.55} maxHeight={200} label={label}>
        <TickGrid xTicks={ticks(-1, 3, 1, 0)} yTicks={ticks(0, 10, 2, 0)} />
        <FnPlot f={(t) => biconvexF(t, 1)} series="lib-c2" width={2.25} samples={200} />
        <VLine x={1} dotted width={1.25} />
        <SDot at={[1, 2]} series="lib-c2" r={5} />
        <PlaneText at={[1, 2]} anchor="start" offset={[8, -8]} className={TXT}>min 2 at 1</PlaneText>
      </Plane>
    </Panel>
  )
}

function F143() {
  return (
    <Fig
      id="f14-3"
      number="14.5"
      title="A coordinate-wise optimum that is not a joint optimum: alternating minimisation stuck at (1, 1)."
      note="Contour lines of F(u, v) = |u + v| + 3|u − v|. From (1, 1) neither axis-parallel line offers an improvement (the insets show each slice has its minimum at the point), but the diagonal does. Alternating minimisation, which only moves along the axes, therefore stops at (1, 1)."
    >
      <Plane x={[-2, 2]} y={[-2, 2]} tickStep={1} axisLabels={['u', 'v']} maxHeight={440} label="Contours F = 1, 2, 4, 6 and 8 of F(u, v) = |u + v| + 3|u − v|, parallelograms with corners on the diagonal u = v and the anti-diagonal. The point P = (1, 1) has F = 2 and is optimal along the horizontal and the vertical line through it; the diagonal move to the origin lowers F to 0.">
        {F143_LEVELS.map((c) => (
          <g key={c}>
            <Poly pts={biconvexContour(c)} series="lib-c1" opacity={0} width={1.25} />
            <PlaneText at={[c / 4, 0]} anchor="middle" offset={[0, -6]} className={TXT_MUTED}>{String(c)}</PlaneText>
          </g>
        ))}
        <CLine p={[1, 1]} d={[1, 0]} series="lib-c2" dash="7 5" width={1.75} />
        <CLine p={[1, 1]} d={[0, 1]} series="lib-c2" dash="7 5" width={1.75} />
        <Arrow from={[0.93, 0.93]} to={[0.05, 0.05]} series="lib-c3" width={2.5} />
        <SDot at={[1, 1]} series="lib-c2" r={6} />
        <SDot at={[0, 0]} series="lib-c3" r={5.5} />
        <PlaneText at={[1, 1]} anchor="end" offset={[-10, -10]} className={TXT}>P = (1, 1), F = 2</PlaneText>
        <PlaneText at={[0.45, 0.45]} anchor="start" offset={[8, 18]} className={TXT}>joint move</PlaneText>
        <PlaneText at={[0, 0]} anchor="end" offset={[-8, 18]} className={TXT}>F = 0</PlaneText>
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">contours of F (the numbers on the horizontal axis are the levels 1, 2, 4, 6, 8)</LegendItem>
        <LegendItem series="lib-c2">P = (1, 1): F = 2, optimal in u and in v; dashed: the two axis-parallel slices through P</LegendItem>
        <LegendItem series="lib-c3">joint move along the diagonal from (1, 1) to (0, 0): F falls from 2 to 0</LegendItem>
      </LegendList>
      <PanelGrid cols={2}>
        <SliceInset title="slice v = 1: F(u, 1) = |u + 1| + 3|u − 1|" label="F(u, 1) against u from −1 to 3: 6 at u = −1, minimum 2 at u = 1, 10 at u = 3." />
        <SliceInset title="slice u = 1: F(1, v) = |1 + v| + 3|1 − v|" label="F(1, v) against v from −1 to 3: 6 at v = −1, minimum 2 at v = 1, 10 at v = 3." />
      </PanelGrid>
    </Fig>
  )
}

/* ───────────────────────── i14-2 ───────────────────────── */

const I142_WIN: [number, number] = [-2.5, 2.5]
const WIN_POLY = rectPoly(I142_WIN, I142_WIN)
const I142_LEVELS = [2, 3, 5, 8]

function I142() {
  const [P, setP] = useState<Sym2>(I142_DEFAULT.P)
  const [x0, setX0] = useState<Pt>(I142_DEFAULT.x0)
  const [steps, setSteps] = useState(0)
  const pd = isPD(P)
  const e = useMemo(() => (pd ? eig2(P) : null), [P, pd])
  const path = useMemo(() => (pd ? eigPath(P, x0, steps) : [x0]), [P, pd, x0, steps])
  const k = path.length - 1
  const x = path[k]
  const zero = norm2(x) === 0
  const canStep = pd && !zero
  const beta = (1 + norm2(x)) / 2
  const half = useMemo(() => (zero ? [] : clipHalfPlane(WIN_POLY, x, beta)), [x, beta, zero])
  const linePt: Pt | null = zero ? null : [(x[0] * beta) / norm2(x), (x[1] * beta) / norm2(x)]
  const q = pd ? quad(P, x) : NaN
  const gap = e ? q - e.lmin : NaN
  const ang = e?.vmin ? angleDeg(x, e.vmin) : NaN
  const onLarger = !!(e?.vmax && !zero && sinAngle(x, e.vmax) < I142_STATIONARY_TOL)
  const setStart = (p: Pt) => {
    setX0([snap(p[0], 0.05), snap(p[1], 0.05)])
    setSteps(0)
  }
  const setPe = (patch: Partial<Sym2>) => {
    setP((p) => ({ ...p, ...patch }))
    setSteps(0)
  }
  const advance = (n: number) => setSteps(eigPath(P, x0, steps + n).length - 1)
  const reset = () => {
    setP(I142_DEFAULT.P)
    setX0(I142_DEFAULT.x0)
    setSteps(0)
  }
  const levels = e ? [e.lmin, ...I142_LEVELS] : []
  const small = (v: number) => (Math.abs(v) < 1e-3 && v !== 0 ? sci(v, 3) : dec(v, 5))
  return (
    <Fig
      id="i14-2"
      number="14.4"
      kind="Interactive"
      title="Convex-concave steps for the minimum eigenvalue are inverse-iteration steps; watch them rotate towards the smallest eigenvector."
      note="Each iterate x_{k+1} minimises xᵀPx over the half-plane x_kᵀx ≥ β_k and is a rescaled multiple of P⁻¹x_k. The ellipses are level sets of xᵀPx; the unit circle is the infeasible-inside boundary. Iterates rotate towards the long axis of the ellipses, the eigenvector of the smallest eigenvalue."
    >
      <Plane x={I142_WIN} y={I142_WIN} tickStep={1} axisLabels={['x₁', 'x₂']} maxHeight={470} label={`Convex-concave iteration for the smallest eigenvalue of P = [[${dec(P.p11, 1)}, ${dec(P.p12, 1)}], [${dec(P.p12, 1)}, ${dec(P.p22, 1)}]]. ${pd ? `Iteration ${k}: x = (${dec(x[0], 5)}, ${dec(x[1], 5)}), xᵀPx = ${dec(q, 5)}, smallest eigenvalue ${dec(e!.lmin, 5)}.` : 'P is not positive definite, so no step is defined.'}`}>
        {levels.map((c, i) => <Poly key={i} pts={levelEllipse(P, c)} series="lib-ink" opacity={0} width={1} />)}
        <ParamPlot p={(t) => [Math.cos(t), Math.sin(t)]} t={[0, 2 * Math.PI]} muted width={1.75} />
        {e?.vmax ? <CLine p={[0, 0]} d={e.vmax} series="lib-c4" dash="2 4" width={1.25} /> : null}
        {e?.vmin ? <CLine p={[0, 0]} d={e.vmin} series="lib-c4" dash="2 4" width={2.25} label="smallest eigenvector" labelAt={0.12} labelOffset={[8, 14]} /> : null}
        {half.length >= 3 ? <Poly pts={half} series="lib-c2" opacity={0.1} width={0} /> : null}
        {linePt ? <CLine p={linePt} d={[-x[1], x[0]]} series="lib-c2" dash="7 5" width={2} /> : null}
        {path.length > 1 ? <PolyLine pts={path} series="lib-c3" width={1.5} /> : null}
        {path.map((p, i) => (i < k ? <SDot key={i} at={p} series="lib-c3" r={3.5} /> : null))}
        {path.map((p, i) => (i < 6 || i === k ? <PlaneText key={`t${i}`} at={p} anchor="start" offset={[7, -6]} className={TXT_MUTED}>{String(i)}</PlaneText> : null))}
        <SDot at={x} series="lib-c1" r={6} />
        <DragPoint at={x0} onChange={setStart} label="Start point x₀" series="lib-c3" snap={0.05} step={0.05} shiftFactor={10} />
      </Plane>
      <LegendList>
        <LegendItem series="lib-c3">iterates x₀, x₁, … (numbered, joined by thin lines); the draggable dot is the start x₀</LegendItem>
        <LegendItem series="lib-c1">current iterate x_k</LegendItem>
        <LegendItem series="lib-c2">dashed: boundary x_kᵀx = β_k of the half-plane the next step must lie in; the shaded side is the feasible half-plane</LegendItem>
        <LegendItem series="lib-c4">dotted: eigenvector lines, the thick one for the smallest eigenvalue. Grey: unit circle and the level ellipses xᵀPx = λ_min, 2, 3, 5, 8</LegendItem>
      </LegendList>
      <div className="mt-6 space-y-6">
        <ControlGrid max={3}>
          <NumField label="Start x₀,₁" value={x0[0]} min={-2.5} max={2.5} step={0.05} onChange={(v) => setStart([v, x0[1]])} format={(v) => dec(v, 2)} />
          <NumField label="Start x₀,₂" value={x0[1]} min={-2.5} max={2.5} step={0.05} onChange={(v) => setStart([x0[0], v])} format={(v) => dec(v, 2)} />
          <NumField label="P₁₁" value={P.p11} min={0.5} max={5} step={0.1} onChange={(v) => setPe({ p11: snap(v, 0.1) })} format={(v) => dec(v, 1)} />
          <NumField label="P₁₂ = P₂₁" value={P.p12} min={-2} max={2} step={0.1} onChange={(v) => setPe({ p12: snap(v, 0.1) })} format={(v) => dec(v, 1)} />
          <NumField label="P₂₂" value={P.p22} min={0.5} max={5} step={0.1} onChange={(v) => setPe({ p22: snap(v, 0.1) })} format={(v) => dec(v, 1)} />
        </ControlGrid>
        <ButtonRow label="Run">
          <ActionButton onClick={() => advance(1)} disabled={!canStep}>Step</ActionButton>
          <ActionButton onClick={() => advance(10)} disabled={!canStep}>Run 10</ActionButton>
          <ResetButton onClick={reset} />
        </ButtonRow>
      </div>
      <Lines>
        <p>{`k = ${k} · x_k = (${dec(x[0], 5)}, ${dec(x[1], 5)}) · ‖x_k‖₂ = ${dec(Math.hypot(x[0], x[1]), 5)}`}</p>
        {pd ? (
          <>
            <p>{`x_kᵀPx_k = ${dec(q, 5)} · λ_min(P) = ${dec(e!.lmin, 5)} · gap = ${small(gap)}`}</p>
            <p>{`angle to the smallest eigenvector: ${Number.isFinite(ang) ? `${dec(ang, 2)}°` : '—'}`}</p>
          </>
        ) : null}
        {!pd ? <p className="font-semibold">P must be positive definite for the closed-form step</p> : null}
        {pd && zero ? <p className="font-semibold">x = 0: the constraint step is undefined; choose a nonzero start</p> : null}
        {onLarger ? <p className="font-semibold">stationary point: not the minimum eigenvalue; the fixed point is unstable</p> : null}
        {pd && !e?.vmin ? <p>P is a multiple of the identity: every direction is an eigenvector, so the angle is undefined</p> : null}
        {pd && eigStep(P, x) && Math.hypot(...x) < 1 ? <p>x_k is inside the unit disk: the next step jumps outside it (β_k {'<'} 1)</p> : null}
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch14Visual({ id }: { id: string }) {
  switch (id) {
    case 'f14-1':
      return <F141 />
    case 'i14-1':
      return <I141 />
    case 'f14-2':
      return <F142 />
    case 'i14-2':
      return <I142 />
    case 'f14-3':
      return <F143 />
    default:
      return null
  }
}
