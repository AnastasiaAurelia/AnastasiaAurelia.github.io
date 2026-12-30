import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, Toggle, niceTicks } from '@/components/long-form/chart-kit'
import { InlineMath } from '@/components/portable-text/math'
import { ActionButton, LegendItem, Plane, StrictSliderField, WidthBox, fmt, usePlane } from '@/components/library/viz-kit'
import { ChartPlot, HaloText } from '@/components/library/prob-kit'
import { contourSegments, segmentsPath } from '@/components/library/contour'
import { RejectSlider } from '../uc06/guard'
import { ColourBar } from './ch03'
import { Fig, Lines, MarkerSwatch, Panel, PanelGrid } from './shared'
import { Area, ClipBox, HRule, Trace, VRule, sample } from './chart'
import {
  F51_PATHS,
  F51_SEED,
  F51_STEPS,
  F52_FLOOR,
  F52_PATHS,
  F52_ROUNDS,
  F52_SEED,
  F53_LEVELS,
  F53_P,
  I51_DEFAULT,
  RATINGS,
  RATING_P,
  analyzeRuin,
  cumulativeDefault,
  driftRange,
  driftStats,
  f53Surface,
  fairWalks,
  fmtProbSig,
  multiplicativeWalks,
  probAhead,
  threeValuedWalks,
  wealthMedian,
  wealthQuantile,
} from './math-ch05'

const mix = (series: string, pctSeries: number) => `color-mix(in srgb, var(--${series}) ${pctSeries}%, var(--color-ink-muted))`
const PATH_COLOURS = ['lib-c1', 'lib-c2', 'lib-c3', 'lib-c4'].map((s) => mix(s, 55))
const minus = (s: string) => s.replace('-', '−')

/* ───────────── f5-1 ───────────── */

function F51() {
  const paths = useMemo(() => fairWalks(F51_SEED, F51_PATHS, F51_STEPS), [])
  const ns = useMemo(() => Array.from({ length: 201 }, (_, i) => (i * F51_STEPS) / 200), [])
  const band = (k: number, sign: 1 | -1) => ns.map((n) => [n, sign * k * Math.sqrt(n)] as [number, number])
  const series = ['lib-c1', 'lib-c2', 'lib-c3'] as const
  return (
    <Fig
      id="f5-1"
      number="5.1"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="A fair random walk spreads out like the square root of time."
      note={<>Ten paths of a fair ±1 walk over 1,000 steps, with the curves <InlineMath latex="\pm\sqrt n" />, <InlineMath latex="\pm 2\sqrt n" /> and <InlineMath latex="\pm 3\sqrt n" />. The mean stays at 0 while the spread grows like the square root of the number of steps, so the bands are sideways parabolas; by the central limit theorem about 95% of paths are inside <InlineMath latex="\pm 2\sqrt n" /> at any fixed time.</>}
    >
      <ChartPlot
        x={[0, F51_STEPS]}
        y={[-100, 100]}
        xTicks={[0, 200, 400, 600, 800, 1000]}
        yTicks={[-100, -50, 0, 50, 100]}
        xLabel="Step index n"
        yLabel="S_n = X_1 + … + X_n"
        padRight={16}
        label="Ten simulated paths of a fair plus-or-minus-one random walk for 1000 steps, with dashed curves at plus and minus 1, 2 and 3 standard deviations (square root of n, twice and three times it), the mean line at 0, and an inset showing the first 100 steps of one path"
        height={(w) => Math.min(440, Math.max(300, w * 0.7))}
      >
        {(c) => {
          const iw = c.box.r - c.box.l
          const ih = c.box.b - c.box.t
          const ix = c.box.l + 8
          const iy = c.box.t + 6
          const insetW = Math.max(84, iw * 0.3)
          const insetH = Math.min(ih * 0.3, 110)
          const insetPath = paths[0].slice(0, 101)
          const d = insetPath.map((v, n) => `${n === 0 ? 'M' : 'L'}${(ix + (n / 100) * insetW).toFixed(1)},${(iy + insetH / 2 - (v / 25) * (insetH / 2)).toFixed(1)}`).join('')
          return (
            <g>
              <ClipBox c={c}>
                {paths.map((p, j) => (
                  <Trace key={j} pts={p.map((v, n) => [n, v] as [number, number])} c={c} colour={PATH_COLOURS[j % 4]} width={1} opacity={0.7} />
                ))}
                {[1, 2, 3].map((k) => (
                  <g key={k}>
                    <Trace pts={band(k, 1)} c={c} series={series[k - 1]} width={1.75} dashed />
                    <Trace pts={band(k, -1)} c={c} series={series[k - 1]} width={1.75} dashed />
                  </g>
                ))}
              </ClipBox>
              <HRule c={c} y={0} series="muted" dashed={false} width={1} />
              {[1, 2, 3].map((k) => (
                <HaloText key={k} x={c.box.r - 4} y={c.sy(k * Math.sqrt(F51_STEPS)) - 5} anchor="end" size={11} series={series[k - 1]}>±{k} SD</HaloText>
              ))}
              <HaloText x={c.sx(520)} y={c.sy(0) + 14} size={11} series="muted">mean E[S_n] = 0</HaloText>
              <rect x={ix} y={iy} width={insetW} height={insetH} style={{ fill: 'var(--color-paper)', stroke: 'var(--color-line-strong, var(--color-ink-muted))' }} strokeWidth={1} />
              <line x1={ix} x2={ix + insetW} y1={iy + insetH / 2} y2={iy + insetH / 2} className="stroke-line" strokeWidth={1} />
              <path d={d} className="fill-none" style={{ stroke: PATH_COLOURS[0] }} strokeWidth={1.25} />
              <text x={ix + insetW - 4} y={iy + insetH - 5} textAnchor="end" className="fill-ink-muted text-[11px]">n ≤ 100</text>
            </g>
          )
        }}
      </ChartPlot>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">±1 SD = ±√n (31.6 at n = 1000)</LegendItem>
        <LegendItem series="lib-c2">±2 SD = ±2√n (63.2 at n = 1000)</LegendItem>
        <LegendItem series="lib-c3">±3 SD = ±3√n (94.9 at n = 1000)</LegendItem>
        <li>Inset (top left): the first 100 steps of path 1 on the axis [−25, 25], so the individual ±1 steps are visible.</li>
      </ul>
    </Fig>
  )
}

