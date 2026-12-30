import { useDeferredValue, useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, niceTicks } from '@/components/long-form/chart-kit'
import { InlineMath } from '@/components/portable-text/math'
import { ActionButton, ButtonRow, LegendItem, ParamPlot, Plane, PlaneText, StrictSliderField, fmt, usePlane } from '@/components/library/viz-kit'
import { ChartPlot, HaloText } from '@/components/library/prob-kit'
import { Badge, Fig, Lines, Panel, PanelGrid } from './shared'
import { Area, ClipBox, HRule, Trace, VRule, areaUnder, sample } from './chart'
import { ChartMarker } from './bars'
import { SBar } from './draw'
import {
  F121_TIMES,
  F122,
  F123,
  F124,
  I121_DEFAULT,
  I122_DEFAULT,
  I122_STEPS,
  STEP_KINDS,
  bernoulliCorrected,
  bernoulliExact,
  brownianPath,
  decimate,
  density,
  densityDt,
  driftNumbers,
  driftPaths,
  driftRange,
  f122Path,
  histogram,
  jumpSize,
  latticeSpacing,
  mcProbability,
  normCdf,
  normPdf,
  planarPath,
  rayleighRadius,
  rayleighSurvival,
  sampleMoments,
  simulateWalks,
  theoryMoments,
  zoomed,
  type StepKind,
} from './math-ch12'

const range = (a: number, b: number) => `Allowed range: ${a} to ${b}`
/** Sequential colour ramp from series c1 (p = 0) to c4 (p = 1), built from the design-token variables. */
const ramp = (p: number) => `color-mix(in srgb, var(--lib-c1) ${Math.round((1 - p) * 100)}%, var(--lib-c4) ${Math.round(p * 100)}%)`

/* ───────────── f12-1 ───────────── */

function F121Fig() {
  const grid = useMemo(() => Array.from({ length: 401 }, (_, i) => -10 + (20 * i) / 400), [])
  const curves = useMemo(() => F121_TIMES.map((t) => grid.map((y) => [y, density(y, t)] as [number, number])), [grid])
  const rate = useMemo(() => sample((y) => densityDt(y, 1), -4, 4, 320), [])
  const neg = useMemo(() => areaUnder(sample((y) => densityDt(y, 1), -1, 1, 80)), [])
  const posL = useMemo(() => areaUnder(sample((y) => densityDt(y, 1), -4, -1, 80)), [])
  const posR = useMemo(() => areaUnder(sample((y) => densityDt(y, 1), 1, 4, 80)), [])
  const h = (w: number) => Math.min(340, Math.max(250, w * 0.62))
  return (
    <Fig
      id="f12-1"
      number="12.1"
      evidence="FORMAL MODEL"
      title="As time passes, the Brownian density falls in the middle and rises in the tails."
      note="Left: densities of B(t) for t = 1 to 10 (Lecture 14_3). Right: the rate of change ∂p/∂t at t = 1, negative inside one standard deviation and positive outside. Probability flows from where the density is concave to where it is convex, conserving total area."
    >
      <PanelGrid>
        <Panel title="p(x | t), t = 1, 1.5, …, 10">
          <ChartPlot x={[-10, 10]} y={[0, 0.42]} xTicks={[-10, -5, 0, 5, 10]} yTicks={[0, 0.1, 0.2, 0.3, 0.4]} xLabel="x" yLabel="p(x | t)" height={h} label="Nineteen Brownian transition densities p(x | t) for t from 1 to 10 in steps of 0.5, from a tall narrow bell with peak 0.3989 at t = 1 to a low wide one with peak 0.1262 at t = 10, colour-ramped from series 1 to series 4. Dashed vertical lines mark plus and minus 1 and plus and minus the square root of 10.">
            {(c) => (
              <g>
                {[-1, 1].map((s) => (
                  <VRule key={`a${s}`} c={c} x={s} series="muted" width={1} />
                ))}
                {[-1, 1].map((s) => (
                  <VRule key={`b${s}`} c={c} x={s * Math.sqrt(10)} series="muted" width={1} />
                ))}
                {curves.map((pts, i) => (
                  <Trace key={i} pts={pts} c={c} colour={ramp(i / (curves.length - 1))} width={1.5} />
                ))}
                <HaloText x={c.sx(1) + 3} y={c.box.t + 12} size={11} series="muted">±1 SD (t=1)</HaloText>
                <HaloText x={c.sx(Math.sqrt(10)) + 3} y={c.box.t + 26} size={11} series="muted">±1 SD (t=10)</HaloText>
              </g>
            )}
          </ChartPlot>
          <div className="mt-2 flex items-center gap-2 text-sm text-ink-muted" aria-hidden="true">
            <span>t=1</span>
            <span className="h-2.5 flex-1 rounded-[2px]" style={{ background: 'linear-gradient(to right, var(--lib-c1), var(--lib-c4))' }} />
            <span>t=10</span>
          </div>
        </Panel>
        <Panel title="∂p/∂t at t = 1">
          <ChartPlot x={[-4, 4]} y={[-0.21, 0.1]} xTicks={[-4, -3, -2, -1, 0, 1, 2, 3, 4]} yTicks={[-0.2, -0.1, 0, 0.1]} xLabel="x" yLabel="∂p/∂t" height={h} label="The rate of change of the density at t = 1: negative inside plus and minus 1 with minimum −0.1995 at x = 0, zero at plus and minus 1, and positive outside with maximum 0.0890 at plus and minus the square root of 3.">
            {(c) => (
              <g>
                <Area pts={neg} c={c} series="lib-c3" opacity={0.3} />
                <Area pts={posL} c={c} series="lib-c1" opacity={0.3} />
                <Area pts={posR} c={c} series="lib-c1" opacity={0.3} />
                <HRule c={c} y={0} series="muted" dashed={false} width={1} />
                <Trace pts={rate} c={c} series="lib-c2" width={2.5} />
                {[-1, 1].map((s) => (
                  <ChartMarker key={s} c={c} at={[s, 0]} series="lib-ink" size={4.5} title="Inflection point" />
                ))}
                <HaloText x={c.sx(0)} y={c.sy(-0.1)} anchor="middle" size={11} series="lib-c3" bold>density falling</HaloText>
                <HaloText x={c.sx(2.45)} y={c.sy(0.05)} anchor="middle" size={11} series="lib-c1" bold>rising</HaloText>
                <HaloText x={c.sx(-2.45)} y={c.sy(0.05)} anchor="middle" size={11} series="lib-c1" bold>rising</HaloText>
                <HaloText x={c.sx(1) + 6} y={c.sy(0) - 8} size={11}>inflection points</HaloText>
              </g>
            )}
          </ChartPlot>
        </Panel>
      </PanelGrid>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c2">∂p/∂t = p (x² − t)/(2t²) at t = 1</LegendItem>
        <LegendItem series="lib-c3">Density falling (|x| &lt; 1)</LegendItem>
        <LegendItem series="lib-c1">Density rising (|x| &gt; 1)</LegendItem>
        <li>Each left-panel curve has area 1 over the whole line (the t = 10 curve loses about 0.0016 beyond ±10, so the area over the plotted range is slightly less).</li>
      </ul>
    </Fig>
  )
}

