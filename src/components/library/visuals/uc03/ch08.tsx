import { useMemo, useState } from 'react'
import { ControlGrid, Legend, ResetButton, SliderField, Stat, StatGrid, Toggle, lineSwatch, niceTicks } from '@/components/long-form/chart-kit'
import { ActionButton, ButtonRow } from '@/components/library/viz-kit'
import { ChartPlot } from '@/components/library/prob-kit'
import { Area, BandRect, BarLayer, Curve, Fig, Hint, Panel, PanelGrid, Pt, STROKE, Seg, Status, SW, Tag, VLine, fx, sample } from './shared'
import {
  F81_COINS,
  F82_NS,
  F82_RANGE,
  F83_P,
  F83_T,
  F84_DS,
  F84_POINTS,
  I81_DEFAULT,
  I81_X_RANGE,
  I82_BINS,
  I82_DEFAULT,
  MU0,
  Q_975,
  SIGMA,
  alphaOfC,
  betaOfAlpha,
  betaOfC,
  coinStat,
  normPdf,
  pTwoSided,
  powerOne,
  rejectionProb,
  runners,
  simulateP,
  type Alt,
} from './math-ch08'

const tidy = (lo: number, hi: number, target = 5) => niceTicks(lo, hi, target).filter((t) => t >= lo - 1e-9 && t <= hi + 1e-9)
const minus = (v: number) => String(v).replace('-', '−')
const boxSw = (i: number) => <span className={`block h-3 w-5 rounded-[2px] ${SW[i]}`} />
const phi = (x: number) => normPdf(x)

/** Closed polygon under a density f between a and b (down to the axis). */
const under = (f: (x: number) => number, a: number, b: number, n = 120): [number, number][] => [[a, 0], ...sample(f, a, b, n), [b, 0]]

/* ───────────────────────── f8-1 ───────────────────────── */

