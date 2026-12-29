import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton } from '@/components/long-form/chart-kit'
import { ActionButton, ButtonRow, DragPoint, LegendItem, Plane, PlaneText, Poly, PolyLine, StrictSliderField, fmtTrim, type Vec2 } from '@/components/library/viz-kit'
import { Curve, HLine, TickGrid, VLine } from '@/components/library/plot-kit'
import { CLine, Fig, LegendList, Lines, LogPlot, Panel, PanelGrid, SDot, SegToggle, StarMark, ticks } from './shared'
import { ErrorBar, HistBars, OpenCap, countTicks, logPts, logSeries } from './plots'
import {
  F41_MEAN_AT,
  F41_NF,
  F41_R1,
  F41_R2,
  F41_STD_AT,
  F42_HIST,
  F43_CROSS,
  F43_EV1,
  F43_EV10,
  F43_EV200,
  F43_FINAL,
  F43_IT1,
  F43_IT10,
  F43_IT200,
  F44_GAP_DA,
  F44_GAP_SGD,
  F44_NNZ_DA,
  F44_NNZ_SGD,
} from './data-ch04'
import {
  I41_DEFAULTS,
  I41_FLOOR,
  I41_LEVELS,
  I41_RUNS,
  I42_DEFAULTS,
  I42_FLOOR,
  boundSeries,
  diamond,
  gapText,
  i41Facts,
  i41MeanGap,
  i41Run,
  i42Facts,
  kaczmarzBound,
  kaczmarzMean,
  kaczmarzRun,
  leavesWindow,
  stairPoints,
  type Sampling,
  type StepRule,
} from './math-ch04'
import { dec, decimateLog, sci } from './math-shared'
import type { Pt } from './math-shared'

const clampFloor = (a: ArrayLike<number>, floor: number): Float64Array => Float64Array.from(a as ArrayLike<number>, (v) => (v > floor ? v : floor))

/* ───────────────────────── i4-1 ───────────────────────── */

/** A path drawn in `bands` pieces that fade from old (faint) to new (strong). */
function FadingPath({ pts, series, width = 1.25, bands = 6 }: { pts: Vec2[]; series: 'lib-c2' | 'lib-c4'; width?: number; bands?: number }) {
  const n = pts.length
  if (n < 2) return null
  const per = Math.ceil((n - 1) / bands)
  const out = []
  for (let b = 0; b < bands; b++) {
    const seg = pts.slice(b * per, Math.min(n, (b + 1) * per + 1))
    if (seg.length > 1) out.push(<PolyLine key={b} pts={seg} series={series} width={width} opacity={0.25 + (0.7 * (b + 1)) / bands} />)
  }
  return <>{out}</>
}

