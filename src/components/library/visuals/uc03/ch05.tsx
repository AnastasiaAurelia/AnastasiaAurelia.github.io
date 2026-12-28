import { useMemo, useState } from 'react'
import { ControlGrid, Legend, ResetButton, SliderField, Stat, StatGrid, lineSwatch, niceTicks } from '@/components/long-form/chart-kit'
import { ActionButton, ButtonRow, DragPoint, FnPlot, Plane, PlaneText, Segment } from '@/components/library/viz-kit'
import { ChartPlot } from '@/components/library/prob-kit'
import { SeriesDot } from '../uc02/shared'
import { Area, BandRect, BarLayer, BoxClip, ChoiceRow, Curve, Fig, HaloText, Hint, Panel, PanelGrid, STROKE, STROKE_MUTED, SW, Status, Tag, VLine, fx, sample, seriesColour, useSvgId } from './shared'
import {
  F51_P,
  F51_Q,
  F51_TV,
  F52_SAMPLES,
  F52_TRUE,
  F53_PANELS,
  F54_DATA,
  F54_MAX,
  FAMILY_NAMES,
  I51_DEFAULT,
  I51_PRESET_UNEQUAL,
  I52_DEFAULT,
  I52_RANGE,
  bernoulliAStar,
  bernoulliLogLik,
  bernoulliSlope,
  distances,
  f53Critical,
  fmtKl,
  fmtLik,
  fmtRatio,
  gaussianAStar,
  heights,
  intervalsText,
  klHat,
  klTrue,
  logLik,
  mean,
  normPdf,
  poissonAStar,
  poissonPlotK,
  poissonPmf,
  uniformLik,
  type Family,
  type Params,
} from './math-ch05'

const tidy = (lo: number, hi: number, target = 5) => niceTicks(lo, hi, target).filter((t) => t >= lo - 1e-9 && t <= hi + 1e-9)
const boxSw = (i: number) => <span className={`block h-3 w-5 rounded-[2px] ${SW[i]}`} />
const f4 = (v: number) => (Number.isFinite(v) ? v.toFixed(4) : '—')

/* ───────────────────────── f5-1 ───────────────────────── */

function F51Fig() {
  const f = (x: number) => normPdf(x)
  const g = (x: number) => normPdf(x - 1)
  const curves = useMemo(() => ({ f: sample(f, -4, 5, 900), g: sample(g, -4, 5, 900) }), [])
  const left = useMemo(() => [...sample(f, -4, 0.5, 400), ...sample(g, 0.5, -4, 400)], [])
  const right = useMemo(() => [...sample(g, 0.5, 5, 400), ...sample(f, 5, 0.5, 400)], [])
  const cats = [0, 1, 2]
  const diffs = ['+0.3', '−0.2', '−0.1']
  return (
    <Fig
      id="f5-1"
      number="5.1"
      title="The total variation distance is the area where one distribution exceeds the other, and the two excess areas are equal."
      note="Left: densities of N(0, 1) and N(1, 1); the two shaded areas between the curves are equal, and each equals the total variation distance 0.3829. Right: the pmfs of Worked example 5.1; the excess of p over q at 0 equals the excess of q over p at 1 and 2, and either one is the total variation 0.3."
    >
      <PanelGrid cols={2}>
        <Panel title="Two Gaussians">
          <ChartPlot x={[-4, 5]} y={[0, 0.45]} xTicks={[-4, -2, 0, 2, 4]} yTicks={[0, 0.1, 0.2, 0.3, 0.4]} yFormat={(v) => v.toFixed(1)} xLabel="x" yLabel="density" height={(w) => Math.min(340, Math.max(250, w * 0.62))} label="Densities of N(0,1) and N(1,1); they cross at x = 0.5. The area between the curves for x below 0.5 (where N(0,1) is higher) and for x above 0.5 (where N(1,1) is higher) are both shaded and each equals 0.3829">
            {(c) => (
              <g>
                <Area c={c} pts={left} series="lib-c1" opacity={0.35} />
                <Area c={c} pts={right} series="lib-c2" opacity={0.35} />
                <Curve c={c} pts={curves.f} series="lib-c1" />
                <Curve c={c} pts={curves.g} series="lib-c2" />
                <VLine c={c} x={0.5} dash="5 4" />
                <Tag c={c} x={0.6} y={0.435} anchor="start" size={11}>x = 0.5 (midpoint)</Tag>
                <Tag c={c} x={-1.2} y={0.045} anchor="middle" size={11}>area 0.3829</Tag>
                <Tag c={c} x={1.9} y={0.2} anchor="start" size={11}>area 0.3829</Tag>
              </g>
            )}
          </ChartPlot>
          <Legend items={[{ swatch: lineSwatch(STROKE[0]), label: 'N(0,1)' }, { swatch: lineSwatch(STROKE[1]), label: 'N(1,1)' }]} />
          <p className="mt-2 rounded-sm border border-line-strong px-3 py-2 text-sm text-ink">TV = {F51_TV.toFixed(4)} = P(X &lt; 0.5) − Q(X &lt; 0.5)</p>
        </Panel>
        <Panel title="Three-point example">
          <ChartPlot x={[-0.6, 2.6]} y={[0, 0.6]} xTicks={cats} yTicks={[0, 0.2, 0.4, 0.6]} yFormat={(v) => v.toFixed(1)} xLabel="outcome" yLabel="probability" height={(w) => Math.min(340, Math.max(250, w * 0.62))} label="Grouped bars of p = (0.5, 0.3, 0.2) and q = (0.2, 0.5, 0.3) at the outcomes 0, 1 and 2, with the signed differences p minus q of plus 0.3, minus 0.2 and minus 0.1 above each pair">
            {(c) => (
              <g>
                <BarLayer c={c} bars={cats.map((k) => ({ x: k - 0.17, h: F51_P[k], title: `p(${k}) = ${F51_P[k]}` }))} width={0.3} series="lib-c1" />
                <BarLayer c={c} bars={cats.map((k) => ({ x: k + 0.17, h: F51_Q[k], title: `q(${k}) = ${F51_Q[k]}` }))} width={0.3} series="lib-c2" />
                {cats.map((k) => (
                  <Tag key={k} c={c} x={k} y={Math.max(F51_P[k], F51_Q[k]) + 0.04} anchor="middle" size={12}>{diffs[k]}</Tag>
                ))}
              </g>
            )}
          </ChartPlot>
          <Legend items={[{ swatch: boxSw(0), label: 'p' }, { swatch: boxSw(1), label: 'q' }, { swatch: <span className="text-xs text-ink">p − q</span>, label: 'signed difference above each pair' }]} />
          <p className="mt-2 rounded-sm border border-line-strong px-3 py-2 text-sm text-ink">A* = {'{0}'}: TV = 0.5 − 0.2 = 0.3; excess +0.3 equals deficit 0.2 + 0.1</p>
        </Panel>
      </PanelGrid>
    </Fig>
  )
}

