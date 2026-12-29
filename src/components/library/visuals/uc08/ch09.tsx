import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton } from '@/components/long-form/chart-kit'
import { Arrow, DragPoint, LegendItem, Plane, PlaneText, Poly, PolyLine } from '@/components/library/viz-kit'
import { Curve, HLine, TickGrid, VLine, sampleFn } from '@/components/library/plot-kit'
import { contourSegments } from '@/components/library/contour'
import { Fig, LegendList, Lines, NumField, Panel, PanelGrid, SDot, Segments, StarMark, ticks } from './shared'
import { dec, pow10Label, sci } from './math-shared'
import type { Pt } from './math-shared'
import {
  F92_KINK,
  F92_PAIR,
  F95_LAMBDA,
  F95_OPT,
  I91_DEFAULT,
  I92_DEFAULT,
  OVERFLOW_I92,
  SUBDIFF_INV_PIECES,
  SUBDIFF_PIECES,
  bestDampedFactor,
  bestFactor,
  bestStep,
  contractionLimit,
  cubicF92,
  dampedFactor,
  dampedRotation,
  gdIterate,
  gradFactor,
  gradStatus,
  gradStepFactor,
  monotonePair,
  norm2,
  phi95,
  ppIterate,
  proxFactor,
  proxGradRun,
  rotate,
  rotationResidualFactor,
  softThreshold,
  stabilityThreshold,
  status91,
  symlog,
  tiltedPieces,
  type V2,
} from './math-ch09'

const WIN: [number, number] = [-3, 3]

/** A graph drawn as thick solid pieces plus optional edge arrowheads (the piece continues past the window). */
function GraphPieces({ pieces, series = 'lib-c1', width = 3.5 }: { pieces: V2[][]; series?: 'lib-c1' | 'lib-c3'; width?: number }) {
  return (
    <>
      {pieces.map((p, i) => (
        <PolyLine key={i} pts={p} series={series} width={width} />
      ))}
    </>
  )
}

/* ───────────────────────── f9-1 ───────────────────────── */