/* ───────────── f12-2 ───────────── */

function stepLine(path: number[]): [number, number][] {
  const n = path.length - 1
  const out: [number, number][] = []
  for (let k = 0; k < n; k++) {
    out.push([k / n, path[k]], [(k + 1) / n, path[k]])
  }
  out.push([1, path[n]])
  return out
}

function WalkPanel({ kind, n, path }: { kind: 'bernoulli' | 'gaussian'; n: number; path: number[] }) {
  const pts = useMemo(() => stepLine(path), [path])
  const env = useMemo(() => sample((t) => 2 * Math.sqrt(t), 0, 1, 80), [])
  const envNeg = env.map(([t, v]) => [t, -v] as [number, number])
  const series = kind === 'bernoulli' ? 'lib-c1' : 'lib-c2'
  const name = kind === 'bernoulli' ? 'Bernoulli' : 'Gaussian'
  return (
    <Panel title={`${name} steps, n = ${n}`} footer={kind === 'bernoulli' ? `Grid spacing 1/√n = ${fmt(jumpSize(n), 3)}` : undefined}>
      <ChartPlot x={[0, 1]} y={[-2.5, 2.5]} xTicks={[0, 0.25, 0.5, 0.75, 1]} yTicks={[-2, -1, 0, 1, 2]} xFormat={(v) => fmt(v, 2)} xLabel="t (steps at t = k/n)" yLabel="B_n(t) = S_k/√n" height={(w) => Math.min(280, Math.max(210, w * 0.62))} label={`Normalised random walk B_n(t) with ${name} steps and n = ${n}, a step function on 0 to 1 staying inside plus and minus 2.5, with dashed plus and minus 2 root t envelopes.`}>
        {(c) => (
          <g>
            <Trace pts={env} c={c} series="muted" width={1.25} dashed />
            <Trace pts={envNeg} c={c} series="muted" width={1.25} dashed />
            <Trace pts={pts} c={c} series={series} width={n > 100 ? 1 : 1.5} />
            <HaloText x={c.sx(0.97)} y={c.sy(2 * Math.sqrt(0.97)) - 5} anchor="end" size={11} series="muted">±2√t</HaloText>
            {kind === 'bernoulli' && n === 10 ? <HaloText x={c.sx(0.03)} y={c.sy(-2.15)} size={11}>every jump = 1/√10</HaloText> : null}
          </g>
        )}
      </ChartPlot>
    </Panel>
  )
}

