import { useMemo, useState } from 'react'
import { ControlGrid, Legend, ResetButton, SliderField, Stat, StatGrid, Toggle, lineSwatch } from '@/components/long-form/chart-kit'
import { ButtonRow } from '@/components/library/viz-kit'
import { ChartPlot } from '@/components/library/prob-kit'
import { CheckField, ClipG, Curve, Fig, HaloText, Panel, PanelGrid, Pt, STROKE, SelectField, Seg, Status, VLine, f, sample, seriesColour, tidy } from './shared'
import { DArrow } from './diagram'
import { SiDiagram } from './si-diagram'
import { DT_CHOICES, F22_PARAMS, F23_DTS, I21_DEFAULT, closedForm, firstCrossing, halfwayClosed, runSars, sarsReadouts, type Method, type SarsParams } from './math-ch02'

const zip = (t: number[], y: number[]): [number, number][] => t.map((x, i) => [x, y[i]])
const HALF_CLOSED = Math.log(349) / 0.15

/* ───────────────────────── f2-1 ───────────────────────── */

function LegendSwatches() {
  return (
    <Legend
      items={[
        { swatch: <span className="block h-3 w-5 rounded-[2px] border-2" style={{ borderColor: 'var(--lib-c1)', background: 'color-mix(in srgb, var(--lib-c1) 14%, transparent)' }} />, label: 'box = stock' },
        {
          swatch: (
            <svg width="24" height="12" aria-hidden="true">
              <path d="M3,2 L21,10 L21,2 L3,10 Z" style={{ fill: 'var(--color-paper)', stroke: 'var(--color-ink-muted)' }} strokeWidth={2} />
            </svg>
          ),
          label: 'valve = flow',
        },
        { swatch: <span className="text-[11px] text-ink">Aa</span>, label: 'plain text = auxiliary' },
        {
          swatch: (
            <svg width="24" height="10" aria-hidden="true">
              <line x1="1" y1="5" x2="20" y2="5" style={{ stroke: 'var(--lib-c2)' }} strokeWidth={1.7} />
              <polygon points="23,5 17,2 17,8" style={{ fill: 'var(--lib-c2)' }} />
            </svg>
          ),
          label: 'thin arrow = information link',
        },
      ]}
    />
  )
}

function F21Fig() {
  return (
    <Fig id="f2-1" number="2.1" title="The SARS stock-and-flow diagram with causal polarities and its two feedback loops." evidence={['SYNTHESIS']} note="Thick pipes carry people (conserved); thin arrows carry information. R marks a loop with an even number of minus signs, B a loop with an odd number. The Contagion loop runs clockwise and the Depletion loop counterclockwise.">
      <SiDiagram variant="sars" />
      <LegendSwatches />
    </Fig>
  )
}

/* ───────────────────────── f2-2 ───────────────────────── */

const X_TICKS = [0, 20, 40, 60, 80, 100, 120]