/* ───────────────────────── i5-1 ───────────────────────── */

function I51Fig() {
  const [family, setFamily] = useState<Family>('bernoulli')
  const [pr, setPr] = useState<Params>(I51_DEFAULT)
  const set = (patch: Partial<Params>) => setPr((s) => ({ ...s, ...patch }))
  const d = useMemo(() => distances(family, pr), [family, pr])
  const swap = () =>
    setPr((s) =>
      family === 'bernoulli' ? { ...s, a: s.b, b: s.a } : family === 'poisson' ? { ...s, l1: s.l2, l2: s.l1 } : { ...s, m1: s.m2, s1: s.s2, m2: s.m1, s2: s.s1 },
    )
  const reset = () => {
    setFamily('bernoulli')
    setPr(I51_DEFAULT)
  }
  const sets = family === 'gaussian' ? gaussianAStar(pr.m1, pr.s1, pr.m2, pr.s2) : []
  const aText = family === 'bernoulli' ? bernoulliAStar(pr.a, pr.b).text : family === 'poisson' ? poissonAStar(pr.l1, pr.l2).text : intervalsText(sets)
  const maxBar = Math.max(d.tv, d.klPQ, d.klQP, d.pinskerPQ, d.pinskerQP, 0.05) * 1.1
  const bars = [
    { y: 2.5, v: d.tv, series: 'lib-c3' as const, text: 'TV' },
    { y: 1.5, v: d.klPQ, series: 'lib-c1' as const, text: 'KL(P, Q)' },
    { y: 0.5, v: d.klQP, series: 'lib-c2' as const, text: 'KL(Q, P)' },
  ]
  return (
    <Fig
      id="i5-1"
      number="5.2"
      kind="Interactive"
      title="Total variation is one number, but the Kullback-Leibler divergence depends on which distribution comes first."
      note="Choose a family and two parameter values. The bars compare the total variation (one number) with the two Kullback-Leibler divergences, which usually differ; the thin marks are Pinsker's bound sqrt(KL/2), which never falls below the total variation. The highlighted band is the event where P puts more probability than Q."
    >
      <ChoiceRow<Family> label="Family" value={family} options={(['bernoulli', 'poisson', 'gaussian'] as Family[]).map((f) => ({ value: f, label: FAMILY_NAMES[f] }))} onChange={setFamily} />
      <div className="mt-4">
        {family === 'bernoulli' ? (
          <ControlGrid>
            <SliderField label="a (P = Ber(a))" value={pr.a} min={0.01} max={0.99} step={0.01} onChange={(v) => set({ a: v })} format={(v) => v.toFixed(2)} />
            <SliderField label="b (Q = Ber(b))" value={pr.b} min={0.01} max={0.99} step={0.01} onChange={(v) => set({ b: v })} format={(v) => v.toFixed(2)} />
          </ControlGrid>
        ) : null}
        {family === 'poisson' ? (
          <ControlGrid>
            <SliderField label="λ₁ (P = Poi(λ₁))" value={pr.l1} min={0.1} max={20} step={0.1} onChange={(v) => set({ l1: v })} format={(v) => v.toFixed(1)} />
            <SliderField label="λ₂ (Q = Poi(λ₂))" value={pr.l2} min={0.1} max={20} step={0.1} onChange={(v) => set({ l2: v })} format={(v) => v.toFixed(1)} />
          </ControlGrid>
        ) : null}
        {family === 'gaussian' ? (
          <ControlGrid>
            <SliderField label="Mean m₁ of P" value={pr.m1} min={-5} max={5} step={0.1} onChange={(v) => set({ m1: v })} format={(v) => fx(v, 1)} />
            <SliderField label="Standard deviation s₁ of P" value={pr.s1} min={0.2} max={5} step={0.1} onChange={(v) => set({ s1: v })} format={(v) => v.toFixed(1)} />
            <SliderField label="Mean m₂ of Q" value={pr.m2} min={-5} max={5} step={0.1} onChange={(v) => set({ m2: v })} format={(v) => fx(v, 1)} />
            <SliderField label="Standard deviation s₂ of Q" value={pr.s2} min={0.2} max={5} step={0.1} onChange={(v) => set({ s2: v })} format={(v) => v.toFixed(1)} />
          </ControlGrid>
        ) : null}
      </div>
      <ButtonRow>
        <ActionButton onClick={swap}>Swap P and Q</ActionButton>
        {family === 'gaussian' ? <ActionButton onClick={() => set(I51_PRESET_UNEQUAL)}>Unequal variances</ActionButton> : null}
        <ResetButton onClick={reset} />
      </ButtonRow>
      <div className="mt-4">
        <Panel title="The two distributions and the set A* where P exceeds Q">
          {family === 'bernoulli' ? <BernoulliPlot a={pr.a} b={pr.b} /> : family === 'poisson' ? <PoissonPlot l1={pr.l1} l2={pr.l2} /> : <GaussianPlot pr={pr} sets={sets} />}
        </Panel>
      </div>
      <div className="mt-6">
        <Panel title="Distances on a common axis">
          <ChartPlot x={[0, maxBar]} y={[0, 3]} xTicks={tidy(0, maxBar, 5)} yTicks={[]} xFormat={(v) => String(Number(v.toPrecision(3)))} height={() => 170} label={`Bars for the total variation ${f4(d.tv)}, KL(P,Q) ${fmtKl(d.klPQ)} and KL(Q,P) ${fmtKl(d.klQP)}; thin marks on the TV row show Pinsker's bounds ${f4(d.pinskerPQ)} and ${f4(d.pinskerQP)}`}>
            {(c) => (
              <g>
                {bars.map((b) => (
                  <g key={b.text}>
                    <rect x={c.sx(0)} y={c.sy(b.y + 0.3)} width={Math.max(2, c.sx(b.v) - c.sx(0))} height={c.sy(b.y - 0.3) - c.sy(b.y + 0.3)} style={{ fill: seriesColour(b.series), fillOpacity: 0.8 }} />
                    <HaloText x={c.sx(0) + 6} y={c.sy(b.y + 0.3) - 5} size={11}>{b.text}</HaloText>
                  </g>
                ))}
                {!d.identical ? (
                  <g>
                    <line x1={c.sx(d.pinskerPQ)} x2={c.sx(d.pinskerPQ)} y1={c.sy(2.5 + 0.42)} y2={c.sy(2.5 - 0.42)} style={{ stroke: 'var(--lib-c1)' }} strokeWidth={2.5} />
                    <line x1={c.sx(d.pinskerQP)} x2={c.sx(d.pinskerQP)} y1={c.sy(2.5 + 0.42)} y2={c.sy(2.5 - 0.42)} style={{ stroke: 'var(--lib-c2)' }} strokeWidth={2.5} />
                  </g>
                ) : null}
              </g>
            )}
          </ChartPlot>
        </Panel>
      </div>
      <Legend
        items={[
          { swatch: boxSw(0), label: 'P' },
          { swatch: boxSw(1), label: 'Q' },
          { swatch: boxSw(2), label: 'TV' },
          { swatch: <span className="block h-3 w-1 rounded-[1px] bg-[var(--lib-c1)]" />, label: 'Pinsker √(KL(P,Q)/2)' },
          { swatch: <span className="block h-3 w-1 rounded-[1px] bg-[var(--lib-c2)]" />, label: 'Pinsker √(KL(Q,P)/2)' },
        ]}
      />
      <StatGrid cols={3}>
        <Stat label="TV(P, Q)" value={f4(d.tv)} emphasis />
        <Stat label="KL(P, Q)" value={fmtKl(d.klPQ)} />
        <Stat label="KL(Q, P)" value={fmtKl(d.klQP)} />
        <Stat label="Pinsker √(KL(P,Q)/2)" value={fmtKl(d.pinskerPQ)} />
        <Stat label="Pinsker √(KL(Q,P)/2)" value={fmtKl(d.pinskerQP)} />
        <Stat label="A* = {p > q}" value={aText} />
      </StatGrid>
      {d.identical ? <Status>P = Q: total variation and both divergences are 0</Status> : null}
      {family === 'gaussian' && Math.abs(pr.s1 - pr.s2) < 1e-9 && !d.identical ? <Hint>Equal variances: TV uses the closed form 2Φ(|m₁ − m₂|/(2s)) − 1.</Hint> : null}
    </Fig>
  )
}