function F81Fig() {
  const curve = useMemo(() => sample(phi, -4, 4, 300), [])
  const tails = useMemo(() => [under(phi, -4, -Q_975), under(phi, Q_975, 4)], [])
  const [c1, c2] = F81_COINS
  const t1 = coinStat(c1.n, c1.heads)
  const t2 = coinStat(c2.n, c2.heads)
  const p1 = pTwoSided(t1)
  const p2 = pTwoSided(t2)
  return (
    <Fig
      id="f8-1"
      number="8.1"
      title="Where the two coin statistics fall on the standard Gaussian curve."
      note="The horizontal axis is the standardized statistic T; the curve is its approximate distribution if the coin is fair. Shaded tails together hold 5% of the area; a statistic in them is rejected at asymptotic level 5%."
    >
      <ChartPlot x={[-4, 4]} y={[0, 0.45]} xTicks={[-4, -3, -1.96, -1, 0, 1, 1.96, 3, 4]} yTicks={[0, 0.1, 0.2, 0.3, 0.4]} xFormat={(v) => minus(v)} yFormat={(v) => v.toFixed(1)} xLabel="standardized statistic T" yLabel="density" height={(w) => Math.min(380, Math.max(260, w * 0.55))} label={`The standard Gaussian density from −4 to 4 with the two tails beyond ±1.96 shaded, together 5 percent of the area; Coin 1 with ${c1.heads} heads in ${c1.n} tosses has T = ${t1.toFixed(2)} in the right tail (p = ${p1.toFixed(4)}), Coin 2 with ${c2.heads} heads in ${c2.n} tosses has T = ${fx(t2, 2)} in the bulk (p = ${p2.toFixed(3)})`}>
        {(c) => (
          <g>
            {tails.map((pts, i) => (
              <Area key={i} c={c} pts={pts} series="lib-c2" opacity={0.4} />
            ))}
            <Curve c={c} pts={curve} series="lib-c1" />
            <VLine c={c} x={-Q_975} dash="2 3" />
            <VLine c={c} x={Q_975} dash="2 3" />
            <VLine c={c} x={t1} series="lib-c3" dash="6 4" width={2} />
            <VLine c={c} x={t2} series="lib-c4" dash="6 4" width={2} />
            <Tag c={c} x={-3.9} y={0.075} series="lib-c2" size={12}>5% in total</Tag>
            <Tag c={c} x={t1 - 0.08} y={0.3} anchor="end" series="lib-c3" size={12}>Coin 1: T = {t1.toFixed(2)}, p = {p1.toFixed(4)}</Tag>
            <Tag c={c} x={t2 - 0.08} y={0.42} anchor="end" series="lib-c4" size={12}>Coin 2: T = {fx(t2, 2)}, p = {p2.toFixed(3)}</Tag>
          </g>
        )}
      </ChartPlot>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'N(0, 1) density of T under H₀' },
          { swatch: boxSw(1), label: 'rejection region |T| > 1.96 (5% in total, 2.5% each tail)' },
          { swatch: lineSwatch(STROKE[2], '6 4'), label: `Coin 1: ${c1.heads} heads in ${c1.n}` },
          { swatch: lineSwatch(STROKE[3], '6 4'), label: `Coin 2: ${c2.heads} heads in ${c2.n}` },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f8-2 ───────────────────────── */

const F82_SERIES = ['lib-c1', 'lib-c2', 'lib-c3'] as const

function F82Fig() {
  const curves = useMemo(() => F82_NS.map((n) => sample((mu) => powerOne(mu, n, 0.05), F82_RANGE[0], F82_RANGE[1], 240)), [])
  const p100 = powerOne(100, 100, 0.05)
  const marks = F82_NS.map((n) => powerOne(100, n, 0.05))
  return (
    <Fig
      id="f8-2"
      number="8.2"
      title="The power function of the runners' one-sided test for three sample sizes."
      note="Horizontal axis is the true mean running time; vertical axis is the probability that the test rejects H0. Level (height at 103.5) is fixed at 0.05; sample size changes how fast the curve climbs."
    >
      <ChartPlot x={F82_RANGE} y={[0, 1]} xTicks={(w) => (w < 420 ? [92, 96, 100, 104, 108] : [92, 94, 96, 98, 100, 102, 104, 106, 108])} yTicks={[0, 0.2, 0.4, 0.6, 0.8, 1]} xFormat={(v) => String(v)} yFormat={(v) => v.toFixed(1)} xLabel="true mean μ (minutes)" yLabel="probability of rejecting H₀" height={(w) => Math.min(420, Math.max(300, w * 0.65))} label={`Power of the one-sided test of H0: μ at least 103.5 against μ below 103.5 at level 5 percent, for n = 25, 100 and 400, as a function of the true mean from 92 to 108 minutes; all three curves pass through the height 0.05 at 103.5, and at μ = 100 the power is ${marks.map((m) => m.toFixed(4)).join(', ')}`}>
        {(c) => (
          <g>
            <BandRect c={c} x={[MU0, F82_RANGE[1]]} series="muted" opacity={0.12} />
            <Seg c={c} a={[F82_RANGE[0], 0.05]} b={[F82_RANGE[1], 0.05]} series="lib-c4" dash="2 3" width={1.5} />
            <VLine c={c} x={MU0} series="lib-c4" dash="6 4" />
            {curves.map((pts, i) => (
              <Curve key={F82_NS[i]} c={c} pts={pts} series={F82_SERIES[i]} />
            ))}
            <Seg c={c} a={[100, p100]} b={[100, 1]} width={2} series="lib-ink" />
            <Seg c={c} a={[100, p100]} b={[100.28, p100]} width={2} series="lib-ink" />
            <Seg c={c} a={[100, 1]} b={[100.28, 1]} width={2} series="lib-ink" />
            <Tag c={c} x={100.4} y={0.79} series="lib-ink" size={12}>type II error {(1 - p100).toFixed(3)}</Tag>
            {marks.map((m, i) => (
              <Pt key={F82_NS[i]} c={c} x={100} y={m} series={F82_SERIES[i]} />
            ))}
            <Tag c={c} x={100.2} y={marks[0] - 0.07} series="lib-c1" size={12}>{marks[0].toFixed(4)}</Tag>
            <Tag c={c} x={99.8} y={marks[1] - 0.05} anchor="end" series="lib-c2" size={12}>{marks[1].toFixed(4)}</Tag>
            <Tag c={c} x={99.8} y={marks[2] - 0.07} anchor="end" series="lib-c3" size={12}>{marks[2].toFixed(4)}</Tag>
            <Tag c={c} x={F82_RANGE[0] + 0.15} y={0.09} series="lib-c4" size={12}>level 5%</Tag>
            <Tag c={c} x={105.8} y={0.5} anchor="middle" series="lib-c4" size={13}>null H₀</Tag>
            <Tag c={c} x={94.6} y={0.3} anchor="middle" series="lib-c4" size={13}>alternative H₁</Tag>
          </g>
        )}
      </ChartPlot>
      <Legend
        items={[
          ...F82_NS.map((n, i) => ({ swatch: lineSwatch(STROKE[i]), label: `n = ${n}` })),
          { swatch: lineSwatch(STROKE[3], '2 3'), label: 'level 5%' },
          { swatch: lineSwatch(STROKE[3], '6 4'), label: 'μ = 103.5' },
        ]}
      />
      <ul className="mt-3 space-y-1 font-mono text-xs text-ink-muted">
        {F82_NS.map((n, i) => (
          <li key={n}>
            n = {n}: power at μ = 100 is {marks[i].toFixed(4)}
          </li>
        ))}
      </ul>
    </Fig>
  )
}

/* ───────────────────────── i8-1 ───────────────────────── */

function I81Fig() {
  const [mu, setMu] = useState<number>(I81_DEFAULT.mu)
  const [n, setN] = useState<number>(I81_DEFAULT.n)
  const [alpha, setAlpha] = useState<number>(I81_DEFAULT.alpha)
  const [alt, setAlt] = useState<Alt>(I81_DEFAULT.alt)
  const r = runners(mu, n, alpha, alt)
  const [x0, x1] = I81_X_RANGE
  const nullPdf = (x: number) => normPdf((x - MU0) / r.se) / r.se
  const truePdf = (x: number) => normPdf((x - mu) / r.se) / r.se
  const top = (normPdf(0) / r.se) * 1.12
  const se = r.se
  const nullCurve = useMemo(() => sample((x) => normPdf((x - MU0) / se) / se, x0, x1, 400), [se, x0, x1])
  const trueCurve = useMemo(() => sample((x) => normPdf((x - mu) / se) / se, x0, x1, 400), [se, mu, x0, x1])
  const regions: [number, number][] = alt === 'one' ? [[x0, Math.max(x0, Math.min(x1, r.cutoffs[0]))]] : [[x0, Math.max(x0, r.cutoffs[0])], [Math.min(x1, r.cutoffs[1]), x1]]
  const live = regions.filter(([a, b]) => b > a)
  const reset = () => {
    setMu(I81_DEFAULT.mu)
    setN(I81_DEFAULT.n)
    setAlpha(I81_DEFAULT.alpha)
    setAlt(I81_DEFAULT.alt)
  }
  const cut = r.cutoffs.map((v) => v.toFixed(2)).join(' and ')
  const falseAlarm = alt === 'one' && r.inNull
  return (
    <Fig
      id="i8-1"
      number="8.3"
      kind="Interactive"
      title="Level, type II error and power: move the truth, the sample size and the level."
      note="Curves are the distribution of the sample mean when H0 (blue) and the chosen truth (green) hold. The orange region is where the test rejects; its area under the blue curve is the level, its area under the green curve is the power."
    >
      <ControlGrid>
        <SliderField label="True mean μ" value={mu} min={90} max={115} step={0.1} unit="min" onChange={setMu} format={(v) => v.toFixed(1)} />
        <SliderField label="Sample size n" value={n} min={1} max={600} step={1} onChange={setN} format={(v) => String(v)} />
        <SliderField label="Level α" value={alpha} min={0.01} max={0.2} step={0.005} onChange={setAlpha} format={(v) => v.toFixed(3)} />
      </ControlGrid>
      <div className="mt-4">
        <Toggle label="Alternative" value={alt} onChange={(v) => setAlt(v as Alt)} options={[{ value: 'one', label: 'One-sided left (μ < 103.5)' }, { value: 'two', label: 'Two-sided (μ ≠ 103.5)' }]} />
      </div>
      <div className="mt-3">
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-4">
        <ChartPlot x={[x0, x1]} y={[0, top]} xTicks={(w) => (w < 420 ? [85, 95, 105, 115, 125] : [85, 90, 95, 100, 105, 110, 115, 120, 125])} yTicks={tidy(0, top, 4)} xFormat={(v) => String(v)} yFormat={(v) => String(Number(v.toPrecision(2)))} xLabel="sample mean X̄ (minutes)" yLabel="density" height={(w) => Math.min(400, Math.max(260, w * 0.58))} label={`Density of the sample mean for n = ${n} under H0 (mean 103.5) and at the true mean ${mu.toFixed(1)}, with the rejection region of the ${alt === 'one' ? 'one-sided' : 'two-sided'} test at level ${alpha.toFixed(3)} shaded; cut-off ${cut}`}>
          {(c) => (
            <g>
              {live.map(([a, b], i) => (
                <g key={i}>
                  <Area c={c} pts={under(nullPdf, a, b)} series="lib-c2" opacity={0.35} />
                  <Area c={c} pts={under(truePdf, a, b)} series="lib-c2" opacity={0.2} />
                </g>
              ))}
              <Curve c={c} pts={nullCurve} series="lib-c1" />
              <Curve c={c} pts={trueCurve} series="lib-c3" />
              {r.cutoffs.map((v) => (v > x0 && v < x1 ? <VLine key={v} c={c} x={v} series="lib-c2" dash="6 4" width={2} /> : null))}
            </g>
          )}
        </ChartPlot>
      </div>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'X̄ under H₀: N(103.5, σ²/n)' },
          { swatch: lineSwatch(STROKE[2]), label: `X̄ at the true mean μ = ${mu.toFixed(1)}` },
          { swatch: boxSw(1), label: 'rejection region' },
        ]}
      />
      <StatGrid cols={2}>
        <Stat label={r.cutoffs.length === 1 ? 'Cut-off (minutes)' : 'Cut-offs (minutes)'} value={cut} />
        <Stat label="Type I error at μ = 103.5" value={r.typeI.toFixed(4)} />
        <Stat label={falseAlarm ? 'False-alarm probability' : 'Power at the chosen μ'} value={r.reject.toFixed(4)} emphasis />
        <Stat label="Type II error" value={falseAlarm ? 'not applicable' : r.typeII.toFixed(4)} />
      </StatGrid>
      {falseAlarm ? <Status>μ lies in H₀: the rejection probability is the type I error ({r.reject.toFixed(4)}, at most α = {alpha.toFixed(3)}); it is a false-alarm probability, not a power.</Status> : null}
      {r.atNull ? <Status>μ = μ₀: the rejection probability equals the level.</Status> : null}
      <Hint>Known σ² = 373 (σ = {SIGMA.toFixed(3)} minutes), null mean 103.5. Quantiles use the exact Gaussian inverse cdf.</Hint>
    </Fig>
  )
}

