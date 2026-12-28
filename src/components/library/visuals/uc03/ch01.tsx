import { useId, useMemo, useState } from 'react'
import { ControlGrid, Legend, ResetButton, SliderField, Stat, StatGrid, Toggle, lineSwatch, niceTicks } from '@/components/long-form/chart-kit'
import { ActionButton, ButtonRow } from '@/components/library/viz-kit'
import { ChartPlot } from '@/components/library/prob-kit'
import { Area, BandRect, BarLayer, Curve, Fig, HaloText, Hint, Panel, STROKE, SW, Status, Tag, VLine, fmtProb4, fx, sample } from './shared'
import {
  F11,
  F12_ALL,
  F12_CONSTANT,
  F12_FIRST_TWO,
  F12_P,
  I11_DEFAULT,
  I11_WINDOW,
  I12_BINS,
  I12_DEFAULT,
  SCORES,
  WAITS,
  binomPmfArray,
  exactEstimate,
  expDensity,
  expMedian,
  expTailProb,
  gaussPdf,
  normCdf,
  plugInGaussian,
  rateMean,
  rateSd,
  simulateCounts,
  simulateRates,
  upperTail,
  waitRate,
  waldInterval,
  type EstimatorLaw,
} from './math-ch01'

const tidy = (lo: number, hi: number, target = 5) => niceTicks(lo, hi, target).filter((t) => t >= lo - 1e-9 && t <= hi + 1e-9)
const tenths = Array.from({ length: 11 }, (_, i) => i / 10)

/* ───────────────────────── f1-1 ───────────────────────── */