function F122Fig() {
  const data = useMemo(() => F122.ns.map((n) => ({ n, b: f122Path('bernoulli', n).path, g: f122Path('gaussian', n).path })), [])
  return (
    <Fig
      id="f12-2"
      number="12.2"
      evidence="SYNTHESIS"
      title="Rescaled random walks with Bernoulli and Gaussian steps become indistinguishable."
      note="Normalized random walks B_n(t) = S_floor(nt)/√n for n = 10, 100 and 2000 with ±1 steps (top) and Gaussian steps (bottom), after Lecture 14_4. The step distribution is visible for small n and invisible for large n: the limit is standard Brownian motion either way."
    >
      <div className="space-y-8">
        <PanelGrid cols={3}>
          {data.map((d) => (
            <WalkPanel key={`b${d.n}`} kind="bernoulli" n={d.n} path={d.b} />
          ))}
        </PanelGrid>
        <PanelGrid cols={3}>
          {data.map((d) => (
            <WalkPanel key={`g${d.n}`} kind="gaussian" n={d.n} path={d.g} />
          ))}
        </PanelGrid>
      </div>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Top row: steps ±1 with probability 1/2 (seed 1410 stream)</LegendItem>
        <LegendItem series="lib-c2">Bottom row: steps N(0, 1) (seed 1420 stream)</LegendItem>
        <li>Grey dashed: ±2√t. All panels share the vertical range ±2.5; each column is a different path, not a refinement.</li>
      </ul>
    </Fig>
  )
}

/* ───────────── i12-1 ───────────── */

type I121 = typeof I121_DEFAULT

