import { useMemo, useRef, useState } from 'react'
import { ControlGrid, ResetButton, niceTicks } from '@/components/long-form/chart-kit'
import { ActionButton, ButtonRow, DragPoint, LegendItem, Plane, PlaneText, Poly, Ring, fmt } from '@/components/library/viz-kit'
import { Curve, HLine, TickGrid, VLine, sampleFn } from '@/components/library/plot-kit'
import { ClampField, Fig, LegendList, Lines, MutedItem, OnOff, Panel, PanelGrid, PlayButton, SeriesDot, ToolRow, WideOnly, ticks, usePlayer } from './shared'
import { ArrowPath, ClippedArrow, ClippedTrace, DashCurve } from './phase'
import { fmtAny, sampleParam, type Pt } from './lin2'
import {
  F183_TIMES,
  I181_DEFAULT,
  I181_PRESETS,
  I181_T_MAX,
  I182_DEFAULT,
  TANK_T_END,
  S2,
  S4,
  S8,
  col1,
  col2,
  colSum,
  f184Res,
  f184X,
  f184Y,
  fmtW,
  gridMax,
  i181Frame,
  i181Trail,
  i182Info,
  tanks,
  wronskianA,
  wronskianB,
  type I181Frame,
  type I181State,
  type I182State,
} from './math-ch18'

const alert = (text: string) => (
  <p role="status" className="mt-4 rounded-sm border border-accent/60 bg-accent-soft px-4 py-3 text-sm text-ink">
    {text}
  </p>
)

/* ───────────────────────── f18-1 ───────────────────────── */

