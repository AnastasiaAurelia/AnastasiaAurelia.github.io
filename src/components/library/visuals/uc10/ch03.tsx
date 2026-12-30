import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, Legend, ResetButton, SliderField, Stat, StatGrid, lineSwatch } from '@/components/long-form/chart-kit'
import { ButtonRow } from '@/components/library/viz-kit'
import { ChartPlot, type ChartCtx } from '@/components/library/prob-kit'
import { BandRect, CheckField, ClipG, Curve, Fig, HaloText, Panel, PanelGrid, Pt, STROKE, Seg, Status, VLine, boxSw, decimate, f, RangeGuard, sample, seriesColour, tidy } from './shared'
import { SiDiagram } from './si-diagram'
import { F33_PARAMS, F34_DS, F34_R0, I31_DEFAULT, I32_DEFAULT, N_POP, atDay, attackRate, finalFraction, finalMap, i31, i32, iterate, pathI, peakOf, runSir, siInfected, type I32State } from './math-ch03'

const zip = (t: number[], y: number[]): [number, number][] => t.map((x, i) => [x, y[i]])
const COL = ['lib-c1', 'lib-c2', 'lib-c3', 'lib-c4'] as const

/* ───────────────────────── f3-1, f3-2 ───────────────────────── */

function F31Fig() {
  return (
    <Fig id="f3-1" number="3.1" title="The SI model has one reinforcing and one balancing loop, both through the infection flow." evidence={['SYNTHESIS', 'FORMAL MODEL']} note="Boxes are stocks, valves are flows, other labels are variables, arrows are causal links with polarity. R1 reinforces infection, B1 uses up the susceptible people. The arrow around each loop label flows the same way as the loop.">
      <SiDiagram variant="si" />
      <div className="mt-4 overflow-x-auto">
        <table className="border-collapse text-sm text-ink">
          <caption className="label-mono pb-1 text-left text-ink-muted">Counting negative links</caption>
          <thead>
            <tr className="border-b border-line-strong text-left">
              <th className="py-1 pr-5 font-normal">Loop</th>
              <th className="py-1 pr-5 font-normal">Negative links</th>
              <th className="py-1 font-normal">Polarity</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-line">
              <td className="py-1 pr-5 font-semibold" style={{ color: 'var(--lib-c2)' }}>
                R1 Contagion
              </td>
              <td className="py-1 pr-5">0</td>
              <td className="py-1">reinforcing</td>
            </tr>
            <tr>
              <td className="py-1 pr-5 font-semibold" style={{ color: 'var(--lib-c4)' }}>
                B1 Depletion
              </td>
              <td className="py-1 pr-5">1</td>
              <td className="py-1">balancing</td>
            </tr>
          </tbody>
        </table>
      </div>
    </Fig>
  )
}

function F32Fig() {
  return (
    <Fig id="f3-2" number="3.2" title="Adding a Recovered stock and a Recovery Rate creates a third loop, B2, that drains the infected stock." evidence={['SYNTHESIS', 'FORMAL MODEL']} note="The dashed box is the SI model of Figure 3.1. The new stock, flow, variable and loop B2 turn it into the SIR model. Average Duration has no incoming arrow, so it belongs to no loop.">
      <SiDiagram variant="sir" />
      <ul className="mt-4 grid grid-cols-1 gap-x-8 gap-y-1 font-mono text-sm text-ink @min-[30rem]:grid-cols-2">
        <li>Infection Rate = c f S I / N</li>
        <li>Recovery Rate = I / D</li>
        <li>dS/dt = −Infection Rate</li>
        <li>dI/dt = Infection Rate − Recovery Rate</li>
        <li>dR/dt = Recovery Rate</li>
        <li>S + I + R = N</li>
      </ul>
    </Fig>
  )
}

/* ───────────────────────── f3-3 ───────────────────────── */