function I121Fig() {
  const [st, setSt] = useState<I121>(I121_DEFAULT)
  const set = (p: Partial<I121>) => setSt((s) => ({ ...s, ...p }))
  const d = useDeferredValue(st)
  const sim = useMemo(() => simulateWalks(d.kind, d.n, d.M, d.seed), [d.kind, d.n, d.M, d.seed])
  const mom = useMemo(() => sampleMoments(sim.finals), [sim])
  const hist = useMemo(() => histogram(sim.finals, d.kind, d.n), [sim, d.kind, d.n])
  const theory = theoryMoments(d.kind, d.n)
  const phi = normCdf(d.c)
  const exact = d.kind === 'bernoulli' ? bernoulliExact(d.n, d.c) : d.kind === 'gaussian' ? phi : null
  const mc = d.kind === 'uniform' || d.kind === 'skewed' ? mcProbability(sim.finals, d.c) : null
  const corrected = d.kind === 'bernoulli' ? bernoulliCorrected(d.n, d.c) : null
  const stride = Math.max(1, Math.ceil(d.n / 400))
  const paths = useMemo(() => sim.paths.map((p) => p.filter((_, k) => k % stride === 0 || k === d.n).map((v, i, arr) => [i === arr.length - 1 ? 1 : (i * stride) / d.n, v] as [number, number])), [sim, stride, d.n])
  const curve = useMemo(() => sample(normPdf, -4, 4, 200), [])
  const yMax = Math.max(0.45, 1.1 * Math.max(...hist.dens))
  const pending = st !== d
  const exactLabel = d.kind === 'gaussian' ? 'Exact P(B_n(1) ≤ c) (Gaussian sums are exactly normal)' : d.kind === 'bernoulli' ? 'Exact P(B_n(1) ≤ c)' : 'MC estimate of P(B_n(1) ≤ c)'
  const exactValue = exact !== null ? fmt(exact, 4) : mc ? `${fmt(mc.p, 4)} ± ${fmt(mc.se2, 4)}` : '—'
  return (
    <Fig
      id="i12-1"
      number="12.3"
      kind="Interactive"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="Whatever the steps, the rescaled walk at time 1 becomes standard normal."
      note="Each draw simulates M normalized walks with the chosen step law and compares the histogram of B_n(1) with the standard normal density. Means and variances are 0 and 1 for every n; what changes with n is how normal the shape is."
    >
      <div className={pending ? 'opacity-70' : undefined}>
        <div className="space-y-6">
          <Panel title="First 20 paths B_n(t)">
            <ChartPlot x={[0, 1]} y={[-3.5, 3.5]} xTicks={[0, 0.25, 0.5, 0.75, 1]} yTicks={[-3, -2, -1, 0, 1, 2, 3]} xFormat={(v) => fmt(v, 2)} xLabel="t" yLabel="B_n(t)" height={(w) => Math.min(300, Math.max(210, w * 0.46))} label={`The first ${paths.length} simulated normalised walks B_n(t) with ${d.kind} steps and n = ${d.n} steps on 0 to 1.`}>
              {(c) => (
                <ClipBox c={c}>
                  {paths.map((p, i) => (
                    <Trace key={i} pts={p} c={c} series="lib-c1" width={1.25} opacity={0.4} />
                  ))}
                </ClipBox>
              )}
            </ChartPlot>
          </Panel>
          <Panel title={`Histogram of B_n(1) over ${sim.M.toLocaleString('en-US')} walks`}>
            <ChartPlot x={[-4, 4]} y={[0, yMax]} xTicks={[-4, -3, -2, -1, 0, 1, 2, 3, 4]} yTicks={niceTicks(0, yMax, 4)} xLabel="z = B_n(1)" yLabel="density" height={(w) => Math.min(320, Math.max(220, w * 0.52))} label={`Histogram of B_n(1) with bin width ${fmt(hist.width, 3)} compared with the standard normal density; a vertical line marks the threshold c = ${fmt(d.c, 2)}.`}>
              {(c) => (
                <g>
                  <ClipBox c={c}>
                    {hist.centres.map((x, i) => (hist.dens[i] > 0 ? <SBar key={i} c={c} x={x} w={hist.width * 0.94} to={hist.dens[i]} series="lib-c2" opacity={0.75} /> : null))}
                    <Trace pts={curve} c={c} series="lib-c4" width={3.5} />
                  </ClipBox>
                  <VRule c={c} x={d.c} series="lib-c3" dashed={false} width={2} />
                  <HaloText x={c.sx(d.c) + 5} y={c.box.t + 13} size={12} series="lib-c3" bold>c</HaloText>
                </g>
              )}
            </ChartPlot>
          </Panel>
        </div>
      </div>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Simulated paths (first 20)</LegendItem>
        <LegendItem series="lib-c2">Histogram of B_n(1), normalised to a density (bin width {fmt(hist.width, 3)}{d.kind === 'bernoulli' && latticeSpacing(d.n) >= 0.1 ? ', one bin per lattice value' : ''})</LegendItem>
        <LegendItem series="lib-c4">Standard normal density φ(z)</LegendItem>
        <LegendItem series="lib-c3">Threshold c</LegendItem>
      </ul>
      <div className="mt-5">
        <p className="label-mono mb-2 text-ink-muted">Step distribution</p>
        <ButtonRow label="Step distribution">
          {STEP_KINDS.map((k) => (
            <ActionButton key={k.value} onClick={() => set({ kind: k.value as StepKind })} pressed={st.kind === k.value}>
              {k.label}
            </ActionButton>
          ))}
        </ButtonRow>
        <div className="mt-5">
          <ControlGrid max={2}>
            <StrictSliderField name="n" message={range(1, 5000)} label="n (steps)" value={st.n} min={1} max={5000} step={1} format={(v) => String(v)} onChange={(v) => set({ n: v })} />
            <StrictSliderField name="M" message={range(100, 20000)} label="M (number of walks)" value={st.M} min={100} max={20000} step={100} format={(v) => String(v)} onChange={(v) => set({ M: v })} />
            <StrictSliderField name="c" message={range(-3, 3)} label="Threshold c" value={st.c} min={-3} max={3} step={0.05} format={(v) => fmt(v, 2)} onChange={(v) => set({ c: v })} />
            <StrictSliderField name="Seed" message={range(1, 99999)} label="Seed" value={st.seed} min={1} max={99999} step={1} format={(v) => String(v)} onChange={(v) => set({ seed: v })} />
          </ControlGrid>
        </div>
        <ButtonRow>
          <ActionButton onClick={() => set({ seed: st.seed >= 99999 ? 1 : st.seed + 1 })}>New sample</ActionButton>
          <ResetButton onClick={() => setSt(I121_DEFAULT)} />
        </ButtonRow>
      </div>
      <Lines>
        {d.n === 1 ? <p role="status">n = 1: B_1(1) is a single step; the histogram is the step distribution itself.</p> : null}
        {sim.capped ? <p role="status">Showing the first {sim.M.toLocaleString('en-US')} walks (M·n is capped at 5·10⁷ to keep the page responsive).</p> : null}
        {d.kind === 'bernoulli' && corrected === null ? <p role="status">c√n is below −n: the exact probability is 0 and the continuity correction is not defined.</p> : null}
      </Lines>
      <div className="mt-3" aria-live="polite">
        <StatGrid cols={3}>
          <Stat label="Sample mean of B_n(1)" value={fmt(mom.mean, 3)} />
          <Stat label="Sample variance" value={fmt(mom.variance, 3)} />
          <Stat label="Sample E[B_n(1)³]" value={fmt(mom.m3, 3)} sub={`theory m₃/√n = ${fmt(theory.m3, 3)}`} />
          <Stat label="Sample E[B_n(1)⁴]" value={fmt(mom.m4, 3)} sub={`theory 3 + (m₄ − 3)/n = ${fmt(theory.m4, 3)}`} />
          <Stat label={exactLabel} value={exactValue} />
          <Stat label="Normal Φ(c)" value={fmt(phi, 4)} />
          <Stat label="Continuity-corrected" value={corrected === null ? '—' : fmt(corrected, 4)} />
          <Stat label="Lattice spacing 2/√n" value={d.kind === 'bernoulli' ? fmt(latticeSpacing(d.n), 4) : '—'} />
        </StatGrid>
      </div>
    </Fig>
  )
}

/* ───────────── i12-2 ───────────── */

type I122 = typeof I122_DEFAULT

