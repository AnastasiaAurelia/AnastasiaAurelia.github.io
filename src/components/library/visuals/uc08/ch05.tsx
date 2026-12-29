import { memo, useMemo, useState } from 'react'
import { ControlGrid, ResetButton } from '@/components/long-form/chart-kit'
import { contourSegments } from '@/components/library/contour'
import { ActionButton, Arrow, ButtonRow, DragPoint, LegendItem, Plane, PlaneText, Poly, PolyLine, StrictSliderField, fmtTrim, type Vec2 } from '@/components/library/viz-kit'
import { Curve, HLine, TickGrid, VLine, sampleFn } from '@/components/library/plot-kit'
import { HeatGrid, divergingMix } from '../uc04/field-kit'
import { CLine, DiamondMark, Fig, LegendList, Lines, Panel, PanelGrid, SDot, Segments, SegToggle, ticks } from './shared'
import { Hatch, TriangleMark, NumberLine, stair } from './plots'
import {
  CLARKE,
  F51_BASE,
  F51_TEST,
  F52,
  F53,
  F_INF,
  F55_STEP,
  I51_DEFAULTS,
  I52_DEFAULTS,
  I52_TWIN,
  I52_WINDOW,
  L_TRUE,
  LANDSCAPE_FN,
  MONKEY_LEVELS,
  SADDLES_LEVELS,
  clarkeSlopes,
  dw,
  f52Series,
  gradientRun,
  guaranteeSteps,
  i51Numbers,
  loss55,
  lower5,
  r5,
  step55,
  tangent5,
  upper5,
  violationRuns,
  wellIterates,
  STATIONARY_R,
  type Landscape,
} from './math-ch05'
import { dec, logTicks, sci } from './math-shared'
import type { Pt } from './math-shared'

const num = (v: number) => dec(v, 3)

/* ───────────────────────── f5-1 ───────────────────────── */

