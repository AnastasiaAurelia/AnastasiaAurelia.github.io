import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, SliderField, Stat, StatGrid, niceTicks } from '@/components/long-form/chart-kit'
import { ActionButton, Plane } from '@/components/library/viz-kit'
import { Curve } from '@/components/library/plot-kit'
import { LogRealSliderField } from '@/components/library/visuals/uc03/shared'
import { Status } from '@/components/library/visuals/uc02/shared'
import { Fig, HaloText, INK_MUTED, Key, LegendList, Lines, Panel, PanelGrid, SelectField, colour } from './shared'
import { Arr, Band, Fx, Lbl, Mk, Seg, Shade } from './graph'
import { Dots, HLine as XHLine, PolyLine, VLine as XVLine, XYPlot } from './seqplot'
import { MiniTable } from './graph'
import {
  DEFAULT71,
  DEFAULT72,
  F71,
  F74,
  FN71,
  FN72,
  POINTS72,
  classify71,
  deltaStar71,
  effSeq72,
  fAtC72,
  f71,
  fixedN,
  graphXs71,
  irr75,
  limit72,
  oscSide,
  pieces71,
  rat75,
  setup71,
  sig,
  terms72,
  verdict71,
  verdict72,
  wn75,
  xn72,
  yn72,
  yRange71,
  zn72,
  type Fn71,
  type FnId72,
  type Seq72,
} from './math-ch07'

const M = (s: string | number): string => String(s).replace('-', '−')

/* ───────────────────────── f7-1 ───────────────────────── */

