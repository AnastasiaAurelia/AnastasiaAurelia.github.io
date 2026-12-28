import { useMemo, useState } from 'react'
import { ControlGrid, Legend, ResetButton, SliderField, Stat, StatGrid, lineSwatch, niceTicks } from '@/components/long-form/chart-kit'
import { ActionButton, ButtonRow, DragPoint, Plane, SeriesLine } from '@/components/library/viz-kit'
import { ChartPlot } from '@/components/library/prob-kit'
import { SeriesDot } from '../uc02/shared'
import { Area, BandRect, BarLayer, BoxClip, Curve, Fig, HaloText, Hint, IntegerField, Panel, STROKE, SW, Status, Tag, VLine, fx, sample, useSvgId } from './shared'
import {
  F31_LAMBDAS,
  F32_CONSTANT_LAW,
  F32_FIRST_LAW,
  F32_MEAN_LAW,
  F33_CROSS,
  F33_LAPLACE_ROOTS,
  I31_DEFAULT,
  I32_BINS,
  I32_DEFAULT,
  MU_RANGE,
  SIGMA_RANGE,
  densityHistogram,
  empirical,
  gaussDensity,
  normCdf,
  poissonPmf,
  riskConstant,
  riskLaplace,
  riskMean,
  signProb,
  signRatio,
  simulateUniform,
  siblingsFreq,
  siblingsMean,
  twinPoint,
  uniformExact,
  type EstimatorLaw,
  type Moments,
} from './math-ch03'

const tidy = (lo: number, hi: number, target = 5) => niceTicks(lo, hi, target).filter((t) => t >= lo - 1e-9 && t <= hi + 1e-9)
const boxSw = (i: number) => <span className={`block h-3 w-5 rounded-[2px] ${SW[i]}`} />
const ks = [0, 1, 2, 3, 4, 5, 6, 7, 8]
const short = (v: number) => String(Number(v.toPrecision(3)))

/* ───────────────────────── f3-1 ───────────────────────── */

function F31Fig() {
  const offs = [-0.27, 0, 0.27]
  const series = ['lib-c1', 'lib-c2', 'lib-c3'] as const
  const fitted = ks.map((k) => poissonPmf(k, 1.2))
  const fitPts = ks.map((k, i) => [k, fitted[i]] as [number, number])
  return (
    <Fig
      id="f3-1"
      number="3.1"
      title="A one-parameter Poisson model is a curve of distributions, and the siblings data sit close to one point of it."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note="Left: the probabilities of the Poisson model for three values of λ. Right: observed relative frequencies (bars) against the Poisson distribution with λ equal to the sample mean 1.2 (dots). One number reproduces the whole table closely."
    >
      <div className="@container">
        <div className="grid grid-cols-1 gap-8 @min-[44rem]:grid-cols-2 @min-[44rem]:gap-6">
          <Panel title="Three members of the model">
            <ChartPlot x={[-0.6, 8.6]} y={[0, 0.5]} xTicks={ks} yTicks={[0, 0.1, 0.2, 0.3, 0.4, 0.5]} xLabel="number of siblings k" yLabel="probability" height={() => 260} label="Grouped bars of the Poisson probabilities for k from 0 to 8 and lambda equal to 0.5, 1.2 and 3">
              {(c) => (
                <g>
                  {F31_LAMBDAS.map((lam, i) => (
                    <BarLayer key={lam} c={c} bars={ks.map((k) => ({ x: k + offs[i], h: poissonPmf(k, lam), title: `λ = ${lam}, k = ${k}: ${poissonPmf(k, lam).toPrecision(3)}` }))} width={0.25} series={series[i]} minW={2} />
                  ))}
                </g>
              )}
            </ChartPlot>
            <Legend items={F31_LAMBDAS.map((lam, i) => ({ swatch: boxSw(i), label: `λ = ${lam}` }))} />
          </Panel>
          <Panel title="Data and fitted member">
            <ChartPlot x={[-0.6, 8.6]} y={[0, 0.5]} xTicks={ks} yTicks={[0, 0.1, 0.2, 0.3, 0.4, 0.5]} xLabel="number of siblings k" yLabel="probability" height={() => 260} label="Observed relative frequencies of the siblings tally as bars against the Poisson distribution with lambda 1.2 as dots joined by a line">
              {(c) => (
                <g>
                  <BarLayer c={c} bars={ks.map((k) => ({ x: k, h: siblingsFreq[k], title: `observed ${siblingsFreq[k].toFixed(3)}` }))} width={0.7} series="lib-c4" opacity={0.5} />
                  <Curve c={c} pts={fitPts} series="lib-c2" width={1.25} />
                  {fitPts.map(([k, v]) => (
                    <circle key={k} cx={c.sx(k)} cy={c.sy(v)} r={4} style={{ fill: 'var(--lib-c2)', stroke: 'var(--color-paper)' }} strokeWidth={1} />
                  ))}
                  <Tag c={c} x={8.4} y={0.47} anchor="end">sample mean = {siblingsMean.toFixed(1)}</Tag>
                </g>
              )}
            </ChartPlot>
            <Legend items={[{ swatch: boxSw(3), label: 'observed relative frequency (40 students)' }, { swatch: lineSwatch(STROKE[1]), label: 'Poisson(1.2) pmf' }]} />
          </Panel>
        </div>
      </div>
      <Hint>The tally is 11, 15, 10, 3, 1 students out of 40 with 0, 1, 2, 3, 4 siblings. Bars with a probability too small to see are drawn as a thin tick at zero.</Hint>
    </Fig>
  )
}