/* ───────────────────────── f8-3 ───────────────────────── */

function F83Fig() {
  const curve = useMemo(() => sample(phi, -4, 4, 300), [])
  const tails = (q: number) => [under(phi, -4, -q), under(phi, q, 4)]
  const common = { x: [-4, 4] as [number, number], y: [0, 0.45] as [number, number], xTicks: [-4, -2, 0, 2, 4], yTicks: [0, 0.2, 0.4], xFormat: minus, yFormat: (v: number) => v.toFixed(1), xLabel: 'statistic T', height: () => 240 }
  return (
    <Fig
      id="f8-3"
      number="8.4"
      title="The p-value is the tail area beyond the observed statistic."
      note="Left, a fixed threshold; right, the threshold is replaced by the observed value. Moving the observed value outward shrinks the p-value; it crosses 0.05 exactly at 1.96."
    >
      <PanelGrid cols={2}>
        <Panel title="A · fixed threshold" footer={<>Threshold q₀.₀₂₅ = 1.96: the shaded tails hold 0.05 in total; reject at 5% if |T| &gt; 1.96.</>}>
          <ChartPlot {...common} label="Standard Gaussian density with the two tails beyond ±1.96 shaded, total area 0.05, and vertical lines at −1.96 and 1.96">
            {(c) => (
              <g>
                {tails(Q_975).map((p, i) => (
                  <Area key={i} c={c} pts={p} series="lib-c2" opacity={0.4} />
                ))}
                <Curve c={c} pts={curve} series="lib-c1" />
                <VLine c={c} x={-Q_975} series="lib-c3" width={2} />
                <VLine c={c} x={Q_975} series="lib-c3" width={2} />
                <Tag c={c} x={0} y={0.2} anchor="middle" size={12}>reject at 5%?</Tag>
                <Tag c={c} x={Q_975 + 0.1} y={0.3} series="lib-c3" size={12}>q = 1.96</Tag>
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="B · observed t = 1.5" footer={<>Observed t = 1.5 &lt; 1.96, so the 5% test does not reject; the p-value {F83_P.toFixed(4)} exceeds 0.05.</>}>
          <ChartPlot {...common} label={`Standard Gaussian density with the two tails beyond ±1.5 shaded, total area ${F83_P.toFixed(4)}, the observed statistic t = 1.5 marked, and the 5 percent thresholds ±1.96 dotted`}>
            {(c) => (
              <g>
                {tails(F83_T).map((p, i) => (
                  <Area key={i} c={c} pts={p} series="lib-c2" opacity={0.4} />
                ))}
                <Curve c={c} pts={curve} series="lib-c1" />
                <VLine c={c} x={-Q_975} dash="2 3" />
                <VLine c={c} x={Q_975} dash="2 3" />
                <VLine c={c} x={-F83_T} series="lib-c3" width={2} />
                <VLine c={c} x={F83_T} series="lib-c3" width={2} />
                <Tag c={c} x={0} y={0.2} anchor="middle" size={12}>p-value = {F83_P.toFixed(4)}</Tag>
                <Tag c={c} x={0} y={0.14} anchor="middle" size={11}>p-value &gt; 0.05, do not reject</Tag>
              </g>
            )}
          </ChartPlot>
        </Panel>
      </PanelGrid>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'N(0, 1) density' },
          { swatch: boxSw(1), label: 'shaded tail area' },
          { swatch: lineSwatch(STROKE[2]), label: 'threshold ±1.96 (A), observed ±1.5 (B)' },
          { swatch: lineSwatch('stroke-ink-muted', '2 3'), label: '±1.96 reference (B)' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i8-2 ───────────────────────── */

function I82Fig() {
  const [mu, setMu] = useState<number>(I82_DEFAULT.mu)
  const [n, setN] = useState<number>(I82_DEFAULT.n)
  const [R, setR] = useState<number>(I82_DEFAULT.R)
  const [alpha, setAlpha] = useState<number>(I82_DEFAULT.alpha)
  const [seed, setSeed] = useState<number>(I82_DEFAULT.seed)
  const sim = useMemo(() => simulateP(mu, n, R, alpha, seed), [mu, n, R, alpha, seed])
  const theory = rejectionProb(mu, n, alpha)
  const mc = Math.sqrt((theory * (1 - theory)) / R)
  const top = Math.max(1, ...sim.density) * 1.12
  const w = 1 / I82_BINS
  const reset = () => {
    setMu(I82_DEFAULT.mu)
    setN(I82_DEFAULT.n)
    setR(I82_DEFAULT.R)
    setAlpha(I82_DEFAULT.alpha)
    setSeed(I82_DEFAULT.seed)
  }
  return (
    <Fig
      id="i8-2"
      number="8.5"
      kind="Interactive"
      title="What p-values look like when H0 is true and when it is false."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note="Each bar counts simulated p-values in an interval of width 0.05. The dashed line is the uniform density; the p-values pile up near 0 only when the true mean differs from 0."
    >
      <ControlGrid>
        <SliderField label="True mean μ" value={mu} min={0} max={1} step={0.05} onChange={setMu} format={(v) => v.toFixed(2)} />
        <SliderField label="Sample size n" value={n} min={1} max={200} step={1} onChange={setN} format={(v) => String(v)} />
        <SliderField label="Number of data sets R" value={R} min={100} max={5000} step={100} onChange={setR} format={(v) => String(v)} />
        <SliderField label="Level α" value={alpha} min={0.01} max={0.2} step={0.01} onChange={setAlpha} format={(v) => v.toFixed(2)} />
      </ControlGrid>
      <ButtonRow>
        <ActionButton onClick={() => setSeed((s) => s + 1)}>Re-draw</ActionButton>
        <ResetButton onClick={reset} />
      </ButtonRow>
      <div className="mt-4">
        <ChartPlot x={[0, 1]} y={[0, top]} xTicks={[0, 0.2, 0.4, 0.6, 0.8, 1]} yTicks={tidy(0, top, 4)} xFormat={(v) => v.toFixed(1)} yFormat={(v) => String(Number(v.toPrecision(2)))} xLabel="p-value" yLabel="density" height={(wd) => Math.min(380, Math.max(250, wd * 0.55))} label={`Histogram of ${R} simulated two-sided p-values with 20 bins of width 0.05 for true mean ${mu.toFixed(2)} and n = ${n}, and the flat uniform density at height 1 as a dashed line; ${(sim.fraction).toFixed(4)} of them are at most ${alpha.toFixed(2)}`}>
          {(c) => (
            <g>
              <BarLayer c={c} bars={sim.density.map((h, i) => ({ x: (i + 0.5) * w, h }))} width={w * 0.94} series="lib-c1" opacity={0.65} />
              <Seg c={c} a={[0, 1]} b={[1, 1]} series="lib-c4" dash="6 4" width={2} />
              <VLine c={c} x={alpha} series="lib-c2" dash="2 3" />
            </g>
          )}
        </ChartPlot>
      </div>
      <Legend
        items={[
          { swatch: boxSw(0), label: `p-values of ${R} simulated data sets` },
          { swatch: lineSwatch(STROKE[3], '6 4'), label: 'uniform density (height 1)' },
          { swatch: lineSwatch(STROKE[1], '2 3'), label: `level α = ${alpha.toFixed(2)}` },
        ]}
      />
      <StatGrid cols={3}>
        <Stat label={`Fraction of the R = ${R} p-values ≤ α`} value={sim.fraction.toFixed(4)} emphasis />
        <Stat label="Theoretical rejection probability" value={theory.toFixed(4)} />
        <Stat label="Mean p-value" value={sim.mean.toFixed(3)} />
      </StatGrid>
      <Status>
        Monte Carlo error about {mc.toFixed(3)} (R = {R}).{mu === 0 ? ` Under H₀ the p-values are uniform and the test rejects with probability α = ${alpha.toFixed(2)}.` : ''}
      </Status>
      <Hint>
        Z test of H₀: μ = 0 with N(μ, 1) data and known σ = 1; p = 2(1 − Φ(|T|)), T = √n X̄. Rejection probability Φ(−q + d) + Φ(−q − d), d = √n μ, q = Φ⁻¹(1 − α/2){mu === 0.5 && n === 25 && alpha === 0.05 ? ` (here d = 2.5)` : ''}.
      </Hint>
    </Fig>
  )
}

/* ───────────────────────── f8-4 ───────────────────────── */

const F84_SERIES = ['lib-c1', 'lib-c2', 'lib-c3'] as const

function F84Fig() {
  const curves = useMemo(() => F84_DS.map((d) => sample((a) => betaOfAlpha(a, d), 0.0002, 0.9998, 400)), [])
  return (
    <Fig
      id="f8-4"
      number="8.6"
      title="The type I / type II trade-off for two simple hypotheses."
      note="Each point of a curve is one threshold c. Moving along a curve toward smaller α means a larger c and a larger β. The Neyman–Pearson recipe fixes α first (a vertical line) and reads off the best β available."
    >
      <ChartPlot x={[0, 1]} y={[0, 1]} xTicks={[0, 0.2, 0.4, 0.6, 0.8, 1]} yTicks={[0, 0.2, 0.4, 0.6, 0.8, 1]} xFormat={(v) => v.toFixed(1)} yFormat={(v) => v.toFixed(1)} xLabel="type I error α" yLabel="type II error β" height={(w) => Math.min(440, Math.max(300, w * 0.75))} label="Type II error β against type I error α for the test that rejects when X exceeds c, with X Gaussian of unit variance and mean 0 or d, for d = 1, 2 and 3; on the d = 2 curve the thresholds c = 1, 1.645 and 2.326 are marked; the diagonal β = 1 − α is the tests that ignore the data">
        {(c) => (
          <g>
            <Seg c={c} a={[0, 1]} b={[1, 0]} series="lib-c4" dash="6 4" width={1.75} />
            {curves.map((pts, i) => (
              <Curve key={F84_DS[i]} c={c} pts={pts} series={F84_SERIES[i]} />
            ))}
            {F84_POINTS.map((p) => (
              <Pt key={p.c} c={c} x={alphaOfC(p.c)} y={betaOfC(p.c, 2)} series="lib-c2" r={5} />
            ))}
            <Tag c={c} x={alphaOfC(1) + 0.035} y={betaOfC(1, 2) + 0.045} series="lib-c2" size={11}>{F84_POINTS[0].label}</Tag>
            <Tag c={c} x={alphaOfC(1.645) + 0.04} y={betaOfC(1.645, 2) + 0.03} series="lib-c2" size={11}>{F84_POINTS[1].label}</Tag>
            <Tag c={c} x={alphaOfC(2.326) + 0.04} y={betaOfC(2.326, 2) + 0.03} series="lib-c2" size={11}>{F84_POINTS[2].label}</Tag>
            <Tag c={c} x={0.6} y={0.47} series="lib-c4" size={12}>tests that ignore the data</Tag>
          </g>
        )}
      </ChartPlot>
      <Legend items={[...F84_DS.map((d, i) => ({ swatch: lineSwatch(STROKE[i]), label: `d = ${d}` })), { swatch: lineSwatch(STROKE[3], '6 4'), label: 'β = 1 − α' }]} />
      <ul className="mt-3 space-y-1 font-mono text-xs text-ink-muted">
        {F84_POINTS.map((p) => (
          <li key={p.c}>
            d = 2, {p.label}: α = {alphaOfC(p.c).toFixed(4)}, β = {betaOfC(p.c, 2).toFixed(4)}
          </li>
        ))}
      </ul>
    </Fig>
  )
}

export function Ch08Visual({ id }: { id: string }) {
  switch (id) {
    case 'f8-1':
      return <F81Fig />
    case 'f8-2':
      return <F82Fig />
    case 'i8-1':
      return <I81Fig />
    case 'f8-3':
      return <F83Fig />
    case 'i8-2':
      return <I82Fig />
    case 'f8-4':
      return <F84Fig />
    default:
      return null
  }
}
