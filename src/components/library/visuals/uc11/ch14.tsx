import { useDeferredValue, useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, niceTicks } from '@/components/long-form/chart-kit'
import { ActionButton, ButtonRow, LegendItem, StrictSliderField, fmt } from '@/components/library/viz-kit'
import { ChartPlot, HaloText, seriesColour } from '@/components/library/prob-kit'
import { Fig, Lines, Panel } from './shared'
import { Area, ClipBox, HRule, Trace, VRule } from './chart'
import { ChartMarker } from './bars'
import { HBracket, SBar } from './draw'
import { ColourText, LineKey, spreadRows } from './labels'
import {
  F141,
  F142,
  F143,
  I141_DEFAULT,
  betaBinomPmf,
  binomPmf,
  cdfAt,
  ceilingOf,
  pmfMoments,
  pool,
  project,
  sharpeN,
  type PoolInputs,
} from './math-ch14'

const range = (a: number, b: number) => `Allowed range: ${a} to ${b}`
const pct = (v: number, d: number) => (Number.isFinite(v) ? `${fmt(v * 100, d)}%` : '—')
const logTick = (v: number) => String(Math.round(10 ** v))
const logPts = (f: (N: number) => number, maxN: number): [number, number][] => Array.from({ length: maxN }, (_, i) => [Math.log10(i + 1), f(i + 1)] as [number, number])
const SERIES = ['lib-c1', 'lib-c2', 'lib-c3', 'lib-c4'] as const

/* ───────────── f14-1 ───────────── */