/* ───────────── i5-1 ───────────── */

interface DriftState {
  p: number
  q: number
  N: number
  paths: number
  seed: number
  /** Last (p, q) with p + q ≤ 1: the picture kept when the current pair is invalid. */
  held: { p: number; q: number }
}
const I51_START: DriftState = { ...I51_DEFAULT, held: { p: I51_DEFAULT.p, q: I51_DEFAULT.q } }

function I51() {
  const [st, setSt] = useState<DriftState>(I51_START)
  const set = (patch: Partial<DriftState>) =>
    setSt((s) => {
      const n = { ...s, ...patch }
      return { ...n, held: n.p + n.q <= 1 + 1e-9 ? { p: n.p, q: n.q } : s.held }
    })
  const invalid = st.p + st.q > 1 + 1e-9
  const eff = invalid ? st.held : { p: st.p, q: st.q }
  const stats = useMemo(() => driftStats(eff.p, eff.q, st.N), [eff.p, eff.q, st.N])
  const sigma = Math.sqrt(stats.var)
  const walks = useMemo(() => threeValuedWalks(eff.p, eff.q, st.N, st.paths, st.seed), [eff.p, eff.q, st.N, st.paths, st.seed])
  const range = useMemo(() => driftRange(stats.mu, sigma, st.N), [stats.mu, sigma, st.N])
  const stride = Math.max(1, Math.ceil(st.N / 800))
  const drawn = useMemo(() => walks.map((w) => w.filter((_, i) => i % stride === 0 || i === st.N).map((v, k, arr) => [k === arr.length - 1 ? st.N : k * stride, v] as [number, number])), [walks, stride, st.N])
  const grid = useMemo(() => Array.from({ length: 161 }, (_, i) => (i * st.N) / 160), [st.N])
  const upper = grid.map((n) => [n, n * stats.mu + 2 * sigma * Math.sqrt(n)] as [number, number])
  const lower = grid.map((n) => [n, n * stats.mu - 2 * sigma * Math.sqrt(n)] as [number, number])
  const positive = walks.filter((w) => w[st.N] > 0).length / walks.length
  const showCross = stats.kind === 'ok' && stats.crossover <= st.N
  const reset = () => setSt(I51_START)
  const nStar = (() => {
    switch (stats.kind) {
      case 'ok':
        return stats.crossover > st.N ? `${Math.ceil(stats.crossover)} (beyond the plotted horizon)` : String(Math.ceil(stats.crossover))
      case 'noDrift':
        return '∞ (no drift)'
      case 'deterministic':
        return '0'
      default:
        return '—'
    }
  })()
  const pPos = (() => {
    switch (stats.kind) {
      case 'ok':
        return fmt(stats.pPositive ?? 0, 4)
      case 'noDrift':
        return '≈ 0.5 (minus the probability of S_N = 0)'
      case 'deterministic':
        return stats.mu > 0 ? '1' : '0'
      case 'allZero':
        return '0'
      default:
        return '—'
    }
  })()
  return (
    <Fig
      id="i5-1"
      number="5.2"
      kind="Interactive"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="Drift grows like n, noise like the square root of n."
      note={<>Each grey line is one simulated walk; the thick line is the expected position <InlineMath latex="n\mu" /> and the shaded region is <InlineMath latex="n\mu \pm 2\sigma\sqrt n" />. The drift grows in proportion to <InlineMath latex="n" /> but the noise only like <InlineMath latex="\sqrt n" />, so after about <InlineMath latex="4\sigma^2/\mu^2" /> steps the band leaves zero behind and the bias becomes unmistakable.</>}
    >
      <div className={invalid ? 'opacity-40' : undefined}>
        <ChartPlot
          x={[0, st.N]}
          y={range}
          xTicks={niceTicks(0, st.N, 5)}
          yTicks={niceTicks(range[0], range[1], 5)}
          xLabel="Step index n"
          yLabel="S_n"
          label={`Simulated paths of a three-valued random walk with up-probability ${fmt(eff.p, 2)} and down-probability ${fmt(eff.q, 2)} for ${st.N} steps, the mean line n times mu, the shaded band mean plus or minus two sigma root n${showCross ? `, and a dotted vertical line at the crossover n* = ${Math.ceil(stats.crossover)}` : ''}${invalid ? '; the current p and q are invalid, so the previous picture is shown greyed out' : ''}`}
          height={(w) => Math.min(420, Math.max(290, w * 0.62))}
        >
          {(c) => (
            <g>
              <ClipBox c={c}>
                <Area pts={[...upper, ...[...lower].reverse()]} c={c} series="lib-c2" opacity={0.15} />
                {drawn.map((w, j) => (
                  <Trace key={j} pts={w} c={c} series="muted" width={1} opacity={0.5} />
                ))}
                <Trace pts={upper} c={c} series="lib-c2" width={1.75} dashed />
                <Trace pts={lower} c={c} series="lib-c2" width={1.75} dashed />
                <Trace pts={[[0, 0], [st.N, st.N * stats.mu]]} c={c} series="lib-c1" width={3.5} />
                {showCross ? <VRule c={c} x={stats.crossover} series="lib-c3" dashed={false} dotted width={2} /> : null}
              </ClipBox>
              <HRule c={c} y={0} series="muted" dashed={false} width={1} />
              {showCross ? <HaloText x={c.sx(stats.crossover) + 5} y={c.box.t + 14} size={11} series="lib-c3">drift = 2 SD</HaloText> : null}
            </g>
          )}
        </ChartPlot>
      </div>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Mean position nμ (thick)</LegendItem>
        <LegendItem series="lib-c2">nμ ± 2σ√n (dashed, shaded between)</LegendItem>
        {showCross ? <LegendItem series="lib-c3">n* = 4σ²/μ²: the drift equals two standard deviations</LegendItem> : null}
        <li>Grey lines: {st.paths} simulated walks (seed {st.seed}).</li>
      </ul>
      <div className="mt-5">
        <ControlGrid max={2}>
          <StrictSliderField name="p" label="Up-probability p" value={st.p} min={0} max={1} step={0.01} onChange={(v) => set({ p: v })} format={(v) => fmt(v, 2)} />
          <StrictSliderField name="q" label="Down-probability q" value={st.q} min={0} max={1} step={0.01} onChange={(v) => set({ q: v })} format={(v) => fmt(v, 2)} />
          <StrictSliderField name="N" label="Steps N" value={st.N} min={10} max={5000} step={10} onChange={(v) => set({ N: v })} format={(v) => String(v)} />
          <StrictSliderField name="Paths" label="Paths" value={st.paths} min={1} max={50} step={1} onChange={(v) => set({ paths: v })} format={(v) => String(v)} />
          <StrictSliderField name="Seed" label="Seed" value={st.seed} min={1} max={99999} step={1} onChange={(v) => set({ seed: v })} format={(v) => String(v)} />
        </ControlGrid>
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <ActionButton onClick={() => set({ seed: st.seed >= 99999 ? 1 : st.seed + 1 })}>New paths</ActionButton>
          <ResetButton onClick={reset} />
        </div>
      </div>
      <Lines>
        {invalid ? <p role="status" className="font-semibold text-accent">p + q must not exceed 1</p> : null}
        {invalid ? <p>The picture and readouts below are the last valid ones (p = {fmt(st.held.p, 2)}, q = {fmt(st.held.q, 2)}).</p> : null}
        {stats.kind === 'allZero' ? <p role="status" className="font-semibold">All steps are zero: S_n = 0 for every n</p> : null}
        {stats.kind === 'deterministic' ? <p role="status" className="font-semibold">No randomness: S_n = nμ</p> : null}
      </Lines>
      <div className={`mt-3 ${invalid ? 'opacity-60' : ''}`}>
        <StatGrid cols={3}>
          <Stat label="Step mean μ = p − q" value={fmt(stats.mu, 3)} />
          <Stat label="Step variance σ² = p + q − (p − q)²" value={fmt(stats.var, 4)} />
          <Stat label="E[S_N] = Nμ" value={fmt(stats.mean, 2)} />
          <Stat label="SD(S_N) = σ√N" value={fmt(stats.sd, 2)} />
          <Stat label="Crossover n* = 4σ²/μ²" value={nStar} emphasis />
          <Stat label="Normal approx. P(S_N > 0) = Φ(Nμ/(σ√N))" value={pPos} />
          <Stat label="Fraction of drawn paths with S_N > 0" value={fmt(positive, 2)} />
        </StatGrid>
      </div>
    </Fig>
  )
}