function I122Fig() {
  const [st, setSt] = useState<I122>(I122_DEFAULT)
  const set = (p: Partial<I122>) => setSt((s) => ({ ...s, ...p }))
  const { mu, sigma, T, paths, seed } = st
  const all = useMemo(() => driftPaths(mu, sigma, T, 50, seed), [mu, sigma, T, seed])
  const shown = all.slice(0, paths)
  const num = driftNumbers(mu, sigma, T)
  const [lo, hi] = driftRange(mu, sigma, T)
  const pad = (hi - lo) * 0.04
  const yr: [number, number] = [lo - pad, hi + pad]
  const grid = useMemo(() => Array.from({ length: 161 }, (_, i) => (T * i) / 160), [T])
  const upper = grid.map((t) => [t, mu * t + 2 * sigma * Math.sqrt(t)] as [number, number])
  const lower = grid.map((t) => [t, mu * t - 2 * sigma * Math.sqrt(t)] as [number, number])
  const stride = 5
  const drawn = shown.map((p) => p.filter((_, i) => i % stride === 0).map((v, k) => [(k * stride * T) / I122_STEPS, v] as [number, number]))
  const fracNeg = shown.filter((p) => p[I122_STEPS] < 0).length / shown.length
  const noDrift = Math.abs(mu) < 1e-12
  const drift = noDrift ? 'none' : mu > 0 ? 'pos' : 'neg'
  const t1ok = !noDrift && num.t1 <= T
  const t2ok = !noDrift && num.t2 <= T
  const sdLabel = (k: number) => (mu < 0 ? `drift = −${k} SD` : `drift = ${k} SD`)
  const tText = (t: number) => (noDrift ? '∞ (no drift)' : t > T ? `${fmt(t, 2)} years (beyond the plotted horizon)` : `${fmt(t, 2)} years`)
  const meanDensity = mu * T
  const sd = num.sd
  const dens = (y: number) => Math.exp(-((y - meanDensity) ** 2) / (2 * sd * sd)) / (sd * Math.sqrt(2 * Math.PI))
  const dGrid = useMemo(() => Array.from({ length: 161 }, (_, i) => yr[0] + ((yr[1] - yr[0]) * i) / 160), [yr[0], yr[1]]) // eslint-disable-line react-hooks/exhaustive-deps
  const dPts = dGrid.map((y) => [dens(y), y] as [number, number])
  const dMax = Math.max(...dPts.map((p) => p[0]), 1e-9) * 1.1
  const negPts = dPts.filter((p) => p[1] <= 0)
  const hh = () => 340
  const yTicks = niceTicks(yr[0], yr[1], 6)
  return (
    <Fig
      id="i12-2"
      number="12.4"
      kind="Interactive"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="Drift grows like t, noise like the square root of t."
      note={<>Paths of Brownian motion with drift <InlineMath latex="\mu" /> and volatility <InlineMath latex="\sigma" />, with the mean line <InlineMath latex="\mu t" /> and the band <InlineMath latex="\mu t \pm 2\sigma\sqrt t" />. The band widens like <InlineMath latex="\sqrt t" /> while the mean moves like <InlineMath latex="t" />, so the drift eventually dominates — after <InlineMath latex="4\sigma^2/\mu^2" /> units of time.</>}
    >
      <div className="@container">
        <div className="grid grid-cols-1 gap-6 @min-[34rem]:grid-cols-[minmax(0,1fr)_10rem] @min-[34rem]:gap-2">
          <Panel title="X(t) = μt + σB(t)">
            <ChartPlot x={[0, T]} y={yr} xTicks={niceTicks(0, T, 6)} yTicks={yTicks} xLabel="t (years)" yLabel="X(t)" height={hh} label={`${shown.length} simulated paths of Brownian motion with drift ${fmt(mu, 2)} and volatility ${fmt(sigma, 2)} over ${fmt(T, 2)} years, the mean line, and the band of plus and minus two sigma root t${t2ok ? `; a dotted vertical line at t = ${fmt(num.t2, 2)} where the drift equals two standard deviations` : ''}.`}>
              {(c) => (
                <g>
                  <ClipBox c={c}>
                    <Area pts={[...upper, ...[...lower].reverse()]} c={c} series="lib-c2" opacity={0.14} />
                    {drawn.map((p, i) => (
                      <Trace key={i} pts={p} c={c} series="muted" width={1} opacity={0.5} />
                    ))}
                    <Trace pts={upper} c={c} series="lib-c2" width={1.75} dashed />
                    <Trace pts={lower} c={c} series="lib-c2" width={1.75} dashed />
                    <Trace pts={[[0, 0], [T, mu * T]]} c={c} series="lib-c1" width={3.5} />
                  </ClipBox>
                  <HRule c={c} y={0} series="muted" dashed={false} width={1} />
                  {t1ok ? <VRule c={c} x={num.t1} series="lib-c3" dashed={false} dotted width={1.5} /> : null}
                  {t2ok ? <VRule c={c} x={num.t2} series="lib-c3" dashed={false} dotted width={2.25} /> : null}
                  {t1ok && !t2ok ? <HaloText x={c.sx(num.t1) + 4} y={c.box.t + 14} size={11} series="lib-c3">{sdLabel(1)}</HaloText> : null}
                  {t2ok ? <HaloText x={c.sx(num.t2) + 4} y={c.box.t + 14} size={11} series="lib-c3" bold>{sdLabel(2)}</HaloText> : null}
                  {t1ok && t2ok ? <HaloText x={c.sx(num.t1) - 4} y={c.box.t + 28} anchor="end" size={11} series="lib-c3">{sdLabel(1)}</HaloText> : null}
                </g>
              )}
            </ChartPlot>
          </Panel>
          <Panel title="Density of X(T)">
            <ChartPlot x={[0, dMax]} y={yr} xTicks={[]} yTicks={yTicks} yFormat={() => ''} padRight={6} height={hh} label={`Normal density of X(T) with mean ${fmt(meanDensity, 2)} and standard deviation ${fmt(sd, 4)}, drawn vertically with the area below zero shaded; probability of a negative value ${fmt(num.pNeg, 4)}.`}>
              {(c) => (
                <g>
                  <Area pts={[[0, Math.max(yr[0], negPts[0]?.[1] ?? 0)], ...negPts, [0, 0]]} c={c} series="lib-c4" opacity={0.35} />
                  <Trace pts={dPts} c={c} series="lib-c1" width={2.25} />
                  <HRule c={c} y={0} series="muted" dashed={false} width={1} />
                  <HaloText x={c.box.l + 4} y={c.sy(0) + 14} size={11} series="lib-c4" bold>X(T) &lt; 0</HaloText>
                </g>
              )}
            </ChartPlot>
          </Panel>
        </div>
      </div>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Mean line μt (thick)</LegendItem>
        <LegendItem series="lib-c2">Band μt ± 2σ√t (dashed edges, shaded)</LegendItem>
        <LegendItem series="lib-c3">Dotted vertical lines: t₂* (drift = 2 SD) and t₁* (drift = 1 SD), when inside [0, T]</LegendItem>
        <li>Grey lines: {shown.length} simulated paths (seed {seed}), 1000 exact Gaussian steps each.</li>
      </ul>
      <div className="mt-5">
        <ControlGrid max={2}>
          <StrictSliderField name="μ" message={range(-0.3, 0.3)} label="μ (drift per year)" value={mu} min={-0.3} max={0.3} step={0.01} format={(v) => fmt(v, 2)} onChange={(v) => set({ mu: v })} />
          <StrictSliderField name="σ" message={range(0.01, 0.8)} label="σ (volatility per year)" value={sigma} min={0.01} max={0.8} step={0.01} format={(v) => fmt(v, 2)} onChange={(v) => set({ sigma: v })} />
          <StrictSliderField name="T" message={range(0.25, 50)} label="T (horizon, years)" value={T} min={0.25} max={50} step={0.25} unit="years" format={(v) => fmt(v, 2)} onChange={(v) => set({ T: v })} />
          <StrictSliderField name="Paths" message={range(1, 50)} label="Paths" value={paths} min={1} max={50} step={1} format={(v) => String(v)} onChange={(v) => set({ paths: v })} />
        </ControlGrid>
        <ButtonRow>
          <ActionButton onClick={() => set({ seed: seed + 1 })}>New paths</ActionButton>
          <ResetButton onClick={() => setSt(I122_DEFAULT)} />
        </ButtonRow>
      </div>
      <Lines>
        {drift === 'none' ? <p role="status">μ = 0: no drift, so the crossover times are infinite and their lines are hidden; P(X(T) &lt; 0) = 0.5000.</p> : null}
        {drift === 'neg' ? <p role="status">μ &lt; 0: the crossover is where the mean line falls below −2σ√t (“drift = −2 SD”); P(X(T) &lt; 0) is above one half.</p> : null}
        {!noDrift && num.t2 > T ? <p role="status">t₂* = {fmt(num.t2, 2)} years lies beyond the plotted horizon.</p> : null}
      </Lines>
      <div className="mt-3" aria-live="polite">
        <StatGrid cols={3}>
          <Stat label="E[X(T)] = μT" value={fmt(num.mean, 2)} />
          <Stat label="SD[X(T)] = σ√T" value={fmt(num.sd, 4)} />
          <Stat label="Drift/noise = μ√T/σ" value={fmt(num.ratio, 3)} />
          <Stat label="P(X(T) < 0) = Φ(−μ√T/σ)" value={fmt(num.pNeg, 4)} />
          <Stat label="P(X(T) > 0)" value={fmt(num.pPos, 4)} />
          <Stat label="Drawn paths with X(T) < 0" value={fmt(fracNeg, 2)} />
          <Stat label="t₁* = σ²/μ²" value={tText(num.t1)} />
          <Stat label="t₂* = 4σ²/μ²" value={tText(num.t2)} />
        </StatGrid>
      </div>
    </Fig>
  )
}