function BernoulliPlot({ a, b }: { a: number; b: number }) {
  const ks = bernoulliAStar(a, b).ks
  return (
    <ChartPlot x={[-0.6, 1.6]} y={[0, 1]} xTicks={[0, 1]} yTicks={[0, 0.25, 0.5, 0.75, 1]} yFormat={(v) => v.toFixed(2)} xLabel="outcome" yLabel="probability" height={() => 230} label={`Bernoulli bars: P gives ${(1 - a).toFixed(2)} to 0 and ${a.toFixed(2)} to 1, Q gives ${(1 - b).toFixed(2)} and ${b.toFixed(2)}; the highlighted band marks A*`}>
      {(c) => (
        <g>
          <BarLayer c={c} bars={[{ x: -0.17, h: 1 - a }, { x: 0.83, h: a }]} width={0.3} series="lib-c1" />
          <BarLayer c={c} bars={[{ x: 0.17, h: 1 - b }, { x: 1.17, h: b }]} width={0.3} series="lib-c2" />
          {ks.map((k) => (
            <BandRect key={k} c={c} x={[k - 0.4, k + 0.4]} y={[0, 0.035]} series="lib-c1" opacity={0.9} />
          ))}
        </g>
      )}
    </ChartPlot>
  )
}

function PoissonPlot({ l1, l2 }: { l1: number; l2: number }) {
  const K = poissonPlotK(l1, l2)
  const ks = Array.from({ length: K + 1 }, (_, k) => k)
  const p1 = ks.map((k) => poissonPmf(l1, k))
  const p2 = ks.map((k) => poissonPmf(l2, k))
  const top = Math.max(...p1, ...p2) * 1.12
  const set = new Set(poissonAStar(l1, l2).ks)
  const step = K > 24 ? 4 : K > 12 ? 2 : 1
  return (
    <ChartPlot x={[-0.8, K + 0.8]} y={[0, top]} xTicks={ks.filter((k) => k % step === 0)} yTicks={tidy(0, top, 4)} yFormat={(v) => v.toFixed(2)} xLabel="k" yLabel="probability" height={() => 230} label={`Poisson bars for lambda ${l1.toFixed(1)} (P) and ${l2.toFixed(1)} (Q) for k from 0 to ${K}; the highlighted band marks the k where P is larger`}>
      {(c) => (
        <g>
          <BarLayer c={c} bars={ks.map((k) => ({ x: k - 0.18, h: p1[k] }))} width={0.34} series="lib-c1" minW={2} />
          <BarLayer c={c} bars={ks.map((k) => ({ x: k + 0.18, h: p2[k] }))} width={0.34} series="lib-c2" minW={2} />
          {ks.filter((k) => set.has(k)).map((k) => (
            <BandRect key={k} c={c} x={[k - 0.45, k + 0.45]} y={[0, top * 0.035]} series="lib-c1" opacity={0.9} />
          ))}
        </g>
      )}
    </ChartPlot>
  )
}

