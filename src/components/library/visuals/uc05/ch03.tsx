import { useId, useMemo, useState } from 'react'
import { ControlGrid, ResetButton, SliderField, Stat, StatGrid, useContainerWidth } from '@/components/long-form/chart-kit'
import { Arrow, Dot, LegendItem, Plane, PlaneText, Ring, Segment, fmt } from '@/components/library/viz-kit'
import { Curve, HLine, TickGrid, VLine, sampleFn, type Pt } from '@/components/library/plot-kit'
import { Fig, LegendList, Lines, MutedItem, OnOff, Panel, PanelGrid, TintItem, ToolRow } from './shared'
import {
  coolingInfo,
  coolingX,
  f32X,
  F32_C,
  homog,
  I31_DEFAULT,
  I31_FAMILY_C,
  I31_T_END,
  I32_DEFAULT,
  I32_T_END,
  inputQ,
  JUMPS,
  lineQ,
  paddedRange,
  respConst,
  respExp,
  rootBeerCrossing,
  rootBeerOutside,
  rootBeerSteady,
  rootBeerX,
  stairQ,
  steadyState,
  superposInfo,
  totalX,
  transient,
  tExt,
  type CoolingParams,
} from './math-ch03'

/* ───────────────────────── f3-1 ───────────────────────── */

const T_END = 5 / 12

