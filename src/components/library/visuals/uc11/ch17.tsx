import { useDeferredValue, useEffect, useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, Toggle, niceTicks } from '@/components/long-form/chart-kit'
import { ActionButton, ButtonRow, LegendItem, StrictSliderField, fmt } from '@/components/library/viz-kit'
import { ChartPlot, HaloText, type ChartCtx } from '@/components/library/prob-kit'
import { LogSliderField } from '../uc03/shared'
import { Fig, Lines, Panel } from './shared'
import { Area, ClipBox, HRule, Trace, VRule, sample } from './chart'
import { ChartMarker } from './bars'
import { SBar } from './draw'
import { LineKey, thinPoints } from './labels'
import { Inactive } from './chart'
import {
  F17,
  F175,
  I171_DEFAULT,
  I172_DEFAULT,
  bandHi,
  bandLo,
  bernoulliInvalid,
  bmReadouts,
  bmWithinBudget,
  countHistogram,
  dailyVariance,
  densityCrossing,
  extent,
  f171Sim,
  f174Data,
  funnelEntry,
  gbmMean,
  gbmMedian,
  lowerBandMin,
  mixtureDensity,
  normalSameVariance,
  poissonPmf,
  poissonTheory,
  poissonWithinBudget,
  poissonWork,
  simulateBm,
  simulatePoisson,
  stepProbabilities,
  tailProbabilities,
  thetaOf,
  THEORY_OUTSIDE,
  type BmInputs,
  type BmSim,
  type PInputs,
  type PMethod,
  type PProcess,
  type PoissonSim,
} from './math-ch17'

const range = (a: number, b: number) => `Allowed range: ${a} to ${b}`
const SERIES = ['lib-c1', 'lib-c2', 'lib-c3', 'lib-c4'] as const
const p4 = (v: number) => fmt(v, 4)
const interval = (lo: number, hi: number, d = 4) => `[${fmt(lo, d)}, ${fmt(hi, d)}]`
const SUP: Record<string, string> = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' }
const pow10 = (k: number) => `10${String(k).split('').map((ch) => SUP[ch] ?? ch).join('')}`
const pad = (lo: number, hi: number, frac = 0.05): [number, number] => {
  const p = (hi - lo) * frac || 1
  return [lo - p, hi + p]
}

/* ───────────── f17-1 ───────────── */