function GaussianPlot({ pr, sets }: { pr: Params; sets: [number, number][] }) {
  const lo = Math.min(pr.m1 - 4 * pr.s1, pr.m2 - 4 * pr.s2)
  const hi = Math.max(pr.m1 + 4 * pr.s1, pr.m2 + 4 * pr.s2)
  const f1 = (x: number) => normPdf((x - pr.m1) / pr.s1) / pr.s1
  const f2 = (x: number) => normPdf((x - pr.m2) / pr.s2) / pr.s2
  const top = Math.max(f1(pr.m1), f2(pr.m2)) * 1.12
  const c1 = useMemo(() => sample(f1, lo, hi, 400), [pr.m1, pr.s1, lo, hi]) // eslint-disable-line react-hooks/exhaustive-deps
  const c2 = useMemo(() => sample(f2, lo, hi, 400), [pr.m2, pr.s2, lo, hi]) // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <ChartPlot x={[lo, hi]} y={[0, top]} xTicks={(w) => tidy(lo, hi, w < 420 ? 4 : 7)} yTicks={tidy(0, top, 4)} yFormat={(v) => String(Number(v.toPrecision(2)))} xLabel="x" yLabel="density" height={() => 230} label={`Gaussian densities of P = N(${pr.m1.toFixed(1)}, ${pr.s1.toFixed(1)}²) and Q = N(${pr.m2.toFixed(1)}, ${pr.s2.toFixed(1)}²); the highlighted band marks A*, where P is higher`}>
      {(c) => (
        <g>
          <Curve c={c} pts={c1} series="lib-c1" />
          <Curve c={c} pts={c2} series="lib-c2" />
          {sets.map(([a, b], i) => (
            <BandRect key={i} c={c} x={[Math.max(lo, a), Math.min(hi, b)]} y={[0, top * 0.035]} series="lib-c1" opacity={0.9} />
          ))}
        </g>
      )}
    </ChartPlot>
  )
}

/* ───────────────────────── f5-2 ───────────────────────── */

const F52_LAMBDA: [number, number] = [1.5, 5.5]