function Schematic() {
  const id = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 320 150" role="img" aria-label="Two boxes: the parameter p on the left and the data, the number cured out of 100, on the right. A top arrow labelled probability runs from the parameter to the data; a bottom arrow labelled statistics runs from the data back to the parameter." className="lib-viz mx-auto block h-auto w-full select-none" style={{ maxWidth: 380 }}>
      <defs>
        {(['lib-c1', 'lib-c2'] as const).map((s) => (
          <marker key={s} id={`${id}-${s}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" style={{ fill: `var(--${s})` }} />
          </marker>
        ))}
      </defs>
      <rect x="8" y="46" width="104" height="58" rx="10" className="fill-paper stroke-ink-muted" strokeWidth="1.5" />
      <rect x="208" y="46" width="104" height="58" rx="10" className="fill-paper stroke-ink-muted" strokeWidth="1.5" />
      <text x="60" y="80" textAnchor="middle" className="fill-ink text-[14px]">Parameter p</text>
      <text x="260" y="70" textAnchor="middle" className="fill-ink text-[13px]">Data: number</text>
      <text x="260" y="88" textAnchor="middle" className="fill-ink text-[13px]">cured out of 100</text>
      <path d="M 66 44 Q 160 -6 254 44" className="fill-none" style={{ stroke: 'var(--lib-c1)' }} strokeWidth="2.25" markerEnd={`url(#${id}-lib-c1)`} />
      <text x="160" y="24" textAnchor="middle" fontSize="14" fontWeight="600" style={{ fill: 'var(--lib-c1)' }}>Probability</text>
      <path d="M 254 106 Q 160 156 66 106" className="fill-none" style={{ stroke: 'var(--lib-c2)' }} strokeWidth="2.25" markerEnd={`url(#${id}-lib-c2)`} />
      <text x="160" y="140" textAnchor="middle" fontSize="14" fontWeight="600" style={{ fill: 'var(--lib-c2)' }}>Statistics</text>
    </svg>
  )
}

function F11Fig() {
  const pmf = useMemo(() => binomPmfArray(F11.n, F11.p), [])
  const tail = upperTail(pmf, F11.threshold)
  const bars = useMemo(
    () => Array.from({ length: 41 }, (_, i) => 60 + i).map((k) => ({ k, x: k, h: pmf[k], title: `P(X = ${k}) = ${pmf[k].toFixed(4)}` })),
    [pmf],
  )
  const w = waldInterval(F11.observed, F11.n)
  const lo = bars.filter((b) => b.k < F11.threshold)
  const hi = bars.filter((b) => b.k >= F11.threshold)
  return (
    <Fig
      id="f1-1"
      number="1.1"
      title="Probability runs from parameter to data; statistics runs back from data to parameter."
      note="Forward (probability): known p predicts a spread of possible data. Backward (statistics): one observed data set yields a range of plausible values of p. The interval is the preview of Chapters 2 and 4."
    >
      <Schematic />
      <div className="mt-6 space-y-8">
        <Panel title="Probability: p = 0.8 given, X ~ Binomial(100, 0.8)">
          <ChartPlot
            x={[59, 101]}
            y={[0, 0.12]}
            xTicks={[60, 70, 80, 90, 100]}
            yTicks={[0, 0.04, 0.08, 0.12]}
            xLabel="number cured, k"
            yLabel="P(X = k)"
            height={() => 230}
            label={`Bar chart of the Binomial(100, 0.8) probabilities for k from 60 to 100, centred at 80 with standard deviation 4; the bars from k = 65 on are shaded and carry probability ${tail.toFixed(5)}`}
          >
            {(c) => (
              <g>
                <BarLayer c={c} bars={lo} width={0.8} series="lib-c1" />
                <BarLayer c={c} bars={hi} width={0.8} series="lib-c3" />
                <Tag c={c} x={59.5} y={0.115} series="lib-c3">P(X ≥ 65) = {tail.toFixed(5)}</Tag>
                <Tag c={c} x={59.5} y={0.103} size={11}>mean 80, sd 4</Tag>
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Statistics: observed 56 of 100, p unknown">
          <ChartPlot x={[0, 1]} y={[0, 1]} xTicks={tenths} yTicks={[]} xLabel="p" height={() => 130} label={`Number line for p from 0 to 1 with a bracket from ${w.lo.toFixed(3)} to ${w.hi.toFixed(3)} around the point 0.56, and a dashed tick at p = 0.5`}>
            {(c) => (
              <g>
                <VLine c={c} x={0.5} dash="5 4" />
                <Tag c={c} x={0.5} y={0.93} anchor="end" size={11}>p = 0.5 </Tag>
                <line x1={c.sx(w.lo)} x2={c.sx(w.hi)} y1={c.sy(0.45)} y2={c.sy(0.45)} style={{ stroke: 'var(--lib-c2)' }} strokeWidth={3} />
                {[w.lo, w.hi].map((v) => (
                  <line key={v} x1={c.sx(v)} x2={c.sx(v)} y1={c.sy(0.45) - 9} y2={c.sy(0.45) + 9} style={{ stroke: 'var(--lib-c2)' }} strokeWidth={3} />
                ))}
                <circle cx={c.sx(w.centre)} cy={c.sy(0.45)} r={5} style={{ fill: 'var(--lib-c2)' }} />
                <HaloText x={c.sx(w.centre)} y={c.sy(0.45) - 16} anchor="middle" series="lib-c2">0.56</HaloText>
                <HaloText x={c.sx(w.lo)} y={c.sy(0.45) + 26} anchor="end">{w.lo.toFixed(3)}</HaloText>
                <HaloText x={c.sx(w.hi)} y={c.sy(0.45) + 26} anchor="start">{w.hi.toFixed(3)}</HaloText>
              </g>
            )}
          </ChartPlot>
          <Hint>Bracket: 0.56 ± 1.96 √(0.56 × 0.44 / 100) = [{w.lo.toFixed(3)}, {w.hi.toFixed(3)}]. The dashed tick marks p = 0.5, which lies just outside it.</Hint>
        </Panel>
      </div>
    </Fig>
  )
}

/* ───────────────────────── f1-2 ───────────────────────── */

function EstimatorPanel({ title, law, series, barWidth, ymax, yticks, extra, spike }: { title: string; law: EstimatorLaw; series: 'lib-c1' | 'lib-c2' | 'lib-c3'; barWidth: number; ymax: number; yticks: number[]; extra?: string; spike?: boolean }) {
  const bars = law.x.map((x, i) => ({ x, h: law.prob[i], title: `${x.toFixed(3)}: probability ${law.prob[i].toFixed(4)}` }))
  const mse = law.mse >= 0.01 ? law.mse.toFixed(2) : law.mse.toPrecision(3)
  return (
    <Panel title={title}>
      <ChartPlot x={[-0.02, 1.02]} y={[0, ymax]} xTicks={tenths} yTicks={yticks} xLabel="value of the estimator" height={() => 170} label={`${title}: distribution of the estimator over repeated studies; mean ${law.mean.toFixed(3)}, standard deviation ${law.sd.toFixed(4)}, mean squared error ${mse}; dashed line at the true p = 0.6`}>
        {(c) => (
          <g>
            <BarLayer c={c} bars={bars} width={barWidth} series={series} minW={spike ? 5 : 1} />
            <VLine c={c} x={F12_P} dash="5 4" />
            <HaloText x={c.box.r - 4} y={c.box.t + 14} anchor="end" size={12}>mean {law.mean.toFixed(3)} · sd {law.sd >= 0.1 ? law.sd.toFixed(3) : law.sd.toFixed(law.sd === 0 ? 0 : 4)}</HaloText>
            <HaloText x={c.box.r - 4} y={c.box.t + 29} anchor="end" size={12}>{extra ? `${extra} · ` : ''}MSE {mse}</HaloText>
            {spike ? <HaloText x={c.sx(0.72) + 8} y={c.sy(0.5)} size={12}>probability 1</HaloText> : null}
          </g>
        )}
      </ChartPlot>
    </Panel>
  )
}

function F12Fig() {
  return (
    <Fig
      id="f1-2"
      number="1.2"
      title="Three estimators of p when the truth is 0.6: only one is both narrow and centred."
      note="Each panel shows the distribution of one estimator over repeated studies. Dashed line: the true p. Wide (B) means volatile, off-centre (C) means biased, and A is narrow and centred. For other values of p the ranking of A and C can change (Worked example 1.2)."
    >
      <div className="space-y-8">
        <EstimatorPanel title="A · all 124 couples" law={F12_ALL} series="lib-c1" barWidth={1 / 124} ymax={0.1} yticks={[0, 0.05, 0.1]} />
        <EstimatorPanel title="B · first two couples" law={F12_FIRST_TWO} series="lib-c2" barWidth={0.04} ymax={1} yticks={[0, 0.5, 1]} />
        <EstimatorPanel title="C · constant 0.72" law={F12_CONSTANT} series="lib-c3" barWidth={0.012} ymax={1} yticks={[0, 0.5, 1]} extra="bias 0.12" spike />
      </div>
      <Hint>Panel C is a single spike of probability 1 (the y-axis is capped at 1). Panels A and B use their own vertical scales.</Hint>
    </Fig>
  )
}

/* ───────────────────────── i1-1 ───────────────────────── */

function I11Fig() {
  const [p, setP] = useState<number>(I11_DEFAULT.p)
  const [n, setN] = useState<number>(I11_DEFAULT.n)
  const [reps, setReps] = useState<number>(I11_DEFAULT.reps)
  const [show, setShow] = useState<boolean>(I11_DEFAULT.show)
  const [seed, setSeed] = useState<number>(I11_DEFAULT.seed)
  const [zoom, setZoom] = useState('full')
  const est = useMemo(() => exactEstimate(n, p), [n, p])
  const sim = useMemo(() => (show ? simulateCounts(n, p, reps, seed, est.pmf) : null), [show, n, p, reps, seed, est.pmf])
  const reset = () => {
    setP(I11_DEFAULT.p)
    setN(I11_DEFAULT.n)
    setReps(I11_DEFAULT.reps)
    setShow(I11_DEFAULT.show)
    setSeed(I11_DEFAULT.seed)
    setZoom('full')
  }
  const lo = zoom === 'full' ? 0 : Math.max(0, p - 5 * est.sd - 1 / n)
  const hi = zoom === 'full' ? 1 : Math.min(1, p + 5 * est.sd + 1 / n)
  const bars = useMemo(() => est.pmf.map((h, k) => ({ x: k / n, h, title: `K = ${k}: probability ${h.toFixed(4)}` })), [est, n])
  const simBars = useMemo(() => (sim ? sim.counts.map((cnt, k) => ({ x: k / n, h: cnt / reps })) : []), [sim, n, reps])
  let ymax = 0
  for (const b of bars) ymax = Math.max(ymax, b.h)
  for (const b of simBars) ymax = Math.max(ymax, b.h)
  ymax = Math.max(ymax * 1.12, 1e-6)
  const xt = zoom === 'full' ? tenths : tidy(lo, hi, 6)
  return (
    <Fig
      id="i1-1"
      number="1.3"
      kind="Interactive"
      title="Repeat the kissing study many times and watch the distribution of the estimate."
      note="Each bar is the probability that one study of n couples gives that estimate. The dashed line is the true p. Increase n: the bars squeeze together by 1 over the square root of n; move p: the whole picture slides with it."
    >
      <ControlGrid>
        <SliderField label="True probability p" value={p} min={0.05} max={0.95} step={0.01} onChange={setP} format={(v) => v.toFixed(2)} />
        <SliderField label="Couples per study n" value={n} min={2} max={1000} step={1} onChange={setN} format={(v) => String(v)} />
        <SliderField label="Simulated studies N" value={reps} min={100} max={20000} step={100} onChange={setReps} format={(v) => String(v)} />
      </ControlGrid>
      <ButtonRow>
        <Toggle label="Simulated studies" value={show ? 'on' : 'off'} onChange={(v) => setShow(v === 'on')} options={[{ value: 'on', label: 'show simulated studies' }, { value: 'off', label: 'hide' }]} />
        <Toggle label="Horizontal range" value={zoom} onChange={setZoom} options={[{ value: 'full', label: 'full range [0, 1]' }, { value: 'bulk', label: 'zoom to the bulk' }]} />
        <ActionButton onClick={() => setSeed((s) => s + 1)}>Draw new studies</ActionButton>
        <ResetButton onClick={reset} />
      </ButtonRow>
      <div className="mt-4">
        <ChartPlot x={[lo, hi]} y={[0, ymax]} xTicks={xt} yTicks={tidy(0, ymax, 4)} xLabel="estimate p̂ = K/n" yLabel="probability" height={(w) => Math.min(340, Math.max(230, w * 0.5))} label={`Exact distribution of the estimate p-hat for n = ${n} and p = ${p.toFixed(2)}, with the window p plus or minus 0.05 shaded${show ? ' and the histogram of simulated studies outlined' : ''}`}>
          {(c) => (
            <g>
              <BandRect c={c} x={[Math.max(lo, p - I11_WINDOW), Math.min(hi, p + I11_WINDOW)]} series="muted" opacity={0.18} />
              <BarLayer c={c} bars={bars} width={1 / n} series="lib-c1" opacity={0.75} />
              {sim ? <BarLayer c={c} bars={simBars} width={1 / n} series="lib-c2" outline /> : null}
              <VLine c={c} x={p} dash="6 4" />
            </g>
          )}
        </ChartPlot>
      </div>
      <Legend
        items={[
          { swatch: boxSwatchFor(0), label: 'exact probability of each estimate' },
          ...(show ? [{ swatch: lineSwatch(STROKE[1]), label: 'simulated studies (relative frequency)' }] : []),
          { swatch: lineSwatch('stroke-ink-muted', '5 4'), label: 'true p' },
          { swatch: <span className="block h-3 w-5 rounded-[2px] bg-ink-muted/30" />, label: 'p ± 0.05' },
        ]}
      />
      <StatGrid cols={3}>
        <Stat label="Mean of p̂" value={est.mean.toFixed(3)} sub="equals p: no bias" />
        <Stat label="Standard deviation √(p(1 − p)/n)" value={est.sd.toFixed(4)} />
        <Stat label="Worst-case bound 1/(2√n)" value={est.worst.toFixed(4)} sub="largest at p = 0.5" />
        <Stat label="Exact P(|p̂ − p| ≤ 0.05)" value={fmtProb4(est.within)} emphasis />
        <Stat label="Simulated mean" value={sim ? sim.mean.toFixed(3) : '—'} sub={sim ? `${reps} studies` : 'simulation hidden'} />
        <Stat label="Simulated standard deviation" value={sim ? sim.sd.toFixed(4) : '—'} />
      </StatGrid>
      {n === 2 ? <Status>n = 2: the estimate takes only three values (0, ½, 1).</Status> : null}
    </Fig>
  )
}

const boxSwatchFor = (i: number) => <span className={`block h-3 w-5 rounded-[2px] ${SW[i]}`} />

/* ───────────────────────── f1-3 ───────────────────────── */

function F13Fig() {
  const all = plugInGaussian(SCORES)
  const without = plugInGaussian(SCORES.filter((v) => v !== 134))
  const pBelow = normCdf((0 - all.mean) / all.sd)
  const c1 = useMemo(() => sample((x) => gaussPdf(x, all.mean, all.sd), -15, 150, 330), [all.mean, all.sd])
  const c2 = useMemo(() => sample((x) => gaussPdf(x, without.mean, without.sd), -15, 150, 330), [without.mean, without.sd])
  const leftTail = useMemo(() => [...sample((x) => gaussPdf(x, all.mean, all.sd), -15, 0, 30), [0, 0] as [number, number], [-15, 0] as [number, number]], [all.mean, all.sd])
  // dots: the second 59 is stacked above the first
  const seen = new Map<number, number>()
  const dots = SCORES.map((v) => {
    const k = seen.get(v) ?? 0
    seen.set(v, k + 1)
    return { v, y: -0.0018 - 0.0019 * k }
  })
  return (
    <Fig
      id="f1-3"
      number="1.4"
      title="Fifteen exam scores and the Gaussian fitted to them, with and without the outlier at 134."
      note="Dots are the observed scores. Curves are the Gaussian models fitted by the plug-in estimators (mean and standard deviation with denominator n). One extreme dot moves the mean by about 4.3 points and the standard deviation by about 7 points."
    >
      <ChartPlot x={[-15, 150]} y={[-0.0075, 0.031]} xTicks={(w) => (w < 420 ? [0, 30, 60, 90, 120, 150] : Array.from({ length: 16 }, (_, i) => i * 10))} yTicks={[0, 0.01, 0.02, 0.03]} xLabel="score" yLabel="density" height={(w) => Math.min(380, Math.max(260, w * 0.62))} label={`Fifteen exam scores as dots on a line, with two fitted Gaussian densities: all 15 scores give mean ${all.mean.toFixed(2)} and standard deviation ${all.sd.toFixed(2)}; without the outlier 134 they give mean ${without.mean.toFixed(2)} and standard deviation ${without.sd.toFixed(2)}`}>
        {(c) => (
          <g>
            <line x1={c.box.l} x2={c.box.r} y1={c.sy(0)} y2={c.sy(0)} className="stroke-line" strokeWidth={1} />
            <Area c={c} pts={leftTail} series="lib-c2" opacity={0.6} />
            <Curve c={c} pts={c1} series="lib-c2" />
            <Curve c={c} pts={c2} series="lib-c3" dash="6 4" />
            <line x1={c.sx(all.mean)} x2={c.sx(all.mean)} y1={c.sy(0)} y2={c.sy(gaussPdf(all.mean, all.mean, all.sd))} style={{ stroke: 'var(--lib-c2)' }} strokeWidth={2} />
            <line x1={c.sx(without.mean)} x2={c.sx(without.mean)} y1={c.sy(0)} y2={c.sy(gaussPdf(without.mean, without.mean, without.sd))} style={{ stroke: 'var(--lib-c3)' }} strokeWidth={2} strokeDasharray="4 3" />
            {dots.map((d, i) => (
              <circle key={i} cx={c.sx(d.v)} cy={c.sy(d.y)} r={4.5} style={{ fill: 'var(--lib-c1)', stroke: 'var(--color-paper)' }} strokeWidth={1} />
            ))}
            <HaloText x={c.sx(134)} y={c.sy(-0.0018) - 12} anchor="middle" size={12}>134</HaloText>
            <HaloText x={c.sx(96)} y={c.sy(0.0125)} series="lib-c2" size={12}>σ̂ = {all.sd.toFixed(2)}</HaloText>
            <HaloText x={c.sx(-13)} y={c.sy(0.0065) } size={11}>P(score &lt; 0) = {(pBelow * 1e4).toFixed(1)}e-4</HaloText>
          </g>
        )}
      </ChartPlot>
      <Legend
        items={[
          { swatch: <span className="block h-2.5 w-2.5 rounded-full" style={{ background: 'var(--lib-c1)' }} />, label: 'observed scores' },
          { swatch: lineSwatch(STROKE[1]), label: `all 15: mean ${all.mean.toFixed(2)}, σ̂ = ${all.sd.toFixed(2)}` },
          { swatch: lineSwatch(STROKE[2], '6 4'), label: `without 134: mean ${without.mean.toFixed(2)}, σ̂ = ${without.sd.toFixed(2)}` },
        ]}
      />
      <Hint>The thin shaded sliver left of 0 is the probability of a negative score under the "all 15" curve: P(score &lt; 0) = {(pBelow * 1e4).toFixed(1)} × 10⁻⁴ ≈ 2.3e-4. The extreme score is the dot at 134.</Hint>
    </Fig>
  )
}

/* ───────────────────────── f1-4 ───────────────────────── */

function F14Fig() {
  const rate = waitRate(WAITS)
  const mean = 1 / rate
  const median = expMedian(rate)
  const tail = expTailProb(3, rate)
  const curve = useMemo(() => sample((t) => expDensity(t, rate), 0, 6, 240), [rate])
  const tailPts = useMemo(() => [...sample((t) => expDensity(t, rate), 3, 6, 80), [6, 0] as [number, number], [3, 0] as [number, number]], [rate])
  return (
    <Fig
      id="f1-4"
      number="1.5"
      title="Eight waiting times and the fitted exponential density."
      note="Ticks are the observed gaps. The curve is the model with the rate estimated by one over the sample mean. The shaded area is the model probability of a wait over 3 minutes; the mean lies to the right of the median because of the long tail."
    >
      <ChartPlot x={[0, 6]} y={[0, 0.6]} xTicks={[0, 1, 2, 3, 4, 5, 6]} yTicks={[0, 0.2, 0.4, 0.6]} xLabel="waiting time t (minutes)" yLabel="density" height={(w) => Math.min(340, Math.max(240, w * 0.55))} label={`Eight observed waiting times as ticks, the fitted exponential density with rate ${rate.toFixed(4)} per minute, the mean ${mean.toFixed(1)} as a dashed line, the median ${median.toFixed(3)} as a dotted line, and the shaded probability ${tail.toFixed(3)} of a wait over 3 minutes`}>
        {(c) => (
          <g>
            <Area c={c} pts={tailPts} series="lib-c3" opacity={0.35} />
            <Curve c={c} pts={curve} series="lib-c2" />
            <VLine c={c} x={mean} dash="6 4" />
            <VLine c={c} x={median} dash="2 3" />
            {WAITS.map((t) => (
              <line key={t} x1={c.sx(t)} x2={c.sx(t)} y1={c.sy(0)} y2={c.sy(0.035)} style={{ stroke: 'var(--lib-c1)' }} strokeWidth={2.5} />
            ))}
            <HaloText x={c.sx(median) - 5} y={c.box.t + 14} anchor="end" size={12}>median {median.toFixed(3)}</HaloText>
            <HaloText x={c.sx(mean) + 5} y={c.box.t + 30} size={12}>mean {mean.toFixed(1)}</HaloText>
            <HaloText x={c.sx(3.15)} y={c.sy(0.2)} series="lib-c3" size={12}>P(T &gt; 3) = {tail.toFixed(3)}</HaloText>
            <HaloText x={c.sx(0)+6} y={c.sy(rate) + 14} size={11}>{rate.toFixed(4)} at t = 0</HaloText>
          </g>
        )}
      </ChartPlot>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'observed waits (rug)' },
          { swatch: lineSwatch(STROKE[1]), label: `density λ̂ e^(−λ̂t), λ̂ = 1/1.8 = ${rate.toFixed(4)} per minute` },
          { swatch: lineSwatch('stroke-ink-muted', '6 4'), label: 'mean 1.8' },
          { swatch: lineSwatch('stroke-ink-muted', '2 3'), label: `median ${median.toFixed(3)}` },
          { swatch: boxSwatchFor(2), label: 'tail t > 3' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i1-2 ───────────────────────── */

function I12Fig() {
  const [lambda, setLambda] = useState<number>(I12_DEFAULT.lambda)
  const [n, setN] = useState<number>(I12_DEFAULT.n)
  const [reps, setReps] = useState<number>(I12_DEFAULT.reps)
  const [seed, setSeed] = useState<number>(I12_DEFAULT.seed)
  const sim = useMemo(() => simulateRates(lambda, n, reps, seed), [lambda, n, reps, seed])
  const tmean = rateMean(n, lambda)
  const tsd = rateSd(n, lambda)
  const reset = () => {
    setLambda(I12_DEFAULT.lambda)
    setN(I12_DEFAULT.n)
    setReps(I12_DEFAULT.reps)
    setSeed(I12_DEFAULT.seed)
  }
  const width = lambda / 10
  const bars = sim.bins.map((cnt, j) => ({ x: (j + 0.5) * width, h: cnt / reps, title: j === I12_BINS ? `more than 4λ: ${cnt} of ${reps}` : `${(j * width).toFixed(3)} to ${((j + 1) * width).toFixed(3)}: ${cnt} of ${reps}` }))
  const ymax = Math.max(...bars.map((b) => b.h)) * 1.12 || 1
  const xmax = (I12_BINS + 1.5) * width
  const lamTicks = [0, 1, 2, 3, 4].map((m) => m * lambda)
  return (
    <Fig
      id="i1-2"
      number="1.6"
      kind="Interactive"
      title="How good is the estimate 1 over the average, for exponential waiting times?"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note="Each histogram bar counts samples of n waiting times that produced that estimate of the rate. The dashed line is the true rate and the solid line is the average estimate. With few observations the average estimate sits above the truth; with many it merges with it."
    >
      <ControlGrid>
        <SliderField label="True rate λ" unit="per minute" value={lambda} min={0.1} max={2} step={0.05} onChange={setLambda} format={(v) => v.toFixed(2)} />
        <SliderField label="Sample size n" value={n} min={2} max={200} step={1} onChange={setN} format={(v) => String(v)} />
        <SliderField label="Simulated samples N" value={reps} min={200} max={20000} step={200} onChange={setReps} format={(v) => String(v)} />
      </ControlGrid>
      <ButtonRow>
        <ActionButton onClick={() => setSeed((s) => s + 1)}>Draw new samples</ActionButton>
        <ResetButton onClick={reset} />
      </ButtonRow>
      <div className="mt-4">
        <ChartPlot x={[0, xmax]} y={[0, ymax]} xTicks={lamTicks} xFormat={(v) => (Math.round(v * 100) / 100).toString()} yTicks={tidy(0, ymax, 4)} xLabel="estimate λ̂ = n / (sum of the times)" yLabel="share of samples" height={(w) => Math.min(340, Math.max(230, w * 0.5))} label={`Histogram of ${reps} estimates of the rate for n = ${n} and true rate ${lambda.toFixed(2)}; the dashed line marks the true rate, the solid line the average estimate and the dotted line the theoretical mean ${tmean.toFixed(4)}`}>
          {(c) => (
            <g>
              <BarLayer c={c} bars={bars} width={width * 0.92} series="lib-c1" opacity={0.7} />
              <VLine c={c} x={lambda} dash="6 4" />
              <VLine c={c} x={tmean} series="lib-c3" dash="2 3" width={2} />
              <VLine c={c} x={Math.min(sim.mean, xmax)} series="lib-c2" width={2} />
              <HaloText x={c.sx((I12_BINS + 0.5) * width)} y={c.box.b - 6} anchor="end" size={11}>more →</HaloText>
            </g>
          )}
        </ChartPlot>
      </div>
      <Legend
        items={[
          { swatch: boxSwatchFor(0), label: 'estimates (bins of width λ/10; last bin: more than 4λ)' },
          { swatch: lineSwatch('stroke-ink-muted', '6 4'), label: 'true rate λ' },
          { swatch: lineSwatch(STROKE[1]), label: 'average of the estimates' },
          { swatch: lineSwatch(STROKE[2], '2 3'), label: 'theoretical mean nλ/(n − 1)' },
        ]}
      />
      <StatGrid cols={3}>
        <Stat label="Theoretical mean nλ/(n − 1)" value={tmean.toFixed(4)} />
        <Stat label="Theoretical sd nλ/((n − 1)√(n − 2))" value={tsd === null ? 'variance infinite' : tsd.toFixed(4)} sub={tsd === null ? 'n = 2: expect large, erratic simulated sd' : undefined} />
        <Stat label="Relative overshoot 1/(n − 1)" value={`${fx(100 / (n - 1), 1)} %`} />
        <Stat label="Simulated mean" value={sim.mean.toFixed(4)} />
        <Stat label="Simulated sd" value={sim.sd.toFixed(4)} />
      </StatGrid>
    </Fig>
  )
}

export function Ch01Visual({ id }: { id: string }) {
  switch (id) {
    case 'f1-1':
      return <F11Fig />
    case 'f1-2':
      return <F12Fig />
    case 'i1-1':
      return <I11Fig />
    case 'f1-3':
      return <F13Fig />
    case 'f1-4':
      return <F14Fig />
    case 'i1-2':
      return <I12Fig />
    default:
      return null
  }
}
