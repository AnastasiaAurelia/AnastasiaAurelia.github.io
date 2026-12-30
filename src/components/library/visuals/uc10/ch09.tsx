import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, Legend, ResetButton, SliderField, Stat, StatGrid, Toggle, lineSwatch } from '@/components/long-form/chart-kit'
import { ButtonRow } from '@/components/library/viz-kit'
import { ChartPlot } from '@/components/library/prob-kit'
import { BandRect, CheckField, ClipG, Curve, Fig, HaloText, Hint, Panel, Pt, STROKE, Seg, Status, VLine, boxSw, decimate, f, sample, tidy, type ChartCtx } from './shared'
import { DArrow, DBox, DText, DiagramFrame, Pipe, VPipe, Valve } from './diagram'
import { Cloud } from './cld'
import { padRange } from './math-ch07'
import {
  I91_DEFAULT,
  I92_DEFAULT,
  erlangCdf,
  erlangPulse,
  erlangSurvival,
  f93Base,
  f93Retire,
  f94Inventory,
  f94Orders,
  i91,
  i92,
  ordersA,
  ordersC,
  runA,
  runB,
  runC,
  stepStockSeries,
  type I91State,
  type I92State,
} from './math-ch09'

const hh = (w: number) => Math.round(Math.min(260, Math.max(190, w * 0.4)))

/* ───────────────────────── f9-1 ───────────────────────── */

/** f9-1, order 1, for narrow containers: the same stock, valves and clouds in one column. */
function F91Narrow1() {
  const x = 150
  return (
    <g>
      <DBox x={4} y={4} w={98} h={58} lines={['pulse: 1200', 'units at', 't = 0']} role="c4" size={12} />
      <DArrow pts={[[53, 62], [53, 92], [110, 92], [110, 108]]} role="c4" width={1.6} dashed />
      <Cloud x={x} y={28} scale={1.3} />
      <VPipe x={x} y1={48} y2={110} />
      <Valve x={x} y={79} />
      <DText x={x + 18} y={79} lines={['Purchase rate P', '(units/year)']} anchor="start" bold size={12} />
      <DBox x={x - 60} y={110} w={120} h={60} lines={['Installed', 'base B']} role="c1" bold />
      <VPipe x={x} y1={170} y2={260} />
      <Valve x={x} y={210} />
      <DText x={x + 18} y={196} lines={['Retirement rate R', '(units/year)']} anchor="start" bold size={12} />
      <DText x={x + 18} y={236} lines={['R = B / τ,', 'τ = 8 years']} anchor="start" size={12.5} bold />
      <DArrow pts={[[x - 60, 150], [60, 150], [60, 210], [x - 13, 210]]} role="muted" width={1.4} />
      <Cloud x={x} y={284} scale={1.3} />
    </g>
  )
}

/** f9-1, order 3, for narrow containers: three stages in one column, each with its information link on the left. */
function F91Narrow3() {
  const x = 150
  const tops = [110, 232, 354]
  const valves = [197, 319, 441]
  return (
    <g>
      <DBox x={4} y={4} w={98} h={58} lines={['pulse: 1200', 'units at', 't = 0']} role="c4" size={12} />
      <DArrow pts={[[53, 62], [53, 92], [118, 92], [118, 108]]} role="c4" width={1.6} dashed />
      <Cloud x={x} y={28} scale={1.3} />
      <VPipe x={x} y1={48} y2={110} />
      <Valve x={x} y={79} />
      <DText x={x + 18} y={79} lines={['Purchase rate P', '(units/year)']} anchor="start" bold size={12} />
      {tops.map((t, i) => (
        <g key={t}>
          <DBox x={x - 50} y={t} w={100} h={52} lines={[`Stage ${i + 1}`]} role={i === 0 ? 'c1' : i === 1 ? 'c2' : 'c3'} bold />
          <VPipe x={x} y1={t + 52} y2={t + (i === 2 ? 152 : 122)} />
          <Valve x={x} y={valves[i]} />
          <DArrow pts={[[x - 50, t + 26], [70, t + 26], [70, valves[i]], [x - 13, valves[i]]]} role="muted" width={1.4} />
          <DText x={x + 18} y={valves[i] + (i === 2 ? 36 : 0)} lines={['outflow =', 'stock / (τ/3)']} anchor="start" size={12} />
        </g>
      ))}
      <DText x={x + 18} y={441 - 6} lines={['Retirement rate R', '(units/year)']} anchor="start" bold size={12} />
      <Cloud x={x} y={534} scale={1.3} />
      <DText x={144} y={580} lines={['τ/3 = 2.67 years per stage']} role="muted" size={12} />
    </g>
  )
}

