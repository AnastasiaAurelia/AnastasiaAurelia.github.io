import { useDeferredValue, useEffect, useId, useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, Toggle, niceTicks } from '@/components/long-form/chart-kit'
import { ActionButton, ButtonRow, LegendItem, StrictSliderField, fmt } from '@/components/library/viz-kit'
import { ChartPlot, HaloText, type ChartCtx } from '@/components/library/prob-kit'
import { Badge, Fig, Lines, Panel, PanelGrid } from './shared'
import { Area, ClipBox, HRule, Inactive, Trace, VRule, sample } from './chart'
import { ChartMarker } from './bars'
import { SBar } from './draw'
import { LineKey, thinPoints } from './labels'
import {
  F201,
  F202,
  F203,
  F204,
  I201_DEFAULT,
  I201_NMAX,
  I202_BUDGET,
  I202_DEFAULT,
  analyzeSums,
  brownianGrid,
  callGreeks,
  f201Data,
  heatInitial,
  heatU,
  hedgeHistogram,
  hedgeWithinBudget,
  logDrift,
  ouHalfLife,
  ouMean,
  ouPath,
  ouSd,
  ouStationarySd,
  pLoss,
  residualText,
  simulateHedge,
  type HedgeInputs,
  type HedgeResult,
} from './math-ch20'

const range = (a: number, b: number) => `Allowed range: ${a} to ${b}`
const p4 = (v: number) => fmt(v, 4)
const padRange = (lo: number, hi: number, frac = 0.1): [number, number] => {
  const span = hi - lo || 1
  return [lo - frac * span, hi + frac * span]
}

/* ───────────── f20-1 ───────────── */

function F201Fig() {
  const d = useMemo(() => f201Data(), [])
  const ks = d.rows.map((r) => r.k)
  const all = [...d.rows.map((r) => r.left), ...d.rows.map((r) => r.right), d.limitLeft, d.limitRight, d.half]
  const y = padRange(Math.min(...all), Math.max(...all))
  const qMax = Math.max(...d.rows.map((r) => r.qv), 1)
  const qy: [number, number] = [0, Math.max(1.5, Math.ceil(qMax * 4 + 0.001) / 4 + 0.25)]
  const xTicks = (w: number) => (w < 420 ? [2, 4, 6, 8, 10, 12] : ks)
  return (
    <Fig
      id="f20-1"
      number="20.1"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="Left-endpoint (Itô) and right-endpoint sums for ∫₀¹ B dB on one Brownian path, as the grid is refined."
      note="One Brownian path on [0, 1], sampled on grids of n = 2, 4, …, 4096 steps. The left (Itô) sums approach ½B₁² − ½ and the right-endpoint sums approach ½B₁² + ½; their difference is the sum of squared increments, which tends to 1, not 0."
    >
      <ChartPlot
        x={[0.5, 12.5]}
        y={y}
        xTicks={xTicks}
        xFormat={(v) => String(v)}
        yTicks={niceTicks(y[0], y[1], 6)}
        yFormat={(v) => fmt(v, 2)}
        xLabel="log2(number of steps n)"
        yLabel="sum"
        height={(w) => Math.min(420, Math.max(300, w * 0.7))}
        label={`Left (Itô) sums and right-endpoint sums of the integral of B dB on one path with B₁ = ${p4(d.bT)} for grids of 2 to 4096 steps. The left sums settle at ${p4(d.limitLeft)} and the right sums at ${p4(d.limitRight)}, a gap of 1; the ordinary-calculus value ½B₁² = ${p4(d.half)} lies between them.`}
      >
        {(c: ChartCtx) => (
          <g>
            <HRule c={c} y={d.limitLeft} series="lib-c1" dashed={false} width={1.5} />
            <HRule c={c} y={d.limitRight} series="lib-c2" dashed={false} width={1.5} />
            <HRule c={c} y={d.half} series="muted" />
            <Trace pts={d.rows.map((r): [number, number] => [r.k, r.left])} c={c} series="lib-c1" width={1.25} />
            <Trace pts={d.rows.map((r): [number, number] => [r.k, r.right])} c={c} series="lib-c2" width={1.25} />
            {d.rows.map((r) => (
              <g key={r.k}>
                <ChartMarker c={c} at={[r.k, r.left]} series="lib-c1" size={3.75} title={`n = ${r.n}: left sum ${p4(r.left)}`} />
                <ChartMarker c={c} at={[r.k, r.right]} shape="diamond" series="lib-c2" size={3.5} title={`n = ${r.n}: right sum ${p4(r.right)}`} />
              </g>
            ))}
            <HaloText x={c.box.l + 6} y={c.sy(d.limitLeft) + 15} series="lib-c1" size={11.5}>{`½B₁² − ½ = ${p4(d.limitLeft)}`}</HaloText>
            <HaloText x={c.box.l + 6} y={c.sy(d.limitRight) - 7} series="lib-c2" size={11.5}>{`½B₁² + ½ = ${p4(d.limitRight)}`}</HaloText>
            <HaloText x={c.box.l + 6} y={c.sy(d.half) - 7} size={11.5}>{`ordinary calculus ½B₁² = ${p4(d.half)}`}</HaloText>
          </g>
        )}
      </ChartPlot>
      <div className="mt-5">
        <p className="label-mono mb-1 text-ink-muted">Quadratic variation sum Qₙ = Σ(ΔB)² on the same path</p>
        <ChartPlot
          x={[0.5, 12.5]}
          y={qy}
          xTicks={xTicks}
          xFormat={(v) => String(v)}
          yTicks={niceTicks(qy[0], qy[1], 4)}
          yFormat={(v) => fmt(v, 2)}
          xLabel="log2(number of steps n)"
          yLabel="Qₙ"
          height={(w) => Math.min(280, Math.max(200, w * 0.4))}
          label={`The quadratic variation sum on grids of 2 to 4096 steps, from ${p4(d.rows[0].qv)} at 2 steps to ${p4(d.rows[11].qv)} at 4096, settling near the reference value 1.`}
        >
          {(c: ChartCtx) => (
            <g>
              <HRule c={c} y={1} series="muted" />
              <Trace pts={d.rows.map((r): [number, number] => [r.k, r.qv])} c={c} series="lib-c3" width={1.5} />
              {d.rows.map((r) => (
                <ChartMarker key={r.k} c={c} at={[r.k, r.qv]} shape="square" series="lib-c3" size={3} title={`n = ${r.n}: Q = ${p4(r.qv)}`} />
              ))}
              <HaloText x={c.box.r - 4} y={c.sy(1) - 7} anchor="end" size={11.5}>reference T = 1</HaloText>
            </g>
          )}
        </ChartPlot>
      </div>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">left / Itô sum Lₙ (circles); limit ½B₁² − ½ (solid line)</LegendItem>
        <LegendItem series="lib-c2">right-endpoint sum Rₙ (diamonds); limit ½B₁² + ½ (solid line)</LegendItem>
        <LineKey series="muted" style="dashed">ordinary calculus ½B₁² (dashed grey)</LineKey>
        <LegendItem series="lib-c3">Qₙ = Σ(ΔB)² (squares); Lₙ = ½B₁² − ½Qₙ and Rₙ = ½B₁² + ½Qₙ exactly</LegendItem>
        <li>B₁ = {p4(d.bT)} on this simulated path (seed {F201.seed}); every grid is a subsample of the same 4096-step path.</li>
      </ul>
    </Fig>
  )
}