function F33Fig() {
  const run = useMemo(() => runSir(F33_PARAMS), [])
  const pk = useMemo(() => peakOf(run), [run])
  const si = useMemo(() => sample((t) => siInfected(t), 0, 200, 240), [])
  const I = useMemo(() => zip(run.t, run.I), [run])
  const S = useMemo(() => zip(run.t, run.S), [run])
  const IR = useMemo(() => zip(run.t, run.IR), [run])
  const RR = useMemo(() => zip(run.t, run.RR), [run])
  const ticks = [0, 20, 40, 60, 80, 100, 120, 140, 160, 180, 200]
  const sInf = atDay(run, run.S, 200)
  return (
    <Fig id="f3-3" number="3.3" title="With recovery the infected stock rises and falls; without it, it climbs to the whole population and stays." note="Top: the infected stock with recovery (solid) and without (dashed); the grey curve is the SIR susceptible stock. Bottom: the two flows into and out of the infected stock; the stock peaks where they cross. Parameters: c = 1.5 per day, f = 0.1, D = 14 days, N = 350, one initial infected person.">
      <div className="space-y-6">
        <Panel title="Stocks (people)">
          <ChartPlot x={[0, 200]} y={[0, 350]} xTicks={ticks} yTicks={[0, 50, 100, 150, 200, 250, 300, 350]} yLabel="people" height={(w) => Math.round(Math.min(340, Math.max(260, w * 0.5)))} label="Infected people against time over 200 days. Without recovery (dashed) the infected stock climbs to 350. With recovery (solid) it peaks at about 60 people on day 74 and falls toward 0. The susceptible stock falls from 349 and levels off at about 62: 62 people are never infected.">
            {(c) => (
              <g>
                <VLine c={c} x={pk.day} series="muted" dash="2 3" />
                <Curve c={c} pts={si} series="lib-c1" dash="7 5" />
                <Curve c={c} pts={S} series="lib-c3" />
                <Curve c={c} pts={I} series="lib-c2" />
                <Pt c={c} x={pk.day} y={pk.value} series="lib-c2" r={5} />
                <HaloText x={c.sx(pk.day) + 8} y={c.sy(pk.value) - 10} size={12} series="lib-c2">
                  peak about 60 people, day 74
                </HaloText>
                <HaloText x={c.box.r - 4} y={c.sy(sInf) + 18} anchor="end" size={12} series="lib-c3">
                  62 people never infected
                </HaloText>
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Flows (people per day)">
          <ChartPlot x={[0, 200]} y={[0, 6]} xTicks={ticks} yTicks={[0, 1, 2, 3, 4, 5, 6]} xLabel="time (days)" yLabel="people per day" height={(w) => Math.round(Math.min(300, Math.max(230, w * 0.42)))} label="Infection Rate and Recovery Rate against time. The infection rate rises to about 4.9 people per day at day 60 and then falls; the recovery rate is lower until the curves cross at about day 74, the day the infected stock peaks. Before day 40 the reinforcing loop R1 dominates; after day 74 the balancing loops B1 and B2 dominate.">
            {(c) => (
              <g>
                <BandRect c={c} x={[0, 40]} series="lib-c2" opacity={0.1} />
                <BandRect c={c} x={[pk.day, 200]} series="lib-c4" opacity={0.1} />
                <VLine c={c} x={pk.day} series="muted" dash="2 3" />
                <Curve c={c} pts={IR} series="lib-c1" />
                <Curve c={c} pts={RR} series="lib-c4" />
                <HaloText x={c.sx(2)} y={c.box.t + 14} size={12} series="lib-c2">
                  R1 dominates
                </HaloText>
                <HaloText x={c.box.r - 4} y={c.box.t + 14} anchor="end" size={12} series="lib-c4">
                  B1 and B2 dominate
                </HaloText>
              </g>
            )}
          </ChartPlot>
        </Panel>
      </div>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[1]), label: 'Infected, with recovery (SIR)' },
          { swatch: lineSwatch(STROKE[0], '7 5'), label: 'Infected, no recovery (SI)' },
          { swatch: lineSwatch(STROKE[2]), label: 'Susceptible (SIR)' },
          { swatch: lineSwatch(STROKE[0]), label: 'Infection Rate' },
          { swatch: lineSwatch(STROKE[3]), label: 'Recovery Rate' },
          { swatch: boxSw(1, true), label: 'R1 dominates (t < 40)' },
          { swatch: boxSw(3, true), label: 'B1 and B2 dominate (t > 74)' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f3-4 ───────────────────────── */

/** A small filled arrow head on a pixel polyline, at fraction `at` of its points, pointing along the path (towards decreasing S). */
function PathArrow({ c, pts, at, series }: { c: ChartCtx; pts: [number, number][]; at: number; series: (typeof COL)[number] }) {
  const k = Math.max(1, Math.min(pts.length - 1, Math.round(at * (pts.length - 1))))
  const [x0, y0] = [c.sx(pts[k - 1][0]), c.sy(pts[k - 1][1])]
  const [x1, y1] = [c.sx(pts[k][0]), c.sy(pts[k][1])]
  // path runs from S0 downwards, i.e. leftwards: the head points from point k to point k+1 direction
  const dx = x1 - x0
  const dy = y1 - y0
  const len = Math.hypot(dx, dy) || 1
  const ux = dx / len
  const uy = dy / len
  const s = 9
  const tip = [x1, y1]
  const b = [x1 - ux * s, y1 - uy * s]
  return <polygon points={`${tip} ${b[0] - uy * s * 0.45},${b[1] + ux * s * 0.45} ${b[0] + uy * s * 0.45},${b[1] - ux * s * 0.45}`} style={{ fill: seriesColour(series) }} />
}

function F34Fig() {
  const curves = useMemo(
    () =>
      F34_DS.map((D) => {
        const R0 = F34_R0(D)
        const sInf = N_POP * finalFraction(R0, (N_POP - 1) / N_POP)
        const pts = sample((S) => Math.max(0, pathI(S, R0)), 349, sInf, 300)
        return { D, R0, sInf, pts, peakS: N_POP / R0, peakI: pathI(N_POP / R0, R0) }
      }),
    [],
  )
  return (
    <Fig id="f3-4" number="3.4" title="In the (S, I) plane each epidemic follows a curve that peaks at S = N/R0 and ends at S above zero." note="Time does not appear. Each state moves left along its curve because susceptibles only decrease. The peak is where the curve crosses S = N/R0; the epidemic stops where the curve meets I = 0, at S above 0.">
      <ChartPlot x={[0, 350]} y={[0, 120]} xTicks={(w) => (w < 400 ? [0, 100, 200, 300] : [0, 50, 100, 150, 200, 250, 300, 350])} yTicks={[0, 20, 40, 60, 80, 100, 120]} xLabel="susceptible people S" yLabel="infected people I" height={(w) => Math.round(Math.min(400, Math.max(300, w * 0.62)))} label="Phase plane of susceptible against infected people for three durations of infectivity, D = 7, 14 and 21 days, with R0 = 1.05, 2.1 and 3.15. Each path starts at (349, 1) on the right and moves left. The peaks are at S = N/R0: (333.3, 1.36), (166.7, 60.15) and (111.1, 111.72). The paths end on the horizontal axis at S = 304.2, 62.0 and 17.5.">
        {(c) => (
          <g>
            {curves.map((k, i) => (
              <g key={k.D}>
                <VLine c={c} x={k.peakS} series={COL[i]} dash="2 4" width={1.25} />
                <Curve c={c} pts={k.pts} series={COL[i]} width={2.25} />
                <PathArrow c={c} pts={k.pts} at={0.5} series={COL[i]} />
                <Pt c={c} x={k.peakS} y={k.peakI} series={COL[i]} r={4.5} />
                <Pt c={c} x={k.sInf} y={0} series={COL[i]} r={5} open />
                <HaloText x={c.sx(k.sInf)} y={c.sy(0) - 10} anchor="middle" size={12} series={COL[i]}>
                  {f(k.sInf, 1)}
                </HaloText>
              </g>
            ))}
            <Seg c={c} a={[349, 1]} b={[349, 104]} series="muted" dash="2 3" />
            <HaloText x={c.sx(349) - 5} y={c.box.t + 14} anchor="end" size={12}>
              start (349, 1)
            </HaloText>
            <HaloText x={c.sx(curves[1].peakS) + 8} y={c.sy(curves[1].peakI) - 8} size={12} series="lib-c2">
              peak at S = N/R0
            </HaloText>
          </g>
        )}
      </ChartPlot>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'D = 7 days, R0 = 1.05' },
          { swatch: lineSwatch(STROKE[1]), label: 'D = 14 days, R0 = 2.1' },
          { swatch: lineSwatch(STROKE[2]), label: 'D = 21 days, R0 = 3.15' },
          { swatch: lineSwatch('stroke-ink-muted', '2 4'), label: 'S = N/R0: 333.3, 166.7, 111.1' },
          { swatch: <span className="block h-3 w-3 rounded-full bg-ink-muted" />, label: 'peak (filled)' },
          { swatch: <span className="block h-3 w-3 rounded-full border-2 border-ink-muted bg-paper" />, label: 'final size S∞ (open)' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f3-5 ───────────────────────── */

function F35Fig() {
  const runs = useMemo(() => F34_DS.map((D) => runSir({ c: 1.5, f: 0.1, D, I0: 1, T: 200, dt: 0.05, method: 'rk4' })), [])
  const peaks = useMemo(() => runs.map(peakOf), [runs])
  const attack = useMemo(() => {
    const pts: [number, number][] = []
    const start = 1 / 0.15
    for (let k = 0; k <= 240; k++) {
      const D = start + 0.0005 + ((30 - start - 0.0005) * k) / 240
      const a = attackRate(D)
      if (a !== null) pts.push([D, a])
    }
    return pts
  }, [])
  const dots = F34_DS.map((D) => [D, attackRate(D)!] as [number, number])
  return (
    <Fig id="f3-5" number="3.6" title="Longer infectious periods make the epidemic larger and earlier." note="Left: infected stock for three durations, all else equal. Right: share of the population ever infected as a function of D. The S-curve of the SI model is the limit D to infinity.">
      <PanelGrid cols={2}>
        <Panel title="Infected people over time">
          <ChartPlot x={[0, 200]} y={[0, 120]} xTicks={(w) => (w < 360 ? [0, 50, 100, 150, 200] : [0, 20, 40, 60, 80, 100, 120, 140, 160, 180, 200])} yTicks={[0, 20, 40, 60, 80, 100, 120]} xLabel="time (days)" yLabel="infected people" height={(w) => Math.round(Math.min(360, Math.max(270, w * 0.75)))} label="Infected people against time for D = 7, 14 and 21 days. The peaks are 1.36 on day 87.2, 60.15 on day 74.1 and 111.72 on day 65.4: longer durations give larger, earlier epidemics.">
            {(c) => (
              <g>
                {runs.map((r, i) => (
                  <g key={i}>
                    <Curve c={c} pts={decimate(zip(r.t, r.I), 500)} series={COL[i]} />
                    <Pt c={c} x={peaks[i].day} y={peaks[i].value} series={COL[i]} r={4.5} />
                  </g>
                ))}
                <HaloText x={c.sx(peaks[2].day) + 8} y={c.sy(peaks[2].value) + 4} size={12} series="lib-c3">
                  111.72, day 65.4
                </HaloText>
                <HaloText x={c.sx(peaks[1].day) + 8} y={c.sy(peaks[1].value) - 6} size={12} series="lib-c2">
                  60.15, day 74.1
                </HaloText>
                <HaloText x={c.sx(peaks[0].day) + 4} y={c.sy(peaks[0].value) - 12} size={12} series="lib-c1">
                  1.36, day 87.2
                </HaloText>
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Share ever infected against D">
          <ChartPlot x={[0, 30]} y={[0, 1]} xTicks={[0, 5, 10, 15, 20, 25, 30]} yTicks={[0, 0.2, 0.4, 0.6, 0.8, 1]} yFormat={(v) => v.toFixed(1)} xLabel="duration of infectivity D (days)" yLabel="attack rate" height={(w) => Math.round(Math.min(360, Math.max(270, w * 0.75)))} label="Attack rate against the duration of infectivity D. Below the threshold D = 6.67 days (R0 = 1) there is no epidemic; above it the attack rate rises steeply: 0.131 at D = 7, 0.823 at D = 14 and 0.950 at D = 21, approaching 1, the SI model's everybody.">
            {(c) => (
              <g>
                <Seg c={c} a={[0, 1]} b={[30, 1]} series="muted" dash="6 4" opacity={0.7} />
                <HaloText x={c.box.r - 4} y={c.sy(1) + 15} anchor="end" size={11.5}>
                  SI model: everybody
                </HaloText>
                <VLine c={c} x={1 / 0.15} series="muted" dash="2 3" />
                <HaloText x={c.sx(1 / 0.15) + 5} y={c.sy(0.55)} size={11.5}>
                  threshold,
                </HaloText>
                <HaloText x={c.sx(1 / 0.15) + 5} y={c.sy(0.55) + 14} size={11.5}>
                  R0 = 1
                </HaloText>
                <Seg c={c} a={[0, 1 / 350]} b={[1 / 0.15, 1 / 350]} series="lib-ink" dash="5 4" width={2} />
                <HaloText x={c.sx(0.4)} y={c.sy(0) - 9} size={11.5}>
                  no epidemic
                </HaloText>
                <ClipG c={c}>
                  <Curve c={c} pts={attack} series="lib-ink" width={2.25} />
                </ClipG>
                {dots.map(([x, y], i) => (
                  <g key={x}>
                    <Pt c={c} x={x} y={y} series={COL[i]} r={5} />
                    <HaloText x={c.sx(x) + 8} y={c.sy(y) + (i === 0 ? 14 : 16)} size={12} series={COL[i]}>
                      {y.toFixed(3)}
                    </HaloText>
                  </g>
                ))}
              </g>
            )}
          </ChartPlot>
        </Panel>
      </PanelGrid>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'D = 7 days' },
          { swatch: lineSwatch(STROKE[1]), label: 'D = 14 days' },
          { swatch: lineSwatch(STROKE[2]), label: 'D = 21 days' },
          { swatch: lineSwatch('stroke-ink', '5 4'), label: 'D ≤ 6.67: no epidemic, infected stock falls from the start' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i3-1 ───────────────────────── */

function I31Fig() {
  const [R0, setR0] = useState(I31_DEFAULT.R0)
  const [I0, setI0] = useState(I31_DEFAULT.I0)
  const [start, setStart] = useState(I31_DEFAULT.start)
  const [count, setCount] = useState(I31_DEFAULT.count)
  const r = useMemo(() => i31(R0, I0), [R0, I0])
  const it = useMemo(() => iterate(R0, r.s0, start, count), [R0, r.s0, start, count])
  const curve = useMemo(() => sample((x) => finalMap(x, R0, r.s0), 0, 1, 160), [R0, r.s0])
  const stairs = useMemo(() => {
    const pts: [number, number][] = [[start, 0], [start, finalMap(start, R0, r.s0)]]
    for (let i = 0; i < it.xs.length - 1; i++) {
      pts.push([it.xs[i + 1], it.xs[i + 1]])
      pts.push([it.xs[i + 1], finalMap(it.xs[i + 1], R0, r.s0)])
    }
    return pts
  }, [it, start, R0, r.s0])
  const reset = () => {
    setR0(I31_DEFAULT.R0)
    setI0(I31_DEFAULT.I0)
    setStart(I31_DEFAULT.start)
    setCount(I31_DEFAULT.count)
  }
  return (
    <Fig id="i3-1" number="3.5" kind="Interactive" title="Solve the final-size equation by repeated substitution and see where the epidemic ends." note="The staircase shows the substitution x to s0 exp(−R0 (1 − x)). Where the curve crosses the line the epidemic ends. For R0 just above 1 the curve is nearly tangent to the line and the staircase creeps.">
      <ControlGrid>
        <SliderField label="Basic reproduction number R0" value={R0} min={0.5} max={6} step={0.05} onChange={setR0} format={(v) => f(v, 2)} />
        <SliderField label="Initial infected I0" value={I0} min={0.01} max={20} step={0.01} unit="people" onChange={setI0} format={(v) => f(v, 2)} />
        <SliderField label="Start value of x" value={start} min={0.05} max={0.95} step={0.05} onChange={setStart} format={(v) => f(v, 2)} />
        <SliderField label="Iteration count" value={count} min={1} max={40} step={1} onChange={setCount} format={(v) => f(v, 0)} />
      </ControlGrid>
      <ButtonRow>
        <ResetButton onClick={reset} />
      </ButtonRow>
      <div className="mt-4 mx-auto max-w-[32rem]">
        <ChartPlot x={[0, 1]} y={[0, 1]} xTicks={[0, 0.2, 0.4, 0.6, 0.8, 1]} yTicks={[0.2, 0.4, 0.6, 0.8, 1]} xFormat={(v) => v.toFixed(1)} yFormat={(v) => v.toFixed(1)} xLabel="x (fraction still susceptible)" yLabel="y" height={(w) => Math.round(Math.min(440, Math.max(280, w * 0.9)))} label={`Cobweb plot of repeated substitution x to s0 exp(−R0 (1 − x)) with R0 = ${R0} and I0 = ${I0}. ${r.epidemic ? `The staircase converges to the fixed point x = ${r.x.toFixed(5)}.` : 'R0 times s0 is at most 1: no epidemic.'}`}>
          {(c) => (
            <g>
              <Seg c={c} a={[0, 0]} b={[1, 1]} series="lib-c4" width={2} />
              <Curve c={c} pts={curve} series="lib-c1" width={2.25} />
              <Curve c={c} pts={stairs} series="lib-ink" width={1.5} opacity={0.85} />
              <Pt c={c} x={start} y={0} series="lib-ink" r={4} open />
              {r.epidemic ? <Pt c={c} x={r.x} y={r.x} series="lib-c2" r={5.5} /> : null}
            </g>
          )}
        </ChartPlot>
      </div>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[3]), label: 'y = x' },
          { swatch: lineSwatch(STROKE[0]), label: 'y = s0 exp(−R0 (1 − x))' },
          { swatch: lineSwatch('stroke-ink'), label: 'the substitution staircase' },
          { swatch: <span className="block h-3 w-3 rounded-full bg-[var(--lib-c2)]" />, label: 'fixed point' },
        ]}
      />
      {!r.epidemic ? <Status>R0 × s0 is at most 1: no epidemic, the infected stock only falls.</Status> : null}
      <StatGrid cols={3}>
        <Stat label="Fixed point x" value={r.epidemic ? f(r.x, 5) : '—'} emphasis />
        <Stat label="People never infected N x" value={r.epidemic ? f(r.never, 1) : '—'} />
        <Stat label="Attack rate 1 − x" value={r.epidemic ? `${f(100 * r.attack, 1)} percent` : `only the initial infected (${f(100 * r.attack, 1)} percent)`} />
        <Stat label="Peak infected, at S = N/R0" value={f(r.peak, 1)} sub="I0 + S0 − N/R0 + (N/R0) ln(N / (R0 S0))" />
        <Stat label="Iterations until successive values differ by < 1e-6" value={!r.epidemic ? '—' : it.used === null ? `not converged after ${count} steps` : f(it.used, 0)} />
      </StatGrid>
    </Fig>
  )
}

/* ───────────────────────── i3-2 ───────────────────────── */

function I32Fig() {
  const [s, setS] = useState<I32State>(I32_DEFAULT)
  const set = <K extends keyof I32State>(k: K) => (v: I32State[K]) => setS((cur) => ({ ...cur, [k]: v }))
  const r = useMemo(() => i32(s), [s])
  const T = s.horizon
  const run = r.run
  const S = useMemo(() => decimate(zip(run.t, run.S), 600), [run])
  const I = useMemo(() => decimate(zip(run.t, run.I), 600), [run])
  const R = useMemo(() => decimate(zip(run.t, run.R), 600), [run])
  const IR = useMemo(() => decimate(zip(run.t, run.IR), 600), [run])
  const RR = useMemo(() => decimate(zip(run.t, run.RR), 600), [run])
  // time spans where I is rising / falling (strip under the left plot)
  const spans = useMemo(() => {
    const out: { a: number; b: number; up: boolean }[] = []
    let from = 0
    for (let k = 1; k < run.t.length; k++) {
      if (r.rising[k] !== r.rising[from] || k === run.t.length - 1) {
        out.push({ a: run.t[from], b: run.t[k], up: r.rising[from] })
        from = k
      }
    }
    return out
  }, [run, r.rising])
  const flowMax = Math.max(1, ...run.IR, ...(s.noRecovery ? [] : run.RR))
  const yMax = Math.ceil(flowMax)
  const showPeak = r.state === 'normal' && !s.noRecovery
  const ticks = T <= 100 ? [0, 20, 40, 60, 80, 100].filter((t) => t <= T) : tidy(0, T, 6)
  const noSeed = r.state === 'noSeed'
  const rx = (name: string, min: number, max: number, node: ReactNode) => (
    <RangeGuard name={name} min={min} max={max}>
      {node}
    </RangeGuard>
  )
  return (
    <Fig id="i3-2" number="3.7" kind="Interactive" title="Run the SI and SIR models and watch the loops trade dominance." note="Left: the three stocks. Right: the two flows around the infected stock; I peaks where they cross. In SI mode, recovery is switched off and I climbs to N.">
      <ControlGrid>
        {rx('Contact frequency c', 0, 5, <SliderField label="Contact frequency c (people met per person)" value={s.c} min={0} max={5} step={0.05} unit="per day" onChange={set('c')} format={(v) => f(v, 2)} />)}
        {rx('Infectivity f', 0, 1, <SliderField label="Infectivity f" value={s.f} min={0} max={1} step={0.01} onChange={set('f')} format={(v) => f(v, 2)} />)}
        {rx('Duration D', 1, 60, <SliderField label="Duration of infectivity D" value={s.D} min={1} max={60} step={1} unit="days" onChange={set('D')} format={(v) => f(v, 0)} />)}
        {rx('Initial infected I0', 0, 20, <SliderField label="Initial infected I0" value={s.I0} min={0} max={20} step={0.01} unit="people" onChange={set('I0')} format={(v) => f(v, 2)} />)}
        {rx('Horizon', 50, 400, <SliderField label="Horizon" value={s.horizon} min={50} max={400} step={10} unit="days" onChange={set('horizon')} format={(v) => f(v, 0)} />)}
      </ControlGrid>
      <ButtonRow>
        <CheckField label="No recovery (SI)" checked={s.noRecovery} onChange={set('noRecovery')} />
        <ResetButton onClick={() => setS(I32_DEFAULT)} />
      </ButtonRow>
      <div className="mt-4">
        <PanelGrid cols={2}>
          <Panel title="Stocks (people)">
            <ChartPlot x={[0, T]} y={[0, 350]} xTicks={ticks} yTicks={[0, 50, 100, 150, 200, 250, 300, 350]} xLabel="time (days)" yLabel="people" padBottom={22} height={(w) => Math.round(Math.min(380, Math.max(300, w * 0.68)))} label={`Susceptible, infected and recovered people over ${T} days. Peak infected ${f(r.peak.value, 1)} on day ${f(r.peak.day, 1)}. Susceptible at the horizon ${f(r.notInfected, 1)}.`}>
              {(c) => (
                <g>
                  {showPeak ? <VLine c={c} x={r.peak.day} series="muted" dash="2 3" /> : null}
                  <Curve c={c} pts={S} series="lib-c3" />
                  {!s.noRecovery ? <Curve c={c} pts={R} series="lib-c2" /> : null}
                  <Curve c={c} pts={I} series="lib-c1" width={2.75} />
                  {spans.map((sp, i) => (
                    <rect key={i} x={c.sx(sp.a)} y={c.box.b + 22} width={Math.max(0, c.sx(sp.b) - c.sx(sp.a))} height={7} style={{ fill: seriesColour(sp.up ? 'lib-c2' : 'lib-c4'), fillOpacity: 0.55 }} />
                  ))}
                </g>
              )}
            </ChartPlot>
          </Panel>
          <Panel title={s.noRecovery ? 'Infection Rate (people per day)' : 'Flows (people per day)'}>
            <ChartPlot x={[0, T]} y={[0, yMax]} xTicks={ticks} yTicks={tidy(0, yMax, 5)} xLabel="time (days)" yLabel="people per day" padBottom={22} height={(w) => Math.round(Math.min(380, Math.max(300, w * 0.68)))} label={`Infection Rate${s.noRecovery ? '' : ' and Recovery Rate'} over ${T} days.`}>
              {(c) => (
                <g>
                  {showPeak ? <VLine c={c} x={r.peak.day} series="muted" dash="2 3" /> : null}
                  <Curve c={c} pts={IR} series="lib-c1" />
                  {!s.noRecovery ? <Curve c={c} pts={RR} series="lib-c4" /> : null}
                </g>
              )}
            </ChartPlot>
          </Panel>
        </PanelGrid>
      </div>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[2]), label: 'Susceptible S' },
          { swatch: lineSwatch(STROKE[0]), label: 'Infected I (stocks) / Infection Rate (flows)' },
          ...(!s.noRecovery ? [{ swatch: lineSwatch(STROKE[1]), label: 'Recovered R' }, { swatch: lineSwatch(STROKE[3]), label: 'Recovery Rate' }] : []),
          { swatch: boxSw(1, true), label: 'strip: dI/dt > 0, R1 dominates' },
          { swatch: boxSw(3, true), label: 'strip: dI/dt < 0, B1 and B2 dominate' },
        ]}
      />
      {noSeed ? <Status>No seed (or no transmission): nothing happens.</Status> : null}
      {r.state === 'subcritical' ? <Status>R0 is at most 1: no epidemic, infected falls from the start.</Status> : null}
      <StatGrid cols={3}>
        <Stat label="β = c f" value={`${f(r.beta, 4)} per day`} />
        <Stat label="R0 = c f D" value={s.noRecovery ? 'infinite' : f(r.R0, 2)} emphasis />
        <Stat label="Early growth rate λ = β − 1/D" value={`${f(r.lambda, 4)} per day`} />
        <Stat label="Peak infected" value={f(r.peak.value, 1)} sub={`on day ${f(r.peak.day, 1)}`} />
        <Stat label={`People ever infected, N − S at day ${T}`} value={f(r.infected, 1)} />
        <Stat label={`People not yet infected, S at day ${T}`} value={f(r.notInfected, 1)} />
        <Stat label="Check S + I + R" value={f(r.check, 3)} />
      </StatGrid>
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch03Visual({ id }: { id: string }) {
  switch (id) {
    case 'f3-1':
      return <F31Fig />
    case 'f3-2':
      return <F32Fig />
    case 'f3-3':
      return <F33Fig />
    case 'f3-4':
      return <F34Fig />
    case 'f3-5':
      return <F35Fig />
    case 'i3-1':
      return <I31Fig />
    case 'i3-2':
      return <I32Fig />
    default:
      return null
  }
}