function F141Fig() {
  const pr = useMemo(() => project(F141.c, F141.L, F141.p), [])
  const years = Array.from({ length: 10 }, (_, i) => 11 + i)
  const xTicks = [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20]
  const yTicks = [-0.5, 0, 0.5, 1, 1.5, 2, 2.5]
  return (
    <Fig
      id="f14-1"
      number="14.1"
      evidence="FORMAL MODEL"
      title="One drug project pays nothing for ten years and then, with probability 5%, pays a single large amount."
      note="Bars are cash flows in billions of dollars; the upper panel shows what happens if the trials succeed and the lower what happens if they fail. The ten-year wait and the single 5% branch together make the project a long shot."
    >
      <div className="@container">
        <div className="grid grid-cols-1 gap-6 @min-[44rem]:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <div className="min-w-0 space-y-6">
            <Panel title="↳ Success branch, probability 5%: cash flows (billion dollars, undiscounted)">
              <ChartPlot x={[-0.8, 20.8]} y={[-0.5, 2.9]} xTicks={(w) => (w < 400 ? [0, 5, 10, 15, 20] : xTicks)} yTicks={yTicks} xLabel="year" yLabel="billion dollars" height={(w) => Math.min(300, Math.max(230, w * 0.5))} label="Success branch: a cost of 0.2 billion dollars at year 0, no income during the ten years of clinical trials, then 2 billion dollars a year in each of years 11 to 20 while the patent protects the drug.">
                {(c) => (
                  <g>
                    <Area pts={[[-0.5, -0.5], [10.5, -0.5], [10.5, 2.9], [-0.5, 2.9]]} c={c} series="lib-ink" opacity={0.07} />
                    <HRule c={c} y={0} series="muted" dashed={false} width={1} />
                    <SBar c={c} x={0} w={0.7} to={-0.2} series="lib-c3" opacity={0.95} title="cost −0.2 at year 0" />
                    {years.map((yr) => (
                      <SBar key={yr} c={c} x={yr} w={0.7} to={2} series="lib-c1" opacity={0.9} title={`revenue +2 in year ${yr}`} />
                    ))}
                    <HaloText x={c.sx(-0.3)} y={c.sy(2.65)} size={11.5}>{c.width < 420 ? 'no income: trials' : 'no income: clinical trials'}</HaloText>
                    <HaloText x={c.sx(0.35)} y={c.sy(-0.2) + 14} size={11} series="lib-c3">−0.2</HaloText>
                    <HBracket x1={c.sx(10.6)} x2={c.sx(20.4)} y={c.sy(2.3)} dir={1} series="muted" />
                    <HaloText x={(c.sx(10.6) + c.sx(20.4)) / 2} y={c.sy(2.3) - 7} anchor="middle" size={11.5}>patent protection: +2 a year</HaloText>
                  </g>
                )}
              </ChartPlot>
            </Panel>
            <Panel title="↳ Failure branch, probability 95%: cash flows">
              <ChartPlot x={[-0.8, 20.8]} y={[-0.5, 2.9]} xTicks={(w) => (w < 400 ? [0, 5, 10, 15, 20] : xTicks)} yTicks={yTicks} xLabel="year" yLabel="billion dollars" height={(w) => Math.min(210, Math.max(170, w * 0.36))} label="Failure branch: a cost of 0.2 billion dollars at year 0 and nothing afterwards; probability 95 percent.">
                {(c) => (
                  <g>
                    <HRule c={c} y={0} series="muted" dashed={false} width={1} />
                    <SBar c={c} x={0} w={0.7} to={-0.2} series="lib-c3" opacity={0.95} title="cost −0.2 at year 0" />
                    <HaloText x={c.sx(0.35)} y={c.sy(-0.2) + 14} size={11} series="lib-c3">−0.2</HaloText>
                    <HaloText x={c.sx(2)} y={c.sy(1.2)} size={13} bold>95%</HaloText>
                    <HaloText x={c.sx(2)} y={c.sy(0.7)} size={11.5}>nothing afterwards</HaloText>
                  </g>
                )}
              </ChartPlot>
            </Panel>
          </div>
          <div className="min-w-0 rounded-sm border border-line px-4 py-3 text-sm leading-relaxed text-ink">
            <p className="label-mono mb-2 text-ink-muted">Equivalence</p>
            <p>Ten payments of 2 = one payment of {fmt(pr.pv, 3)} at year 10 (10% discount rate).</p>
            <p className="label-mono mb-2 mt-4 text-ink-muted">Derived numbers</p>
            <dl className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1">
              <dt>Multiple M = {fmt(pr.pv, 3)} / 0.2</dt>
              <dd className="text-right tabular-nums">{fmt(pr.M, 3)}</dd>
              <dt>Mean E[X] = 0.05 M</dt>
              <dd className="text-right tabular-nums">{fmt(pr.mean, 4)}</dd>
              <dt>Standard deviation of X</dt>
              <dd className="text-right tabular-nums">{fmt(pr.sd, 3)}</dd>
              <dt>Annual mean g</dt>
              <dd className="text-right tabular-nums">{pct(pr.g, 2)}</dd>
              <dt>Annual risk s</dt>
              <dd className="text-right tabular-nums">{pct(pr.s, 1)}</dd>
              <dt>Sharpe ratio g / s</dt>
              <dd className="text-right tabular-nums">{fmt(pr.S1, 4)}</dd>
            </dl>
          </div>
        </div>
      </div>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c3">Cost: 0.2 billion dollars at year 0</LegendItem>
        <LegendItem series="lib-c1">Revenue: 2 billion dollars in each of years 11 to 20 (success branch only)</LegendItem>
        <li>Shaded band: years 0 to 10, no income while the clinical trials run.</li>
      </ul>
    </Fig>
  )
}

/* ───────────── f14-2 ───────────── */