function F91Fig() {
  const info = 'muted' as const
  return (
    <Fig id="f9-1" number="9.1" title="A delay is a stock: the first-order delay and a three-stage cascade, side by side." evidence={['SYNTHESIS']} note="Same pulse, same average delay of 8 years. The cascade forces every unit through three stocks, so none can leave at time zero.">
      <div className="space-y-4">
        <DiagramFrame w={690} h={190} minWidth={640} maxWidth={720} narrow={{ w: 288, h: 300, maxWidth: 360, children: <F91Narrow1 /> }} label="Stock-and-flow diagram, order n = 1: a cloud feeds the stock Installed base B through a valve labelled Purchase rate P (units per year); the stock drains through a valve to a cloud labelled Retirement rate R (units per year) with the rule R = B / tau, tau = 8 years. A grey information link runs from the stock to its outflow valve. A dashed arrow brings a pulse of 1200 units at time 0 into the stock.">
          <Cloud x={36} y={100} scale={1.5} />
          <Pipe x1={62} x2={200} y={100} />
          <Valve x={125} y={100} />
          <DText x={125} y={52} lines={['Purchase rate P', '(units/year)']} bold size={12} />
          <DBox x={200} y={70} w={140} h={60} lines={['Installed', 'base B']} role="c1" bold />
          <Pipe x1={340} x2={620} y={100} />
          <Valve x={470} y={100} />
          <DText x={470} y={52} lines={['Retirement rate R', '(units/year)']} bold size={12} />
          <Cloud x={648} y={100} scale={1.5} />
          <DArrow pts={[[270, 132], [360, 172], [466, 114]]} role={info} width={1.4} />
          <DText x={545} y={150} lines={['R = B / τ,', 'τ = 8 years']} size={12.5} bold />
          <DBox x={180} y={6} w={180} h={28} lines={['pulse: 1200 units at t = 0']} role="c4" size={12} />
          <DArrow pts={[[270, 34], [270, 66]]} role="c4" width={1.6} dashed />
        </DiagramFrame>
        <DiagramFrame w={690} h={230} minWidth={640} maxWidth={720} narrow={{ w: 288, h: 596, maxWidth: 360, children: <F91Narrow3 /> }} label="Stock-and-flow diagram, order n = 3: a cloud feeds Stage 1 through the valve Purchase rate P (units per year); Stage 1, Stage 2 and Stage 3 are connected by valves, each with the rule stage outflow = stage stock / (tau/3), tau/3 = 2.67 years; the outflow of Stage 3 is the Retirement rate R (units per year). Grey information links run from each stage stock to its own outflow valve. A dashed arrow brings a pulse of 1200 units at time 0 into Stage 1.">
          <Cloud x={36} y={110} scale={1.5} />
          <Pipe x1={62} x2={150} y={110} />
          <Valve x={105} y={110} />
          <DText x={105} y={62} lines={['Purchase rate P', '(units/year)']} bold size={12} />
          <DBox x={150} y={82} w={80} h={56} lines={['Stage 1']} role="c1" bold />
          <Pipe x1={230} x2={310} y={110} />
          <Valve x={270} y={110} />
          <DBox x={310} y={82} w={80} h={56} lines={['Stage 2']} role="c2" bold />
          <Pipe x1={390} x2={470} y={110} />
          <Valve x={430} y={110} />
          <DBox x={470} y={82} w={80} h={56} lines={['Stage 3']} role="c3" bold />
          <Pipe x1={550} x2={632} y={110} />
          <Valve x={590} y={110} />
          <Cloud x={658} y={110} scale={1.5} />
          <DText x={590} y={62} lines={['Retirement rate R', '(units/year)']} bold size={12} />
          {[
            [190, 270],
            [350, 430],
            [510, 590],
          ].map(([a, b]) => (
            <DArrow key={a} pts={[[a + 14, 140], [b - 22, 156], [b - 4, 122]]} role={info} width={1.4} />
          ))}
          {[270, 430, 590].map((x) => (
            <DText key={x} x={x} y={182} lines={['outflow =', 'stock / (τ/3)']} size={12} />
          ))}
          <DBox x={105} y={6} w={170} h={28} lines={['pulse: 1200 units at t = 0']} role="c4" size={12} />
          <DArrow pts={[[190, 34], [190, 78]]} role="c4" width={1.6} dashed />
          <DText x={345} y={218} lines={['τ/3 = 2.67 years per stage']} role="muted" size={12} />
        </DiagramFrame>
      </div>
      <p className="mt-3 text-center text-sm font-semibold text-ink">average time inside = τ = 8 years in both (n × τ/n)</p>
    </Fig>
  )
}

/* ───────────────────────── f9-2 ───────────────────────── */

const ORDERS = [1, 3, 6] as const
const ORDER_SERIES = ['lib-c1', 'lib-c2', 'lib-c3'] as const
const T4 = [4, 8, 12, 16]