function F22Fig() {
  const run = useMemo(() => runSars(F22_PARAMS), [])
  const I = useMemo(() => zip(run.t, run.I), [run])
  const S = useMemo(() => zip(run.t, run.S), [run])
  const IR = useMemo(() => zip(run.t, run.IR), [run])
  const peakIdx = run.IR.indexOf(Math.max(...run.IR))
  const peak: [number, number] = [run.t[peakIdx], run.IR[peakIdx]]
  return (
    <Fig id="f2-2" number="2.2" title="One simulated epidemic: cumulative cases are S-shaped and incidence is its slope." note="Top: the two stocks add up to 350 people at all times. Bottom: the Infection Rate, which is also New Reported Cases in this model, rises while many susceptible and infected people are present and falls when susceptible people run out.">
      <div className="min-w-0">
        <div className="space-y-6">
          <Panel title="People (stocks)">
            <ChartPlot x={[0, 120]} y={[0, 360]} xTicks={X_TICKS} yTicks={[0, 60, 120, 180, 240, 300, 360]} yLabel="people" height={(w) => Math.round(Math.min(340, Math.max(250, w * 0.5)))} label="Infected and susceptible people against time in days for N = 350, c = 1.5 per day, f = 0.1, one initial infected and Euler steps of 0.25 days. Infected follows an S-curve from 1 to about 350; susceptible falls from 349 to about 0. A dashed vertical line marks the closed-form half-way time 39.03 days and a dashed horizontal line N/2 = 175.">
              {(c) => (
                <g>
                  <Seg c={c} a={[0, 175]} b={[120, 175]} series="muted" dash="6 4" />
                  <HaloText x={c.box.r - 4} y={c.sy(175) - 6} anchor="end" size={12}>
                    N/2 = 175
                  </HaloText>
                  <VLine c={c} x={HALF_CLOSED} series="lib-ink" dash="6 4" width={1.25} />
                  <HaloText x={c.sx(HALF_CLOSED) + 6} y={c.sy(350) - 4} size={12}>
                    closed-form half-way time 39.03 d
                  </HaloText>
                  <Curve c={c} pts={S} series="lib-c2" />
                  <Curve c={c} pts={I} series="lib-c1" />
                </g>
              )}
            </ChartPlot>
          </Panel>
          <Panel title="Infection Rate (people per day)">
            <ChartPlot x={[0, 120]} y={[0, 15]} xTicks={X_TICKS} yTicks={[0, 5, 10, 15]} xLabel="time (days)" yLabel="people per day" height={(w) => Math.round(Math.min(280, Math.max(220, w * 0.42)))} label="Infection Rate against time in days. It rises to a peak of 13.12 people per day near day 39.5, where the infected stock is N/2, and falls back to zero. A dashed vertical line marks the closed-form half-way time 39.03 days.">
              {(c) => (
                <g>
                  <VLine c={c} x={HALF_CLOSED} series="lib-ink" dash="6 4" width={1.25} />
                  <Curve c={c} pts={IR} series="lib-c3" />
                  <Pt c={c} x={peak[0]} y={peak[1]} series="lib-c3" />
                  <DArrow pts={[[c.sx(peak[0]) + 34, c.sy(14.2)], [c.sx(peak[0]) + 6, c.sy(peak[1]) - 3]]} width={1.5} head={7} />
                  <HaloText x={c.sx(peak[0]) + 38} y={c.sy(14.2) + 4} size={12}>
                    incidence peaks when I = N/2
                  </HaloText>
                </g>
              )}
            </ChartPlot>
          </Panel>
        </div>
      </div>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'Population Infected I(t)' },
          { swatch: lineSwatch(STROKE[1]), label: 'Population Susceptible S(t)' },
          { swatch: lineSwatch(STROKE[2]), label: 'Infection Rate c f S I / N' },
          { swatch: lineSwatch('stroke-ink', '6 4'), label: 'closed-form half-way time ln(349) / 0.15 = 39.03 days' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f2-3 ───────────────────────── */

const F23_COL = ['lib-c1', 'lib-c2', 'lib-c3', 'lib-c4'] as const

function F23Fig() {
  const runs = useMemo(() => F23_DTS.map((dt) => runSars({ ...F22_PARAMS, dt })), [])
  const rk4 = useMemo(() => runSars({ ...F22_PARAMS, dt: 5, method: 'rk4' }), [])
  const exact = useMemo(() => sample((t) => closedForm(350, 1, 0.15, t), 0, 120, 240), [])
  const rows = useMemo(
    () => [
      { name: 'Closed form', v: HALF_CLOSED },
      ...F23_DTS.slice(0, 3).map((dt, i) => ({ name: `Euler, dt = ${dt}`, v: firstCrossing(runs[i].t, runs[i].I, 175) })),
      { name: 'RK4, dt = 5', v: firstCrossing(rk4.t, rk4.I, 175) },
    ],
    [runs, rk4],
  )
  const last = runs[3].t.length - 1
  const end10 = { I: runs[3].I[last], S: runs[3].S[last] }
  return (
    <Fig id="f2-3" number="2.3" title="A larger time step delays the epidemic, and a very large one makes the stock leave its physical range." note="The same model is integrated with different time steps. The unit of time is the day in every curve; only the step changes. A smaller step brings Euler towards the closed-form curve.">
      <ChartPlot x={[0, 120]} y={[-5, 360]} xTicks={X_TICKS} yTicks={[0, 50, 100, 150, 200, 250, 300, 350]} xLabel="time (days)" yLabel="Infected, people" height={(w) => Math.round(Math.min(400, Math.max(300, w * 0.62)))} label="Population infected against time for the closed form and four Euler time steps (0.25, 1, 5 and 10 days) and RK4 at step 5. Larger Euler steps reach half the population later: 39.03 days exactly, 39.59, 41.24 and 49.49 for steps 0.25, 1 and 5. With step 10 the infected stock overshoots to 350.78 at day 120 and the susceptible stock is −0.78, which is impossible.">
        {(c) => (
          <g>
            <Seg c={c} a={[0, 350]} b={[120, 350]} series="muted" dash="2 3" />
            <ClipG c={c}>
              <Curve c={c} pts={exact} series="lib-ink" width={2.5} />
              <Curve c={c} pts={zip(rk4.t, rk4.I)} series="muted" dash="2 4" width={2.5} />
              {runs.map((r, i) => (
                <g key={i}>
                  <Curve c={c} pts={zip(r.t, r.I)} series={F23_COL[i]} width={2} />
                  {i >= 2
                    ? r.t.map((t, k) => (
                        <circle key={k} cx={c.sx(t)} cy={c.sy(r.I[k])} r={2.8} style={{ fill: seriesColour(F23_COL[i]) }} />
                      ))
                    : null}
                </g>
              ))}
            </ClipG>
            <Pt c={c} x={120} y={end10.I} series="lib-c4" r={5} />
            <Seg c={c} a={[120, end10.I]} b={[104, 300]} series="lib-c4" width={1.25} />
            <HaloText x={c.sx(104)} y={c.sy(300) + 14} anchor="end" size={12} series="lib-c4">
              S &lt; 0: more people moved
            </HaloText>
            <HaloText x={c.sx(104)} y={c.sy(300) + 28} anchor="end" size={12} series="lib-c4">
              than existed (S = {f(end10.S, 2)})
            </HaloText>
          </g>
        )}
      </ChartPlot>
      <Legend
        items={[
          { swatch: lineSwatch('stroke-ink'), label: 'closed form' },
          { swatch: lineSwatch(STROKE[0]), label: 'Euler dt = 0.25' },
          { swatch: lineSwatch(STROKE[1]), label: 'Euler dt = 1' },
          { swatch: lineSwatch(STROKE[2]), label: 'Euler dt = 5' },
          { swatch: lineSwatch(STROKE[3]), label: 'Euler dt = 10' },
          { swatch: lineSwatch('stroke-ink-muted', '2 4'), label: 'RK4 dt = 5 (on the closed form)' },
        ]}
      />
      <div className="mt-4 overflow-x-auto">
        <table className="border-collapse font-mono text-sm text-ink">
          <caption className="label-mono pb-1 text-left text-ink-muted">Days until I reaches 175 (half of N)</caption>
          <tbody>
            {rows.map((r) => (
              <tr key={r.name} className="border-b border-line">
                <td className="py-1 pr-6">{r.name}</td>
                <td className="py-1 text-right">{f(r.v, 2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Fig>
  )
}

/* ───────────────────────── i2-1 ───────────────────────── */

function I21Fig() {
  const [p, setP] = useState<SarsParams>(I21_DEFAULT)
  const set = <K extends keyof SarsParams>(k: K) => (v: SarsParams[K]) => setP((s) => ({ ...s, [k]: v }))
  const run = useMemo(() => runSars(p), [p])
  const r = useMemo(() => sarsReadouts(p, run), [p, run])
  const blown = run.blowUpAt !== null
  const noSeed = p.I0 === 0
  const exactOk = !noSeed && p.I0 < p.N && Math.abs(run.S0 + p.I0 - p.N) < 1e-9
  const beta = run.beta
  const exact = useMemo(() => (exactOk ? sample((t) => closedForm(p.N, p.I0, beta, t), 0, 120, 240) : null), [exactOk, p.N, p.I0, beta])
  const I = useMemo(() => zip(run.t, run.I), [run])
  const S = useMemo(() => zip(run.t, run.S), [run])
  const IR = useMemo(() => zip(run.t, run.IR), [run])
  const yMax = Math.max(360, Math.ceil(Math.max(p.N, ...run.I, ...run.S) / 60) * 60)
  const yMin = Math.min(0, Math.floor(Math.min(...run.S, ...run.I) / 20) * 20)
  const irMax = Math.max(15, Math.ceil(r.peakIR / 5) * 5)
  const reset = () => setP(I21_DEFAULT)
  const half = noSeed ? null : r.halfway
  const lateDay = (t: number) => f(t, 2)
  const closedHalf = noSeed ? null : halfwayClosed(p.N, p.I0, beta)
  return (
    <Fig id="i2-1" number="2.4" kind="Interactive" title="Run the SARS model yourself: change the parameters, initial condition and integration method." note="The model is the two-stock SARS model of this chapter, integrated by the chosen method. The closed-form curve is exact only when the initialization is corrected. Compare the default Euler run with RK4 at dt = 5 and with the corrected-initialization toggle off.">
      <ControlGrid>
        <SliderField label="Contact frequency c" value={p.c} min={0.1} max={5} step={0.05} unit="1/day" onChange={set('c')} format={(v) => f(v, 2)} />
        <SliderField label="Infectivity f" value={p.f} min={0.01} max={1} step={0.01} onChange={set('f')} format={(v) => f(v, 2)} />
        <SliderField label="Total population N" value={p.N} min={50} max={1000} step={10} unit="people" onChange={set('N')} format={(v) => f(v, 0)} />
        <SliderField label="Initial infected I0" value={p.I0} min={0} max={50} step={1} unit="people" onChange={set('I0')} format={(v) => f(v, 0)} />
        <SelectField label="Time step dt (days)" value={String(p.dt)} onChange={(v) => set('dt')(Number(v))} options={DT_CHOICES.map((d) => ({ value: String(d), label: `${d} days` }))} />
        <Toggle label="Method" value={p.method} onChange={(v) => set('method')(v as Method)} options={[{ value: 'euler', label: 'Euler' }, { value: 'rk4', label: 'RK4' }]} />
      </ControlGrid>
      <ButtonRow>
        <CheckField label="correct initial susceptible (S0 = N − I0)" checked={p.correct} onChange={set('correct')} />
        <ResetButton onClick={reset} />
      </ButtonRow>
      <div className="mt-4">
        <PanelGrid cols={2}>
          <Panel title="Stocks (people)">
            <ChartPlot x={[0, 120]} y={[yMin, yMax]} xTicks={X_TICKS} yTicks={tidy(yMin, yMax, 6)} xLabel="time (days)" yLabel="people" height={(w) => Math.round(Math.min(340, Math.max(260, w * 0.62)))} label={`Infected and susceptible people against time over 120 days. At day 120, infected ${f(r.I120, 3)} and susceptible ${f(r.S120, 3)}.${exact ? ' The dashed black line is the closed form.' : ''}`}>
              {(c) => (
                <g>
                  <Seg c={c} a={[0, p.N]} b={[120, p.N]} series="muted" dash="2 3" />
                  <ClipG c={c}>
                    {exact ? <Curve c={c} pts={exact} series="lib-ink" dash="7 5" width={2} /> : null}
                    <Curve c={c} pts={S} series="lib-c2" />
                    <Curve c={c} pts={I} series="lib-c1" />
                  </ClipG>
                </g>
              )}
            </ChartPlot>
          </Panel>
          <Panel title="Infection Rate (people per day)">
            <ChartPlot x={[0, 120]} y={[0, irMax]} xTicks={X_TICKS} yTicks={tidy(0, irMax, 5)} xLabel="time (days)" yLabel="people per day" height={(w) => Math.round(Math.min(340, Math.max(260, w * 0.62)))} label={`Infection Rate against time. Peak ${f(r.peakIR, 2)} people per day.${half !== null ? ` Half-way time ${f(half, 2)} days.` : ''}`}>
              {(c) => (
                <g>
                  {half !== null ? <VLine c={c} x={half} series="lib-ink" dash="6 4" width={1.25} /> : null}
                  <Curve c={c} pts={IR} series="lib-c3" />
                  {half !== null ? (
                    <HaloText x={c.sx(half) + 5} y={c.box.t + 14} size={12}>
                      I = N/2 at day {lateDay(half)}
                    </HaloText>
                  ) : null}
                </g>
              )}
            </ChartPlot>
          </Panel>
        </PanelGrid>
      </div>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'Infected I(t)' },
          { swatch: lineSwatch(STROKE[1]), label: 'Susceptible S(t)' },
          ...(exact ? [{ swatch: lineSwatch('stroke-ink', '7 5'), label: 'closed form' }] : []),
          { swatch: lineSwatch(STROKE[2]), label: 'Infection Rate' },
        ]}
      />
      {noSeed ? <Status>No epidemic: nothing to multiply (infection rate stays 0).</Status> : null}
      {blown ? <Status>Numerical blow-up at day {f((run.blowUpAt ?? 0) * p.dt, 2)}: the run stops there and only the finite part is plotted.</Status> : null}
      {!blown && r.negative ? (
        <Status>
          {p.method === 'euler' ? 'Euler' : 'RK4'} overshoot: S &lt; 0 at day {f(r.negative.t, 2)} ({f(r.negative.S, 3)}).
        </Status>
      ) : null}
      {r.betaDt > 2 ? <Status>Warning: time step too large compared with 1/β.</Status> : null}
      <StatGrid cols={3}>
        <Stat label="I(120)" value={blown ? '—' : f(r.I120, 3)} sub="people" emphasis />
        <Stat label="S(120)" value={blown ? '—' : f(r.S120, 3)} sub="people" />
        <Stat
          label="S + I at day 120"
          value={
            blown ? (
              '—'
            ) : (
              <span className={r.conserved ? '' : 'text-accent'}>
                {f(r.total, 3)}
                {r.conserved ? '' : ' — population not conserved: check initial values'}
              </span>
            )
          }
        />
        <Stat label="First time I reaches N/2" value={noSeed ? '—' : blown ? '—' : half === null ? 'not reached by day 120' : `${f(half, 2)} days`} />
        <Stat label="Peak incidence" value={`${f(r.peakIR, 2)} people/day`} />
        <Stat label="Closed-form half-way time" value={closedHalf === null ? '—' : `${f(closedHalf, 2)} days`} sub="ln((N − I0) / I0) / (c f)" />
        <Stat label="β = c f" value={`${f(beta, 3)} per day`} />
        <Stat label="Time-step ratio β dt" value={f(r.betaDt, 2)} />
      </StatGrid>
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch02Visual({ id }: { id: string }) {
  switch (id) {
    case 'f2-1':
      return <F21Fig />
    case 'f2-2':
      return <F22Fig />
    case 'f2-3':
      return <F23Fig />
    case 'i2-1':
      return <I21Fig />
    default:
      return null
  }
}