function F181Fig() {
  const wa = useMemo(() => sampleFn(wronskianA, 0.06, 2, 200), [])
  const wb = useMemo(() => sampleFn(wronskianB, -2, 2, 40), [])
  const xt = ticks(-2, 2, 0.5, 1)
  return (
    <Fig
      id="f18-1"
      number="18.1"
      title="The Wronskian of two solutions is never zero or always zero; arbitrary vector functions obey no such rule."
      note="Each panel plots the Wronskian W(t), the determinant with the two vector functions as columns. Only panel A shows solutions of a system whose coefficients are continuous on the plotted interval t > 0, and there W is never zero. The other two pairs show why the theorem needs both hypotheses: being solutions, and continuity of the coefficients."
    >
      <PanelGrid cols={3}>
        <Panel title="A: solutions, continuous A(t) on t > 0" footer="W(t) = −2t² for t³(1, 1) and t⁻¹(1, −1), solutions of x′ = (1/t)[[1, 2], [2, 1]] x; never zero for t > 0. W(1) = −2.">
          <Plane x={[-2, 2]} y={[-8.5, 0.5]} equal={false} bare aspect={0.95} maxHeight={320} label="Panel A: W(t) = −2t² for 0 < t ≤ 2, horizontal axis −2 to 2, vertical axis −8.5 to 0.5. The region t ≤ 0 is shaded: A(t) is not defined there. An open circle at the origin end and a dot at W(1) = −2. W is never zero for t > 0.">
            <TickGrid xTicks={xt} yTicks={ticks(-8, 0, 2)} xLabel="t" yLabel="W" />
            <Poly pts={[[-2, -8.5], [0, -8.5], [0, 0.5], [-2, 0.5]]} series="lib-ink" opacity={0.08} width={0} />
            <HLine y={0} dashed={false} width={1} />
            <VLine x={0} dashed={false} width={1} />
            <Curve pts={wa} series="lib-c1" width={3} />
            <Ring at={[0, 0]} series="lib-c1" r={4.5} width={2} />
            <SeriesDot at={[1, -2]} series="lib-c1" r={5} />
            <WideOnly min={230}>
              <PlaneText at={[-1, -4]} anchor="middle" className="fill-ink-muted text-[12px]">A(t) not defined</PlaneText>
              <PlaneText at={[1, -2]} anchor="start" offset={[8, 16]} className="fill-ink text-[12px]">W(1) = −2</PlaneText>
            </WideOnly>
          </Plane>
        </Panel>
        <Panel title="B: (1, 0) and (0, t)" footer="W(t) = t. They solve x′ = [[0, 0], [0, 1/t]] x; 1/t is discontinuous at 0, and W = 0 only at t = 0.">
          <Plane x={[-2, 2]} y={[-2.2, 2.2]} equal={false} bare aspect={0.95} maxHeight={320} label="Panel B: W(t) = t on −2 to 2, vertical axis −2.2 to 2.2, crossing zero at t = 0 where a dot is marked: W = 0 only at t = 0. The pair solves x' = [[0, 0], [0, 1/t]] x, whose coefficient 1/t is discontinuous at 0.">
            <TickGrid xTicks={xt} yTicks={ticks(-2, 2, 1)} xLabel="t" yLabel="W" />
            <HLine y={0} dashed={false} width={1} />
            <Curve pts={wb} series="lib-c2" width={3} />
            <SeriesDot at={[0, 0]} series="lib-c4" r={5} />
            <WideOnly min={230}>
              <PlaneText at={[0, 0]} anchor="start" offset={[10, -14]} className="fill-ink text-[12px]">W = 0 only at t = 0</PlaneText>
            </WideOnly>
          </Plane>
        </Panel>
        <Panel title="C: (1, t) and (t, t²)" footer="W(t) = 0 for all t, yet independent (x₂ = t x₁, t not constant): not solutions of any system with continuous coefficients.">
          <Plane x={[-2, 2]} y={[-1, 1]} equal={false} bare aspect={0.95} maxHeight={320} label="Panel C: W(t) = 0 for all t on −2 to 2, a thick horizontal line on the zero line, vertical axis −1 to 1. The two functions are independent although W is identically zero.">
            <TickGrid xTicks={xt} yTicks={ticks(-1, 1, 0.5, 1)} xLabel="t" yLabel="W" />
            <HLine y={0} dashed={false} width={1} />
            <Curve pts={[[-2, 0], [2, 0]]} series="lib-c3" width={5} />
            <WideOnly min={230}>
              <PlaneText at={[0, 0.45]} anchor="middle" className="fill-ink text-[12px]">W identically 0, yet independent</PlaneText>
            </WideOnly>
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">A: W(t) = −2t², solutions of a system with continuous A(t) on t &gt; 0; the curve is not drawn for t ≤ 0 and is not joined to the open circle</LegendItem>
        <LegendItem series="lib-c2">B: W(t) = t, vanishes at the single point t = 0</LegendItem>
        <LegendItem series="lib-c3">C: W(t) = 0 identically (thick line), although the functions are independent</LegendItem>
        <MutedItem>thin grey line: W = 0; grey shading: where A(t) is not defined</MutedItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i18-1 ───────────────────────── */

const clampBox = (v: number) => Math.max(-3, Math.min(3, Number(v.toFixed(1))))

function I181Fig() {
  const [s, setS] = useState<I181State>(I181_DEFAULT)
  const set = (k: 'a' | 'b' | 'c' | 'd' | 't') => (v: number) => setS((o) => ({ ...o, [k]: v }))
  const frame = i181Frame(s)
  const good = useRef<{ frame: I181Frame; s: I181State } | null>(null)
  if (!frame.tooBig) good.current = { frame, s }
  const shown = frame.tooBig && good.current ? good.current : { frame, s }
  const { frame: F, s: S } = shown
  const player = usePlayer(s.t, I181_T_MAX, I181_T_MAX / 6, (v) => setS((o) => ({ ...o, t: v })))
  const trail1 = useMemo(() => i181Trail(S, S.x1, S.t), [S])
  const trail2 = useMemo(() => i181Trail(S, S.x2, S.t), [S])
  const sum: Pt = [F.X1[0] + F.X2[0], F.X1[1] + F.X2[1]]
  const poly: Pt[] = [[0, 0], F.X1, sum, F.X2]
  const negative = F.W < 0
  const preset = (A: [[number, number], [number, number]]) => setS((o) => ({ ...o, a: A[0][0], b: A[0][1], c: A[1][0], d: A[1][1] }))
  const parallel = () =>
    setS((o) => {
      const m = Math.max(Math.abs(o.x1[0]), Math.abs(o.x1[1]), 1e-9)
      const k = Math.min(1, 1.5 / m)
      const x1: Pt = [Number((o.x1[0] * k).toFixed(1)), Number((o.x1[1] * k).toFixed(1))]
      return { ...o, x1, x2: [2 * x1[0], 2 * x1[1]] }
    })
  const [p0, p1] = [F.X1, F.X2]
  const num = (v: number) => fmtAny(v, 4)
  return (
    <Fig
      id="i18-1"
      number="18.2"
      kind="Interactive"
      title="The Wronskian as the area of a parallelogram carried along by the flow."
      note="Each arrow is one solution of x′ = Ax at the time t shown; the shaded parallelogram's signed area is their Wronskian. The matrix and the starting vectors are yours to choose; time moves both arrows by the same matrix e^(At). The area changes by the factor e^(t tr A) and is never zero unless it started at zero."
    >
      <ControlGrid>
        <ClampField label="Entry a" value={s.a} min={-3} max={3} step={0.5} onChange={set('a')} format={(v) => fmt(v, 1)} />
        <ClampField label="Entry b" value={s.b} min={-3} max={3} step={0.5} onChange={set('b')} format={(v) => fmt(v, 1)} />
        <ClampField label="Entry c" value={s.c} min={-3} max={3} step={0.5} onChange={set('c')} format={(v) => fmt(v, 1)} />
        <ClampField label="Entry d" value={s.d} min={-3} max={3} step={0.5} onChange={set('d')} format={(v) => fmt(v, 1)} />
        <ClampField label="Time t" unit="time units" value={s.t} min={-1} max={I181_T_MAX} step={0.01} onChange={(v) => { player.stop(); set('t')(v) }} format={(v) => fmt(v, 2)} />
      </ControlGrid>
      <ToolRow>
        <PlayButton playing={player.playing} onClick={() => { if (!player.playing && s.t < 0) set('t')(0); player.toggle() }} />
        <ButtonRow label="Presets">
          <ActionButton onClick={() => preset(I181_PRESETS[0].A as [[number, number], [number, number]])}>trace 0</ActionButton>
          <ActionButton onClick={() => preset(I181_PRESETS[1].A as [[number, number], [number, number]])}>trace negative</ActionButton>
          <ActionButton onClick={parallel}>parallel start</ActionButton>
        </ButtonRow>
        <ResetButton onClick={() => { player.stop(); setS(I181_DEFAULT) }} />
      </ToolRow>
      <div className="mt-5">
        <Plane x={[-6, 6]} y={[-6, 6]} tickStep={1} axisLabels={['x', 'y']} maxHeight={520} label={`Plane, both axes from −6 to 6. Solutions of x' = A x with A = [[${fmt(S.a, 1)}, ${fmt(S.b, 1)}], [${fmt(S.c, 1)}, ${fmt(S.d, 1)}]] at t = ${fmt(S.t, 2)}: x1 = (${num(p0[0])}, ${num(p0[1])}), x2 = (${num(p1[0])}, ${num(p1[1])}); the parallelogram they span has signed area W = ${fmtW(F.W)}.`}>
          {F.flat ? null : <Poly pts={poly} series={negative ? 'lib-c4' : 'lib-c3'} opacity={0.25} width={1.5} />}
          {F.flat ? <Curve pts={[[0, 0], sum]} series="lib-c3" width={3} /> : null}
          <ClippedTrace pts={trail1} series="lib-c1" opacity={0.4} width={2} />
          <ClippedTrace pts={trail2} series="lib-c2" opacity={0.4} width={2} />
          <ClippedArrow to={S.x1} series="lib-c1" width={1.75} dashed muted />
          <ClippedArrow to={S.x2} series="lib-c2" width={1.75} dashed muted />
          <ClippedArrow to={p0} series="lib-c1" width={3} />
          <ClippedArrow to={p1} series="lib-c2" width={3} />
          <SeriesDot at={[0, 0]} series="lib-ink" r={4} />
          <DragPoint at={S.x1} onChange={(q) => setS((o) => ({ ...o, x1: [clampBox(q[0]), clampBox(q[1])] }))} label="Initial vector x1(0)" series="lib-c1" />
          <DragPoint at={S.x2} onChange={(q) => setS((o) => ({ ...o, x2: [clampBox(q[0]), clampBox(q[1])] }))} label="Initial vector x2(0)" series="lib-c2" />
        </Plane>
      </div>
      <LegendList>
        <LegendItem series="lib-c1">x1(t) = e^(At) x1(0), arrow from the origin; faint curve: its path for s between 0 and t; the draggable dot is x1(0)</LegendItem>
        <LegendItem series="lib-c2">x2(t) = e^(At) x2(0), arrow from the origin; draggable dot x2(0)</LegendItem>
        <LegendItem series="lib-c3">shaded parallelogram 0, x1, x1 + x2, x2: area = |W(t)| (series 4 fill when W &lt; 0)</LegendItem>
        <MutedItem dashed>dashed hollow arrows: the initial vectors x1(0), x2(0)</MutedItem>
      </LegendList>
      {F.flat ? alert('W(0) = 0: the initial vectors are parallel, the solutions are dependent and W(t) = 0 for all t') : null}
      {frame.tooBig ? alert('values too large to draw; reduce t or the entries of A') : null}
      <Lines>
        <p>tr A = a + d = {fmt(frame.trace, 2)}</p>
        <p>x1({fmt(s.t, 2)}) = ({num(frame.X1[0])}, {num(frame.X1[1])})</p>
        <p>x2({fmt(s.t, 2)}) = ({num(frame.X2[0])}, {num(frame.X2[1])})</p>
        <p>W(0) = {fmtAny(frame.W0, 4)}</p>
        <p>W({fmt(s.t, 2)}) = {fmtW(frame.W)}</p>
        <p>predicted W(0) e^(t tr A) = {fmtW(frame.predicted)}</p>
        {frame.flat ? null : <p>ratio W(t)/W(0) = e^(t tr A) = {fmtW(frame.W / frame.W0)}</p>}
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f18-2 ───────────────────────── */

function F182Fig() {
  const ch = useMemo(() => sampleFn(Math.cosh, 0, 4, 300), [])
  const s2 = useMemo(() => sampleFn(S2, 0, 4, 200), [])
  const s4 = useMemo(() => sampleFn(S4, 0, 4, 200), [])
  const s8 = useMemo(() => sampleFn(S8, 0, 4, 200), [])
  return (
    <Fig
      id="f18-2"
      number="18.3"
      title="Partial sums of the series for e^(At) converge for every t, but more terms are needed the larger t is."
      note="The curves show the top-left entry of e^(At) for A = [[0, 1], [1, 0]] and of three partial sums of its defining series. Near t = 0 a few terms suffice; at t = 4 even the terms through t⁸ are about 1 percent short."
    >
      <Plane x={[0, 4]} y={[0, 30]} equal={false} bare aspect={0.7} maxHeight={480} label="Graphs for t from 0 to 4, vertical axis 0 to 30: the exact cosh t, and the partial sums through t², t⁴ and t⁸. At t = 1 the sum through t⁴ is 1.5417 against cosh 1 = 1.5431. At t = 4 the sums are 9, 19.667 and 26.981 against cosh 4 = 27.308.">
        <TickGrid xTicks={ticks(0, 4, 0.5, 1)} yTicks={ticks(0, 30, 5)} xLabel="t" yLabel="(1, 1) entry" />
        <VLine x={1} dotted series="lib-ink" />
        <VLine x={4} dotted series="lib-ink" />
        <Curve pts={s2} series="lib-c2" dashed width={2.5} />
        <Curve pts={s4} series="lib-c3" dashed width={2.5} />
        <Curve pts={s8} series="lib-c4" dashed width={2.5} />
        <Curve pts={ch} series="lib-c1" width={4} />
        <SeriesDot at={[1, S4(1)]} series="lib-c3" r={4.5} />
        <SeriesDot at={[1, Math.cosh(1)]} series="lib-c1" r={3.5} />
        <SeriesDot at={[4, S2(4)]} series="lib-c2" r={4.5} />
        <SeriesDot at={[4, S4(4)]} series="lib-c3" r={4.5} />
        <SeriesDot at={[4, S8(4)]} series="lib-c4" r={4.5} />
        <SeriesDot at={[4, Math.cosh(4)]} series="lib-c1" r={4.5} />
        <WideOnly min={400}>
          <PlaneText at={[1, S4(1)]} anchor="start" offset={[10, -14]} className="fill-ink text-[12px]">t = 1: S₄ = 1.5417, cosh = 1.5431</PlaneText>
          <PlaneText at={[4, S2(4)]} anchor="end" offset={[-10, 4]} className="fill-ink text-[12px]">S₂(4) = 9</PlaneText>
          <PlaneText at={[4, S4(4)]} anchor="end" offset={[-10, 4]} className="fill-ink text-[12px]">S₄(4) = 19.667</PlaneText>
          <PlaneText at={[4, S8(4)]} anchor="end" offset={[-10, 16]} className="fill-ink text-[12px]">S₈(4) = 26.981</PlaneText>
          <PlaneText at={[4, Math.cosh(4)]} anchor="end" offset={[-10, -8]} className="fill-ink text-[12px]">cosh 4 = 27.308</PlaneText>
        </WideOnly>
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">exact cosh t</LegendItem>
        <LegendItem series="lib-c2">terms through t²: S₂ = 1 + t²/2 (dashed)</LegendItem>
        <LegendItem series="lib-c3">terms through t⁴: S₄ = S₂ + t⁴/24 (dashed)</LegendItem>
        <LegendItem series="lib-c4">terms through t⁸: S₈ = S₄ + t⁶/720 + t⁸/40320 (dashed)</LegendItem>
        <MutedItem>dotted vertical guides at t = 1 and t = 4</MutedItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f18-3 ───────────────────────── */

function F183Fig() {
  const p1 = useMemo(() => sampleParam(col1, 0, 3, 400), [])
  const p2 = useMemo(() => sampleParam(col2, 0, 3, 400), [])
  const ps = useMemo(() => sampleParam(colSum, 0, 3, 400), [])
  const h = 0.5
  const para: Pt[] = [[0, 0], col1(h), colSum(h), col2(h), [0, 0]]
  return (
    <Fig
      id="f18-3"
      number="18.4"
      title="The columns of e^(At) are the solutions starting at (1, 0) and (0, 1), and every other solution is a combination of them."
      note="The axes are the components x and y. The first two curves are the columns of e^(At), the solutions that start at (1, 0) and (0, 1). The third is the solution from (1, 1); at every time it is the vector sum of the other two, as the dashed parallelogram at t = 0.5 shows."
    >
      <Plane x={[-1.2, 1.2]} y={[-1.2, 1.2]} bare maxHeight={520} label="Phase plane, both axes from −1.2 to 1.2, of x' = A x with A = [[−1, −2], [2, −1]]. Column 1 e^(−t)(cos 2t, sin 2t) from (1, 0), column 2 e^(−t)(−sin 2t, cos 2t) from (0, 1) and their sum from (1, 1), for t from 0 to 3, with markers at t = 0, 0.25, 0.5, 0.75 and 1, and a dashed parallelogram at t = 0.5 with vertices 0, column 1, the sum and column 2.">
        <TickGrid xTicks={ticks(-1.2, 1.2, 0.4, 1)} yTicks={ticks(-1.2, 1.2, 0.4, 1)} xLabel="x" yLabel="y" />
        <HLine y={0} dashed={false} width={1} />
        <VLine x={0} dashed={false} width={1} />
        <Curve pts={para} muted dashed width={1.75} />
        <ArrowPath pts={p1} series="lib-c1" width={2.75} headFrac={0.12} />
        <ArrowPath pts={p2} series="lib-c2" width={2.75} headFrac={0.12} />
        <ArrowPath pts={ps} series="lib-c3" width={3.5} headFrac={0.12} />
        {F183_TIMES.map((t) => (
          <g key={t}>
            <SeriesDot at={col1(t)} series="lib-c1" r={3.5} />
            <SeriesDot at={col2(t)} series="lib-c2" r={3.5} />
            <SeriesDot at={colSum(t)} series="lib-c3" r={4} />
          </g>
        ))}
        <SeriesDot at={[0, 0]} series="lib-ink" r={4} />
        <WideOnly min={380}>
          <PlaneText at={colSum(0)} anchor="start" offset={[8, -8]} className="fill-ink text-[12px]">t = 0: (1, 1)</PlaneText>
          <PlaneText at={colSum(0.25)} anchor="start" offset={[10, -6]} className="fill-ink text-[12px]">t = 0.25</PlaneText>
          <PlaneText at={colSum(0.5)} anchor="end" offset={[-10, -8]} className="fill-ink text-[12px]">t = 0.5</PlaneText>
        </WideOnly>
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">column 1: e^(−t)(cos 2t, sin 2t) from (1, 0); at t = 0.25: (0.6835, 0.3734); at t = 0.5: (0.3277, 0.5104)</LegendItem>
        <LegendItem series="lib-c2">column 2: e^(−t)(−sin 2t, cos 2t) from (0, 1); at t = 0.25: (−0.3734, 0.6835); at t = 0.5: (−0.5104, 0.3277)</LegendItem>
        <LegendItem series="lib-c3">their sum, the solution from (1, 1); at t = 0.25: (0.3101, 1.0568); at t = 0.5: (−0.1827, 0.8381)</LegendItem>
        <MutedItem dashed>dashed parallelogram at t = 0.5 (vertices 0, column 1, sum, column 2); markers at t = 0, 0.25, 0.5, 0.75, 1; arrowheads show increasing t</MutedItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f18-4 ───────────────────────── */

function F184Fig() {
  const xs = useMemo(() => sampleFn(f184X, 0, 8, 400), [])
  const ys = useMemo(() => sampleFn(f184Y, 0, 8, 400), [])
  const rs = useMemo(() => sampleFn(f184Res, 0, 8, 400), [])
  const mx = useMemo(() => gridMax(f184X, 0, 8), [])
  const my = useMemo(() => gridMax(f184Y, 0, 8), [])
  return (
    <Fig
      id="f18-4"
      number="18.5"
      title="Salt in the two tanks: the response to a decaying supply that resonates with the slow mode."
      note="Both tanks start with pure water; salt enters tank 1 from outside at concentration 5e^(−t). Tank 2 receives salt only through the connecting pipe, so its curve starts flat. After a few hours both amounts follow the resonant term 3t e^(−t)."
    >
      <Plane x={[0, 8]} y={[0, 1.4]} equal={false} bare aspect={0.6} maxHeight={460} label="Salt in grams against time from 0 to 8 hours, vertical axis 0 to 1.4. Tank 1 x(t) rises with slope 5 to a maximum of about 1.259 at t = 0.877; tank 2 y(t) starts flat and peaks at about 0.904 at t = 1.197; at t = 2, x = 0.8661 and y = 0.7308. The dashed curve is the resonant term 3t e^(−t).">
        <TickGrid xTicks={ticks(0, 8, 1)} yTicks={ticks(0, 1.4, 0.2, 1)} xLabel="t (hours)" yLabel="grams" />
        <Curve pts={rs} series="lib-c3" dashed width={2} />
        <Curve pts={xs} series="lib-c1" width={3.25} />
        <Curve pts={ys} series="lib-c2" width={3.25} />
        <SeriesDot at={[mx.t, mx.v]} series="lib-c4" r={5.5} />
        <SeriesDot at={[my.t, my.v]} series="lib-c4" r={5.5} />
        <SeriesDot at={[2, f184X(2)]} series="lib-c1" r={4} />
        <SeriesDot at={[2, f184Y(2)]} series="lib-c2" r={4} />
        <WideOnly min={420}>
          <PlaneText at={[mx.t, mx.v]} anchor="end" offset={[-10, -6]} className="fill-ink text-[12px]">max x = {fmt(mx.v, 3)} at t = {fmt(mx.t, 3)}</PlaneText>
          <PlaneText at={[my.t, my.v]} anchor="start" offset={[10, 18]} className="fill-ink text-[12px]">max y = {fmt(my.v, 3)} at t = {fmt(my.t, 3)}</PlaneText>
          <PlaneText at={[2, f184X(2)]} anchor="start" offset={[8, -8]} className="fill-ink text-[12px]">x(2) = 0.8661</PlaneText>
          <PlaneText at={[2, f184Y(2)]} anchor="start" offset={[8, 16]} className="fill-ink text-[12px]">y(2) = 0.7308</PlaneText>
          <PlaneText at={[0, 0]} anchor="start" offset={[8, -26]} className="fill-ink-muted text-[12px]">slope 5 (tank 1)</PlaneText>
          <PlaneText at={[0, 0]} anchor="start" offset={[8, -8]} className="fill-ink-muted text-[12px]">slope 0 (tank 2)</PlaneText>
          <PlaneText at={[4.5, f184Res(4.5)]} anchor="start" offset={[8, -14]} series="lib-c3">resonant term 3t e^(−t)</PlaneText>
        </WideOnly>
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">tank 1: x(t) = 3t e^(−t) + (2/5)(e^(−t) − e^(−6t)); maximum about 1.259 at t ≈ 0.877</LegendItem>
        <LegendItem series="lib-c2">tank 2: y(t) = 3t e^(−t) − (3/5)(e^(−t) − e^(−6t)); maximum about 0.904 at t ≈ 1.197</LegendItem>
        <LegendItem series="lib-c3">resonant term 3t e^(−t) (dashed)</LegendItem>
        <LegendItem series="lib-c4">peaks; values at t = 2: x = 0.8661, y = 0.7308; slopes at t = 0: x′ = 5, y′ = 0</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i18-2 ───────────────────────── */

function I182Fig() {
  const [s, setS] = useState<I182State>(I182_DEFAULT)
  const set = (k: 'c' | 'k' | 'x0' | 'y0' | 'T') => (v: number) => setS((o) => ({ ...o, [k]: v }))
  const info = useMemo(() => i182Info(s), [s])
  const curves = useMemo(() => {
    const at = (f: (r: ReturnType<typeof tanks>) => Pt[number] | number) => (t: number) => f(tanks(s.c, s.k, s.x0, s.y0, t)) as number
    return {
      x: sampleFn(at((r) => r.total[0]), 0, TANK_T_END, 400),
      y: sampleFn(at((r) => r.total[1]), 0, TANK_T_END, 400),
      sum: sampleFn(at((r) => r.total[0] + r.total[1]), 0, TANK_T_END, 400),
      fx: sampleFn(at((r) => r.free[0]), 0, TANK_T_END, 400),
      fy: sampleFn(at((r) => r.free[1]), 0, TANK_T_END, 400),
      gx: sampleFn(at((r) => r.forced[0]), 0, TANK_T_END, 400),
      gy: sampleFn(at((r) => r.forced[1]), 0, TANK_T_END, 400),
    }
  }, [s.c, s.k, s.x0, s.y0])
  const top = info.yMax
  const yt = niceTicks(0, top, 6).map((v) => ({ v, label: fmt(v, v % 1 === 0 ? 0 : 1) }))
  return (
    <Fig
      id="i18-2"
      number="18.6"
      kind="Interactive"
      title="Two tanks driven by a supply of concentration c e^(−kt): variation of parameters for any decay rate."
      note="The curves are the salt amounts in tanks 1 and 2 for the supply concentration c e^(−kt) entering tank 1. The tank system, its flow rates and the matrix A are fixed; you choose the supply and the starting amounts. Variation of parameters gives every curve from one formula, including the resonant rates k = 1 and k = 6."
    >
      <ControlGrid>
        <ClampField label="Supply concentration c" unit="g/L" value={s.c} min={0} max={10} step={0.5} onChange={set('c')} format={(v) => fmt(v, 1)} />
        <ClampField label="Decay rate k" unit="1/h" value={s.k} min={0} max={10} step={0.05} onChange={set('k')} format={(v) => fmt(v, 2)} />
        <ClampField label="Initial salt x0" unit="g" value={s.x0} min={0} max={5} step={0.1} onChange={set('x0')} format={(v) => fmt(v, 1)} />
        <ClampField label="Initial salt y0" unit="g" value={s.y0} min={0} max={5} step={0.1} onChange={set('y0')} format={(v) => fmt(v, 1)} />
        <ClampField label="Readout time T" unit="h" value={s.T} min={0} max={TANK_T_END} step={0.05} onChange={set('T')} format={(v) => fmt(v, 2)} />
      </ControlGrid>
      <ToolRow>
        <OnOff label="show total" value={s.total} onChange={(v) => setS((o) => ({ ...o, total: v }))} />
        <OnOff label="split free/forced" value={s.split} onChange={(v) => setS((o) => ({ ...o, split: v }))} />
        <ResetButton onClick={() => setS(I182_DEFAULT)} />
      </ToolRow>
      <div className="mt-5">
        <Plane x={[0, TANK_T_END]} y={[0, top]} equal={false} bare aspect={0.6} maxHeight={460} label={`Salt in grams against time from 0 to 8 hours, vertical axis 0 to ${fmt(top, 1)}. At T = ${fmt(s.T, 2)} h, tank 1 holds ${fmt(info.x, 4)} g and tank 2 holds ${fmt(info.y, 4)} g.${info.resonant ? ` ${info.resonant}.` : ''}`}>
          <TickGrid xTicks={ticks(0, 8, 1)} yTicks={yt} xLabel="t (hours)" yLabel="grams" />
          {info.equilibrium ? (
            <>
              <HLine y={info.equilibrium[0]} dotted series="lib-ink" />
              <HLine y={info.equilibrium[1]} dotted series="lib-ink" />
            </>
          ) : null}
          <VLine x={s.T} dotted series="lib-ink" />
          {s.split ? (
            <>
              <Curve pts={curves.fx} series="lib-c1" dotted width={2.5} />
              <Curve pts={curves.fy} series="lib-c2" dotted width={2.5} />
              <DashCurve pts={curves.gx} series="lib-c1" dash="10 3 2 3" width={2.25} />
              <DashCurve pts={curves.gy} series="lib-c2" dash="10 3 2 3" width={2.25} />
            </>
          ) : null}
          {s.total ? <Curve pts={curves.sum} series="lib-c3" dashed width={2.5} /> : null}
          <Curve pts={curves.x} series="lib-c1" width={3.25} />
          <Curve pts={curves.y} series="lib-c2" width={3.25} />
          <SeriesDot at={[s.T, info.x]} series="lib-c1" r={5.5} />
          <SeriesDot at={[s.T, info.y]} series="lib-c2" r={5.5} />
        </Plane>
      </div>
      <LegendList>
        <LegendItem series="lib-c1">tank 1: x(t), with its dot at the readout time T</LegendItem>
        <LegendItem series="lib-c2">tank 2: y(t)</LegendItem>
        <LegendItem series="lib-c3">total x + y (dashed, when shown)</LegendItem>
        <MutedItem dashed>free response e^(At) x(0) dotted and forced response (the integral term) dash-dotted, in the same colours (split view); at k = 0 dotted levels 2c/3 and c/2 are the equilibrium</MutedItem>
      </LegendList>
      {info.resonant ? <p role="status" className="mt-3 inline-block rounded-sm border border-accent/60 bg-accent-soft px-3 py-1 text-sm font-semibold text-ink">{info.resonant}</p> : null}
      {info.zero ? alert('no input and no initial salt: the solution is identically zero') : null}
      <Lines>
        <p>x({fmt(s.T, 2)}) = {fmt(info.x, 4)} g, y({fmt(s.T, 2)}) = {fmt(info.y, 4)} g, total x + y = {fmt(info.total, 4)} g</p>
        <p>maximum of x on [0, 8] = {fmt(info.maxX.v, 4)} at t = {fmt(info.maxX.t, 3)}</p>
        <p>maximum of y on [0, 8] = {fmt(info.maxY.v, 4)} at t = {fmt(info.maxY.t, 3)}</p>
        {info.equilibrium ? <p>equilibrium (2c/3, c/2) = ({fmt(info.equilibrium[0], 4)}, {fmt(info.equilibrium[1], 4)})</p> : null}
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch18Visual({ id }: { id: string }) {
  switch (id) {
    case 'f18-1':
      return <F181Fig />
    case 'i18-1':
      return <I181Fig />
    case 'f18-2':
      return <F182Fig />
    case 'f18-3':
      return <F183Fig />
    case 'f18-4':
      return <F184Fig />
    case 'i18-2':
      return <I182Fig />
    default:
      return null
  }
}