function F171Fig() {
  const sim = useMemo(() => f171Sim(5), [])
  const { mu, sigma, T } = F17
  const pts = useMemo(() => sim.paths.map((w) => thinPoints(w, (k) => sim.t[k], 1100)), [sim])
  const [lo0, hi0] = extent(sim.paths, sim.t, (w) => w)
  const mn = lowerBandMin(mu, sigma)
  const lo = Math.min(lo0, mn?.value ?? 0, bandLo(mu, sigma, T))
  const hi = Math.max(hi0, bandHi(mu, sigma, T))
  const yr = pad(lo, hi)
  const meanLine: [number, number][] = [[0, 0], [T, mu * T]]
  const upper = useMemo(() => sample((t) => bandHi(mu, sigma, t), 0, T, 200), [mu, sigma, T])
  const lower = useMemo(() => sample((t) => bandLo(mu, sigma, t), 0, T, 200), [mu, sigma, T])
  return (
    <Fig
      id="f17-1"
      number="17.2"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="Five simulated paths of Brownian motion with drift, with the mean line and the ±2 standard deviation curves."
      note="Five simulated paths of W(t) = 0.30t + 0.40B(t) over four years with 252 steps per year, as in Lecture 19. The straight line is the mean μt and the curves are μt ± 2σ√t; at each time about 95% of paths lie between them. Segments between daily grid points are drawn by the plotter, not simulated."
    >
      <ChartPlot x={[0, T]} y={yr} xTicks={[0, 1, 2, 3, 4]} yTicks={niceTicks(yr[0], yr[1], 7)} yFormat={(v) => fmt(v, 1)} xLabel="t (years)" yLabel="W(t)" height={(w) => Math.min(400, Math.max(280, w * 0.66))} label={`Five simulated paths of Brownian motion with drift 0.30 and volatility 0.40 over four years, with the mean line 0.30t and the curves 0.30t plus and minus 0.80√t. At t = 1 the band is from ${fmt(bandLo(mu, sigma, 1), 1)} to ${fmt(bandHi(mu, sigma, 1), 1)}; at t = 4 from ${fmt(bandLo(mu, sigma, 4), 1)} to ${fmt(bandHi(mu, sigma, 4), 1)}; the lower curve has its minimum ${fmt(mn?.value ?? 0, 4)} at t = ${fmt(mn?.t ?? 0, 3)}.`}>
        {(c: ChartCtx) => (
          <g>
            <HRule c={c} y={0} series="muted" dashed={false} width={1} />
            <ClipBox c={c}>
              {pts.map((p, j) => (
                <Trace key={j} pts={p} c={c} series={j < 4 ? SERIES[j] : 'muted'} width={1} />
              ))}
              <Trace pts={upper} c={c} series="lib-c1" width={2} />
              <Trace pts={lower} c={c} series="lib-c1" width={2} />
              <Trace pts={meanLine} c={c} series="lib-c2" width={3} />
            </ClipBox>
            <HaloText x={c.sx(2.1)} y={c.sy(mu * 2.1) + 18} series="lib-c2" size={11.5}>mean μt</HaloText>
            <HaloText x={c.sx(T) - 4} y={c.sy(bandHi(mu, sigma, T)) - 6} anchor="end" series="lib-c1" size={11.5}>μt ± 2σ√t</HaloText>
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <li>Thin lines: five simulated paths (seed {F17.seed}).</li>
        <LegendItem series="lib-c2">mean μt (thick)</LegendItem>
        <LegendItem series="lib-c1">±2 SD: μt ± 2σ√t; the lower curve bottoms out at {fmt(mn?.value ?? 0, 4)} at t = {fmt(mn?.t ?? 0, 3)}</LegendItem>
      </ul>
    </Fig>
  )
}

/* ───────────── i17-1 ───────────── */

type View = 'W' | 'X' | 'R'

function I171Fig() {
  const [st, setSt] = useState<BmInputs>(I171_DEFAULT)
  const [view, setView] = useState<View>('W')
  const [auto, setAuto] = useState(false)
  const set = (p: Partial<BmInputs>) => setSt((s) => ({ ...s, ...p }))
  const d = useDeferredValue(st)
  const ok = bmWithinBudget(d.T, d.s, d.P)
  const fresh = useMemo<BmSim | null>(() => (ok ? simulateBm(d) : null), [ok, d])
  const [last, setLast] = useState<BmSim | null>(null)
  useEffect(() => {
    if (fresh) setLast(fresh)
  }, [fresh])
  const sim = fresh ?? last ?? simulateBm(I171_DEFAULT)
  const { mu, sigma, T, P } = sim.inputs
  const r = useMemo(() => bmReadouts(sim), [sim])
  const maxPts = P > 20 ? 400 : 1100
  const paths = useMemo(() => {
    const out: [number, number][][] = []
    for (const w of sim.paths) {
      const a = view === 'R' ? 1 : 0
      const pts: [number, number][] = []
      const stride = Math.max(1, Math.ceil((sim.m + 1 - a) / maxPts))
      for (let k = a; k <= sim.m; k += stride) pts.push([sim.t[k], view === 'W' ? w[k] : view === 'X' ? Math.exp(w[k]) : w[k] / sim.t[k]])
      if ((sim.m - a) % stride !== 0) pts.push([sim.t[sim.m], view === 'W' ? w[sim.m] : view === 'X' ? Math.exp(w[sim.m]) : w[sim.m] / sim.t[sim.m]])
      out.push(pts)
    }
    return out
  }, [sim, view, maxPts])
  const curves = useMemo(() => {
    const n = 200
    if (view === 'W')
      return { centre: sample((t) => mu * t, 0, T, n), up: sample((t) => bandHi(mu, sigma, t), 0, T, n), dn: sample((t) => bandLo(mu, sigma, t), 0, T, n), mean: null as [number, number][] | null }
    if (view === 'X')
      return {
        centre: sample((t) => gbmMedian(mu, t), 0, T, n),
        up: sample((t) => Math.exp(bandHi(mu, sigma, t)), 0, T, n),
        dn: sample((t) => Math.exp(bandLo(mu, sigma, t)), 0, T, n),
        mean: sample((t) => gbmMean(mu, sigma, t), 0, T, n),
      }
    return {
      centre: sample(() => mu, sim.dt, T, n),
      up: sample((t) => mu + (2 * sigma) / Math.sqrt(t), sim.dt, T, n),
      dn: sample((t) => mu - (2 * sigma) / Math.sqrt(t), sim.dt, T, n),
      mean: null,
    }
  }, [view, mu, sigma, T, sim.dt])
  // vertical range
  let yr: [number, number]
  let clipped = false
  {
    const [pl, ph] = extent(sim.paths, sim.t, view === 'W' ? (w) => w : view === 'X' ? (w) => Math.exp(w) : (w, t) => w / t, view === 'R')
    if (view === 'W') yr = pad(Math.min(pl, bandLo(mu, sigma, T), 0), Math.max(ph, bandHi(mu, sigma, T), 0))
    else if (view === 'X') yr = [0, Math.max(ph, Math.exp(bandHi(mu, sigma, T)), gbmMean(mu, sigma, T)) * 1.05]
    else if (auto) yr = pad(Math.min(pl, mu - 2 * sigma / Math.sqrt(T)), Math.max(ph, mu + 2 * sigma / Math.sqrt(T)))
    else {
      yr = [-3, 3]
      clipped = pl < -3 || ph > 3 || mu + (2 * sigma) / Math.sqrt(sim.dt) > 3
    }
  }
  const tTicks = niceTicks(0, T, 6)
  const yLabel = view === 'W' ? 'W(t)' : view === 'X' ? 'X(t) = exp(W(t))' : 'R(t) = W(t)/t'
  const tooMany = !ok
  const alpha = P > 20 ? 0.6 : 0.9
  return (
    <Fig
      id="i17-1"
      number="17.3"
      kind="Interactive"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="Simulate Brownian motion with drift, its geometric Brownian motion and its average log return."
      note="Each path is built from independent normal increments with mean μΔt and standard deviation σ√Δt, which reproduces the exact distribution at the grid times. Switch views to see the same paths as a log price W, a price e^W, and an average return W/t. The bands are pointwise ±2 standard deviation (about 95%) limits."
    >
      <ChartPlot x={[0, T]} y={yr} xTicks={tTicks} yTicks={niceTicks(yr[0], yr[1], 6)} yFormat={(v) => fmt(v, Math.abs(yr[1] - yr[0]) < 3 ? 2 : Math.abs(yr[1] - yr[0]) < 30 ? 1 : 0)} xLabel="t (years)" yLabel={yLabel} height={(w) => Math.min(400, Math.max(280, w * 0.66))} label={`${P} simulated paths of ${view === 'W' ? 'Brownian motion with drift' : view === 'X' ? 'geometric Brownian motion e to the W' : 'the average log return W over t'} for μ = ${fmt(mu, 2)}, σ = ${fmt(sigma, 2)}, T = ${fmt(T, 2)} years and ${sim.m} grid steps, with the ${view === 'X' ? 'median, plus or minus two standard deviation quantile curves and mean' : view === 'W' ? 'mean line and plus or minus two standard deviation curves' : 'drift level and the funnel μ plus or minus 2σ over √t'}.`}>
        {(c: ChartCtx) => (
          <g>
            <ClipBox c={c}>
              {yr[0] < 0 && yr[1] > 0 ? <HRule c={c} y={0} series="muted" dashed={false} width={1} /> : null}
              {paths.map((p, j) => (
                <Trace key={j} pts={p} c={c} series={SERIES[j % 4]} width={1} opacity={alpha} />
              ))}
              <Trace pts={curves.up} c={c} series="lib-c1" width={2} />
              <Trace pts={curves.dn} c={c} series="lib-c1" width={2} />
              <Trace pts={curves.centre} c={c} series="lib-c2" width={3} />
              {curves.mean ? <Trace pts={curves.mean} c={c} series="lib-c3" width={2} dashed /> : null}
            </ClipBox>
            {clipped ? <HaloText x={c.box.r - 4} y={c.box.t + 14} anchor="end" size={11}>early values clipped</HaloText> : null}
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <li>Thin lines: {P} simulated path{P === 1 ? '' : 's'} on a grid of {sim.m.toLocaleString('en-US')} steps (seed {sim.inputs.seed}).</li>
        <LegendItem series="lib-c2">{view === 'W' ? 'mean μt' : view === 'X' ? 'median e^{μt}' : 'drift μ'} (thick)</LegendItem>
        <LegendItem series="lib-c1">{view === 'W' ? 'μt ± 2σ√t' : view === 'X' ? 'e^{μt ± 2σ√t}' : 'μ ± 2σ/√t'}</LegendItem>
        {view === 'X' ? <LineKey series="lib-c3" style="dashed">mean e^{'{'}μt + σ²t/2{'}'}</LineKey> : null}
      </ul>
      <div className="mt-5">
        <ControlGrid max={2}>
          <StrictSliderField name="μ" message={range(-1, 1)} label="Drift μ" value={st.mu} min={-1} max={1} step={0.01} unit="per year" format={(v) => fmt(v, 2)} onChange={(v) => set({ mu: v })} />
          <StrictSliderField name="σ" message={range(0.05, 1)} label="Volatility σ" value={st.sigma} min={0.05} max={1} step={0.01} unit="per √year" format={(v) => fmt(v, 2)} onChange={(v) => set({ sigma: v })} />
          <StrictSliderField name="T" message={range(0.25, 10)} label="Horizon T" value={st.T} min={0.25} max={10} step={0.25} unit="years" format={(v) => fmt(v, 2)} onChange={(v) => set({ T: v })} />
          <StrictSliderField name="s" message={range(4, 1000)} label="Increments per year s" value={st.s} min={4} max={1000} step={1} format={(v) => String(v)} onChange={(v) => set({ s: v })} />
          <StrictSliderField name="P" message={range(1, 200)} label="Paths P" value={st.P} min={1} max={200} step={1} format={(v) => String(v)} onChange={(v) => set({ P: v })} />
          <StrictSliderField name="Seed" message={range(1, 99999)} label="Seed" value={st.seed} min={1} max={99999} step={1} format={(v) => String(v)} onChange={(v) => set({ seed: v })} />
        </ControlGrid>
        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Toggle label="View" options={[{ value: 'W', label: 'W' }, { value: 'X', label: 'X = e^W' }, { value: 'R', label: 'R = W/t' }]} value={view} onChange={(v) => setView(v as View)} />
          <Inactive off={view !== 'R'}>
            <Toggle label="Auto range (view R only)" options={[{ value: 'off', label: 'Fixed ±3' }, { value: 'on', label: 'Auto range' }]} value={auto ? 'on' : 'off'} onChange={(v) => setAuto(v === 'on')} />
          </Inactive>
        </div>
        <ButtonRow>
          <ActionButton onClick={() => set({ seed: st.seed >= 99999 ? 1 : st.seed + 1 })}>New paths</ActionButton>
          <ResetButton
            onClick={() => {
              setSt(I171_DEFAULT)
              setView('W')
              setAuto(false)
            }}
          />
        </ButtonRow>
      </div>
      <Lines>
        {tooMany ? <p role="status">Too many steps × paths; reduce s, T or P. Showing the last valid result: m = {sim.m}, P = {P}, seed {sim.inputs.seed}.</p> : null}
        {view === 'R' ? <p role="status">R(0) = 0/0 has no value; the lecture plots it as 0</p> : null}
        {P === 1 ? <p role="status">one path: use more paths for a frequency</p> : null}
      </Lines>
      <div className="mt-3" aria-live="polite">
        <StatGrid cols={3}>
          <Stat label="Δt = T/m" value={fmt(r.dt, 6)} />
          <Stat label="Increment mean μΔt" value={fmt(r.incMean, 7)} />
          <Stat label="Increment SD σ√Δt" value={fmt(r.incSd, 6)} />
          <Stat label="Band at T: μT ± 2σ√T" value={interval(r.band[0], r.band[1])} />
          <Stat label="Theory P(W(T) outside band) = 1 − (2Φ(2) − 1)" value={p4(THEORY_OUTSIDE)} />
          <Stat label="Simulated fraction of paths ending outside band" value={p4(r.outsideSim)} sub={P === 1 ? 'one path: use more paths for a frequency' : undefined} />
          <Stat label="Sample mean of W(T) ± SE σ√T/√P" value={`${p4(r.meanW)} ± ${p4(r.se)}`} sub={`theory μT = ${p4(r.theoryMean)}`} />
          {view === 'X' ? (
            <>
              <Stat label="Median e^{μT}" value={p4(r.median)} />
              <Stat label="Mean e^{μT + σ²T/2}" value={p4(r.gbmMean)} />
              <Stat label="Theory P(X(T) > mean) = 1 − Φ(σ√T/2)" value={p4(r.pAboveMean)} />
            </>
          ) : null}
          {view === 'R' ? (
            <>
              <Stat label="R(T) band μ ± 2σ/√T" value={interval(r.rBand[0], r.rBand[1])} />
              <Stat label="Theory P(R(T) < 0) = Φ(−μ√T/σ)" value={p4(r.pRNeg)} />
              <Stat label="Years for ±0.05 band: (2σ/0.05)²" value={fmt(r.yearsFor005, 1)} />
            </>
          ) : null}
        </StatGrid>
      </div>
    </Fig>
  )
}

/* ───────────── f17-2 ───────────── */

function F172Fig() {
  const sim = useMemo(() => f171Sim(50), [])
  const { mu, sigma, T } = F17
  const pts = useMemo(() => sim.paths.map((w) => thinPoints(w.map((v) => Math.exp(v)), (k) => sim.t[k], 500)), [sim])
  const [, hi0] = extent(sim.paths, sim.t, (w) => Math.exp(w))
  const top = Math.max(hi0, Math.exp(bandHi(mu, sigma, T))) * 1.05
  const med = useMemo(() => sample((t) => gbmMedian(mu, t), 0, T, 200), [mu, T])
  const up = useMemo(() => sample((t) => Math.exp(bandHi(mu, sigma, t)), 0, T, 200), [mu, sigma, T])
  const dn = useMemo(() => sample((t) => Math.exp(bandLo(mu, sigma, t)), 0, T, 200), [mu, sigma, T])
  const mean = useMemo(() => sample((t) => gbmMean(mu, sigma, t), 0, T, 200), [mu, sigma, T])
  const r = bmReadouts(sim)
  return (
    <Fig
      id="f17-2"
      number="17.4"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="Fifty simulated paths of geometric Brownian motion with the median curve, the ±2 standard deviation quantile curves and the mean."
      note="The 50 log-price paths of the lecture's second plot, exponentiated. Because the exponential preserves order, the curves e^{μt ± 2σ√t} are still the 2.3% and 97.7% points and e^{μt} is the median; the dashed mean curve, not drawn in the lecture, sits above the median because a few paths become very large."
    >
      <ChartPlot x={[0, T]} y={[0, top]} xTicks={[0, 1, 2, 3, 4]} yTicks={niceTicks(0, top, 6)} yFormat={(v) => fmt(v, 0)} xLabel="t (years)" yLabel="X(t) = exp(W(t))" height={(w) => Math.min(420, Math.max(290, w * 0.68))} label={`Fifty simulated paths of geometric Brownian motion with drift 0.30 and volatility 0.40 over four years. At t = 4 the lower quantile curve is ${fmt(Math.exp(bandLo(mu, sigma, 4)), 4)}, the median ${fmt(r.median, 4)}, the upper quantile curve ${fmt(Math.exp(bandHi(mu, sigma, 4)), 4)} and the mean ${fmt(r.gbmMean, 4)}.`}>
        {(c: ChartCtx) => (
          <g>
            <HRule c={c} y={0} series="muted" dashed={false} width={1} />
            <ClipBox c={c}>
              {pts.map((p, j) => (
                <Trace key={j} pts={p} c={c} series={SERIES[j % 4]} width={1} opacity={0.5} />
              ))}
              <Trace pts={up} c={c} series="lib-c1" width={2} />
              <Trace pts={dn} c={c} series="lib-c1" width={2} />
              <Trace pts={mean} c={c} series="lib-c3" width={2} dashed />
              <Trace pts={med} c={c} series="lib-c2" width={3} />
            </ClipBox>
            <HaloText x={c.sx(T) - 4} y={c.sy(Math.exp(bandHi(mu, sigma, T))) - 6} anchor="end" series="lib-c1" size={11}>e^(μt+2σ√t)</HaloText>
            <HaloText x={c.sx(T) - 4} y={c.sy(gbmMean(mu, sigma, T)) - 6} anchor="end" series="lib-c3" size={11}>mean</HaloText>
            <HaloText x={c.sx(T) - 4} y={c.sy(gbmMedian(mu, T)) + 15} anchor="end" series="lib-c2" size={11}>median</HaloText>
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <li>Thin lines: 50 simulated paths X = e^W (seed {F17.seed}).</li>
        <LegendItem series="lib-c2">median e^{'{'}μt{'}'}: {fmt(r.median, 4)} at t = 4</LegendItem>
        <LegendItem series="lib-c1">e^{'{'}μt ± 2σ√t{'}'}: {fmt(Math.exp(bandLo(mu, sigma, 4)), 4)} and {fmt(Math.exp(bandHi(mu, sigma, 4)), 4)} at t = 4</LegendItem>
        <LineKey series="lib-c3" style="dashed">mean e^{'{'}μt + σ²t/2{'}'}: {fmt(r.gbmMean, 4)} at t = 4; P(X(4) &gt; mean) = {fmt(r.pAboveMean, 4)}</LineKey>
      </ul>
    </Fig>
  )
}

/* ───────────── f17-3 ───────────── */

function F173Fig() {
  const sim = useMemo(() => f171Sim(50), [])
  const { mu, sigma, T } = F17
  const pts = useMemo(() => sim.paths.map((w) => thinPoints(w.subarray(1), (k) => sim.t[k + 1], 1100).map((p) => [p[0], p[1] / p[0]] as [number, number])), [sim])
  const up = useMemo(() => sample((t) => mu + (2 * sigma) / Math.sqrt(t), 1 / F17.s, T, 400), [mu, sigma, T])
  const dn = useMemo(() => sample((t) => mu - (2 * sigma) / Math.sqrt(t), 1 / F17.s, T, 400), [mu, sigma, T])
  const entry = funnelEntry(mu, sigma, 3)
  return (
    <Fig
      id="f17-3"
      number="17.5"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="The cumulative average log return of 50 simulated paths converges slowly to the drift."
      note="Each curve is the annualized log return from time 0 to t of one simulated path. The funnel narrows only like 1/√t: after four years the 95% band is still from −10% to 70% a year. Early values, which reach about ±13, are clipped by the vertical range, as in the lecture's rescaled plot."
    >
      <ChartPlot x={[0, T]} y={[-3, 3]} xTicks={[0, 1, 2, 3, 4]} yTicks={[-3, -2, -1, 0, 1, 2, 3]} yFormat={(v) => fmt(v, 0)} xLabel="t (years)" yLabel="Average log return" height={(w) => Math.min(400, Math.max(280, w * 0.66))} label={`Cumulative average log return W(t)/t of 50 simulated paths, clipped to the range minus 3 to 3, with the drift line 0.30 and the funnel 0.30 plus or minus 0.80 over √t. At t = 1 the band is from ${fmt(mu - 0.8, 1)} to ${fmt(mu + 0.8, 1)}; at t = 4 from ${fmt(mu - 0.4, 1)} to ${fmt(mu + 0.4, 1)}.`}>
        {(c: ChartCtx) => (
          <g>
            <HRule c={c} y={0} series="muted" dashed={false} width={1} />
            <ClipBox c={c}>
              {pts.map((p, j) => (
                <Trace key={j} pts={p} c={c} series={SERIES[j % 4]} width={1} opacity={0.5} />
              ))}
              <Trace pts={up} c={c} series="lib-c1" width={2} />
              <Trace pts={dn} c={c} series="lib-c1" width={2} />
              <Trace pts={[[0, mu], [T, mu]]} c={c} series="lib-c2" width={3} />
            </ClipBox>
            <HaloText x={c.box.l + 6} y={c.sy(mu) - 6} series="lib-c2" size={11.5}>μ = 0.30</HaloText>
            <HaloText x={c.sx(1.1)} y={c.sy(mu + 0.8) - 22} series="lib-c1" size={11.5}>μ ± 2σ/√t</HaloText>
            <HaloText x={c.sx(T) - 4} y={c.sy(mu + 0.4) - 8} anchor="end" size={11.5}>±0.40 after 4 years</HaloText>
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <li>Thin lines: R = W/t for the 50 paths of the previous figure; t = 0 has no value (0/0) and is omitted (the lecture sets it to 0).</li>
        <LegendItem series="lib-c2">drift μ = 0.30</LegendItem>
        <LegendItem series="lib-c1">μ ± 2σ/√t: leaves the frame at t = {fmt(entry.upper, 4)} (upper, at 3) and t = {fmt(entry.lower, 4)} (lower, at −3)</LegendItem>
      </ul>
    </Fig>
  )
}

/* ───────────── f17-4 ───────────── */

function F174Fig() {
  const data = useMemo(() => f174Data(), [])
  const lam = 24
  const yMax = Math.max(36, data.maxN + 2)
  const [p0, p1, p2] = stepProbabilities((lam * 1) / 252)
  const mean: [number, number][] = [[0, 0], [1, lam]]
  const up = useMemo(() => sample((t) => lam * t + 2 * Math.sqrt(lam * t), 0, 1, 200), [])
  const dn = useMemo(() => sample((t) => lam * t - 2 * Math.sqrt(lam * t), 0, 1, 200), [])
  /** Top of the vertical rise at an event: the second of the two polyline points at that time. */
  const top = (j: number, t: number) => data.paths[j].pts.find((q, idx, a) => q[0] === t && idx > 0 && a[idx - 1][0] === t)?.[1]
  const doubles = data.paths.flatMap((p, j) => p.events.filter((e) => e.count >= 2).map((e) => ({ j, t: e.t, y: top(j, e.t) ?? 0 })))
  const first = doubles[0]
  return (
    <Fig
      id="f17-4"
      number="17.6"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="Five simulated Poisson paths with rate 24 per year, with the mean line and ±2 standard deviation curves."
      note="Five simulated paths of a Poisson process with 24 events per year on a daily grid, as in Problem Set 5. Each daily increment is an independent Poisson count with mean 24/252; on about 91% of days nothing happens. Mean and variance both equal 24t."
    >
      <ChartPlot x={[0, 1]} y={[0, yMax]} xTicks={[0, 0.25, 0.5, 0.75, 1]} xFormat={(v) => fmt(v, 2)} yTicks={Array.from({ length: Math.floor(yMax / 5) + 1 }, (_, i) => i * 5)} yFormat={(v) => String(v)} xLabel="t (years)" yLabel="N(t)" height={(w) => Math.min(400, Math.max(280, w * 0.66))} label={`Five simulated Poisson paths with rate 24 per year over one year on a daily grid, drawn as step functions, with the mean line 24t and the curves 24t plus or minus 2√(24t). At t = 1 the band is from 14.20 to 33.80. ${doubles.length > 0 ? `${doubles.length} step${doubles.length === 1 ? '' : 's'} of height two or more, marked with circles.` : ''}`}>
        {(c: ChartCtx) => (
          <g>
            <ClipBox c={c}>
              {data.paths.map((p, j) => (
                <Trace key={j} pts={p.pts} c={c} series={j < 4 ? SERIES[j] : 'muted'} width={1.5} />
              ))}
              <Trace pts={up} c={c} series="lib-c1" width={2} />
              <Trace pts={dn} c={c} series="lib-c1" width={2} />
              <Trace pts={mean} c={c} series="lib-c2" width={3} dashed />
            </ClipBox>
            {doubles.map((d, i) => (
              <ChartMarker key={i} c={c} at={[d.t, d.y]} shape="ring" series="lib-ink" size={5} title="2 events in one day" />
            ))}
            {first ? <HaloText x={c.sx(first.t) + (first.t > 0.6 ? -9 : 9)} y={c.sy(first.y) - 10} anchor={first.t > 0.6 ? 'end' : 'start'} size={11}>2 events in one day</HaloText> : null}
            <HaloText x={c.sx(0.62)} y={c.sy(24 * 0.62) + 16} series="lib-c2" size={11.5}>λt</HaloText>
            <HaloText x={c.sx(0.45)} y={c.sy(24 * 0.45 + 2 * Math.sqrt(24 * 0.45)) - 8} series="lib-c1" size={11.5}>λt ± 2√(λt)</HaloText>
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <li>Thin lines: five simulated paths (seed {data.seed}); right-continuous steps, jumps drawn vertically.</li>
        <LegendItem series="lib-c2">mean λt = 24t (dashed)</LegendItem>
        <LegendItem series="lib-c1">λt ± 2√(λt); at t = 1 the band is [14.20, 33.80]</LegendItem>
        <li>Per day: P(no event) = {fmt(p0, 6)}, P(one) = {fmt(p1, 6)}, P(two or more) = {fmt(p2, 6)}.</li>
      </ul>
    </Fig>
  )
}

/* ───────────── i17-2 ───────────── */

const METHOD_NAME: Record<PMethod, string> = { grid: 'Grid Poisson', bernoulli: 'Bernoulli', gaps: 'Exponential gaps' }

function I172Fig() {
  const [st, setSt] = useState<PInputs>(I172_DEFAULT)
  const set = (p: Partial<PInputs>) => setSt((s) => ({ ...s, ...p }))
  const d = useDeferredValue(st)
  const invalid = bernoulliInvalid(d)
  const ok = poissonWithinBudget(d)
  const fresh = useMemo<PoissonSim | null>(() => (ok && !invalid ? simulatePoisson(d) : null), [ok, invalid, d])
  const [last, setLast] = useState<PoissonSim | null>(null)
  useEffect(() => {
    if (fresh) setLast(fresh)
  }, [fresh])
  const sim: PoissonSim | null = invalid ? null : (fresh ?? last ?? simulatePoisson(I172_DEFAULT))
  const p = sim ? sim.inputs : d
  const th = useMemo(() => poissonTheory(p), [p])
  const theta = thetaOf(p)
  const lt = p.lambda * p.T
  const bands = useMemo(() => {
    const n = 200
    const centre = (t: number) => (p.process === 'counting' ? p.lambda * t : p.process === 'compensated' ? 0 : p.lambda * p.a * t)
    const sdv = (t: number) => (p.process === 'compound' ? Math.sqrt(p.lambda * (p.a * p.a + p.b * p.b) * t) : Math.sqrt(p.lambda * t))
    return { centre: sample(centre, 0, p.T, n), up: sample((t) => centre(t) + 2 * sdv(t), 0, p.T, n), dn: sample((t) => centre(t) - 2 * sdv(t), 0, p.T, n) }
  }, [p])
  let yr: [number, number] = [0, 1]
  if (sim) {
    let lo = Math.min(...bands.dn.map((q) => q[1]))
    let hi = Math.max(...bands.up.map((q) => q[1]))
    for (const path of sim.paths) for (const q of path.pts) {
      if (q[1] < lo) lo = q[1]
      if (q[1] > hi) hi = q[1]
    }
    if (p.process === 'counting') lo = Math.min(lo, 0)
    yr = pad(lo, hi)
    if (p.process === 'counting') yr[0] = Math.min(0, yr[0] > 0 ? 0 : yr[0])
  }
  // histogram
  const hist = useMemo(() => {
    if (!sim || p.process !== 'counting') return null
    const sd = Math.sqrt(lt)
    const lo = Math.max(0, Math.floor(lt - 4 * sd))
    const hi = Math.ceil(lt + 4 * sd)
    const freq = countHistogram(sim.terminal, lo, hi)
    const pmf = freq.map((_, i) => poissonPmf(lo + i, lt))
    return { lo, hi, freq, pmf, top: Math.max(...freq, ...pmf) * 1.15 }
  }, [sim, p.process, lt])
  const doubles = sim ? sim.paths.flatMap((q) => (p.method === 'grid' && p.process === 'counting' ? q.events.filter((e) => e.count >= 2).map((e) => [e.t, q.events.filter((x) => x.t <= e.t).reduce((s, x) => s + x.count, 0)] as [number, number]) : [])) : []
  const procName = p.process === 'counting' ? 'N(T)' : p.process === 'compensated' ? 'N(T) − λT' : 'Y(T)'
  const bernoulliFull = p.method === 'bernoulli' && Math.abs(theta - 1) < 1e-12
  return (
    <Fig
      id="i17-2"
      number="17.7"
      kind="Interactive"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="Simulate Poisson and compound Poisson paths by the grid, Bernoulli and exponential-gap methods."
      note="Each method builds the path from independent pieces: Poisson counts per grid step, a single coin flip per step, or exponential waiting times between events. Compare the simulated variance of the year-end count with λT: only the Bernoulli shortcut falls short, by the factor 1 − λΔt."
    >
      {sim ? (
        <div className="@container">
          <div className="grid grid-cols-1 gap-6 @min-[40rem]:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
            <Panel title={`${sim.paths.length} simulated path${sim.paths.length === 1 ? '' : 's'}: ${p.process === 'counting' ? 'counting N(t)' : p.process === 'compensated' ? 'compensated N(t) − λt' : 'compound Poisson Y(t)'}`}>
              <ChartPlot x={[0, p.T]} y={yr} xTicks={niceTicks(0, p.T, 5)} xFormat={(v) => fmt(v, 2)} yTicks={niceTicks(yr[0], yr[1], 6)} yFormat={(v) => fmt(v, Math.abs(yr[1] - yr[0]) < 0.5 ? 3 : Math.abs(yr[1] - yr[0]) < 5 ? 1 : 0)} xLabel="t (years)" yLabel={p.process === 'counting' ? 'N(t)' : p.process === 'compensated' ? 'N(t) − λt' : 'Y(t)'} height={(w) => Math.min(380, Math.max(260, w * 0.7))} label={`${sim.paths.length} simulated ${p.process} paths by the ${METHOD_NAME[p.method]} method with λ = ${p.lambda}, T = ${fmt(p.T, 2)} and ${p.m} grid steps, with the mean curve and plus or minus two standard deviation curves.`}>
                {(c: ChartCtx) => (
                  <g>
                    <ClipBox c={c}>
                      {yr[0] < 0 && yr[1] > 0 ? <HRule c={c} y={0} series="muted" dashed={false} width={1} /> : null}
                      {sim.paths.map((q, j) => (
                        <Trace key={j} pts={q.pts} c={c} series={SERIES[j % 4]} width={1.5} />
                      ))}
                      <Trace pts={bands.up} c={c} series="lib-c2" width={2} />
                      <Trace pts={bands.dn} c={c} series="lib-c2" width={2} />
                      <Trace pts={bands.centre} c={c} series="lib-c2" width={3} dashed />
                    </ClipBox>
                    {doubles.map((q, i) => (
                      <ChartMarker key={i} c={c} at={q} shape="ring" series="lib-ink" size={4} title="2 or more events in one step" />
                    ))}
                  </g>
                )}
              </ChartPlot>
            </Panel>
            <Panel title="Terminal values">
              {hist ? (
                <ChartPlot x={[hist.lo - 0.5, hist.hi + 0.5]} y={[0, hist.top]} xTicks={(w) => { const t = niceTicks(hist.lo, hist.hi, w < 300 ? 3 : 5); return t.filter((v) => Number.isInteger(v)) }} yTicks={niceTicks(0, hist.top, 4)} yFormat={(v) => fmt(v, 2)} xLabel={`${procName} (simulated, ${p.R.toLocaleString('en-US')} replications)`} yLabel="relative frequency" height={(w) => Math.min(380, Math.max(260, w * 0.9))} label={`Histogram of ${p.R} simulated values of N(T) by the ${METHOD_NAME[p.method]} method, with the Poisson probability mass function with mean ${fmt(lt, 2)} as dots.`}>
                  {(c: ChartCtx) => (
                    <g>
                      {hist.freq.map((f, i) => (
                        <SBar key={i} c={c} x={hist.lo + i} w={0.85} to={f} series="lib-c3" opacity={0.75} />
                      ))}
                      {hist.pmf.map((q, i) => (
                        <ChartMarker key={i} c={c} at={[hist.lo + i, q]} series="lib-c4" size={2.5} />
                      ))}
                    </g>
                  )}
                </ChartPlot>
              ) : (
                <p className="rounded-sm border border-line px-3 py-6 text-center text-sm text-ink-muted" role="note">histogram shown for the counting process only</p>
              )}
            </Panel>
          </div>
        </div>
      ) : null}
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Thin lines: simulated paths (colours cycle)</LegendItem>
        <LegendItem series="lib-c2">Mean (dashed) and ±2 SD curves</LegendItem>
        {hist ? <LegendItem series="lib-c3">Histogram of simulated terminal counts</LegendItem> : null}
        {hist ? <LegendItem series="lib-c4">Poisson(λT) probability mass function (dots)</LegendItem> : null}
        {p.method === 'grid' && p.process === 'counting' ? <li>Circles mark steps of height 2 or more.</li> : null}
      </ul>
      <div className="mt-5">
        <ControlGrid max={2}>
          <StrictSliderField name="λ" message={range(1, 100)} label="Rate λ" value={st.lambda} min={1} max={100} step={1} unit="events per year" format={(v) => String(v)} onChange={(v) => set({ lambda: v })} />
          <StrictSliderField name="T" message={range(0.25, 5)} label="Horizon T" value={st.T} min={0.25} max={5} step={0.25} unit="years" format={(v) => fmt(v, 2)} onChange={(v) => set({ T: v })} />
          <LogSliderField label="Grid steps m" value={st.m} min={4} max={5000} rangeMessage={range(4, 5000)} onChange={(v) => set({ m: v })} />
          <StrictSliderField name="Paths shown" message={range(1, 20)} label="Paths shown" value={st.show} min={1} max={20} step={1} format={(v) => String(v)} onChange={(v) => set({ show: v })} />
          <StrictSliderField name="R" message={range(500, 20000)} label="Replications R" value={st.R} min={500} max={20000} step={500} format={(v) => String(v)} onChange={(v) => set({ R: v })} />
          <StrictSliderField name="Seed" message={range(1, 99999)} label="Seed" value={st.seed} min={1} max={99999} step={1} format={(v) => String(v)} onChange={(v) => set({ seed: v })} />
          <Inactive off={st.process !== 'compound'} onUse={() => set({ process: 'compound' })}>
            <StrictSliderField name="a" message={range(-0.05, 0.05)} label="Jump mean a" value={st.a} min={-0.05} max={0.05} step={0.001} format={(v) => fmt(v, 3)} onChange={(v) => set({ a: v })} />
          </Inactive>
          <Inactive off={st.process !== 'compound'} onUse={() => set({ process: 'compound' })}>
            <StrictSliderField name="b" message={range(0.001, 0.1)} label="Jump SD b" value={st.b} min={0.001} max={0.1} step={0.001} format={(v) => fmt(v, 3)} onChange={(v) => set({ b: v })} />
          </Inactive>
        </ControlGrid>
        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Toggle label="Method" options={[{ value: 'grid', label: 'Grid Poisson' }, { value: 'bernoulli', label: 'Bernoulli' }, { value: 'gaps', label: 'Exponential gaps' }]} value={st.method} onChange={(v) => set({ method: v as PMethod })} />
          <Toggle label="Process" options={[{ value: 'counting', label: 'Counting' }, { value: 'compensated', label: 'Compensated' }, { value: 'compound', label: 'Compound' }]} value={st.process} onChange={(v) => set({ process: v as PProcess })} />
        </div>
        <ButtonRow>
          <ActionButton onClick={() => set({ seed: st.seed >= 99999 ? 1 : st.seed + 1 })}>New paths</ActionButton>
          <ResetButton onClick={() => setSt(I172_DEFAULT)} />
        </ButtonRow>
      </div>
      <Lines>
        {invalid ? <p role="status">Bernoulli method invalid: λΔt = θ &gt; 1 (a probability cannot exceed 1); increase m. θ = {fmt(thetaOf(d), 3)}</p> : null}
        {!ok && !invalid ? <p role="status">Too much work; reduce m, R or λT (work {poissonWork(d).toExponential(1)} exceeds 2×10⁷). Showing the last valid result: λ = {p.lambda}, T = {fmt(p.T, 2)}, m = {p.m}, {METHOD_NAME[p.method]}.</p> : null}
        {bernoulliFull && !invalid ? <p role="status">λΔt = 1: Bernoulli puts an event in every step; variance 0 instead of λT</p> : null}
        {st.process !== 'counting' && sim ? <p role="status">histogram shown for the counting process only</p> : null}
      </Lines>
      <div className="mt-3" aria-live="polite">
        <StatGrid cols={3}>
          <Stat label="λΔt" value={fmt(th.theta, 6)} />
          <Stat label="P(two or more events in one step) = 1 − e^{−λΔt}(1 + λΔt)" value={fmt(th.pTwo, 6)} />
          <Stat label="Expected steps with ≥ 2 events = m × that" value={fmt(th.expectedTwo, 3)} />
          <Stat label="Theory mean of N(T) = λT" value={fmt(th.meanN, 3).replace(/\.?0+$/, '')} />
          <Stat label="Theory variance of N(T) = λT" value={fmt(th.varN, 3).replace(/\.?0+$/, '')} />
          <Stat label="Bernoulli-method variance λT(1 − λΔt)" value={fmt(th.varBernoulli, 3)} />
          <Stat label={`Simulated mean of ${procName} (${METHOD_NAME[p.method]})`} value={sim ? fmt(sim.mean, 3) : '—'} />
          <Stat label={`Simulated variance of ${procName} (${METHOD_NAME[p.method]})`} value={sim ? fmt(sim.variance, 3) : '—'} />
          {p.process === 'compound' ? <Stat label="Theory mean λTa" value={fmt(th.mean, 6)} /> : null}
          {p.process === 'compound' ? <Stat label="Theory variance λT(a² + b²)" value={fmt(th.variance, 6)} /> : null}
          {p.method === 'gaps' ? <Stat label="Mean gap 1/λ in trading days = 252/λ" value={fmt(th.meanGapDays, 2)} /> : null}
        </StatGrid>
      </div>
    </Fig>
  )
}

/* ───────────── f17-5 ───────────── */

function F175Fig() {
  const xs = useMemo(() => sample((x) => x, -0.08, 0.08, 400).map((q) => q[0]), [])
  const lg = (v: number) => Math.log10(Math.max(v, 1e-300))
  const mix = useMemo(() => xs.map((x) => [x, lg(mixtureDensity(x))] as [number, number]), [xs])
  const nor = useMemo(() => xs.map((x) => [x, lg(normalSameVariance(x))] as [number, number]), [xs])
  const tails = tailProbabilities(F175.cut)
  const cross = useMemo(() => densityCrossing(), [])
  const sd = Math.sqrt(dailyVariance())
  const rightTail = mix.filter((q) => q[0] >= F175.cut)
  const leftTail = mix.filter((q) => q[0] <= -F175.cut)
  const floor = -6
  const yTicks = [-6, -5, -4, -3, -2, -1, 0, 1, 2]
  return (
    <Fig
      id="f17-5"
      number="17.1"
      evidence="FORMAL MODEL"
      title="The daily return density of a Poisson jump diffusion compared with a normal density of the same variance, on a logarithmic scale."
      note="Daily log-return densities for a jump diffusion with 25 jumps a year of typical size 2% and for a normal distribution with the same variance. On the logarithmic scale the normal density is a parabola; the jump diffusion has a higher peak and much heavier tails, which come from the days with a jump."
    >
      <ChartPlot x={[-0.08, 0.08]} y={[floor, 2]} xTicks={(w) => (w < 420 ? [-0.08, -0.04, 0, 0.04, 0.08] : [-0.08, -0.06, -0.04, -0.02, 0, 0.02, 0.04, 0.06, 0.08])} xFormat={(v) => fmt(v, 2)} yTicks={yTicks} yFormat={pow10} xLabel="daily log return" yLabel="density (log scale)" height={(w) => Math.min(420, Math.max(300, w * 0.72))} label={`Daily return densities on a logarithmic vertical axis from 10 to the minus 6 to 100. The jump diffusion has peak ${fmt(mixtureDensity(0), 2)} against ${fmt(normalSameVariance(0), 2)} for the normal of the same variance, but at 0.05 its density is ${fmt(mixtureDensity(0.05), 4)} against ${fmt(normalSameVariance(0.05), 5)}. The curves cross at ${fmt(cross, 4)}, about ${fmt(cross / sd, 1)} standard deviations. The probability of a move beyond 5 percent is ${fmt(tails.mixture, 4)} against ${fmt(tails.normal, 4)}.`}>
        {(c: ChartCtx) => (
          <g>
            <ClipBox c={c}>
              <Area pts={[[F175.cut, floor], ...rightTail, [0.08, floor]]} c={c} series="lib-c1" opacity={0.2} />
              <Area pts={[[-0.08, floor], ...leftTail, [-F175.cut, floor]]} c={c} series="lib-c1" opacity={0.2} />
              <Trace pts={nor} c={c} series="lib-c2" width={2} dashed />
              <Trace pts={mix} c={c} series="lib-c1" width={2} />
            </ClipBox>
            <VRule c={c} x={F175.cut} series="muted" dotted dashed={false} />
            <VRule c={c} x={-F175.cut} series="muted" dotted dashed={false} />
            <VRule c={c} x={cross} series="lib-ink" dotted dashed={false} width={1} />
            <VRule c={c} x={-cross} series="lib-ink" dotted dashed={false} width={1} />
            <HaloText x={c.sx(F175.cut) + 4} y={c.box.t + 13} size={11}>+5%</HaloText>
            <HaloText x={c.sx(-F175.cut) - 4} y={c.box.t + 13} anchor="end" size={11}>−5%</HaloText>
            <HaloText x={c.sx(0.012)} y={c.sy(0.2)} series="lib-c1" size={11.5}>jump diffusion</HaloText>
            <HaloText x={c.sx(0.012)} y={c.sy(0.2) + 14} series="lib-c2" size={11.5}>normal, same variance</HaloText>
            <HaloText x={c.sx(cross) - 4} y={c.sy(-1.3)} anchor="end" size={11}>cross at {fmt(cross, 3)} ({fmt(cross / sd, 1)} SD)</HaloText>
            <HaloText x={c.sx(0.082 - 0.002)} y={c.box.b - 10} anchor="end" size={11}>tails shaded</HaloText>
            <HaloText x={c.box.l + 8} y={c.box.t + 28} size={11.5}>P(|X| &gt; 5%): {fmt(tails.mixture, 4)} vs {fmt(tails.normal, 4)}</HaloText>
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">jump diffusion: Poisson mixture of normals (σ = 0.20, λ = 25, J ~ N(0, 0.02²), Δt = 1/252); shaded: tails beyond ±5%</LegendItem>
        <LineKey series="lib-c2" style="dashed">normal with the same variance (SD {fmt(sd, 6)})</LineKey>
        <li>Peak: {fmt(mixtureDensity(0), 2)} against {fmt(normalSameVariance(0), 2)}; at 0.05: {fmt(mixtureDensity(0.05), 4)} against {fmt(normalSameVariance(0.05), 5)}; P(|X| &gt; 5%) is {fmt(tails.mixture / tails.normal, 1)} times as likely.</li>
      </ul>
    </Fig>
  )
}

export function Ch17Visual({ id }: { id: string }) {
  switch (id) {
    case 'f17-5':
      return <F175Fig />
    case 'f17-1':
      return <F171Fig />
    case 'i17-1':
      return <I171Fig />
    case 'f17-2':
      return <F172Fig />
    case 'f17-3':
      return <F173Fig />
    case 'f17-4':
      return <F174Fig />
    case 'i17-2':
      return <I172Fig />
    default:
      return null
  }
}
