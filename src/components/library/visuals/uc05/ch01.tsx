import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, SliderField, Stat, StatGrid } from '@/components/long-form/chart-kit'
import { Dot, LegendItem, Plane, PlaneText, SeriesLine, fmt, fmtTrim } from '@/components/library/viz-kit'
import { Curve, HLine, VLine, sampleFn, type Pt } from '@/components/library/plot-kit'
import { Fig, LegendList, Lines, MutedItem, Panel, PanelGrid, TintItem } from './shared'
import {
  analyzeExp,
  analyzeHarvest,
  blowUpSolution,
  blowUpTime,
  expSolution,
  F11_C,
  F11_T,
  F11_Y,
  F12_NEG,
  F12_Y0,
  F13_C,
  F13_NEG_C,
  harvestCurve,
  I11_CLIP,
  I11_DEFAULT,
  I11_T_END,
  I12_DEFAULT,
  I12_FACTORS,
  I12_T_END,
  I12_X_MAX,
  lostFamily,
  residualStrip,
} from './math-ch01'

const sci = (v: number): string => v.toExponential(2).replace('e-', 'e−')

/* ───────────────────────── f1-1 ───────────────────────── */

function F11Fig() {
  const panel = (k: number, title: string) => (
    <Panel title={title}>
      <Plane x={F11_T} y={F11_Y} equal={false} tickStep={[1, 2]} maxHeight={360} axisLabels={['t', 'y']} label={`Solutions y = C e^(${k}t) of y′ = ${k}y for C = −2, −1, 0, 1, 2 on t from −2 to 4; ${k > 0 ? 'curves with C > 0 rise and curves with C < 0 fall away from the axis' : 'every curve flattens toward y = 0'}; each curve passes through (0, C); the curves never cross`}>
        {F11_C.map((C) => {
          const pts = sampleFn((t) => expSolution(C, k, t), F11_T[0], F11_T[1], 200)
          if (C === 0) return <Curve key={C} pts={pts} muted width={3} />
          return <Curve key={C} pts={pts} series={C > 0 ? 'lib-c1' : 'lib-c2'} opacity={Math.abs(C) === 1 ? 0.6 : 1} width={2.25} />
        })}
        <PlaneText at={[k > 0 ? 1.6 : -1.3, 0]} anchor="middle" offset={[0, -8]} className="fill-ink text-[12px] font-semibold">C = 0 (y = 0)</PlaneText>
        {F11_C.filter((C) => C !== 0).map((C) => (
          <Dot key={`d${C}`} at={[0, C]} r={3.5} label={`C = ${fmt(C, 0)}`} labelOffset={[6, C > 0 ? -5 : 14]} />
        ))}
        <Dot at={[0, 0]} r={3.5} />
      </Plane>
    </Panel>
  )
  return (
    <Fig
      id="f1-1"
      number="1.1"
      title="Exponential growth and decay: the family of solutions of y′ = ky for k = 0.5 and k = −0.5."
      note="Each curve is one solution; the label C is its value at t = 0. In the left panel curves with C > 0 rise away from the axis; in the right panel every curve flattens toward y = 0 as t grows. Curves of the same panel never cross."
    >
      <PanelGrid>
        {panel(0.5, 'k = 0.5 (growth)')}
        {panel(-0.5, 'k = −0.5 (decay)')}
      </PanelGrid>
      <LegendList>
        <TintItem series="lib-c1">C &gt; 0 (C = 2 darker, C = 1 lighter)</TintItem>
        <TintItem series="lib-c2">C &lt; 0 (C = −2 darker, C = −1 lighter)</TintItem>
        <MutedItem>C = 0: the constant solution y = 0, drawn thick; it is a solution, not the axis</MutedItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i1-1 ───────────────────────── */

function I11Fig() {
  const [k, setK] = useState(I11_DEFAULT.k)
  const [y0, setY0] = useState(I11_DEFAULT.y0)
  const a = useMemo(() => analyzeExp(k, y0), [k, y0])
  const res = useMemo(() => residualStrip(k, y0), [k, y0])
  const curve = useMemo(() => sampleFn((t) => y0 * Math.exp(k * t), 0, I11_T_END, 240).map((p): Pt => [p[0], Math.max(-I11_CLIP, Math.min(I11_CLIP, p[1]))]), [k, y0])
  const strip = useMemo(() => res.pts.map((p): Pt => [p[0], p[1] / res.scale]), [res])
  const reset = () => {
    setK(I11_DEFAULT.k)
    setY0(I11_DEFAULT.y0)
  }
  const half = k < 0
  const status =
    a.kind === 'flat'
      ? 'k = 0: y′ = 0, y is constant; no doubling time'
      : a.kind === 'zero'
        ? 'y0 = 0: the constant solution y = 0; doubling time undefined'
        : a.beyondWindow
          ? `${half ? 'Half-life' : 'Doubling time'} ${fmt(a.T ?? 0, 3)} is beyond the plotted interval t ≤ ${I11_T_END}; no marker`
          : null
  return (
    <Fig
      id="i1-1"
      number="1.2"
      kind="Interactive"
      title="Explore y′ = ky: change the rate and the starting value, and see the doubling time and the residual."
      note="The blue curve is the solution of y′ = ky with y(0) = y0; the orange marker shows the time for the amount to double (or halve). Moving y0 rescales the curve vertically but leaves the doubling time unchanged; moving k changes the shape. The lower strip shows y′ − ky, which is zero up to rounding because the curve is an exact solution."
    >
      <ControlGrid max={2}>
        <SliderField label="Rate k" value={k} min={-1} max={1} step={0.05} onChange={setK} format={(v) => fmt(v, 2)} unit="per time unit" />
        <SliderField label="Starting value y0" value={y0} min={-5} max={5} step={0.1} onChange={setY0} format={(v) => fmt(v, 1)} unit="y-units" />
      </ControlGrid>
      <div className="mt-5">
        <Plane x={[0, I11_T_END]} y={a.yRange} equal={false} maxHeight={380} axisLabels={['t', 'y']} label={`Graph of y = ${fmt(y0, 1)} e^(${fmt(k, 2)} t) for t from 0 to 10. ${status ?? `${half ? 'Half-life' : 'Doubling time'} ${fmt(a.T ?? 0, 3)}.`} y at t = 5 is ${fmt(a.y5, 3)}.`}>
          {a.guideY !== null && a.marker ? <HLine y={a.guideY} series="lib-c2" /> : null}
          {a.marker ? <VLine x={a.marker[0]} series="lib-c2" to={a.marker[1]} from={0} /> : null}
          <Curve pts={curve} series="lib-c1" width={2.75} />
          <Dot at={[0, y0]} r={4.5} className="fill-[var(--lib-c1)]" label={`y0 = ${fmt(y0, 1)}`} labelOffset={[8, y0 >= 0 ? -8 : 16]} />
          {a.marker ? (
            <Dot at={a.marker} r={5.5} className="fill-[var(--lib-c2)]" label={half ? `T½ = ${fmt(a.T ?? 0, 3)}` : `T = ${fmt(a.T ?? 0, 3)}`} labelOffset={[8, y0 >= 0 ? 18 : -10]} />
          ) : null}
        </Plane>
      </div>
      <div className="mt-4">
        <p className="label-mono mb-1 text-ink-muted">Residual y′ − ky (central difference, in units of {sci(res.scale)})</p>
        <Plane x={[0, I11_T_END]} y={[-1, 1]} equal={false} aspect={0.18} maxHeight={170} tickStep={[1, 1]} axisLabels={['t', 'r']} label={`Residual strip: the difference quotient of the curve minus k y over t from 0.01 to 9.99; its largest absolute value is ${sci(res.maxAbs)}, essentially zero`}>
          <Curve pts={strip} series="lib-c3" width={2} />
        </Plane>
      </div>
      <StatGrid cols={3}>
        <Stat
          label={half ? 'Half-life' : 'Doubling time'}
          value={a.T === null ? '—' : `${half ? 'T½' : 'T'} = ${fmt(a.T, 3)}`}
          sub={a.T === null ? undefined : `ln 2 / ${half ? '(−k)' : 'k'}, independent of y0`}
          emphasis
        />
        <Stat label="Value at t = 5" value={`y(5) = ${fmt(a.y5, 3)}`} />
        <Stat label="Max |residual|" value={sci(res.maxAbs)} sub="expected below 1e−5" />
      </StatGrid>
      <Lines>
        {status ? <p>{status}</p> : null}
        {a.clipped ? <p>curve clipped at 1e6</p> : null}
      </Lines>
      <div className="mt-5">
        <ResetButton onClick={reset} />
      </div>
    </Fig>
  )
}

/* ───────────────────────── i1-2 ───────────────────────── */

const HARVEST_STATUS = {
  extinction: 'below equilibrium: extinction',
  'extinct-now': 'already extinct at t = 0',
  equilibrium: 'at equilibrium: stays constant',
  growth: 'above equilibrium: grows without bound',
  'no-harvest': 'no harvesting: pure exponential growth',
} as const

function I12Fig() {
  const [x0, setX0] = useState(I12_DEFAULT.x0)
  const [k, setK] = useState(I12_DEFAULT.k)
  const [a, setA] = useState(I12_DEFAULT.a)
  const info = useMemo(() => analyzeHarvest(x0, k, a), [x0, k, a])
  const curve = useMemo(() => harvestCurve(x0, k, a), [x0, k, a])
  const flow = useMemo(() => (a === 0 ? [] : I12_FACTORS.map((f) => harvestCurve(f * (a / k), k, a))), [k, a])
  const reset = () => {
    setX0(I12_DEFAULT.x0)
    setK(I12_DEFAULT.k)
    setA(I12_DEFAULT.a)
  }
  const eqShown = info.eq > 0 && info.eq <= I12_X_MAX
  const teInWindow = info.te !== null && info.te <= I12_T_END
  const status = HARVEST_STATUS[info.status]
  return (
    <Fig
      id="i1-2"
      number="1.3"
      kind="Interactive"
      title="Harvesting a population: x′ = kx − a, the equilibrium a/k and the extinction time."
      note="The solid curve is the population x(t) for the chosen starting value. The dashed line is the equilibrium where natural growth kx equals the harvest a. Starting just below it still ends in extinction; just above it, in unbounded growth."
    >
      <ControlGrid>
        <SliderField label="Starting population x0" value={x0} min={0} max={400} step={5} onChange={setX0} format={(v) => fmt(v, 0)} unit="animals" />
        <SliderField label="Growth rate k" value={k} min={0.1} max={1} step={0.05} onChange={setK} format={(v) => fmt(v, 2)} unit="per year" />
        <SliderField label="Harvest a" value={a} min={0} max={200} step={5} onChange={setA} format={(v) => fmt(v, 0)} unit="animals per year" />
      </ControlGrid>
      <div className="mt-5">
        <Plane x={[0, I12_T_END]} y={[0, I12_X_MAX]} equal={false} tickStep={[1, 100]} maxHeight={380} axisLabels={['t (years)', 'x']} label={`Population x(t) for t from 0 to 8 years, starting at ${x0} animals with k = ${fmt(k, 2)} and harvest a = ${a}. Equilibrium a/k = ${fmt(info.eq, 1)}. ${status}${teInWindow ? `; extinction at t = ${fmt(info.te ?? 0, 3)} years` : ''}`}>
          {flow.map((pts, i) => (
            <Curve key={i} pts={pts} muted opacity={0.45} width={1} />
          ))}
          {eqShown ? <HLine y={info.eq} series="lib-c2" width={1.75} /> : null}
          {eqShown ? (
            <PlaneText at={[I12_T_END, info.eq]} anchor="end" offset={[-4, info.eq > 560 ? 16 : -7]} series="lib-c2">
              a/k = {fmtTrim(info.eq, 1)}
            </PlaneText>
          ) : null}
          <Curve pts={curve} series="lib-c1" width={2.75} />
          <Dot at={[0, x0]} r={4} className="fill-[var(--lib-c1)]" />
          {teInWindow ? <Dot at={[info.te ?? 0, 0]} r={5.5} className="fill-[var(--lib-c3)]" label="t_e" labelOffset={[8, -10]} /> : null}
        </Plane>
      </div>
      <StatGrid cols={2}>
        <Stat label="Equilibrium a/k" value={fmt(info.eq, 1)} sub={eqShown || info.status === 'no-harvest' ? 'animals' : 'animals (above the plotted range)'} emphasis />
        <Stat
          label="Extinction time t_e"
          value={info.te === null ? '—' : `${fmt(info.te, 3)} years`}
          sub={info.te === null ? 'no extinction' : teInWindow ? '(1/k) ln(a / (a − kx0))' : 'beyond the plotted 8 years'}
        />
      </StatGrid>
      <Lines>
        <p>{status}</p>
        {flow.length === 0 ? <p>a = 0: the equilibrium is 0 and every curve is x0 e^(kt); the background family is omitted.</p> : null}
      </Lines>
      <div className="mt-5">
        <ResetButton onClick={reset} />
      </div>
    </Fig>
  )
}

/* ───────────────────────── f1-2 ───────────────────────── */

const TINTS = [0.5, 0.75, 1]

function F12Fig() {
  const xr: [number, number] = [-2, 2]
  const yr: [number, number] = [-4, 6]
  return (
    <Fig
      id="f1-2"
      number="1.4"
      title="Solutions of y′ = y² blow up in finite time: y = y0 / (1 − y0 x)."
      note="Each curve solves y′ = y² with y(0) = y0. The dashed line marks where the solution leaves every bounded interval. For y0 = 1 the solution is 1/(1 − x), which blows up at x = 1."
    >
      <Plane x={xr} y={yr} equal={false} tickStep={[0.5, 1]} maxHeight={420} axisLabels={['x', 'y']} label="Solutions of y′ = y² with y(0) = 0.5, 1 and 2 rising to infinity at x = 2, 1 and 0.5, the solution with y(0) = −1 equal to −1/(1 + x) which is unbounded at x = −1, and the constant solution y = 0. Dashed vertical lines mark the asymptotes">
        {F12_Y0.map((y0) => (
          <VLine key={`a${y0}`} x={blowUpTime(y0)} series="lib-c1" />
        ))}
        <VLine x={-1} series="lib-c2" />
        <Curve pts={[[xr[0], 0], [xr[1], 0]]} muted width={2} />
        {F12_Y0.map((y0, i) => (
          <Curve key={y0} pts={sampleFn((x) => blowUpSolution(y0, x), -2, 1 / y0 - 0.02, 300)} series="lib-c1" opacity={TINTS[i]} width={2.5} />
        ))}
        <Curve pts={sampleFn((x) => blowUpSolution(F12_NEG, x), -0.9, 2, 300)} series="lib-c2" width={2.5} />
        {F12_Y0.map((y0) => (
          <Dot key={`p${y0}`} at={[0, y0]} r={3.5} label={`(0, ${fmtTrim(y0)})`} labelOffset={[7, y0 === 2 ? -6 : y0 === 1 ? 4 : 16]} />
        ))}
        <Dot at={[0, F12_NEG]} r={3.5} label="(0, −1)" labelOffset={[7, 16]} />
      </Plane>
      <LegendList>
        {F12_Y0.map((y0, i) => (
          <TintItem key={y0} series="lib-c1" opacity={TINTS[i]}>
            y0 = {fmtTrim(y0)}: y = {fmtTrim(y0)}/(1 − {fmtTrim(y0)}x), blows up at x = 1/y0 = {fmtTrim(blowUpTime(y0))} (dashed)
          </TintItem>
        ))}
        <TintItem series="lib-c2">y0 = −1: y = −1/(1 + x), asymptote at x = −1 (dashed), defined for x &gt; −1</TintItem>
        <MutedItem>lost solution y = 0, defined for all x</MutedItem>
        <li className="text-ink-muted">Each formula describes two separate solutions, one on each side of the asymptote; only the one containing x = 0 solves the initial value problem.</li>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f1-3 ───────────────────────── */

function F13Fig() {
  const xr: [number, number] = [-3, 3]
  const yr: [number, number] = [-3, 2]
  const pieces: [number, number][] = [[-3, -1.05], [1.05, 3]]
  return (
    <Fig
      id="f1-3"
      number="1.5"
      title="The lost solution y = 1 of y′ = 2x(1 − y)² sits outside the family y = 1 − 1/(x² + C)."
      note="Every curve of the family is a solution on its own interval; none equals the line y = 1, yet y = 1 solves the equation (both sides zero). Division by (1 − y)² in the separation step is only legal when y is not 1."
    >
      <Plane x={xr} y={yr} equal={false} tickStep={[1, 1]} maxHeight={420} axisLabels={['x', 'y']} label="The family y = 1 − 1/(x² + C) for C = 1, 2 and 4 on x from −3 to 3 and for C = −1 on two separate pieces, one on each side of the gaps at x = −1 and x = 1; the thick line y = 1 is the lost solution that the family approaches but never meets">
        <VLine x={-1} dotted />
        <VLine x={1} dotted />
        {F13_C.map((C, i) => (
          <Curve key={C} pts={sampleFn((x) => lostFamily(C, x), xr[0], xr[1], 240)} series="lib-c1" opacity={[1, 0.7, 0.45][i]} width={2.25} />
        ))}
        {pieces.map(([a, b]) => (
          <Curve key={a} pts={sampleFn((x) => lostFamily(F13_NEG_C, x), a, b, 200)} series="lib-c2" width={2.5} />
        ))}
        <SeriesLine p={[0, 1]} d={[1, 0]} series="lib-c3" width={4} />
        <PlaneText at={[-2.95, 1]} series="lib-c3" offset={[0, -8]}>lost solution y = 1</PlaneText>
        <PlaneText at={[-1, -3]} anchor="end" offset={[-5, -8]} className="fill-ink-muted text-[12px]">x² + C = 0</PlaneText>
        <PlaneText at={[1, -3]} anchor="start" offset={[5, -8]} className="fill-ink-muted text-[12px]">x² + C = 0</PlaneText>
      </Plane>
      <LegendList>
        {F13_C.map((C, i) => (
          <TintItem key={C} series="lib-c1" opacity={[1, 0.7, 0.45][i]}>C = {C}: y = 1 − 1/(x² + {C}), defined for all x</TintItem>
        ))}
        <TintItem series="lib-c2">C = −1: two pieces, x &lt; −1 and x &gt; 1; not joined across the dotted lines x = ±1</TintItem>
        <LegendItem series="lib-c3">lost solution y = 1</LegendItem>
      </LegendList>
    </Fig>
  )
}

export function Ch01Visual({ id }: { id: string }) {
  switch (id) {
    case 'f1-1':
      return <F11Fig />
    case 'i1-1':
      return <I11Fig />
    case 'i1-2':
      return <I12Fig />
    case 'f1-2':
      return <F12Fig />
    case 'f1-3':
      return <F13Fig />
    default:
      return null
  }
}