function F52Fig() {
  const lam = F52_LAMBDA
  const truth = useMemo(() => sample(klTrue, F52_LAMBDA[0], F52_LAMBDA[1], 400), [])
  const hats = useMemo(() => F52_SAMPLES.map((s) => sample((l) => klHat(l, s.xbar), F52_LAMBDA[0], F52_LAMBDA[1], 400)), [])
  const series = ['lib-c2', 'lib-c3', 'lib-c4'] as const
  const dashes = ['7 5', '9 4 2 4', '2 4']
  const offs: { dx: number; dy: number; anchor: 'start' | 'end' | 'middle' }[] = [
    { dx: -0.05, dy: -0.065, anchor: 'end' },
    { dx: 0.06, dy: 0.07, anchor: 'start' },
    { dx: -0.04, dy: -0.065, anchor: 'end' },
  ]
  return (
    <Fig
      id="f5-2"
      number="5.3"
      title="Averages turn the unknown KL curve into a computable curve whose minimizer approaches the truth as the sample grows."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note="The thick curve is the Kullback-Leibler divergence from Poi(3) to Poi(λ). Each thinner curve replaces the expectation by an average over a sample, with the unknown constant fixed so that all curves pass through (3, 0); its lowest point is the sample mean, the maximum likelihood estimate. Larger samples give curves closer to the truth and minimizers closer to 3."
    >
      <ChartPlot x={lam} y={[-0.1, 1]} xTicks={[1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5, 5.5]} yTicks={[0, 0.2, 0.4, 0.6, 0.8, 1]} yFormat={(v) => v.toFixed(1)} xFormat={(v) => String(v)} xLabel="candidate λ" yLabel="divergence from the truth" height={(w) => Math.min(400, Math.max(280, w * 0.62))} label="The true KL divergence from Poisson(3) to Poisson(lambda) and three estimated divergence curves for samples of size 10, 100 and 1000 with sample means 2.6, 3.15 and 2.98, all passing through (3, 0), with their minima marked">
        {(c) => (
          <g>
            <line x1={c.box.l} x2={c.box.r} y1={c.sy(0)} y2={c.sy(0)} className="stroke-ink-muted" strokeWidth={1} />
            <VLine c={c} x={F52_TRUE} dash="2 3" />
            <Curve c={c} pts={truth} series="lib-c1" width={3.5} />
            {hats.map((pts, i) => (
              <Curve key={i} c={c} pts={pts} series={series[i]} width={2} dash={dashes[i]} />
            ))}
            {F52_SAMPLES.map((s, i) => {
              const v = klHat(s.xbar, s.xbar)
              return (
                <g key={s.n}>
                  <circle cx={c.sx(s.xbar)} cy={c.sy(v)} r={4.5} style={{ fill: seriesColour(series[i]), stroke: 'var(--color-paper)' }} strokeWidth={1.25} />
                  <HaloText x={c.sx(s.xbar + offs[i].dx)} y={c.sy(v + offs[i].dy)} anchor={offs[i].anchor} size={11} series={series[i]}>{s.xbar}</HaloText>
                </g>
              )
            })}
            <HaloText x={c.sx(F52_TRUE) + 6} y={c.box.t + 14} size={11}>λ* = 3</HaloText>
            <HaloText x={c.sx(2.45)} y={c.sy(0.12)} anchor="end" size={11} series="lib-c2">an estimate can be negative</HaloText>
          </g>
        )}
      </ChartPlot>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'true KL' },
          { swatch: lineSwatch(STROKE[1], '7 5'), label: 'estimate, n = 10' },
          { swatch: lineSwatch(STROKE[2], '9 4 2 4'), label: 'estimate, n = 100' },
          { swatch: lineSwatch(STROKE[3], '2 4'), label: 'estimate, n = 1000' },
        ]}
      />
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        {F52_SAMPLES.map((s) => (
          <li key={s.n} className="font-mono">n = {s.n}: minimum at λ = {s.xbar}, value {fx(klHat(s.xbar, s.xbar), s.n === 1000 ? 5 : 4)}</li>
        ))}
      </ul>
      <Hint>The three sample means are illustrative values, not simulated data.</Hint>
    </Fig>
  )
}

/* ───────────────────────── i5-2 ───────────────────────── */

