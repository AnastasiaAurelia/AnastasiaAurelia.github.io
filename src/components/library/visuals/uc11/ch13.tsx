import { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, Toggle, niceTicks } from '@/components/long-form/chart-kit'
import { ActionButton, ButtonRow, LegendItem, StrictSliderField, fmt } from '@/components/library/viz-kit'
import { ChartPlot, HaloText, seriesColour } from '@/components/library/prob-kit'
import { LogSliderField } from '../uc03/shared'
import { Fig, Lines, Panel, PanelGrid } from './shared'
import { Area, ClipBox, HRule, Trace, VRule, sample } from './chart'
import { ChartMarker } from './bars'
import { SBar } from './draw'
import { ColourText, LineKey, mix, spreadRows, thinPoints } from './labels'
import {
  F131,
  F135,
  I131_BUDGET,
  I131_DEFAULT,
  I132_ANIMATE,
  I132_DEFAULT,
  I132_THIN_ABOVE,
  absorbedDensity,
  absorbedMass,
  crossingNumbers,
  f131Data,
  hitDensity,
  hitMedian,
  hitMode,
  pEnd,
  pMax,
  qvBand,
  qvMean,
  qvSd,
  ruin,
  simulateCrossings,
  simulateQV,
  smoothQV,
  smoothQVAt,
  tvMean,
  withinBudget,
  type CrossingSim,
} from './math-ch13'

const range = (a: number, b: number) => `Allowed range: ${a} to ${b}`
const p4 = (v: number) => fmt(v, 4)

/* ───────────── f13-1 ───────────── */