function F92Fig() {
  const curves = useMemo(() => ORDERS.map((n) => sample((t) => erlangPulse(n, 8, 1200, t), 0, 24, 240)), [])
  const cum = useMemo(() => ORDERS.map((n) => sample((t) => erlangCdf(n, 8, t), 0, 24, 240)), [])
  const xT = (w: number) => (w < 360 ? [0, 8, 16, 24] : [0, 4, 8, 12, 16, 20, 24])
  return (
    <Fig id="f9-2" number="9.2" title="Pulse response: the same batch of 1200 units retired under delays of order 1, 3 and 6." note="Top: units retired per year after one batch of 1200 at t = 0. Bottom: share of the batch already retired. All three curves enclose the same area (1200 units) and have the same mean, 8 years.">
      <div className="space-y-4">
        <Panel title="Retirement rate R(t) (units per year)">
          <ChartPlot x={[0, 24]} y={[0, 170]} xTicks={xT} yTicks={[0, 40, 80, 120, 160]} yLabel="units / year" height={(w) => hh(w) + 30} label="Retirement rate after a pulse of 1200 units at time 0, for delays of order 1, 3 and 6 with average life 8 years. Order 1 starts at 150 and is 55.18 at 8 years. Order 3 peaks at 121.80 at 5.33 years and is 100.82 at 8. Order 6 peaks at 157.92 at 6.67 years and is 144.56 at 8.">
            {(c) => (
              <g>
                <VLine c={c} x={8} series="muted" dash="5 4" />
                {curves.map((pts, i) => (
                  <Curve key={ORDERS[i]} c={c} pts={pts} series={ORDER_SERIES[i]} />
                ))}
                {[[0, 150, 1], [8, 55.18, 1], [(8 * 2) / 3, 121.8, 3], [8, 100.82, 3], [(8 * 5) / 6, 157.92, 6], [8, 144.56, 6]].map(([x, y, n]) => (
                  <Pt key={`${x}-${n}`} c={c} x={x} y={y} series={ORDER_SERIES[ORDERS.indexOf(n as 1 | 3 | 6)]} r={4.5} />
                ))}
                <HaloText x={c.sx(0) + 9} y={c.sy(150) - 6} series="lib-c1">
                  150.0
                </HaloText>
                <HaloText x={c.sx(8) + 8} y={c.sy(55.18) + 4} series="lib-c1">
                  55.2
                </HaloText>
                <HaloText x={c.sx((8 * 2) / 3) - 8} y={c.sy(121.8) + 4} anchor="end" series="lib-c2">
                  peak 121.8
                </HaloText>
                <HaloText x={c.sx(8) + 8} y={c.sy(100.82) + 4} series="lib-c2">
                  100.8
                </HaloText>
                <HaloText x={c.sx((8 * 5) / 6) - 8} y={c.sy(157.92) + 4} anchor="end" series="lib-c3">
                  peak 157.9
                </HaloText>
                <HaloText x={c.sx(8) + 8} y={c.sy(144.56) - 8} series="lib-c3">
                  144.6
                </HaloText>
                <HaloText x={c.sx(8) + 8} y={c.box.t + 14}>
                  average life τ = 8
                </HaloText>
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Fraction of the batch retired">
          <ChartPlot x={[0, 24]} y={[0, 1]} xTicks={xT} yTicks={[0, 0.2, 0.4, 0.6, 0.8, 1]} xLabel="Years after the pulse" yLabel="fraction retired" height={(w) => hh(w) + 22} label="Cumulative fraction of the batch retired by each year, for orders 1, 3 and 6. At 4, 8, 12 and 16 years: order 1, 0.394, 0.632, 0.777, 0.865; order 3, 0.191, 0.577, 0.826, 0.938; order 6, 0.084, 0.554, 0.884, 0.980.">
            {(c) => (
              <g>
                <VLine c={c} x={8} series="muted" dash="5 4" />
                {cum.map((pts, i) => (
                  <Curve key={ORDERS[i]} c={c} pts={pts} series={ORDER_SERIES[i]} />
                ))}
                {ORDERS.map((n, i) => T4.map((t) => <Pt key={`${n}-${t}`} c={c} x={t} y={erlangCdf(n, 8, t)} series={ORDER_SERIES[i]} r={4.5} open />))}
              </g>
            )}
          </ChartPlot>
        </Panel>
      </div>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'order 1' },
          { swatch: lineSwatch(STROKE[1]), label: 'order 3' },
          { swatch: lineSwatch(STROKE[2]), label: 'order 6' },
          { swatch: lineSwatch('stroke-ink-muted', '5 4'), label: 'average life τ = 8' },
        ]}
      />
      <div className="mt-3 overflow-x-auto" tabIndex={0} role="group" aria-label="Fraction retired at 4, 8, 12 and 16 years (scrolls sideways on narrow screens)">
        <table className="border-collapse text-sm text-ink">
          <caption className="label-mono pb-1 text-left text-ink-muted">Fraction retired (hollow dots)</caption>
          <thead>
            <tr className="border-b border-line-strong">
              <th className="px-3 py-1 text-left font-normal text-ink-muted">order</th>
              {T4.map((t) => (
                <th key={t} className="px-3 py-1 text-right font-normal text-ink-muted">
                  t = {t}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ORDERS.map((n) => (
              <tr key={n}>
                <th className="px-3 py-1 text-left font-normal text-ink-muted">{n}</th>
                {T4.map((t) => (
                  <td key={t} className="px-3 py-1 text-right font-mono">
                    {f(erlangCdf(n, 8, t), 3)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Fig>
  )
}

/* ───────────────────────── i9-1 ───────────────────────── */

function I91Fig() {
  const [s, setS] = useState<I91State>(I91_DEFAULT)
  const set = <K extends keyof I91State>(k: K) => (v: I91State[K]) => setS((cur) => ({ ...cur, [k]: v }))
  const r = useMemo(() => i91(s), [s])
  const pulse = s.mode === 'pulse'
  const out = useMemo(() => sample((t) => (pulse ? erlangPulse(s.n, s.tau, s.P, t) : s.H * erlangCdf(s.n, s.tau, t)), 0, r.tEnd, 300), [pulse, s, r.tEnd])
  const stock = useMemo(() => {
    if (pulse) return sample((t) => s.P * erlangSurvival(s.n, (s.n / s.tau) * t), 0, r.tEnd, 300)
    const ser = stepStockSeries(s.n, s.tau, s.H, r.tEnd, 600)
    return decimate(ser.t.map((t, i) => [t, ser.B[i]] as [number, number]), 300)
  }, [pulse, s, r.tEnd])
  const outMax = Math.max(...out.map((p) => p[1]))
  const topMax = Math.max(outMax, pulse ? 0 : s.H) * 1.15 || 1
  const stockMax = pulse ? s.P : Math.max(s.H * s.tau, ...stock.map((p) => p[1]))
  const topT = tidy(0, topMax, 5)
  const stockT = tidy(0, stockMax * 1.1, 5)
  const lo = Math.max(0, s.tau - r.sd)
  const hi = Math.min(r.tEnd, s.tau + r.sd)
  const xT = (w: number) => (w < 360 ? [0, s.tau, 2 * s.tau, 3 * s.tau] : [0, 0.5, 1, 1.5, 2, 2.5, 3].map((k) => k * s.tau))
  const xFmt = (v: number) => String(Math.round(v * 100) / 100)
  return (
    <Fig id="i9-1" number="9.3" kind="Interactive" title="Build the delay: order, delay time and the shape of the response." note="Change n and watch the hump narrow while the average stays at τ. Step mode shows the same delay answering a permanent change in the inflow.">
      <ControlGrid>
        <SliderField label="Order n" value={s.n} min={1} max={12} step={1} unit="stages" onChange={set('n')} format={(v) => f(v, 0)} />
        <SliderField label="Delay time τ" value={s.tau} min={1} max={20} step={0.5} unit="years" onChange={set('tau')} format={(v) => f(v, 1)} />
        {pulse ? (
          <SliderField key="pulse" label="Pulse size P" value={s.P} min={100} max={3000} step={100} unit="units" onChange={set('P')} format={(v) => f(v, 0)} />
        ) : (
          <SliderField key="step" label="Step height H" value={s.H} min={10} max={500} step={10} unit="units/year" onChange={set('H')} format={(v) => f(v, 0)} />
        )}
      </ControlGrid>
      <ButtonRow>
        <Toggle label="Input type" value={s.mode} onChange={(v) => set('mode')(v === 'step' ? 'step' : 'pulse')} options={[{ value: 'pulse', label: 'Pulse' }, { value: 'step', label: 'Step' }]} />
        <ResetButton onClick={() => setS(I91_DEFAULT)} />
      </ButtonRow>
      <div className="mt-4 space-y-4">
        <Panel title={pulse ? 'Inflow (spike at t = 0) and outflow R(t) (units per year)' : 'Inflow (step) and outflow R(t) (units per year)'}>
          <ChartPlot x={[0, r.tEnd]} y={[0, topMax]} xTicks={xT} xFormat={xFmt} yTicks={topT} yLabel="units / year" height={hh} label={`Outflow of an order-${s.n} delay with average ${s.tau} years after ${pulse ? `a pulse of ${s.P} units` : `a step of ${s.H} units per year`}. ${pulse ? `Peak ${f(r.peakOut, 1)} at ${f(r.peakTime, 2)} years.` : 'The outflow rises monotonically towards the inflow.'}`}>
            {(c) => (
              <g>
                {hi > lo ? <BandRect c={c} x={[lo, hi]} series="muted" opacity={0.14} /> : null}
                <VLine c={c} x={s.tau} series="muted" dash="5 4" />
                {pulse ? (
                  <g>
                    <Seg c={c} a={[0, 0]} b={[0, topMax]} series="lib-c1" width={3.2} />
                    <HaloText x={c.sx(0) + 8} y={c.box.t + 14} series="lib-c1">
                      pulse {f(s.P, 0)} units
                    </HaloText>
                  </g>
                ) : (
                  <Curve c={c} pts={[[0, 0], [0, s.H], [r.tEnd, s.H]]} series="lib-c1" width={2.6} />
                )}
                <ClipG c={c}>
                  <Curve c={c} pts={out} series="lib-c2" />
                </ClipG>
                {pulse ? <Pt c={c} x={r.peakTime} y={r.peakOut} series="lib-c2" r={5.5} /> : null}
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Stock inside the delay (units)">
          <ChartPlot x={[0, r.tEnd]} y={[0, stockMax * 1.1]} xTicks={xT} xFormat={xFmt} yTicks={stockT} xLabel="Years" yLabel="units" height={(w) => hh(w) + 22} label={`Stock inside the delay, ${pulse ? 'falling from the pulse size as units leave' : `rising towards H τ = ${f(r.finalStock, 1)} units`}.`}>
            {(c) => (
              <g>
                {hi > lo ? <BandRect c={c} x={[lo, hi]} series="muted" opacity={0.14} /> : null}
                <VLine c={c} x={s.tau} series="muted" dash="5 4" />
                {!pulse ? <Seg c={c} a={[0, r.finalStock]} b={[r.tEnd, r.finalStock]} series="muted" dash="6 4" /> : null}
                <Curve c={c} pts={stock} series="lib-c3" />
                {!pulse ? (
                  <HaloText x={c.box.r - 4} y={c.sy(r.finalStock) - 6} anchor="end">
                    H τ = {f(r.finalStock, 1)}
                  </HaloText>
                ) : null}
              </g>
            )}
          </ChartPlot>
        </Panel>
      </div>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: pulse ? 'Inflow (pulse)' : 'Inflow (step)' },
          { swatch: lineSwatch(STROKE[1]), label: 'Outflow' },
          { swatch: lineSwatch(STROKE[2]), label: 'Stock inside' },
          { swatch: lineSwatch('stroke-ink-muted', '5 4'), label: 't = τ' },
          { swatch: boxSw(0, true), label: 'τ ± standard deviation (τ / √n)' },
        ]}
      />
      {r.notes.map((n) => (
        <Status key={n}>{n.charAt(0).toUpperCase() + n.slice(1)}.</Status>
      ))}
      <StatGrid cols={3}>
        <Stat label="Mean exit time" value={`${f(s.tau, 1)} years`} />
        <Stat label="Standard deviation τ / √n" value={`${f(r.sd, 2)} years`} />
        {pulse ? <Stat label="Peak time τ (n − 1) / n" value={s.n === 1 ? 'peak at t = 0 (no rise)' : `${f(r.peakTime, 2)} years`} sub={s.n === 1 ? `time ${f(r.peakTime, 2)}` : undefined} /> : <Stat label="Peak" value="no peak: monotone rise" />}
        {pulse ? <Stat label="Peak outflow" value={`${f(r.peakOut, 1)} units/year`} emphasis /> : <Stat label="Final stock H τ" value={`${f(r.finalStock, 1)} units`} emphasis />}
        <Stat label="Outflow at t = τ" value={`${f(r.outAtTau, 1)} units/year`} />
        <Stat label="Fraction retired by t = τ" value={`${f(r.fractionByTau * 100, 1)} %`} />
        {!pulse ? <Stat label="Stock at t = τ" value={`${f(r.stockAtTau, 1)} units`} /> : null}
      </StatGrid>
    </Fig>
  )
}

/* ───────────────────────── f9-3 ───────────────────────── */

const F93_T = [4, 8, 16, 24]
const F93_LAB = { 1: [3148, 5057, 6917, 7602], 6: [3932, 6715, 7959, 7999] } as const

function F93Fig() {
  const R1 = useMemo(() => sample((t) => f93Retire(1, t), 0, 32, 160), [])
  const R6 = useMemo(() => sample((t) => f93Retire(6, t), 0, 32, 160), [])
  const B1 = useMemo(() => sample((t) => f93Base(1, t), 0, 32, 64), [])
  const B6 = useMemo(() => sample((t) => f93Base(6, t), 0, 32, 64), [])
  const xT = (w: number) => (w < 360 ? [0, 8, 16, 24, 32] : [0, 4, 8, 12, 16, 20, 24, 28, 32])
  return (
    <Fig id="f9-3" number="9.4" title="Filling an empty installed base after a step in purchases: first order against order 6." note="Top: units retired per year. Bottom: units in use. The base grows while purchases exceed retirements and stops growing where the curves meet.">
      <div className="space-y-4">
        <Panel title="Purchases and retirement rate (units per year)">
          <ChartPlot x={[0, 32]} y={[0, 1200]} xTicks={xT} yTicks={[0, 300, 600, 900, 1200]} yLabel="units / year" height={hh} label="Purchases step from 0 to 1000 units per year at time 0. Retirement rates for a first-order delay and an order-6 delay, both with average life 8 years, rise towards 1000; the order-6 delay starts more slowly and then rises faster.">
            {(c) => (
              <g>
                <Curve c={c} pts={[[0, 0], [0, 1000], [32, 1000]]} series="muted" width={2} />
                <Curve c={c} pts={R1} series="lib-c1" />
                <Curve c={c} pts={R6} series="lib-c3" />
                <HaloText x={c.box.r - 4} y={c.sy(1000) - 7} anchor="end">
                  purchases 1000
                </HaloText>
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Installed base B(t) (units)">
          <ChartPlot x={[0, 32]} y={[0, 9000]} xTicks={xT} yTicks={[0, 3000, 6000, 9000]} xLabel="Years" yLabel="units" height={(w) => hh(w) + 22} label="Installed base for order 1 and order 6 against the steady state P times tau = 8000. Order 1: 3148 at year 4, 5057 at 8, 6917 at 16, 7602 at 24. Order 6: 3932 at year 4, 6715 at 8, 7959 at 16, 7999 at 24.">
            {(c) => (
              <g>
                <Seg c={c} a={[0, 8000]} b={[32, 8000]} series="muted" dash="6 4" />
                <HaloText x={c.sx(0) + 6} y={c.sy(8000) - 7}>
                  P × τ = 8000
                </HaloText>
                <Curve c={c} pts={B1} series="lib-c1" />
                <Curve c={c} pts={B6} series="lib-c3" />
                {F93_T.map((t, i) => (
                  <g key={t}>
                    <Pt c={c} x={t} y={F93_LAB[1][i]} series="lib-c1" r={5} open />
                    <Pt c={c} x={t} y={F93_LAB[6][i]} series="lib-c3" r={5} open />
                    <HaloText x={c.sx(t) + 9} y={c.sy(F93_LAB[1][i]) + 17} series="lib-c1">
                      {F93_LAB[1][i]}
                    </HaloText>
                    <HaloText x={c.sx(t) - 9} y={c.sy(F93_LAB[6][i]) - 8} anchor="end" series="lib-c3">
                      {F93_LAB[6][i]}
                    </HaloText>
                  </g>
                ))}
              </g>
            )}
          </ChartPlot>
        </Panel>
      </div>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'order 1' },
          { swatch: lineSwatch(STROKE[2]), label: 'order 6' },
          { swatch: lineSwatch('stroke-ink-muted'), label: 'purchases (step to 1000 per year)' },
          { swatch: lineSwatch('stroke-ink-muted', '6 4'), label: 'steady state P × τ = 8000' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f9-4 ───────────────────────── */

function F94Fig() {
  const S = useMemo(() => sample(f94Inventory, 0, 12, 200), [])
  const O = useMemo(() => sample(f94Orders, 0, 12, 200), [])
  const xT = [0, 2, 4, 6, 8, 10, 12]
  return (
    <Fig id="f9-4" number="9.5" title="Closing an inventory gap with the stock-management rule: inventory and orders when delivery is immediate." note="Inventory in cases, orders and shipments in cases per week. Shipments are constant; AT = 2 weeks; desired inventory 600.">
      <div className="space-y-4">
        <Panel title="Inventory S(t) (cases)">
          <ChartPlot x={[0, 12]} y={[400, 650]} xTicks={xT} yTicks={[400, 450, 500, 550, 600, 650]} yLabel="cases" height={hh} label="Inventory rises from 450 towards the target 600: 544.82 at 2 weeks, 579.70 at 4 weeks and 592.5 (gap 5 percent) at 5.99 weeks.">
            {(c) => (
              <g>
                <VLine c={c} x={2} series="muted" dash="2 3" />
                <Seg c={c} a={[0, 600]} b={[12, 600]} series="muted" dash="6 4" />
                <Curve c={c} pts={S} series="lib-c1" />
                {[[0, 450], [2, 544.82], [4, 579.7], [5.99, 592.5]].map(([x, y]) => (
                  <Pt key={x} c={c} x={x} y={y} series="lib-c1" r={4.5} />
                ))}
                <HaloText x={c.sx(0) + 9} y={c.sy(450) - 8} series="lib-c1">
                  450
                </HaloText>
                <HaloText x={c.sx(2) - 8} y={c.sy(544.82) + 4} anchor="end" series="lib-c1">
                  544.8
                </HaloText>
                <HaloText x={c.sx(4) - 8} y={c.sy(579.7) + 16} anchor="end" series="lib-c1">
                  579.7
                </HaloText>
                <HaloText x={c.sx(5.99) + 8} y={c.sy(592.5) + 18} series="lib-c1">
                  gap 5 percent (t = 5.99)
                </HaloText>
                <HaloText x={c.box.r - 4} y={c.sy(600) - 7} anchor="end">
                  target 600
                </HaloText>
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Orders O(t) and shipments (cases per week)">
          <ChartPlot x={[0, 12]} y={[80, 190]} xTicks={xT} yTicks={[80, 100, 120, 140, 160, 180]} xLabel="Weeks" yLabel="cases / week" height={(w) => hh(w) + 22} label="Orders fall from 175 towards the constant shipments of 100: 127.59 at 2 weeks.">
            {(c) => (
              <g>
                <VLine c={c} x={2} series="muted" dash="2 3" />
                <Seg c={c} a={[0, 100]} b={[12, 100]} series="lib-c4" dash="6 4" width={2} />
                <Curve c={c} pts={O} series="lib-c2" />
                <Pt c={c} x={0} y={175} series="lib-c2" r={4.5} />
                <Pt c={c} x={2} y={f94Orders(2)} series="lib-c2" r={4.5} />
                <HaloText x={c.sx(0) + 9} y={c.sy(175) + 4} series="lib-c2">
                  O(0) = 175
                </HaloText>
                <HaloText x={c.sx(2) + 9} y={c.sy(f94Orders(2)) - 8} series="lib-c2">
                  O(2) = 127.59
                </HaloText>
                <HaloText x={c.box.r - 4} y={c.sy(100) + 17} anchor="end" series="lib-c4">
                  shipments 100
                </HaloText>
                <HaloText x={c.sx(2) + 9} y={c.box.t + 14}>
                  t = 2: one adjustment time
                </HaloText>
              </g>
            )}
          </ChartPlot>
        </Panel>
      </div>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'Inventory' },
          { swatch: lineSwatch(STROKE[1]), label: 'Orders' },
          { swatch: lineSwatch(STROKE[3], '6 4'), label: 'Shipments' },
          { swatch: lineSwatch('stroke-ink-muted', '6 4'), label: 'target 600' },
        ]}
      />
      <Hint>The gap shrinks by a factor 1/e every 2 weeks.</Hint>
    </Fig>
  )
}

/* ───────────────────────── f9-5 ───────────────────────── */

function F95Fig() {
  const A = useMemo(() => sample(runA, 0, 30, 300), [])
  const B = useMemo(() => sample(runB, 0, 30, 300), [])
  const C = useMemo(() => sample(runC, 0, 30, 300), [])
  const OA = useMemo(() => sample(ordersA, 0, 30, 300), [])
  const OC = useMemo(() => sample(ordersC, 0, 30, 300), [])
  const xT = [0, 5, 10, 15, 20, 25, 30]
  return (
    <Fig id="f9-5" number="9.6" title="A step in shipments with a two-week delivery delay: undershoot, overshoot and the cure." note="Same shock, same delivery delay. Run A and B treat only the inventory gap; run C also counts the supply line.">
      <div className="space-y-4">
        <Panel title="Inventory S(t) (cases)">
          <ChartPlot x={[0, 30]} y={[370, 410]} xTicks={xT} yTicks={[370, 380, 390, 400, 410]} yLabel="cases" height={(w) => hh(w) + 20} label="Inventory after shipments step from 100 to 120 cases per week. Run A (AT = 2, damping ratio 0.50): minimum 378.14 at 2.42 weeks, then maximum 403.57 at 9.67. Run B (AT = 1, damping ratio 0.35): minimum 382.09 at 1.83, maximum 405.46 at 6.58. Run C (AT = 2 with supply-line correction, critical damping): minimum 385.28 at 2.00 and never above 400.">
            {(c) => (
              <g>
                <Seg c={c} a={[0, 400]} b={[30, 400]} series="muted" dash="2 3" />
                <ClipG c={c}>
                  <Curve c={c} pts={A} series="lib-c1" />
                  <Curve c={c} pts={B} series="lib-c2" dash="7 5" />
                  <Curve c={c} pts={C} series="lib-c3" />
                </ClipG>
                <Pt c={c} x={2.42} y={378.14} series="lib-c1" r={4.5} />
                <Pt c={c} x={9.67} y={403.57} series="lib-c1" r={4.5} />
                <Pt c={c} x={1.83} y={382.09} series="lib-c2" r={4.5} />
                <Pt c={c} x={6.58} y={405.46} series="lib-c2" r={4.5} />
                <Pt c={c} x={2} y={385.28} series="lib-c3" r={4.5} />
                <HaloText x={c.sx(2.42) + 6} y={c.sy(378.14) + 17} series="lib-c1">
                  A: 378.1
                </HaloText>
                <HaloText x={c.sx(9.67)} y={c.sy(403.57) - 9} anchor="middle" series="lib-c1">
                  A: 403.6
                </HaloText>
                <HaloText x={c.sx(6.58)} y={c.sy(405.46) - 9} anchor="middle" series="lib-c2">
                  B: 405.5
                </HaloText>
                <HaloText x={c.sx(11)} y={c.sy(400) + 17} series="lib-c3">
                  C: min 385.3, never above 400
                </HaloText>
                <HaloText x={c.box.r - 4} y={c.sy(400) - 6} anchor="end">
                  target 400
                </HaloText>
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Orders O(t) (cases per week)">
          <ChartPlot x={[0, 30]} y={[100, 145]} xTicks={xT} yTicks={[100, 110, 120, 130, 140]} xLabel="Weeks" yLabel="cases / week" height={(w) => hh(w) + 22} label="Orders for run A (inventory gap only) and run C (with supply line). Run C starts at 140 and settles at 120 without oscillation; run A starts at 120 and swings around 120.">
            {(c) => (
              <g>
                <Seg c={c} a={[0, 120]} b={[30, 120]} series="muted" dash="2 3" />
                <Curve c={c} pts={OA} series="lib-c1" />
                <Curve c={c} pts={OC} series="lib-c3" />
                <HaloText x={c.box.r - 4} y={c.sy(120) - 6} anchor="end">
                  new shipments 120
                </HaloText>
              </g>
            )}
          </ChartPlot>
        </Panel>
      </div>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'Run A: AT = 2, no supply line, damping ratio 0.50' },
          { swatch: lineSwatch(STROKE[1], '7 5'), label: 'Run B: AT = 1, no supply line, damping ratio 0.35' },
          { swatch: lineSwatch(STROKE[2]), label: 'Run C: AT = 2 with supply line, critical, damping ratio 1.00' },
          { swatch: lineSwatch('stroke-ink-muted', '2 3'), label: 'desired inventory 400 / shipments 120' },
        ]}
      />
      <div className="mt-3 overflow-x-auto" tabIndex={0} role="group" aria-label="Extrema of the three runs (scrolls sideways on narrow screens)">
        <table className="border-collapse text-sm text-ink">
          <caption className="label-mono pb-1 text-left text-ink-muted">Extrema of the inventory</caption>
          <thead>
            <tr className="border-b border-line-strong">
              {['run', 'first minimum', 'next maximum'].map((h) => (
                <th key={h} className="px-3 py-1 text-left font-normal text-ink-muted">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              ['A', '378.14 at t = 2.42', '403.57 at t = 9.67'],
              ['B', '382.09 at t = 1.83', '405.46 at t = 6.58'],
              ['C', '385.28 at t = 2.00', 'none (never above 400)'],
            ].map((row) => (
              <tr key={row[0]}>
                {row.map((cell, i) => (
                  <td key={i} className="px-3 py-1 font-mono">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Fig>
  )
}

/* ───────────────────────── i9-2 ───────────────────────── */

function I92Fig() {
  const [s, setS] = useState<I92State>(I92_DEFAULT)
  const set = <K extends keyof I92State>(k: K) => (v: I92State[K]) => setS((cur) => ({ ...cur, [k]: v }))
  const r = useMemo(() => i92(s), [s])
  const { sim } = r
  const Spts = useMemo(() => decimate(sim.t.map((t, i) => [t, sim.S[i]] as [number, number]), 700), [sim])
  const Opts = useMemo(() => decimate(sim.t.map((t, i) => [t, sim.O[i]] as [number, number]), 700), [sim])
  const Wpts = useMemo(() => decimate(sim.t.map((t, i) => [t, sim.W[i]] as [number, number]), 700), [sim])
  const [sLo, sHi] = padRange([400, ...sim.S, 400 - 1, 400 + 1], { pad: 0.15 })
  const [oLo, oHi] = padRange([...sim.O, s.s1, 100, ...(r.floor ? [0] : [])], { pad: 0.12 })
  const [wLo, wHi] = padRange(sim.W, { pad: 0.12 })
  const wTicks = tidy(wLo, wHi, 4)
  const wy = (c: ChartCtx, v: number) => c.box.t + (1 - (v - wLo) / (wHi - wLo)) * (c.box.b - c.box.t)
  const xT = tidy(0, s.tEnd, 7)
  const na = '(not applicable)'
  const zetaText = s.supply ? 'roots real: −1/AT, −1/D' : r.floor ? na : f(r.zeta, 2)
  const periodText = s.supply || r.floor ? na : r.period === null ? 'no oscillation' : `${f(r.period, 1)} weeks`
  const first = r.first
  const second = r.second
  const firstLabel = first?.kind === 'max' ? 'Maximum inventory' : 'Minimum inventory'
  const secondLabel = second?.kind === 'min' ? 'Minimum after the maximum' : 'Maximum after the minimum'
  const secondText = r.noDisturbance ? '—' : r.overshoot && second ? `${f(second.value, 1)} at t = ${f(second.t, 2)}` : first?.kind === 'max' ? 'no undershoot' : 'no overshoot'
  return (
    <Fig id="i9-2" number="9.7" kind="Interactive" title="Tune the manager: adjustment time, delivery delay and the supply line." note="Shipments step at t = 0. The solid curve is the inventory, dotted is the target. Try raising D, lowering AT, then switch on the supply-line toggle.">
      <ControlGrid>
        <SliderField label="Adjustment time AT" value={s.AT} min={0.5} max={10} step={0.5} unit="weeks" onChange={set('AT')} format={(v) => f(v, 1)} />
        <SliderField label="Delivery delay D" value={s.D} min={0.5} max={6} step={0.5} unit="weeks" onChange={set('D')} format={(v) => f(v, 1)} />
        <SliderField label="Shipments after the step s1" value={s.s1} min={80} max={140} step={5} unit="cases/week" onChange={set('s1')} format={(v) => f(v, 0)} />
        <SliderField label="End time" value={s.tEnd} min={20} max={60} step={5} unit="weeks" onChange={set('tEnd')} format={(v) => f(v, 0)} />
      </ControlGrid>
      <ButtonRow>
        <CheckField label="count supply line" checked={s.supply} onChange={set('supply')} />
        <ResetButton onClick={() => setS(I92_DEFAULT)} />
      </ButtonRow>
      <div className="mt-4 space-y-4">
        <Panel title="Inventory S(t) (cases)">
          <ChartPlot x={[0, s.tEnd]} y={[sLo, sHi]} xTicks={xT} yTicks={tidy(sLo, sHi, 5)} yLabel="cases" height={(w) => hh(w) + 20} label={`Inventory over ${s.tEnd} weeks after shipments step from 100 to ${s.s1} cases per week, with adjustment time ${s.AT} and delivery delay ${s.D} weeks${s.supply ? ', counting the supply line' : ''}. ${first ? `${firstLabel} ${f(first.value, 1)} at ${f(first.t, 2)} weeks.` : 'No disturbance: stays at 400.'}`}>
            {(c) => (
              <g>
                <Seg c={c} a={[0, 400]} b={[s.tEnd, 400]} series="muted" dash="2 3" />
                <Curve c={c} pts={Spts} series="lib-c1" width={2.4} />
                {first ? <Pt c={c} x={first.t} y={first.value} series="lib-c1" r={5.5} /> : null}
                {first ? (
                  <HaloText x={c.sx(first.t) + 8} y={c.sy(first.value) + (first.kind === 'min' ? 18 : -9)} series="lib-c1">
                    {f(first.value, 1)}
                  </HaloText>
                ) : null}
                {second && r.overshoot ? <Pt c={c} x={second.t} y={second.value} series="lib-c1" r={5.5} open /> : null}
                {second && r.overshoot ? (
                  <HaloText x={c.sx(second.t)} y={c.sy(second.value) + (second.kind === 'max' ? -9 : 18)} anchor="middle" series="lib-c1">
                    {f(second.value, 1)}
                  </HaloText>
                ) : null}
                <HaloText x={c.box.r - 4} y={c.sy(400) - 6} anchor="end">
                  target 400
                </HaloText>
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Orders O(t), shipments (cases per week, left) and supply line W (cases, right)">
          <ChartPlot x={[0, s.tEnd]} y={[oLo, oHi]} xTicks={xT} yTicks={tidy(oLo, oHi, 5)} xLabel="Weeks" yLabel="cases / week" padRight={58} height={(w) => hh(w) + 30} label={`Orders, shipments (${s.s1} after the step) and the supply line over ${s.tEnd} weeks. ${r.floor ? 'Orders would be negative at times and are held at zero.' : 'Orders stay above zero.'}`}>
            {(c) => (
              <g>
                {r.floorSpans.map(([a, b]) => (
                  <BandRect key={a} c={c} x={[a, b]} series="lib-c4" opacity={0.18} />
                ))}
                {oLo < 0 ? <Seg c={c} a={[0, 0]} b={[s.tEnd, 0]} series="muted" width={1.2} /> : null}
                <Curve c={c} pts={[[0, 100], [0, s.s1], [s.tEnd, s.s1]]} series="lib-c4" dash="6 4" width={2} />
                <Curve c={c} pts={Opts} series="lib-c2" width={2.4} />
                <path d={Wpts.map(([x, y], i) => `${i ? 'L' : 'M'}${c.sx(x).toFixed(2)},${wy(c, y).toFixed(2)}`).join('')} className="fill-none" style={{ stroke: 'var(--lib-c3)' }} strokeWidth={2} strokeDasharray="2 4" />
                {wTicks.map((v) => (
                  <text key={v} x={c.box.r + 6} y={wy(c, v) + 4} fontSize={11} style={{ fill: 'var(--lib-c3)' }}>
                    {f(v, 0)}
                  </text>
                ))}
                <text transform={`translate(${c.box.r + 50} ${(c.box.t + c.box.b) / 2}) rotate(90)`} textAnchor="middle" fontSize={12} style={{ fill: 'var(--lib-c3)' }}>
                  supply line W (cases)
                </text>
              </g>
            )}
          </ChartPlot>
        </Panel>
      </div>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'Inventory S' },
          { swatch: lineSwatch(STROKE[1]), label: 'Orders O (after the floor at zero)' },
          { swatch: lineSwatch(STROKE[3], '6 4'), label: 'Shipments' },
          { swatch: lineSwatch(STROKE[2], '2 4'), label: 'Supply line W (right axis)' },
          { swatch: lineSwatch('stroke-ink-muted', '2 3'), label: 'target 400' },
          ...(r.floor ? [{ swatch: boxSw(3, true), label: 'orders held at zero' }] : []),
        ]}
      />
      {r.notes.map((n) => (
        <Status key={n}>{n.charAt(0).toUpperCase() + n.slice(1)}.</Status>
      ))}
      <StatGrid cols={3}>
        <Stat label="Damping ratio ζ = ½ √(AT / D)" value={zetaText} emphasis />
        <Stat label={firstLabel} value={first ? `${f(first.value, 1)} at t = ${f(first.t, 2)}` : '—'} />
        <Stat label={secondLabel} value={secondText} />
        <Stat label="Oscillation period" value={periodText} />
        {r.floor ? <Stat label="Order floor" value="order floor active" emphasis /> : null}
      </StatGrid>
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch09Visual({ id }: { id: string }): ReactNode {
  switch (id) {
    case 'f9-1':
      return <F91Fig />
    case 'f9-2':
      return <F92Fig />
    case 'i9-1':
      return <I91Fig />
    case 'f9-3':
      return <F93Fig />
    case 'f9-4':
      return <F94Fig />
    case 'f9-5':
      return <F95Fig />
    case 'i9-2':
      return <I92Fig />
    default:
      return null
  }
}