function I41() {
  const D = I41_DEFAULTS
  const [sigma, setSigma] = useState(D.sigma)
  const [rule, setRule] = useState<StepRule>(D.rule)
  const [alpha0, setAlpha0] = useState(D.alpha0)
  const [K, setK] = useState(D.K)
  const [start, setStart] = useState<Pt>(D.start)
  const [seed, setSeed] = useState(D.seed)
  const [average, setAverage] = useState(D.average)
  const reset = () => {
    setSigma(D.sigma)
    setRule(D.rule)
    setAlpha0(D.alpha0)
    setK(D.K)
    setStart(D.start)
    setSeed(D.seed)
    setAverage(D.average)
  }
  const params = useMemo(() => ({ sigma, rule, alpha0, K, start, seed }), [sigma, rule, alpha0, K, start, seed])
  const run = useMemo(() => i41Run(params), [params])
  const facts = useMemo(() => i41Facts(params), [params])
  const bound = useMemo(() => boundSeries(rule, alpha0, K, facts.R, facts.g2), [rule, alpha0, K, facts.R, facts.g2])
  const mean = useMemo(() => (average ? i41MeanGap(params, I41_RUNS) : null), [average, params])
  const left = leavesWindow(run.xs)
  const gapCurve = useMemo(() => decimateLog(clampFloor(run.gap, I41_FLOOR)), [run])
  const bestCurve = useMemo(() => decimateLog(clampFloor(run.best, I41_FLOOR)), [run])
  const avgCurve = useMemo(() => decimateLog(clampFloor(run.avgGap, I41_FLOOR)), [run])
  const boundCurve = useMemo(() => decimateLog(clampFloor(bound, I41_FLOOR)), [bound])
  const meanCurve = useMemo(() => (mean ? decimateLog(clampFloor(mean, I41_FLOOR)) : null), [mean])
  const iterPts = run.xs as Vec2[]
  const lastDots = iterPts.slice(Math.max(0, iterPts.length - 40))
  const final = run.xs[K - 1]
  const xEnd = Math.log10(K)
  const floorExp = Math.log10(Math.max(facts.floor, 1e-300))
  const floorInView = rule === 'const' && floorExp >= -4 && floorExp <= 1
  const kBound = bound[K - 1]
  return (
    <Fig
      id="i4-1"
      number="4.1"
      kind="Interactive"
      title="The stochastic subgradient method on a weighted l1 norm, with adjustable noise and step rule."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note="Left: contours of f(x) = |x1| + 2|x2| with the noisy iterates and their weighted average. Right: gaps on a log scale with the bound of Theorem 4.1. The noise level and step rule change; the function and the bound formula stay fixed. Unbiased noise costs speed, not convergence, as long as the steps shrink."
    >
      <PanelGrid cols={2}>
        <Panel title="iterates in the plane">
          <Plane
            x={[-3, 3]}
            y={[-3, 3]}
            tickStep={1}
            axisLabels={['x1', 'x2']}
            maxHeight={430}
            label={`Contours of f(x) = |x1| + 2|x2| at the levels ${I41_LEVELS.join(', ')}, the optimum at the origin, the noisy iterate path from the start (${dec(start[0], 2)}, ${dec(start[1], 2)}) and the weighted average. After ${K} steps the iterate is at (${dec(final[0], 4)}, ${dec(final[1], 4)}), f = ${dec(run.gap[K - 1], 4)}.`}
          >
            {I41_LEVELS.map((c) => (
              <Poly key={c} pts={diamond(c)} series="lib-ink" opacity={0} width={1} />
            ))}
            {I41_LEVELS.filter((c) => c <= 6).map((c) => (
              <PlaneText key={`l${c}`} at={[0, c / 2]} anchor="start" offset={[4, 11]} className="fill-ink-muted text-[11px]">
                {String(c)}
              </PlaneText>
            ))}
            <StarMark at={[0, 0]} series="lib-c3" r={9} />
            <FadingPath pts={iterPts} series="lib-c2" width={1} />
            <FadingPath pts={run.avg as Vec2[]} series="lib-c4" width={2.75} bands={1} />
            {lastDots.map((p, i) => (
              <g key={i} opacity={0.35 + (0.6 * (i + 1)) / lastDots.length}>
                <SDot at={p} series="lib-c2" r={2.5} />
              </g>
            ))}
            <SDot at={final as Vec2} series="lib-c2" r={7} ring />
            <SDot at={run.avg[K - 1] as Vec2} series="lib-c4" r={4.5} />
            <DragPoint at={start} onChange={(p) => setStart([Math.max(-3, Math.min(3, p[0])), Math.max(-3, Math.min(3, p[1]))])} label="Start point x(1)" series="lib-c2" snap={0.01} step={0.05} shiftFactor={10} />
            <PlaneText at={start} anchor="start" offset={[12, -10]} className="fill-ink text-[12px]">x(1)</PlaneText>
          </Plane>
        </Panel>
        <Panel title="gaps against k (log scales)">
          <LogPlot
            x={[0, Math.max(xEnd, 1.2)]}
            yExp={[-4, 1]}
            xLogTicks
            xLabel="k"
            yLabel="gap"
            aspect={0.95}
            maxHeight={430}
            label={`Gap f(x(k)) − f⋆ on log scales from 10⁻⁴ to 10, for k from 1 to ${K}: current iterate, best so far, weighted average, and the Theorem 4.1 bound, which is ${dec(kBound, 4)} at k = ${K}.`}
          >
            {floorInView ? (
              <>
                <HLine y={floorExp} dotted dashed={false} width={1.75} />
                <PlaneText at={[Math.max(xEnd, 1.2), floorExp]} anchor="end" offset={[-4, -6]} className="fill-ink text-[12px]">predicted floor {dec(facts.floor, 4)}</PlaneText>
              </>
            ) : null}
            <Curve pts={gapCurve} series="lib-c2" width={1} opacity={0.5} />
            {meanCurve ? <Curve pts={meanCurve} series="lib-c1" width={2} /> : null}
            <Curve pts={boundCurve} series="lib-c3" width={2} dashed />
            <Curve pts={bestCurve} series="lib-c2" width={2.5} />
            <Curve pts={avgCurve} series="lib-c4" width={2.5} />
          </LogPlot>
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c2">light thin: f(x(k)) − f⋆ for the current iterate; solid: f_best(k) − f⋆</LegendItem>
        <LegendItem series="lib-c4">f(x̄(k)) − f⋆ for the step-weighted average x̄(k) (thick path on the left)</LegendItem>
        <LegendItem series="lib-c3">dashed: the bound B_k of Theorem 4.1{rule === 'const' ? '; dotted line: predicted floor α0 G²/2' : ''}</LegendItem>
        {average ? <LegendItem series="lib-c1">mean over {I41_RUNS} runs (seeds {seed} … {seed + I41_RUNS - 1}) of f(x(k)) − f⋆</LegendItem> : null}
      </LegendList>
      <div className="mt-6 space-y-6">
        <SegToggle label="Step rule" value={rule} onChange={(v) => setRule(v as StepRule)} options={[{ value: 'inv', label: 'α0/k' }, { value: 'sqrt', label: 'α0/√k' }, { value: 'const', label: 'constant' }]} />
        <ControlGrid max={2}>
          <StrictSliderField name="Noise σ" label="Noise σ" value={sigma} min={0} max={5} step={0.1} onChange={setSigma} format={(v) => fmtTrim(v, 1)} />
          <StrictSliderField name="Step scale α0" label="Step scale α0" value={alpha0} min={0.01} max={2} step={0.01} onChange={setAlpha0} format={(v) => fmtTrim(v, 2)} />
          <StrictSliderField name="Iterations K" label="Iterations K" value={K} min={50} max={5000} step={50} onChange={setK} format={(v) => String(Math.round(v))} />
          <StrictSliderField name="Seed" label="Seed" value={seed} min={1} max={9999} step={1} onChange={setSeed} format={(v) => String(Math.round(v))} />
        </ControlGrid>
        <ButtonRow label="Noise, average and reset">
          <ActionButton onClick={() => setSeed((s) => (s >= 9999 ? 1 : s + 1))}>New noise</ActionButton>
          <ActionButton pressed={average} onClick={() => setAverage((v) => !v)}>
            Average of 50 runs
          </ActionButton>
          <ResetButton onClick={reset} />
        </ButtonRow>
      </div>
      <Lines>
        <p>start x(1) = ({dec(start[0], 2)}, {dec(start[1], 2)}); R = {dec(facts.R, 4)}; G² = 5 + 2σ² = {dec(facts.g2, 4)}</p>
        <p>bound B_K = {dec(kBound, 4)} (Theorem 4.1, K = {K})</p>
        {rule === 'const' ? <p>predicted floor α0 G²/2 = {dec(facts.floor, 4)}{floorInView ? '' : ' (outside the plot window)'}</p> : null}
        <p>f(x(K)) = {gapText(run.gap[K - 1])}; f_best(K) = {gapText(run.best[K - 1])}; f(x̄(K)) = {gapText(run.avgGap[K - 1])}</p>
        {mean ? <p>mean over {I41_RUNS} runs of f(x(K)) = {gapText(mean[K - 1])}</p> : null}
        <p>iteration-count multiplier from noise G²/G0² = (5 + 2σ²)/5 = {dec(facts.multiplier, 4)}</p>
        {facts.noNoise ? <p className="font-semibold">no noise: deterministic subgradient method</p> : null}
        {facts.startAtOptimum ? (
          <p className="font-semibold">start at the optimum: R = 0 and the bound is G² Σα²/(2 Σα) = {dec(kBound, 4)}</p>
        ) : null}
        {facts.largeConstant ? <p className="font-semibold">large constant step: floor α0G²/2 exceeds typical gaps; try α0 = 0.1</p> : null}
        {left ? <p className="font-semibold">path leaves the plot window (the computation is not clipped)</p> : null}
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f4-1 ───────────────────────── */

const floorExp = -3
const K41 = Array.from({ length: 20 }, (_, i) => 250 * (i + 1))

function F41() {

  const nf = useMemo(() => stairPoints(F41_NF, 5000), [])
  const r1 = useMemo(() => stairPoints(F41_R1, 5000), [])
  const r2 = useMemo(() => stairPoints(F41_R2, 5000), [])
  const yT = [{ v: -3, label: '10⁻³' }, { v: -2, label: '10⁻²' }, { v: -1, label: '10⁻¹' }, { v: 0, label: '1' }]
  const xT = ticks(0, 5000, 1000, 0)
  return (
    <Fig
      id="f4-1"
      number="4.2"
      evidence={['SYNTHESIS']}
      title="With unbiased noise, the stochastic subgradient method converges at nearly the same rate as the noise-free method."
      note="Gap f_best(k) − f⋆ of the stochastic subgradient method with α_k = 1/k on a piecewise-linear problem with n = 20, m = 100 (author-built instance mirroring the EE364b notes). Left: one noise-free and two noisy runs. Right: mean and one-standard-deviation band over 100 noisy runs, every 250 iterations."
    >
      <PanelGrid cols={2}>
        <Panel title="one noise-free and two noisy runs">
          <Plane x={[0, 5000]} y={[-3, 0.1]} equal={false} bare aspect={0.85} maxHeight={380} label="Log-scale gap f_best minus the optimal value against iteration k from 0 to 5000. The noise-free run falls to 0.012; two noisy realizations follow slightly above it, 0.029 and 0.024 at k = 5000.">
            <TickGrid xTicks={xT} yTicks={yT} xLabel="k" yLabel="gap" />
            <Curve pts={nf} series="lib-c1" width={2.25} />
            <Curve pts={r1} series="lib-c2" width={1.75} />
            <Curve pts={r2} series="lib-c4" width={1.75} />
          </Plane>
          <LegendList>
            <LegendItem series="lib-c1">noise-free</LegendItem>
            <LegendItem series="lib-c2">realization 1</LegendItem>
            <LegendItem series="lib-c4">realization 2</LegendItem>
          </LegendList>
        </Panel>
        <Panel title="mean ± one standard deviation, 100 noisy runs">
          <Plane x={[0, 5000]} y={[-3, 0.1]} equal={false} bare aspect={0.85} maxHeight={380} label="Log-scale gap against iteration k. The noise-free curve and, every 250 iterations, the mean of 100 noisy runs with a bar of one standard deviation: mean 0.221 and deviation 0.196 at k = 250, falling to 0.037 and 0.025 at k = 5000.">
            <TickGrid xTicks={xT} yTicks={yT} xLabel="k" yLabel="gap" />
            <Curve pts={nf} series="lib-c1" width={2.25} />
            {K41.map((k, i) => {
              const m = F41_MEAN_AT[i]
              const s = F41_STD_AT[i]
              const lo = m - s
              const clipped = !(lo > 10 ** floorExp)
              const loE = clipped ? floorExp : Math.log10(lo)
              return (
                <g key={k}>
                  <ErrorBar x={k} lo={loE} hi={Math.log10(m + s)} series="lib-c2" />
                  {clipped ? <OpenCap at={[k, floorExp]} series="lib-c2" /> : null}
                  <SDot at={[k, Math.log10(m)]} series="lib-c2" r={3.5} />
                </g>
              )
            })}
          </Plane>
          <LegendList>
            <LegendItem series="lib-c1">noise-free</LegendItem>
            <LegendItem series="lib-c2">mean ± 1 s.d. (100 runs); an open cap means the bar reaches the axis floor</LegendItem>
          </LegendList>
        </Panel>
      </PanelGrid>
    </Fig>
  )
}

/* ───────────────────────── f4-2 ───────────────────────── */

const F42_PANELS = [
  { key: 'ce' as const, title: 'certainty equivalent x_ce', series: 'lib-c1' as const, fce: 1.0922 },
  { key: 'st' as const, title: 'stochastic subgradient x_stoch', series: 'lib-c2' as const, fce: 1.927 },
  { key: 'saa' as const, title: 'sampled problem x_saa', series: 'lib-c4' as const, fce: 1.91 },
]

function F42() {
  const top = useMemo(() => Math.max(...F42_PANELS.flatMap((p) => F42_HIST[p.key].counts)) * 1.12, [])
  const yT = countTicks(top)
  return (
    <Fig
      id="f4-2"
      number="4.3"
      evidence={['SYNTHESIS']}
      title="The certainty-equivalent decision looks best on averaged data and is worst on the real, random data."
      note="Distribution of the random cost max_i(a_iᵀx + b_i) for three decisions, over 20,000 samples of the data. Solid lines: estimated expected cost f(x); dotted lines: the certainty-equivalent cost f_ce(x). The certainty-equivalent point has the smallest f_ce but an expected cost about 27% higher than the stochastic solution."
    >
      <div className="space-y-6">
        {F42_PANELS.map((p, idx) => {
          const h = F42_HIST[p.key]
          return (
            <Panel key={p.key} title={p.title}>
              <Plane x={[1, 9]} y={[0, top]} equal={false} bare aspect={0.3} maxHeight={190} label={`Histogram of the random cost for ${p.title}: estimated expected cost f(x) ≈ ${dec(h.mean, 3)}, certainty-equivalent cost f_ce(x) = ${dec(p.fce, 3)}, and the lower bound f_ce* = 1.0922.`}>
                <TickGrid xTicks={ticks(1, 9, 1, 0)} yTicks={yT} xLabel={idx === 2 ? 'cost' : undefined} yLabel="count" />
                <HistBars counts={h.counts} x0={1} w={0.1} series={p.series} />
                <VLine x={1.0922} dashed={false} width={1.25} />
                <VLine x={p.fce} series={p.series} dotted dashed={false} width={2} />
                <VLine x={h.mean} series={p.series} dashed={false} width={2.5} />
                <PlaneText at={[1.0922, top * 0.93]} anchor="start" offset={[5, 0]} className="fill-ink-muted text-[11px]">lower bound f_ce* = 1.0922</PlaneText>
                {idx > 0 ? <PlaneText at={[p.fce, top * 0.8]} anchor="start" offset={[5, 0]} className="fill-ink text-[11px]">f_ce(x) = {dec(p.fce, 3)}</PlaneText> : <PlaneText at={[p.fce, top * 0.8]} anchor="start" offset={[5, 0]} className="fill-ink text-[11px]">f_ce(x) = f_ce*</PlaneText>}
                <PlaneText at={[h.mean, top * 0.67]} anchor="start" offset={[6, 0]} className="fill-ink text-[11px]">f(x) ≈ {dec(h.mean, 3)}</PlaneText>
              </Plane>
            </Panel>
          )
        })}
      </div>
      <LegendList>
        <li>Solid coloured line: Monte Carlo mean of the cost f(x) (standard error about 0.005); dotted coloured line: f_ce(x); thin grey line: the lower bound f_ce* = 1.0922. All three histograms use the same 20,000 data samples and the same axes.</li>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f4-3 ───────────────────────── */

const FLOOR43 = -5

function F43() {
  const it = useMemo(() => [F43_IT1, F43_IT10, F43_IT200].map((s) => logSeries(s, FLOOR43)), [])
  const ev = useMemo(() => [F43_EV1, F43_EV10, F43_EV200].map((s) => logPts(s, FLOOR43)), [])
  const yT = [{ v: -5, label: '10⁻⁵' }, { v: -4, label: '10⁻⁴' }, { v: -3, label: '10⁻³' }, { v: -2, label: '10⁻²' }, { v: -1, label: '10⁻¹' }, { v: 0, label: '1' }]
  const series = ['lib-c1', 'lib-c2', 'lib-c3'] as const
  const names = ['m0 = 1', 'm0 = 10', 'm0 = 200 (full)']
  const ms = [1, 10, 200]
  return (
    <Fig
      id="f4-3"
      number="4.4"
      evidence={['SYNTHESIS']}
      title="Per iteration, larger batches win; per subgradient evaluation, small batches reach moderate accuracy far sooner."
      note="Robust (ℓ1) regression with Cauchy noise, m = 200, n = 10, averaged over 50 runs. Left: optimality gap against iterations. Right: the same runs against the number of individual subgradient evaluations. Subsampled methods reach moderate accuracy several times faster; the full subgradient method wins only at high accuracy."
    >
      <PanelGrid cols={2}>
        <Panel title="against iterations">
          <Plane x={[0, 400]} y={[-5, 0]} equal={false} bare aspect={0.9} maxHeight={380} label={`Log-scale mean gap against iterations 1 to 400 for batch sizes 1, 10 and 200 (full). At k = 400 the gaps are 0.031, 0.0040 and 0.000014: the full subgradient is best per iteration.`}>
            <TickGrid xTicks={ticks(0, 400, 100, 0)} yTicks={yT} xLabel="iteration k" yLabel="gap" />
            {it.map((pts, i) => (
              <Curve key={i} pts={pts} series={series[i]} width={2} />
            ))}
          </Plane>
        </Panel>
        <Panel title="against subgradient evaluations">
          <Plane x={[0, 20000]} y={[-5, 0]} equal={false} bare aspect={0.9} maxHeight={380} label={`Log-scale mean gap against the number of subgradient evaluations k·m0 from 0 to 20,000. The mean gap first reaches 0.1 after ${F43_CROSS[1][0]}, ${F43_CROSS[10][0]} and ${F43_CROSS[200][0]} evaluations for batch sizes 1, 10 and 200, and 0.05 after ${F43_CROSS[1][1]}, ${F43_CROSS[10][1]} and ${F43_CROSS[200][1]}. After 20,000 evaluations the gaps are 0.0014, 0.0009 and 0.00011.`}>
            <TickGrid xTicks={ticks(0, 20000, 5000, 0, (v) => (v === 0 ? '0' : `${v / 1000}k (${v / 200})`))} yTicks={yT} xLabel="evaluations (passes in brackets)" yLabel="gap" />
            <HLine y={-1} dotted dashed={false} width={1.5} />
            <HLine y={Math.log10(0.05)} dotted dashed={false} width={1.5} />
            <PlaneText at={[20000, -1]} anchor="end" offset={[-4, -5]} className="fill-ink-muted text-[11px]">0.1</PlaneText>
            <PlaneText at={[20000, Math.log10(0.05)]} anchor="end" offset={[-4, 14]} className="fill-ink-muted text-[11px]">0.05</PlaneText>
            {ev.map((pts, i) => (
              <Curve key={i} pts={pts} series={series[i]} width={2} />
            ))}
            {ms.map((m, i) => (
              <g key={m}>
                <SDot at={[F43_CROSS[m][0], -1]} series={series[i]} r={4.5} />
                <SDot at={[F43_CROSS[m][1], Math.log10(0.05)]} series={series[i]} r={4.5} />
              </g>
            ))}
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        {names.map((n, i) => (
          <LegendItem key={n} series={series[i]}>
            {n}: gap 0.1 after {F43_CROSS[ms[i]][0]} evaluations, 0.05 after {F43_CROSS[ms[i]][1]}; after 20,000 evaluations {String(F43_FINAL[ms[i]])}
          </LegendItem>
        ))}
        <li>Dotted horizontal lines: gaps 0.1 and 0.05; dots: where each curve first crosses them.</li>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f4-4 ───────────────────────── */

function F44() {
  const gs = useMemo(() => logSeries(F44_GAP_SGD, -2), [])
  const gd = useMemo(() => logSeries(F44_GAP_DA, -2), [])
  const ns = useMemo((): Pt[] => F44_NNZ_SGD.map((v, i) => [i + 1, v]), [])
  const nd = useMemo((): Pt[] => F44_NNZ_DA.map((v, i) => [i + 1, v]), [])
  const yT = [{ v: -2, label: '10⁻²' }, { v: -1, label: '10⁻¹' }, { v: 0, label: '1' }]
  return (
    <Fig
      id="f4-4"
      number="4.5"
      evidence={['SYNTHESIS']}
      title="Dual averaging finds the sparse solution on the simplex; projected stochastic gradient descent does not."
      note="Hinge loss over the probability simplex with 50 features of which 3 matter, averaged over 20 runs with the step sizes of Course Exercise 4.5. Left: optimality gap. Right: number of nonzero entries of the current iterate. Dual averaging locks onto the 3-element support within a few steps."
    >
      <PanelGrid cols={2}>
        <Panel title="optimality gap">
          <Plane x={[0, 200]} y={[-2, 0.1]} equal={false} bare aspect={0.85} maxHeight={380} label="Log-scale optimality gap against step k from 1 to 200 for projected SGD and dual averaging. At k = 200 projected SGD is at 0.43 and dual averaging at 0.085.">
            <TickGrid xTicks={ticks(0, 200, 50, 0)} yTicks={yT} xLabel="step k" yLabel="gap" />
            <Curve pts={gs} series="lib-c2" width={2.25} />
            <Curve pts={gd} series="lib-c3" width={2.25} />
          </Plane>
        </Panel>
        <Panel title="nonzero entries of the iterate">
          <Plane x={[0, 200]} y={[0, 50]} equal={false} bare aspect={0.85} maxHeight={380} label="Number of nonzero entries of the current iterate against step k. Projected SGD stays near 27 at k = 200; dual averaging is at about 2.65, already near 2 at k = 10. The dashed line marks the true support size 3.">
            <TickGrid xTicks={ticks(0, 200, 50, 0)} yTicks={ticks(0, 50, 10, 0)} xLabel="step k" yLabel="nonzeros" />
            <HLine y={3} dashed width={1.5} />
            <PlaneText at={[200, 3]} anchor="end" offset={[-4, -7]} className="fill-ink text-[11px]">support of x* (3)</PlaneText>
            <Curve pts={ns} series="lib-c2" width={2.25} />
            <Curve pts={nd} series="lib-c3" width={2.25} />
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c2">projected SGD</LegendItem>
        <LegendItem series="lib-c3">dual averaging</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i4-2 ───────────────────────── */

const EQ_SERIES = ['lib-c1', 'lib-c2', 'lib-c4'] as const

function I42() {
  const D = I42_DEFAULTS
  const [x0, setX0] = useState<Pt>(D.x0)
  const [xStar, setXStar] = useState<Pt>(D.xStar)
  const [phi, setPhi] = useState(D.phi)
  const [r3, setR3] = useState(D.r3)
  const [sampling, setSampling] = useState<Sampling>(D.sampling)
  const [T, setT] = useState(D.T)
  const [seed, setSeed] = useState(D.seed)
  const [t, setT0] = useState(0)
  const reset = () => {
    setX0(D.x0)
    setXStar(D.xStar)
    setPhi(D.phi)
    setR3(D.r3)
    setSampling(D.sampling)
    setT(D.T)
    setSeed(D.seed)
    setT0(0)
  }
  const facts = useMemo(() => i42Facts(x0, xStar, phi, r3, sampling), [x0, xStar, phi, r3, sampling])
  const run = useMemo(() => kaczmarzRun(facts, x0, xStar, sampling, T, seed), [facts, x0, xStar, sampling, T, seed])
  const mean = useMemo(() => kaczmarzMean(facts, x0, xStar, sampling, T, seed), [facts, x0, xStar, sampling, T, seed])
  const bound = useMemo(() => (facts.factor === null ? null : kaczmarzBound(facts.factor, facts.e0Sq, T)), [facts, T])
  const shown = Math.min(t, T)
  const floorExp = Math.log10(I42_FLOOR)
  const cur = run.err[shown]
  const curve = (arr: number[], upTo = arr.length - 1) => logPts(arr.slice(0, upTo + 1).map((v, i) => [i, v] as const), floorExp)
  const lines = facts.rows.map((a, i) => ({ a, b: facts.b[i], p: [(facts.b[i] * a[0]) / (a[0] ** 2 + a[1] ** 2), (facts.b[i] * a[1]) / (a[0] ** 2 + a[1] ** 2)] as Vec2, d: [-a[1], a[0]] as Vec2 }))
  const probText = facts.probs.map((p) => dec(p, 3)).join(', ')
  const yT = [-12, -10, -8, -6, -4, -2, 0, 2].map((v) => ({ v, label: v === 0 ? '1' : v === 1 ? '10' : `10${v < 0 ? '⁻' : ''}${String(Math.abs(v)).split('').map((c) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(c)]).join('')}` }))
  const tStep = T <= 20 ? 5 : T <= 60 ? 10 : T <= 120 ? 20 : 50
  const xT = ticks(0, Math.floor(T / tStep) * tStep, tStep, 0)
  return (
    <Fig
      id="i4-2"
      number="4.6"
      kind="Interactive"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="Randomized Kaczmarz: projecting onto one random equation at a time."
      note="Each step projects the current point perpendicularly onto one randomly chosen line a_jᵀx = b_j. The right panel compares the observed squared error with the guarantee (1 − σ_min²/‖A‖_F²)ᵗ‖e⁰‖². The equations and sampling rule change; the solution x⋆ stays on all three lines, so the method converges geometrically."
    >
      <PanelGrid cols={2}>
        <Panel title="projections in the plane">
          <Plane
            x={[-3, 4]}
            y={[-2, 4]}
            tickStep={1}
            axisLabels={['x1', 'x2']}
            maxHeight={440}
            label={`Three lines a_iᵀx = b_i through the solution x⋆ = (${dec(xStar[0], 2)}, ${dec(xStar[1], 2)}); the start x⁰ = (${dec(x0[0], 2)}, ${dec(x0[1], 2)}); ${shown} projection steps, each perpendicular to the line it projects onto. Squared error now ${cur <= 1e-12 ? 'below 1e-12' : sci(cur, 3)}.`}
          >
            {lines.map((l, i) => (
              <CLine key={i} p={l.p} d={l.d} series={EQ_SERIES[i]} width={2} label={`eq ${i + 1}`} labelAt={i === 0 ? 0.88 : i === 1 ? 0.12 : 0.9} labelOffset={[6, -6]} />
            ))}
            {run.xs.slice(0, shown + 1).slice(1).map((p, i) => (
              <PolyLine key={i} pts={[run.xs[i] as Vec2, p as Vec2]} series={EQ_SERIES[run.picks[i]]} width={1.75} />
            ))}
            {run.xs.slice(0, shown + 1).slice(1).map((p, i) => (
              <SDot key={`d${i}`} at={p as Vec2} series="lib-c3" r={2.75} />
            ))}
            <StarMark at={xStar} series="lib-c3" r={9} />
            <SDot at={x0} series="lib-c3" r={11} ring />
            <DragPoint at={xStar} onChange={setXStar} label="Solution x star" series="lib-c3" snap={0.05} step={0.05} shiftFactor={10} />
            <DragPoint at={x0} onChange={setX0} label="Start point x zero" series="lib-c3" snap={0.05} step={0.05} shiftFactor={10} />
            <PlaneText at={xStar} anchor="start" offset={[12, -10]} className="fill-ink text-[12px]">x⋆</PlaneText>
            <PlaneText at={x0} anchor="start" offset={[12, 20]} className="fill-ink text-[12px]">x⁰</PlaneText>
          </Plane>
          <LegendList>
            {EQ_SERIES.map((s, i) => (
              <LegendItem key={s} series={s}>
                eq {i + 1}: ({dec(facts.rows[i][0], 3)}) x1 + ({dec(facts.rows[i][1], 3)}) x2 = {dec(facts.b[i], 3)}; segments projecting onto it use this colour
              </LegendItem>
            ))}
          </LegendList>
        </Panel>
        <Panel title="squared error ‖xᵗ − x⋆‖² (log scale)">
          <Plane x={[0, Math.max(T, 1)]} y={[-12, 2]} equal={false} bare aspect={1.0} maxHeight={440} label={`Squared error against step t from 0 to ${T} on a log scale from 1e-12 to 100: the current run, the mean over ${sampling === 'cyclic' ? 1 : 200} runs and ${bound ? 'the guaranteed bound' : 'no bound, since the order is deterministic'}.`}>
            <TickGrid xTicks={xT} yTicks={yT} xLabel="step t" yLabel="error²" />
            {bound ? <Curve pts={curve(bound)} series="lib-c3" width={2} dashed /> : null}
            <Curve pts={curve(mean)} series="lib-c2" width={2.25} />
            <Curve pts={curve(run.err, shown)} muted width={1.75} />
            <SDot at={[shown, Math.max(floorExp, cur > 0 ? Math.log10(cur) : floorExp)]} series="lib-c4" r={4.5} />
          </Plane>
          <LegendList>
            <li className="flex items-baseline gap-2"><span aria-hidden className="inline-block h-0.5 w-5 translate-y-[-3px] bg-ink-muted" />current run up to step t (grey)</li>
            <LegendItem series="lib-c2">{sampling === 'cyclic' ? 'the same deterministic run' : 'mean over 200 runs with the same start'}</LegendItem>
            {bound ? <LegendItem series="lib-c3">dashed: (1 − κ)ᵗ‖e⁰‖²</LegendItem> : null}
          </LegendList>
        </Panel>
      </PanelGrid>
      <div className="mt-6 space-y-6">
        <SegToggle label="Sampling" value={sampling} onChange={(v) => setSampling(v as Sampling)} options={[{ value: 'norm', label: '∝ squared norm' }, { value: 'uniform', label: 'uniform' }, { value: 'cyclic', label: 'cyclic' }]} />
        <ControlGrid max={2}>
          <StrictSliderField name="Angle φ of row 3" label="Angle φ of row 3" unit="°" value={phi} min={-89} max={89} step={1} onChange={setPhi} format={(v) => String(Math.round(v))} />
          <StrictSliderField name="Length r3 of row 3" label="Length r3 of row 3" value={r3} min={0.2} max={3} step={0.1} onChange={setR3} format={(v) => fmtTrim(v, 3)} />
          <StrictSliderField name="Steps T" label="Steps T" value={T} min={5} max={200} step={1} onChange={setT} format={(v) => String(Math.round(v))} />
          <StrictSliderField name="Seed" label="Seed" value={seed} min={1} max={9999} step={1} onChange={setSeed} format={(v) => String(Math.round(v))} />
        </ControlGrid>
        <ButtonRow label="Run and reset">
          <ActionButton onClick={() => setT0(Math.min(T, shown + 1))} disabled={shown >= T}>Step once</ActionButton>
          <ActionButton onClick={() => setT0(T)} disabled={shown >= T}>Run</ActionButton>
          <ActionButton onClick={() => setT0(0)}>Restart run</ActionButton>
          <ResetButton onClick={reset} />
        </ButtonRow>
      </div>
      <Lines>
        <p>step t = {shown} of {T}; current ‖xᵗ − x⋆‖² = {cur <= 1e-12 ? '< 1e-12' : sci(cur, 3)}</p>
        <p>‖A‖_F² = {dec(facts.froSq, 4)}; σ_min(A)² = {dec(facts.sigmaMinSq, 4)}</p>
        <p>sampling probabilities = ({probText})</p>
        {facts.factor !== null ? (
          <>
            <p>contraction factor 1 − κ = {dec(facts.factor, 4)}</p>
            <p>guaranteed steps to E‖e‖² ≤ 10⁻⁵: {facts.stepsText}</p>
            <p>one-step expected error = {dec(facts.oneStep as number, 4)}</p>
          </>
        ) : (
          <p className="font-semibold">deterministic order: Theorem 4.8 does not apply</p>
        )}
        <p className="font-semibold">consistent system: noise vanishes at x⋆</p>
        {facts.nearlyParallel ? <p className="font-semibold">nearly parallel equations: σmin ≈ 0, convergence very slow</p> : null}
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch04Visual({ id }: { id: string }) {
  switch (id) {
    case 'i4-1':
      return <I41 />
    case 'f4-1':
      return <F41 />
    case 'f4-2':
      return <F42 />
    case 'f4-3':
      return <F43 />
    case 'f4-4':
      return <F44 />
    case 'i4-2':
      return <I42 />
    default:
      return null
  }
}