/* ───────────── f5-2 ───────────── */

const lg = Math.log10
const sciPlain = (v: number) => minus(v.toExponential(2))

function F52() {
  const paths = useMemo(() => multiplicativeWalks(F52_SEED, F52_PATHS, F52_ROUNDS), [])
  const floorLog = lg(F52_FLOOR)
  const logPts = useMemo(() => paths.map((p) => p.map((v, n) => [n, Math.max(floorLog, lg(v))] as [number, number])), [paths, floorLog])
  const clips = useMemo(() => paths.map((p) => p.findIndex((v) => v < F52_FLOOR)).filter((n) => n >= 0), [paths])
  const median = useMemo(() => sample((n) => lg(wealthMedian(n)), 0, F52_ROUNDS, 100), [])
  const rounds = Array.from({ length: F52_ROUNDS + 1 }, (_, n) => n)
  const q05 = useMemo(() => rounds.map((n) => [n, lg(wealthQuantile(n, 0.05))] as [number, number]), [rounds])
  const q95 = useMemo(() => rounds.map((n) => [n, lg(wealthQuantile(n, 0.95))] as [number, number]), [rounds])
  const best = useMemo(() => paths.reduce((b, p) => (p[F52_ROUNDS] > b[F52_ROUNDS] ? p : b), paths[0]), [paths])
  const ahead = probAhead(F52_ROUNDS)
  return (
    <Fig
      id="f5-2"
      number="5.3"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="A fair multiplicative game keeps its mean at 1 while almost every player is ruined."
      note={<>One hundred players each stake their whole wealth every round on a fair bet that multiplies it by 1.5 or 0.5. The mean wealth stays exactly 1, yet the median collapses towards zero and only about 3% of players are ahead after 50 rounds, because the logarithm of wealth is a random walk with negative drift.</>}
    >
      <ChartPlot
        x={[0, F52_ROUNDS]}
        y={[-6, 3]}
        xTicks={[0, 10, 20, 30, 40, 50]}
        yTicks={[-6, -5, -4, -3, -2, -1, 0, 1, 2, 3]}
        yFormat={(v) => (v < 0 ? `1e${minus(String(v))}` : String(10 ** v))}
        xLabel="Round n"
        yLabel="Wealth M_n (log scale)"
        label={`One hundred simulated wealth paths of the fair multiplicative game with factors 1.5 and 0.5 on a logarithmic axis from 1e−6 to 1000 over 50 rounds, the constant mean line at 1, the median curve 0.75 to the power n over 2 falling to 7.5e−4 at round 50, and dashed 5 percent and 95 percent quantile curves; paths below 1e−6 are held at the axis edge with a downward arrow. After 50 rounds ${fmt(ahead, 4)} of players are at or above 1.`}
        height={(w) => Math.min(460, Math.max(320, w * 0.72))}
      >
        {(c) => (
          <g>
            <ClipBox c={c}>
              {logPts.map((p, j) => (
                <Trace key={j} pts={p} c={c} series="muted" width={1} opacity={0.4} />
              ))}
              <Trace pts={q05} c={c} series="lib-c3" width={1.75} dashed />
              <Trace pts={q95} c={c} series="lib-c3" width={1.75} dashed />
              <Trace pts={median} c={c} series="lib-c2" width={3} />
              <HRule c={c} y={0} series="lib-c1" dashed={false} width={3} />
            </ClipBox>
            {clips.map((n, i) => (
              <path key={i} d={`M${c.sx(n)},${c.box.b - 9}v7m-3.5,-4l3.5,4l3.5,-4`} className="fill-none stroke-ink-muted" strokeWidth={1.25} />
            ))}
            <circle cx={c.sx(F52_ROUNDS)} cy={c.sy(Math.min(3, lg(best[F52_ROUNDS])))} r={4.5} style={{ fill: 'var(--color-ink)', stroke: 'var(--color-paper)' }} strokeWidth={1.5} />
            <HaloText x={c.sx(F52_ROUNDS) - 8} y={c.sy(Math.min(3, lg(best[F52_ROUNDS]))) - 6} anchor="end" size={11}>{`highest: ${fmt(best[F52_ROUNDS], 2)}`}</HaloText>
            <HaloText x={c.sx(1.5)} y={c.sy(0) - 7} size={11} series="lib-c1">E[M_n] = 1</HaloText>
            <HaloText x={c.sx(28)} y={c.sy(lg(wealthMedian(28))) + 20} size={11} series="lib-c2">median = 0.75^(n/2)</HaloText>
            <HaloText x={c.box.r - 4} y={c.box.t + 28} anchor="end" size={12} bold>P(M_50 ≥ 1) = {fmt(ahead, 4)}</HaloText>
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Mean E[M_n] = 1 for every n (thick; the dotted line at 1 is the same line)</LegendItem>
        <LegendItem series="lib-c2">Median 0.75^(n/2): {sciPlain(wealthMedian(F52_ROUNDS))} at n = 50</LegendItem>
        <LegendItem series="lib-c3">Exact 5% and 95% quantiles of 1.5^K 0.5^(n−K) with K ~ Binomial(n, ½) (dashed)</LegendItem>
        <li>Grey lines: 100 simulated players (seed {F52_SEED}). {clips.length} of them fall below 10⁻⁶ before round 50; each is held at the axis edge and marked with a small downward arrow at the round it first drops below.</li>
      </ul>
    </Fig>
  )
}

/* ───────────── f5-3 ───────────── */

const DOMAIN: [number, number] = [1, 30]
const bandColour = (z: number) => {
  const k = F53_LEVELS.filter((l) => l <= z).length
  const t = k / F53_LEVELS.length
  return `color-mix(in srgb, var(--lib-c1) ${(8 + 82 * t).toFixed(1)}%, var(--color-paper))`
}

/** B with z(A, B) = level at the given A (bisection; z increases with B), or null outside [lo, hi]. */
function solveB(A: number, level: number, lo = 1.5, hi = 29.5): number | null {
  if (f53Surface(A, lo) > level || f53Surface(A, hi) < level) return null
  let a = lo
  let b = hi
  for (let i = 0; i < 60; i++) {
    const m = (a + b) / 2
    if (f53Surface(A, m) < level) a = m
    else b = m
  }
  return (a + b) / 2
}

function FilledContours() {
  const { sx, sy } = usePlane()
  const cells = useMemo(() => {
    const n = 58
    const h = (DOMAIN[1] - DOMAIN[0]) / n
    const out: { x: number; y: number; z: number }[] = []
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) out.push({ x: DOMAIN[0] + i * h, y: DOMAIN[0] + j * h, z: f53Surface(DOMAIN[0] + (i + 0.5) * h, DOMAIN[0] + (j + 0.5) * h) })
    return { out, h }
  }, [])
  return (
    <g>
      {cells.out.map((q, i) => (
        <rect key={i} x={sx(q.x)} y={sy(q.y + cells.h)} width={sx(q.x + cells.h) - sx(q.x) + 0.6} height={sy(q.y) - sy(q.y + cells.h) + 0.6} style={{ fill: bandColour(q.z) }} />
      ))}
    </g>
  )
}

function LevelLines() {
  const { sx, sy } = usePlane()
  const lines = useMemo(() => F53_LEVELS.map((lv) => ({ lv, d: segmentsPath(contourSegments(f53Surface, DOMAIN, DOMAIN, 100, 100, lv), (p) => [sx(p[0]), sy(p[1])]) })), [sx, sy])
  return (
    <g className="fill-none">
      {lines.map(({ lv, d }) =>
        lv === 0.5 ? (
          <g key={lv}>
            <path d={d} stroke="var(--color-paper)" strokeWidth={6} strokeLinecap="round" />
            <path d={d} style={{ stroke: 'var(--lib-c1)' }} strokeWidth={3} strokeLinecap="round" />
          </g>
        ) : (
          <path key={lv} d={d} className="stroke-ink" strokeOpacity={0.55} strokeWidth={0.9} strokeLinecap="round" />
        ),
      )}
    </g>
  )
}

function ContourLabels() {
  const { sx, sy } = usePlane()
  const cols = [26, 20, 14, 8]
  const labelled = [0.2, 0.3, 0.4, 0.6, 0.7, 0.8, 0.9, 0.95, 0.99]
  const items = labelled.flatMap((lv, i) => {
    for (let k = 0; k < cols.length; k++) {
      const A = cols[(i + k) % cols.length]
      const B = solveB(A, lv)
      if (B !== null) return [{ lv, A, B }]
    }
    return []
  })
  const half = solveB(16, 0.5)
  const t = (x: number, y: number, s: string, strong?: boolean) => (
    <text key={s + x} x={sx(x)} y={sy(y)} textAnchor="middle" fontSize={11} fontWeight={strong ? 700 : 500} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={3.5} className="fill-ink">
      {s}
    </text>
  )
  return (
    <g>
      {items.map(({ lv, A, B }) => t(A, B, String(lv)))}
      {half !== null ? t(16, half + 1.4, 'fair-odds line (0.5)', true) : null}
    </g>
  )
}

function F53() {
  return (
    <Fig
      id="f5-3"
      number="5.4"
      title="With a 53% edge, the chance of winning grows with both bankrolls."
      note={<>Each point (A, B) gives the probability that a walk with up-probability 0.53 reaches +A before −B. Along the diagonal of equal bankrolls the probability climbs from 0.53 to above 0.97 by A = B = 30; for fixed A, a larger own bankroll B pushes it towards 1.</>}
    >
      <Plane
        x={DOMAIN}
        y={DOMAIN}
        tickStep={5}
        maxHeight={560}
        axisLabels={['A (opponent’s bankroll)', 'B (own bankroll)']}
        label={`Filled contour map of the probability of hitting +A before −B for a walk with up-probability ${F53_P}, over A and B from 1 to 30: it rises from about 0.12 at the bottom right (A = 30, B = 1) to 0.997 at the top left; contour lines at 0.05 steps and 0.96 to 0.99, the 0.5 fair-odds line thick, and a dashed diagonal for equal bankrolls`}
      >
        <FilledContours />
        <LevelLines />
        <DiagonalLine />
        <ContourLabels />
      </Plane>
      <ColourBar label="P(hit +A before −B)" lo="0" mid="0.5" hi="1" from="color-mix(in srgb, var(--lib-c1) 8%, var(--color-paper))" to="color-mix(in srgb, var(--lib-c1) 90%, var(--color-paper))" ariaLabel="Colour scale from light for low probability to dark for probability close to 1" />
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Fair-odds line: the 0.5 contour (thick)</LegendItem>
        <li>Thin lines: contours at 0.05, 0.10, …, 0.95 and 0.96, 0.97, 0.98, 0.99; the labelled ones are 0.2, 0.3, 0.4, 0.6, 0.7, 0.8, 0.9, 0.95 and 0.99 (0.05 and 0.10 lie outside the plotted square, whose lowest value is 0.116 at A = 30, B = 1).</li>
        <li>Dashed diagonal: equal bankrolls A = B.</li>
        <li>Check values: z(1,1) = 0.5300, z(10,10) = 0.7688, z(30,30) = 0.9735, z(10,5) = 0.5408, z(5,10) = 0.8374.</li>
      </ul>
    </Fig>
  )
}

/* The dashed A = B diagonal and its label, inside the Plane. */
function DiagonalLine() {
  const { sx, sy } = usePlane()
  return (
    <g>
      <line x1={sx(1)} y1={sy(1)} x2={sx(30)} y2={sy(30)} className="stroke-ink" strokeWidth={1.25} strokeDasharray="6 5" />
      <text x={sx(24.5)} y={sy(24.5) + 18} textAnchor="start" fontSize={11} fontWeight={600} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={3.5} className="fill-ink">equal bankrolls</text>
    </g>
  )
}

/* ───────────── i5-2 ───────────── */

const I52_DEFAULT = { p: 0.5, A: 5, B: 15, fair: true }
const wholeMsg = 'A and B must be whole numbers ≥ 1'

function I52() {
  const [p, setP] = useState(I52_DEFAULT.p)
  const [A, setA] = useState(I52_DEFAULT.A)
  const [B, setB] = useState(I52_DEFAULT.B)
  const [fair, setFair] = useState(I52_DEFAULT.fair)
  const r = useMemo(() => analyzeRuin(p, A, B), [p, A, B])
  const reset = () => {
    setP(I52_DEFAULT.p)
    setA(I52_DEFAULT.A)
    setB(I52_DEFAULT.B)
    setFair(I52_DEFAULT.fair)
  }
  const reject = (v: number) => (!Number.isInteger(v) || v < 1 ? wholeMsg : v > 100 ? 'A and B can be at most 100' : null)
  const hPts = r.ks.map((k, i) => [k, r.h[i]] as [number, number])
  const fairPts = r.ks.map((k, i) => [k, r.fair[i]] as [number, number])
  const many = r.ks.length > 60
  const barPx = (w: number) => Math.max(1.5, (w / r.ks.length) * 0.7)
  const xTicks = niceTicks(-B, A, 6)
  const h0 = r.win0
  return (
    <Fig
      id="i5-2"
      number="5.5"
      kind="Interactive"
      title="Gambler's ruin: how the chance of winning depends on the starting point, the edge and the barriers."
      note={<>The curve gives, for every starting point between the barriers, the probability of reaching the upper barrier first; the grey dashed line is the fair game. A small edge bends the line into an exponential curve, so over wide barriers the favoured side wins almost surely, and the lower panel shows how long that takes.</>}
    >
      <ChartPlot
        x={[-B, A]}
        y={[0, 1]}
        xTicks={xTicks}
        yTicks={[0, 0.25, 0.5, 0.75, 1]}
        yFormat={(v) => v.toFixed(2)}
        xLabel="Starting position k"
        yLabel="P(hit +A before −B)"
        label={`Probability of reaching +${A} before −${B} as a function of the starting position k from ${-B} to ${A} for p = ${fmt(p, 3)}; from k = 0 it is ${fmtProbSig(r.win0)}`}
        height={(w) => Math.min(380, Math.max(260, w * 0.55))}
      >
        {(c) => (
          <g>
            {fair ? <Trace pts={fairPts} c={c} series="muted" width={1.75} dashed /> : null}
            <Trace pts={hPts} c={c} series="lib-c1" width={2.25} />
            {hPts.map(([k, v]) => (
              <circle key={k} cx={c.sx(k)} cy={c.sy(v)} r={many ? 2 : 3.5} style={{ fill: 'var(--lib-c1)' }} />
            ))}
            <line x1={c.sx(0)} x2={c.sx(0)} y1={c.sy(0)} y2={c.sy(h0)} style={{ stroke: 'var(--lib-c2)' }} strokeWidth={1.5} strokeDasharray="2 4" strokeLinecap="round" />
            <circle cx={c.sx(0)} cy={c.sy(h0)} r={7} style={{ fill: 'var(--lib-c2)', stroke: 'var(--color-paper)' }} strokeWidth={2} />
            <HaloText x={c.sx(0) + 10} y={c.sy(h0) + (h0 > 0.5 ? 18 : -10)} size={11} series="lib-c2">k = 0: {fmtProbSig(h0)}</HaloText>
          </g>
        )}
      </ChartPlot>
      <ChartPlot
        x={[-B, A]}
        y={[0, 1.1 * r.gMax]}
        xTicks={xTicks}
        yTicks={niceTicks(0, 1.1 * r.gMax, 3)}
        xLabel="Starting position k"
        yLabel="Expected steps to finish"
        label={`Expected number of steps until the walk stops, as a function of the starting position, with maximum ${fmt(r.gMax, 1)}; from k = 0 it is ${fmt(r.dur0, 1)}`}
        height={(w) => Math.min(250, Math.max(190, w * 0.38))}
      >
        {(c) => (
          <g>
            {r.ks.map((k, i) => (
              <rect key={k} x={c.sx(k) - barPx(c.box.r - c.box.l) / 2} y={c.sy(r.g[i])} width={barPx(c.box.r - c.box.l)} height={Math.max(0, c.sy(0) - c.sy(r.g[i]))} style={{ fill: 'var(--lib-c3)', fillOpacity: k === 0 ? 1 : 0.6 }} />
            ))}
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">h(k): probability of reaching +A first, from position k</LegendItem>
        <LegendItem series="lib-c2">The starting point k = 0 (larger marker, dotted drop line)</LegendItem>
        <LegendItem series="lib-c3">g(k): expected number of further steps (lower panel)</LegendItem>
        {fair ? <li>Grey dashed: the fair-game line (k + B)/(A + B).</li> : null}
      </ul>
      <div className="mt-5">
        <ControlGrid max={3}>
          <StrictSliderField name="p" label="Probability of winning each bet p" value={p} min={0.3} max={0.7} step={0.005} onChange={setP} format={(v) => fmt(v, 3)} />
          <RejectSlider reject={reject} label="Upper barrier A (opponent's bankroll)" value={A} min={1} max={100} step={1} onChange={setA} format={(v) => String(v)} />
          <RejectSlider reject={reject} label="Lower barrier B (own bankroll)" value={B} min={1} max={100} step={1} onChange={setB} format={(v) => String(v)} />
        </ControlGrid>
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
          <span className="flex items-center gap-2 text-sm text-ink-muted">
            Show fair-game reference
            <Toggle label="Show fair-game reference" options={[{ value: 'on', label: 'On' }, { value: 'off', label: 'Off' }]} value={fair ? 'on' : 'off'} onChange={(v) => setFair(v === 'on')} />
          </span>
          <ResetButton onClick={reset} />
        </div>
      </div>
      <div className="mt-4">
        <StatGrid cols={3}>
          <Stat label="P(reach +A first) = h(0)" value={fmtProbSig(r.win0)} emphasis />
          <Stat label="P(ruin) = 1 − h(0)" value={fmtProbSig(r.lose0)} />
          <Stat label="E[duration] = g(0)" value={fmt(r.dur0, 1)} />
          {r.ratio !== null ? <Stat label="Ratio r = q/p" value={fmt(r.ratio, 4)} /> : null}
          <Stat label="Expected final gain E[S_τ] = A·h(0) − B·(1 − h(0))" value={fmt(r.gain, 2)} />
        </StatGrid>
      </div>
    </Fig>
  )
}

/* ───────────── f5-4 ───────────── */

const NODE_R = 22
type NodeId = 0 | 1 | 2 | 3

function RatingGraph({ width }: { width: number }) {
  const W = Math.max(240, width)
  const H = 330
  const xs = [W * 0.15, W * 0.5, W * 0.85]
  const rowY = 140
  const pos: [number, number][] = [
    [xs[0], rowY],
    [xs[1], rowY],
    [xs[2], rowY],
    [xs[1], 290],
  ]
  const arrowId = 'uc11f54arrow'
  const strokeW = (p: number) => Math.max(1, 0.8 + 5 * p)
  const edges: { from: NodeId; to: NodeId; bend: number }[] = [
    { from: 0, to: 1, bend: 0.3 },
    { from: 1, to: 0, bend: 0.3 },
    { from: 1, to: 2, bend: 0.3 },
    { from: 2, to: 1, bend: 0.3 },
    { from: 0, to: 2, bend: -0.2 },
    { from: 2, to: 0, bend: 0.4 },
    { from: 0, to: 3, bend: 0 },
    { from: 1, to: 3, bend: 0 },
    { from: 2, to: 3, bend: 0 },
  ]
  const curve = (from: NodeId, to: NodeId, bend: number) => {
    const [x1, y1] = pos[from]
    const [x2, y2] = pos[to]
    const dx = x2 - x1
    const dy = y2 - y1
    const len = Math.hypot(dx, dy)
    const ux = dx / len
    const uy = dy / len
    const nx = -uy
    const ny = ux
    const r = NODE_R + 3
    const cx = (x1 + x2) / 2 + nx * bend * len
    const cy = (y1 + y2) / 2 + ny * bend * len
    // trim at the node boundaries along the direction towards the control point
    const dirStart = Math.hypot(cx - x1, cy - y1)
    const dirEnd = Math.hypot(cx - x2, cy - y2)
    const sxp = x1 + ((cx - x1) / dirStart) * r
    const syp = y1 + ((cy - y1) / dirStart) * r
    const exp = x2 + ((cx - x2) / dirEnd) * (r + 4)
    const eyp = y2 + ((cy - y2) / dirEnd) * (r + 4)
    const lx = 0.25 * sxp + 0.5 * cx + 0.25 * exp
    const ly = 0.25 * syp + 0.5 * cy + 0.25 * eyp
    const off = bend === 0 ? 0 : Math.sign(bend) * 9
    return { d: `M${sxp},${syp}Q${cx},${cy} ${exp},${eyp}`, lx: lx + nx * off + (bend === 0 ? 10 * (nx || 1) : 0), ly: ly + ny * off + (bend === 0 ? 0 : 0) }
  }
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Directed graph of the four-state rating chain: nodes IG, HY and CCC in a row and the absorbing default state D below, with an arrow for every nonzero transition probability and self-loops for staying in the same rating" className="block max-w-full select-none">
      <defs>
        <marker id={arrowId} viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" className="fill-ink-muted" />
        </marker>
      </defs>
      <text x={W / 2} y={14} textAnchor="middle" className="fill-ink-muted text-[12px] italic">Illustrative matrix, not S&amp;P data</text>
      {edges.map(({ from, to, bend }) => {
        const p = RATING_P[from][to]
        if (p === 0) return null
        const e = curve(from, to, bend)
        const down = to === 3
        return (
          <g key={`${from}-${to}`}>
            <path d={e.d} className="fill-none stroke-ink-muted" strokeWidth={strokeW(p)} markerEnd={`url(#${arrowId})`} />
            <text x={e.lx + (down && from === 1 ? 14 : 0)} y={e.ly + 4} textAnchor="middle" paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={3.5} className="fill-ink text-[11px]">{p}</text>
          </g>
        )
      })}
      {([0, 1, 2] as NodeId[]).map((i) => {
        const [x, y] = pos[i]
        return (
          <g key={`loop${i}`}>
            <path d={`M${x - 11},${y - NODE_R + 3}C${x - 22},${y - NODE_R - 24} ${x + 22},${y - NODE_R - 24} ${x + 11},${y - NODE_R + 3}`} className="fill-none stroke-ink-muted" strokeWidth={strokeW(RATING_P[i][i])} markerEnd={`url(#${arrowId})`} />
            <text x={x} y={y - NODE_R - 21} textAnchor="middle" paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={3.5} className="fill-ink text-[11px]">{RATING_P[i][i]}</text>
          </g>
        )
      })}
      {pos.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={NODE_R} className="fill-paper" style={i === 3 ? { stroke: 'var(--lib-c4)' } : undefined} strokeWidth={i === 3 ? 2.5 : 1.5} stroke={i === 3 ? undefined : 'var(--color-ink-muted)'} />
          {i === 3 ? <circle cx={x} cy={y} r={NODE_R - 5} className="fill-none" style={{ stroke: 'var(--lib-c4)' }} strokeWidth={1.5} /> : null}
          <text x={x} y={y + 4} textAnchor="middle" className="fill-ink text-[12px] font-semibold">{RATINGS[i]}</text>
        </g>
      ))}
      <text x={pos[3][0] + NODE_R + 8} y={pos[3][1] + 4} className="fill-ink-muted text-[11px]">absorbing (P = 1)</text>
    </svg>
  )
}