/* ───────────── f12-3 ───────────── */

function F123Fig() {
  const data = useMemo(() => {
    const b = brownianPath(F123.steps, F123.seed)
    const w1 = b
    const w2 = zoomed(b, 2)
    const w4 = zoomed(b, 4)
    const maxAbs = Math.max(...[w1, w2, w4].map((w) => w.reduce((m, v) => Math.max(m, Math.abs(v)), 0)))
    return { panels: [decimate(w1), decimate(w2), decimate(w4)], lim: Math.max(2.5, 1.1 * maxAbs) }
  }, [])
  const titles = ['B(s) on [0,1]', '2·B(s/4): first quarter ×4 in time, ×2 in space', '4·B(s/16): first sixteenth ×16 in time, ×4 in space']
  const series = ['lib-c1', 'lib-c2', 'lib-c3'] as const
  const ticks = niceTicks(-data.lim, data.lim, 5)
  return (
    <Fig
      id="f12-3"
      number="12.5"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="Zooming into a Brownian path reveals another Brownian path."
      note="A single simulated path (left) and two zooms of its beginning, rescaled by c² in time and c in space with c = 2 and c = 4. The three pictures are statistically identical, the scaling relation of Problem Set 4."
    >
      <PanelGrid cols={3}>
        {data.panels.map((pts, i) => (
          <Panel key={i} title={titles[i]}>
            <ChartPlot x={[0, 1]} y={[-data.lim, data.lim]} xTicks={[0, 0.5, 1]} yTicks={ticks} xFormat={(v) => fmt(v, 1)} xLabel="s" height={(w) => Math.min(300, Math.max(210, w * 0.8))} label={`${titles[i]}: a Brownian path sampled on [0, 1] with vertical range plus and minus ${fmt(data.lim, 1)}.`}>
              {(c) => (
                <g>
                  {i === 0 ? (
                    <g>
                      <Area pts={[[0, -data.lim], [1 / 4, -data.lim], [1 / 4, data.lim], [0, data.lim]]} c={c} series="lib-c2" opacity={0.15} />
                      <Area pts={[[0, -data.lim], [1 / 16, -data.lim], [1 / 16, data.lim], [0, data.lim]]} c={c} series="lib-c3" opacity={0.3} />
                      <VRule c={c} x={1 / 4} series="lib-c2" width={1.25} />
                      <VRule c={c} x={1 / 16} series="lib-c3" width={1.25} />
                      <HaloText x={c.sx(1 / 4) + 4} y={c.box.t + 13} size={11} series="lib-c2" bold>[0, 1/4]</HaloText>
                      <HaloText x={c.sx(1 / 16) + 4} y={c.box.b - 6} size={11} series="lib-c3" bold>[0, 1/16]</HaloText>
                    </g>
                  ) : null}
                  <HRule c={c} y={0} series="muted" dashed={false} width={1} />
                  <Trace pts={pts} c={c} series={series[i]} width={1.25} />
                </g>
              )}
            </ChartPlot>
          </Panel>
        ))}
      </PanelGrid>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">B(s): one path with 2¹⁶ = 65,536 steps, seed 1923</LegendItem>
        <LegendItem series="lib-c2">2·B(s/4): the window [0, 1/4] (shaded in the left panel), stretched ×4 in time and ×2 in space</LegendItem>
        <LegendItem series="lib-c3">4·B(s/16): the window [0, 1/16] (darker shading), stretched ×16 in time and ×4 in space</LegendItem>
      </ul>
    </Fig>
  )
}