function F142Fig() {
  const { S1, rhos, N: N0, sp500 } = F142
  const curves = useMemo(() => rhos.map((rho) => logPts((N) => sharpeN(S1, N, rho), 1000)), [rhos, S1])
  const rhoLabel = ['ρ = 0', 'ρ = 1/21 ≈ 0.048', 'ρ = 0.1', 'ρ = 0.3']
  const at150 = rhos.map((rho) => sharpeN(S1, N0, rho))
  return (
    <Fig
      id="f14-2"
      number="14.2"
      evidence="FORMAL MODEL"
      title="Pooling more projects raises the Sharpe ratio like the square root of N, until correlation puts a ceiling on it."
      note="Each curve shows the Sharpe ratio of an equal-weighted pool of N projects, each with single-project Sharpe ratio 0.028. Only the pairwise correlation changes between curves. With positive correlation the curve flattens at the dashed ceiling."
    >
      <ChartPlot x={[0, 3]} y={[0, 1]} xTicks={[0, 1, 2, 3]} xFormat={logTick} yTicks={[0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1]} xLabel="number of projects N (log scale)" yLabel="Sharpe ratio S_N" height={(w) => Math.min(430, Math.max(320, w * 0.72))} label={`Sharpe ratio of an equal-weighted pool against the number of projects N from 1 to 1000 on a logarithmic axis, for pairwise correlations 0, 1/21, 0.1 and 0.3. At N = 150 the values are ${at150.map((v) => fmt(v, 4)).join(', ')}. Positive correlations level off at ceilings ${rhos.slice(1).map((r) => fmt(ceilingOf(S1, r) ?? 0, 4)).join(', ')}; a reference line marks the S and P 500 value 0.33.`}>
        {(c) => {
          const ceil = rhos.slice(1).map((r) => ceilingOf(S1, r) as number)
          const ceilY = spreadRows(ceil.map((v) => c.sy(v) - 5), 13, c.box.t + 10, c.box.b - 4)
          const dotY = spreadRows(at150.map((v) => c.sy(v) - 8), 13, c.box.t + 24, c.box.b - 4)
          return (
            <g>
              <ClipBox c={c}>
                <HRule c={c} y={sp500} series="muted" dashed width={1.25} />
                {ceil.map((v, i) => (
                  <HRule key={i} c={c} y={v} series={SERIES[i + 1]} dashed width={1.5} />
                ))}
                {curves.map((pts, i) => (
                  <Trace key={i} pts={pts} c={c} series={SERIES[i]} width={2.5} />
                ))}
              </ClipBox>
              <VRule c={c} x={Math.log10(N0)} series="muted" dotted dashed={false} width={1.5} />
              <HaloText x={c.sx(Math.log10(N0)) + 5} y={c.box.t + 13} size={11.5}>N = 150</HaloText>
              <HaloText x={c.box.l + 6} y={c.sy(sp500) - 6} size={11.5}>S&amp;P 500 (lecture): 0.33</HaloText>
              {at150.map((v, i) => (
                <g key={i}>
                  <ChartMarker c={c} at={[Math.log10(N0), v]} series={SERIES[i]} size={4.5} title={`${rhoLabel[i]}: S_150 = ${fmt(v, 4)}`} />
                  <ColourText x={c.sx(Math.log10(N0)) - 8} y={dotY[i]} anchor="end" colour={seriesColour(SERIES[i])} size={11}>{fmt(v, 4)}</ColourText>
                </g>
              ))}
              {ceil.map((v, i) => (
                <ColourText key={i} x={c.box.r - 4} y={ceilY[i]} anchor="end" colour={seriesColour(SERIES[i + 1])} size={11}>ceiling {fmt(v, 4)}</ColourText>
              ))}
            </g>
          )
        }}
      </ChartPlot>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        {rhoLabel.map((l, i) => (
          <LegendItem key={l} series={SERIES[i]}>{l}{i === 0 ? ': S₁√N, unbounded' : `: ceiling S₁/√ρ = ${fmt(ceilingOf(S1, rhos[i]) ?? 0, 4)}`}; S₁₅₀ = {fmt(at150[i], 4)}</LegendItem>
        ))}
        <LineKey style="dashed">dashed lines: the ceilings and the S&amp;P 500 level 0.33</LineKey>
        <LineKey style="dotted">dotted vertical line: N = 150, dots show the value there</LineKey>
      </ul>
    </Fig>
  )
}

/* ───────────── f14-3 ───────────── */