function F54() {
  const cum = useMemo(() => cumulativeDefault(10), [])
  const series = ['lib-c1', 'lib-c2', 'lib-c3'] as const
  const shapes = ['circle', 'square', 'triangle'] as const
  return (
    <Fig
      id="f5-4"
      number="5.6"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="In an illustrative rating chain, default probabilities accumulate at very different speeds from different ratings."
      note={<>Left, the four-state chain with default (D) absorbing; right, the probability of having defaulted within n years from each starting rating, read off the D column of the matrix power <InlineMath latex="P^n" />. The numbers are an author-built illustration of the method, not estimates from rating-agency data.</>}
    >
      <PanelGrid>
        <Panel title="(a) Transition probabilities, one year" footer="Arrow thickness grows with the probability; each row of the matrix sums to 1.">
          <WidthBox>{(w) => <RatingGraph width={w} />}</WidthBox>
        </Panel>
        <Panel title="(b) Cumulative default probability">
          <ChartPlot
            x={[0, 10]}
            y={[0, 1]}
            xTicks={[0, 2, 4, 6, 8, 10]}
            yTicks={[0, 0.25, 0.5, 0.75, 1]}
            yFormat={(v) => v.toFixed(2)}
            xLabel="Years n"
            yLabel="Cumulative default probability"
            padRight={46}
            label="Probability of having defaulted within n years, for n from 0 to 10, from the starting ratings IG, HY and CCC: after 10 years 17.0 percent, 42.2 percent and 72.4 percent; the curves rise towards 1"
            height={(w) => Math.min(360, Math.max(260, w * 0.75))}
          >
            {(c) => (
              <g>
                {cum.map((row, i) => (
                  <Trace key={i} pts={row.map((v, n) => [n, v] as [number, number])} c={c} series={series[i]} width={2} />
                ))}
                {cum.map((row, i) =>
                  row.map((v, n) => {
                    const x = c.sx(n)
                    const y = c.sy(v)
                    const fill = { fill: `var(--${series[i]})`, stroke: 'var(--color-paper)' }
                    return shapes[i] === 'circle' ? (
                      <circle key={`${i}-${n}`} cx={x} cy={y} r={3.5} style={fill} strokeWidth={1} />
                    ) : shapes[i] === 'square' ? (
                      <rect key={`${i}-${n}`} x={x - 3.5} y={y - 3.5} width={7} height={7} style={fill} strokeWidth={1} />
                    ) : (
                      <polygon key={`${i}-${n}`} points={`${x},${y - 4.5} ${x + 4},${y + 3} ${x - 4},${y + 3}`} style={fill} strokeWidth={1} />
                    )
                  }),
                )}
                {cum.map((row, i) => (
                  <HaloText key={i} x={c.box.r + 5} y={c.sy(row[10]) + 4} size={11} series={series[i]}>{`${(row[10] * 100).toFixed(1)}%`}</HaloText>
                ))}
              </g>
            )}
          </ChartPlot>
        </Panel>
      </PanelGrid>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <li className="flex items-center gap-2"><MarkerSwatch shape="circle" series="lib-c1" /> Starting from IG (investment grade): 0.5% after 1 year, 17.0% after 10</li>
        <li className="flex items-center gap-2"><MarkerSwatch shape="square" series="lib-c2" /> Starting from HY (high yield): 4.0% after 1 year, 42.2% after 10</li>
        <li className="flex items-center gap-2"><MarkerSwatch shape="triangle" series="lib-c3" /> Starting from CCC: 24.0% after 1 year, 72.4% after 10</li>
      </ul>
    </Fig>
  )
}

/* ───────────── dispatcher ───────────── */

export function Ch05Visual({ id }: { id: string }) {
  switch (id) {
    case 'f5-1':
      return <F51 />
    case 'i5-1':
      return <I51 />
    case 'f5-2':
      return <F52 />
    case 'f5-3':
      return <F53 />
    case 'i5-2':
      return <I52 />
    case 'f5-4':
      return <F54 />
    default:
      return null
  }
}