export function F71Fig() {
  const { c, delta, bestDelta } = { c: F71.c, delta: F71.delta, bestDelta: F71.bestDelta }
  return (
    <Fig
      id="f7-1"
      number="7.1"
      title="Every point of the graph above the punctured strip 0 < |x − 2| < 0.2 lies inside the band 3 < y < 5, while the value at x = 2 itself is ignored."
      note="The shaded horizontal band is the output tolerance ε = 1 around L = 4; the grey vertical strip is the input radius δ = 0.2 around c = 2, with c itself removed. Above the strip the graph never leaves the band, so this δ works for this ε. The dot at height 5.5 is f(2); the limit does not look at it."
    >
      <Plane x={[0.8, 3.0]} y={[0, 9]} equal={false} aspect={0.8} tickStep={[0.2, 1]} label="Graph of x squared for x between 0.8 and 3, with a hole at (2, 4) and a separate dot at (2, 5.5). The band 3 < y < 5 around L = 4 is shaded, and the vertical strip 1.8 < x < 2.2 around c = 2, with x = 2 removed, is shaded grey. Above the strip the curve stays inside the band: f(1.8) = 3.24, f(2.2) = 4.84." axisLabels={['x', 'y']}>
        <Band y={[3, 5]} series="lib-c2" opacity={0.2} edges="h" />
        <Band x={[c - delta, c + delta]} series="muted" opacity={0.2} />
        <Seg a={[0.8, 4]} b={[3, 4]} series="lib-c2" dashed width={1.4} />
        <Seg a={[c, 0]} b={[c, 9]} series="muted" dotted width={1.6} />
        <Fx f={f71} from={0.8} to={c - delta} series="lib-c1" width={2} />
        <Fx f={f71} from={c + delta} to={3} series="lib-c1" width={2} />
        <Fx f={f71} from={c - delta} to={c - 0.001} n={40} series="lib-c1" width={4} />
        <Fx f={f71} from={c + 0.001} to={c + delta} n={40} series="lib-c1" width={4} />
        <Mk at={[c, 4]} kind="open" series="lib-c1" />
        <Mk at={[c, 5.5]} kind="dot" series="lib-c3" r={5} />
        {[-1, 1].map((s) => (
          <Seg key={s} a={[c + s * bestDelta, 0]} b={[c + s * bestDelta, 0.45]} series="lib-c3" width={2.4} />
        ))}
        <Lbl at={[0.82, 5]} dy={-4}>L + ε = 5</Lbl>
        <Lbl at={[0.82, 4]} dy={-4}>L = 4</Lbl>
        <Lbl at={[0.82, 3]} dy={-4}>L − ε = 3</Lbl>
        <Lbl at={[c, 5.5]} series="lib-c3" dx={9} dy={4}>f(2) = 5.5 (ignored)</Lbl>
        <Lbl at={[c, 8.6]} anchor="middle" dy={0}>x = c excluded</Lbl>
        <Lbl at={[c + bestDelta, 0.45]} dx={4} dy={-3} series="lib-c3">largest δ ≈ 0.236</Lbl>
      </Plane>
      <LegendList>
        <Key c="lib-c1">graph of x² (thick above the strip); open circle at (2, 4)</Key>
        <Key c="lib-c2" box>band 3 &lt; y &lt; 5 (ε = 1 around L = 4)</Key>
        <Key c="muted" box>strip 1.8 &lt; x &lt; 2.2, δ = min{'{'}1, ε/(2|c| + 1){'}'} = 0.2, with x = 2 removed (dotted)</Key>
        <Key c="lib-c3">f(2) = 5.5 is ignored; faint ticks at 2 ± 0.236 mark the largest δ that works (min{'{'}√5 − 2, 2 − √3{'}'})</Key>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i7-1 ───────────────────────── */

export function I71Fig() {
  const [id, setId] = useState<Fn71>(DEFAULT71.id)
  const [cA, setCA] = useState(DEFAULT71.cA)
  const [cB, setCB] = useState(DEFAULT71.cB)
  const [L, setL] = useState(DEFAULT71.L)
  const [eps, setEps] = useState(DEFAULT71.eps)
  const [delta, setDelta] = useState(DEFAULT71.delta)
  const reset = () => {
    setId(DEFAULT71.id)
    setCA(DEFAULT71.cA)
    setCB(DEFAULT71.cB)
    setL(DEFAULT71.L)
    setEps(DEFAULT71.eps)
    setDelta(DEFAULT71.delta)
  }
  const s = useMemo(() => setup71(id, id === 'B' ? cB : cA, L), [id, cA, cB, L])
  const verdict = useMemo(() => verdict71(s, eps, delta), [s, eps, delta])
  const dStar = deltaStar71(id, eps, s.c)
  const hw = Math.max(3 * delta, 0.5)
  const xs = useMemo(() => graphXs71(s, hw, delta), [s, hw, delta])
  const parts = useMemo(() => pieces71(s, eps, delta, xs), [s, eps, delta, xs])
  const [ylo, yhi] = useMemo(() => yRange71(s, eps, xs), [s, eps, xs])
  const x0 = id === 'B' ? Math.max(s.c - hw, -0.15 * hw) : s.c - hw
  const x1 = s.c + hw
  const dots = id === 'D' ? xs.filter((_, i) => i % 2 === 0 || Math.abs(xs[i] - s.c) < 0.05) : []
  const summary = `Graph of ${FN71.find((d) => d.id === id)!.label} near c = ${fixedN(s.c, 3)}. The band ${fixedN(s.L - eps, 4)} < y < ${fixedN(s.L + eps, 4)} around L = ${fixedN(s.L, 4)} and the punctured strip of radius ${sig(delta)} around c are shaded. ${verdict.text}.`
  return (
    <Fig
      id="i7-1"
      number="7.2"
      kind="Interactive"
      title="Play the ε–δ game: choose a tolerance ε and a radius δ and see whether the graph above the punctured strip stays inside the band."
      note="The coloured band is the tolerance ε around the candidate limit L; the grey strip is the radius δ around c with c removed. The limit is L when every band, however thin, has a strip whose part of the graph stays inside it; the readout reports the worst miss over the strip."
    >
      <ControlGrid max={2}>
        <SelectField label="Function" value={id} onChange={(v) => setId(v as Fn71)} options={FN71.map((d) => ({ value: d.id, label: `(${d.id}) ${d.label}` }))} />
        {id === 'A' ? <SliderField label="Point c" value={cA} min={-3} max={3} step={0.01} onChange={setCA} format={(v) => M(v.toFixed(2))} /> : null}
        {id === 'B' ? <SliderField label="Point c" value={cB} min={0} max={9} step={0.01} onChange={setCB} format={(v) => v.toFixed(2)} /> : null}
        {id === 'D' ? <SliderField label="Candidate limit L" value={L} min={-1} max={1} step={0.01} onChange={setL} format={(v) => M(v.toFixed(2))} /> : null}
        <LogRealSliderField label="Tolerance ε" value={eps} min={0.001} max={2} step={0.001} onChange={setEps} format={(v) => sig(v, 4)} />
        <LogRealSliderField label="Radius δ" value={delta} min={0.0001} max={2} step={0.0001} onChange={setDelta} format={(v) => sig(v, 4)} />
      </ControlGrid>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <ActionButton onClick={() => dStar !== null && setDelta(dStar)} disabled={dStar === null}>
          Use the chapter’s δ
        </ActionButton>
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-5">
        <Plane x={[x0, x1]} y={[ylo, yhi]} equal={false} aspect={0.7} label={summary} axisLabels={['x', 'y']}>
          <Band y={[s.L - eps, s.L + eps]} series="lib-c2" opacity={0.2} edges="h" />
          <Band x={[s.c - delta, s.c + delta]} series="muted" opacity={0.22} />
          <Seg a={[s.c, ylo]} b={[s.c, yhi]} series="muted" dotted width={1.6} />
          {id === 'D'
            ? dots.map((x, i) => {
                const k = classify71(s, eps, delta, x)
                return <Mk key={i} at={[x, s.f(x)]} kind="dot" series={k === 'bad' ? 'lib-c4' : 'lib-c1'} r={1.6} />
              })
            : parts.map((p, i) => (
                <Curve key={i} pts={p.pts} series={p.cls === 'bad' ? 'lib-c4' : 'lib-c1'} width={p.cls === 'outside' ? 1.8 : 3.4} opacity={p.cls === 'outside' ? 0.55 : 1} />
              ))}
          {id === 'A' || id === 'B' ? <Mk at={[s.c, s.L]} kind="dot" series="lib-c1" r={4} /> : <Mk at={[s.c, s.L]} kind="open" series="lib-c1" />}
        </Plane>
      </div>
      <LegendList>
        <Key c="lib-c1">graph where it stays inside the band (thin: outside the strip)</Key>
        <Key c="lib-c4">graph above the strip where it leaves the band</Key>
        <Key c="lib-c2" box>band L ± ε</Key>
        <Key c="muted" box>punctured strip c ± δ (centre line dotted)</Key>
      </LegendList>
      <div className="mt-4">
        <StatGrid cols={2}>
          <Stat label="Tolerance ε" value={sig(eps, 4)} />
          <Stat label="Radius δ" value={sig(delta, 4)} />
          <Stat label="M(δ): sup over 0 < |x − c| < δ of |f(x) − L|" value={verdict.M === null ? '—' : sig(verdict.M, 4)} sub={`c = ${sig(s.c, 4)}, L = ${sig(s.L, 4)}`} />
          <Stat label="Chapter’s δ*" value={dStar === null ? 'none exists for ε < 1' : sig(dStar, 4)} />
        </StatGrid>
      </div>
      <Status>{verdict.works ? '✓ ' : ''}{verdict.text}</Status>
      <Lines>
        {id === 'B' && s.c === 0 ? <p>near 0 the square root is steep: δ = ε²</p> : null}
        {id === 'C' ? <p>f(1) undefined; limit ignores it</p> : null}
        {id === 'D' ? <p>graph sampled; oscillates infinitely often. For ε &lt; 1 no δ works whatever L is.</p> : null}
        {id === 'E' ? <p>f(0) is not defined; |x sin(1/x)| ≤ |x|, so δ = ε works.</p> : null}
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f7-2 ───────────────────────── */

export function F72Fig() {
  const left = useMemo(() => [oscSide('sin', -1), oscSide('sin', 1)], [])
  const right = useMemo(() => [oscSide('xsin', -1), oscSide('xsin', 1)], [])
  const xTicks = [-0.6, -0.4, -0.2, 0, 0.2, 0.4, 0.6]
  const shade = (c: { sx: (v: number) => number; T: number; B: number }) => (
    <g>
      <rect x={c.sx(-0.01)} y={c.T} width={c.sx(0.01) - c.sx(-0.01)} height={c.B - c.T} style={{ fill: INK_MUTED }} fillOpacity={0.3} />
    </g>
  )
  return (
    <Fig
      id="f7-2"
      number="7.3"
      title="sin(1/x) oscillates between −1 and 1 with no limit at 0, while x sin(1/x) is squeezed between −|x| and |x| and tends to 0."
      note="Left: along three sequences tending to 0 the values of sin(1/x) behave differently (alternating, constantly 0, constantly 1), so no limit exists. Right: x sin(1/x) oscillates just as often, but is trapped between the dashed lines ±|x|, which close in on the origin; by the squeeze theorem the limit is 0."
    >
      <PanelGrid cols={2}>
        <Panel title="y = sin(1/x)">
          <XYPlot label="Graph of sine of one over x for x between −0.7 and 0.7, oscillating between −1 and 1 ever faster near 0. Dots mark x_n = 2/((2n−1)π) where the value alternates between 1 and −1, y_n = 1/(nπ) where it is 0, and z_n = 2/((4n−3)π) where it is 1." x={[-0.7, 0.7]} y={[-1.2, 1.2]} xTicks={xTicks} yTicks={[-1, -0.5, 0, 0.5, 1]} xLabel="x" height={(w) => Math.min(380, Math.max(260, w * 0.9))}>
            {(c) => (
              <g clipPath={c.clip}>
                {shade(c)}
                {left.map((pts, i) => (
                  <PolyLine key={i} pts={pts.map(([x, y]) => [c.sx(x), c.sy(y)])} c="lib-c1" width={1.4} />
                ))}
                <Dots pts={[1, 2, 3, 4].map((n) => [c.sx(zn72(n)), c.sy(1)])} c="lib-c4" r={6.5} />
                <Dots pts={[1, 2, 3, 4, 5, 6].map((n) => [c.sx(yn72(n)), c.sy(0)])} c="lib-c3" r={3.8} />
                <Dots pts={[1, 2, 3, 4, 5, 6].map((n) => [c.sx(xn72(n)), c.sy(n % 2 === 1 ? 1 : -1)])} c="lib-c2" r={3.6} />
                <HaloText x={c.sx(0) + 8} y={c.T + 14} size={11}>oscillates infinitely often</HaloText>
              </g>
            )}
          </XYPlot>
          <LegendList>
            <Key c="lib-c2">x_n: values ±1 alternate</Key>
            <Key c="lib-c3">y_n: values 0</Key>
            <Key c="lib-c4">z_n: values 1</Key>
          </LegendList>
        </Panel>
        <Panel title="y = x sin(1/x)">
          <XYPlot label="Graph of x times sine of one over x for x between −0.7 and 0.7. The curve oscillates between the dashed lines y = |x| and y = −|x|, which both meet at the origin. The origin is an open circle: the function is not defined at 0, but the limit is 0." x={[-0.7, 0.7]} y={[-0.75, 0.75]} xTicks={xTicks} yTicks={[-0.5, 0, 0.5]} xLabel="x" height={(w) => Math.min(380, Math.max(260, w * 0.9))}>
            {(c) => (
              <g clipPath={c.clip}>
                {shade(c)}
                <PolyLine pts={[[c.sx(-0.7), c.sy(0.7)], [c.sx(0), c.sy(0)], [c.sx(0.7), c.sy(0.7)]]} c="lib-c2" dashed width={1.8} />
                <PolyLine pts={[[c.sx(-0.7), c.sy(-0.7)], [c.sx(0), c.sy(0)], [c.sx(0.7), c.sy(-0.7)]]} c="lib-c2" dashed width={1.8} />
                {right.map((pts, i) => (
                  <PolyLine key={i} pts={pts.map(([x, y]) => [c.sx(x), c.sy(y)])} c="lib-c1" width={1.4} />
                ))}
                <Dots pts={[[c.sx(0), c.sy(0)]]} c="lib-c1" open r={4.5} />
              </g>
            )}
          </XYPlot>
          <LegendList>
            <Key c="lib-c2" dashed>y = |x| and y = −|x|</Key>
            <Key c="lib-c1">open circle at the origin: limit 0 (function not defined at 0)</Key>
          </LegendList>
        </Panel>
      </PanelGrid>
    </Fig>
  )
}

/* ───────────────────────── f7-3 ───────────────────────── */

export function F73Fig() {
  return (
    <Fig
      id="f7-3"
      number="7.4"
      title="Three behaviours at a point: a limit that differs from the value, a jump between unequal one-sided limits, and a jump of the floor function."
      note="In the first panel the limit at 0 exists but differs from the value, so redefining one value would make the function continuous. In the second and third the one-sided limits differ, so the two-sided limit does not exist and no choice of value can repair the discontinuity."
    >
      <PanelGrid cols={3}>
        <Panel title="Removable" footer={<span>lim<sub>x→0</sub> f = 1 ≠ f(0) = 2</span>}>
          <Plane x={[-2, 2]} y={[-0.5, 2.5]} equal={false} aspect={0.8} tickStep={[1, 1]} label="Graph of the function equal to 1 for x not 0 and equal to 2 at x = 0. Open circle at (0, 1), filled dot at (0, 2). The limit at 0 is 1, which differs from f(0) = 2.">
            <Seg a={[0, -0.5]} b={[0, 2.5]} series="lib-c3" dotted width={1.4} />
            <Seg a={[-2, 1]} b={[2, 1]} series="lib-c1" width={2.5} />
            <Mk at={[0, 1]} kind="open" series="lib-c1" />
            <Mk at={[0, 2]} kind="dot" series="lib-c1" />
            <Lbl at={[0, 2]} series="lib-c3" dx={8} dy={4}>f(0) = 2</Lbl>
            <Lbl at={[0, 1]} series="lib-c3" dx={8} dy={18}>limit 1</Lbl>
          </Plane>
        </Panel>
        <Panel title="Jump (f(0) not defined)" footer={<span>lim<sub>x→0−</sub> = 0, lim<sub>x→0+</sub> = 1</span>}>
          <Plane x={[-2, 2]} y={[-0.5, 1.5]} equal={false} aspect={0.8} tickStep={[1, 0.5]} label="Graph of the step function equal to 0 for x below 0 and 1 for x above 0, not defined at 0. Open circles at (0, 0) and (0, 1). The left limit at 0 is 0 and the right limit is 1.">
            <Seg a={[0, -0.5]} b={[0, 1.5]} series="lib-c3" dotted width={1.4} />
            <Seg a={[-2, 0]} b={[0, 0]} series="lib-c1" width={2.5} />
            <Seg a={[0, 1]} b={[2, 1]} series="lib-c1" width={2.5} />
            <Mk at={[0, 0]} kind="open" series="lib-c1" />
            <Mk at={[0, 1]} kind="open" series="lib-c1" />
            <Lbl at={[0, 0]} series="lib-c3" dx={-8} dy={-8} anchor="end">left limit 0</Lbl>
            <Lbl at={[0, 1]} series="lib-c3" dx={8} dy={-8}>right limit 1</Lbl>
          </Plane>
        </Panel>
        <Panel title="Floor at an integer" footer={<span>at x = 2: left limit 1, right limit 2 = f(2); at x = 2.5: limit 2 = f(2.5)</span>}>
          <Plane x={[-0.2, 4.2]} y={[-0.5, 3.5]} equal={false} aspect={0.8} tickStep={[1, 1]} label="Graph of the floor function on 0 to 4: horizontal pieces at heights 0, 1, 2, 3 over [k, k+1), each with a filled dot on the left end and an open circle on the right end. At x = 2 the left limit is 1 and the right limit 2 equals f(2); at x = 2.5 the limit 2 equals f(2.5).">
            {[0, 1, 2, 3].map((k) => (
              <g key={k}>
                <Seg a={[k, k]} b={[k + 1, k]} series="lib-c1" width={2.5} />
                <Mk at={[k, k]} kind="dot" series="lib-c1" r={4} />
                <Mk at={[k + 1, k]} kind="open" series="lib-c1" r={4} />
              </g>
            ))}
            <Seg a={[2, -0.5]} b={[2, 3.5]} series="lib-c3" dotted width={1.4} />
            <Seg a={[2.5, -0.5]} b={[2.5, 3.5]} series="lib-c3" dotted width={1.4} />
            <Mk at={[2.5, 2]} kind="dot" series="lib-c3" r={3.6} />
            <Lbl at={[2, 1]} series="lib-c3" dx={-6} dy={-8} anchor="end">left 1</Lbl>
            <Lbl at={[2, 2]} series="lib-c3" dx={-6} dy={-8} anchor="end">right 2</Lbl>
          </Plane>
        </Panel>
      </PanelGrid>
    </Fig>
  )
}

/* ───────────────────────── f7-4 ───────────────────────── */

export function F74Fig() {
  const { c, eps, sinC } = F74
  return (
    <Fig
      id="f7-4"
      number="7.5"
      title="The graph of sine lies inside the double cone of slopes ±1 at every one of its points, so δ = ε works for continuity."
      note="The dashed lines through (1, sin 1) have slopes +1 and −1; the whole sine curve stays between them, which is the inequality |sin x − sin c| ≤ |x − c|. Hence the curve above the grey strip of half-width ε = 0.5 stays in the band of half-width 0.5 around sin 1, and the same holds at every apex c."
    >
      <Plane x={[-1.5, 3.5]} y={[-1.6, 2.4]} equal={false} aspect={0.8} tickStep={[0.5, 0.5]} label="Graph of sine from x = −1.5 to 3.5 with the double cone of slopes +1 and −1 through the apex (1, sin 1) shaded; the whole curve lies inside the cone. A band of half-width 0.5 around sin 1 and a strip of half-width 0.5 around x = 1 are shaded; the curve above the strip stays inside the band. Marked points: (0.5, 0.4794), (1.5, 0.9975) and (0.9, 0.7833).">
        <Shade pts={[[c, sinC], [3.5, sinC + 2.5], [3.5, sinC - 2.5]]} series="lib-c2" opacity={0.1} />
        <Shade pts={[[c, sinC], [-1.5, sinC + 2.5], [-1.5, sinC - 2.5]]} series="lib-c2" opacity={0.1} />
        <Band y={[sinC - eps, sinC + eps]} series="lib-c3" opacity={0.18} />
        <Band x={[c - eps, c + eps]} series="muted" opacity={0.2} />
        <Seg a={[-1.5, sinC - 2.5]} b={[3.5, sinC + 2.5]} series="lib-c2" dashed width={1.6} />
        <Seg a={[-1.5, sinC + 2.5]} b={[3.5, sinC - 2.5]} series="lib-c2" dashed width={1.6} />
        <Fx f={Math.sin} from={-1.5} to={3.5} series="lib-c1" width={2.6} />
        <Mk at={[c, sinC]} kind="dot" series="lib-c2" r={5} />
        <Mk at={[c - eps, Math.sin(c - eps)]} kind="dot" series="lib-c3" r={4} />
        <Mk at={[c + eps, Math.sin(c + eps)]} kind="dot" series="lib-c3" r={4} />
        <Mk at={[0.9, F74.sinMid]} kind="open" series="lib-c3" r={4} />
        <Lbl at={[c, sinC]} dx={8} dy={-10} series="lib-c2">(c, sin c)</Lbl>
        <Lbl at={[3.4, sinC + 2.0]} anchor="end" dx={0} dy={0} series="lib-c2">slope +1</Lbl>
        <Lbl at={[3.4, sinC - 2.0]} anchor="end" dx={0} dy={14} series="lib-c2">slope −1</Lbl>
      </Plane>
      <LegendList>
        <Key c="lib-c3" box>band sin 1 ± 0.5 (0.3415 &lt; y &lt; 1.3415); strip 0.5 &lt; x &lt; 1.5 in grey</Key>
        <Key c="lib-c3">endpoints (0.5, 0.4794) and (1.5, 0.9975), differences 0.3620 and 0.1560 from sin 1; also x = 0.9: |sin 1 − sin 0.9| ≈ 0.0581 ≤ 0.1</Key>
      </LegendList>
      <p className="mt-3 rounded-sm border border-line-strong px-3 py-2 text-sm text-ink">|sin x − sin c| ≤ |x − c|, so δ = ε</p>
    </Fig>
  )
}

/* ───────────────────────── f7-5 ───────────────────────── */

export function F75Fig() {
  const r2 = Math.SQRT2 / 2
  return (
    <Fig
      id="f7-5"
      number="7.6"
      title="Schematic graphs of the Dirichlet function and of the function equal to 0 on the rationals and 2x on the irrationals, with the sequences that expose their discontinuities."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note="Each panel is schematic: the rationals and the irrationals are both dense, so each “line” is really a dust of points with gaps everywhere. In the left panel every point has nearby points of the other kind, where D differs by 1; in the right panel the two dusts meet only at the origin, which is the one point of continuity."
    >
      <PanelGrid cols={2}>
        <Panel title="Dirichlet function D(x)">
          <Plane x={[0, 1]} y={[-0.25, 1.25]} equal={false} aspect={0.9} tickStep={[0.25, 0.5]} label="Schematic graph of the Dirichlet function on [0, 1]: a dotted line at height 1 for the rationals and a dotted line at height 0 for the irrationals. At the rational point c = 1/2, where D = 1, irrational points x_n = 1/2 + √2/(10n) from 0.6414 down to 0.5283 have value 0, approaching (1/2, 0). At the irrational point √2/2 ≈ 0.7071, where D = 0, rational points 0.8, 0.71, 0.708, 0.7072 have value 1, approaching (√2/2, 1).">
            <Seg a={[0, 1]} b={[1, 1]} series="lib-c1" dust />
            <Seg a={[0, 0]} b={[1, 0]} series="lib-c2" dust />
            {[1, 2, 3, 4, 5].map((n) => (
              <g key={n}>
                <Mk at={[irr75(n), 0]} kind="dot" series="lib-c3" r={3.6} />
                {n < 5 ? <Arr from={[irr75(n) - 0.006, 0.08]} to={[irr75(n + 1) + 0.006, 0.08]} series="lib-c3" width={1.1} head={5} /> : null}
              </g>
            ))}
            {[1, 2, 3, 4].map((n) => (
              <g key={n}>
                <Mk at={[rat75(n), 1]} kind="dot" series="lib-c3" r={3.6} />
                {n < 4 ? <Arr from={[rat75(n) - 0.004, 0.92]} to={[rat75(n + 1) + 0.004, 0.92]} series="lib-c3" width={1.1} head={5} /> : null}
              </g>
            ))}
            <Mk at={[0.5, 0]} kind="open" series="lib-c4" r={5} />
            <Mk at={[r2, 1]} kind="open" series="lib-c4" r={5} />
            <Mk at={[0.5, 1]} kind="dot" series="lib-c1" r={4.5} />
            <Mk at={[r2, 0]} kind="dot" series="lib-c2" r={4.5} />
            <Lbl at={[0.02, 1]} dy={-8}>rationals</Lbl>
            <Lbl at={[0.02, 0]} dy={-8}>irrationals</Lbl>
            <Lbl at={[0.5, 1]} dx={-4} dy={-8} anchor="end" size={11}>c = 1/2</Lbl>
            <Lbl at={[r2, 0]} dx={4} dy={18} size={11}>√2/2</Lbl>
          </Plane>
          <LegendList>
            <Key c="lib-c3">sequence points: x_n = 1/2 + √2/(10n) (irrational, value 0); q_n = ⌈10ⁿ·√2/2⌉/10ⁿ (rational, value 1)</Key>
            <Key c="lib-c4">open circles: the values the sequences approach, (1/2, 0) and (√2/2, 1); filled dots: D at c and at √2/2</Key>
          </LegendList>
        </Panel>
        <Panel title="f(x) = 0 on Q, 2x off Q">
          <Plane x={[-1.25, 1.25]} y={[-2.6, 2.6]} equal={false} aspect={0.9} tickStep={[0.5, 1]} label="Schematic graph of the function equal to 0 on the rationals and 2x on the irrationals: a dotted horizontal line y = 0 and a dotted line y = 2x, meeting only at the origin. Near the origin the band |y| < 0.5 and the strip |x| < 0.25 are shaded. At the rational point 1, f(1) = 0, but the irrational points 1 + √2/n for n = 5 to 9 have values 2.566 down to 2.314, approaching (1, 2).">
            <Band y={[-0.5, 0.5]} series="lib-c2" opacity={0.15} />
            <Band x={[-0.25, 0.25]} series="muted" opacity={0.15} />
            <Seg a={[-1.25, 0]} b={[1.25, 0]} series="lib-c1" dust />
            <Seg a={[-1.25, -2.5]} b={[1.25, 2.5]} series="lib-c2" dust />
            {[5, 6, 7, 8, 9].map((n) => (
              <g key={n}>
                <Mk at={[wn75(n), 2 * wn75(n)]} kind="dot" series="lib-c3" r={3.6} />
                {n < 9 ? <Arr from={[wn75(n) - 0.012, 2 * wn75(n) - 0.18]} to={[wn75(n + 1) + 0.012, 2 * wn75(n + 1) - 0.18]} series="lib-c3" width={1.1} head={5} /> : null}
              </g>
            ))}
            <Mk at={[1, 2]} kind="open" series="lib-c4" r={5} />
            <Mk at={[1, 0]} kind="dot" series="lib-c1" r={4.5} />
            <Mk at={[0, 0]} kind="dot" series="lib-c1" r={4} />
            <Lbl at={[-1.2, 0]} dy={-8}>rationals</Lbl>
            <Lbl at={[-1.2, -2.5]} dx={0} dy={14}>irrationals y = 2x</Lbl>
            <Lbl at={[1, 0]} dx={-6} dy={-8} anchor="end" size={11}>f(1) = 0</Lbl>
            <Lbl at={[1, 2]} dx={-8} dy={-8} anchor="end" size={11}>limit 2</Lbl>
          </Plane>
          <LegendList>
            <Key c="lib-c3">x_n = 1 + √2/n, n = 5…9: values 2x_n = 2.566, 2.471, 2.404, 2.354, 2.314 → 2, far from f(1) = 0</Key>
            <Key c="muted" box>|f(x)| ≤ 2|x| &lt; ε when |x| &lt; ε/2 (here ε = 0.5, δ = 0.25)</Key>
          </LegendList>
        </Panel>
      </PanelGrid>
      <p className="mt-3 text-sm leading-snug text-ink-muted">schematic: both sets are dense and contain no interval</p>
    </Fig>
  )
}

/* ───────────────────────── i7-2 ───────────────────────── */

export function I72Fig() {
  const [fn, setFn] = useState<FnId72>(DEFAULT72.fn)
  const [pid, setPid] = useState(DEFAULT72.point)
  const [seq, setSeq] = useState<Seq72>(DEFAULT72.seq)
  const [N, setN] = useState(DEFAULT72.N)
  const reset = () => {
    setFn(DEFAULT72.fn)
    setPid(DEFAULT72.point)
    setSeq(DEFAULT72.seq)
    setN(DEFAULT72.N)
  }
  const p = POINTS72.find((q) => q.id === pid)!
  const kind = effSeq72(fn, seq)
  const terms = useMemo(() => terms72(fn, p, kind, N), [fn, p, kind, N])
  const fc = fAtC72(fn, p)
  const lim = limit72(fn, p, kind)
  const v = verdict72(fn, p, kind)
  const xsAll = terms.map((t) => t.x).concat(p.value)
  const lo = Math.min(...xsAll)
  const hi = Math.max(...xsAll)
  const pad = (hi - lo || 1) * 0.08
  const fvals = terms.map((t) => t.fx).concat(fc.value, lim.value ?? fc.value)
  const flo = Math.min(...fvals)
  const fhi = Math.max(...fvals)
  const fpad = Math.max(0.25, (fhi - flo) * 0.15)
  const seqOptions: { value: Seq72; label: string }[] = [
    { value: 'rational', label: 'rational' },
    { value: 'irrational', label: 'irrational' },
    { value: 'alternating', label: 'alternating (odd n rational, even n irrational)' },
    ...(fn === 'D' ? [{ value: 'left' as Seq72, label: 'from the left: x_n = −1/n' }] : []),
  ]
  return (
    <Fig
      id="i7-2"
      number="7.7"
      kind="Interactive"
      title="Probe a function with a sequence approaching c through rationals or through irrationals and compare f(x_n) with f(c)."
      note="Top: the terms x_n approaching c, coloured by whether they are rational or irrational. Bottom: the values f(x_n) against n, with f(c) dashed. If the values settle somewhere other than the dashed line, f is discontinuous at c; if they settle on it, this one sequence agrees with continuity, but only all sequences together can prove it."
    >
      <ControlGrid max={2}>
        <SelectField label="Function" value={fn} onChange={(x) => setFn(x as FnId72)} options={FN72.map((d) => ({ value: d.id, label: `(${d.id}) ${d.label}` }))} />
        <SelectField label="Point c" value={pid} onChange={setPid} options={POINTS72.map((q) => ({ value: q.id, label: `${q.label} (${q.rational ? 'rational' : 'irrational'})` }))} />
        <SelectField label="Sequence type" value={kind} onChange={(x) => setSeq(x as Seq72)} options={seqOptions} />
        <SliderField label="Number of terms N" value={N} min={5} max={50} step={1} onChange={setN} format={(x) => String(x)} />
      </ControlGrid>
      <div className="mt-4">
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-5 grid gap-5">
        <XYPlot
          label={`Number line with the terms x_1 to x_${N} of the ${kind} sequence approaching c = ${p.label} (vertical line); circles are rational terms and squares irrational terms.`}
          x={[lo - pad, hi + pad]}
          y={[0, 1]}
          xTicks={niceTicks(lo - pad, hi + pad, 5)}
          yTicks={[]}
          xLabel="x"
          height={() => 120}
        >
          {(c) => (
            <g clipPath={c.clip}>
              <XVLine c={c} px={c.sx(p.value)} col="lib-c4" width={2} />
              {terms.map((t) =>
                t.rational ? (
                  <circle key={t.n} cx={c.sx(t.x)} cy={c.sy(0.5)} r={4.5} style={{ fill: colour('lib-c3') }} />
                ) : (
                  <rect key={t.n} x={c.sx(t.x) - 4} y={c.sy(0.5) - 4} width={8} height={8} style={{ fill: colour('lib-c2') }} />
                ),
              )}
              <HaloText x={c.sx(p.value) + 5} y={c.T + 14} series="lib-c4" size={12}>c = {p.label}</HaloText>
            </g>
          )}
        </XYPlot>
        <XYPlot
          label={`Values f(x_n) against n for n = 1 to ${N}, with the dashed line at f(c) = ${fc.text}${lim.text !== null ? ` and the dotted line at the limit ${lim.text}` : '; f(x_n) has no limit'}.`}
          x={[0.5, N + 0.5]}
          y={[flo - fpad, fhi + fpad]}
          xTicks={niceTicks(1, N, 6).filter((t) => Number.isInteger(t) && t >= 1)}
          yTicks={niceTicks(flo - fpad, fhi + fpad, 4)}
          xLabel="n"
          height={(w) => Math.min(280, Math.max(200, w * 0.5))}
        >
          {(c) => (
            <g clipPath={c.clip}>
              <XHLine c={c} py={c.sy(fc.value)} col="lib-c2" dashed width={2} />
              {lim.value !== null ? <line x1={c.L} x2={c.R} y1={c.sy(lim.value)} y2={c.sy(lim.value)} style={{ stroke: colour('lib-c3') }} strokeWidth={2} strokeDasharray="2 4" strokeLinecap="round" /> : null}
              <Dots pts={terms.map((t) => [c.sx(t.n), c.sy(t.fx)])} c="lib-c1" r={3.8} />
            </g>
          )}
        </XYPlot>
      </div>
      <LegendList>
        <Key c="lib-c3">filled circle: rational term · square: irrational term · vertical line: c</Key>
        <Key c="lib-c2" dashed>f(c)</Key>
        <Key c="lib-c3">dotted line: lim f(x_n), when it exists</Key>
      </LegendList>
      <Lines>
        <p>
          f({p.label}) = {fc.text}
        </p>
        <p>lim f(x_n): {lim.text ?? 'does not exist'}</p>
        <p>{v.text}</p>
        {v.note ? <p>{v.note}</p> : null}
      </Lines>
      <p className="mt-2 text-xs leading-snug text-ink-faint">computers cannot represent irrationals; types are tracked symbolically (Lecture 15 warning)</p>
      <div className="mt-3 max-h-64 overflow-y-auto">
        <MiniTable
          caption={`First ${N} terms`}
          head={['n', 'x_n', 'type', 'f(x_n)']}
          rows={terms.map((t) => [t.n, M(t.x.toFixed(8)), t.rational ? 'rational' : 'irrational', M(t.fx.toFixed(8))])}
        />
      </div>
    </Fig>
  )
}

/** Dispatcher for chapter 7. */
export function Ch07Visual({ id }: { id: string }) {
  switch (id) {
    case 'f7-1':
      return <F71Fig />
    case 'i7-1':
      return <I71Fig />
    case 'f7-2':
      return <F72Fig />
    case 'f7-3':
      return <F73Fig />
    case 'f7-4':
      return <F74Fig />
    case 'f7-5':
      return <F75Fig />
    case 'i7-2':
      return <I72Fig />
    default:
      return null
  }
}