/* ───────────────────────── i3-1 ───────────────────────── */

function I31Fig() {
  const [mu, setMu] = useState<number>(I31_DEFAULT.mu)
  const [sigma, setSigma] = useState<number>(I31_DEFAULT.sigma)
  const [k, setK] = useState<number>(I31_DEFAULT.k)
  const r = signRatio(mu, sigma)
  const p = signProb(mu, sigma)
  const tw = twinPoint(mu, sigma, k)
  const diff = tw.p - p
  const reset = () => {
    setMu(I31_DEFAULT.mu)
    setSigma(I31_DEFAULT.sigma)
    setK(I31_DEFAULT.k)
  }
  const A = 20
  const peak = Math.max(1 / (sigma * Math.sqrt(2 * Math.PI)), 1 / (tw.sigma * Math.sqrt(2 * Math.PI)))
  const ymax = peak * 1.12
  const curve1 = useMemo(() => sample((y) => gaussDensity(y, mu, sigma), -A, A, 400), [mu, sigma])
  const curve2 = useMemo(() => sample((y) => gaussDensity(y, tw.mu, tw.sigma), -A, A, 400), [tw.mu, tw.sigma])
  const area1 = useMemo(() => [[0, 0] as [number, number], ...sample((y) => gaussDensity(y, mu, sigma), 0, A, 300), [A, 0] as [number, number]], [mu, sigma])
  const area2 = useMemo(() => [[0, 0] as [number, number], ...sample((y) => gaussDensity(y, tw.mu, tw.sigma), 0, A, 300), [A, 0] as [number, number]], [tw.mu, tw.sigma])
  const rays = [-2, -1, 0, 1, 2]
  return (
    <Fig
      id="i3-1"
      number="3.2"
      kind="Interactive"
      title="In the sign model only the ratio mu over sigma can ever be learned."
      note="The signs of the hidden Gaussian variables follow a Bernoulli law whose parameter depends on (μ, σ) only through μ/σ. Moving along the dashed line changes μ and σ but not the law of the data. The ratio is the identified parameter."
    >
      <ControlGrid>
        <SliderField label="Mean μ" value={mu} min={MU_RANGE[0]} max={MU_RANGE[1]} step={0.1} onChange={setMu} format={(v) => fx(v, 1)} />
        <SliderField label="Standard deviation σ" value={sigma} min={SIGMA_RANGE[0]} max={SIGMA_RANGE[1]} step={0.05} onChange={setSigma} format={(v) => v.toFixed(2)} />
        <SliderField label="Scale factor k for the twin point" value={k} min={0.25} max={3} step={0.05} onChange={setK} format={(v) => v.toFixed(2)} />
      </ControlGrid>
      <ButtonRow>
        <ResetButton onClick={reset} />
      </ButtonRow>
      <div className="mt-4 space-y-6">
        <Panel title="The (μ, σ) plane: drag the dot">
          <Plane x={MU_RANGE} y={SIGMA_RANGE} equal={false} aspect={0.62} maxHeight={380} tickStep={[2, 1]} axisLabels={['μ', 'σ']} label={`Plane of mu from minus 6 to 6 and sigma from 0.25 to 6 with a draggable point at mu ${mu.toFixed(1)}, sigma ${sigma.toFixed(2)}; the dashed line through the origin is the set of points with the same ratio ${r.toFixed(3)}`}>
            {rays.map((rr) => (
              <SeriesLine key={rr} p={[0, 0]} d={[rr, 1]} muted opacity={0.45} width={1} label={`Φ(${rr < 0 ? '−' : ''}${Math.abs(rr)}) = ${normCdf(rr).toFixed(4)}`} labelAt={0.88} labelAnchor={rr > 0 ? 'end' : 'start'} labelOffset={[rr > 0 ? -6 : 6, 14]} />
            ))}
            <SeriesLine p={[0, 0]} d={[r, 1]} series="lib-c2" dashed width={2.25} />
            {tw.inside ? <SeriesDot at={[tw.mu, tw.sigma]} series="lib-c3" r={6} /> : null}
            <DragPoint at={[mu, sigma]} label="Point (μ, σ)" series="lib-c1" snap={0.05} step={0.1} onChange={([m, s]) => { setMu(Math.round(m * 10) / 10); setSigma(Math.min(SIGMA_RANGE[1], Math.max(SIGMA_RANGE[0], Math.round(s * 20) / 20))) }} />
          </Plane>
        </Panel>
        <Panel title="Densities of Y: both shaded areas equal p">
          <ChartPlot x={[-A, A]} y={[0, ymax]} xTicks={[-20, -10, 0, 10, 20]} yTicks={tidy(0, ymax, 3)} xLabel="y" yLabel="density" height={() => 230} label={`Gaussian densities of Y for the chosen point, mean ${mu.toFixed(1)} and standard deviation ${sigma.toFixed(2)}, and for the twin point, mean ${tw.mu.toFixed(2)} and standard deviation ${tw.sigma.toFixed(2)}; the area to the right of 0 is shaded in both and equals ${p.toFixed(4)}`}>
            {(c) => (
              <g>
                <Area c={c} pts={area2} series="lib-c3" opacity={0.25} />
                <Area c={c} pts={area1} series="lib-c1" opacity={0.25} />
                <Curve c={c} pts={curve2} series="lib-c3" dash="6 4" />
                <Curve c={c} pts={curve1} series="lib-c1" />
                <VLine c={c} x={0} />
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Law of the observed sign X">
          <ChartPlot x={[-0.6, 1.6]} y={[0, 1]} xTicks={[0, 1]} xFormat={(v) => `X = ${v}`} yTicks={[0, 0.5, 1]} height={() => 190} label={`Bars for P(X = 0) and P(X = 1) of the chosen point (${(1 - p).toFixed(4)}, ${p.toFixed(4)}) and of the twin point (${(1 - tw.p).toFixed(4)}, ${tw.p.toFixed(4)}); they coincide`}>
            {(c) => (
              <g>
                <BarLayer c={c} bars={[{ x: -0.17, h: 1 - p }, { x: 0.83, h: p }]} width={0.3} series="lib-c1" />
                <BarLayer c={c} bars={[{ x: 0.17, h: 1 - tw.p }, { x: 1.17, h: tw.p }]} width={0.3} series="lib-c3" />
                <Tag c={c} x={-0.17} y={1 - p + 0.04} anchor="middle" size={11}>{(1 - p).toFixed(4)}</Tag>
                <Tag c={c} x={0.83} y={p + 0.04} anchor="middle" size={11}>{p.toFixed(4)}</Tag>
              </g>
            )}
          </ChartPlot>
        </Panel>
      </div>
      <Legend items={[{ swatch: boxSw(0), label: 'chosen point (μ, σ)' }, { swatch: boxSw(2), label: 'twin point (kμ, kσ)' }, { swatch: lineSwatch(STROKE[1], '5 4'), label: 'same ratio μ/σ' }]} />
      <StatGrid cols={3}>
        <Stat label="Ratio r = μ/σ" value={fx(r, 3)} />
        <Stat label="p = Φ(r)" value={p.toFixed(4)} emphasis />
        <Stat label="Twin point (μ′, σ′) = (kμ, kσ)" value={`(${fx(tw.mu, 2)}, ${tw.sigma.toFixed(2)})`} />
        <Stat label="p′ = Φ(μ′/σ′)" value={tw.p.toFixed(4)} />
        <Stat label="difference p′ − p" value={fx(Math.abs(diff) < 5e-5 ? 0 : diff, 4)} />
      </StatGrid>
      {mu === 0 ? <Status>μ = 0: every σ gives the same law (fair coin)</Status> : null}
      {!tw.inside ? <Status>twin point outside the plotted range; the law is unchanged</Status> : null}
    </Fig>
  )
}

/* ───────────────────────── f3-2 ───────────────────────── */

function BracketPanel({ title, law, series, ymax, yticks, barWidth, stats, spread }: { title: string; law: EstimatorLaw; series: 'lib-c1' | 'lib-c2' | 'lib-c3'; ymax: number; yticks: number[]; barWidth: number; stats: { bias: string; variance: string; risk: string }; spread: boolean }) {
  const bars = law.x.map((x, i) => ({ x, h: law.prob[i], title: `${x.toFixed(1)}: probability ${law.prob[i].toFixed(4)}` }))
  const yb = ymax * 0.93
  return (
    <Panel title={title} footer={<span className="font-mono">bias {stats.bias} · variance {stats.variance} · risk {stats.risk}</span>}>
      <ChartPlot x={[-0.2, 1.05]} y={[0, ymax]} xTicks={[0, 0.2, 0.4, 0.6, 0.8, 1]} yTicks={yticks} xLabel="value of the estimator" height={() => 175} label={`${title}: distribution of the estimator for n = 10 when p = 0.3; mean ${law.mean.toFixed(1)}, standard deviation ${law.sd.toFixed(4)}; dashed target line at 0.3`}>
        {(c) => (
          <g>
            <BarLayer c={c} bars={bars} width={barWidth} series={series} minW={spread ? 1 : 6} />
            <VLine c={c} x={0.3} dash="5 4" />
            {spread ? (
              <g style={{ stroke: 'var(--color-ink)' }} strokeWidth={2.25}>
                <line x1={c.sx(law.mean - law.sd)} x2={c.sx(law.mean + law.sd)} y1={c.sy(yb)} y2={c.sy(yb)} />
                <line x1={c.sx(law.mean - law.sd)} x2={c.sx(law.mean - law.sd)} y1={c.sy(yb) - 5} y2={c.sy(yb) + 5} />
                <line x1={c.sx(law.mean + law.sd)} x2={c.sx(law.mean + law.sd)} y1={c.sy(yb) - 5} y2={c.sy(yb) + 5} />
              </g>
            ) : null}
            <circle cx={c.sx(law.mean)} cy={c.sy(yb)} r={5.5} className="fill-ink" style={{ stroke: 'var(--color-paper)' }} strokeWidth={1.5} />
            <HaloText x={c.sx(law.mean) + (law.mean > 0.4 ? -10 : 10)} y={c.sy(yb) - 10} anchor={law.mean > 0.4 ? 'end' : 'start'} size={11}>
              mean {law.mean.toFixed(1)}
              {spread ? `, ±1 sd = ${law.sd.toFixed(4)}` : ': no spread'}
            </HaloText>
          </g>
        )}
      </ChartPlot>
    </Panel>
  )
}

function F32Fig() {
  const m = (l: EstimatorLaw) => ({ bias: short(l.bias), variance: short(l.sd ** 2), risk: short(l.mse) })
  return (
    <Fig
      id="f3-2"
      number="3.3"
      title="Three estimators of p = 0.3 from n = 10 Bernoulli observations: where the cloud of estimates is centred, and how wide it is."
      note="Each panel shows the probability of each possible value of one estimator over repeated samples of size 10 when the true p is 0.3. The dashed line is the target. Risk = (distance from the mean marker to the target) squared + variance."
    >
      <div className="space-y-8">
        <BracketPanel title="A · sample mean X̄₁₀" law={F32_MEAN_LAW} series="lib-c1" ymax={0.32} yticks={[0, 0.1, 0.2, 0.3]} barWidth={0.06} stats={m(F32_MEAN_LAW)} spread />
        <BracketPanel title="B · the constant 1/2" law={F32_CONSTANT_LAW} series="lib-c2" ymax={1} yticks={[0, 0.5, 1]} barWidth={0.02} stats={m(F32_CONSTANT_LAW)} spread={false} />
        <BracketPanel title="C · the first observation X₁" law={F32_FIRST_LAW} series="lib-c3" ymax={0.8} yticks={[0, 0.2, 0.4, 0.6, 0.8]} barWidth={0.06} stats={m(F32_FIRST_LAW)} spread />
      </div>
      <Hint>Dot: mean of the estimator. Bracket: mean ± one standard deviation (panel B has none: a single value). The horizontal range extends a little below 0 so that the bracket of panel C is not cut off.</Hint>
    </Fig>
  )
}

/* ───────────────────────── i3-2 ───────────────────────── */

function EstCard({ title, series, exact, emp }: { title: string; series: number; exact: Moments; emp: { bias: number; risk: number } }) {
  const rows: [string, string][] = [
    ['exact bias', fx(exact.bias, 4)],
    ['exact variance', fx(exact.variance, 4)],
    ['exact risk', fx(exact.risk, 4)],
    ['empirical bias', fx(emp.bias, 4)],
    ['empirical risk', fx(emp.risk, 4)],
  ]
  return (
    <div className="rounded-sm border border-line-strong px-4 py-3">
      <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-ink">
        {boxSw(series)}
        {title}
      </p>
      <dl className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 text-sm">
        {rows.map(([k, v]) => (
          <div key={k} className="contents">
            <dt className="text-ink-muted">{k}</dt>
            <dd className="text-right font-mono text-ink">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

function I32Fig() {
  const [n, setN] = useState<number>(I32_DEFAULT.n)
  const [theta, setTheta] = useState<number>(I32_DEFAULT.theta)
  const [reps, setReps] = useState<number>(I32_DEFAULT.reps)
  const [seed, setSeed] = useState<number>(I32_DEFAULT.seed)
  const sim = useMemo(() => simulateUniform(n, theta, reps, seed), [n, theta, reps, seed])
  const exact = uniformExact(n, theta)
  const hists = useMemo(() => [sim.m, sim.mt, sim.t].map((v) => densityHistogram(v, theta)), [sim, theta])
  const emps = useMemo(() => [sim.m, sim.mt, sim.t].map((v) => empirical(v, theta)), [sim, theta])
  const reset = () => {
    setN(I32_DEFAULT.n)
    setTheta(I32_DEFAULT.theta)
    setReps(I32_DEFAULT.reps)
    setSeed(I32_DEFAULT.seed)
  }
  const ymax = Math.max(...hists.flatMap((h) => h.heights)) * 1.1 || 1
  const hi = 1.6 * theta
  const xt = tidy(0, hi, 6)
  const labels = ['M (maximum)', 'M̃ = (n + 1)M/n (corrected maximum)', 'T = 2X̄ (twice the mean)']
  const series = ['lib-c1', 'lib-c2', 'lib-c3'] as const
  const overflow = hists.map((h) => h.overflow)
  return (
    <Fig
      id="i3-2"
      number="3.4"
      kind="Interactive"
      title="Repeated sampling for the uniform model: the maximum, the corrected maximum and twice the mean."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note="Each histogram is the distribution of one estimator over R simulated samples. The dashed line is the true θ. The unbiased estimator 2X̄ is centred on θ but wide; the maximum is slightly low but very narrow. Increase n and watch the widths shrink at different speeds."
    >
      <ControlGrid>
        <SliderField label="Sample size n" value={n} min={1} max={200} step={1} onChange={setN} format={(v) => String(v)} />
        <SliderField label="True θ" value={theta} min={0.5} max={5} step={0.1} onChange={setTheta} format={(v) => v.toFixed(1)} />
        <SliderField label="Replications R" value={reps} min={200} max={5000} step={100} onChange={setReps} format={(v) => String(v)} />
        <IntegerField label="Seed" value={seed} min={0} max={999999} onChange={setSeed} />
      </ControlGrid>
      <ButtonRow>
        <ActionButton onClick={() => setSeed((s) => s + 1)}>Draw again</ActionButton>
        <ResetButton onClick={reset} />
      </ButtonRow>
      {n === 1 ? <Status>n = 1: M̃ and T coincide</Status> : null}
      <div className="mt-4 space-y-6">
        {hists.map((h, i) => (
          <Panel key={labels[i]} title={labels[i]}>
            <ChartPlot x={[0, hi]} y={[0, ymax]} xTicks={xt} yTicks={tidy(0, ymax, 3)} xLabel={i === 2 ? 'value of the estimator' : undefined} yLabel="density" height={() => 150} label={`Histogram of ${reps} replicated values of ${labels[i]} for n = ${n} and theta = ${theta.toFixed(1)}; dashed line at theta, solid line at the empirical mean ${emps[i].mean.toFixed(4)}`}>
              {(c) => (
                <g>
                  <BarLayer c={c} bars={h.heights.map((v, j) => ({ x: (j + 0.5) * h.width, h: v }))} width={h.width * 0.95} series={series[i]} opacity={0.7} />
                  <VLine c={c} x={theta} dash="6 4" />
                  <VLine c={c} x={Math.min(hi, emps[i].mean)} series={series[i]} width={2.25} />
                </g>
              )}
            </ChartPlot>
          </Panel>
        ))}
      </div>
      {overflow.some((o) => o > 0) ? <Hint>The last bin also holds {Math.max(...overflow)} value(s) above 1.6 θ (so each histogram has area 1).</Hint> : null}
      <Legend items={[{ swatch: lineSwatch('stroke-ink-muted', '6 4'), label: 'true θ' }, { swatch: lineSwatch('stroke-ink'), label: 'empirical mean of the estimator (in the estimator’s colour)' }]} />
      <div className="mt-4 grid grid-cols-1 gap-3 @min-[40rem]:grid-cols-3">
        <EstCard title="M" series={0} exact={exact.max} emp={emps[0]} />
        <EstCard title="M̃" series={1} exact={exact.corrected} emp={emps[1]} />
        <EstCard title="T" series={2} exact={exact.twiceMean} emp={emps[2]} />
      </div>
      <p className="sr-only" aria-live="polite">{`Exact risks: M ${exact.max.risk.toFixed(4)}, corrected maximum ${exact.corrected.risk.toFixed(4)}, twice the mean ${exact.twiceMean.risk.toFixed(4)}`}</p>
      <p className="mt-2 text-xs text-ink-faint">Bins: {I32_BINS} equal bins on [0, 1.6 θ]. Empirical bias = average of (estimator − θ); empirical risk = average of (estimator − θ)².</p>
    </Fig>
  )
}

/* ───────────────────────── f3-3 ───────────────────────── */

function F33Fig() {
  const clipId = useSvgId()
  const top = 0.03
  const pts = useMemo(
    () => ({
      mean: sample(riskMean, 0, 1, 200),
      cst: sample(riskConstant, 0, 1, 400),
      lap: sample(riskLaplace, 0, 1, 200),
    }),
    [],
  )
  const [c1, c2] = F33_CROSS
  const cross = riskMean(c1)
  const [l1, l2] = F33_LAPLACE_ROOTS
  const exit = 0.5 + Math.sqrt(top)
  return (
    <Fig
      id="f3-3"
      number="3.5"
      title="Risk is a function of the unknown p: no estimator is best everywhere (n = 25)."
      note="Horizontal axis: the unknown true value p. Vertical axis: quadratic risk of each estimator with 25 observations. The estimator with the lowest curve at the true p is the best for that p; the curves cross, so no estimator wins for every p. The risk of using only the first observation, p(1 − p), is off the scale for most of the range."
    >
      <ChartPlot x={[0, 1]} y={[0, top]} xTicks={tenthsF} yTicks={[0, 0.01, 0.02, 0.03]} yFormat={(v) => v.toFixed(2)} xLabel="true p" yLabel="quadratic risk" height={(w) => Math.min(400, Math.max(270, w * 0.62))} label={`Quadratic risk against the true p for n = 25: sample mean p(1-p)/25 in the lowest arch, the constant one half as a parabola that leaves the plot, and the Laplace estimator; the constant beats the sample mean between p = ${c1.toFixed(4)} and p = ${c2.toFixed(4)}`}>
        {(c) => (
          <g>
            <BoxClip c={c} id={clipId} />
            <BandRect c={c} x={[c1, c2]} series="lib-c2" opacity={0.12} />
            <g clipPath={`url(#${clipId})`}>
              <Curve c={c} pts={pts.mean} series="lib-c1" />
              <Curve c={c} pts={pts.cst} series="lib-c2" />
              <Curve c={c} pts={pts.lap} series="lib-c3" />
              <VLine c={c} x={c1} dash="2 3" />
              <VLine c={c} x={c2} dash="2 3" />
            </g>
            {[c1, c2].map((x) => (
              <circle key={x} cx={c.sx(x)} cy={c.sy(cross)} r={4.5} className="fill-ink" style={{ stroke: 'var(--color-paper)' }} strokeWidth={1.5} />
            ))}
            <Tag c={c} x={c1 - 0.015} y={cross + 0.0022} anchor="end" size={11}>{c1.toFixed(4)}</Tag>
            <Tag c={c} x={c2 + 0.015} y={cross + 0.0022} anchor="start" size={11}>{c2.toFixed(4)}</Tag>
            <HaloText x={c.sx(0.5)} y={c.box.t + 14} anchor="middle" series="lib-c2" size={11}>constant 1/2 beats</HaloText>
            <HaloText x={c.sx(0.5)} y={c.box.t + 28} anchor="middle" series="lib-c2" size={11}>the sample mean</HaloText>
            <HaloText x={c.sx(exit) + 4} y={c.box.t + 14} anchor="start" size={11}>continues up to 0.25</HaloText>
          </g>
        )}
      </ChartPlot>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'sample mean: p(1 − p)/25' },
          { swatch: lineSwatch(STROKE[1]), label: 'constant 1/2: (p − 1/2)²' },
          { swatch: lineSwatch(STROKE[2]), label: 'Laplace (25X̄ + 1)/27' },
        ]}
      />
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <li>At p = 0.5 the three risks are {riskMean(0.5).toFixed(4)}, {riskConstant(0.5).toFixed(4)} and {riskLaplace(0.5).toFixed(4)}; at p = 0.1 they are {riskMean(0.1).toFixed(4)}, {riskConstant(0.1).toFixed(4)} (off scale) and {riskLaplace(0.1).toFixed(4)}.</li>
        <li>The Laplace curve is below the sample mean for p between {l1.toFixed(4)} and {l2.toFixed(4)}.</li>
      </ul>
    </Fig>
  )
}

const tenthsF = [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1]

export function Ch03Visual({ id }: { id: string }) {
  switch (id) {
    case 'f3-1':
      return <F31Fig />
    case 'i3-1':
      return <I31Fig />
    case 'f3-2':
      return <F32Fig />
    case 'i3-2':
      return <I32Fig />
    case 'f3-3':
      return <F33Fig />
    default:
      return null
  }
}
