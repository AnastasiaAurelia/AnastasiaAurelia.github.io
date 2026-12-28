import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, SliderField, Stat, StatGrid } from '@/components/long-form/chart-kit'
import { AngleArc, Arrow, DragPoint, Dot, LegendItem, ParamPlot, Plane, PlaneText, Poly, Ring, Segment, fmt } from '@/components/library/viz-kit'
import { Curve, HLine, sampleFn } from '@/components/library/plot-kit'
import { Fig, LegendList, Lines, MutedItem, OnOff, Panel, PanelGrid, PlayButton, SeriesDot, TintItem, ToolRow, usePlayer, WideOnly } from './shared'
import {
  arg,
  cadd,
  expCurve,
  expInfo,
  expWt,
  F41_POWERS_OF_I,
  F41_RADIUS,
  F41_W,
  F41_Z,
  F42_P,
  F42_THETA,
  F43_PRODUCT,
  F43_Z1,
  F43_Z2,
  F44_CUBE_OF_MINUS_8,
  F44_SIXTH,
  F45_LAG,
  F45_PERIOD,
  F45_ZEROS,
  f45,
  f45Ref,
  firstMax,
  formulaLine,
  I41_A_RANGE,
  I41_B_RANGE,
  I41_DEFAULT,
  I41_T_MAX,
  I41_WINDOW,
  I42_DEFAULT,
  realPart,
  sinusoidInfo,
  sinusoidSum,
  sinusoidForm,
  TAU,
  type Cx,
} from './math-ch04'

/** A circle about the origin as a dashed muted curve (clipped by the plane). */
function Circle({ r, dashed = true }: { r: number; dashed?: boolean }) {
  return <ParamPlot p={(t) => [r * Math.cos(t), r * Math.sin(t)]} t={[0, TAU]} samples={240} muted dashed={dashed} width={1.5} />
}

const sgn = (v: number): string => (v < 0 ? '−' : '+')
const cxText = (z: Cx, d = 4): string => `${fmt(z[0], d)} ${sgn(z[1])} ${fmt(Math.abs(z[1]), d)}i`

/* ───────────────────────── f4-1 ───────────────────────── */