/* ───────────── i20-1 ───────────── */

function PowerSlider({ logN, onChange }: { logN: number; onChange: (v: number) => void }) {
  const id = useId()
  const n = 2 ** logN
  return (
    <div className="slider-field @container grid min-w-0 grid-cols-[minmax(0,1fr)] content-start gap-2">
      <label htmlFor={id} className="text-sm leading-snug text-ink">Steps n = 2^k</label>
      <div className="grid grid-cols-1 items-center gap-x-4 gap-y-2 @min-[17rem]:grid-cols-[minmax(0,1fr)_auto]">
        <input id={id} type="range" min={1} max={14} step={1} value={logN} onChange={(e) => onChange(Number(e.target.value))} aria-valuetext={`n = ${n} steps (k = ${logN})`} className="calc-range" />
        <span className="text-sm tabular-nums text-ink" aria-hidden="true">n = {n.toLocaleString('en-US')} (k = {logN})</span>
      </div>
    </div>
  )
}

function I201Fig() {
  const [logN, setLogN] = useState(I201_DEFAULT.logN)
  const [theta, setTheta] = useState(I201_DEFAULT.theta)
  const [T, setT] = useState(I201_DEFAULT.T)
  const [seed, setSeed] = useState(I201_DEFAULT.seed)
  const fine = useMemo(() => brownianGrid(I201_NMAX, T, seed), [T, seed])
  const r = useMemo(() => analyzeSums(fine, logN, theta, T), [fine, logN, theta, T])
  const n = r.n
  const times = useMemo(() => Array.from({ length: n + 1 }, (_, i) => (i * T) / n), [n, T])
  const showSteps = n <= 512
  const showDots = n <= 128
  const pathPts = useMemo(() => thinPoints(fine, (k) => (k * T) / I201_NMAX, 1500), [fine, T])
  const stepPts = useMemo(() => {
    if (!showSteps) return []
    const out: [number, number][] = []
    for (let i = 0; i < n; i++) out.push([times[i], r.evalValues[i]], [times[i + 1], r.evalValues[i]], [NaN, NaN])
    return out
  }, [showSteps, n, times, r.evalValues])
  const runPts = useMemo(() => thinPoints(r.running, (k) => times[k], 1500), [r.running, times])
  const topY = padRange(Math.min(...pathPts.map((p) => p[1]), 0), Math.max(...pathPts.map((p) => p[1]), 0))
  const botVals = [...runPts.map((p) => p[1]), r.limit, r.halfB2, 0]
  const botY = padRange(Math.min(...botVals), Math.max(...botVals))
  const reset = () => {
    setLogN(I201_DEFAULT.logN)
    setTheta(I201_DEFAULT.theta)
    setT(I201_DEFAULT.T)
    setSeed(I201_DEFAULT.seed)
  }
  const thetaName = theta === 0 ? 'left endpoint (Itô)' : theta === 0.5 ? 'midpoint (Stratonovich)' : theta === 1 ? 'right endpoint' : `weight ${fmt(theta, 2)} on the right endpoint`
  return (
    <Fig
      id="i20-1"
      number="20.2"
      kind="Interactive"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="Riemann sums for ∫₀ᵀ B dB with an adjustable evaluation point."
      note="The top panel shows the Brownian path and the step-function integrand evaluated at the chosen point of each subinterval; the bottom panel shows the running sum. Whatever the grid, the sum equals ½B_T² + (θ − ½) times the sum of squared increments, so the evaluation point shifts the limit by (θ − ½)T."
    >
      <div className="grid grid-cols-1 gap-6">
        <Panel title={`Path B(t) and the integrand (${thetaName}) on ${n.toLocaleString('en-US')} steps`}>
          <ChartPlot
            x={[0, T]}
            y={topY}
            xTicks={niceTicks(0, T, 5)}
            xFormat={(v) => fmt(v, 2)}
            yTicks={niceTicks(topY[0], topY[1], 5)}
            yFormat={(v) => fmt(v, 2)}
            xLabel="t (years)"
            yLabel="B(t)"
            height={(w) => Math.min(340, Math.max(230, w * 0.5))}
            label={`One simulated Brownian path on [0, ${fmt(T, 2)}] ending at B_T = ${p4(r.bT)} with ${n} grid steps${showSteps ? ' and the step-function integrand at the evaluation weight θ = ' + fmt(theta, 2) : '; the step function is too dense to draw'}.`}
          >
            {(c: ChartCtx) => (
              <g>
                <HRule c={c} y={0} series="muted" dashed={false} width={1} />
                <ClipBox c={c}>
                  <Trace pts={pathPts} c={c} series="lib-c1" width={1} />
                  {showSteps ? <Trace pts={stepPts} c={c} series="lib-c3" width={2} /> : null}
                </ClipBox>
                {showDots ? times.map((t, i) => <ChartMarker key={i} c={c} at={[t, r.b[i]]} series="lib-c1" size={2.5} />) : null}
                {!showSteps ? <HaloText x={c.box.r - 4} y={c.box.t + 14} anchor="end" size={11}>integrand steps hidden: too dense to draw (n &gt; 512)</HaloText> : null}
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Running sum Σ over i < k, against tₖ">
          <ChartPlot
            x={[0, T]}
            y={botY}
            xTicks={niceTicks(0, T, 5)}
            xFormat={(v) => fmt(v, 2)}
            yTicks={niceTicks(botY[0], botY[1], 5)}
            yFormat={(v) => fmt(v, 2)}
            xLabel="tₖ (years)"
            yLabel="partial sum"
            height={(w) => Math.min(340, Math.max(230, w * 0.5))}
            label={`Running partial sum of the Riemann sum for θ = ${fmt(theta, 2)}, ending at S_θ = ${p4(r.S)}. Dashed line: the limit ½B_T² + (θ − ½)T = ${p4(r.limit)}. Dotted line: the ordinary-calculus value ½B_T² = ${p4(r.halfB2)}.`}
          >
            {(c: ChartCtx) => (
              <g>
                <HRule c={c} y={0} series="muted" dashed={false} width={1} />
                <HRule c={c} y={r.halfB2} series="muted" dotted />
                <HRule c={c} y={r.limit} series="muted" />
                <Trace pts={runPts} c={c} series="lib-c2" width={2} />
                <HaloText x={c.box.l + 6} y={c.sy(r.limit) + (r.limit >= r.halfB2 ? -7 : 15)} size={11}>{`limit ${p4(r.limit)}`}</HaloText>
                {Math.abs(r.limit - r.halfB2) > 1e-9 ? <HaloText x={c.box.l + 6} y={c.sy(r.halfB2) + (r.limit >= r.halfB2 ? 15 : -7)} size={11}>{`½B_T² = ${p4(r.halfB2)}`}</HaloText> : null}
              </g>
            )}
          </ChartPlot>
        </Panel>
      </div>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Brownian path{showDots ? ' with grid points' : ''} (seed {seed})</LegendItem>
        <LegendItem series="lib-c3">integrand: (1 − θ)·bᵢ + θ·bᵢ₊₁ on each subinterval</LegendItem>
        <LegendItem series="lib-c2">running partial sum (thick)</LegendItem>
        <LineKey series="muted" style="dashed">limit ½B_T² + (θ − ½)T</LineKey>
        <LineKey series="muted" style="dotted">ordinary-calculus value ½B_T²</LineKey>
      </ul>
      <div className="mt-5">
        <ControlGrid max={2}>
          <PowerSlider logN={logN} onChange={setLogN} />
          <StrictSliderField name="Weight θ" message={range(0, 1)} label="Evaluation weight θ" value={theta} min={0} max={1} step={0.05} hint="0 left (Itô) · 0.5 midpoint (Stratonovich) · 1 right" format={(v) => fmt(v, 2)} onChange={setTheta} />
          <StrictSliderField name="Horizon T" message="enter a number between 0.25 and 4" invalidMessage="enter a number between 0.25 and 4" label="Horizon T" value={T} min={0.25} max={4} step={0.25} unit="years" format={(v) => fmt(v, 2)} onChange={setT} />
          <StrictSliderField name="Seed" message="enter a whole number between 1 and 99999" invalidMessage="enter a whole number between 1 and 99999" label="Seed" value={seed} min={1} max={99999} step={1} format={(v) => String(v)} onChange={(v) => setSeed(Math.round(v))} />
        </ControlGrid>
        <ButtonRow label="Evaluation point presets and path controls">
          <ActionButton pressed={theta === 0} onClick={() => setTheta(0)}>θ = 0 left (Itô)</ActionButton>
          <ActionButton pressed={theta === 0.5} onClick={() => setTheta(0.5)}>θ = 0.5 midpoint</ActionButton>
          <ActionButton pressed={theta === 1} onClick={() => setTheta(1)}>θ = 1 right</ActionButton>
          <ActionButton onClick={() => setSeed(seed >= 99999 ? 1 : seed + 1)}>New path</ActionButton>
          <ResetButton onClick={reset} />
        </ButtonRow>
      </div>
      <Lines>
        {theta === 0.5 ? <p role="status">Limit equals ½B_T² (Stratonovich: ordinary chain rule).</p> : null}
        {theta === 0 ? <p role="status">θ = 0 is the Itô integral: mean zero, non-anticipating.</p> : null}
      </Lines>
      <div className="mt-3" aria-live="polite">
        <StatGrid cols={3}>
          <Stat label="B_T" value={p4(r.bT)} />
          <Stat label="½B_T²" value={p4(r.halfB2)} />
          <Stat label="Q_n = Σ(ΔB)²" value={p4(r.qv)} sub={`n = ${n.toLocaleString('en-US')}, T = ${fmt(T, 2)}`} />
          <Stat label="S_θ" value={p4(r.S)} />
          <Stat label="Identity residual S_θ − [½B_T² + (θ − ½)Q_n]" value={residualText(r.residual)} />
          <Stat label="Limit as n → ∞: ½B_T² + (θ − ½)T" value={p4(r.limit)} sub={theta === 0.5 ? '(Stratonovich: ordinary chain rule)' : undefined} />
          <Stat label="Theory E[S_θ] = θT" value={p4(r.theoryMean)} />
          <Stat label="Theory SD of Q_n = T√(2/n)" value={p4(r.theorySdQ)} />
          <Stat label="Theory Var of Itô sum S₀ = T²(n − 1)/(2n)" value={fmt(r.theoryVarIto, 5)} />
        </StatGrid>
      </div>
    </Fig>
  )
}

/* ───────────── f20-2 ───────────── */

function F202Fig() {
  const curves = useMemo(
    () => F202.sigmas.map((s) => sample((T) => pLoss(T, F202.mu, s), F202.tMin, F202.tMax, F202.points - 1)),
    [],
  )
  const cols = ['lib-c1', 'lib-c2', 'lib-c3'] as const
  const ends = F202.sigmas.map((s) => pLoss(50, F202.mu, s))
  return (
    <Fig
      id="f20-2"
      number="20.3"
      evidence="FORMAL MODEL"
      title="Probability that a geometric Brownian motion ends below its starting price, against the horizon, for three volatilities with the same expected return."
      note="For a GBM with expected return 10% a year, the chance of ending below the starting price is plotted against the holding period for volatilities 20%, 40% and 60%. With σ = 0.6 the drag σ²/2 = 0.18 exceeds the expected return, so the probability of a loss rises toward 1 even though the expected price grows."
    >
      <ChartPlot
        x={[0, 50]}
        y={[0, 1]}
        xTicks={[0, 10, 20, 30, 40, 50]}
        xFormat={(v) => String(v)}
        yTicks={[0, 0.25, 0.5, 0.75, 1]}
        xLabel="horizon T (years)"
        yLabel="P(P_T < P_0)"
        height={(w) => Math.min(420, Math.max(300, w * 0.7))}
        label={`Probability of ending below the starting price against the horizon from 0 to 50 years for μ = 0.10. σ = 0.2 (log drift 0.08): falls from 0.5 to ${fmt(ends[0], 4)}. σ = 0.4 (log drift 0.02): slowly falls to ${fmt(ends[1], 4)}. σ = 0.6 (log drift −0.08): rises to ${fmt(ends[2], 4)}. All three have the same expected price P₀e^(0.10T).`}
      >
        {(c: ChartCtx) => (
          <g>
            <HRule c={c} y={0.5} series="muted" />
            {curves.map((pts, i) => (
              <Trace key={i} pts={pts} c={c} series={cols[i]} width={2.5} />
            ))}
            <ChartMarker c={c} at={[0, 0.5]} shape="ring" series="lib-ink" size={4.5} title="limit 0.5 as T → 0" />
            {F202.sigmas.map((s, i) => (
              <HaloText key={s} x={c.box.r - 6} y={c.sy(ends[i]) + (i === 2 ? 17 : -9)} anchor="end" series={cols[i]} size={11.5} bold>{`σ = ${s}, log drift ${fmt(logDrift(F202.mu, s), 2)}`}</HaloText>
            ))}
            <HaloText x={c.box.l + 10} y={c.sy(0.08)} size={11.5}>Expected price e^(0.10T)·P₀ for all three</HaloText>
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">σ = 0.2, log drift μ − σ²/2 = 0.08: p(1) = 0.3446, p(10) = 0.1030, p(50) = 0.0023</LegendItem>
        <LegendItem series="lib-c2">σ = 0.4, log drift 0.02: p(1) = 0.4801, p(10) = 0.4372, p(50) = 0.3618</LegendItem>
        <LegendItem series="lib-c3">σ = 0.6, log drift −0.08: p(1) = 0.5530, p(10) = 0.6634, p(50) = 0.8271</LegendItem>
        <li>Dashed grey line: 0.5. Open circle: the limit 0.5 as T → 0 (the curves start at T = 0.1).</li>
      </ul>
    </Fig>
  )
}

/* ───────────── f20-3 ───────────── */

function F203Fig() {
  const paths = useMemo(() => {
    const seeds = [F203.seed, F203.seed + 1, F203.seed + 2]
    return seeds.map((s) => thinPoints(ouPath(s), (k) => k * F203.dt, 1000))
  }, [])
  const grid = useMemo(() => Array.from({ length: 201 }, (_, i) => (i * F203.T) / 200), [])
  const mean = grid.map((t): [number, number] => [t, ouMean(t)])
  const up = grid.map((t): [number, number] => [t, ouMean(t) + 2 * ouSd(t)])
  const dn = grid.map((t): [number, number] => [t, ouMean(t) - 2 * ouSd(t)])
  const hi = F203.mu + 2 * ouStationarySd()
  const lo = F203.mu - 2 * ouStationarySd()
  const cols = ['lib-c1', 'lib-c3', 'lib-c4'] as const
  return (
    <Fig
      id="f20-3"
      number="20.4"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="Ornstein–Uhlenbeck short-rate paths with the mean curve and the ±2 standard deviation band."
      note={`Three simulated paths of dX = −0.5(X − 0.04) dt + 0.02 dB from X₀ = 0.06. The mean decays to 4% with half-life ${fmt(ouHalfLife(), 2)} years; the ±2 standard deviation band widens and then levels off at 0.04 ± 0.04. Because the model is Gaussian, rates below zero have small positive probability.`}
    >
      <ChartPlot
        x={[0, 10]}
        y={[-0.02, 0.11]}
        xTicks={[0, 2, 4, 6, 8, 10]}
        xFormat={(v) => String(v)}
        yTicks={[-0.02, 0, 0.02, 0.04, 0.06, 0.08, 0.1]}
        yFormat={(v) => fmt(v, 2)}
        xLabel="t (years)"
        yLabel="short rate"
        height={(w) => Math.min(420, Math.max(300, w * 0.7))}
        label={`Three simulated Ornstein–Uhlenbeck short-rate paths from 0.06 over 10 years with the mean curve decaying to 0.04 and the plus or minus two standard deviation band, which widens from zero width and levels off at 0 and 0.08. The mean at t = 2 is ${fmt(ouMean(2), 6)} and the standard deviation ${fmt(ouSd(2), 6)}. The region below zero is lightly shaded.`}
      >
        {(c: ChartCtx) => (
          <g>
            <Area pts={[[0, -0.02], [10, -0.02], [10, 0], [0, 0]]} c={c} series="muted" opacity={0.12} />
            <HRule c={c} y={0} series="lib-ink" dashed={false} width={1} />
            <HRule c={c} y={hi} series="muted" dotted />
            <HRule c={c} y={lo} series="muted" dotted />
            <ClipBox c={c}>
              {paths.map((p, i) => (
                <Trace key={i} pts={p} c={c} series={cols[i]} width={1} />
              ))}
              <Trace pts={up} c={c} series="lib-c2" width={1.5} dashed />
              <Trace pts={dn} c={c} series="lib-c2" width={1.5} dashed />
              <Trace pts={mean} c={c} series="lib-c2" width={3} />
            </ClipBox>
            <HaloText x={c.sx(6)} y={c.sy(0.04) - 18} series="lib-c2" size={11.5} bold>mean</HaloText>
            <HaloText x={c.sx(1.2)} y={c.sy(ouMean(1.2) + 2 * ouSd(1.2)) - 8} series="lib-c2" size={11.5} bold>±2 SD</HaloText>
            <HaloText x={c.box.r - 4} y={c.sy(hi) - 6} anchor="end" size={11}>μ ± 2σ/√(2α)</HaloText>
            <HaloText x={c.box.r - 4} y={c.sy(lo) - 6} anchor="end" size={11}>μ ± 2σ/√(2α)</HaloText>
            <HaloText x={c.box.r - 4} y={c.sy(-0.01) + 4} anchor="end" size={11}>negative rates</HaloText>
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">simulated path 1</LegendItem>
        <LegendItem series="lib-c3">simulated path 2</LegendItem>
        <LegendItem series="lib-c4">simulated path 3</LegendItem>
        <LegendItem series="lib-c2">mean m(t) = 0.04 + 0.02e^(−0.5t) (thick) and m(t) ± 2s(t) (dashed)</LegendItem>
        <LineKey series="muted" style="dotted">stationary levels 0 and 0.08 = μ ± 2σ/√(2α)</LineKey>
        <li>m(2) = {fmt(ouMean(2), 6)}, s(2) = {fmt(ouSd(2), 6)}; m(10) = {fmt(ouMean(10), 6)}, s(10) = {fmt(ouSd(10), 7)}.</li>
      </ul>
    </Fig>
  )
}

/* ───────────── i20-2 ───────────── */

function I202Fig() {
  const [st, setSt] = useState<HedgeInputs>(I202_DEFAULT)
  const [locked, setLocked] = useState(true)
  const [showDelta, setShowDelta] = useState(false)
  const set = (p: Partial<HedgeInputs>) => setSt((s) => ({ ...s, ...p }))
  const eff: HedgeInputs = useMemo(() => ({ ...st, sigmaReal: locked ? st.sigma : st.sigmaReal }), [st, locked])
  const d = useDeferredValue(eff)
  const ok = hedgeWithinBudget(d.N, d.M)
  const fresh = useMemo<HedgeResult | null>(() => (ok ? simulateHedge(d) : null), [ok, d])
  const [last, setLast] = useState<HedgeResult | null>(null)
  useEffect(() => {
    if (fresh) setLast(fresh)
  }, [fresh])
  const sim = fresh ?? last ?? null
  const p = sim ? sim.inputs : d
  // closed-form price and Greeks follow the controls immediately (the path simulation is deferred)
  const live = useMemo(() => (ok ? callGreeks(eff.P0, eff.K, eff.r, eff.sigma, eff.tau) : null), [ok, eff])
  const hist = useMemo(() => (sim ? hedgeHistogram(sim.pnl, sim.sd) : null), [sim])
  const reset = () => {
    setSt(I202_DEFAULT)
    setLocked(true)
    setShowDelta(false)
  }
  const mismatch = Math.abs(p.sigmaReal - p.sigma) > 1e-12
  const pathY = useMemo(() => {
    if (!sim) return [-1, 1] as [number, number]
    const v = [...sim.sample.pnl, 0]
    return padRange(Math.min(...v), Math.max(...v), 0.15)
  }, [sim])
  const bw = hist ? (hist.hi - hist.lo) / hist.counts.length : 1
  const top = hist ? Math.max(1, ...hist.counts) * 1.12 : 1
  return (
    <Fig
      id="i20-2"
      number="20.5"
      kind="Interactive"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="Delta-hedge a call option and see what discrete rebalancing leaves behind."
      note="A call is sold at its Black–Scholes price and hedged by holding delta shares, rebalanced at N equally spaced dates; the histogram shows the final profit or loss over many simulated price paths. More frequent rebalancing narrows the histogram roughly like 1/√N; changing the real-world drift hardly moves it, but hedging with the wrong volatility shifts it."
    >
      {sim && hist ? (
        <PanelGrid cols={2}>
          <Panel title={`Final profit and loss over ${p.M.toLocaleString('en-US')} paths`}>
            <ChartPlot
              x={[hist.lo, hist.hi]}
              y={[0, top]}
              xTicks={(w) => niceTicks(hist.lo, hist.hi, w < 360 ? 4 : 6)}
              xFormat={(v) => fmt(v, Math.abs(hist.hi) < 2 ? 2 : 1)}
              yTicks={niceTicks(0, top, 4).map(Math.round).filter((v, i, a) => a.indexOf(v) === i)}
              yFormat={(v) => String(v)}
              xLabel="final P&L"
              yLabel="paths per bin"
              height={(w) => Math.min(380, Math.max(260, w * 0.8))}
              label={`Histogram in 40 bins of the final hedging profit and loss over ${p.M} simulated paths with ${p.N} rebalancing dates. Sample mean ${p4(sim.mean)}, standard deviation ${p4(sim.sd)}. Vertical lines at zero and at the sample mean.`}
            >
              {(c: ChartCtx) => (
                <g>
                  {hist.counts.map((n, i) => (
                    <SBar key={i} c={c} x={hist.lo + (i + 0.5) * bw} w={bw * 0.92} to={n} series="lib-c1" opacity={0.7} title={`${n} paths`} minH={0} />
                  ))}
                  <VRule c={c} x={0} series="muted" dashed={false} width={1.25} />
                  <VRule c={c} x={Math.max(hist.lo, Math.min(hist.hi, sim.mean))} series="lib-c2" width={2} />
                  {hist.degenerate ? <HaloText x={c.box.l + 6} y={c.box.t + 14} size={11}>no spread: every path ends at 0</HaloText> : null}
                </g>
              )}
            </ChartPlot>
          </Panel>
          <Panel title="One sample path: portfolio value minus option value">
            <ChartPlot
              x={[0, p.tau]}
              y={pathY}
              xTicks={niceTicks(0, p.tau, 4)}
              xFormat={(v) => fmt(v, 2)}
              yTicks={niceTicks(pathY[0], pathY[1], 5)}
              yFormat={(v) => fmt(v, 2)}
              xLabel="t (years)"
              yLabel="P&L to date"
              padRight={showDelta ? 52 : 14}
              height={(w) => Math.min(380, Math.max(260, w * 0.8))}
              label={`P&L to date of one hedged path against time, ending at ${p4(sim.sample.pnl[sim.sample.pnl.length - 1])}.${showDelta ? ' The share holding Δ is drawn on a second axis from 0 to 1.' : ''}`}
            >
              {(c: ChartCtx) => {
                const dy = (v: number) => pathY[0] + v * (pathY[1] - pathY[0])
                const stepsPts: [number, number][] = []
                const dt = p.tau / p.N
                sim.sample.delta.forEach((v, i) => stepsPts.push([i * dt, dy(v)], [(i + 1) * dt, dy(v)]))
                return (
                  <g>
                    <HRule c={c} y={0} series="muted" dashed={false} width={1} />
                    <Trace pts={sim.sample.t.map((t, i): [number, number] => [t, sim.sample.pnl[i]])} c={c} series="lib-c3" width={1.75} />
                    {showDelta ? (
                      <g>
                        <Trace pts={stepsPts} c={c} series="lib-c4" width={1.5} />
                        {[0, 0.5, 1].map((v) => (
                          <text key={v} x={c.box.r + 6} y={c.sy(dy(v)) + 4} fontSize={11} style={{ fill: 'var(--lib-c4)' }}>{v}</text>
                        ))}
                        <text x={c.box.r + 6} y={c.box.t - 1} fontSize={11} style={{ fill: 'var(--lib-c4)' }}>Δ</text>
                      </g>
                    ) : null}
                  </g>
                )
              }}
            </ChartPlot>
          </Panel>
        </PanelGrid>
      ) : null}
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">histogram of final P&amp;L (40 bins over ±4 SD; values outside are collected in the end bins)</LegendItem>
        <LineKey series="muted" style="solid">zero</LineKey>
        <LineKey series="lib-c2" style="solid">sample mean</LineKey>
        <LegendItem series="lib-c3">P&amp;L to date of the first simulated path (seed {p.seed})</LegendItem>
        {showDelta ? <LegendItem series="lib-c4">share holding Δᵢ (right axis)</LegendItem> : null}
      </ul>
      <div className="mt-5">
        <ControlGrid max={3}>
          <StrictSliderField name="N" message={range(1, 1000)} label="Rebalancing dates N" value={st.N} min={1} max={1000} step={1} format={(v) => String(v)} onChange={(v) => set({ N: Math.round(v) })} />
          <StrictSliderField name="M" message={range(100, 20000)} label="Paths M" value={st.M} min={100} max={20000} step={100} format={(v) => String(v)} onChange={(v) => set({ M: Math.round(v) })} />
          <StrictSliderField name="μ" message={range(-0.5, 0.5)} label="Real-world drift μ" value={st.mu} min={-0.5} max={0.5} step={0.01} unit="per year" format={(v) => fmt(v, 2)} onChange={(v) => set({ mu: v })} />
          <StrictSliderField name="σ" message={range(0.05, 0.8)} label="Pricing volatility σ" value={st.sigma} min={0.05} max={0.8} step={0.01} format={(v) => fmt(v, 2)} onChange={(v) => set({ sigma: v })} />
          <Inactive off={locked} onUse={() => setLocked(false)}>
            <StrictSliderField name="σ_real" message={range(0.05, 0.8)} label="Realized volatility σ_real" value={locked ? st.sigma : st.sigmaReal} min={0.05} max={0.8} step={0.01} format={(v) => fmt(v, 2)} onChange={(v) => set({ sigmaReal: v })} />
          </Inactive>
          <StrictSliderField name="K" message={range(50, 150)} label="Strike K" value={st.K} min={50} max={150} step={1} format={(v) => String(v)} onChange={(v) => set({ K: Math.round(v) })} />
          <StrictSliderField name="τ" message={range(0.05, 2)} label="Maturity τ" value={st.tau} min={0.05} max={2} step={0.05} unit="years" format={(v) => fmt(v, 2)} onChange={(v) => set({ tau: v })} />
          <StrictSliderField name="r" message={range(0, 0.15)} label="Rate r" value={st.r} min={0} max={0.15} step={0.005} format={(v) => fmt(v, 3)} onChange={(v) => set({ r: v })} />
          <StrictSliderField name="Seed" message="enter a whole number between 1 and 99999" invalidMessage="enter a whole number between 1 and 99999" label="Seed" value={st.seed} min={1} max={99999} step={1} format={(v) => String(v)} onChange={(v) => set({ seed: Math.round(v) })} />
        </ControlGrid>
        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Toggle label="Realized volatility" options={[{ value: 'on', label: 'realized = pricing' }, { value: 'off', label: 'set σ_real separately' }]} value={locked ? 'on' : 'off'} onChange={(v) => setLocked(v === 'on')} />
          <Toggle label="Share holding on the sample path" options={[{ value: 'off', label: 'P&L only' }, { value: 'on', label: 'also show Δ' }]} value={showDelta ? 'on' : 'off'} onChange={(v) => setShowDelta(v === 'on')} />
        </div>
        <ButtonRow label="Simulation controls">
          <ActionButton onClick={() => set({ seed: st.seed >= 99999 ? 1 : st.seed + 1 })}>Run again</ActionButton>
          <ResetButton onClick={reset} />
        </ButtonRow>
      </div>
      <Lines>
        {!ok ? <p role="status">Too many paths × dates; reduce M or N. Showing the last valid result (N = {p.N}, M = {p.M.toLocaleString('en-US')}).</p> : null}
        {p.N === 1 ? <p role="status">static hedge: one trade at t = 0</p> : null}
        {mismatch ? <p role="status">volatility mismatch: hedging error has nonzero mean</p> : null}
        {sim && sim.delta0 < 1e-9 ? <p role="status">Deep out of the money: Δ rounds to 0, so there is nothing to hedge.</p> : null}
        {sim && sim.delta0 > 1 - 1e-9 ? <p role="status">Deep in the money: Δ rounds to 1.</p> : null}
        <p className="text-ink-muted">
          Work limit: M × N ≤ {(I202_BUDGET / 1e6).toLocaleString('en-US')} million steps; this run uses {(p.M * p.N).toLocaleString('en-US')}.
        </p>
      </Lines>
      {sim ? (
        <div className="mt-3" aria-live="polite">
          <StatGrid cols={3}>
            <Stat label="Black–Scholes price C₀" value={p4(live ? live.price : sim.c0)} />
            <Stat label="Initial delta Δ₀" value={p4(live ? live.delta : sim.delta0)} />
            <Stat label="Initial gamma Γ₀" value={fmt(live ? live.gamma : sim.gamma0, 6)} />
            <Stat label="Frozen-Γ estimate of SD: Γ₀P₀²σ²τ/√(2N)" value={p4(sim.frozenSd)} />
            <Stat label="Simulated mean P&L ± SE" value={`${p4(sim.mean)} ± ${p4(sim.se)}`} />
            <Stat label="Simulated SD of P&L" value={p4(sim.sd)} />
            <Stat label="SD × √N" value={fmt(sim.sdSqrtN, 3)} />
            <Stat label="SD as % of C₀" value={Number.isFinite(sim.sdPctOfC0) ? `${fmt(sim.sdPctOfC0, 1)}%` : '—'} sub={mismatch ? undefined : <Badge>{`N = ${p.N}`}</Badge>} />
          </StatGrid>
        </div>
      ) : null}
    </Fig>
  )
}

/* ───────────── f20-4 ───────────── */

function F204Fig() {
  const xs = useMemo(() => Array.from({ length: F204.points }, (_, i) => F204.xLo + ((F204.xHi - F204.xLo) * i) / (F204.points - 1)), [])
  const curves = useMemo(() => F204.times.map((t) => xs.map((x): [number, number] => [x, heatU(x, t)])), [xs])
  const cols = ['lib-c1', 'lib-c2', 'lib-c3', 'lib-c4'] as const
  const initial: [number, number][] = [[-4, 0], [0, 0], [NaN, NaN], [0, 0], [0, 1], [NaN, NaN], [0, 1], [2, 1], [NaN, NaN], [2, 1], [2, 0], [NaN, NaN], [2, 0], [6, 0]]
  const labelAt: [number, number][] = [[2.0, heatU(2, 0.01)], [1.9, heatU(1.9, 0.25)], [2.6, heatU(2.6, 1)], [3.6, heatU(3.6, 4)]]
  const rows = [0.9, 0.74, 0.58, 0.42]
  const w = heatU(0.5, 0.25)
  return (
    <Fig
      id="f20-4"
      number="20.6"
      evidence="FORMAL MODEL"
      title="Heat spreading from a block: the solution of uₜ = ½uₓₓ with u(x, 0) = 1(0 < x < 2) at several times."
      note="Temperature in an insulated bar initially heated to 1 on (0, 2), with λ = ½. As time passes the profile flattens; the area under each curve stays 2. Read probabilistically, u(x, t) is the chance that a Brownian motion started at x is in (0, 2) at time t."
    >
      <ChartPlot
        x={[-4, 6]}
        y={[0, 1.05]}
        xTicks={[-4, -2, 0, 2, 4, 6]}
        xFormat={(v) => String(v)}
        yTicks={[0, 0.25, 0.5, 0.75, 1]}
        xLabel="position x"
        yLabel="temperature u(x, t)"
        height={(w2) => Math.min(420, Math.max(300, w2 * 0.7))}
        label={`Solutions u(x, t) of the heat equation for the block 1 on (0, 2) at times 0.01, 0.25, 1 and 4, drawn over x from −4 to 6 against the initial step. The profile rounds off and flattens while the area stays 2. Marked point: u(0.5, 0.25) = ${fmt(w, 4)}, Worked example 20.13.`}
      >
        {(c: ChartCtx) => (
          <g>
            <Trace pts={initial} c={c} series="muted" width={2} />
            {F204.times.map((t, i) => (
              <Trace key={t} pts={curves[i]} c={c} series={cols[i]} width={2.25} />
            ))}
            <ChartMarker c={c} at={[0, heatInitial(0)]} shape="ring" series="lib-ink" size={3.5} title="u(0, 0) = ½" />
            <ChartMarker c={c} at={[2, heatInitial(2)]} shape="ring" series="lib-ink" size={3.5} title="u(2, 0) = ½" />
            {F204.times.map((t, i) => (
              <g key={`lab${t}`}>
                <line x1={c.sx(labelAt[i][0])} y1={c.sy(labelAt[i][1])} x2={c.sx(4.35) - 3} y2={c.sy(rows[i])} style={{ stroke: `var(--${cols[i]})` }} strokeWidth={1} opacity={0.75} />
                <HaloText x={c.sx(4.35)} y={c.sy(rows[i]) + 4} series={cols[i]} size={11.5} bold>{`t = ${t}`}</HaloText>
              </g>
            ))}
            <ChartMarker c={c} at={[0.5, w]} shape="diamond" series="lib-ink" size={4} title={`Worked example 20.13: u(0.5, 0.25) = ${fmt(w, 4)}`} />
            <line x1={c.sx(0.5) - 4} y1={c.sy(w) - 4} x2={c.sx(-0.35)} y2={c.sy(1.0)} style={{ stroke: 'var(--color-ink-muted)' }} strokeWidth={1} />
            <HaloText x={c.sx(-0.4)} y={c.sy(1.0) - 4} anchor="end" size={11}>Worked example 20.13</HaloText>
            <HaloText x={c.sx(-0.4)} y={c.sy(1.0) + 10} anchor="end" size={11}>{`u(0.5, 0.25) = ${fmt(w, 4)}`}</HaloText>
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LineKey series="muted">initial block u(x, 0) = 1 on (0, 2), ½ at the endpoints (open circles)</LineKey>
        {F204.times.map((t, i) => (
          <LegendItem key={t} series={cols[i]}>t = {t}: u(1, t) = {fmt(heatU(1, t), 4)}</LegendItem>
        ))}
        <li>Area under every curve is 2; u(x, t) = Φ((2 − x)/√t) − Φ(−x/√t).</li>
      </ul>
    </Fig>
  )
}

/* ───────────── dispatcher ───────────── */

export function Ch20Visual({ id }: { id: string }) {
  switch (id) {
    case 'f20-1':
      return <F201Fig />
    case 'i20-1':
      return <I201Fig />
    case 'f20-2':
      return <F202Fig />
    case 'f20-3':
      return <F203Fig />
    case 'i20-2':
      return <I202Fig />
    case 'f20-4':
      return <F204Fig />
    default:
      return null
  }
}