function F51() {
  const x = F51_BASE
  const y = F51_TEST
  const up = upper5(x)
  const lo = lower5(x)
  const tan = tangent5(x)
  const band = useMemo(() => {
    const xs = Array.from({ length: 101 }, (_, i) => -2.5 + (5 * i) / 100)
    return [...xs.map((v): Vec2 => [v, up(v)]), ...xs.reverse().map((v): Vec2 => [v, lo(v)])]
  }, [up, lo])
  const rc = useMemo(() => sampleFn(r5, -2.5, 2.5, 300), [])
  const uc = useMemo(() => sampleFn(up, -2.5, 2.5, 200), [up])
  const lc = useMemo(() => sampleFn(lo, -2.5, 2.5, 200), [lo])
  const tc = useMemo(() => sampleFn(tan, -2.5, 2.5, 20), [tan])
  const vals = [
    { v: up(y), label: `U(1.5) = ${num(up(y))}`, s: 'lib-c3' as const },
    { v: r5(y), label: `r(1.5) = ${num(r5(y))}`, s: 'lib-c1' as const },
    { v: tan(y), label: `ℓ(1.5) = ${num(tan(y))}`, s: 'lib-c2' as const },
    { v: lo(y), label: `D(1.5) = ${num(lo(y))}`, s: 'lib-c3' as const },
  ]
  return (
    <Fig
      id="f5-1"
      number="5.1"
      title="Smoothness squeezes a nonconvex function between two parabolas that touch it at the base point."
      note="The solid curve is r(x) = x²/2 + cos 2x, which is not convex near 0. At the base point x = 0.5 the tangent line (dashed) is wrong away from x, but by at most (L/2)(y − x)² with L = 5: the curve stays inside the shaded band between the two parabolas. At y = 1.5 the true value 0.135 lies between −3.018 and 1.982."
    >
      <Plane x={[-2.5, 2.5]} y={[-3.5, 4.5]} equal={false} aspect={0.85} maxHeight={470} axisLabels={['y', 'value']} label="The curve r(y) = y²/2 + cos 2y on −2.5 to 2.5, its tangent line at the base point 0.5, the upper parabola and the lower parabola (L = 5) that touch it there, and the shaded band between them. At y = 1.5 the values are upper 1.982, curve 0.135, tangent −0.518, lower −3.018.">
        <Poly pts={band} series="lib-c3" opacity={0.1} width={0} />
        <Curve pts={tc} series="lib-c2" width={1.75} dashed />
        <Curve pts={uc} series="lib-c3" width={2} />
        <Curve pts={lc} series="lib-c3" width={2} dotted />
        <Curve pts={rc} series="lib-c1" width={3} />
        <VLine x={y} dashed={false} width={1} />
        {vals.map((p) => (
          <g key={p.label}>
            <SDot at={[y, p.v]} series={p.s} r={4.5} />
            <PlaneText at={[y, p.v]} anchor="start" offset={[8, 4]} className="fill-ink text-[11px]">{p.label}</PlaneText>
          </g>
        ))}
        {STATIONARY_R.map((s) => (
          <SDot key={s} at={[s, r5(s)]} series="lib-c4" r={5} ring />
        ))}
        <SDot at={[x, r5(x)]} series="lib-c2" r={5.5} />
        <PlaneText at={[x, r5(x)]} anchor="start" offset={[8, -10]} className="fill-ink text-[12px]">x = 0.5</PlaneText>
        <PlaneText at={[-0.5, up(-0.5)]} anchor="end" offset={[-8, 4]} series="lib-c3">upper model, L = 5</PlaneText>
        <PlaneText at={[-1, lo(-1)]} anchor="end" offset={[-6, 4]} series="lib-c3">lower model</PlaneText>
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">r(x) = x²/2 + cos 2x (hollow rings: its stationary points 0 and ±1.237)</LegendItem>
        <LegendItem series="lib-c2">tangent ℓ(y) = r(0.5) + r′(0.5)(y − 0.5), dashed, and the base point x = 0.5</LegendItem>
        <LegendItem series="lib-c3">upper parabola ℓ + (L/2)(y − x)² (solid), lower parabola ℓ − (L/2)(y − x)² (dotted), band between them shaded</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i5-1 ───────────────────────── */

function I51() {
  const D = I51_DEFAULTS
  const [x, setX] = useState(D.x)
  const [alpha, setAlpha] = useState(D.alpha)
  const [L, setL] = useState(D.L)
  const reset = () => {
    setX(D.x)
    setAlpha(D.alpha)
    setL(D.L)
  }
  const n = useMemo(() => i51Numbers(x, alpha, L), [x, alpha, L])
  const rc = useMemo(() => sampleFn(r5, -2.5, 2.5, 300), [])
  const m = useMemo(() => upper5(x, L), [x, L])
  const mc = useMemo(() => sampleFn(m, -2.5, 2.5, 240), [m])
  const tc = useMemo(() => sampleFn(tangent5(x), -2.5, 2.5, 20), [x])
  const viol = useMemo(() => violationRuns(x, L), [x, L])
  const normCurve = useMemo(() => sampleFn((a) => a * (1 - (L * a) / 2), 0, 0.5, 120), [L])
  const top = Math.max(0.05, ...normCurve.map((p) => p[1]), n.actualNorm ?? 0) * 1.18
  const bottom = Math.min(0, ...normCurve.map((p) => p[1]), n.actualNorm ?? 0) * 1.25 - (Math.min(...normCurve.map((p) => p[1])) < 0 ? 0 : 0.0)
  const yStep = top > 0.4 ? 0.1 : top > 0.2 ? 0.05 : 0.02
  const yTicks = ticks(Math.ceil(bottom / yStep) * yStep, Math.floor(top / yStep) * yStep, yStep, 2)
  const arrowY = -1.25
  const stepDrawn = !n.stationary && !n.noStep
  const modelMin = x - n.g / L
  return (
    <Fig
      id="i5-1"
      number="5.2"
      kind="Interactive"
      title="A gradient step minimizes the quadratic upper model; explore how the guaranteed decrease depends on the step size."
      note="The parabola is the quadratic upper model at the base point; moving α slides the new point along the step direction. The guaranteed value (on the parabola) is always above the true value (on the curve) when L ≥ 5; the gap is the slack. Near x = π/2, where r″ = 5, the slack nearly vanishes."
    >
      <Plane x={[-2.5, 2.5]} y={[-1.5, 4]} equal={false} aspect={0.85} maxHeight={450} axisLabels={['y', 'value']} label={`The curve r, the upper model parabola at the base point x = ${dec(x, 2)} with L = ${fmtTrim(L, 1)}, the tangent line, the new point x⁺ = ${dec(n.xPlus, 5)} on the curve at ${dec(n.rPlus, 5)} and on the parabola at ${dec(n.mPlus, 5)}. Guaranteed decrease ${dec(n.q, 5)}, actual decrease ${dec(n.actual, 5)}, slack ${dec(n.slack, 5)}.`}>
        <Curve pts={tc} series="lib-c2" width={1.5} dashed />
        <Curve pts={mc} series="lib-c3" width={2} />
        {viol.map((run, i) => (
          <PolyLine key={i} pts={run} series="lib-c4" width={5} />
        ))}
        <Curve pts={rc} series="lib-c1" width={2.75} />
        {stepDrawn ? (
          <>
            <VLine x={modelMin} series="lib-c3" dotted dashed={false} width={1.5} />
            <PlaneText at={[modelMin, 3.85]} anchor={modelMin > 1.2 ? 'end' : 'start'} offset={[modelMin > 1.2 ? -5 : 5, 0]} series="lib-c3">step 1/L</PlaneText>
            <PolyLine pts={[[n.xPlus, n.rPlus], [n.xPlus, n.mPlus]]} series="lib-c4" width={3.5} />
            <SDot at={[n.xPlus, n.mPlus]} series="lib-c3" r={5} ring />
            <SDot at={[n.xPlus, n.rPlus]} series="lib-c1" r={5} />
            <PlaneText at={[n.xPlus, (n.rPlus + n.mPlus) / 2]} anchor="start" offset={[8, 4]} series="lib-c4">slack</PlaneText>
            <Arrow from={[x, arrowY]} to={[n.xPlus, arrowY]} series="lib-c2" width={2.5} />
          </>
        ) : null}
        <DragPoint at={[x, r5(x)]} onChange={(p) => setX(Math.max(-2.4, Math.min(2.4, p[0])))} label="Base point x on the curve" series="lib-c2" snap={0.01} step={0.01} shiftFactor={10} />
        <PlaneText at={[x, r5(x)]} anchor="start" offset={[10, -12]} className="fill-ink text-[12px]">x</PlaneText>
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">r(y), with the new point (x⁺, r(x⁺))</LegendItem>
        <LegendItem series="lib-c3">upper model m(y) = r(x) + g(y − x) + (L/2)(y − x)², its value at x⁺ (hollow ring) and its minimizer x − g/L (dotted line)</LegendItem>
        <LegendItem series="lib-c2">tangent line (dashed), the base point (draggable along the curve) and the step x → x⁺ along the bottom</LegendItem>
        <LegendItem series="lib-c4">the vertical segment between the curve and the parabola at x⁺ is the slack{viol.length ? '; thick highlights mark where the parabola is below the curve' : ''}</LegendItem>
      </LegendList>
      <Panel title="guaranteed decrease per unit of g²: α(1 − Lα/2)">
        <Plane x={[0, 0.5]} y={[bottom, top]} equal={false} bare aspect={0.4} maxHeight={220} label={`The normalised guaranteed decrease α(1 − Lα/2) against α from 0 to 0.5 with L = ${fmtTrim(L, 1)}; its maximum is at α = 1/L = ${dec(1 / L, 3)} and it is zero at 2/L = ${dec(2 / L, 3)}. The current α = ${dec(alpha, 3)} gives ${dec(n.qNorm, 4)}${n.actualNorm === null ? '' : ` and the actual normalised decrease is ${dec(n.actualNorm, 4)}`}.`}>
          <TickGrid xTicks={ticks(0, 0.5, 0.1, 1)} yTicks={yTicks} xLabel="α" />
          <HLine y={0} dashed={false} width={1} />
          <Curve pts={normCurve} series="lib-c3" width={2.25} />
          {1 / L <= 0.5 ? (
            <>
              <VLine x={1 / L} dotted dashed={false} width={1.5} />
              <PlaneText at={[1 / L, top]} anchor="start" offset={[5, 12]} className="fill-ink text-[11px]">1/L</PlaneText>
            </>
          ) : null}
          {2 / L <= 0.5 ? (
            <>
              <VLine x={2 / L} dotted dashed={false} width={1.5} />
              <PlaneText at={[2 / L, top]} anchor="start" offset={[5, 12]} className="fill-ink text-[11px]">2/L</PlaneText>
            </>
          ) : null}
          <SDot at={[alpha, n.qNorm]} series="lib-c3" r={5.5} />
          {n.actualNorm !== null ? <SDot at={[alpha, n.actualNorm]} series="lib-c1" r={5} /> : null}
        </Plane>
        <LegendList>
          <LegendItem series="lib-c3">guaranteed α(1 − Lα/2) at the current α</LegendItem>
          <LegendItem series="lib-c1">actual normalised decrease (r(x) − r(x⁺))/g²</LegendItem>
        </LegendList>
      </Panel>
      <div className="mt-6 space-y-6">
        <ControlGrid max={2}>
          <StrictSliderField name="Base point x" label="Base point x" value={x} min={-2.4} max={2.4} step={0.01} onChange={setX} format={(v) => fmtTrim(v, 2)} />
          <StrictSliderField name="Step α" label="Step α" value={alpha} min={0} max={0.5} step={0.005} onChange={setAlpha} format={(v) => fmtTrim(v, 3)} />
          <StrictSliderField name="Smoothness constant L" label="Smoothness constant L" value={L} min={1} max={10} step={0.5} onChange={setL} format={(v) => fmtTrim(v, 1)} />
        </ControlGrid>
        <ButtonRow label="Step size and reset">
          <ActionButton onClick={() => setAlpha(Math.min(0.5, 1 / L))}>snap α to 1/L</ActionButton>
          <ResetButton onClick={reset} />
        </ButtonRow>
      </div>
      <Lines>
        <p>g = r′(x) = {dec(n.g, 5)}; x⁺ = {dec(n.xPlus, 5)}</p>
        <p>r(x) = {dec(n.r, 5)}; r(x⁺) = {dec(n.rPlus, 5)}; m(x⁺) = {dec(n.mPlus, 5)}</p>
        <p>guaranteed decrease q = α(1 − Lα/2) g² = {dec(n.q, 5)}; actual decrease = {dec(n.actual, 5)}; slack = {dec(n.slack, 5)}</p>
        <p>Lα = {dec(n.La, 3)}</p>
        <p className="font-semibold">{n.status}</p>
        {alpha > 0.5 - 1e-12 && 1 / L > 0.5 ? <p>1/L = {dec(1 / L, 3)} is beyond the slider maximum 0.5; α is held at 0.5</p> : null}
        {n.stationary ? <p className="font-semibold">x is stationary: r′(x) = 0, the step does not move</p> : null}
        {n.noStep ? <p className="font-semibold">α = 0: no step</p> : null}
        {n.belowTrueL ? <p className="font-semibold">L below the true smoothness constant {L_TRUE}: the parabola is not a valid upper bound{viol.length ? ' (the violation is highlighted)' : ''}</p> : null}
        {Math.abs(n.xPlus) > 2.5 ? <p>x⁺ is outside the plotted window; the numbers above are exact</p> : null}
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f5-2 ───────────────────────── */

function F52Fig() {
  const s = useMemo(() => f52Series(), [])
  const FL = -32
  const lg = (v: number) => (v > 0 ? Math.max(Math.log10(v), FL) : FL)
  const xs = (k: number) => Math.log10(k)
  const markers = s.sq.map((v, i): Pt => [xs(i + 1), lg(v)])
  const bestPts = s.best.map((v, i): Pt => [xs(i + 1), lg(v)])
  const bestStair = stair(bestPts, xs(30))
  const boundPts: Pt[] = [1, 30].map((k) => [xs(k), Math.log10(s.bConst / k)])
  const need = guaranteeSteps(s.bConst)
  const kCross = s.best.findIndex((v) => v <= 1e-4) + 1
  const xT = [1, 2, 3, 5, 10, 20, 30].map((k) => ({ v: xs(k), label: String(k) }))
  return (
    <Fig
      id="f5-2"
      number="5.3"
      title="The best-so-far guarantee 2L(f(x(1)) − f_inf)/k against an actual run of gradient descent."
      note={`Log scale. Dashed: the worst-case bound of Theorem 5.6; thick: the best squared gradient found so far; hollow markers: the squared gradient at each iterate, which rises during the first three steps. The run reaches |r′| ≤ 0.01 at step ${kCross}, while the guarantee would need ${need.toLocaleString('en-US')} steps.`}
    >
      <Plane x={[0, xs(30) + 0.02]} y={[-32, 2]} equal={false} bare aspect={0.85} maxHeight={470} label={`Squared gradient r′(x(k))² on a log scale from 10⁻³² to 100 for k from 1 to 30 (k axis logarithmic), gradient descent with α = 0.2 from 0.3. At k = 1 it is ${dec(s.sq[0], 5)}, rising to ${dec(s.sq[2], 5)} at k = 3, then falling to ${sci(s.sq[7], 3)} at k = 8 and ${sci(s.sq[29], 2)} at k = 30. The best-so-far value is a staircase; the guarantee ${dec(s.bConst, 5)}/k is a straight line, ${dec(s.bConst / 30, 5)} at k = 30.`}>
        <TickGrid xTicks={xT} yTicks={logTicks(-32, 2, 6).map((t) => t)} xLabel="k" yLabel="r′(x)²" />
        <HLine y={-4} dashed width={1.25} />
        <PlaneText at={[0, -4]} anchor="start" offset={[6, -6]} className="fill-ink-muted text-[11px]">|r′| = 0.01</PlaneText>
        <Curve pts={boundPts} series="lib-c3" width={2} dashed />
        <Curve pts={bestStair} series="lib-c1" width={3} />
        {markers.map((p, i) => (
          <SDot key={i} at={p} series="lib-c2" r={3.25} ring />
        ))}
        <SDot at={[xs(kCross), lg(s.best[kCross - 1])]} series="lib-c1" r={5} />
        <PlaneText at={[xs(kCross), lg(s.best[kCross - 1])]} anchor="start" offset={[8, 16]} className="fill-ink text-[11px]">best ≤ 10⁻⁴ at k = {kCross}</PlaneText>
        <PlaneText at={[xs(30), -4]} anchor="end" offset={[-4, 15]} className="fill-ink text-[11px]">guarantee needs k = {need.toLocaleString('en-US')} →</PlaneText>
        <PlaneText at={[xs(1.1), Math.log10(s.bConst) - 0.1]} anchor="start" offset={[6, -8]} series="lib-c3">guarantee 2L(f1 − finf)/k</PlaneText>
      </Plane>
      <LegendList>
        <LegendItem series="lib-c2">hollow markers: r′(x(k))² (not monotone)</LegendItem>
        <LegendItem series="lib-c1">thick staircase: best squared gradient so far, min over i ≤ k</LegendItem>
        <LegendItem series="lib-c3">dashed: guarantee {dec(s.bConst, 5)}/k with f(x(1)) − f_inf = {dec(r5(F52.x1) - F_INF, 5)}</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f5-3 ───────────────────────── */

function F53Fig() {
  const left = useMemo(() => wellIterates(F53.startLeft, F53.alphaLeft, F53.nLeft), [])
  const right = useMemo(() => wellIterates(F53.startRight, F53.alphaRight, F53.nRight), [])
  const dwc = useMemo(() => sampleFn(dw, -1.6, 1.6, 240), [])
  const dwz = useMemo(() => sampleFn(dw, 0.94, 1.06, 120), [])
  const onCurve = (v: number): Vec2 => [v, dw(v)]
  return (
    <Fig
      id="f5-3"
      number="5.4"
      title="Gradient descent on the double well: basins of attraction, slow escape from the maximum, and overshoot with a step that is too large."
      note="Left: from ±0.05 gradient descent with α = 0.5 escapes the maximum at 0 slowly (factor about 1.5 per step) and then snaps to ±1; the sign of the start chooses the basin. Right: with α = 1.1 the iterates started at 1.01 overshoot back and forth, and the error grows by about 20% per step."
    >
      <PanelGrid cols={2}>
        <Panel title="α = 0.5 from ±0.05">
          <Plane x={[-1.6, 1.6]} y={[-0.05, 0.5]} equal={false} bare aspect={0.8} maxHeight={400} label="The double well f(x) = (x² − 1)²/4. Gradient descent with α = 0.5 from 0.05 and from −0.05 moves slowly away from the maximum at 0, then converges to +1 and −1 respectively; the strips below the axis mark the two basins of attraction.">
            <TickGrid xTicks={ticks(-1.5, 1.5, 0.5, 1)} yTicks={ticks(0, 0.5, 0.1, 1)} xLabel="x" yLabel="f" />
            <Poly pts={[[-1.6, -0.05], [0, -0.05], [0, 0], [-1.6, 0]]} series="lib-c3" opacity={0.35} width={0} />
            <Poly pts={[[0, -0.05], [1.6, -0.05], [1.6, 0], [0, 0]]} series="lib-c2" opacity={0.35} width={0} />
            <PlaneText at={[-0.8, -0.03]} anchor="middle" className="fill-ink text-[11px]">basin of −1</PlaneText>
            <PlaneText at={[0.8, -0.03]} anchor="middle" className="fill-ink text-[11px]">basin of +1</PlaneText>
            <Curve pts={dwc} series="lib-c1" width={2.5} />
            {left.slice(0, -1).map((v, i) => (
              <g key={i}>
                <Arrow from={onCurve(v)} to={onCurve(left[i + 1])} series="lib-c2" width={1.25} />
                <Arrow from={onCurve(-v)} to={onCurve(-left[i + 1])} series="lib-c3" width={1.25} />
              </g>
            ))}
            {left.map((v, i) => (
              <g key={`d${i}`}>
                <SDot at={onCurve(v)} series="lib-c2" r={3.5} />
                <SDot at={onCurve(-v)} series="lib-c3" r={3.5} />
              </g>
            ))}
            <SDot at={[0, 0.25]} series="lib-c4" r={6} ring />
            <PlaneText at={[0, 0.25]} anchor="middle" offset={[0, -12]} className="fill-ink text-[11px]">unstable stationary point</PlaneText>
          </Plane>
          <LegendList>
            <LegendItem series="lib-c2">iterates from +0.05: {left.slice(0, 5).map((v) => dec(v, 4)).join(', ')}, … → 1</LegendItem>
            <LegendItem series="lib-c3">iterates from −0.05 (mirror images) → −1</LegendItem>
          </LegendList>
        </Panel>
        <Panel title="α = 1.1 from 1.01 (zoom)">
          <Plane x={[0.94, 1.06]} y={[0, 0.0015]} equal={false} bare aspect={0.8} maxHeight={400} label={`Zoom on the minimum at 1. With α = 1.1 the iterates started at 1.01 jump from side to side of 1 with growing errors ${right.map((v) => dec(v - 1, 5)).join(', ')}.`}>
            <TickGrid xTicks={ticks(0.94, 1.06, 0.02, 2)} yTicks={ticks(0, 0.0015, 0.0005, 4)} xLabel="x" yLabel="f" />
            <VLine x={1} dotted dashed={false} width={1.25} />
            <Curve pts={dwz} series="lib-c1" width={2.5} />
            {right.slice(0, -1).map((v, i) => (
              <Arrow key={i} from={onCurve(v)} to={onCurve(right[i + 1])} series="lib-c4" width={1.25} />
            ))}
            {right.map((v, i) => (
              <g key={`n${i}`}>
                <SDot at={onCurve(v)} series="lib-c4" r={4.5} />
                <PlaneText at={onCurve(v)} anchor="middle" offset={[0, -10]} className="fill-ink text-[11px]">{String(i + 1)}</PlaneText>
              </g>
            ))}
            <PlaneText at={[0.945, 0.00142]} anchor="start" className="fill-ink text-[12px]">α = 1.1 &gt; 1: factor 1 − 2α = −1.2</PlaneText>
          </Plane>
          <LegendList>
            <LegendItem series="lib-c4">numbered iterates, errors x − 1: {right.map((v) => dec(v - 1, 5)).join(', ')}</LegendItem>
          </LegendList>
        </Panel>
      </PanelGrid>
    </Fig>
  )
}

/* ───────────────────────── i5-2 ───────────────────────── */

const WIN: [number, number] = [-I52_WINDOW, I52_WINDOW]
const monkeyColour = (v: number) => divergingMix(v, -6, 6, 'lib-c2', 'lib-c3', 80)
const saddlesColour = (v: number) => `color-mix(in srgb, var(--lib-c2) ${(Math.min(1, Math.sqrt(Math.max(v, 0) / 3)) * 70).toFixed(1)}%, var(--color-paper))`
const Heat = memo(HeatGrid)
const rad = (d: number) => (d * Math.PI) / 180

function I52() {
  const [land, setLand] = useState<Landscape>('monkey')
  const [start, setStart] = useState<[number, number]>(I52_DEFAULTS.monkey.start)
  const [alpha, setAlpha] = useState(I52_DEFAULTS.monkey.alpha)
  const [K, setK] = useState(I52_DEFAULTS.monkey.K)
  const [twin, setTwin] = useState(false)
  const load = (l: Landscape) => {
    setStart(I52_DEFAULTS[l].start)
    setAlpha(I52_DEFAULTS[l].alpha)
    setK(I52_DEFAULTS[l].K)
  }
  const reset = () => {
    load(land)
    setTwin(false)
  }
  const run = useMemo(() => gradientRun(land, start, alpha, K), [land, start, alpha, K])
  const ghost = useMemo(() => (twin ? gradientRun(land, [start[0], start[1] + I52_TWIN], alpha, K) : null), [twin, land, start, alpha, K])
  const levels = land === 'monkey' ? MONKEY_LEVELS : SADDLES_LEVELS
  const contours = useMemo(() => levels.map((lv) => ({ lv, segs: contourSegments(LANDSCAPE_FN[land], WIN, WIN, 110, 110, lv) })), [land, levels])
  const final = run.path[run.path.length - 1]
  const clampStart = (p: Vec2): [number, number] => [Math.max(-2, Math.min(2, p[0])), Math.max(-2, Math.min(2, p[1]))]
  const fText = Math.abs(run.fEnd) < 1e-4 && run.fEnd !== 0 ? sci(run.fEnd, 3) : dec(run.fEnd, 5)
  return (
    <Fig
      id="i5-2"
      number="5.5"
      kind="Interactive"
      title="Launch gradient descent on two nonconvex landscapes and see which stationary point it finds."
      note="Contours of the landscape with its stationary points; drag the start and watch the trajectory. On the monkey saddle, starts on the ridge y = 0 with x > 0 creep into the saddle while any small y sends the path down the valley at 60° or 300°; on the many-saddles function a coordinate that starts at exactly zero stays zero, so the path ends at a saddle."
    >
      <Plane x={WIN} y={WIN} tickStep={1} axisLabels={['x', 'y']} maxHeight={500} label={`Filled contour map of the ${land === 'monkey' ? 'monkey saddle x³ − 3xy²' : 'many-saddles function ((x²−1)² + (y²−1)²)/4'} with its stationary points. The gradient descent path from (${dec(start[0], 3)}, ${dec(start[1], 3)}) ends at (${dec(final[0], 5)}, ${dec(final[1], 5)}) after ${run.steps} steps: ${run.outcome}.`}>
        <Heat g={LANDSCAPE_FN[land]} x={WIN} y={WIN} nx={48} ny={48} colour={land === 'monkey' ? monkeyColour : saddlesColour} opacity={0.9} />
        {contours.map((c) => (
          <Segments key={c.lv} segs={c.segs} muted width={1} opacity={0.7} />
        ))}
        {land === 'monkey' ? (
          <>
            {[0, 120, 240].map((a) => (
              <Segments key={`r${a}`} segs={[[[0, 0], [3 * Math.cos(rad(a)), 3 * Math.sin(rad(a))]]]} series="lib-c3" width={1.25} dashed />
            ))}
            {[60, 180, 300].map((a) => (
              <Segments key={`v${a}`} segs={[[[0, 0], [3 * Math.cos(rad(a)), 3 * Math.sin(rad(a))]]]} series="lib-c2" width={1.25} dashed />
            ))}
            <DiamondMark at={[0, 0]} series="lib-c4" r={7} />
            <PlaneText at={[0, 0]} anchor="start" offset={[10, 20]} className="fill-ink text-[11px]">degenerate saddle</PlaneText>
          </>
        ) : (
          <>
            {[-1, 1].flatMap((a) => [-1, 1].map((b) => <SDot key={`m${a}${b}`} at={[a, b]} series="lib-c2" r={6} />))}
            {([[0, 1], [0, -1], [1, 0], [-1, 0]] as Vec2[]).map((p) => (
              <DiamondMark key={`s${p}`} at={p} series="lib-c4" r={7} />
            ))}
            <TriangleMark at={[0, 0]} series="lib-c3" r={8} />
          </>
        )}
        {ghost ? <PolyLine pts={ghost.path} series="lib-c1" width={1.5} opacity={0.4} /> : null}
        <PolyLine pts={run.path} series="lib-c1" width={1.75} />
        {run.path.map((p, i) => (i % (run.path.length > 120 ? 4 : 1) === 0 ? <SDot key={i} at={p} series="lib-c1" r={2.25} /> : null))}
        <SDot at={final} series="lib-c1" r={6.5} />
        <SDot at={start} series="lib-c1" r={11} ring />
        <DragPoint at={start} onChange={(p) => setStart(clampStart(p))} label="Start point" series="lib-c1" snap={0.001} step={0.01} shiftFactor={10} />
      </Plane>
      <LegendList>
        {land === 'monkey' ? (
          <>
            <LegendItem series="lib-c3">dashed rays at 0°, 120°, 240°: ridges; <span className="text-ink">dashed rays at 60°, 180°, 300° (blue-green): valleys</span></LegendItem>
            <LegendItem series="lib-c4">diamond: the degenerate saddle at the origin</LegendItem>
          </>
        ) : (
          <>
            <LegendItem series="lib-c2">filled dots: the four minima (±1, ±1), f = 0</LegendItem>
            <LegendItem series="lib-c4">diamonds: four saddles (0, ±1), (±1, 0), f = 0.25</LegendItem>
            <LegendItem series="lib-c3">triangle: the maximum (0, 0), f = 0.5</LegendItem>
          </>
        )}
        <LegendItem series="lib-c1">trajectory with dots, final point large; ring: draggable start{twin ? '; faint line: the twin started 0.001 higher' : ''}</LegendItem>
      </LegendList>
      <div className="mt-6 space-y-6">
        <SegToggle label="Landscape" value={land} onChange={(v) => { setLand(v as Landscape); load(v as Landscape) }} options={[{ value: 'monkey', label: 'Monkey saddle' }, { value: 'saddles', label: 'Many saddles, n = 2' }]} />
        <ControlGrid max={2}>
          <StrictSliderField name="Start x" label="Start x" value={start[0]} min={-2} max={2} step={0.001} onChange={(v) => setStart([v, start[1]])} format={(v) => fmtTrim(v, 3)} />
          <StrictSliderField name="Start y" label="Start y" value={start[1]} min={-2} max={2} step={0.001} onChange={(v) => setStart([start[0], v])} format={(v) => fmtTrim(v, 3)} />
          <div>
            <StrictSliderField name="Step α" label="Step α" value={alpha} min={0.01} max={1.2} step={0.01} onChange={setAlpha} format={(v) => fmtTrim(v, 2)} />
            {land === 'saddles' && alpha > 1 ? <p className="mt-1 text-xs text-accent">α &gt; 1 = 2/f″(±1): minima are unstable, iterates may oscillate</p> : null}
          </div>
          <StrictSliderField name="Iterations K" label="Iterations K" value={K} min={1} max={400} step={1} onChange={setK} format={(v) => String(Math.round(v))} />
        </ControlGrid>
        <ButtonRow label="Start, twin and reset">
          <ActionButton onClick={() => setStart([start[0], 0])}>snap to ridge y = 0</ActionButton>
          <ActionButton pressed={twin} onClick={() => setTwin((v) => !v)}>show perturbed twin (start + (0, 0.001))</ActionButton>
          <ResetButton onClick={reset} />
        </ButtonRow>
      </div>
      <Lines>
        <p>iterate after step {run.steps}: ({dec(final[0], 5)}, {dec(final[1], 5)}); f = {fText}</p>
        <p>‖∇f‖₂ = {sci(run.gradEnd, 3)}; smallest ‖∇f‖₂ on the path: {sci(run.gradMin, 3)} at step {run.gradMinStep}</p>
        {run.angle !== null ? <p>polar angle of the iterate: {dec(run.angle, 1)}°</p> : null}
        <p>steps run: {run.steps} of at most {K}</p>
        <p className="font-semibold">{run.outcome}</p>
        {ghost ? <p>twin: {ghost.outcome}; final ({dec(ghost.path[ghost.path.length - 1][0], 5)}, {dec(ghost.path[ghost.path.length - 1][1], 5)})</p> : null}
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f5-4 ───────────────────────── */

function F54() {
  return (
    <Fig
      id="f5-4"
      number="5.6"
      title="Clarke subdifferentials at a kink: the fan of slopes seen by approaching from either side."
      note="Each fan contains one line for every slope in the Clarke subdifferential at 0. For |x| the fan lies under the graph (they are supporting lines, as in Chapter 1); for −|x| the same fan lies above it, so no line supports the graph and the convex subdifferential is empty, yet 0 is still in the Clarke set."
    >
      <PanelGrid cols={3}>
        {CLARKE.map((c) => {
          const slopes = clarkeSlopes(c.lo, c.hi)
          return (
            <Panel key={c.id} title={c.title}>
              <Plane x={[-1.5, 1.5]} y={[-1.5, 1.5]} tickStep={0.5} maxHeight={300} label={`${c.title}. Graph of ${c.id === 'abs' ? '|x|' : c.id === 'neg' ? '−|x|' : 'the ReLU max(x, 0)'} with seven lines through the origin whose slopes run from ${c.lo} to ${c.hi}; the slope-0 line is highlighted.`}>
                <Poly pts={[[-1.5, 0], [1.5, 0]]} series="lib-ink" opacity={0} width={0} />
                {slopes.map((s, i) => (
                  <CLine key={i} p={[0, 0]} d={[1, s]} series="lib-c3" width={i === 0 || i === 6 ? 2.25 : 1.25} opacity={i === 0 || i === 6 ? 1 : 0.4} />
                ))}
                <CLine p={[0, 0]} d={[1, 0]} series="lib-c4" width={2.5} />
                <PlaneText at={[-1.45, 0]} anchor="start" offset={[0, -8]} className="fill-ink text-[11px]">0 ∈ ∂C f(0)</PlaneText>
                <FnLine f={c.f} />
              </Plane>
              <NumberLine lo={-1.5} hi={1.5} a={c.lo} b={c.hi} label={`Number line from −1.5 to 1.5 with the Clarke interval [${c.lo}, ${c.hi}] highlighted and 0 marked.`} />
            </Panel>
          )
        })}
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">the graph (thick)</LegendItem>
        <LegendItem series="lib-c3">fan of lines through (0, f(0)): the two extreme slopes solid, five interior slopes faint</LegendItem>
        <LegendItem series="lib-c4">the slope-0 line, which belongs to every fan</LegendItem>
      </LegendList>
    </Fig>
  )
}

function FnLine({ f }: { f: (x: number) => number }) {
  const pts = useMemo(() => sampleFn(f, -1.5, 1.5, 301), [f])
  return <Curve pts={pts} series="lib-c1" width={3.25} />
}

/* ───────────────────────── f5-5 ───────────────────────── */

const U_RANGE: [number, number] = [-1, 1.5]
const A_RANGE: [number, number] = [-1.5, 2.5]
const lossColour = (v: number) => `color-mix(in srgb, var(--lib-c2) ${(Math.min(1, Math.max(0, v / 10)) * 80).toFixed(1)}%, var(--color-paper))`
const HeatLoss = memo(HeatGrid)
const LEVELS_55 = [0.5, 1, 2, 3, 4, 4.9]

function F55() {
  const contours = useMemo(() => LEVELS_55.map((lv) => ({ lv, segs: contourSegments(loss55, [0, 1.5], A_RANGE, 120, 160, lv) })), [])
  const zero = useMemo(() => sampleFn((u) => 1 / u, 0.4, 1.5, 120), [])
  const s = useMemo(() => step55(), [])
  return (
    <Fig
      id="f5-5"
      number="5.7"
      title="The training loss of a one-neuron ReLU network: a dead plateau, a valley of zero loss, and a line of Clarke stationary points."
      note="Colour shows the loss of the network u ↦ a σ(Xu) with X = (1, 2) and targets (1, 2). Left of the line u = 0 the neuron is dead and the loss is the constant 5; right of it the loss is 5(1 − ua)², zero on the curve ua = 1. Every point of the line u = 0 has 0 in its Clarke subdifferential, whatever its true nature."
    >
      <Plane x={U_RANGE} y={A_RANGE} equal={false} bare aspect={0.95} maxHeight={500} label={`Heat map of the loss f(u, a) over u from −1 to 1.5 and a from −1.5 to 2.5, colour clipped at 10. For u ≤ 0 the loss is the constant 5. For u > 0 it is 5(1 − ua)², zero on the curve ua = 1. On the line u = 0: (0, −1) is a spurious local minimum, (0, 0) a saddle and (0, 0.5) a local maximum. One gradient step from (0.1, 0.5) with step 0.05 reaches (${dec(s.to[0], 4)}, ${dec(s.to[1], 4)}), the loss falling from ${dec(s.before, 4)} to ${dec(s.after, 5)}.`}>
        <HeatLoss g={loss55} x={U_RANGE} y={A_RANGE} nx={50} ny={80} colour={lossColour} />
        <TickGrid xTicks={ticks(-1, 1.5, 0.5, 1)} yTicks={ticks(-1.5, 2.5, 0.5, 1)} xLabel="u" yLabel="a" />
        <Hatch pts={[[-1, -1.5], [0, -1.5], [0, 2.5], [-1, 2.5]]} gap={9} opacity={0.35} />
        {contours.map((c) => (
          <Segments key={c.lv} segs={c.segs} series="lib-c1" width={1} />
        ))}
        <Curve pts={zero} series="lib-c2" width={3.25} />
        <PolyLine pts={[[0, -1.5], [0, 2.5]]} series="lib-c4" width={3.25} />
        <Arrow from={[0.03, -1]} to={[0.03 + 0.38, -1]} series="lib-c3" width={2.5} />
        <Arrow from={[-0.03, 0.5]} to={[-0.03 - 0.38, 0.5]} series="lib-c3" width={2.5} />
        <Arrow from={F55_STEP.start} to={s.to} series="lib-c1" width={2.5} />
        <SDot at={F55_STEP.start} series="lib-c1" r={4} />
        <SDot at={[0, -1]} series="lib-c4" r={6} />
        <DiamondMark at={[0, 0]} series="lib-c4" r={7} />
        <TriangleMark at={[0, 0.5]} series="lib-c4" r={8} />
        <PlaneText at={[-0.95, 1.9]} anchor="start" className="fill-ink text-[12px]">dead neuron: f = 5, ∇f = 0</PlaneText>
        <PlaneText at={[1.05, 0.95]} anchor="start" offset={[6, -6]} series="lib-c2">ua = 1, f = 0</PlaneText>
        <PlaneText at={[0, 2.3]} anchor="start" offset={[8, 0]} className="fill-ink text-[12px]">Clarke stationary for every a</PlaneText>
        <PlaneText at={[0, -1]} anchor="start" offset={[10, 20]} className="fill-ink text-[11px]">(0, −1): spurious local min</PlaneText>
        <PlaneText at={[0, 0]} anchor="start" offset={[10, 16]} className="fill-ink text-[11px]">(0, 0): saddle</PlaneText>
        <PlaneText at={[0, 0.5]} anchor="start" offset={[10, -15]} className="fill-ink text-[11px]">(0, 0.5): local max</PlaneText>
      </Plane>
      <LegendList>
        <LegendItem series="lib-c2">thick curve: zero loss, ua = 1</LegendItem>
        <LegendItem series="lib-c4">thick vertical line u = 0, with the points (0, −1), (0, 0), (0, 0.5)</LegendItem>
        <LegendItem series="lib-c3">arrows from (0, −1) and (0, 0.5): the Clarke segments {'{(10s, 0)}'} and {'{(−5s, 0)}'}, s ∈ [0, 1] (direction only, not to scale); at (0, 0) the Clarke set is {'{0}'}</LegendItem>
        <LegendItem series="lib-c1">thin contours f = 0.5, 1, 2, 3, 4, 4.9 for u &gt; 0 and the gradient step from (0.1, 0.5) to ({dec(s.to[0], 4)}, {dec(s.to[1], 4)}), loss falling {dec(s.before, 4)} → {dec(s.after, 5)}. Colour: loss from 0 (light) to ≥ 10 (dark)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch05Visual({ id }: { id: string }) {
  switch (id) {
    case 'f5-1':
      return <F51 />
    case 'i5-1':
      return <I51 />
    case 'f5-2':
      return <F52Fig />
    case 'f5-3':
      return <F53Fig />
    case 'i5-2':
      return <I52 />
    case 'f5-4':
      return <F54 />
    case 'f5-5':
      return <F55 />
    default:
      return null
  }
}