function F131Fig() {
  const d = useMemo(() => f131Data(), [])
  const { level } = F131
  const orig = useMemo(() => thinPoints(d.s, (k) => k, 3000), [d])
  const refl = useMemo(() => thinPoints(d.r, (k) => k, 3000), [d])
  let lo = 0
  let hi = level
  for (let k = 0; k < d.s.length; k++) {
    lo = Math.min(lo, d.s[k], d.r[k])
    hi = Math.max(hi, d.s[k], d.r[k])
  }
  const pad = 0.05 * (hi - lo)
  const yr: [number, number] = [lo - pad, hi + pad]
  return (
    <Fig
      id="f13-1"
      number="13.1"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="Reflecting a Brownian path after it first hits a level gives another, equally likely, Brownian path."
      note="A simulated Brownian path (red) and its reflection about the level 50 after the first time it reaches 50 (green). Before that moment the two coincide; afterwards every up-move of one is a down-move of the other. Because Brownian increments are symmetric and the motion restarts afresh at τ, both paths are equally likely: this is the reflection principle."
    >
      <ChartPlot x={[0, F131.steps]} y={yr} xTicks={(w) => (w < 420 ? [0, 5000, 10000] : [0, 2000, 4000, 6000, 8000, 10000])} yTicks={niceTicks(yr[0], yr[1], 7)} xLabel="Time (steps)" yLabel="path value" height={(w) => Math.min(360, Math.max(250, w * 0.58))} label={`A Gaussian random walk of ${F131.steps} steps and its reflection about the level ${level} after the first hitting time at step ${d.tau}. The two paths coincide up to step ${d.tau} and are mirror images about the level afterwards.`}>
        {(c) => (
          <g>
            <ClipBox c={c}>
              <HRule c={c} y={0} series="muted" dashed={false} width={1} />
              <Trace pts={refl} c={c} series="lib-c2" width={1.5} />
              <Trace pts={orig} c={c} series="lib-c1" width={1.5} />
            </ClipBox>
            <HRule c={c} y={level} series="lib-ink" width={1.25} />
            <VRule c={c} x={d.tau} series="lib-ink" dashed={false} dotted width={1.75} />
            <HaloText x={c.box.l + 6} y={c.sy(level) - 6} size={11.5}>level x = 50</HaloText>
            <HaloText x={c.sx(d.tau) + (d.tau > F131.steps * 0.6 ? -6 : 6)} y={c.box.b - 8} size={11.5} anchor={d.tau > F131.steps * 0.6 ? 'end' : 'start'}>first hitting time τ = {d.tau}</HaloText>
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Original B (seed {F131.seed}); first reaches 50 at step τ = {d.tau}</LegendItem>
        <LegendItem series="lib-c2">Reflected B*: equal to B up to τ, then 100 − B</LegendItem>
        <LineKey style="dashed">Level x = 50</LineKey>
        <LineKey style="dotted">First hitting time τ</LineKey>
      </ul>
    </Fig>
  )
}

/* ───────────── i13-1 ───────────── */

type I131 = typeof I131_DEFAULT

/** An outlined (theory) or filled (empirical) bar centred at integer position `x`. */
function ProbBar({ c, x, v, series, filled, title }: { c: Parameters<Parameters<typeof ChartPlot>[0]['children']>[0]; x: number; v: number; series: 'lib-c2' | 'lib-c4'; filled: boolean; title: string }) {
  const l = c.sx(x - 0.32)
  const r = c.sx(x + 0.32)
  const top = c.sy(v)
  return (
    <rect x={l} y={top} width={r - l} height={Math.max(1, c.sy(0) - top)} style={{ fill: filled ? seriesColour(series) : 'none', fillOpacity: 0.85, stroke: seriesColour(series) }} strokeWidth={2}>
      <title>{title}</title>
    </rect>
  )
}

function I131Fig() {
  const [st, setSt] = useState<I131>(I131_DEFAULT)
  const set = (p: Partial<I131>) => setSt((s) => ({ ...s, ...p }))
  const d = useDeferredValue(st)
  const ok = withinBudget(d.n, d.P)
  const fresh = useMemo<CrossingSim | null>(() => (ok ? simulateCrossings(d.x, d.t, d.n, d.P, d.seed) : null), [ok, d.x, d.t, d.n, d.P, d.seed])
  const [last, setLast] = useState<CrossingSim | null>(null)
  useEffect(() => {
    if (fresh) {
      setLast(fresh)
    }
  }, [fresh])
  const sim = fresh ?? last ?? simulateCrossings(I131_DEFAULT.x, I131_DEFAULT.t, I131_DEFAULT.n, I131_DEFAULT.P, I131_DEFAULT.seed)
  const num = crossingNumbers(sim)
  const paths = useMemo(
    () =>
      sim.shown.map((s) => {
        const stride = Math.max(1, Math.ceil(sim.n / 600))
        const pts: [number, number][] = []
        for (let k = 0; k <= sim.n; k += stride) pts.push([(k * sim.t) / sim.n, s.path[k]])
        if (sim.n % stride !== 0) pts.push([sim.t, s.path[sim.n]])
        return { pts, hit: s.hit }
      }),
    [sim],
  )
  let lo = Math.min(0, sim.x)
  let hi = sim.x
  for (const s of sim.shown) for (let k = 0; k < s.path.length; k++) {
    if (s.path[k] < lo) lo = s.path[k]
    if (s.path[k] > hi) hi = s.path[k]
  }
  const pad = 0.05 * (hi - lo)
  const yr: [number, number] = [lo - pad, hi + pad]
  const tTicks = niceTicks(0, sim.t, 5)
  const tooMany = !ok
  const barLabel = ['', 'max: theory', 'max: sim.', 'end: theory', 'end: sim.']
  return (
    <Fig
      id="i13-1"
      number="13.3"
      kind="Interactive"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="How often does a Brownian path cross a barrier, compared with ending above it?"
      note="Each line is a simulated Brownian path on [0, t]; coloured paths crossed the barrier x at a grid point. About twice as many paths cross the barrier as end above it. Because a computer sees the path only at n grid times, the simulated crossing rate falls slightly short of the continuous formula; the shortfall shrinks only like 1/√n."
    >
      <div className="@container">
        <div className="grid grid-cols-1 gap-6 @min-[40rem]:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <Panel title={`First ${Math.min(sim.P, 30)} of ${sim.P.toLocaleString('en-US')} simulated paths`}>
            <ChartPlot x={[0, sim.t]} y={yr} xTicks={tTicks} yTicks={niceTicks(yr[0], yr[1], 6)} xFormat={(v) => fmt(v, 1)} xLabel="time" yLabel="B(time)" height={(w) => Math.min(340, Math.max(240, w * 0.7))} label={`${Math.min(sim.P, 30)} simulated Brownian paths on [0, ${fmt(sim.t, 1)}] with n = ${sim.n} grid steps and the barrier x = ${fmt(sim.x, 2)}; paths that reach the barrier on the grid are coloured, with a dot at the first crossing.`}>
              {(c) => (
                <g>
                  <ClipBox c={c}>
                    <HRule c={c} y={0} series="muted" dashed={false} width={1} />
                    {paths.map((p, i) => (p.hit < 0 ? <Trace key={i} pts={p.pts} c={c} colour="var(--color-ink-muted)" width={1} opacity={0.4} /> : null))}
                    {paths.map((p, i) => (p.hit >= 0 ? <Trace key={i} pts={p.pts} c={c} series="lib-c1" width={1.25} opacity={0.6} /> : null))}
                  </ClipBox>
                  {sim.shown.map((s, i) => (s.hit >= 0 ? <ChartMarker key={i} c={c} at={[(s.hit * sim.t) / sim.n, s.path[s.hit]]} series="lib-c1" size={2.75} /> : null))}
                  <HRule c={c} y={sim.x} series="lib-c3" width={1.75} />
                  <HaloText x={c.box.l + 6} y={c.sy(sim.x) - 6} series="lib-c3" size={11.5}>barrier x</HaloText>
                </g>
              )}
            </ChartPlot>
          </Panel>
          <Panel title="Fraction of paths: crossing versus ending above">
            <ChartPlot x={[0.4, 4.6]} y={[0, 1]} xTicks={[1, 2, 3, 4]} yTicks={[0, 0.25, 0.5, 0.75, 1]} xFormat={(v) => barLabel[v] ?? ''} yLabel="probability" height={(w) => Math.min(340, Math.max(240, w * 0.8))} label={`Four bars: theoretical probability of crossing ${fmt(num.pMax, 4)}, simulated crossing fraction ${fmt(num.phatMax, 4)} with a plus or minus 2 standard error bar, theoretical probability of ending above ${fmt(num.pEnd, 4)} and simulated fraction ending above ${fmt(num.phatEnd, 4)}.`}>
              {(c) => (
                <g>
                  <ProbBar c={c} x={1} v={num.pMax} series="lib-c2" filled={false} title={`theory P[M(t) > x] = ${p4(num.pMax)}`} />
                  <ProbBar c={c} x={2} v={num.phatMax} series="lib-c2" filled title={`simulated ${p4(num.phatMax)}`} />
                  <ProbBar c={c} x={3} v={num.pEnd} series="lib-c4" filled={false} title={`theory P[B(t) > x] = ${p4(num.pEnd)}`} />
                  <ProbBar c={c} x={4} v={num.phatEnd} series="lib-c4" filled title={`simulated ${p4(num.phatEnd)}`} />
                  <g style={{ stroke: 'var(--color-ink)' }} strokeWidth={1.75}>
                    <line x1={c.sx(2)} x2={c.sx(2)} y1={c.sy(Math.min(1, num.phatMax + num.se2Max))} y2={c.sy(Math.max(0, num.phatMax - num.se2Max))} />
                    <line x1={c.sx(2) - 5} x2={c.sx(2) + 5} y1={c.sy(Math.min(1, num.phatMax + num.se2Max))} y2={c.sy(Math.min(1, num.phatMax + num.se2Max))} />
                    <line x1={c.sx(2) - 5} x2={c.sx(2) + 5} y1={c.sy(Math.max(0, num.phatMax - num.se2Max))} y2={c.sy(Math.max(0, num.phatMax - num.se2Max))} />
                  </g>
                </g>
              )}
            </ChartPlot>
          </Panel>
        </div>
      </div>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Paths whose grid values reach x (dot at the first crossing); grey paths never do</LegendItem>
        <LegendItem series="lib-c2">Crossing probability: outline = theory, filled = simulation (error bar ±2 SE)</LegendItem>
        <LegendItem series="lib-c4">Ending-above probability: outline = theory, filled = simulation</LegendItem>
      </ul>
      <div className="mt-5">
        <ControlGrid max={2}>
          <StrictSliderField name="x" message={range(0.1, 3)} label="Barrier x" value={st.x} min={0.1} max={3} step={0.05} format={(v) => fmt(v, 2)} onChange={(v) => set({ x: v })} />
          <StrictSliderField name="t" message={range(0.1, 5)} label="Horizon t" value={st.t} min={0.1} max={5} step={0.1} format={(v) => fmt(v, 1)} onChange={(v) => set({ t: v })} />
          <LogSliderField label="Grid steps n" value={st.n} min={10} max={10000} rangeMessage={range(10, 10000)} onChange={(v) => set({ n: v })} />
          <StrictSliderField name="P" message={range(100, 10000)} label="Paths P" value={st.P} min={100} max={10000} step={100} format={(v) => String(v)} onChange={(v) => set({ P: v })} />
          <StrictSliderField name="Seed" message={range(1, 99999)} label="Seed" value={st.seed} min={1} max={99999} step={1} format={(v) => String(v)} onChange={(v) => set({ seed: v })} />
        </ControlGrid>
        <ButtonRow>
          <ActionButton onClick={() => set({ seed: st.seed >= 99999 ? 1 : st.seed + 1 })}>New paths</ActionButton>
          <ResetButton onClick={() => setSt(I131_DEFAULT)} />
        </ButtonRow>
      </div>
      <Lines>
        {st !== d && ok ? <p role="status">Simulating {st.P.toLocaleString('en-US')} paths of {st.n.toLocaleString('en-US')} steps (barrier x = {fmt(st.x, 2)}, horizon t = {fmt(st.t, 1)}, seed {st.seed}) …</p> : null}
        {tooMany ? <p role="status">Too many steps × paths; reduce n or P (limit {(I131_BUDGET / 1e6).toFixed(0)} million). Showing the last valid result: n = {sim.n}, P = {sim.P}, x = {fmt(sim.x, 2)}, t = {fmt(sim.t, 1)}, seed {sim.seed}.</p> : null}
        {num.ratio === null ? <p role="status">Ratio crossing/ending: — (no path ended above x; increase P or lower x)</p> : null}
      </Lines>
      <div className="mt-3" aria-live="polite">
        <StatGrid cols={3}>
          <Stat label="Theory P[M(t) > x] = 2[1 − Φ(x/√t)]" value={p4(num.pMax)} />
          <Stat label="Theory P[B(t) > x] = 1 − Φ(x/√t)" value={p4(num.pEnd)} />
          <Stat label="Simulated fraction with grid max > x" value={`${p4(num.phatMax)} ± ${p4(num.se2Max)}`} sub="± 2 SE" />
          <Stat label="Simulated fraction ending above x" value={p4(num.phatEnd)} />
          <Stat label="Ratio crossing/ending (simulated)" value={num.ratio === null ? '— (no path ended above x; increase P or lower x)' : fmt(num.ratio, 2)} sub="theory 2.00" />
          <Stat label="Discrete-monitoring approximation 2[1 − Φ((x + 0.5826√(t/n))/√t)]" value={p4(num.pDisc)} sub="beyond the course" />
        </StatGrid>
      </div>
    </Fig>
  )
}

/* ───────────── f13-2 ───────────── */

function F132Fig() {
  const levels = [1, 2, 3]
  const series = ['lib-c1', 'lib-c2', 'lib-c3'] as const
  const curves = useMemo(() => levels.map((x) => ({ x, solid: sample((t) => pMax(x, t), 0, 5, 500), dashed: sample((t) => pEnd(x, t), 0, 5, 500) })), []) // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <Fig
      id="f13-2"
      number="13.2"
      evidence="FORMAL MODEL"
      title="The probability that Brownian motion has exceeded a level by time t is twice the probability that it is above the level at time t."
      note="Solid curves show the probability that a standard Brownian path has exceeded the level x = 1, 2, 3 at some time up to t; dashed curves show the probability that it is above x at time t. At every t the solid curve is exactly twice the dashed one, as the reflection principle predicts."
    >
      <ChartPlot x={[0, 5]} y={[0, 0.7]} xTicks={[0, 1, 2, 3, 4, 5]} yTicks={[0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7]} xLabel="t" yLabel="probability" height={(w) => Math.min(380, Math.max(260, w * 0.6))} label="Solid curves P[M(t) > x] and dashed curves P[B(t) > x] for x = 1, 2, 3 on 0 < t ≤ 5. Each solid curve is exactly twice the dashed curve of the same colour; the dashed curves level off at 0.5 and the solid curves keep rising towards 1.">
        {(c) => (
          <g>
            <HRule c={c} y={0.5} series="muted" dotted dashed={false} width={1.5} />
            <HaloText x={c.box.l + 6} y={c.sy(0.5) - 6} size={11.5}>limit of P[B(t) &gt; x] is 0.5</HaloText>
            <ClipBox c={c}>
              {curves.map((k, i) => (
                <g key={k.x}>
                  <Trace pts={k.dashed} c={c} series={series[i]} width={2} dashed />
                  <Trace pts={k.solid} c={c} series={series[i]} width={2.5} />
                </g>
              ))}
            </ClipBox>
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">x = 1</LegendItem>
        <LegendItem series="lib-c2">x = 2</LegendItem>
        <LegendItem series="lib-c3">x = 3</LegendItem>
        <LineKey style="solid">solid: P[M(t) &gt; x]</LineKey>
        <LineKey style="dashed">dashed: P[B(t) &gt; x]</LineKey>
      </ul>
    </Fig>
  )
}

/* ───────────── f13-3 ───────────── */

function F133Fig() {
  const levels = [1, 2, 3]
  const series = ['lib-c1', 'lib-c2', 'lib-c3'] as const
  const curves = useMemo(() => levels.map((x) => sample((t) => hitDensity(t, x), 0.005, 5, 600)), []) // eslint-disable-line react-hooks/exhaustive-deps
  const med = hitMedian(1)
  return (
    <Fig
      id="f13-3"
      number="13.4"
      evidence="FORMAL MODEL"
      title="First hitting times of higher levels are later and far more spread out."
      note="Density of the first time a standard Brownian motion reaches the level x = 1, 2, 3. Dots mark the most likely times x²/3; the median waiting time 2.198 x² is much later, and the mean is infinite. Doubling the level multiplies all times by four."
    >
      <ChartPlot x={[0, 5]} y={[0, 0.5]} xTicks={[0, 1, 2, 3, 4, 5]} yTicks={[0, 0.1, 0.2, 0.3, 0.4, 0.5]} xLabel="t" yLabel="f(t | x)" height={(w) => Math.min(380, Math.max(260, w * 0.6))} label={`First-hitting-time densities f(t | x) for x = 1, 2, 3 on 0 < t ≤ 5, with dots at the modes 1/3, 4/3 and 3 (heights ${fmt(hitDensity(hitMode(1), 1), 4)}, ${fmt(hitDensity(hitMode(2), 2), 4)}, ${fmt(hitDensity(hitMode(3), 3), 4)}) and the median ${fmt(med, 3)} of the x = 1 curve marked; the medians ${fmt(hitMedian(2), 2)} and ${fmt(hitMedian(3), 2)} of x = 2 and 3 lie beyond the right edge.`}>
        {(c) => (
          <g>
            <ClipBox c={c}>
              {curves.map((pts, i) => (
                <Trace key={i} pts={pts} c={c} series={series[i]} width={2.5} />
              ))}
            </ClipBox>
            <VRule c={c} x={med} series="lib-c1" width={1.5} />
            <HaloText x={c.sx(med) + 5} y={c.box.t + 13} series="lib-c1" size={11.5}>median (x = 1): {fmt(med, 3)}</HaloText>
            {levels.map((x, i) => {
              const m = hitMode(x)
              const h = hitDensity(m, x)
              return (
                <g key={x}>
                  <ChartMarker c={c} at={[m, h]} series={series[i]} size={5} title={`mode x²/3 = ${fmt(m, 3)} for x = ${x}`} />
                  <HaloText x={c.sx(m) + 9} y={c.sy(h) + (i === 0 ? 4 : -9)} series={series[i]} size={11}>
                    mode x²/3{i === 0 ? ' = 1/3' : i === 1 ? ' = 4/3' : ' = 3'}
                  </HaloText>
                </g>
              )
            })}
            {[2, 3].map((x, i) => (
              <ColourText key={x} x={c.box.r - 4} y={c.sy(0.2 - 0.04 * i)} anchor="end" colour={seriesColour(series[i + 1])} size={11}>
                median (x = {x}): {fmt(hitMedian(x), 2)} →
              </ColourText>
            ))}
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">level x = 1</LegendItem>
        <LegendItem series="lib-c2">level x = 2</LegendItem>
        <LegendItem series="lib-c3">level x = 3</LegendItem>
        <li>Dots: mode x²/3, heights {fmt(hitDensity(hitMode(1), 1), 4)}, {fmt(hitDensity(hitMode(2), 2), 4)}, {fmt(hitDensity(hitMode(3), 3), 4)}. Dashed line and right-pointing labels: medians 2.198 x².</li>
      </ul>
    </Fig>
  )
}

/* ───────────── f13-4 ───────────── */

function F134Fig() {
  const times = [0.25, 1, 4]
  const series = ['lib-c1', 'lib-c2', 'lib-c3'] as const
  const xAtom = [-0.2, -0.13, -0.06]
  const curves = useMemo(() => times.map((t) => sample((y) => absorbedDensity(y, 1, t), 0, 6, 480)), []) // eslint-disable-line react-hooks/exhaustive-deps
  const K = 0.85 / 0.7
  const rightTicks = [0, 0.2, 0.4, 0.6]
  return (
    <Fig
      id="f13-4"
      number="13.5"
      evidence="FORMAL MODEL"
      title="Absorbed Brownian motion: a density pinned to zero at the barrier, plus a growing atom of bankrupt paths."
      note="A Brownian motion starts at 1 and is absorbed (goes bankrupt) when it first hits 0. Curves show the density of its value among surviving paths at three horizons; bars at 0 show the probability of having been absorbed. The density vanishes at the barrier, the absorbed mass grows, and yet the mean value stays at 1: a stopped fair game remains fair."
    >
      <ChartPlot x={[-0.3, 6]} y={[0, 0.85]} xTicks={[0, 1, 2, 3, 4, 5, 6]} yTicks={[0, 0.2, 0.4, 0.6, 0.8]} xLabel="value y" yLabel="density of A(t) on y > 0" padRight={58} height={(w) => Math.min(380, Math.max(270, w * 0.62))} label={`Absorbed Brownian motion started at 1: surviving-path densities at t = 0.25, 1 and 4, vanishing at y = 0, and thick bars just left of 0 for the absorbed probabilities ${fmt(absorbedMass(1, 0.25), 3)}, ${fmt(absorbedMass(1, 1), 3)} and ${fmt(absorbedMass(1, 4), 3)} read on the right-hand axis. A dotted line at y = 1 marks the start, which is also the mean.`}>
        {(c) => (
          <g>
            <ClipBox c={c}>
              {curves.map((pts, i) => (
                <Trace key={i} pts={pts} c={c} series={series[i]} width={2.5} />
              ))}
            </ClipBox>
            <VRule c={c} x={1} series="muted" dotted dashed={false} width={1.5} />
            <HaloText x={c.sx(1) + 5} y={c.box.t + 11} size={11}>start x = 1 = mean of A(t)</HaloText>
            {times.map((t, i) => {
              const m = absorbedMass(1, t)
              const top = c.sy(m * K)
              return (
                <g key={t}>
                  <SBar c={c} x={xAtom[i]} w={0.055} to={m * K} series={series[i]} opacity={0.95} title={`absorbed mass ${fmt(m, 3)} at t = ${t}`} />
                  <line x1={c.sx(xAtom[i]) + 3} x2={c.sx(0.1)} y1={top} y2={top} style={{ stroke: seriesColour(series[i]) }} strokeWidth={1} />
                  <ColourText x={c.sx(0.1) + 4} y={top + 4} colour={seriesColour(series[i])} size={11.5}>{fmt(m, 3)}</ColourText>
                </g>
              )
            })}
            <g className="stroke-ink-muted" strokeWidth={1.25}>
              <line x1={c.box.r} x2={c.box.r} y1={c.box.t} y2={c.box.b} />
            </g>
            <g className="fill-ink-muted text-[11px]">
              {rightTicks.map((v) => (
                <text key={v} x={c.box.r + 6} y={c.sy(v * K) + 4}>{fmt(v, 1)}</text>
              ))}
            </g>
            <text transform={`translate(${c.box.r + 46} ${(c.box.t + c.box.b) / 2}) rotate(90)`} textAnchor="middle" className="fill-ink-muted text-[12px]">P[A(t) = 0]</text>
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">t = 0.25 (absorbed mass {fmt(absorbedMass(1, 0.25), 3)})</LegendItem>
        <LegendItem series="lib-c2">t = 1 (absorbed mass {fmt(absorbedMass(1, 1), 3)})</LegendItem>
        <LegendItem series="lib-c3">t = 4 (absorbed mass {fmt(absorbedMass(1, 4), 3)})</LegendItem>
        <li>Curves use the left axis; the thick bars left of y = 0 (offset so all three show) use the right axis.</li>
      </ul>
    </Fig>
  )
}

/* ───────────── f13-5 ───────────── */

function RuinPanel({ mus, title, positive }: { mus: number[]; title: string; positive: boolean }) {
  const curves = useMemo(() => mus.map((mu) => sample((x) => ruin(x, F135.b, mu), 0, F135.b, 240)), [mus])
  const colour = (i: number) => mix('lib-c1', 'lib-c3', i / (mus.length - 1))
  return (
    <Panel title={title}>
      <ChartPlot x={[0, 3]} y={[0, 1]} xTicks={[0, 0.5, 1, 1.5, 2, 2.5, 3]} yTicks={[0, 0.25, 0.5, 0.75, 1]} xFormat={(v) => fmt(v, 1)} xLabel="starting point x" yLabel="P(hit b = 3 before a = 0)" padRight={62} height={(w) => Math.min(360, Math.max(260, w * 0.95))} label={`${title}: probability of reaching 3 before 0 against the starting point, for drifts ${mus.map((m) => fmt(m, 4)).join(', ')} with volatility 1, compared with the straight line x/3 for no drift.`}>
        {(c) => {
          const ys = spreadRows(mus.map((mu) => c.sy(ruin(2.8, F135.b, mu)) + 4), 13, c.box.t + 8, c.box.b)
          const refY = positive ? 0.5 : 0.36
          const refX = positive ? 2.1 : 0.55
          return (
            <g>
              <ClipBox c={c}>
                <line x1={c.sx(0)} y1={c.sy(0)} x2={c.sx(3)} y2={c.sy(1)} style={{ stroke: 'var(--color-ink-muted)' }} strokeWidth={1.5} strokeDasharray="6 5" />
                {curves.map((pts, i) => (
                  <Trace key={i} pts={pts} c={c} colour={colour(i)} width={2} />
                ))}
              </ClipBox>
              <HaloText x={c.sx(refX)} y={c.sy(refY)} size={11.5}>μ = 0 (line x/3)</HaloText>
              {mus.map((mu, i) => (
                <ColourText key={mu} x={c.box.r + 6} y={ys[i]} colour={colour(i)} size={11}>
                  μ = {Math.abs(mu) < 0.001 ? (mu < 0 ? '−0.0001' : '0.0001') : fmt(mu, 1)}
                </ColourText>
              ))}
            </g>
          )
        }}
      </ChartPlot>
    </Panel>
  )
}

function F135Fig() {
  return (
    <Fig
      id="f13-5"
      number="13.6"
      evidence="FORMAL MODEL"
      title="Drift bends the gambler's ruin curve away from the straight line."
      note="Probability that Brownian motion with drift μ and volatility 1, started at x, reaches 3 before 0. Without drift it is the distance ratio x/3; positive drifts lift it, negative drifts lower it. These are the curves of the course's Gamblers Ruin plots."
    >
      <PanelGrid>
        <RuinPanel mus={F135.positive} title="Positive drift" positive />
        <RuinPanel mus={F135.negative} title="Negative drift" positive={false} />
      </PanelGrid>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Smallest |μ| (0.0001, indistinguishable from the line x/3)</LegendItem>
        <LegendItem series="lib-c3">Largest |μ| (3)</LegendItem>
        <LineKey style="dashed">μ = 0: the straight line x/3</LineKey>
      </ul>
    </Fig>
  )
}

/* ───────────── i13-2 ───────────── */

type I132 = typeof I132_DEFAULT

/** Turns sampled cumulative points into a step curve (horizontal, then vertical at each point). */
function stepPoints(pts: [number, number][]): [number, number][] {
  const out: [number, number][] = pts.length ? [pts[0]] : []
  for (let i = 1; i < pts.length; i++) out.push([pts[i][0], pts[i - 1][1]], pts[i])
  return out
}

function I132Fig() {
  const [st, setSt] = useState<I132>(I132_DEFAULT)
  const set = (p: Partial<I132>) => setSt((s) => ({ ...s, ...p }))
  const [playing, setPlaying] = useState(false)
  const d = useDeferredValue(st)
  const sim = useMemo(() => simulateQV(d.n, d.sigma, d.seed), [d.n, d.sigma, d.seed])
  const n = sim.n
  const T = 1
  const stride = n > I132_THIN_ABOVE ? Math.ceil(n / 2000) : 1
  const thinned = stride > 1
  const pathPts = useMemo(() => {
    const pts: [number, number][] = []
    for (let k = 0; k <= n; k += stride) pts.push([(k * T) / n, sim.path[k]])
    if (n % stride !== 0) pts.push([T, sim.path[n]])
    return pts
  }, [sim, n, stride])
  const qvPts = useMemo(() => {
    const pts: [number, number][] = []
    for (let k = 0; k <= n; k += stride) pts.push([(k * T) / n, sim.qv[k]])
    if (n % stride !== 0) pts.push([T, sim.qv[n]])
    return pts
  }, [sim, n, stride])
  const qvStep = useMemo(() => (thinned ? qvPts : stepPoints(qvPts)), [qvPts, thinned])
  const smoothPath = useMemo(() => sample((t) => t * t, 0, 1, 100), [])
  const smoothQvPts = useMemo(() => {
    const pts: [number, number][] = []
    for (let k = 0; k <= n; k += stride) pts.push([(k * T) / n, smoothQVAt(k, n)])
    if (n % stride !== 0) pts.push([T, smoothQVAt(n, n)])
    return pts
  }, [n, stride])
  const band = useMemo(() => {
    const grid = Array.from({ length: 121 }, (_, i) => i / 120)
    const up = grid.map((t) => [t, qvMean(sim.sigma, t) + qvBand(sim.sigma, t, n)] as [number, number])
    const lowRev = grid.map((t) => [t, Math.max(0, qvMean(sim.sigma, t) - qvBand(sim.sigma, t, n))] as [number, number]).reverse()
    return [...up, ...lowRev]
  }, [sim.sigma, n])
  const line = [[0, 0], [1, qvMean(sim.sigma)]] as [number, number][]
  let lo = 0
  let hi = 0
  for (const [, v] of pathPts) {
    if (v < lo) lo = v
    if (v > hi) hi = v
  }
  if (d.smooth) hi = Math.max(hi, 1)
  const padY = 0.08 * (hi - lo || 1)
  const yr: [number, number] = [lo - padY, hi + padY]
  const qv = sim.qv[n]
  const mean = qvMean(sim.sigma)
  const sd = qvSd(sim.sigma, n)
  const z = (qv - mean) / sd
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  useEffect(() => {
    if (!playing) return
    const idx = I132_ANIMATE.indexOf(st.n)
    if (idx >= I132_ANIMATE.length - 1) {
      timer.current = setTimeout(() => setPlaying(false), 900)
    } else {
      timer.current = setTimeout(() => setSt((s) => ({ ...s, n: I132_ANIMATE[Math.max(0, I132_ANIMATE.findIndex((v) => v > s.n))] })), 900)
    }
    return () => {
      if (timer.current) clearTimeout(timer.current)
    }
  }, [playing, st.n])
  const startAnimate = () => {
    set({ n: I132_ANIMATE[0] })
    setPlaying(true)
  }
  return (
    <Fig
      id="i13-2"
      number="13.7"
      kind="Interactive"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="Squared Brownian increments add up to elapsed time; a smooth curve's add up to nothing."
      note="Top: a random walk with n Gaussian steps on [0, 1]. Bottom: the running sum of its squared increments. As n grows the sum hugs the line σ²t ever more tightly, the quadratic variation theorem; the same sum for the smooth curve t² shrinks to zero, while the sum of absolute increments grows without bound."
    >
      <PanelGrid>
        <Panel title={`Path X(t) with n = ${n.toLocaleString('en-US')} steps${thinned ? ' (path display thinned)' : ''}`}>
          <ChartPlot x={[0, 1]} y={yr} xTicks={[0, 0.25, 0.5, 0.75, 1]} yTicks={niceTicks(yr[0], yr[1], 5)} xFormat={(v) => fmt(v, 2)} xLabel="t" yLabel="X(t)" height={(w) => Math.min(300, Math.max(220, w * 0.55))} label={`A Gaussian random walk with ${n} steps and volatility ${fmt(sim.sigma, 2)} on [0, 1]${d.smooth ? ', with the smooth curve t squared for comparison' : ''}.`}>
            {(c) => (
              <ClipBox c={c}>
                <HRule c={c} y={0} series="muted" dashed={false} width={1} />
                {d.smooth ? <Trace pts={smoothPath} c={c} series="lib-c3" width={2.25} /> : null}
                <Trace pts={pathPts} c={c} series="lib-c1" width={1.25} />
              </ClipBox>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Cumulative quadratic variation QV(t)">
          <ChartPlot x={[0, 1]} y={[0, 1.6 * sim.sigma ** 2]} xTicks={[0, 0.25, 0.5, 0.75, 1]} yTicks={niceTicks(0, 1.6 * sim.sigma ** 2, 5)} xFormat={(v) => fmt(v, 2)} xLabel="t" yLabel="QV_n(t)" height={(w) => Math.min(300, Math.max(220, w * 0.55))} label={`Running sum of squared increments of the path (final value ${fmt(qv, 4)}) against the line sigma squared t (final value ${fmt(mean, 4)}) and a band of plus or minus 2 standard deviations${d.smooth ? '; the same sum for the smooth curve t squared stays near zero' : ''}.`}>
            {(c) => (
              <ClipBox c={c}>
                <Area pts={band} c={c} series="lib-c2" opacity={0.2} />
                <Trace pts={line} c={c} series="lib-c2" width={2} dashed />
                {d.smooth ? <Trace pts={smoothQvPts} c={c} series="lib-c3" width={2.5} /> : null}
                <Trace pts={qvStep} c={c} series="lib-c1" width={1.75} />
              </ClipBox>
            )}
          </ChartPlot>
        </Panel>
      </PanelGrid>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Path and its running sum of squared increments (seed {st.seed})</LegendItem>
        <LineKey series="lib-c2" style="dashed">σ²t, with the shaded band ±2 SD = ±2σ²√(2tΔt)</LineKey>
        {d.smooth ? <LegendItem series="lib-c3">Smooth comparison f(t) = t² and its cumulative quadratic variation</LegendItem> : null}
        {thinned ? <li>Path display thinned (every {stride}th point is drawn); all readouts use every increment.</li> : null}
      </ul>
      <div className="mt-5">
        <ControlGrid max={2}>
          <LogSliderField label="Steps n" value={st.n} min={10} max={20000} rangeMessage={range(10, 20000)} onChange={(v) => { setPlaying(false); set({ n: v }) }} />
          <StrictSliderField name="σ" message={range(0.1, 2)} label="Volatility σ" value={st.sigma} min={0.1} max={2} step={0.05} format={(v) => fmt(v, 2)} onChange={(v) => set({ sigma: v })} />
          <StrictSliderField name="Seed" message={range(1, 99999)} label="Seed" value={st.seed} min={1} max={99999} step={1} format={(v) => String(v)} onChange={(v) => set({ seed: v })} />
        </ControlGrid>
        <div className="mt-5">
          <Toggle label="Show smooth comparison f(t) = t²" options={[{ value: 'off', label: 'Off' }, { value: 'on', label: 'On' }]} value={st.smooth ? 'on' : 'off'} onChange={(v) => set({ smooth: v === 'on' })} />
        </div>
        <ButtonRow>
          <ActionButton onClick={() => set({ seed: st.seed >= 99999 ? 1 : st.seed + 1 })}>New path</ActionButton>
          <ActionButton onClick={playing ? () => setPlaying(false) : startAnimate} pressed={playing}>{playing ? 'Stop animation' : 'Animate n'}</ActionButton>
          <ResetButton onClick={() => { setPlaying(false); setSt(I132_DEFAULT) }} />
        </ButtonRow>
      </div>
      <div className="mt-4" aria-live="polite">
        <StatGrid cols={3}>
          <Stat label="Realized QV_n(1)" value={fmt(qv, 4)} />
          <Stat label="Theory σ²T" value={fmt(mean, 4)} />
          <Stat label="SD of QV_n = σ²T√(2/n)" value={fmt(sd, 4)} />
          <Stat label="Standardized error (QV_n − σ²T)/SD" value={fmt(z, 2)} />
          <Stat label="Total variation TV_n" value={fmt(sim.tv, 3)} sub={`E[TV_n] = σ√(2nT/π) = ${fmt(tvMean(sim.sigma, n), 3)}`} />
          {d.smooth ? <Stat label="QV of t² with n pieces = (4n² − 1)/(3n³)" value={fmt(smoothQV(n), 6)} /> : null}
        </StatGrid>
      </div>
    </Fig>
  )
}

export function Ch13Visual({ id }: { id: string }) {
  switch (id) {
    case 'f13-1':
      return <F131Fig />
    case 'f13-2':
      return <F132Fig />
    case 'i13-1':
      return <I131Fig />
    case 'f13-3':
      return <F133Fig />
    case 'f13-4':
      return <F134Fig />
    case 'f13-5':
      return <F135Fig />
    case 'i13-2':
      return <I132Fig />
    default:
      return null
  }
}