/* ───────────── f12-4 ───────────── */

function AccentDot({ at, ring }: { at: [number, number]; ring?: boolean }) {
  const { sx, sy } = usePlane()
  return <circle cx={sx(at[0])} cy={sy(at[1])} r={5.5} style={{ fill: ring ? 'var(--color-paper)' : 'var(--color-accent)', stroke: 'var(--color-accent)' }} strokeWidth={2} />
}

function TimePath({ pts, chunk = 20 }: { pts: [number, number][]; chunk?: number }) {
  const { sx, sy } = usePlane()
  const n = pts.length - 1
  const pieces: { d: string; p: number }[] = []
  for (let a = 0; a < n; a += chunk) {
    const b = Math.min(n, a + chunk)
    let d = ''
    for (let k = a; k <= b; k++) d += `${k === a ? 'M' : 'L'}${sx(pts[k][0]).toFixed(1)},${sy(pts[k][1]).toFixed(1)}`
    pieces.push({ d, p: (a + b) / 2 / n })
  }
  return (
    <g>
      {pieces.map((q, i) => (
        <path key={i} d={q.d} className="fill-none" style={{ stroke: ramp(q.p) }} strokeWidth={1.25} strokeLinejoin="round" />
      ))}
    </g>
  )
}

function F124Fig() {
  const path = useMemo(() => planarPath(), [])
  const t = F124.steps
  const rMed = rayleighRadius(t, 0.5)
  const r90 = rayleighRadius(t, 0.9)
  const end = path[path.length - 1]
  const R = Math.hypot(end[0], end[1])
  const maxR = Math.max(...path.map((p) => Math.max(Math.abs(p[0]), Math.abs(p[1]))))
  const L = maxR > 110 ? Math.ceil(maxR / 10) * 10 : 110
  const surv = useMemo(() => sample((r) => rayleighSurvival(r, t), 0, 150, 150), [t])
  return (
    <Fig
      id="f12-4"
      number="12.6"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="A two-dimensional Brownian path has no preferred direction."
      note="One two-dimensional Brownian path of 2,000 Gaussian steps, coloured by time, with the circles that contain the endpoint with probability 1/2 and 9/10. Any single path can end anywhere, but the distance from the start grows like the square root of time and no direction is favoured."
    >
      <div className="@container">
        <div className="grid grid-cols-1 gap-6 @min-[44rem]:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] @min-[44rem]:items-start">
          <div>
            <Plane x={[-L, L]} y={[-L, L]} tickStep={L > 110 ? 50 : 20} maxHeight={520} axisLabels={['X1', 'X2']} label={`A two-dimensional Brownian path of 2000 Gaussian steps from the origin, coloured by time, ending at distance ${fmt(R, 1)}. Dashed circles of radius ${fmt(rMed, 1)} (median) and ${fmt(r90, 1)} (90 percent) are centred at the origin.`}>
              <ParamPlot p={(a) => [rMed * Math.cos(a), rMed * Math.sin(a)]} t={[0, 2 * Math.PI]} muted dashed width={1.5} samples={120} />
              <ParamPlot p={(a) => [r90 * Math.cos(a), r90 * Math.sin(a)]} t={[0, 2 * Math.PI]} muted dashed width={1.5} samples={120} />
              <TimePath pts={path} />
              <AccentDot at={[0, 0]} />
              <AccentDot at={end} ring />
              <PlaneText at={[rMed * Math.SQRT1_2, rMed * Math.SQRT1_2]} offset={[6, -4]} className="fill-ink text-[12px]">median radius {fmt(rMed, 1)}</PlaneText>
              <PlaneText at={[-r90 * Math.SQRT1_2, -r90 * Math.SQRT1_2]} anchor="start" offset={[-4, 16]} className="fill-ink text-[12px]">90% radius {fmt(r90, 1)}</PlaneText>
            </Plane>
            <div className="mt-2 flex items-center gap-2 text-sm text-ink-muted" aria-hidden="true">
              <span>t = 0</span>
              <span className="h-2.5 flex-1 rounded-[2px]" style={{ background: 'linear-gradient(to right, var(--lib-c1), var(--lib-c4))' }} />
              <span>t = 2000</span>
            </div>
          </div>
          <Panel title="P(R(2000) > r) = e^(−r²/4000)">
            <ChartPlot x={[0, 150]} y={[0, 1]} xTicks={[0, 50, 100, 150]} yTicks={[0, 0.25, 0.5, 0.75, 1]} xLabel="distance r" yLabel="survival probability" height={() => 250} label={`Rayleigh survival curve exp(−r squared over 4000) for r from 0 to 150, with the endpoint distance ${fmt(R, 1)} of the drawn path marked at probability ${fmt(rayleighSurvival(R, t), 3)}.`}>
              {(c) => (
                <g>
                  <Trace pts={surv} c={c} series="lib-c1" width={2.5} />
                  <VRule c={c} x={R} y1={rayleighSurvival(R, t)} series="lib-c3" dashed dotted={false} width={1.25} />
                  <ChartMarker c={c} at={[R, rayleighSurvival(R, t)]} series="lib-c3" size={5.5} title={`R(2000) = ${fmt(R, 1)}`} />
                  <HaloText x={c.sx(R) + 8} y={c.sy(rayleighSurvival(R, t)) - 8} size={11} series="lib-c3" bold>R(2000) = {fmt(R, 1)}</HaloText>
                </g>
              )}
            </ChartPlot>
          </Panel>
        </div>
      </div>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Path coloured by time from start (series 1) to end (series 4). Filled accent dot: start; hollow accent dot: end, at distance {fmt(R, 1)}</LegendItem>
        <li>Dashed circles: radius √(2·2000·ln 2) = {fmt(rMed, 1)} contains the endpoint with probability 1/2; √(2·2000·ln 10) = {fmt(r90, 1)} with probability 9/10.</li>
        {Math.abs(R) > r90 ? <li><Badge>this path ends outside the 90% circle (it happens 1 time in 10)</Badge></li> : null}
      </ul>
    </Fig>
  )
}

export function Ch12Visual({ id }: { id: string }) {
  switch (id) {
    case 'f12-1':
      return <F121Fig />
    case 'f12-2':
      return <F122Fig />
    case 'i12-1':
      return <I121Fig />
    case 'i12-2':
      return <I122Fig />
    case 'f12-3':
      return <F123Fig />
    case 'f12-4':
      return <F124Fig />
    default:
      return null
  }
}