function I52Fig() {
  const [data, setData] = useState<number[]>([...I52_DEFAULT.data])
  const [theta, setTheta] = useState<number>(I52_DEFAULT.theta)
  const clipId = useSvgId()
  const xbar = mean(data)
  const h = heights(data, theta)
  const l = logLik(data, theta)
  const lMax = logLik(data, xbar)
  const curve = useMemo(() => sample((t) => logLik(data, t), I52_RANGE[0], I52_RANGE[1], 360), [data])
  const clipped = curve.some(([, y]) => y < -60)
  const reset = () => {
    setData([...I52_DEFAULT.data])
    setTheta(I52_DEFAULT.theta)
  }
  const dup = data.map((v, i) => data.slice(0, i).filter((u) => Math.abs(u - v) < 1e-9).length)
  const move = (i: number, x: number, off: number) => {
    const v = Math.min(I52_RANGE[1], Math.max(I52_RANGE[0], Math.round((x - off) * 10) / 10)) + 0
    setData((d) => d.map((u, j) => (j === i ? v : u)))
  }
  const logLikAt = l
  return (
    <Fig
      id="i5-2"
      number="5.4"
      kind="Interactive"
      title="The likelihood multiplies the heights of the model's density at the data points, and it is largest when the bell covers the data."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note="Top: the density of N(θ, 1) and its heights at five observations. Their product is the likelihood. Bottom: the log-likelihood as a function of θ, a downward parabola whose top is at the sample mean. Moving θ away from the data shrinks at least one height and the product with it."
    >
      <ControlGrid>
        <SliderField label="Mean θ of the model" value={theta} min={I52_RANGE[0]} max={I52_RANGE[1]} step={0.05} onChange={setTheta} format={(v) => fx(v, 2)} />
      </ControlGrid>
      <ButtonRow>
        <ActionButton onClick={() => setTheta(xbar)}>Jump to the maximum</ActionButton>
        <ResetButton onClick={reset} />
      </ButtonRow>
      <div className="mt-4 space-y-6">
        <Panel title="Density of N(θ, 1) and its heights at the data (drag a dot on the axis)">
          <Plane x={I52_RANGE} y={[0, 0.45]} equal={false} aspect={0.42} maxHeight={300} tickStep={[1, 0.1]} axisLabels={['x', 'density']} label={`Density of N(${theta.toFixed(2)}, 1) with vertical segments at the five observations ${data.map((v) => v.toFixed(1)).join(', ')} showing the heights ${h.map((v) => v.toFixed(4)).join(', ')}; the product of the heights is ${fmtLik(l)}`}>
            <FnPlot f={(x) => normPdf(x - theta)} series="lib-c1" samples={360} />
            {data.map((x, i) => (
              <g key={`s${i}`}>
                <Segment a={[x + dup[i] * 0.04, 0]} b={[x + dup[i] * 0.04, h[i]]} className={STROKE[1]} width={3} />
                <SeriesDot at={[x + dup[i] * 0.04, h[i]]} series="lib-c2" r={4.5} />
              </g>
            ))}
            {data.map((x, i) => (
              <DragPoint key={`d${i}`} at={[x + dup[i] * 0.04, 0]} label={`Observation ${i + 1}`} series="lib-c2" snap={0.1} step={0.1} shiftFactor={10} onChange={([nx]) => move(i, nx, dup[i] * 0.04)} />
            ))}
            <PlaneText at={[-1.9, 0.425]} anchor="start" className="fill-ink text-[12px]">{`L = ${fmtLik(l)}`}</PlaneText>
          </Plane>
        </Panel>
        <Panel title="Log-likelihood as a function of θ">
          <ChartPlot x={I52_RANGE} y={[-60, -5]} xTicks={[-2, -1, 0, 1, 2, 3, 4, 5, 6, 7]} yTicks={[-60, -50, -40, -30, -20, -10]} xLabel="θ" yLabel="log-likelihood" height={(w) => Math.min(340, Math.max(240, w * 0.5))} label={`Log-likelihood of theta for the five observations, a downward parabola with its maximum ${lMax.toFixed(4)} at the sample mean ${xbar.toFixed(3)}; the current theta ${theta.toFixed(2)} gives ${l.toFixed(4)}`}>
            {(c) => (
              <g>
                <BoxClip c={c} id={clipId} />
                <g clipPath={`url(#${clipId})`}>
                  <Curve c={c} pts={curve} series="lib-c3" />
                  <VLine c={c} x={theta} series="lib-c1" width={2} />
                </g>
                {l >= -60 ? <circle cx={c.sx(theta)} cy={c.sy(l)} r={5} style={{ fill: 'var(--lib-c1)', stroke: 'var(--color-paper)' }} strokeWidth={1.5} /> : null}
                <circle cx={c.sx(xbar)} cy={c.sy(lMax)} r={5.5} style={{ fill: 'var(--lib-c4)', stroke: 'var(--color-paper)' }} strokeWidth={1.5} />
                <HaloText x={c.sx(xbar) + (xbar > 3.5 ? -10 : 10)} y={c.sy(lMax) + 18} anchor={xbar > 3.5 ? 'end' : 'start'} size={11} series="lib-c4">maximum at the mean</HaloText>
              </g>
            )}
          </ChartPlot>
        </Panel>
      </div>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'density f_θ' },
          { swatch: <span className="block h-1 w-5 bg-[var(--lib-c2)]" />, label: 'heights at the data' },
          { swatch: lineSwatch(STROKE[2]), label: 'log-likelihood' },
        ]}
      />
      <StatGrid cols={3}>
        <Stat label="Heights f_θ(xᵢ)" value={<span className="font-mono text-sm">{h.map((v) => v.toFixed(4)).join(', ')}</span>} />
        <Stat label="Likelihood L = product of heights" value={fmtLik(l)} emphasis />
        <Stat label="Log-likelihood l(θ)" value={fx(logLikAt, 4)} />
        <Stat label="Sample mean x̄" value={xbar.toFixed(3)} />
        <Stat label="L(x̄)" value={fmtLik(lMax)} sub={`l(x̄) = ${fx(lMax, 4)}`} />
        <Stat label="Ratio L(x̄) / L(θ)" value={fmtRatio(lMax, l)} />
      </StatGrid>
      {clipped ? <Status>curve clipped below −60</Status> : null}
      <Hint>Observations snap to 0.1 and stay within [−2, 7]. Everything is computed in log space; below l = −690 the likelihood is shown as &lt; 1e-300.</Hint>
    </Fig>
  )
}

/* ───────────────────────── f5-3 ───────────────────────── */

