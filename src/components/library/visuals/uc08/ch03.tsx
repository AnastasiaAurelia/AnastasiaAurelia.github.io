import { useId, useMemo, useState, type ReactNode } from 'react'
import { ChartFrame, ControlGrid, ResetButton, linear } from '@/components/long-form/chart-kit'
import { rayHit, type Seg2 } from '@/components/library/contour'
import { ActionButton, Arrow, ButtonRow, DragPoint, LegendItem, Plane, PlaneText, Poly, PolyLine, Ring, StrictSliderField, fmtTrim, usePlane, type Vec2 } from '@/components/library/viz-kit'
import { Curve, HLine, TickGrid, VLine, sampleFn, type Pt } from '@/components/library/plot-kit'
import { CLine, DiamondMark, Fig, Guide, LegendList, Lines, LogPlot, Panel, PanelGrid, SDot, Segments, SegToggle, StarMark, ticks } from './shared'
import {
  I31_DEFAULTS,
  I31_LEVELS,
  I32_DEFAULTS,
  I32_E_RANGE,
  I32_FLOOR,
  I32_G,
  I32_NS,
  I32_P_RANGE,
  SIMPLEX_V,
  adagradRun,
  baryToCart,
  bregman31,
  cartToBary,
  clampX,
  clampY,
  constEntropic,
  constEuclid,
  dh31,
  f32Numbers,
  f35Steps,
  h31,
  i31Numbers,
  i32AlphaE,
  i32AlphaP,
  i32BoundE,
  i32BoundP,
  i32F1,
  i32Run,
  i32Tune,
  simplexContour,
  subgradRun,
  tangent31,
  type Bary,
  type Divergence,
} from './math-ch03'
import { dec, logClamp, logTicks, sci, sig } from './math-shared'

const bary3 = (b: Bary) => `(${dec(b[0], 3)}, ${dec(b[1], 3)}, ${dec(b[2], 3)})`
const closedSegs = (pts: Vec2[]): [Vec2, Vec2][] => pts.map((p, i) => [p, pts[(i + 1) % pts.length]] as [Vec2, Vec2])

/* ───────────────────────── f3-1 ───────────────────────── */

function F31Panel({ y, x, title, gapLabel, label }: { y: number; x: number; title: string; gapLabel: string; label: string }) {
  const tan = tangent31(y)
  const hp = useMemo(() => sampleFn(h31, 0.0005, 2, 300), [])
  const tp = useMemo(() => sampleFn(tan, 0, 2, 120), [tan])
  const gapTop = h31(x)
  const gapBot = tan(x)
  return (
    <Panel title={title}>
      <Plane x={[0, 2]} y={[-0.9, 1.6]} equal={false} bare aspect={0.95} maxHeight={380} label={label}>
        <TickGrid xTicks={ticks(0, 2, 0.5, 1)} yTicks={ticks(-0.5, 1.5, 0.5, 1)} xLabel="t" yLabel="h(t)" />
        <HLine y={0} series="lib-ink" width={1} dashed={false} />
        <Curve pts={tp} series="lib-c2" width={1.75} dashed />
        <Curve pts={hp} series="lib-c1" width={2.5} />
        <PolyLine pts={[[x, gapBot], [x, gapTop]]} series="lib-c3" width={4.5} />
        <SDot at={[y, h31(y)]} series="lib-c2" r={5.5} />
        <PlaneText at={[y, h31(y)]} anchor="start" offset={[8, 18]} className="fill-ink text-[12px]">y = {y}</PlaneText>
        <SDot at={[x, gapTop]} series="lib-c3" r={5.5} />
        <PlaneText at={[x, gapTop]} anchor="end" offset={[-8, -8]} className="fill-ink text-[12px]">x = {x}</PlaneText>
        <PlaneText at={[x, (gapTop + gapBot) / 2]} anchor="end" offset={[-8, 4]} series="lib-c3">{gapLabel}</PlaneText>
      </Plane>
    </Panel>
  )
}