function F91() {
  const diag: V2[] = [[-3, -3], [3, 3]]
  return (
    <Fig
      id="f9-1"
      number="9.1"
      title="The subdifferential of |x| is a relation with a vertical riser; its inverse is the same set reflected in the diagonal."
      note="Left: the graph of the relation ∂|x|; at x = 0 every value in [−1, 1] is an output, drawn as a vertical segment. Right: swapping the coordinates of every pair gives the inverse relation, which is defined only for g ∈ [−1, 1] and is set-valued at g = ±1. The dashed diagonal is the mirror line."
    >
      <PanelGrid cols={2}>
        <Panel title="∂|x|  (horizontal x, vertical g ∈ ∂|x|)">
          <Plane x={WIN} y={WIN} tickStep={1} axisLabels={['x', 'g']} maxHeight={400} label="Graph of the relation ∂|x| on [−3, 3]²: the horizontal ray at height −1 for x below 0, the vertical segment at x = 0 from −1 to 1, and the horizontal ray at height 1 for x above 0, with the dashed diagonal y = x. The marked pair (−2.7, −1) is a dot.">
            <PolyLine pts={diag} series="lib-ink" width={1} dashed opacity={0.5} />
            <GraphPieces pieces={SUBDIFF_PIECES} />
            <Arrow from={[-2.5, -1]} to={[-2.97, -1]} series="lib-c1" width={2.5} />
            <Arrow from={[2.5, 1]} to={[2.97, 1]} series="lib-c1" width={2.5} />
            <SDot at={[-2.7, -1]} series="lib-c2" r={5.5} />
            <PlaneText at={[-2.7, -1]} anchor="start" offset={[-2, 20]} className="fill-ink text-[12px]">(−2.7, −1)</PlaneText>
          </Plane>
        </Panel>
        <Panel title="(∂|x|)⁻¹  (horizontal g, vertical x ∈ (∂|x|)⁻¹(g))">
          <Plane x={WIN} y={WIN} tickStep={1} axisLabels={['g', 'x']} maxHeight={400} label="Graph of the inverse relation (∂|x|)⁻¹ on [−3, 3]²: the vertical ray at g = −1 for x below 0, the horizontal segment at x = 0 from g = −1 to 1, and the vertical ray at g = 1 for x above 0, with the dashed diagonal. The marked pair (−1, −2.7), the mirror of (−2.7, −1), is a dot.">
            <PolyLine pts={diag} series="lib-ink" width={1} dashed opacity={0.5} />
            <GraphPieces pieces={SUBDIFF_INV_PIECES} />
            <Arrow from={[-1, -2.5]} to={[-1, -2.97]} series="lib-c1" width={2.5} />
            <Arrow from={[1, 2.5]} to={[1, 2.97]} series="lib-c1" width={2.5} />
            <SDot at={[-1, -2.7]} series="lib-c2" r={5.5} />
            <PlaneText at={[-1, -2.7]} anchor="start" offset={[10, 4]} className="fill-ink text-[12px]">(−1, −2.7)</PlaneText>
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">graph of the relation (thick); arrowheads: the rays continue beyond the panel</LegendItem>
        <LegendItem series="lib-c2">marked pair (−2.7, −1) and its mirror (−1, −2.7); thin dashed line: the diagonal y = x</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f9-2 ───────────────────────── */

function ZeroAxes() {
  return (
    <>
      <HLine y={0} dashed={false} width={1} />
      <VLine x={0} dashed={false} width={1} />
    </>
  )
}

function F92() {
  const cubic = useMemo(() => sampleFn(cubicF92, -1.6, 1.6, 200), [])
  const dec2 = useMemo(() => sampleFn(cubicF92, -F92_KINK, F92_KINK, 80), [])
  const xt = ticks(-2, 2, 1, 0)
  const yt = ticks(-3, 3, 1, 0)
  return (
    <Fig
      id="f9-2"
      number="9.2"
      title="On the real line, maximal monotone relations are unbroken non-decreasing curves with no endpoints."
      note="Each panel shows the graph of a relation on the real line. (a) x³ − x decreases between ±1/√3, so two points there violate monotonicity. (b) The sign relation with output 0 at 0 is monotone, but the point (0, 0.5) could be added without breaking monotonicity, so it is not maximal. (c) The subdifferential of |x| + x²/2 is one connected rising curve with no endpoints: maximal monotone."
    >
      <PanelGrid cols={3}>
        <Panel title="(a) not monotone">
          <Plane x={[-2, 2]} y={[-3, 3]} equal={false} bare aspect={1.1} maxHeight={340} label={`Graph of y = x³ − x on [−1.6, 1.6]. The stretch between x = −0.5774 and x = 0.5774 is decreasing and highlighted. The marked points (−0.5, 0.375) and (0.5, −0.375) have (u − v)(x − y) = ${dec(monotonePair(F92_PAIR[0], F92_PAIR[1]), 2)}, so the relation is not monotone.`}>
            <TickGrid xTicks={xt} yTicks={yt} xLabel="x" yLabel="y" />
            <ZeroAxes />
            <Curve pts={cubic} series="lib-c1" width={2.5} />
            <Curve pts={dec2} series="lib-c2" width={4.5} />
            {F92_PAIR.map((p, i) => <SDot key={i} at={p} series="lib-c2" r={5} />)}
            <PlaneText at={[0, -1.8]} anchor="middle" className="fill-ink text-[12px]">{`product = ${dec(monotonePair(F92_PAIR[0], F92_PAIR[1]), 2)}`}</PlaneText>
          </Plane>
        </Panel>
        <Panel title="(b) monotone, not maximal">
          <Plane x={[-2, 2]} y={[-3, 3]} equal={false} bare aspect={1.1} maxHeight={340} label="A relation made of the horizontal piece y = −1 for x below 0 (open end at (0, −1)), the single point (0, 0) and the horizontal piece y = 1 for x above 0 (open end at (0, 1)). The point (0, 0.5), drawn with a dashed outline, can be added without breaking monotonicity.">
            <TickGrid xTicks={xt} yTicks={yt} xLabel="x" yLabel="y" />
            <ZeroAxes />
            <PolyLine pts={[[-2, -1], [0, -1]]} series="lib-c1" width={2.5} />
            <PolyLine pts={[[0, 1], [2, 1]]} series="lib-c1" width={2.5} />
            <SDot at={[0, -1]} series="lib-c1" r={4.5} ring />
            <SDot at={[0, 1]} series="lib-c1" r={4.5} ring />
            <SDot at={[0, 0]} series="lib-c1" r={5} />
            <SDot at={[0, 0.5]} series="lib-c3" r={5} ring />
            <PlaneText at={[0, 0.5]} anchor="start" offset={[10, -6]} className="fill-ink text-[12px]">can be added</PlaneText>
          </Plane>
        </Panel>
        <Panel title="(c) maximal monotone">
          <Plane x={[-2, 2]} y={[-3, 3]} equal={false} bare aspect={1.1} maxHeight={340} label="Graph of the subdifferential of |x| + x²/2: the line y = x − 1 for x below 0, the vertical segment from (0, −1) to (0, 1) and the line y = x + 1 for x above 0, with arrowheads at both ends. One connected rising curve with no endpoints.">
            <TickGrid xTicks={xt} yTicks={yt} xLabel="x" yLabel="y" />
            <ZeroAxes />
            <PolyLine pts={[[-2, -3], [0, -1], [0, 1], [2, 3]]} series="lib-c1" width={2.75} />
            <Arrow from={[-1.7, -2.7]} to={[-1.97, -2.97]} series="lib-c1" width={2.5} />
            <Arrow from={[1.7, 2.7]} to={[1.97, 2.97]} series="lib-c1" width={2.5} />
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">graph of the relation; hollow dots: endpoints not included</LegendItem>
        <LegendItem series="lib-c2">(a) the decreasing stretch and the two points that violate monotonicity</LegendItem>
        <LegendItem series="lib-c3">(b) the point that can be added (dashed outline)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f9-3 ───────────────────────── */

function F93() {
  const marks: V2[] = [[2.5, softThreshold(2.5)], [0.4, softThreshold(0.4)], [-3, softThreshold(-3)]]
  const markLabels: { text: string; anchor: 'start' | 'end'; off: [number, number] }[] = [
    { text: '(2.5, 1.5)', anchor: 'end', off: [-8, -10] },
    { text: '(0.4, 0)', anchor: 'start', off: [-2, 20] },
    { text: '(−3, −2)', anchor: 'start', off: [8, -10] },
  ]
  return (
    <Fig
      id="f9-3"
      number="9.3"
      title="The resolvent of the subdifferential of |x| is soft thresholding, obtained by tilting the graph and reflecting it."
      note="Left to right: the subdifferential of |x|, the relation I + λ∂|x| with λ = 1, and its inverse, the resolvent. The riser at 0 in the middle panel becomes the flat interval where the resolvent returns the minimizer 0. The resolvent has slopes 0 and 1 only, so it never stretches distances."
    >
      <PanelGrid cols={3}>
        <Panel title="1 · graph of ∂|x|">
          <Plane x={WIN} y={WIN} tickStep={1} axisLabels={['x', 'y']} maxHeight={340} label="Graph of ∂|x| on [−3, 3]²: the ray at height −1 for x below 0, the vertical segment at x = 0 from −1 to 1 and the ray at height 1 for x above 0.">
            <GraphPieces pieces={SUBDIFF_PIECES} />
          </Plane>
        </Panel>
        <Panel title="2 · add identity: I + λ∂|x|, λ = 1">
          <Plane x={WIN} y={WIN} tickStep={1} axisLabels={['z', 'y']} maxHeight={340} label="Graph of I + ∂|x| on [−3, 3]²: the line y = z − 1 for z from −2 to 0, the vertical segment at z = 0 from −1 to 1 and the line y = z + 1 for z from 0 to 2.">
            <GraphPieces pieces={tiltedPieces(1, 3)} />
          </Plane>
        </Panel>
        <Panel title="3 · swap axes: resolvent S = soft thresholding">
          <Plane x={WIN} y={WIN} tickStep={1} axisLabels={['y', 'S(y)']} maxHeight={340} label="Graph of the resolvent S(x) = sign(x) max(|x| − 1, 0) on [−3, 3]: it is 0 on the dead zone [−1, 1] (shaded on the horizontal axis) and has slope 1 outside it, passing through (−3, −2) and (3, 2). Marked points (2.5, 1.5), (0.4, 0) and (−3, −2); the dashed diagonal is y = x.">
            <PolyLine pts={[[-3, -3], [3, 3]]} series="lib-ink" width={1} dashed opacity={0.5} />
            <Poly pts={[[-1, -0.14], [1, -0.14], [1, 0.14], [-1, 0.14]]} series="lib-c3" opacity={0.35} width={0} />
            <PolyLine pts={[[-3, -2], [-1, 0], [1, 0], [3, 2]]} series="lib-c1" width={3.5} />
            {marks.map((p, i) => (
              <g key={i}>
                <SDot at={p} series="lib-c2" r={5} />
                <PlaneText at={p} anchor={markLabels[i].anchor} offset={markLabels[i].off} className="fill-ink text-[12px]">{markLabels[i].text}</PlaneText>
              </g>
            ))}
            <PlaneText at={[0, -1.3]} anchor="middle" className="fill-ink text-[12px]">dead zone [−λ, λ]</PlaneText>
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">graphs of the relations (thick); thin dashed line: y = x</LegendItem>
        <LegendItem series="lib-c2">marked inputs and their resolvent values</LegendItem>
        <LegendItem series="lib-c3">shaded band on the horizontal axis (panel 3): the dead zone [−λ, λ] where S returns 0</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f9-4 ───────────────────────── */

function F94() {
  const m = 1
  const L = 4
  const a = useMemo(() => sampleFn((t) => Math.abs(1 - t * m), 0, 0.7, 140), [])
  const b = useMemo(() => sampleFn((t) => Math.abs(1 - t * L), 0, 0.7, 140), [])
  const mx = useMemo(() => sampleFn((t) => gradStepFactor(t, m, L), 0, 0.7, 280), [])
  const aBest = bestStep(m, L)
  const lim = contractionLimit(L)
  const marks: Pt[] = [[aBest, bestFactor(m, L)], [lim, 1], [0.25, gradStepFactor(0.25, m, L)], [0.45, gradStepFactor(0.45, m, L)]]
  return (
    <Fig
      id="f9-4"
      number="9.4"
      title="The Lipschitz constant of the gradient step is V-shaped in the step size, smallest at 2/(m+L) and equal to 1 at 2/L."
      note="For f(x) = ½(x₁² + 4x₂²), the gradient step multiplies the two coordinates by 1 − α and 1 − 4α; the thick curve is the larger of their absolute values, the Lipschitz constant of the step. It falls below 1 only for 0 < α < 0.5 and is smallest, 0.6, at α = 0.4."
    >
      <Plane x={[0, 0.7]} y={[0, 1.8]} equal={false} bare aspect={0.62} maxHeight={420} label="Lipschitz constant of the gradient step for m = 1 and L = 4 against the step size α from 0 to 0.7: |1 − α| and |1 − 4α| in thin lines and their maximum in a thick line. The maximum is smallest, 0.6, at α = 0.4, equals 1 at α = 0.5 and is below 1 on the shaded interval from 0 to 0.5. Marked values 0.75 at α = 0.25 and 0.8 at α = 0.45.">
        <TickGrid xTicks={ticks(0, 0.7, 0.1, 1)} yTicks={ticks(0, 1.8, 0.2, 1)} xLabel="α" yLabel="factor" />
        <Poly pts={[[0, 0], [lim, 0], [lim, 1.8], [0, 1.8]]} series="lib-c3" opacity={0.1} width={0} />
        <HLine y={1} dashed width={1.5} />
        <VLine x={aBest} dashed width={1.25} />
        <VLine x={lim} dashed width={1.25} />
        <Curve pts={a} series="lib-c1" width={1.5} />
        <Curve pts={b} series="lib-c2" width={1.5} />
        <Curve pts={mx} series="lib-c3" width={3.5} />
        {marks.map((p, i) => <SDot key={i} at={p} series={i < 2 ? 'lib-c3' : 'lib-c4'} r={5} />)}
        <PlaneText at={[0.02, 1.7]} anchor="start" className="fill-ink text-[12px]">contraction</PlaneText>
        <PlaneText at={[aBest, 0.6]} anchor="end" offset={[-8, 18]} className="fill-ink text-[12px]">factor 0.6</PlaneText>
        <PlaneText at={[lim, 1]} anchor="start" offset={[8, -8]} className="fill-ink text-[12px]">α = 2/L</PlaneText>
        <PlaneText at={[0.25, 0.75]} anchor="end" offset={[-8, -8]} className="fill-ink text-[12px]">0.75</PlaneText>
        <PlaneText at={[0.45, 0.8]} anchor="start" offset={[8, 18]} className="fill-ink text-[12px]">0.8</PlaneText>
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">|1 − αm| (thin)</LegendItem>
        <LegendItem series="lib-c2">|1 − αL| (thin)</LegendItem>
        <LegendItem series="lib-c3">their maximum, the Lipschitz constant of the step (thick); shaded: the contraction interval 0 &lt; α &lt; 2/L = {dec(lim, 1)}</LegendItem>
        <LegendItem series="lib-ink">α = 2/(m+L) = {dec(aBest, 1)}, factor {dec(bestFactor(m, L), 1)} (dashed vertical line, left); α = 2/L = {dec(lim, 1)} (dashed vertical line, right); dashed horizontal line: level 1</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i9-1 ───────────────────────── */

const WIN91: [number, number] = [-1.5, 1.5]

function sciOrTiny(v: number): string {
  return v < 1e-12 ? '< 1e-12' : sci(v, 3)
}

function I91() {
  const [phi, setPhi] = useState(I91_DEFAULT.phi)
  const [theta, setTheta] = useState(I91_DEFAULT.theta)
  const [N, setN] = useState(I91_DEFAULT.N)
  const [x0, setX0] = useState<V2>(I91_DEFAULT.x0)
  const xs = useMemo(() => dampedRotation(phi, theta, N, x0), [phi, theta, N, x0])
  const q = dampedFactor(phi, theta)
  const xN = xs[xs.length - 1]
  const dist = norm2(xN)
  const resid = rotationResidualFactor(phi) * dist
  const FxN = rotate(phi, xN)
  const r0 = norm2(x0)
  const circle = useMemo(() => Array.from({ length: 120 }, (_, i): V2 => [r0 * Math.cos((2 * Math.PI * i) / 120), r0 * Math.sin((2 * Math.PI * i) / 120)]), [r0])
  const status = status91(phi, theta, x0)
  const reset = () => {
    setPhi(I91_DEFAULT.phi)
    setTheta(I91_DEFAULT.theta)
    setN(I91_DEFAULT.N)
    setX0([I91_DEFAULT.x0[0], I91_DEFAULT.x0[1]])
  }
  const msg: Record<NonNullable<ReturnType<typeof status91>>, string> = {
    origin: 'Start is the fixed point',
    'zero-theta': 'θ = 0: the iterate never moves',
    identity: 'φ = 0: F is the identity and every point is a fixed point; residual 0',
    plain: 'No damping: plain iteration; the iterates stay on the circle of radius ||x0|| (factor 1.0000)',
    instant: 'Factor 0: the first damped step lands exactly on the fixed point',
  }
  return (
    <Fig
      id="i9-1"
      number="9.5"
      kind="Interactive"
      title="Damping turns a rotation, which circles forever, into a spiral that converges to the fixed point."
      note="Each dot is one iterate of the damped iteration for a rotation by the angle φ about the origin, the only fixed point. With θ = 1 the iterates circle at constant distance; any θ strictly between 0 and 1 makes them spiral in, fastest at θ = 0.5."
    >
      <Plane x={WIN91} y={WIN91} tickStep={0.5} axisLabels={['x1', 'x2']} maxHeight={460} label={`Damped iteration of a rotation by ${phi} degrees with damping ${dec(theta, 2)}: ${N} iterates from the start (${dec(x0[0], 2)}, ${dec(x0[1], 2)}) toward the fixed point at the origin, joined in order, with the dashed circle of radius ${dec(r0, 3)} through the start. Contraction factor ${dec(q, 4)}; the last iterate is at distance ${sciOrTiny(dist)} from the origin.`}>
        {r0 > 1e-9 ? <Poly pts={circle} series="lib-ink" opacity={0} width={1.25} dashed /> : null}
        <PolyLine pts={xs} series="lib-c1" width={1.25} />
        {xs.slice(1).map((p, i) => <SDot key={i} at={p} series="lib-c1" r={3} />)}
        {norm2([FxN[0] - xN[0], FxN[1] - xN[1]]) > 1e-9 ? <Arrow from={xN} to={FxN} series="lib-c4" width={1.5} /> : null}
        <StarMark at={[0, 0]} series="lib-c3" r={9} />
        <PlaneText at={[0, 0]} anchor="start" offset={[10, 18]} className="fill-ink text-[12px]">fixed point</PlaneText>
        <DragPoint at={x0} onChange={setX0} label="Start point x0" series="lib-c2" snap={0.05} step={0.05} shiftFactor={10} />
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">iterates x¹, …, x^N joined in order; the draggable start x⁰ (use arrow keys, Shift for larger steps) is the larger dot</LegendItem>
        <LegendItem series="lib-c3">star: the fixed point (the origin); dashed circle: distance ‖x⁰‖, the undamped orbit</LegendItem>
        <LegendItem series="lib-c4">faint arrow: the last iterate x^N to F(x^N)</LegendItem>
      </LegendList>
      <div className="mt-6 space-y-6">
        <ControlGrid max={3}>
          <NumField label="Angle φ" value={phi} min={0} max={180} step={5} unit="degrees" onChange={(v) => setPhi(Math.round(v))} format={(v) => String(Math.round(v))} />
          <NumField label="Damping θ" value={theta} min={0} max={1} step={0.05} onChange={(v) => setTheta(Math.round(v * 100) / 100)} format={(v) => dec(v, 2)} />
          <NumField label="Iterations N" value={N} min={1} max={60} step={1} onChange={(v) => setN(Math.round(v))} format={(v) => String(Math.round(v))} />
        </ControlGrid>
        <ResetButton onClick={reset} />
      </div>
      <Lines>
        <p>contraction factor q = √(1 − 2θ(1 − θ)(1 − cos φ)) = {dec(q, 4)}</p>
        <p>distance ‖x^N‖₂ = {sciOrTiny(dist)}</p>
        <p>residual ‖F(x^N) − x^N‖₂ = {sciOrTiny(resid)}</p>
        <p>best damping for this angle: θ = 0.5 with factor |cos(φ/2)| = {dec(bestDampedFactor(phi), 4)}</p>
        {status ? <p className="font-semibold">{msg[status]}</p> : null}
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── i9-2 ───────────────────────── */

const MAX_S = symlog(OVERFLOW_I92)

function I92() {
  const [a, setA] = useState(I92_DEFAULT.a)
  const [lambda, setLambda] = useState(I92_DEFAULT.lambda)
  const [x0, setX0] = useState(I92_DEFAULT.x0)
  const [K, setK] = useState(I92_DEFAULT.K)
  const reset = () => {
    setA(I92_DEFAULT.a)
    setLambda(I92_DEFAULT.lambda)
    setX0(I92_DEFAULT.x0)
    setK(I92_DEFAULT.K)
  }
  const ks = useMemo(() => Array.from({ length: K + 1 }, (_, k) => k), [K])
  const gd = useMemo(() => ks.map((k) => gdIterate(k, lambda, a, x0)), [ks, lambda, a, x0])
  const pp = useMemo(() => ks.map((k) => ppIterate(k, lambda, a, x0)), [ks, lambda, a, x0])
  const clampS = (v: number) => Math.max(-MAX_S, Math.min(MAX_S, symlog(v)))
  const maxS = Math.max(1, ...gd.map((v) => Math.abs(clampS(v))), ...pp.map((v) => Math.abs(clampS(v))))
  const S = Math.ceil(maxS)
  const eStep = Math.max(1, Math.ceil((S - 1) / 3))
  const yTicks = (() => {
    const out: { v: number; label: string }[] = [{ v: 0, label: '0' }]
    for (let e = -6 + 0; e <= 15; e += eStep) {
      const s = symlog(10 ** e)
      if (s > S + 1e-9 || e < -6) continue
      out.push({ v: s, label: pow10Label(e) }, { v: -s, label: `−${pow10Label(e)}` })
    }
    return out.sort((p, q) => p.v - q.v)
  })()
  const gdPts: Pt[] = ks.map((k) => [k, clampS(gd[k])])
  const ppPts: Pt[] = ks.map((k) => [k, clampS(pp[k])])
  const gf = gradFactor(lambda, a)
  const pf = proxFactor(lambda, a)
  const gdK = gd[K]
  const ppK = pp[K]
  const status = gradStatus(lambda, a, x0)
  const parab = useMemo(() => sampleFn((t) => 0.5 * a * t * t, -2, 2, 80), [a])
  const gdText = Math.abs(gdK) > OVERFLOW_I92 || !Number.isFinite(gdK) ? '> 1e15 (diverged)' : sci(gdK, 3)
  const statusText: Record<ReturnType<typeof gradStatus>, string> = {
    'minimizer-start': 'start is the minimizer',
    'one-step': 'gradient step lands on the minimizer in one step',
    'oscillates-forever': 'gradient: oscillates between +x0 and −x0 forever',
    diverges: 'gradient: diverges',
    converges: 'gradient: converges',
  }
  return (
    <Fig
      id="i9-2"
      number="9.6"
      kind="Interactive"
      title="A gradient step diverges once the step exceeds 2/a; a proximal step converges for every step size."
      note="Iterates of gradient descent and of the proximal point method with the same step size λ on the parabola f(x) = (a/2)x². Raising λ past 2/a makes the gradient iterates explode, while the proximal iterates shrink faster and faster."
    >
      <Plane x={[0, Math.max(1, K)]} y={[-S, S]} equal={false} bare aspect={0.7} maxHeight={440} label={`Gradient iterates (factor ${dec(gf, 4)}) and proximal-point iterates (factor ${dec(pf, 4)}) for k = 0 to ${K} on a signed logarithmic vertical scale. Gradient x at k = ${K}: ${gdText}. Proximal x at k = ${K}: ${sci(ppK, 3)}. ${status === 'diverges' ? 'The gradient iterates oscillate and grow.' : ''}`}>
        <TickGrid xTicks={ticks(0, Math.max(1, K), Math.max(1, Math.ceil(K / 6)), 0)} yTicks={yTicks} xLabel="k" yLabel="x (signed log scale)" />
        <HLine y={0} dashed={false} width={1.25} />
        <PolyLine pts={gdPts} series="lib-c2" width={1.25} />
        <PolyLine pts={ppPts} series="lib-c1" width={1.25} />
        {gdPts.map((p, i) => <SDot key={`g${i}`} at={p} series="lib-c2" r={3.25} />)}
        {ppPts.map((p, i) => <SDot key={`p${i}`} at={p} series="lib-c1" r={3.25} />)}
      </Plane>
      <LegendList>
        <LegendItem series="lib-c2">gradient iterates x_gd⁽ᵏ⁾ = (1 − λa)ᵏ x⁰</LegendItem>
        <LegendItem series="lib-c1">proximal iterates x_pp⁽ᵏ⁾ = (1 + λa)⁻ᵏ x⁰; vertical scale: sign(x) log₁₀(1 + |x|/10⁻⁶), tick labels in original units</LegendItem>
      </LegendList>
      <Panel title={`inset: f(x) = (a/2)x² on [−2, 2]. Stable gradient steps: λ < 2/a = ${dec(stabilityThreshold(a), 4)}`}>
        <div className="mx-auto max-w-xs">
          <Plane x={[-2, 2]} y={[0, 2 * a]} equal={false} aspect={0.5} maxHeight={180} tickStep={[1, a >= 2 ? Math.max(1, Math.round(a)) : 1]} label={`Inset: the parabola f(x) = (a/2) x² with a = ${dec(a, 1)} on [−2, 2] and the current start x0 = ${dec(x0, 1)} marked. Stable gradient steps: λ < 2/a = ${dec(stabilityThreshold(a), 4)}.`}>
            <Curve pts={parab} series="lib-ink" width={2} />
            <SDot at={[x0, 0.5 * a * x0 * x0]} series="lib-c3" r={5} />
          </Plane>
        </div>
      </Panel>
      <div className="mt-6 space-y-6">
        <ControlGrid max={2}>
          <NumField label="Curvature a" value={a} min={0.1} max={10} step={0.1} onChange={(v) => setA(Math.round(v * 10) / 10)} format={(v) => dec(v, 1)} />
          <NumField label="Step size λ" value={lambda} min={0.05} max={3} step={0.05} onChange={(v) => setLambda(Math.round(v * 100) / 100)} format={(v) => dec(v, 2)} />
          <NumField label="Start x⁰" value={x0} min={-2} max={2} step={0.1} onChange={(v) => setX0(Math.round(v * 10) / 10)} format={(v) => dec(v, 1)} />
          <NumField label="Iterations K" value={K} min={1} max={30} step={1} onChange={(v) => setK(Math.round(v))} format={(v) => String(Math.round(v))} />
        </ControlGrid>
        <ResetButton onClick={reset} />
      </div>
      <Lines>
        <p>gradient factor 1 − λa = {dec(gf, 4)}; proximal factor 1/(1 + λa) = {dec(pf, 4)}</p>
        <p>x_gd⁽ᴷ⁾ = {gdText}; x_pp⁽ᴷ⁾ = {sci(ppK, 3)}</p>
        <p>threshold 2/a = {dec(stabilityThreshold(a), 4)}</p>
        <p className="font-semibold">{statusText[status]}</p>
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f9-5 ───────────────────────── */

const XW95: [number, number] = [-0.3, 1.6]
const YW95: [number, number] = [-0.6, 0.6]
const LEVELS95 = [-0.99, -0.95, -0.9, -0.8, -0.6, -0.3, 0]
const SUP_K = ['⁰', '¹', '²', '³']

function F95() {
  const steps = useMemo(() => proxGradRun(3), [])
  const iterates: V2[] = [...steps.map((s) => s.x), steps[2].next]
  const contours = useMemo(() => LEVELS95.flatMap((c) => contourSegments((x, y) => phi95([x, y]), XW95, YW95, 300, 200, c)), [])
  const labelOff: [number, number][] = [[8, 18], [-2, 18], [0, 34], [8, 18]]
  const labelAnchor: ('start' | 'middle' | 'end')[] = ['start', 'end', 'middle', 'start']
  const lam = F95_LAMBDA
  return (
    <Fig
      id="f9-5"
      number="9.7"
      title="Each proximal gradient iteration is a gradient step off the axis followed by a proximal step that snaps back onto it."
      note="Level curves of ½xᵀQx − cᵀx + ‖x‖₁, with corners along x₂ = 0 created by |x₂|. Each iteration takes a gradient step (c2), which leaves the axis, then soft-thresholds (c1), which returns to it; the iterates approach the solution (1, 0) with error shrinking by a factor 3 per step."
    >
      <Plane x={XW95} y={YW95} tickStep={0.2} axisLabels={['x1', 'x2']} maxHeight={420} label="Level curves of the objective with Q = [[2, 1], [1, 2]], c = (3, 0.5) and step 1/3. Starting at x0 = (0, 0), three iterations each go from the iterate along an arrow to a forward point off the axis, (1, 0.1667), (1.2222, −0.0556) and (1.2963, −0.1296), then back to the axis at x1 = (0.6667, 0), x2 = (0.8889, 0) and x3 = (0.963, 0). The optimum x star = (1, 0) has value −1. The band |x2| ≤ 1/3 is shaded.">
        <Poly pts={[[XW95[0], -lam], [XW95[1], -lam], [XW95[1], lam], [XW95[0], lam]]} series="lib-c4" opacity={0.12} width={0} />
        <Segments segs={contours} muted width={1} opacity={0.7} />
        {steps.map((s, k) => (
          <g key={k}>
            <Arrow from={s.x} to={s.forward} series="lib-c2" width={2} />
            <Arrow from={s.forward} to={s.next} series="lib-c1" width={2} />
            <SDot at={s.forward} series="lib-c2" r={3.5} ring />
          </g>
        ))}
        <StarMark at={F95_OPT} series="lib-c3" r={9} />
        <PlaneText at={F95_OPT} anchor="middle" offset={[0, -14]} className="fill-ink text-[12px]">x⋆ = (1, 0)</PlaneText>
        {iterates.map((p, k) => (
          <g key={k}>
            <SDot at={p} series="lib-c1" r={4.5} />
            <PlaneText at={p} anchor={labelAnchor[k]} offset={labelOff[k]} className="fill-ink text-[12px]">{`x${SUP_K[k]}`}</PlaneText>
          </g>
        ))}
        <PlaneText at={[XW95[1], lam]} anchor="end" offset={[-4, -6]} className="fill-ink-muted text-[11px]">|x₂| ≤ 1/3</PlaneText>
      </Plane>
      <LegendList>
        <LegendItem series="lib-c2">gradient (forward) step, from the iterate to the forward point (hollow dot)</LegendItem>
        <LegendItem series="lib-c1">proximal (backward) step, from the forward point to the next iterate x^(k+1) (dots x⁰ … x³)</LegendItem>
        <LegendItem series="lib-c3">star: the optimum x⋆ = (1, 0), Φ(x⋆) = −1; Φ(x⁰) = 0, Φ(x¹) = {dec(phi95(steps[0].next), 4)}, Φ(x²) = {dec(phi95(steps[1].next), 4)}</LegendItem>
        <LegendItem series="lib-c4">shaded band |x₂| ≤ 1/3: dead zone of soft thresholding for x₂ (applies to the forward point's second coordinate)</LegendItem>
        <LegendItem series="lib-ink">thin grey curves: level sets of Φ at −0.99, −0.95, −0.9, −0.8, −0.6, −0.3 and 0</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch09Visual({ id }: { id: string }) {
  switch (id) {
    case 'f9-1':
      return <F91 />
    case 'f9-2':
      return <F92 />
    case 'f9-3':
      return <F93 />
    case 'f9-4':
      return <F94 />
    case 'i9-1':
      return <I91 />
    case 'i9-2':
      return <I92 />
    case 'f9-5':
      return <F95 />
    default:
      return null
  }
}