function F53Fig() {
  const crit6 = useMemo(() => f53Critical(), [])
  return (
    <Fig
      id="f5-3"
      number="5.5"
      title="Concave functions have at most one level of horizontal tangent, at the top; an arbitrary function can have many critical points."
      note="Panels 1 to 5 are the concave examples of the Lecture 3 slides, with their second derivatives; panel 5 is linear, hence both concave and convex. Panel 6 is a degree-6 polynomial with five horizontal tangents: two local maxima of nearly equal height, which only a global comparison can rank."
    >
      <div className="@container">
        <div className="grid grid-cols-1 gap-6 @min-[26rem]:grid-cols-2 @min-[44rem]:grid-cols-3">
          {F53_PANELS.map((p, idx) => {
            const six = idx === 5
            const crit = six ? crit6 : (p.crit ?? [])
            const pts = sample(p.f, p.x[0], p.x[1], 300)
            const half = (p.x[1] - p.x[0]) * 0.07
            return (
              <Panel key={p.key} title={`${idx + 1}. ${p.title}`} footer={<span className="font-mono">{p.second}</span>}>
                <ChartPlot x={p.x} y={p.y} xTicks={tidy(p.x[0], p.x[1], 4)} yTicks={tidy(p.y[0], p.y[1], 4)} xFormat={(v) => String(Number(v.toFixed(2)))} yFormat={(v) => String(Number(v.toFixed(2)))} height={() => 170} label={`${p.title} on ${p.x[0]} to ${p.x[1]}; ${p.second}${p.note ? `; ${p.note}` : ''}${crit.length ? `; horizontal tangents at ${crit.map((q) => `(${q.x.toFixed(3)}, ${q.y.toFixed(3)})`).join(', ')}` : ''}`}>
                  {(c) => (
                    <g>
                      <Curve c={c} pts={pts} series={six ? 'lib-c4' : 'lib-c1'} width={2.25} />
                      {crit.map((q) => (
                        <g key={q.x}>
                          <line x1={c.sx(q.x - half)} x2={c.sx(q.x + half)} y1={c.sy(q.y)} y2={c.sy(q.y)} className="stroke-ink-muted" strokeWidth={2} />
                          <circle cx={c.sx(q.x)} cy={c.sy(q.y)} r={3.5} className="fill-ink" />
                        </g>
                      ))}
                      {p.note ? <HaloText x={c.box.l + 6} y={c.box.t + 14} size={11}>{p.note}</HaloText> : null}
                      {six
                        ? crit6
                            .filter((q) => q.y > 0)
                            .map((q, i) => (
                              <HaloText key={q.x} x={c.sx(q.x)} y={c.sy(q.y) - 8} anchor="middle" size={11}>
                                {i === 0 ? 'global' : 'local'}
                              </HaloText>
                            ))
                        : null}
                    </g>
                  )}
                </ChartPlot>
                {six ? (
                  <ul className="mt-1 space-y-0.5 font-mono text-xs text-ink-muted">
                    {crit6.map((q) => (
                      <li key={q.x}>
                        ({q.x.toFixed(3)}, {fx(q.y, 3)})
                        {q.y > 0 ? (Math.abs(q.x - 1.438) < 0.01 ? ' local max, global ★' : ' local max') : ''}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </Panel>
            )
          })}
        </div>
      </div>
      <Hint>Panels 2 and 3 start strictly to the right of 0 (√θ from 0.001, log θ from 0.1). Grey segments are the horizontal tangents.</Hint>
    </Fig>
  )
}

/* ───────────────────────── f5-4 ───────────────────────── */

function F54Fig() {
  const clipL = useSvgId()
  const decay = useMemo(() => sample((t) => uniformLik(t), F54_MAX, 6, 200), [])
  const bern = useMemo(() => sample(bernoulliLogLik, 0.2, 0.97, 300), [])
  const lm = bernoulliLogLik(0.7)
  const lc = bernoulliLogLik(0.5)
  return (
    <Fig
      id="f5-4"
      number="5.6"
      title="When the support depends on the parameter, the maximum sits on a jump, not on a horizontal tangent."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note="Left: the uniform likelihood is zero until the parameter reaches the largest observation, then decreases; the maximum is the top of the jump. Right: the Bernoulli log-likelihood is smooth and concave, with its maximum where the derivative is zero; restricted to [0, 0.5] (grey band), its maximum moves to the boundary point 0.5, where the derivative is 8, not 0."
    >
      <PanelGrid cols={2}>
        <Panel title="Uniform model, 5 observations">
          <ChartPlot x={[2, 6]} y={[0, 0.004]} xTicks={[2, 3, 4, 5, 6]} yTicks={[0, 0.001, 0.002, 0.003, 0.004]} yFormat={(v) => v.toFixed(3)} xLabel="θ" yLabel="likelihood" height={(w) => Math.min(340, Math.max(250, w * 0.62))} label={`Uniform likelihood: zero for theta below ${F54_MAX} with an open circle at the jump, then the decreasing curve theta to the power minus 5 from ${uniformLik(F54_MAX).toFixed(6)} at theta ${F54_MAX} down to ${uniformLik(6).toFixed(6)} at 6`}>
            {(c) => (
              <g>
                <BoxClip c={c} id={clipL} />
                <line x1={c.sx(2)} x2={c.sx(F54_MAX)} y1={c.sy(0)} y2={c.sy(0)} style={{ stroke: 'var(--lib-c1)' }} strokeWidth={2.5} />
                <Curve c={c} pts={decay} series="lib-c1" />
                <circle cx={c.sx(F54_MAX)} cy={c.sy(0)} r={5} style={{ fill: 'var(--color-paper)', stroke: 'var(--lib-c1)' }} strokeWidth={2} />
                <circle cx={c.sx(F54_MAX)} cy={c.sy(uniformLik(F54_MAX))} r={5.5} style={{ fill: 'var(--lib-c2)', stroke: 'var(--color-paper)' }} strokeWidth={1.5} />
                <HaloText x={c.sx(F54_MAX) + 10} y={c.sy(uniformLik(F54_MAX)) - 8} size={11} series="lib-c2">MLE = max xᵢ = 3.1</HaloText>
                <HaloText x={c.sx(4.2)} y={c.sy(0.0023)} size={11}>slope −5/θ⁶ never 0</HaloText>
              </g>
            )}
          </ChartPlot>
          <ChartPlot x={[0, 6]} y={[0, 1]} xTicks={[0, 1, 2, 3, 4, 5, 6]} yTicks={[]} xLabel="data" yLabel=" " height={() => 80} label={`Rug of the five observations ${F54_DATA.join(', ')} on a strip from 0 to 6; the largest, 3.1, is highlighted`}>
            {(c) => (
              <g>
                {F54_DATA.map((v) => (
                  <circle key={v} cx={c.sx(v)} cy={c.sy(0.5)} r={v === F54_MAX ? 6 : 4} style={v === F54_MAX ? { fill: 'var(--lib-c2)', stroke: 'var(--color-paper)' } : { fill: 'var(--color-ink-muted)' }} strokeWidth={1.5} />
                ))}
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Bernoulli, 7 heads in 10">
          <ChartPlot x={[0.2, 0.97]} y={[-12.5, -5.5]} xTicks={[0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9]} yTicks={[-12, -10, -8, -6]} xFormat={(v) => v.toFixed(1)} xLabel="p" yLabel="log-likelihood" height={(w) => Math.min(340, Math.max(250, w * 0.62))} label={`Bernoulli log-likelihood 7 log p + 3 log(1 − p) for p from 0.2 to 0.97, maximal at p = 0.7 with value ${lm.toFixed(4)} and horizontal tangent; a grey band covers p from 0.2 to 0.5 where the constrained maximum sits at 0.5 with value ${lc.toFixed(4)}`}>
            {(c) => (
              <g>
                <rect x={c.sx(0.2)} y={c.box.t} width={c.sx(0.5) - c.sx(0.2)} height={c.box.b - c.box.t} style={{ fill: 'var(--color-ink-muted)', fillOpacity: 0.15 }} />
                <Curve c={c} pts={bern} series="lib-c1" />
                <line x1={c.sx(0.62)} x2={c.sx(0.78)} y1={c.sy(lm)} y2={c.sy(lm)} className="stroke-ink-muted" strokeWidth={2} />
                <circle cx={c.sx(0.7)} cy={c.sy(lm)} r={5.5} style={{ fill: 'var(--lib-c2)', stroke: 'var(--color-paper)' }} strokeWidth={1.5} />
                <circle cx={c.sx(0.5)} cy={c.sy(lc)} r={5.5} style={{ fill: 'var(--color-paper)', stroke: 'var(--lib-c2)' }} strokeWidth={2.25} />
                <HaloText x={c.sx(0.965)} y={c.box.t + 14} anchor="end" size={11} series="lib-c2">MLE = 0.7, slope 0</HaloText>
                <HaloText x={c.sx(0.21)} y={c.box.t + 14} size={11}>constrained</HaloText>
                <HaloText x={c.sx(0.21)} y={c.box.t + 28} size={11}>Θ = [0, 0.5]</HaloText>
                <HaloText x={c.sx(0.52)} y={c.sy(lc) + 18} size={11} series="lib-c2">constrained MLE 0.5</HaloText>
              </g>
            )}
          </ChartPlot>
          <p className="mt-2 text-sm text-ink-muted">At p = 0.5 the slope is {bernoulliSlope(0.5).toFixed(0)}, not 0; l(0.2) = {fx(bernoulliLogLik(0.2), 3)}, l(0.97) = {fx(bernoulliLogLik(0.97), 3)}.</p>
        </Panel>
      </PanelGrid>
      <Legend items={[{ swatch: lineSwatch(STROKE[0]), label: 'likelihood / log-likelihood' }, { swatch: boxSw(1), label: 'maximizer' }, { swatch: <span className="block h-3 w-5 rounded-[2px] bg-ink-muted/30" />, label: 'constrained parameter set' }, { swatch: lineSwatch(STROKE_MUTED), label: 'tangent' }]} />
    </Fig>
  )
}

export function Ch05Visual({ id }: { id: string }) {
  switch (id) {
    case 'f5-1':
      return <F51Fig />
    case 'i5-1':
      return <I51Fig />
    case 'f5-2':
      return <F52Fig />
    case 'i5-2':
      return <I52Fig />
    case 'f5-3':
      return <F53Fig />
    case 'f5-4':
      return <F54Fig />
    default:
      return null
  }
}