function F31() {
  return (
    <Fig
      id="f3-1"
      number="3.1"
      title="A Bregman divergence is the gap between a convex function and its tangent, and the gap depends on where the tangent is taken."
      note={`Each panel draws h(t) = t log t and its tangent line at the reference point y. The thick segment is the Bregman divergence: the amount by which h rises above its linear approximation from y. Exchanging the two points changes the gap from ${dec(bregman31(1.5, 0.5), 3)} to ${dec(bregman31(0.5, 1.5), 3)}.`}
    >
      <PanelGrid cols={2}>
        <F31Panel y={0.5} x={1.5} title="tangent at y = 0.5" gapLabel={`D_h(1.5, 0.5) = ${dec(bregman31(1.5, 0.5), 3)}`} label={`Left panel: h(t) = t log t on 0 to 2 with its dashed tangent at y = 0.5, slope ${dec(dh31(0.5), 4)}. At x = 1.5 the curve is at ${dec(h31(1.5), 4)} and the tangent at ${dec(tangent31(0.5)(1.5), 4)}; the gap is D_h(1.5, 0.5) = ${dec(bregman31(1.5, 0.5), 4)}.`} />
        <F31Panel y={1.5} x={0.5} title="tangent at y = 1.5" gapLabel={`D_h(0.5, 1.5) = ${dec(bregman31(0.5, 1.5), 3)}`} label={`Right panel: the same curve with its dashed tangent at y = 1.5, slope ${dec(dh31(1.5), 4)}. At x = 0.5 the curve is at ${dec(h31(0.5), 4)} and the tangent at ${dec(tangent31(1.5)(0.5), 4)}; the gap is D_h(0.5, 1.5) = ${dec(bregman31(0.5, 1.5), 4)}.`} />
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">h(t) = t log t, h′(t) = log t + 1</LegendItem>
        <LegendItem series="lib-c2">dashed: the tangent line at the reference point y (filled dot); the right tangent leaves the vertical range below t ≈ 0.427 and is clipped at the frame</LegendItem>
        <LegendItem series="lib-c3">the evaluation point x (dot on the curve) and the thick segment up to the tangent: D_h(x, y) = h(x) − h(y) − h′(y)(x − y)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i3-1 ───────────────────────── */

/** Clips its children to the simplex triangle (contours continue outside it as an extension of the field). */
function TriClip({ children }: { children: ReactNode }) {
  const { sx, sy } = usePlane()
  const id = useId().replace(/:/g, '')
  const pts = SIMPLEX_V.map((v) => `${sx(v[0])},${sy(v[1])}`).join(' ')
  return (
    <g>
      <defs>
        <clipPath id={`${id}-tri`}>
          <polygon points={pts} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-tri)`}>{children}</g>
    </g>
  )
}

function BarPair({ dXY, dXP, dPY }: { dXY: number; dXP: number; dPY: number }) {
  const top = Math.max(dXY, dXP + dPY, 1e-9) * 1.15
  return (
    <ChartFrame label={`Bar chart: D(x, y) = ${dec(dXY, 4)} against the stacked D(x, p) = ${dec(dXP, 4)} plus D(p, y) = ${dec(dPY, 4)}, total ${dec(dXP + dPY, 4)}.`} height={() => 190}>
      {(w, h) => {
        const m = { l: 8, r: 8, t: 14, b: 42 }
        const sy = linear(0, top, h - m.b, m.t)
        const bw = Math.min(70, (w - m.l - m.r) / 3)
        const x1 = m.l + (w - m.l - m.r) / 4 - bw / 2
        const x2 = m.l + (3 * (w - m.l - m.r)) / 4 - bw / 2
        return (
          <g>
            <line x1={m.l} x2={w - m.r} y1={sy(0)} y2={sy(0)} className="stroke-ink-muted" />
            <rect x={x1} y={sy(dXY)} width={bw} height={Math.max(0, sy(0) - sy(dXY))} style={{ fill: 'var(--lib-c2)' }} />
            <rect x={x2} y={sy(dXP)} width={bw} height={Math.max(0, sy(0) - sy(dXP))} style={{ fill: 'var(--lib-c4)' }} />
            <rect x={x2} y={sy(dXP + dPY)} width={bw} height={Math.max(0, sy(dXP) - sy(dXP + dPY))} style={{ fill: 'var(--lib-c3)' }} />
            <text x={x1 + bw / 2} y={sy(dXY) - 4} textAnchor="middle" className="fill-ink text-[12px]">{dec(dXY, 4)}</text>
            <text x={x2 + bw / 2} y={sy(dXP + dPY) - 4} textAnchor="middle" className="fill-ink text-[12px]">{dec(dXP + dPY, 4)}</text>
            <text x={x1 + bw / 2} y={h - 24} textAnchor="middle" className="fill-ink-muted text-[12px]">D(x, y)</text>
            <text x={x2 + bw / 2} y={h - 24} textAnchor="middle" className="fill-ink-muted text-[12px]">D(x, p) + D(p, y)</text>
            <text x={x2 + bw / 2} y={h - 8} textAnchor="middle" className="fill-ink-muted text-[11px]">stacked</text>
          </g>
        )
      }}
    </ChartFrame>
  )
}

const D31 = I31_DEFAULTS

function I31() {
  const [div, setDiv] = useState<Divergence>(D31.div)
  const [yRaw, setYRaw] = useState<Bary>(D31.y)
  const [c, setC] = useState(D31.c)
  const [xRaw, setXRaw] = useState<Bary>(D31.x)
  const [contoursOn, setContoursOn] = useState(true)
  const reset = () => {
    setDiv(D31.div)
    setYRaw(D31.y)
    setC(D31.c)
    setXRaw(D31.x)
    setContoursOn(true)
  }
  const yc = useMemo(() => clampY(div, yRaw), [div, yRaw])
  const y = yc.y
  const x = useMemo(() => clampX(xRaw, c), [xRaw, c])
  const num = useMemo(() => i31Numbers(div, y, x, c), [div, y, x, c])
  const contours = useMemo(() => (contoursOn ? I31_LEVELS[div].map((lv) => ({ lv, segs: simplexContour(div, y, lv) })) : []), [div, y, contoursOn])
  const yCart = baryToCart(y)
  const xCart = baryToCart(x)
  const pCart = baryToCart(num.p)
  const region: Vec2[] = [baryToCart([c, 1 - c, 0]), baryToCart([0, 1, 0]), baryToCart([0, 0, 1]), baryToCart([c, 0, 1 - c])]
  const boundary: Vec2[] = [baryToCart([c, 1 - c, 0]), baryToCart([c, 0, 1 - c])]
  const labels = contours.map((ct) => {
    const hit = [90, 150, 30, 270, 210, 330].map((a) => rayHit(ct.segs as Seg2[], yCart, a)).find((p) => p !== null) ?? null
    return { lv: ct.lv, at: hit }
  })
  const slackText = dec(num.slack, 4)
  return (
    <Fig
      id="i3-1"
      number="3.2"
      kind="Interactive"
      title="Euclidean and KL geometry on the probability simplex, and the Pythagorean theorem for Bregman projections."
      note="The triangle is the probability simplex; the shaded part is the convex set C where x1 ≤ c. Curves are points at equal divergence from y: circles for the Euclidean divergence, egg shapes for KL. The bars compare D(x, y) with D(x, p) + D(p, y); the first is never smaller, which is the Pythagorean theorem for Bregman projections."
    >
      <PanelGrid cols={2}>
        <Panel title="The simplex Δ3">
          <Plane
            x={[-0.06, 1.06]}
            y={[-0.06, 0.93]}
            bare
            maxHeight={520}
            label={`The probability simplex as a triangle with vertices e1 bottom left, e2 bottom right and e3 top. ${div === 'kl' ? 'KL' : 'Euclidean'} geometry. The point y = ${bary3(y)}, its projection p = ${bary3(num.p)} onto the set x1 ≤ ${fmtTrim(c, 2)}, and the point x = ${bary3(x)}. D(x, y) = ${dec(num.dXY, 4)}, D(x, p) = ${dec(num.dXP, 4)}, D(p, y) = ${dec(num.dPY, 4)}.`}
          >
            <Poly pts={SIMPLEX_V} series="lib-ink" opacity={0} width={1.5} />
            <Poly pts={region} series="lib-c1" opacity={0.15} width={0} />
            <PolyLine pts={boundary} series="lib-c1" width={2.5} />
            <TriClip>
              {contours.map((ct) => (
                <Segments key={ct.lv} segs={ct.segs} series="lib-c2" width={1.1} opacity={0.9} />
              ))}
            </TriClip>
            {labels.map((l) =>
              l.at ? (
                <PlaneText key={l.lv} at={l.at} anchor="middle" offset={[0, 4]} className="fill-ink-muted text-[11px]">{String(l.lv)}</PlaneText>
              ) : null,
            )}
            <PlaneText at={SIMPLEX_V[0]} anchor="end" offset={[-4, 4]} className="fill-ink text-[12px]">e1</PlaneText>
            <PlaneText at={SIMPLEX_V[1]} anchor="start" offset={[4, 4]} className="fill-ink text-[12px]">e2</PlaneText>
            <PlaneText at={SIMPLEX_V[2]} anchor="middle" offset={[0, -8]} className="fill-ink text-[12px]">e3</PlaneText>
            <PolyLine pts={[yCart, pCart]} series="lib-c3" width={1.75} dashed />
            <PolyLine pts={[xCart, pCart]} series="lib-c4" width={1.75} dashed />
            <DiamondMark at={pCart} series="lib-c3" r={7} />
            <PlaneText at={pCart} anchor="start" offset={[10, -10]} className="fill-ink text-[12px]">p = P_C(y)</PlaneText>
            <DragPoint at={yCart} onChange={(p) => setYRaw(cartToBary(p))} label="Point y" series="lib-c2" snap={0.005} step={0.01} shiftFactor={10} />
            <PlaneText at={yCart} anchor="start" offset={[10, 18]} className="fill-ink text-[12px]">y</PlaneText>
            <DragPoint at={xCart} onChange={(p) => setXRaw(cartToBary(p))} label="Point x in C" series="lib-c4" snap={0.005} step={0.01} shiftFactor={10} />
            <PlaneText at={xCart} anchor="start" offset={[10, 18]} className="fill-ink text-[12px]">x</PlaneText>
          </Plane>
        </Panel>
        <Panel title="D(x, y) against D(x, p) + D(p, y)">
          <BarPair dXY={num.dXY} dXP={num.dXP} dPY={num.dPY} />
          <LegendList>
            <LegendItem series="lib-c2">D(x, y)</LegendItem>
            <LegendItem series="lib-c4">D(x, p), the bottom of the stacked bar</LegendItem>
            <LegendItem series="lib-c3">D(p, y), the top of the stacked bar</LegendItem>
          </LegendList>
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">shaded: C = {'{x ∈ Δ3 : x1 ≤ c}'}, boundary x1 = c solid</LegendItem>
        <LegendItem series="lib-c2">y (draggable) and the contours of D(·, y) at the levels {I31_LEVELS[div].join(', ')}</LegendItem>
        <LegendItem series="lib-c3">p = P_C(y), the Bregman projection, and the dashed segment y → p</LegendItem>
        <LegendItem series="lib-c4">x (draggable, kept in C) and the dashed segment x → p</LegendItem>
      </LegendList>
      <div className="mt-6 space-y-6">
        <SegToggle label="Divergence" value={div} onChange={(v) => setDiv(v as Divergence)} options={[{ value: 'kl', label: 'KL' }, { value: 'euclid', label: 'Euclidean' }]} />
        <ControlGrid max={2}>
          <StrictSliderField name="Threshold c" label="Threshold c" value={c} min={0.05} max={0.95} step={0.01} onChange={setC} format={(v) => fmtTrim(v, 2)} />
        </ControlGrid>
        <ButtonRow label="Display and reset">
          <ActionButton pressed={contoursOn} onClick={() => setContoursOn((v) => !v)}>
            show contours of D(·, y)
          </ActionButton>
          <ResetButton onClick={reset} />
        </ButtonRow>
      </div>
      <Lines>
        <p>y = {bary3(y)}; p = {bary3(num.p)}; x = {bary3(x)}</p>
        <p>D(x, y) = {dec(num.dXY, 4)}; D(x, p) = {dec(num.dXP, 4)}; D(p, y) = {dec(num.dPY, 4)}</p>
        <p>slack D(x, y) − D(x, p) − D(p, y) = {slackText}</p>
        <p>D(y, x) = {dec(num.dYX, 4)} (not equal to D(x, y): the divergence is asymmetric)</p>
        {div === 'kl' ? <p>½‖x − y‖₁² = {dec(num.pinsker, 4)} (Pinsker lower bound on D(x, y))</p> : null}
        {num.yInC ? <p className="font-semibold">y already in C: projection is y itself</p> : null}
        {num.equality && !num.yInC ? <p className="font-semibold">equality: x on the face containing p</p> : null}
        {div === 'kl' && yc.clamped ? <p>y kept off the boundary: KL to an edge point is infinite</p> : null}
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f3-2 ───────────────────────── */

function F32() {
  const n = f32Numbers()
  return (
    <Fig
      id="f3-2"
      number="3.3"
      title="Mirror descent steps in the mirror space and comes back: the entropic step on two coordinates."
      note="Left, the primal space with the simplex segment; right, the mirror space. The subgradient step is a straight subtraction in the mirror space; mapping back multiplies each coordinate by e^(∓1) and lands off the simplex at y, and the KL projection rescales y onto the simplex at (0.119, 0.881)."
    >
      <PanelGrid cols={2}>
        <Panel title="primal space (x)">
          <Plane
            x={[0, 1.5]}
            y={[0, 1.5]}
            tickStep={0.5}
            axisLabels={['x1', 'x2']}
            maxHeight={460}
            label={`Primal space with the simplex segment from (1, 0) to (0, 1). The iterate x(k) = (0.5, 0.5); mapping back from the mirror space gives y = (${dec(n.y[0], 4)}, ${dec(n.y[1], 4)}) off the simplex; the KL projection rescales it along the ray through the origin to x(k+1) = (${dec(n.p[0], 4)}, ${dec(n.p[1], 4)}).`}
          >
            <PolyLine pts={[[1, 0], [0, 1]]} series="lib-ink" width={4} opacity={0.5} />
            <CLine p={[0, 0]} d={n.y} series="lib-c3" width={1.5} dash="6 5" />
            <Arrow from={n.y} to={n.p} series="lib-c3" width={2.5} />
            <PlaneText at={[0.45, 0.52]} anchor="start" offset={[14, 30]} series="lib-c3">rescale</PlaneText>
            <SDot at={n.x} series="lib-c1" r={5.5} />
            <PlaneText at={n.x} anchor="start" offset={[9, 4]} className="fill-ink text-[12px]">x(k)</PlaneText>
            <SDot at={n.y} series="lib-c2" r={5.5} ring />
            <PlaneText at={n.y} anchor="start" offset={[10, -6]} className="fill-ink text-[12px]">y</PlaneText>
            <SDot at={n.p} series="lib-c3" r={5.5} />
            <PlaneText at={n.p} anchor="start" offset={[-8, 24]} className="fill-ink text-[12px]">x(k+1)</PlaneText>
          </Plane>
        </Panel>
        <Panel title="mirror space (θ = log x + 1)">
          <Plane
            x={[-1.2, 1.8]}
            y={[-1.2, 1.8]}
            tickStep={0.5}
            axisLabels={['θ1', 'θ2']}
            maxHeight={460}
            label={`Mirror space. θ(k) = (${dec(n.theta[0], 4)}, ${dec(n.theta[1], 4)}) and, after the subgradient step with g = (1, −1) and α = 1, θ′ = (${dec(n.thetaP[0], 4)}, ${dec(n.thetaP[1], 4)}); the step is the straight arrow −α g.`}
          >
            <Arrow from={n.theta} to={n.thetaP} series="lib-c3" width={2.5} />
            <PlaneText at={[(n.theta[0] + n.thetaP[0]) / 2, (n.theta[1] + n.thetaP[1]) / 2]} anchor="start" offset={[10, 14]} series="lib-c3">−α g</PlaneText>
            <SDot at={n.theta} series="lib-c1" r={5.5} />
            <PlaneText at={n.theta} anchor="start" offset={[9, 4]} className="fill-ink text-[12px]">θ(k)</PlaneText>
            <SDot at={n.thetaP} series="lib-c2" r={5.5} />
            <PlaneText at={n.thetaP} anchor="end" offset={[-8, 4]} className="fill-ink text-[12px]">θ′</PlaneText>
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        <li>Top map, primal → mirror: ∇h(x) = log x + 1 takes x(k) = (0.5, 0.5) to θ(k) = ({dec(n.theta[0], 4)}, {dec(n.theta[1], 4)}).</li>
        <li>Step in the mirror space: θ′ = θ(k) − α g = ({dec(n.thetaP[0], 4)}, {dec(n.thetaP[1], 4)}) with g = (1, −1), α = 1.</li>
        <li>Bottom map, mirror → primal: ∇h*(θ) = exp(θ − 1) takes θ′ to y = ({dec(n.y[0], 4)}, {dec(n.y[1], 4)}), off the simplex.</li>
        <LegendItem series="lib-c3">KL projection = rescale: y ↦ y/‖y‖₁ = ({dec(n.p[0], 4)}, {dec(n.p[1], 4)}) along the dashed ray through the origin</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f3-3 ───────────────────────── */

function F33() {
  const runs = useMemo(() => {
    const n = 3000
    const K = 200
    return { E: i32Run(n, K, 'E', i32AlphaE(n, K)), P: i32Run(n, K, 'P', i32AlphaP(n, K)), aE: i32AlphaE(n, K), aP: i32AlphaP(n, K) }
  }, [])
  const toPts = (f: Float64Array): Pt[] => Array.from(f, (v, i) => [i + 1, Math.log10(v)] as Pt)
  const euclid = sampleFn((lx) => constEuclid(10 ** lx), Math.log10(2), 4, 200)
  const entropic = sampleFn((lx) => constEntropic(10 ** lx), Math.log10(2), 4, 200)
  const lx = Math.log10(3000)
  const ymax = Math.log10(20)
  return (
    <Fig
      id="f3-3"
      number="3.4"
      title="On the simplex the entropic guarantee grows like the square root of log n, the Euclidean one like the square root of n, and a real run shows the difference."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note="(a) The constants in the two worst-case guarantees on the simplex, as functions of the dimension. (b) Best objective value so far on a 3000-dimensional robust regression problem with f⋆ = 0, each method using the best constant step its own bound prescribes for 200 iterations."
    >
      <PanelGrid cols={2}>
        <Panel title="(a) the guarantee constants">
          <Plane
            x={[Math.log10(2), 4]}
            y={[0, 100]}
            equal={false}
            bare
            aspect={0.95}
            maxHeight={420}
            label="The constant sqrt(n − 1) of projected subgradient and the constant sqrt(2 log n) of entropic mirror descent against the dimension n from 2 to 10000 on a log axis. They cross between n = 3 and n = 4; at n = 10 they are 3 and 2.146, at n = 3000 they are 54.763 and 4.0016, a ratio of 13.69."
          >
            <TickGrid xTicks={[{ v: Math.log10(2), label: '2' }, ...logTicks(1, 4)]} yTicks={ticks(0, 100, 20, 0)} xLabel="n" yLabel="constant" />
            <VLine x={lx} dotted />
            <Curve pts={euclid} series="lib-c2" width={2.25} />
            <Curve pts={entropic} series="lib-c1" width={2.25} />
            <SDot at={[lx, constEuclid(3000)]} series="lib-c2" r={4.5} />
            <SDot at={[lx, constEntropic(3000)]} series="lib-c1" r={4.5} />
            <PlaneText at={[lx, constEuclid(3000)]} anchor="end" offset={[-8, -2]} className="fill-ink text-[12px]">{dec(constEuclid(3000), 3)}</PlaneText>
            <PlaneText at={[lx, constEntropic(3000)]} anchor="end" offset={[-8, -10]} className="fill-ink text-[12px]">{dec(constEntropic(3000), 4)}</PlaneText>
            <PlaneText at={[lx, 85]} anchor="end" offset={[-6, 0]} className="fill-ink-muted text-[12px]">n = 3000</PlaneText>
          </Plane>
          <LegendList>
            <LegendItem series="lib-c2">√(n − 1): Euclidean constant (n = 3: 1.414, n = 10: 3, n = 3000: 54.763)</LegendItem>
            <LegendItem series="lib-c1">√(2 log n): entropic constant (n = 3: 1.482, n = 10: 2.146, n = 3000: 4.0016); ratio at n = 3000: 13.69</LegendItem>
          </LegendList>
        </Panel>
        <Panel title="(b) best value on the 3000-dimensional problem">
          <LogPlot
            x={[0, 200]}
            yExp={[-1, ymax]}
            xTicks={ticks(0, 200, 50, 0)}
            xLabel="iteration k"
            yLabel="f_best"
            aspect={0.95}
            maxHeight={420}
            label="Best objective value so far f best against iteration k from 1 to 200 on a log axis from 0.1 to 20, for mirror descent with entropy and for projected subgradient on the hashed robust regression problem with n = 3000. Both start at 13.938. At k = 200 the entropic method is at 0.1790 and projected subgradient at 3.2171."
          >
            <Curve pts={toPts(runs.P.fBest)} series="lib-c2" width={2.25} />
            <Curve pts={toPts(runs.E.fBest)} series="lib-c1" width={2.25} />
          </LogPlot>
          <LegendList>
            <LegendItem series="lib-c1">mirror descent (entropy): step α_E = {sig(runs.aE, 6)}; f_best = 12.069 at k = 10, 4.003 at k = 50, 0.5221 at k = 100, 0.1790 at k = 200</LegendItem>
            <LegendItem series="lib-c2">projected subgradient: step α_P = {sig(runs.aP, 5)}; f_best = 7.744 at k = 10, 5.014 at k = 50, 4.1126 at k = 100, 3.2171 at k = 200</LegendItem>
          </LegendList>
        </Panel>
      </PanelGrid>
    </Fig>
  )
}

/* ───────────────────────── i3-2 ───────────────────────── */

const D32 = I32_DEFAULTS
const fmtBest = (v: number) => (v < I32_FLOOR ? 'below 1e-8 (optimum reached to rounding)' : v < 1e-3 ? sci(v, 4) : sig(v, 4))

function I32() {
  const [n, setN] = useState<number>(D32.n)
  const [K, setK] = useState(D32.K)
  const [eE, setEE] = useState(D32.eE)
  const [eP, setEP] = useState(D32.eP)
  const reset = () => {
    setN(D32.n)
    setK(D32.K)
    setEE(D32.eE)
    setEP(D32.eP)
  }
  const aE = i32AlphaE(n, K, 2 ** eE)
  const aP = i32AlphaP(n, K, 2 ** eP)
  const E = useMemo(() => i32Run(n, K, 'E', aE), [n, K, aE])
  const P = useMemo(() => i32Run(n, K, 'P', aP), [n, K, aP])
  const f1 = useMemo(() => i32F1(n), [n])
  const finE = E.fBest[E.fBest.length - 1]
  const finP = P.fBest[P.fBest.length - 1]
  const tune = () => {
    setEE(i32Tune(n, K, 'E', I32_E_RANGE))
    setEP(i32Tune(n, K, 'P', I32_P_RANGE))
  }
  const toPts = (f: Float64Array): Pt[] => Array.from(f, (v, i) => [i + 1, logClamp(v, I32_FLOOR).y] as Pt)
  const floorE = Array.from(E.fBest).findIndex((v) => v < I32_FLOOR)
  const floorP = Array.from(P.fBest).findIndex((v) => v < I32_FLOOR)
  const top = Math.max(1, Math.ceil(Math.log10(Math.max(f1, 1))))
  const bE = Array.from({ length: K }, (_, i) => Math.log10(i32BoundE(n, aE, i + 1)))
  const bP = Array.from({ length: K }, (_, i) => Math.log10(i32BoundP(n, aP, i + 1)))
  const bLo = Math.floor(Math.min(...bE, ...bP))
  const bHi = Math.max(bLo + 1, Math.ceil(Math.max(...bE, ...bP)))
  const boundPts = (b: number[]): Pt[] => b.map((v, i) => [i + 1, v] as Pt)
  const xT = ticks(0, K, Math.max(10, Math.round(K / 4 / 10) * 10), 0)
  const ratio = finE >= I32_FLOOR ? Number((finP / finE).toPrecision(2)) : null
  const nIdx = I32_NS.findIndex((v) => v === n)
  return (
    <Fig
      id="i3-2"
      number="3.5"
      kind="Interactive"
      title="Mirror descent versus projected subgradient on a robust regression problem over the simplex."
      evidence={['SYNTHESIS', 'FORMAL MODEL']}
      note="Best objective value so far for mirror descent with negative entropy (c1) and projected subgradient (c2) on the same 20-row robust regression problem over the simplex, whose optimal value is 0. The multipliers scale each method's theoretical best step; at multiplier 1 both use the step their own worst-case bound recommends."
    >
      <Panel title="Best value so far f_best (log scale)">
        <LogPlot
          x={[0, K]}
          yExp={[-8, top]}
          yStep={2}
          xTicks={xT}
          xLabel="iteration k"
          yLabel="f_best"
          aspect={0.6}
          maxHeight={420}
          label={`Best objective value so far against iteration k on a log axis from 1e-8 up, for n = ${n} and K = ${K}. Entropic mirror descent ends at ${fmtBest(finE)} and projected subgradient at ${fmtBest(finP)}.`}
        >
          <Curve pts={toPts(P.fBest)} series="lib-c2" width={2.25} />
          <Curve pts={toPts(E.fBest)} series="lib-c1" width={2.25} />
          {floorE >= 0 ? <Ring at={[floorE + 1, Math.log10(I32_FLOOR)]} series="lib-c1" r={5} /> : null}
          {floorP >= 0 ? <Ring at={[floorP + 1, Math.log10(I32_FLOOR)]} series="lib-c2" r={5} /> : null}
        </LogPlot>
        <LegendList>
          <LegendItem series="lib-c1">mirror descent (entropy), step α_E</LegendItem>
          <LegendItem series="lib-c2">projected subgradient, step α_P</LegendItem>
        </LegendList>
      </Panel>
      <PanelGrid cols={2}>
        <Panel title="Guarantee curves at the current steps (log scale)">
          <LogPlot
            x={[0, K]}
            yExp={[bLo, bHi]}
            xTicks={xT}
            xLabel="k"
            yLabel="bound"
            aspect={0.6}
            maxHeight={300}
            label="The two worst-case guarantee curves, log n over α_E k plus α_E G squared over 2 for the entropic method and (1 − 1/n)/2 over α_P k plus α_P n G squared over 2 for the Euclidean method, against k, at the current step sizes."
          >
            <Curve pts={boundPts(bP)} series="lib-c2" width={1.75} dashed />
            <Curve pts={boundPts(bE)} series="lib-c1" width={1.75} dashed />
          </LogPlot>
          <LegendList>
            <LegendItem series="lib-c1">log n / (α_E k) + α_E G∞² / 2 (dashed)</LegendItem>
            <LegendItem series="lib-c2">(1 − 1/n)/2 / (α_P k) + α_P n G∞² / 2 (dashed), G∞ = {I32_G}</LegendItem>
          </LegendList>
        </Panel>
        <Panel title="The two largest weights of the entropic iterate">
          <Plane x={[0, K]} y={[0, 1]} equal={false} bare aspect={0.6} maxHeight={300} label="The largest and the second largest weight of the entropic iterate against k; both approach one half as the iterate approaches the solution (½, ½, 0, …, 0).">
            <TickGrid xTicks={xT} yTicks={ticks(0, 1, 0.25, 2)} xLabel="k" yLabel="weight" />
            <HLine y={0.5} dashed width={1} />
            <Curve pts={E.top2.map((t, i) => [i + 1, t[0]] as Pt)} series="lib-c1" width={2} />
            <Curve pts={E.top2.map((t, i) => [i + 1, t[1]] as Pt)} series="lib-c3" width={2} />
          </Plane>
          <LegendList>
            <LegendItem series="lib-c1">largest weight</LegendItem>
            <LegendItem series="lib-c3">second largest weight (dashed line: ½)</LegendItem>
          </LegendList>
        </Panel>
      </PanelGrid>
      <div className="mt-6 space-y-6">
        <SegToggle label="Dimension n" value={String(n)} onChange={(v) => setN(Number(v))} options={I32_NS.map((v) => ({ value: String(v), label: String(v) }))} />
        <ControlGrid max={2}>
          <StrictSliderField name="Horizon K" label="Horizon K" value={K} min={20} max={500} step={10} onChange={setK} format={(v) => String(v)} />
          <StrictSliderField name="Entropic multiplier exponent" label="Entropic multiplier c_E = 2^e: exponent e" value={eE} min={I32_E_RANGE[0]} max={I32_E_RANGE[1]} step={1} onChange={setEE} format={(v) => `c_E = ${sig(2 ** v, 4)}`} />
          <StrictSliderField name="Euclidean multiplier exponent" label="Euclidean multiplier c_P = 2^e: exponent e" value={eP} min={I32_P_RANGE[0]} max={I32_P_RANGE[1]} step={1} onChange={setEP} format={(v) => `c_P = ${sig(2 ** v, 4)}`} />
        </ControlGrid>
        <ButtonRow label="Tuning and reset">
          <ActionButton onClick={tune}>tune both</ActionButton>
          <ResetButton onClick={reset} />
        </ButtonRow>
      </div>
      <Lines>
        <p>multipliers: c_E = {sig(2 ** eE, 4)} (2^{eE}), c_P = {sig(2 ** eP, 4)} (2^{eP}); dimension index {nIdx + 1} of {I32_NS.length}</p>
        <p>α_E = {sci(aE, 4)}; α_P = {sci(aP, 4)}</p>
        <p>f(x^(1)) = {dec(f1, 3)}</p>
        <p>f_best^({K}), entropic: {fmtBest(finE)}</p>
        <p>f_best^({K}), Euclidean: {fmtBest(finP)}</p>
        <p>ratio Euclidean / entropic = {ratio === null ? 'not defined (entropic value below 1e-8)' : String(ratio)}</p>
        <p>theory constants: √(n − 1) = {dec(constEuclid(n), 3)}; √(2 log n) = {dec(constEntropic(n), 3)}</p>
        {E.failed ? <p className="font-semibold">numerical failure</p> : null}
        {n === 10 ? <p>small n: the Euclidean constant {dec(constEuclid(10), 2)} is close to the entropic {dec(constEntropic(10), 2)}</p> : null}
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f3-4 ───────────────────────── */

function F34() {
  const ada = useMemo(() => adagradRun(0.6, 40), [])
  const sub = useMemo(() => subgradRun(0.3, 40), [])
  const levels = [0.5, 1, 2, 3, 4, 5, 6]
  const diamonds = levels.map((L) => closedSegs([[1 + L, -1], [1, -1 + L / 5], [1 - L, -1], [1, -1 - L / 5]]))
  return (
    <Fig
      id="f3-4"
      number="3.6"
      title="AdaGrad moves both coordinates in lockstep on a badly scaled function; a single step size cannot."
      note="Contour lines of f(x) = |x1 − 1| + 5|x2 + 1|, which is five times steeper in x2. The plain subgradient method zigzags across the steep valley; AdaGrad's iterates stay on the diagonal x2 = −x1 because each coordinate's step is divided by its own accumulated subgradient size."
    >
      <Plane
        x={[-0.2, 1.6]}
        y={[-1.8, 0.2]}
        tickStep={[0.2, 0.2]}
        axisLabels={['x1', 'x2']}
        maxHeight={560}
        label={`Contours of f(x) = |x1 − 1| + 5|x2 + 1|, five times steeper in x2, and two 40-iteration paths from (0, 0) to the minimizer (1, −1). AdaGrad with α = 0.6 stays on the diagonal x2 = −x1 and ends at (${dec(ada.xs[39][0], 4)}, ${dec(ada.xs[39][1], 4)}) with best value ${dec(ada.fBest, 4)}; the subgradient method with step 0.3/√k zigzags and ends at (${dec(sub.xs[39][0], 4)}, ${dec(sub.xs[39][1], 4)}) with best value ${dec(sub.fBest, 4)}.`}
      >
        {diamonds.map((segs, i) => (
          <Segments key={i} segs={segs} muted width={1} opacity={0.7} />
        ))}
        <Guide a={[1, -1.8]} b={[1, 0.2]} />
        <Guide a={[-0.2, -1]} b={[1.6, -1]} />
        <PolyLine pts={sub.xs} series="lib-c2" width={1.5} />
        {sub.xs.map((p, i) => (
          <SDot key={`s${i}`} at={p} series="lib-c2" r={2.6} />
        ))}
        <PolyLine pts={ada.xs} series="lib-c1" width={1.75} />
        {ada.xs.map((p, i) => (
          <SDot key={`a${i}`} at={p} series="lib-c1" r={2.8} />
        ))}
        <StarMark at={[1, -1]} series="lib-c3" r={9} />
        <PlaneText at={[1, -1]} anchor="start" offset={[11, 20]} className="fill-ink text-[12px]">x⋆</PlaneText>
        <PlaneText at={[0, 0]} anchor="start" offset={[8, 18]} className="fill-ink text-[12px]">start</PlaneText>
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">AdaGrad, α = 0.6: x^(2) = (0.6, −0.6), x^(40) = ({dec(ada.xs[39][0], 4)}, {dec(ada.xs[39][1], 4)}), f_best^(40) = {dec(ada.fBest, 4)}</LegendItem>
        <LegendItem series="lib-c2">subgradient, α_k = 0.3/√k: x^(2) = (0.3, −1.5), x^(40) = ({dec(sub.xs[39][0], 4)}, {dec(sub.xs[39][1], 4)}), f_best^(40) = {dec(sub.fBest, 4)}</LegendItem>
        <li className="text-ink-muted">grey: contours f = 0.5, 1, 2, 3, 4, 5, 6; dotted: the kinks x1 = 1 and x2 = −1; star: x⋆ = (1, −1)</li>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f3-5 ───────────────────────── */

function F35() {
  const { ada, rms } = useMemo(() => f35Steps(100), [])
  const yTop = Math.log10(4)
  const pts = (v: number[]): Pt[] => v.map((s, i) => [i + 1, Math.log10(s)] as Pt)
  return (
    <Fig
      id="f3-5"
      number="3.7"
      title="AdaGrad's effective step only shrinks; RMSProp's recovers when the gradient scale changes."
      note="The effective step g_t/√s_t for a gradient sequence whose size drops from 1 to 0.1 at t = 50. AdaGrad's step keeps decaying because the early large gradients stay in its sum; RMSProp forgets them within a few dozen steps and returns to a step near 1. RMSProp's first step is 1/√0.1 ≈ 3.16 because its average starts at zero, the bias that Adam corrects."
    >
      <LogPlot
        x={[0, 100]}
        yExp={[-2, yTop]}
        xTicks={ticks(0, 100, 10, 0)}
        xLabel="t"
        yLabel="step"
        aspect={0.6}
        maxHeight={440}
        label="Effective step g t over the square root of s t against t from 1 to 100 on a log axis from 0.01 to 4. The gradient scale drops from 1 to 0.1 at t = 50.5. AdaGrad falls from 1 to 0.1414 at t = 50, then to 0.01414 and 0.01407. RMSProp starts at 3.1623, is 1.0026 at t = 50, drops to 0.1056 at t = 51 and recovers to 0.8144 at t = 100."
      >
        <Poly pts={[[0, -2], [50.5, -2], [50.5, yTop], [0, yTop]]} series="lib-c3" opacity={0.07} width={0} />
        <Poly pts={[[50.5, -2], [100, -2], [100, yTop], [50.5, yTop]]} series="lib-c4" opacity={0.07} width={0} />
        <VLine x={50.5} dashed width={1.5} />
        <PlaneText at={[50.5, yTop]} anchor="end" offset={[-6, 14]} className="fill-ink text-[12px]">gradient scale drops 10×</PlaneText>
        <Curve pts={pts(ada)} series="lib-c1" width={2.25} />
        <Curve pts={pts(rms)} series="lib-c2" width={2.25} />
      </LogPlot>
      <LegendList>
        <LegendItem series="lib-c1">AdaGrad: s_t = Σ g_i², step g_t/√s_t (1 at t = 1; {dec(ada[49], 4)} at t = 50; {dec(ada[50], 5)} at t = 51; {dec(ada[99], 5)} at t = 100)</LegendItem>
        <LegendItem series="lib-c2">RMSProp: s_t = 0.9 s_(t−1) + 0.1 g_t² (s_0 = 0, no bias correction): {dec(rms[0], 4)} at t = 1; {dec(rms[49], 4)} at t = 50; {dec(rms[50], 4)} at t = 51; {dec(rms[99], 4)} at t = 100</LegendItem>
        <li className="text-ink-muted">shading: the two regimes g = 1 (t ≤ 50) and g = 0.1 (t &gt; 50)</li>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch03Visual({ id }: { id: string }) {
  switch (id) {
    case 'f3-1':
      return <F31 />
    case 'i3-1':
      return <I31 />
    case 'f3-2':
      return <F32 />
    case 'f3-3':
      return <F33 />
    case 'i3-2':
      return <I32 />
    case 'f3-4':
      return <F34 />
    case 'f3-5':
      return <F35 />
    default:
      return null
  }
}