function F143Fig() {
  const { N, p, a, b, kMax } = F143
  const ks = Array.from({ length: kMax + 1 }, (_, k) => k)
  const bin = useMemo(() => ks.map((k) => binomPmf(N, p, k)), []) // eslint-disable-line react-hooks/exhaustive-deps
  const bb = useMemo(() => ks.map((k) => betaBinomPmf(N, a, b, k)), []) // eslint-disable-line react-hooks/exhaustive-deps
  const lossBin = cdfAt(bin, 2)
  const lossBb = cdfAt(bb, 2)
  return (
    <Fig
      id="f14-3"
      number="14.4"
      evidence="FORMAL MODEL"
      title="With the same average of 7.5 successes, not knowing the success probability makes a fund far more likely to have almost no wins."
      note="Each bar is the probability of that number of successes among 150 projects. The two distributions share a mean, but when the success probability is itself uncertain the number of successes is much more spread out."
    >
      <ChartPlot x={[-0.9, kMax + 0.9]} y={[0, 0.16]} xTicks={[0, 5, 10, 15, 20, 25, 30]} yTicks={[0, 0.02, 0.04, 0.06, 0.08, 0.1, 0.12, 0.14, 0.16]} xLabel="number of successes K (bars beyond 30 not shown)" yLabel="probability" height={(w) => Math.min(400, Math.max(280, w * 0.6))} label={`Probability of K successes among 150 projects, K from 0 to 30, for a known success probability 0.05 (binomial) and for an uncertain probability with a Beta(1, 19) distribution. Both have mean 7.5. The chance of at most 2 successes is ${pct(lossBin, 1)} versus ${pct(lossBb, 1)}.`}>
        {(c) => (
          <g>
            <Area pts={[[-0.5, 0], [2.5, 0], [2.5, 0.16], [-0.5, 0.16]]} c={c} series="lib-c1" opacity={0.1} />
            <Area pts={[[-0.5, 0], [2.5, 0], [2.5, 0.16], [-0.5, 0.16]]} c={c} series="lib-c2" opacity={0.1} />
            {ks.map((k) => (
              <g key={k}>
                <SBar c={c} x={k - 0.2} w={0.38} to={bin[k]} series="lib-c1" opacity={0.9} title={`K = ${k}: known p ${fmt(bin[k], 5)}`} />
                <SBar c={c} x={k + 0.2} w={0.38} to={bb[k]} series="lib-c2" opacity={0.9} title={`K = ${k}: unknown p ${fmt(bb[k], 5)}`} />
              </g>
            ))}
            <VRule c={c} x={2.5} series="lib-ink" width={1.5} />
            <HaloText x={c.sx(2.5) + 5} y={c.sy(0.1565)} size={11}>break-even</HaloText>
            <VRule c={c} x={7.5} y1={0.145} series="muted" dashed={false} width={1.5} />
            <HaloText x={c.sx(7.5) + 5} y={c.sy(0.1565)} size={11}>mean 7.5 (both)</HaloText>
            <ColourText x={c.sx(-0.7)} y={c.sy(0.146)} colour={seriesColour('lib-c1')} size={11}>binomial: {pct(lossBin, 1)}</ColourText>
            <ColourText x={c.sx(-0.7)} y={c.sy(0.133)} colour={seriesColour('lib-c2')} size={11}>Beta(1,19): {pct(lossBb, 1)}</ColourText>
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">p = 0.05 known (binomial): P(K ≤ 2) = {pct(lossBin, 1)}, standard deviation {fmt(pmfMoments(binomPmfAll(N, p)).sd, 3)}</LegendItem>
        <LegendItem series="lib-c2">p unknown, Beta(1, 19) (beta-binomial): P(K ≤ 2) = {pct(lossBb, 1)}, standard deviation {fmt(pmfMoments(bbPmfAll(N, a, b)).sd, 3)}</LegendItem>
        <LineKey colour="var(--color-ink)">break-even at 2.5: at least 3 successes return the 30 billion; the shaded region k ≤ 2 is the loss region of each series</LineKey>
        <li>Bars beyond K = 30 not shown.</li>
      </ul>
    </Fig>
  )
}
const binomPmfAll = (N: number, p: number) => Array.from({ length: N + 1 }, (_, k) => binomPmf(N, p, k))
const bbPmfAll = (N: number, a: number, b: number) => Array.from({ length: N + 1 }, (_, k) => betaBinomPmf(N, a, b, k))

/* ───────────── i14-1 ───────────── */

function I141Fig() {
  const [st, setSt] = useState<PoolInputs>(I141_DEFAULT)
  const set = (p: Partial<PoolInputs>) => setSt((s) => ({ ...s, ...p }))
  const d = useDeferredValue(st)
  const r = useMemo(() => pool(d), [d])
  const { proj } = r
  const curve = useMemo(() => logPts((N) => sharpeN(proj.S1, N, d.rho), 500), [proj.S1, d.rho])
  const hiRaw = Math.max(...curve.map((q) => q[1]), r.ceiling ?? -Infinity, 0)
  const loRaw = Math.min(...curve.map((q) => q[1]), r.ceiling ?? Infinity, 0)
  const yr: [number, number] = [loRaw < 0 ? loRaw * 1.15 : 0, hiRaw > 0 ? hiRaw * 1.12 : 0.1]
  const kShown = Math.min(d.N, 40)
  const pmfShown = r.dist.pmf.slice(0, kShown + 1)
  const tail = Math.max(0, 1 - pmfShown.reduce((a, q) => a + q, 0))
  const pMax = Math.max(...pmfShown, 1e-9) * 1.12
  const mean = d.N * d.p
  const dot: [number, number] = [Math.log10(d.N), r.SN]
  const negative = proj.g < 0
  return (
    <Fig
      id="i14-1"
      number="14.3"
      kind="Interactive"
      evidence="FORMAL MODEL"
      title="Pool more projects, add correlation, and watch the Sharpe ratio and the chance of losing capital."
      note="The curve is the Sharpe ratio of an equal-weighted pool; the bars are the probabilities of each number of successes, with the losing region shaded. Raising ρ lowers the ceiling and fattens the left tail while the mean number of successes stays the same."
    >
      <div className="@container">
        <div className="grid grid-cols-1 gap-6 @min-[40rem]:grid-cols-2">
          <Panel title="Sharpe ratio S_N of the pool">
            <ChartPlot x={[0, Math.log10(500)]} y={yr} xTicks={[0, 1, 2, Math.log10(500)]} xFormat={logTick} yTicks={niceTicks(yr[0], yr[1], 5)} yFormat={(v) => fmt(v, 2)} xLabel="number of projects N (log scale)" yLabel="Sharpe ratio" height={(w) => Math.min(340, Math.max(240, w * 0.75))} label={`Sharpe ratio of the pool against N from 1 to 500 on a logarithmic axis for correlation ${fmt(d.rho, 3)} and success probability ${fmt(d.p, 3)}. At N = ${d.N} it is ${fmt(r.SN, 4)}${r.ceiling === null ? '; with zero correlation there is no ceiling' : `; the ceiling is ${fmt(r.ceiling, 4)}`}.`}>
              {(c) => (
                <g>
                  <ClipBox c={c}>
                    <HRule c={c} y={0} series="muted" dashed={false} width={1} />
                    {r.ceiling !== null ? <HRule c={c} y={r.ceiling} series="lib-c2" dashed width={1.75} /> : null}
                    <Trace pts={curve} c={c} series="lib-c1" width={2.5} />
                  </ClipBox>
                  <VRule c={c} x={dot[0]} series="muted" dotted dashed={false} width={1.25} />
                  <ChartMarker c={c} at={dot} series="lib-c2" size={6} title={`N = ${d.N}: S_N = ${fmt(r.SN, 4)}`} />
                  {r.ceiling !== null ? <HaloText x={c.box.l + 6} y={c.sy(r.ceiling) - 6} series="lib-c2" size={11}>ceiling {fmt(r.ceiling, 4)}</HaloText> : null}
                </g>
              )}
            </ChartPlot>
          </Panel>
          <Panel title={`Number of successes K (0 to ${kShown})`}>
            <ChartPlot x={[-0.7, kShown + 0.7]} y={[0, pMax]} xTicks={(w) => { const step = kShown <= 10 ? 1 : kShown <= 20 ? (w < 380 ? 5 : 2) : 5; const out: number[] = []; for (let k = 0; k <= kShown; k += step) out.push(k); return out }} yTicks={niceTicks(0, pMax, 5)} yFormat={(v) => fmt(v, 2)} xLabel="number of successes K" yLabel="probability" height={(w) => Math.min(340, Math.max(240, w * 0.75))} label={`Probability of each number of successes among ${d.N} projects. Bars below the break-even count ${r.Kstar} are shaded as losses; the chance of a loss is ${pct(r.pLoss, 2)}. The mean number of successes is ${fmt(mean, 2)}.`}>
              {(c) => (
                <g>
                  {pmfShown.map((q, k) => (
                    <SBar key={k} c={c} x={k} w={0.8} to={q} series={k < r.Kstar ? 'lib-c3' : 'lib-c1'} opacity={0.9} title={`K = ${k}: ${fmt(q, 5)}`} />
                  ))}
                  {mean <= kShown + 0.5 ? (
                    <g>
                      <VRule c={c} x={mean} series="lib-ink" width={1.5} />
                      <HaloText x={c.sx(mean) + 5} y={c.box.t + 13} size={11}>mean Np = {fmt(mean, 2)}</HaloText>
                    </g>
                  ) : null}
                </g>
              )}
            </ChartPlot>
          </Panel>
        </div>
      </div>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Sharpe ratio curve S_N (series 1); bars with K ≥ K* (capital returned)</LegendItem>
        <LegendItem series="lib-c2">Chosen N (dot) and the ceiling S₁/√ρ (dashed, only when ρ &gt; 0)</LegendItem>
        <LegendItem series="lib-c3">Bars with K &lt; K*: capital not returned (loss)</LegendItem>
        {tail > 0.0005 ? <li>Bars beyond K = 40 are not shown (they hold probability {fmt(tail, 4)}).</li> : null}
      </ul>
      <div className="mt-5">
        <ControlGrid max={2}>
          <StrictSliderField name="N" message={range(1, 500)} label="Number of projects N" value={st.N} min={1} max={500} step={1} unit="projects" format={(v) => String(v)} onChange={(v) => set({ N: v })} />
          <StrictSliderField name="ρ" message={range(0, 0.5)} label="Pairwise correlation ρ" value={st.rho} min={0} max={0.5} step={0.005} format={(v) => fmt(v, 3)} onChange={(v) => set({ rho: v })} />
          <StrictSliderField name="p" message={range(0.01, 0.5)} label="Success probability p" value={st.p} min={0.01} max={0.5} step={0.005} format={(v) => fmt(v, 3)} onChange={(v) => set({ p: v })} />
          <StrictSliderField name="c" message={range(0.5, 5)} label="Annual revenue c (billion dollars per year)" value={st.c} min={0.5} max={5} step={0.1} format={(v) => fmt(v, 1)} onChange={(v) => set({ c: v })} />
          <StrictSliderField name="L" message={range(1, 10)} label="Revenue years L" value={st.L} min={1} max={10} step={1} unit="years" format={(v) => String(v)} onChange={(v) => set({ L: v })} />
        </ControlGrid>
        <ButtonRow>
          <ResetButton onClick={() => setSt(I141_DEFAULT)} />
          <ActionButton onClick={() => set({ rho: 1 / 21 })}>Set ρ = 1/21</ActionButton>
        </ButtonRow>
      </div>
      <Lines>
        <p role="status">{r.dist.kind === 'binomial' ? 'Number of successes: independent (binomial).' : `Number of successes: beta-binomial with a = ${fmt(r.dist.a ?? 0, 3)}, b = ${fmt(r.dist.b ?? 0, 3)}.`}</p>
        {r.hopeless ? <p role="status">Capital cannot be returned even if every project succeeds (K* = {r.Kstar} &gt; N = {d.N}); the chance of a loss is 100%.</p> : null}
        {d.N === 1 ? <p role="status">N = 1: correlation has no effect (f = 1).</p> : null}
        {negative ? <p role="status">The expected annual return g is negative here, so every Sharpe ratio is negative.</p> : null}
      </Lines>
      <div className="mt-3" aria-live="polite">
        <StatGrid cols={3}>
          <Stat label="PV at year 10 (billion dollars)" value={fmt(proj.pv, 3)} />
          <Stat label="Multiple M = PV/C" value={fmt(proj.M, 3)} />
          <Stat label="Annual mean g" value={pct(proj.g, 2)} />
          <Stat label="Single-project annual risk s" value={pct(proj.s, 1)} />
          <Stat label="Single-project Sharpe S₁" value={fmt(proj.S1, 4)} />
          <Stat label="Pool risk s_N" value={pct(r.sN, 2)} />
          <Stat label="Pool Sharpe S_N" value={fmt(r.SN, 4)} />
          <Stat label="Ceiling S₁/√ρ" value={r.ceiling === null ? 'none' : fmt(r.ceiling, 4)} />
          <Stat label="Break-even successes K*" value={String(r.Kstar)} />
          <Stat label="P_loss = P(K < K*)" value={pct(r.pLoss, 2)} emphasis />
        </StatGrid>
      </div>
    </Fig>
  )
}

export function Ch14Visual({ id }: { id: string }) {
  switch (id) {
    case 'f14-1':
      return <F141Fig />
    case 'f14-2':
      return <F142Fig />
    case 'i14-1':
      return <I141Fig />
    case 'f14-3':
      return <F143Fig />
    default:
      return null
  }
}