function F41Fig() {
  const z = F41_Z
  const w = F41_W
  const s = cadd(z, w)
  const opac = [1, 0.8, 0.6, 0.4]
  const names = ['z', 'iz', 'i²z', 'i³z']
  const a0 = Math.atan2(z[1], z[0])
  return (
    <Fig
      id="f4-1"
      number="4.1"
      title="Adding complex numbers is vector addition, and multiplying by i is a quarter turn."
      note="Each number is drawn as an arrow from the origin; real part along the horizontal axis, imaginary part along the vertical axis. Left: adding two numbers completes a parallelogram. Right: multiplying by i turns the arrow 90 degrees counterclockwise without changing its length."
    >
      <PanelGrid>
        <Panel title="Addition: z + w is the diagonal">
          <Plane x={[-5, 5]} y={[-5, 5]} maxHeight={420} axisLabels={['Re', 'Im']} label="Complex plane from −5 to 5 on both axes. Arrows from the origin to z = 3 + 2i, to w = 1 − 4i and to their sum z + w = 4 − 2i. Dashed edges from z to z + w and from w to z + w complete a parallelogram.">
            <Segment a={z} b={s} dashed />
            <Segment a={w} b={s} dashed />
            <Arrow to={z} series="lib-c1" label="z" labelOffset={[-18, -8]} />
            <Arrow to={w} series="lib-c2" label="w" labelOffset={[8, 16]} />
            <Arrow to={s} series="lib-c3" label="z + w" labelOffset={[-52, 18]} />
          </Plane>
        </Panel>
        <Panel title="Multiplication by i: a quarter turn">
          <Plane x={[-5, 5]} y={[-5, 5]} maxHeight={420} axisLabels={['Re', 'Im']} label="Complex plane from −5 to 5 on both axes. The four arrows z = 3 + 2i, iz = −2 + 3i, i²z = −3 − 2i and i³z = 2 − 3i of equal length 3.606 end on one dashed circle, each a quarter turn counterclockwise from the one before, with a quarter-circle arc marked × i between each consecutive pair.">
            <Circle r={F41_RADIUS} />
            {F41_POWERS_OF_I.map((p, i) => (
              <g key={names[i]} opacity={opac[i]}>
                <AngleArc from={a0 + (i * Math.PI) / 2} sweep={Math.PI / 2} r={2.3} series="lib-ink" width={1.5} />
                <Arrow to={p} series="lib-c1" label={names[i]} labelOffset={[p[0] >= 0 ? 8 : -34, p[1] >= 0 ? -8 : 16]} />
                <PlaneText at={[2.9 * Math.cos(a0 + (i * Math.PI) / 2 + Math.PI / 4), 2.9 * Math.sin(a0 + (i * Math.PI) / 2 + Math.PI / 4)]} anchor="middle" offset={[0, 4]} className="fill-ink-muted text-[12px]">× i</PlaneText>
              </g>
            ))}
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">z = 3 + 2i; on the right iz = −2 + 3i, i²z = −3 − 2i, i³z = 2 − 3i (fading as the number of quarter turns grows)</LegendItem>
        <LegendItem series="lib-c2">w = 1 − 4i</LegendItem>
        <LegendItem series="lib-c3">z + w = 4 − 2i</LegendItem>
        <MutedItem dashed>parallelogram edges (left); the circle of radius √13 = 3.606 through all four numbers (right)</MutedItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f4-2 ───────────────────────── */

function F42Fig() {
  const th = F42_THETA
  const P = F42_P
  const arcPt = (t: number): [number, number] => [Math.cos(t), Math.sin(t)]
  return (
    <Fig
      id="f4-2"
      number="4.2"
      title="Euler's formula on the unit circle: e^(iθ) has real part cos θ and imaginary part sin θ."
      note="The horizontal coordinate of the point is cos θ and the vertical coordinate is sin θ, so e^(iθ) = cos θ + i sin θ. The arc length from 1 to the point equals the angle, because the radius is 1. Since cos²θ + sin²θ = 1 the point never leaves the circle."
    >
      <Plane x={[-1.5, 1.5]} y={[-1.5, 1.5]} maxHeight={520} axisLabels={['Re', 'Im']} tickStep={0.5} label="Complex plane from −1.5 to 1.5 on both axes with the unit circle. The point P = e^(iθ) with θ = 2π/3 is at (−0.5, 0.866). The radius to P, the angle arc θ from the positive real axis, a dashed vertical segment from P down to −1/2 on the real axis (cos θ) and a dashed horizontal segment from P to 0.866 on the imaginary axis (sin θ) are drawn. The points 1, i, −1 and −i are marked, and the arc from 1 to P is drawn thicker, its length equal to θ.">
        <Circle r={1} dashed={false} />
        <ParamPlot p={arcPt} t={[0, th]} series="lib-c1" width={5} samples={120} />
        <Segment a={P} b={[P[0], 0]} className="stroke-[var(--lib-c2)]" dashed width={2} />
        <Segment a={P} b={[0, P[1]]} className="stroke-[var(--lib-c3)]" dashed width={2} />
        <Arrow to={P} series="lib-c1" width={2.5} />
        <AngleArc from={0} sweep={th} r={0.3} series="lib-c1" width={2} arrow={false} />
        <PlaneText at={[0.2 * Math.cos(th / 2) + 0.14, 0.2 * Math.sin(th / 2) + 0.06]} anchor="start" series="lib-c1" offset={[4, 0]}>θ</PlaneText>
        <PlaneText at={[-0.5, 0]} anchor="middle" series="lib-c2" offset={[0, 34]}>cos θ = −1/2</PlaneText>
        <PlaneText at={[0, P[1]]} anchor="start" series="lib-c3" offset={[8, -8]}>sin θ = √3/2 = 0.866</PlaneText>
        <PlaneText at={P} anchor="end" series="lib-c1" offset={[-8, -8]}>P = e^(iθ)</PlaneText>
        <PlaneText at={arcPt(Math.PI / 4)} anchor="start" series="lib-c1" offset={[8, -4]}>arc length = θ</PlaneText>
        <Dot at={P} r={5} className="fill-[var(--lib-c1)]" />
        {(
          [
            [[1, 0], '1 = e^0', 'start', [8, 16]],
            [[0, 1], 'i = e^(iπ/2)', 'start', [8, -6]],
            [[-1, 0], '−1 = e^(iπ)', 'end', [-6, 16]],
            [[0, -1], '−i = e^(i3π/2)', 'start', [8, 16]],
          ] as const
        ).map(([at, text, anchor, off]) => (
          <g key={text}>
            <Dot at={[at[0], at[1]]} r={4} className="fill-ink" />
            <WideOnly min={420} fallback={<PlaneText at={[at[0], at[1]]} anchor={anchor} offset={[off[0], off[1]]}>{text.split(' = ')[0]}</PlaneText>}>
              <PlaneText at={[at[0], at[1]]} anchor={anchor} offset={[off[0], off[1]]}>{text}</PlaneText>
            </WideOnly>
          </g>
        ))}
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">the radius to P, the angle θ = 2π/3 (120°) and the thicker arc from 1 to P, whose length is θ</LegendItem>
        <LegendItem series="lib-c2">cos θ = −1/2, the horizontal coordinate (negative: left of the origin)</LegendItem>
        <LegendItem series="lib-c3">sin θ = √3/2 = 0.866, the vertical coordinate</LegendItem>
        <MutedItem>landmarks 1 = e^0, i = e^(iπ/2), −1 = e^(iπ), −i = e^(i3π/2)</MutedItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f4-3 ───────────────────────── */

function F43Fig() {
  const z1 = F43_Z1
  const z2 = F43_Z2
  const p = F43_PRODUCT
  const a1 = arg(z1)
  const a2 = arg(z2)
  const ap = arg(p)
  return (
    <Fig
      id="f4-3"
      number="4.3"
      title="Multiplying complex numbers multiplies the lengths and adds the angles."
      note="Each arrow is a complex number. The angle of the product arrow is the angle of z₁ (below the real axis, negative) plus the angle of z₂, and its length is the product of the two lengths."
    >
      <Plane x={[-3, 4]} y={[-3, 6]} maxHeight={560} axisLabels={['Re', 'Im']} tickStep={1} label="Complex plane, real axis from −3 to 4 and imaginary axis from −3 to 6. Arrows from the origin to z₁ = 1 − √3 i (modulus 2, angle −π/3 = −60°), z₂ = −2 + 2i (modulus 2√2 = 2.828, angle 3π/4 = 135°) and the product z₁z₂ = 1.464 + 5.464i (modulus 4√2 = 5.657, angle 5π/12 = 75°). Angle arcs of radius 0.8, 1.1 and 1.4 measure the three angles from the positive real axis, and dashed circles about the origin pass through the arrow tips.">
        <Circle r={2} />
        <Circle r={2 * Math.SQRT2} />
        <Circle r={4 * Math.SQRT2} />
        <AngleArc from={0} sweep={a1} r={0.8} series="lib-c2" width={2} />
        <AngleArc from={0} sweep={a2} r={1.1} series="lib-c3" width={2} />
        <AngleArc from={0} sweep={ap} r={1.4} series="lib-c1" width={2} />
        <Arrow to={z1} series="lib-c2" label="z₁" labelOffset={[8, 16]} />
        <Arrow to={z2} series="lib-c3" label="z₂" labelOffset={[-26, -8]} />
        <Arrow to={p} series="lib-c1" label="z₁z₂" labelOffset={[8, 4]} />
      </Plane>
      <LegendList>
        <LegendItem series="lib-c2">z₁ = 1 − √3 i: modulus 2, angle −π/3 = −60° (arc drawn clockwise, radius 0.8)</LegendItem>
        <LegendItem series="lib-c3">z₂ = −2 + 2i: modulus 2√2 = 2.828, angle 3π/4 = 135° (arc radius 1.1)</LegendItem>
        <LegendItem series="lib-c1">z₁z₂ = (2√3 − 2) + (2 + 2√3)i = 1.464 + 5.464i: |z₁z₂| = 2 × 2√2 = 4√2 = 5.657, angle 5π/12 = 75° (arc radius 1.4)</LegendItem>
        <MutedItem dashed>circles of radius 2, 2.828 and 5.657 (the last is cut by the window)</MutedItem>
      </LegendList>
      <Lines>
        <p>−60° + 135° = 75°, and 2 × 2√2 = 4√2.</p>
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── i4-1 ───────────────────────── */

function I41Fig() {
  const [a, setA] = useState(I41_DEFAULT.a)
  const [b, setB] = useState(I41_DEFAULT.b)
  const [t, setT] = useState(I41_DEFAULT.t)
  const [showReal, setShowReal] = useState(true)
  const player = usePlayer(t, I41_T_MAX, 2, setT)
  const info = useMemo(() => expInfo(a, b, t), [a, b, t])
  const curve = useMemo(() => expCurve(a, b, t), [a, b, t])
  const real = useMemo(() => sampleFn((s) => realPart(a, b, s), 0, I41_T_MAX, 800), [a, b])
  const upper = useMemo(() => sampleFn((s) => Math.exp(a * s), 0, I41_T_MAX, 200), [a])
  const lower = useMemo(() => upper.map(([s, v]) => [s, -v] as [number, number]), [upper])
  const here = expWt(a, b, t)
  const inside = Math.abs(here[0]) <= I41_WINDOW && Math.abs(here[1]) <= I41_WINDOW
  const reset = () => {
    player.stop()
    setA(I41_DEFAULT.a)
    setB(I41_DEFAULT.b)
    setT(I41_DEFAULT.t)
    setShowReal(true)
  }
  const lap = info.lap === null ? 'period of one lap: none (b = 0, real exponential)' : fmt(info.lap, 4)
  const factor = info.lapFactor === null ? 'factor per lap: not applicable' : fmt(info.lapFactor, 4)
  const dir = b > 0 ? 'counterclockwise' : b < 0 ? 'clockwise' : 'no turning'
  const growth = a > 0 ? 'outward' : a < 0 ? 'inward' : 'at constant distance'
  return (
    <Fig
      id="i4-1"
      number="4.4"
      kind="Interactive"
      title="Complex exponential explorer: move w = a + bi and watch the curve traced by e^(wt) and its real part."
      note={`The left window picks w = a + bi. The middle window shows the curve e^(wt): its distance from the origin changes at the rate a and its angle at the rate b. The bottom graph is the horizontal coordinate of that curve. The default w = −0.3 + 2i spirals inwards counterclockwise.`}
    >
      <ControlGrid>
        <SliderField label="a (growth rate)" value={a} min={I41_A_RANGE[0]} max={I41_A_RANGE[1]} step={0.05} unit="1/time" onChange={setA} format={(v) => fmt(v, 2)} />
        <SliderField label="b (turning rate)" value={b} min={I41_B_RANGE[0]} max={I41_B_RANGE[1]} step={0.1} unit="rad/time" onChange={setB} format={(v) => fmt(v, 1)} />
        <SliderField label="t (time)" value={t} min={0} max={I41_T_MAX} step={0.05} unit="time" onChange={(v) => { player.stop(); setT(v) }} format={(v) => fmt(v, 2)} />
      </ControlGrid>
      <ToolRow>
        <PlayButton playing={player.playing} onClick={player.toggle} />
        <OnOff label="Show real part graph" value={showReal} onChange={setShowReal} />
        <ResetButton onClick={reset} />
      </ToolRow>
      <div className="mt-5">
        <PanelGrid>
          <Panel title="The w-plane (drag the point)">
            <Plane x={[-1, 1]} y={[-8, 8]} equal={false} aspect={1} maxHeight={420} axisLabels={['a', 'b']} tickStep={[0.5, 2]} label={`The w-plane, a from −1 to 1 and b from −8 to 8. The draggable point w = ${fmt(a, 2)} + ${fmt(b, 1)}i with a segment to the origin.`}>
              <Segment a={[0, 0]} b={[a, b]} className="stroke-[var(--lib-c2)]" width={2} />
              <DragPoint at={[a, b]} onChange={(p) => { player.stop(); setA(p[0]); setB(p[1]) }} label="Point w = a + bi" series="lib-c2" snap={0.05} step={0.05} />
            </Plane>
          </Panel>
          <Panel title="The curve t ↦ e^(wt) for 0 ≤ t ≤ T">
            <Plane x={[-I41_WINDOW, I41_WINDOW]} y={[-I41_WINDOW, I41_WINDOW]} maxHeight={420} axisLabels={['Re', 'Im']} tickStep={1} label={`The plane of e^(wt), both axes from −3 to 3. The curve starts at 1 and ${info.constantOne ? 'stays at that single point' : `spirals ${growth}, ${dir}`}; the dot marks e^(wT) = ${cxText([info.x, info.y])} at T = ${fmt(t, 2)}.`}>
              <Curve pts={curve.pts} series="lib-c1" width={2.5} />
              <Ring at={[1, 0]} series="lib-c1" r={4} width={1.5} />
              {inside ? <SeriesDot at={here} series="lib-c1" r={5.5} /> : null}
            </Plane>
          </Panel>
        </PanelGrid>
      </div>
      {showReal ? (
        <div className="mt-4">
          <p className="label-mono mb-1 text-ink-muted">Re e^(wt) = e^(at) cos(bt)</p>
          <Plane x={[0, I41_T_MAX]} y={[-3, 3]} equal={false} aspect={0.4} maxHeight={300} axisLabels={['t', 'f']} tickStep={[1, 1]} label={`Graph of f(t) = e^(at) cos(bt) for t from 0 to 10 between dashed envelope curves ±e^(at); the dot is at t = ${fmt(t, 2)}, f = ${fmt(realPart(a, b, t), 4)}.`}>
            <Curve pts={upper} muted dashed width={1.5} />
            <Curve pts={lower} muted dashed width={1.5} />
            <Curve pts={real} series="lib-c3" width={2.5} />
            <SeriesDot at={[t, realPart(a, b, t)]} series="lib-c3" r={5} />
          </Plane>
        </div>
      ) : null}
      <LegendList>
        <LegendItem series="lib-c1">e^(wt) for 0 ≤ t ≤ T; the dot is e^(wT)</LegendItem>
        <LegendItem series="lib-c2">the point w = a + bi and its segment to the origin</LegendItem>
        {showReal ? <LegendItem series="lib-c3">f(t) = e^(at) cos(bt); dashed grey curves are the envelope ±e^(at)</LegendItem> : null}
      </LegendList>
      <StatGrid cols={3}>
        <Stat label="|e^(wt)| = e^(a t)" value={fmt(info.modulus, 4)} />
        <Stat label="arg = b t mod 2π, in (−π, π]" value={fmt(info.arg, 4)} />
        <Stat label="e^(wt) = x + yi" value={cxText([info.x, info.y])} emphasis />
        <Stat label="period of one lap = 2π/|b|" value={lap} />
        <Stat label="factor per lap = e^(2π a/|b|)" value={factor} />
      </StatGrid>
      <Lines>
        {info.constantOne ? <p>constant function 1: the curve is the single point 1</p> : null}
        {Math.abs(b) < 0.05 && !info.constantOne ? <p>|b| &lt; 0.05 is treated as b = 0 for the lap readouts</p> : null}
        {curve.leaves ? <p>curve continues outside the window</p> : null}
        {!inside && !curve.leaves ? <p>the point e^(wT) is outside the window</p> : null}
        {!inside && curve.leaves ? <p>the point e^(wT) = {cxText([info.x, info.y], 2)} is outside the window</p> : null}
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f4-4 ───────────────────────── */

function F44Fig() {
  const six = F44_SIXTH
  const three = F44_CUBE_OF_MINUS_8
  const sixLabels = ['0', 'π/3', '2π/3', 'π', '4π/3', '5π/3']
  const sixOff: [number, number][] = [[8, 16], [8, -8], [-8, -8], [-8, 16], [-8, 16], [8, 18]]
  return (
    <Fig
      id="f4-4"
      number="4.5"
      title="Roots of unity form a regular polygon; the cube roots of −8 form a triangle."
      note="Left: the six solutions of z⁶ = 1. Right: the three solutions of z³ = −8, which lie on the circle of radius 2 = 8^(1/3) and are rotations of one another by 2π/3. Taking the cube of any of them returns −8."
    >
      <PanelGrid>
        <Panel title="z⁶ = 1">
          <Plane x={[-1.5, 1.5]} y={[-1.5, 1.5]} maxHeight={420} axisLabels={['Re', 'Im']} tickStep={0.5} label="Complex plane from −1.5 to 1.5. The six solutions of z⁶ = 1, e^(ikπ/3) for k = 0 to 5, are filled dots on the unit circle at angles 0, π/3, 2π/3, π, 4π/3 and 5π/3, joined by a dashed regular hexagon; an arc marks the angle 2π/6 between the first two.">
            <Circle r={1} dashed={false} />
            <Poly pts={six} series="lib-c2" dashed opacity={0.08} />
            <AngleArc from={0} sweep={Math.PI / 3} r={0.35} series="lib-ink" width={1.5} arrow={false} />
            <PlaneText at={[0.42, 0.12]} anchor="start" offset={[6, 0]} className="fill-ink-muted text-[12px]">2π/6</PlaneText>
            {six.map((p, k) => (
              <SeriesDot key={sixLabels[k]} at={p} series="lib-c1" r={5} label={sixLabels[k]} labelOffset={sixOff[k]} />
            ))}
          </Plane>
        </Panel>
        <Panel title="z³ = −8">
          <Plane x={[-3, 3]} y={[-3, 3]} maxHeight={420} axisLabels={['Re', 'Im']} tickStep={1} label="Complex plane from −3 to 3. The three solutions of z³ = −8 are filled dots on the circle of radius 2 at 1 + √3 i, −2 and 1 − √3 i, joined by a dashed equilateral triangle.">
            <Circle r={2} dashed={false} />
            <Poly pts={three} series="lib-c2" dashed opacity={0.08} />
            <SeriesDot at={three[0]} series="lib-c1" r={5} label="1 + √3 i" labelOffset={[8, -8]} />
            <SeriesDot at={three[1]} series="lib-c1" r={5} label="−2" labelOffset={[-4, -10]} />
            <SeriesDot at={three[2]} series="lib-c1" r={5} label="1 − √3 i" labelOffset={[8, 18]} />
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">solutions (filled dots), each labelled with its angle on the left</LegendItem>
        <TintItem series="lib-c2" dashed>the regular polygon through them</TintItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f4-5 ───────────────────────── */

function F45Fig() {
  const solid = useMemo(() => sampleFn(f45, -1, 5, 400), [])
  const ref = useMemo(() => sampleFn(f45Ref, -1, 5, 400), [])
  const tPeak2 = F45_LAG + F45_PERIOD
  return (
    <Fig
      id="f4-5"
      number="4.6"
      title="Anatomy of a sinusoid: the graph of 3 cos(2t − π/3) against the graph of 3 cos 2t."
      note="The solid curve is 3 cos(2t − π/3): amplitude 3, angular frequency 2, phase lag π/3. Its peaks are at t = π/6 + kπ. The dotted curve is the same cosine without the phase lag, so the solid curve is the dotted curve moved right by π/6."
    >
      <Plane x={[-1, 5]} y={[-4, 4]} equal={false} aspect={0.62} maxHeight={420} axisLabels={['t', 'f']} tickStep={[1, 1]} label="Graph of the solid curve f(t) = 3 cos(2t − π/3) and the dotted curve g(t) = 3 cos 2t for t from −1 to 5. The amplitude is 3. The solid peaks are at t = 0.5236 and 3.6652, so the period is π = 3.1416 and the time lag from the dotted peak at t = 0 is π/6 = 0.5236. f(0) = 1.5. The zeros nearest the first peak are at t = −0.2618 and 1.3090.">
        <Curve pts={ref} muted dotted width={2} />
        <Curve pts={solid} series="lib-c1" width={2.75} />
        <Arrow from={[-0.8, 1.5]} to={[-0.8, 3]} series="lib-c2" width={2} />
        <Arrow from={[-0.8, 1.5]} to={[-0.8, 0]} series="lib-c2" width={2} />
        <PlaneText at={[-0.8, 1.5]} anchor="start" series="lib-c2" offset={[8, 4]}>A = 3</PlaneText>
        <Arrow from={[0, 3.5]} to={[F45_LAG, 3.5]} series="lib-c3" width={2} />
        <PlaneText at={[F45_LAG, 3.5]} anchor="start" series="lib-c3" offset={[8, 4]}>time lag τ = π/6</PlaneText>
        <Segment a={[F45_LAG, 3]} b={[F45_LAG, -3.5]} className="stroke-ink-muted" dashed width={1} />
        <Segment a={[tPeak2, 3]} b={[tPeak2, -3.5]} className="stroke-ink-muted" dashed width={1} />
        <Arrow from={[F45_LAG, -3.5]} to={[tPeak2, -3.5]} series="lib-c4" width={2} />
        <Arrow from={[tPeak2, -3.5]} to={[F45_LAG, -3.5]} series="lib-c4" width={2} />
        <PlaneText at={[(F45_LAG + tPeak2) / 2, -3.5]} anchor="middle" series="lib-c4" offset={[0, -8]}>period P = π</PlaneText>
        <Dot at={[0, f45(0)]} r={5} className="fill-ink" />
        <PlaneText at={[0, f45(0)]} anchor="start" offset={[10, 20]}>f(0) = 1.5</PlaneText>
        {F45_ZEROS.map((z) => (
          <g key={z}>
            <Dot at={[z, 0]} r={4.5} className="fill-ink" />
            <PlaneText at={[z, 0]} anchor="middle" offset={[0, -10]} className="fill-ink text-[12px]">{`t = ${fmt(z, 4)}`}</PlaneText>
          </g>
        ))}
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">f(t) = 3 cos(2t − π/3)</LegendItem>
        <MutedItem dashed>g(t) = 3 cos 2t (dotted reference)</MutedItem>
        <LegendItem series="lib-c2">amplitude A = 3 (peak height)</LegendItem>
        <LegendItem series="lib-c3">time lag τ = φ/ω = π/6 = 0.5236</LegendItem>
        <LegendItem series="lib-c4">period P = 2π/ω = π = 3.1416; peaks at t = 0.5236 and 3.6652</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i4-2 ───────────────────────── */

function I42Fig() {
  const [a, setA] = useState(I42_DEFAULT.a)
  const [b, setB] = useState(I42_DEFAULT.b)
  const [omega, setOmega] = useState(I42_DEFAULT.omega)
  const [overlay, setOverlay] = useState(true)
  const s = useMemo(() => sinusoidInfo(a, b, omega), [a, b, omega])
  const tEnd = (4 * Math.PI) / omega
  const curves = useMemo(
    () => ({
      c: sampleFn((t) => a * Math.cos(omega * t), 0, tEnd, 600),
      s: sampleFn((t) => b * Math.sin(omega * t), 0, tEnd, 600),
      sum: sampleFn((t) => sinusoidSum(a, b, omega, t), 0, tEnd, 600),
      form: sampleFn((t) => sinusoidForm(a, b, omega, t), 0, tEnd, 600),
    }),
    [a, b, omega, tEnd],
  )
  const reset = () => {
    setA(I42_DEFAULT.a)
    setB(I42_DEFAULT.b)
    setOmega(I42_DEFAULT.omega)
    setOverlay(true)
  }
  const tMax = firstMax(a, b, omega)
  const arcR = Math.min(1.4, Math.max(0.5, s.A * 0.3))
  return (
    <Fig
      id="i4-2"
      number="4.7"
      kind="Interactive"
      title="Sinusoidal identity explorer: a cos(ωt) + b sin(ωt) is a single sinusoid A cos(ωt − φ) with a + bi = A e^(iφ)."
      note="The point (a, b) on the right has polar coordinates (A, φ). On the left, the thick sum of the cosine part and the sine part coincides with the dashed sinusoid of amplitude A and phase lag φ. Move the point into different quadrants and watch the phase lag follow the angle of the arrow, not the angle given by a plain arctan(b/a)."
    >
      <ControlGrid>
        <SliderField label="a (cosine coefficient)" value={a} min={-5} max={5} step={0.1} onChange={setA} format={(v) => fmt(v, 1)} />
        <SliderField label="b (sine coefficient)" value={b} min={-5} max={5} step={0.1} onChange={setB} format={(v) => fmt(v, 1)} />
        <SliderField label="ω (angular frequency)" value={omega} min={0.5} max={5} step={0.1} unit="rad/time" onChange={setOmega} format={(v) => fmt(v, 1)} />
      </ControlGrid>
      <ToolRow>
        <OnOff label="Overlay A cos(ωt − φ)" value={overlay} onChange={setOverlay} />
        <ResetButton onClick={reset} />
      </ToolRow>
      <div className="mt-5">
        <PanelGrid>
          <Panel title="Time signals over two periods">
            <Plane x={[0, tEnd]} y={[-8, 8]} equal={false} aspect={0.9} maxHeight={420} axisLabels={['t', 'y']} label={`Time signals from t = 0 to ${fmt(tEnd, 2)}: the cosine part ${fmt(a, 1)} cos(${fmt(omega, 1)} t), the sine part ${fmt(b, 1)} sin(${fmt(omega, 1)} t) and their thick sum. ${s.zero ? 'All three are zero.' : `The sum has amplitude ${fmt(s.A, 4)} and first maximum at t = ${fmt(tMax, 4)}.`}`}>
              {s.zero ? null : (
                <>
                  <HLine y={s.A} />
                  <HLine y={-s.A} />
                </>
              )}
              <Curve pts={curves.c} series="lib-c2" width={1.75} />
              <Curve pts={curves.s} series="lib-c3" width={1.75} />
              <Curve pts={curves.sum} series="lib-c1" width={3.5} />
              {overlay && !s.zero ? <Curve pts={curves.form} series="lib-ink" dashed width={1.25} /> : null}
              {s.zero ? null : <SeriesDot at={[tMax, s.A]} series="lib-c1" r={5.5} />}
            </Plane>
          </Panel>
          <Panel title="The (a, b)-plane (drag the point)">
            <Plane x={[-6, 6]} y={[-6, 6]} maxHeight={420} axisLabels={['a', 'b']} tickStep={2} label={`The (a, b)-plane from −6 to 6. The draggable point (${fmt(a, 1)}, ${fmt(b, 1)}) with an arrow from the origin${s.zero ? '' : `, the circle of radius A = ${fmt(s.A, 4)} and the angle φ = ${fmt(s.phi, 4)} radians`}.`}>
              {s.zero ? null : (
                <>
                  <ParamPlot p={(u) => [s.A * Math.cos(u), s.A * Math.sin(u)]} t={[0, TAU]} samples={200} muted dashed width={1.5} />
                  <AngleArc from={0} sweep={s.phi} r={arcR} series="lib-c1" width={2} />
                  <Arrow to={[a, b]} series="lib-c1" />
                  <PlaneText at={[a / 2, b / 2]} anchor="middle" series="lib-c1" offset={[a >= 0 ? 12 : -12, b >= 0 ? -10 : 18]}>A</PlaneText>
                  <PlaneText at={[(arcR + 0.45) * Math.cos(s.phi / 2), (arcR + 0.45) * Math.sin(s.phi / 2)]} anchor="middle" series="lib-c1" offset={[0, 4]}>φ</PlaneText>
                </>
              )}
              <DragPoint at={[a, b]} onChange={(p) => { setA(p[0]); setB(p[1]) }} label="Point a + bi" series="lib-c1" snap={0.1} step={0.1} />
            </Plane>
          </Panel>
        </PanelGrid>
      </div>
      <LegendList>
        <LegendItem series="lib-c2">a cos(ωt)</LegendItem>
        <LegendItem series="lib-c3">b sin(ωt)</LegendItem>
        <LegendItem series="lib-c1">the sum a cos(ωt) + b sin(ωt) (thick); the dot is its first maximum, at t = τ (mod P)</LegendItem>
        <MutedItem dashed>levels y = ±A{overlay && !s.zero ? '; the thin dashed black curve is A cos(ωt − φ)' : ''}</MutedItem>
      </LegendList>
      <StatGrid cols={3}>
        <Stat label="A = √(a² + b²)" value={fmt(s.A, 4)} />
        <Stat label="φ = atan2(b, a), radians" value={s.zero ? 'undefined' : fmt(s.phi, 4)} sub={s.zero ? undefined : `${fmt(s.phiDeg, 2)}°`} />
        <Stat label="time lag τ = φ/ω" value={s.zero ? 'undefined' : fmt(s.tau, 4)} sub="only defined up to one period" />
        <Stat label="period P = 2π/ω" value={fmt(s.period, 4)} />
      </StatGrid>
      <Lines mono>
        <p>{formulaLine(a, b, omega)}</p>
      </Lines>
      <Lines>
        {s.zero ? <p>A = 0: the zero function; phase lag undefined</p> : null}
        <p>The time lag is shown reduced to (−P/2, P/2]; time lag is only defined up to one period.</p>
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch04Visual({ id }: { id: string }) {
  switch (id) {
    case 'f4-1':
      return <F41Fig />
    case 'f4-2':
      return <F42Fig />
    case 'f4-3':
      return <F43Fig />
    case 'i4-1':
      return <I41Fig />
    case 'f4-4':
      return <F44Fig />
    case 'f4-5':
      return <F45Fig />
    case 'i4-2':
      return <I42Fig />
    default:
      return null
  }
}