function BlockDiagram() {
  const [ref, width] = useContainerWidth(300)
  const uid = useId().replace(/:/g, '')
  const w = Math.max(width, 280)
  const h = 236
  const cx = w / 2
  const x0 = w * 0.33
  const x1 = w * 0.67
  const ys = 104
  const arrow = (c: string) => `url(#${uid}-${c})`
  const eqY = 186
  const bracket = (a: number, b: number) => `M${a},${eqY + 12}L${a},${eqY + 18}L${b},${eqY + 18}L${b},${eqY + 12}`
  return (
    <div ref={ref} className="w-full min-w-0">
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} role="img" aria-label="Block diagram: a box labelled Bank. The input q(t) enters from the left, the initial condition x(0) enters from the top, and the output x(t) leaves to the right. Under the box the equation x′ − r x = q(t), with the left side bracketed as the system and q(t) as the input." className="block max-w-full">
        <defs>
          {(['c1', 'c2', 'c3'] as const).map((c) => (
            <marker key={c} id={`${uid}-${c}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M0,0 L10,5 L0,10 z" style={{ fill: `var(--lib-${c})` }} />
            </marker>
          ))}
        </defs>
        <rect x={x0} y={ys - 28} width={x1 - x0} height={56} rx={3} className="fill-none stroke-ink" strokeWidth={2} />
        <text x={cx} y={ys + 5} textAnchor="middle" className="fill-ink text-[14px] font-semibold">Bank</text>
        <line x1={6} y1={ys} x2={x0 - 2} y2={ys} style={{ stroke: 'var(--lib-c1)' }} strokeWidth={2.5} markerEnd={arrow('c1')} />
        <text x={6} y={ys - 9} className="text-[12px] font-semibold" style={{ fill: 'var(--lib-c1)' }}>input q(t)</text>
        <line x1={cx} y1={32} x2={cx} y2={ys - 30} style={{ stroke: 'var(--lib-c3)' }} strokeWidth={2.5} markerEnd={arrow('c3')} />
        <text x={cx} y={22} textAnchor="middle" className="text-[12px] font-semibold" style={{ fill: 'var(--lib-c3)' }}>initial condition x(0)</text>
        <line x1={x1 + 2} y1={ys} x2={w - 6} y2={ys} style={{ stroke: 'var(--lib-c2)' }} strokeWidth={2.5} markerEnd={arrow('c2')} />
        <text x={w - 6} y={ys - 9} textAnchor="end" className="text-[12px] font-semibold" style={{ fill: 'var(--lib-c2)' }}>output x(t)</text>
        <text x={cx - 10} y={eqY} textAnchor="end" className="fill-ink text-[15px]">x′ − r x</text>
        <text x={cx} y={eqY} textAnchor="middle" className="fill-ink text-[15px]">=</text>
        <text x={cx + 10} y={eqY} textAnchor="start" className="text-[15px]" style={{ fill: 'var(--lib-c1)' }}>q(t)</text>
        <path d={bracket(cx - 70, cx - 12)} className="fill-none stroke-ink-muted" strokeWidth={1.5} />
        <path d={bracket(cx + 10, cx + 46)} className="fill-none stroke-ink-muted" strokeWidth={1.5} />
        <text x={cx - 12} y={eqY + 36} textAnchor="end" className="fill-ink-muted text-[12px]">system (left side)</text>
        <text x={cx + 4} y={eqY + 36} textAnchor="start" className="fill-ink-muted text-[12px]">input (right side)</text>
      </svg>
    </div>
  )
}

function F31Fig() {
  const xTicks = [0, 1, 2, 3, 4, 5].map((j) => ({ v: j / 12, label: j === 0 ? '0' : `${j}/12` }))
  const yTicks = [0, 100, 200, 300, 400, 500].map((v) => ({ v, label: String(v) }))
  const steps = [0, 1, 2, 3, 4]
  return (
    <Fig
      id="f3-1"
      number="3.1"
      title="Cumulative deposits Q(t) as a staircase and as a straight line, and the bank as a system with an input and an initial condition."
      note="Left: total money paid in by time t. Its slope is the deposit rate in dollars per year, so a rising graph means deposits and a falling graph would mean withdrawals. Right: the system (the bank) takes the input signal and the initial balance and produces the output signal, the balance x(t)."
    >
      <PanelGrid>
        <Panel title="Cumulative deposits Q(t), dollars, against t, years">
          <Plane x={[-0.02, T_END + 0.025]} y={[-25, 530]} equal={false} bare maxHeight={360} label="Cumulative deposits against time in years from 0 to 5/12. The staircase of monthly deposits of 100 dollars rises by 100 at each of t = 1/12 up to 5/12, with a closed dot at the left end and an open dot at the right end of every step. The straight line Q = 1200 t from (0, 0) to (5/12, 500) meets the staircase at each jump time. At A, t = 3/12, Q = 300, the dashed tangent has slope 1200 dollars per year.">
            <TickGrid xTicks={xTicks} yTicks={yTicks} xLabel="t (years)" yLabel="Q (dollars)" />
            <Segment a={[0, 0]} b={[T_END, 500]} className="stroke-[var(--lib-c2)]" width={2.5} />
            {steps.map((j) => (
              <Segment key={j} a={[j / 12, 100 * j]} b={[(j + 1) / 12, 100 * j]} className="stroke-[var(--lib-c1)]" width={3} />
            ))}
            <Segment a={[0.17, lineQ(0.17)]} b={[0.33, lineQ(0.33)]} className="stroke-[var(--lib-c3)]" dashed width={2.5} />
            {steps.map((j) => (
              <Ring key={`o${j}`} at={[(j + 1) / 12, 100 * j]} series="lib-c1" r={4.5} width={2} />
            ))}
            {[0, ...JUMPS.map((p) => p.t)].map((t) => (
              <Dot key={`c${t}`} at={[t, stairQ(t)]} r={4.5} className="fill-[var(--lib-c1)]" />
            ))}
            <Dot at={[0.25, 300]} r={6} className="fill-[var(--lib-c3)]" label="A" labelOffset={[-16, 16]} />
            <PlaneText at={[0.262, 215]} series="lib-c3" offset={[0, 0]}>slope = 1200</PlaneText>
          </Plane>
          <LegendList>
            <LegendItem series="lib-c1">monthly deposits (staircase); closed dot = value at the step, open dot = value just before the next</LegendItem>
            <LegendItem series="lib-c2">continuous deposits (line) Q = 1200 t</LegendItem>
            <LegendItem series="lib-c3">tangent at A (t = 3/12, Q = 300): slope = Q′ = q = 1200 dollars per year</LegendItem>
          </LegendList>
        </Panel>
        <Panel title="The bank as a system">
          <BlockDiagram />
        </Panel>
      </PanelGrid>
    </Fig>
  )
}

/* ───────────────────────── i3-1 ───────────────────────── */

const I31_TS: number[] = sampleFn((t) => t, 0, I31_T_END, 200).map((p) => p[0])
const mk = (f: (t: number) => number): Pt[] => I31_TS.map((t) => [t, f(t)])

function I31Fig() {
  const [a, setA] = useState(I31_DEFAULT.a)
  const [b, setB] = useState(I31_DEFAULT.b)
  const [c, setC] = useState(I31_DEFAULT.c)
  const [family, setFamily] = useState(false)
  const info = useMemo(() => superposInfo(a, b, c), [a, b, c])
  const inputs = useMemo(() => ({ a: mk(() => a), b: mk((t) => b * Math.exp(-2 * t)), q: mk((t) => inputQ(a, b, t)) }), [a, b])
  const resp = useMemo(
    () => ({
      xa: mk(() => respConst(a)),
      xb: mk((t) => respExp(b, t)),
      tot: mk((t) => totalX(a, b, c, t)),
      tot0: mk((t) => totalX(a, b, 0, t)),
      hom: mk((t) => homog(c, t)),
      fam: I31_FAMILY_C.map((cc) => mk((t) => totalX(a, b, cc, t))),
    }),
    [a, b, c],
  )
  const topRange = paddedRange([...inputs.a, ...inputs.b, ...inputs.q].map((p) => p[1]))
  const botRange = paddedRange([...resp.xa, ...resp.xb, ...resp.tot, ...resp.tot0, ...(c !== 0 ? resp.hom : []), ...(family ? resp.fam.flat() : [])].map((p) => p[1]))
  const reset = () => {
    setA(I31_DEFAULT.a)
    setB(I31_DEFAULT.b)
    setC(I31_DEFAULT.c)
    setFamily(false)
  }
  const peakText = info.nullCase ? 'null input, null response' : info.peakKind === 'none' ? 'no exponential part' : `t = 0.5, ${fmt(info.peakValue, 4)}`
  return (
    <Fig
      id="i3-1"
      number="3.2"
      kind="Interactive"
      title="Superposition explorer: the response to a combined input is the combined response."
      note="The thin curves are the responses to the two parts of the input separately; the thick curve is the response to the whole input and is always their sum. Adding c e^(−2t) changes the starting value but not the input."
    >
      <ControlGrid>
        <SliderField label="Constant part a of the input" value={a} min={-4} max={4} step={0.5} onChange={setA} format={(v) => fmt(v, 1)} />
        <SliderField label="Exponential part b of the input" value={b} min={-6} max={6} step={0.5} onChange={setB} format={(v) => fmt(v, 1)} />
        <SliderField label="Homogeneous coefficient c" value={c} min={-3} max={3} step={0.5} onChange={setC} format={(v) => fmt(v, 1)} />
      </ControlGrid>
      <ToolRow>
        <OnOff label="Show homogeneous family" value={family} onChange={setFamily} />
        <ResetButton onClick={reset} />
      </ToolRow>
      <div className="mt-5">
        <p className="label-mono mb-1 text-ink-muted">Input q(t) = a + b e^(−2t)</p>
        <Plane x={[0, I31_T_END]} y={topRange} equal={false} aspect={0.34} maxHeight={240} axisLabels={['t', 'q']} label={`Input signals for t from 0 to 4: the constant part ${fmt(a, 1)}, the decaying part ${fmt(b, 1)} e^(−2t) and their sum q(t), the thick curve`}>
          <Curve pts={inputs.a} series="lib-c2" width={1.5} />
          <Curve pts={inputs.b} series="lib-c2" width={1.5} dashed />
          <Curve pts={inputs.q} series="lib-c1" width={3} />
        </Plane>
      </div>
      <div className="mt-4">
        <p className="label-mono mb-1 text-ink-muted">Response x(t) of x′ + 2x = q(t)</p>
        <Plane x={[0, I31_T_END]} y={botRange} equal={false} aspect={0.5} maxHeight={320} axisLabels={['t', 'x']} label={`Responses for t from 0 to 4: to the constant part, x_A = ${fmt(a / 2, 2)}; to the exponential part, x_B = ${fmt(b, 1)} t e^(−2t); and the total x = x_A + x_B + c e^(−2t) with c = ${fmt(c, 1)}, the thick curve. x(1) = ${fmt(info.x1, 4)}`}>
          {family
            ? resp.fam.map((pts, i) => <Curve key={I31_FAMILY_C[i]} pts={pts} series="lib-c1" opacity={0.35} width={1.25} />)
            : null}
          {c !== 0 ? <Curve pts={resp.tot0} series="lib-c1" opacity={0.4} width={2} /> : null}
          {c !== 0 ? <Curve pts={resp.hom} series="lib-c4" dotted width={2.25} /> : null}
          <Curve pts={resp.xa} series="lib-c2" dashed width={1.75} />
          <Curve pts={resp.xb} series="lib-c3" dashed width={1.75} />
          <Curve pts={resp.tot} series="lib-c1" width={3} />
          <Dot at={[1, info.x1]} r={4} className="fill-[var(--lib-c1)]" />
        </Plane>
      </div>
      <LegendList>
        <LegendItem series="lib-c2">input parts: the constant a (solid) and b e^(−2t) (dashed) / responses to the constant part x_A = a/2 (dashed)</LegendItem>
        <LegendItem series="lib-c3">response to the exponential part x_B = b t e^(−2t) (dashed)</LegendItem>
        <LegendItem series="lib-c1">combined input q(t) and the total response x(t) (thick){c !== 0 ? '; the lighter curve is the total for c = 0' : ''}</LegendItem>
        {c !== 0 ? <LegendItem series="lib-c4">homogeneous term c e^(−2t) (dotted)</LegendItem> : null}
        {family ? <TintItem series="lib-c1" opacity={0.35}>totals for c = −2, −1, 0, 1, 2</TintItem> : null}
      </LegendList>
      <StatGrid cols={2}>
        <Stat label="x(1)" value={fmt(info.x1, 4)} sub="a/2 + (b + c) e^(−2)" emphasis />
        <Stat label="x(0)" value={fmt(info.x0, 4)} sub="a/2 + c" />
        <Stat label={info.peakKind === 'trough' ? 'Trough of the exponential-part response' : 'Peak of the exponential-part response'} value={peakText} sub={info.peakKind === 'none' || info.nullCase ? undefined : 'at t = 0.5, value b/(2e)'} />
        <Stat label="Substitution check" value={fmt(info.residual1, 4)} sub="residual of x′ + 2x − q at t = 1" />
      </StatGrid>
      <Lines>{info.nullCase ? <p>null input, null response: the zero solution is drawn.</p> : null}</Lines>
    </Fig>
  )
}

/* ───────────────────────── f3-2 ───────────────────────── */

function F32Fig() {
  const tr: [number, number] = [-0.1, 3]
  return (
    <Fig
      id="f3-2"
      number="3.3"
      title="All solutions of x′ + 2x = 4 are the particular solution 2 plus a multiple of the homogeneous solution e^(−2t)."
      note="Every curve is the line x = 2 plus c times the decaying curve e^(−2t). The vertical distance to the line x = 2 shrinks by the same factor e^(−2) = 0.135 each unit of time, whatever c is."
    >
      <Plane x={tr} y={[-1, 6]} equal={false} tickStep={[0.5, 1]} maxHeight={420} axisLabels={['t', 'x']} label="Solutions x = 2 + c e^(−2t) of x′ + 2x = 4 for c = −2, −1, 0, 1, 2 and 3, starting at x(0) = 0, 1, 2, 3, 4, 5. All curves approach the horizontal line x = 2, the steady state, which is the solution for c = 0. The dashed curve e^(−2t) is the homogeneous solution. Points (0, 3) and (0, 5) are marked with their vertical gaps of 1 and 3 to the line x = 2.">
        <HLine y={2} series="lib-c3" dashed={false} width={3.5} />
        {F32_C.filter((c) => c !== 0).map((c) => (
          <Curve key={c} pts={sampleFn((t) => f32X(c, t), 0, 3, 160)} series="lib-c1" width={1.75} />
        ))}
        <Curve pts={sampleFn((t) => Math.exp(-2 * t), 0, 3, 160)} series="lib-c2" dashed width={2.25} />
        {F32_C.filter((c) => c !== 0).map((c) => (
          <PlaneText key={`l${c}`} at={[0.34, f32X(c, 0.34)]} offset={[2, c > 0 ? -7 : 16]} className="fill-ink text-[12px]">c = {c < 0 ? `−${-c}` : c}</PlaneText>
        ))}
        <PlaneText at={[3, 2]} anchor="end" series="lib-c3" offset={[-2, -8]}>x_p = 2 (steady state)</PlaneText>
        <PlaneText at={[1.3, Math.exp(-2.6)]} series="lib-c2" offset={[0, -8]}>x_h = e^(−2t)</PlaneText>
        <Segment a={[0.06, 2]} b={[0.06, 3]} className="stroke-[var(--lib-c4)]" width={4} />
        <Segment a={[0.14, 2]} b={[0.14, 5]} className="stroke-[var(--lib-c4)]" width={4} />
        <Dot at={[0, 3]} r={4.5} label="(0, 3)" labelOffset={[-4, -10]} />
        <Dot at={[0, 5]} r={4.5} label="(0, 5)" labelOffset={[-4, -10]} />
      </Plane>
      <LegendList>
        <MutedItem>other solutions x_p + c x_h (thin, labelled with c)</MutedItem>
        <LegendItem series="lib-c3">particular solution x_p = 2 (c = 0)</LegendItem>
        <LegendItem series="lib-c2">homogeneous solution x_h = e^(−2t) (dashed)</LegendItem>
        <LegendItem series="lib-c4">gap to x = 2 at t = 0, equal to c: 1 from (0, 3) and 3 from (0, 5)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f3-3 ───────────────────────── */

function F33Fig() {
  const tc = rootBeerCrossing(60) ?? 3.52
  return (
    <Fig
      id="f3-3"
      number="3.4"
      title="The root beer: outside temperature, drink temperature and the line at 60 degrees Fahrenheit."
      note="The root beer starts at 32 F, far below the outside temperature, and warms quickly. After a few hours the exponential term has almost vanished and the drink runs parallel to the outside temperature, 18 degrees below it."
    >
      <Plane x={[0, 6]} y={[20, 100]} equal={false} tickStep={[1, 10]} maxHeight={440} axisLabels={['t (hours after 10 a.m.)', '°F']} label={`Temperatures against time from 0 to 6 hours after 10 a.m.: outside 60 + 6t rising from 60 to 96, the root beer x(t) = 42 + 6t − 10e^(−t/3) rising from 32 to 76.65, its steady state 42 + 6t, and the line 60 degrees. The drink reaches 60 degrees at t = ${fmt(tc, 2)} hours. At t = 5 the outside temperature, 90, is 18 degrees above the steady state, 72.`}>
        <HLine y={60} dashed={false} width={1.5} />
        <Curve pts={sampleFn(rootBeerOutside, 0, 6, 12)} series="lib-c2" width={2.5} />
        <Curve pts={sampleFn(rootBeerSteady, 0, 6, 12)} series="lib-c1" dashed width={1.75} />
        <Curve pts={sampleFn(rootBeerX, 0, 6, 160)} series="lib-c1" width={3.5} />
        <VLine x={tc} series="lib-c3" to={60} from={20} />
        <Dot at={[tc, 60]} r={6} className="fill-[var(--lib-c3)]" label={`t = ${fmt(tc, 2)} h`} labelOffset={[-8, -12]} />
        <Dot at={[0, 32]} r={4.5} label="x(0) = 32" labelOffset={[8, 16]} />
        <Arrow from={[5, 81]} to={[5, rootBeerSteady(5)]} series="lib-ink" width={1.75} />
        <Arrow from={[5, 81]} to={[5, rootBeerOutside(5)]} series="lib-ink" width={1.75} />
        <PlaneText at={[5.06, 82]} offset={[0, 4]}>lag a/k</PlaneText>
        <PlaneText at={[5.06, 77]} offset={[0, 4]}>= 18 F</PlaneText>
        <PlaneText at={[0.1, 60]} offset={[0, -6]} className="fill-ink-muted text-[12px]">60 F</PlaneText>
      </Plane>
      <LegendList>
        <LegendItem series="lib-c2">outside temperature 60 + 6t</LegendItem>
        <LegendItem series="lib-c1">root beer x(t) = 42 + 6t − 10 e^(−t/3) (thick); steady state 42 + 6t (dashed)</LegendItem>
        <LegendItem series="lib-c3">crossing x(t) = 60 at t = {fmt(tc, 2)} h</LegendItem>
        <MutedItem>the line 60 F</MutedItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i3-2 ───────────────────────── */

function rangeOf(values: number[]): [number, number] {
  let lo = Infinity
  let hi = -Infinity
  for (const v of values) {
    if (!Number.isFinite(v)) continue
    lo = Math.min(lo, v)
    hi = Math.max(hi, v)
  }
  if (!Number.isFinite(lo)) return [0, 1]
  const m = Math.max(0.1 * (hi - lo), 1)
  return [lo - m, hi + m]
}

function I32Fig() {
  const [tau, setTau] = useState(I32_DEFAULT.tau)
  const [x0, setX0] = useState(I32_DEFAULT.x0)
  const [T0, setT0] = useState(I32_DEFAULT.T0)
  const [a, setA] = useState(I32_DEFAULT.a)
  const [b, setB] = useState(I32_DEFAULT.b)
  const [w, setW] = useState(I32_DEFAULT.w)
  const [tStar, setTStar] = useState(I32_DEFAULT.tStar)
  const p: CoolingParams = { tau, x0, T0, a, b, w }
  const info = useMemo(() => coolingInfo({ tau, x0, T0, a, b, w }, tStar), [tau, x0, T0, a, b, w, tStar])
  const curves = useMemo(() => {
    const q: CoolingParams = { tau, x0, T0, a, b, w }
    return {
      ext: sampleFn((t) => tExt(q, t), 0, I32_T_END, 240),
      x: sampleFn((t) => coolingX(q, t), 0, I32_T_END, 240),
      ss: sampleFn((t) => steadyState(q, t), 0, I32_T_END, 240),
      tr: sampleFn((t) => transient(q, t), 0, I32_T_END, 240),
    }
  }, [tau, x0, T0, a, b, w])
  const yr = rangeOf([...curves.ext, ...curves.x, ...curves.ss].map((q) => q[1]))
  const trLim = Math.max(Math.abs(info.C), 1)
  const reset = () => {
    setTau(I32_DEFAULT.tau)
    setX0(I32_DEFAULT.x0)
    setT0(I32_DEFAULT.T0)
    setA(I32_DEFAULT.a)
    setB(I32_DEFAULT.b)
    setW(I32_DEFAULT.w)
    setTStar(I32_DEFAULT.tStar)
  }
  const taus = [1, 2, 3].map((m) => m * tau).filter((t) => t <= I32_T_END)
  return (
    <Fig
      id="i3-2"
      number="3.5"
      kind="Interactive"
      title="Transient and steady state of Newton's law of cooling: change the insulation, the starting temperature and the outside signal."
      note="Solid curve: the actual temperature. Dashed curve: the steady state, which depends only on the input. The lower panel is the transient, the only part that depends on the starting temperature. The defaults reproduce the root beer of Section 3.9."
    >
      <ControlGrid>
        <SliderField label="Time constant τ" value={tau} min={0.25} max={10} step={0.25} onChange={setTau} format={(v) => fmt(v, 2)} unit="hours" />
        <SliderField label="Initial temperature x0" value={x0} min={0} max={100} step={1} onChange={setX0} format={(v) => fmt(v, 0)} unit="°F" />
        <SliderField label="Outside base temperature T0" value={T0} min={0} max={100} step={1} onChange={setT0} format={(v) => fmt(v, 0)} unit="°F" />
        <SliderField label="Ramp slope a" value={a} min={-10} max={10} step={0.5} onChange={setA} format={(v) => fmt(v, 1)} unit="°F per hour" />
        <SliderField label="Oscillation amplitude b" value={b} min={0} max={20} step={1} onChange={setB} format={(v) => fmt(v, 0)} unit="°F" />
        <SliderField label="Oscillation frequency ω" value={w} min={0.1} max={3} step={0.1} onChange={setW} format={(v) => fmt(v, 1)} unit="rad per hour" hint={b === 0 ? 'Ignored while b = 0.' : undefined} />
        <SliderField label="Time cursor t*" value={tStar} min={0} max={12} step={0.1} onChange={setTStar} format={(v) => fmt(v, 1)} unit="hours" />
      </ControlGrid>
      <div className="mt-5">
        <Plane x={[0, I32_T_END]} y={yr} equal={false} maxHeight={380} axisLabels={['t (hours)', '°F']} label={`Temperature against time for 12 hours. Outside temperature T0 + a t + b cos(ω t), the full solution x(t) as a thick curve, and the steady state as a dashed curve. At t* = ${fmt(tStar, 1)} hours the temperature is ${fmt(info.xAt, 2)} and the steady state is ${fmt(info.xssAt, 2)} degrees Fahrenheit.`}>
          <Curve pts={curves.ext} series="lib-c2" width={1.5} />
          <Curve pts={curves.ss} series="lib-c1" dashed width={2} />
          <Curve pts={curves.x} series="lib-c1" width={3.25} />
          <VLine x={tStar} dotted />
          <Dot at={[tStar, info.xssAt]} r={4} className="fill-[var(--lib-c1)] opacity-60" />
          <Dot at={[tStar, info.xAt]} r={5} className="fill-[var(--lib-c1)]" />
        </Plane>
      </div>
      <div className="mt-4">
        <p className="label-mono mb-1 text-ink-muted">Transient C e^(−t/τ)</p>
        <Plane x={[0, I32_T_END]} y={[-1.2 * trLim, 1.2 * trLim]} equal={false} aspect={0.22} maxHeight={200} axisLabels={['t', '°F']} label={info.noTransient ? 'Transient panel: initial value equals the steady state, so the transient is the zero line.' : `Transient C e^(−t/τ) with C = ${fmt(info.C, 2)} degrees, marked at t = τ, 2τ and 3τ`}>
          {info.noTransient ? <Curve pts={[[0, 0], [I32_T_END, 0]]} series="lib-c3" width={2.5} /> : <Curve pts={curves.tr} series="lib-c3" width={2.5} />}
          {info.noTransient
            ? null
            : taus.map((t, i) => (
                <g key={t}>
                  <VLine x={t} dotted />
                  <Dot at={[t, transient(p, t)]} r={4} className="fill-[var(--lib-c3)]" label={`${i === 0 ? '' : i + 1}τ`} labelOffset={[6, info.C < 0 ? -8 : 16]} />
                </g>
              ))}
        </Plane>
      </div>
      <StatGrid cols={3}>
        <Stat label="k = 1/τ" value={`${fmt(info.k, 3)} per hour`} />
        <Stat label="Lag a τ" value={info.lag === null ? 'no lag' : `${fmt(info.lag, 2)} °F`} />
        <Stat label="Steady state at t = 0" value={`${fmt(info.xss0, 2)} °F`} />
        <Stat label="Transient coefficient C" value={`${fmt(info.C, 2)} °F`} />
        <Stat label="Transient below 1 percent of |C|" value={info.noTransient ? '—' : `${fmt(info.onePercent, 2)} hours${info.onePercentBeyond ? ' (beyond the plotted window)' : ''}`} sub="τ ln 100" />
        <Stat label="x(t*)" value={`${fmt(info.xAt, 2)} °F`} sub={`steady state at t*: ${fmt(info.xssAt, 2)} °F`} emphasis />
        <Stat label="Oscillation period 2π/ω" value={`${fmt((2 * Math.PI) / w, 2)} hours`} sub={b === 0 ? 'no effect while b = 0' : undefined} />
        {info.ampl !== null && info.phase !== null ? <Stat label="Oscillation amplitude in the steady state" value={`${fmt(info.ampl, 3)} °F`} sub="b k / √(k² + ω²)" /> : null}
        {info.ampl !== null && info.phase !== null ? <Stat label="Phase delay" value={`${fmt(info.phase, 3)} rad`} sub="arctan(ω / k)" /> : null}
      </StatGrid>
      <Lines>{info.noTransient ? <p>initial value equals the steady state, no transient</p> : null}</Lines>
      <div className="mt-5">
        <ResetButton onClick={reset} />
      </div>
    </Fig>
  )
}

export function Ch03Visual({ id }: { id: string }) {
  switch (id) {
    case 'f3-1':
      return <F31Fig />
    case 'i3-1':
      return <I31Fig />
    case 'f3-2':
      return <F32Fig />
    case 'f3-3':
      return <F33Fig />
    case 'i3-2':
      return <I32Fig />
    default:
      return null
  }
}
