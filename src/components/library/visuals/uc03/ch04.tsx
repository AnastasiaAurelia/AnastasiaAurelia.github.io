import { useMemo, useState } from 'react'
import { ControlGrid, Legend, ResetButton, SliderField, Stat, StatGrid, lineSwatch } from '@/components/long-form/chart-kit'
import { ActionButton, ButtonRow, DragPoint, Plane, PlaneText, PolyLine, Segment } from '@/components/library/viz-kit'
import { ChartPlot } from '@/components/library/prob-kit'
import { Area, BoxClip, CheckField, ChoiceRow, Curve, Fig, HaloText, Hint, LogSliderField, Panel, PanelGrid, STROKE, SW, STROKE_MUTED, Status, Tag, VLine, fx, sample, seriesColour, useSvgId } from './shared'
import {
  ALPHAS,
  F41_LEVELS,
  F42,
  F43_POINTS,
  I41_DEFAULT,
  I41_SHOWN,
  METHODS,
  METHOD_NAMES,
  coverageGrid,
  degenerateProb,
  drawInterval,
  exactCoverage,
  expCdf1,
  expectedLength,
  f42Roots,
  f44Example,
  interval,
  limitingCoverageJ1,
  minOverGrid,
  normCdf,
  normPdf,
  pivotCdf,
  quantile,
  sampleKs,
  type Method,
} from './math-ch04'

const boxSw = (i: number) => <span className={`block h-3 w-5 rounded-[2px] ${SW[i]}`} />
const SERIES = ['lib-c1', 'lib-c2', 'lib-c3', 'lib-c4'] as const
const METHOD_SERIES: Record<Method, (typeof SERIES)[number]> = { J1: 'lib-c1', J2: 'lib-c2', J3: 'lib-c3', JH: 'lib-c4' }
const METHOD_SW: Record<Method, number> = { J1: 0, J2: 1, J3: 2, JH: 3 }
const METHOD_LABEL: Record<Method, string> = { J1: 'Conservative J₁', J2: 'Solve for p J₂', J3: 'Plug-in J₃', JH: 'Hoeffding J_H' }
const f4 = (v: number) => (Number.isFinite(v) ? v.toFixed(4) : '—')
const f3 = (v: number) => (Number.isFinite(v) ? v.toFixed(3) : '—')
const tenths = [0, 0.2, 0.4, 0.6, 0.8, 1]
const alphaLabel = (a: number) => a.toFixed(2)
/** Coverage text: values that would round up to 1.0000 carry a tooltip. */
function CovText({ v }: { v: number }) {
  if (v > 0.99995) return <span title="rounded; not exactly 1">1.0000</span>
  return <>{f4(v)}</>
}

/* ───────────────────────── i4-1 ───────────────────────── */

function I41Fig() {
  const [p, setP] = useState<number>(I41_DEFAULT.p)
  const [n, setN] = useState<number>(I41_DEFAULT.n)
  const [alpha, setAlpha] = useState<number>(I41_DEFAULT.alpha)
  const [method, setMethod] = useState<Method>(I41_DEFAULT.method)
  const [seed, setSeed] = useState<number>(I41_DEFAULT.seed)
  const [drawn, setDrawn] = useState<number>(I41_SHOWN)
  /** Changing p, n, alpha or method clears the tally and redraws 100 samples with the current seed. */
  const fresh = <T,>(set: (v: T) => void) => (v: T) => {
    set(v)
    setDrawn(I41_SHOWN)
  }
  const ks = useMemo(() => sampleKs(n, p, seed, drawn), [n, p, seed, drawn])
  const all = useMemo(() => Array.from(ks, (k) => drawInterval(method, k, n, p, alpha)), [ks, method, n, p, alpha])
  const hits = useMemo(() => all.reduce((s, d) => s + (d.hit ? 1 : 0), 0), [all])
  const recent = all.slice(-I41_SHOWN).reverse()
  const cov = useMemo(() => exactCoverage(method, n, p, alpha), [method, n, p, alpha])
  const q = quantile(alpha)
  const last = all[all.length - 1]
  const frac = drawn > 0 ? hits / drawn : null
  const firstCollapsed = recent.findIndex((d) => d.collapsed)
  const collapsedShown = recent.filter((d) => d.collapsed).length
  const reset = () => {
    setP(I41_DEFAULT.p)
    setN(I41_DEFAULT.n)
    setAlpha(I41_DEFAULT.alpha)
    setMethod(I41_DEFAULT.method)
    setSeed(I41_DEFAULT.seed)
    setDrawn(I41_SHOWN)
  }
  const clip = (v: number) => Math.min(1, Math.max(0, v))
  const row = (r: number) => I41_SHOWN - r
  return (
    <Fig
      id="i4-1"
      number="4.1"
      kind="Interactive"
      title="Many samples, many intervals: what the confidence level counts."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note="Each horizontal segment is the confidence interval computed from one random sample; the vertical line is the true p, which never moves. Red segments miss it. The running fraction of hits estimates the coverage probability, the quantity the level 1 − α promises; a single segment carries no probability once drawn."
    >
      <ControlGrid>
        <SliderField label="True p" value={p} min={0.01} max={0.99} step={0.01} onChange={fresh(setP)} format={(v) => v.toFixed(2)} />
        <LogSliderField label="Sample size n" value={n} min={5} max={2000} onChange={fresh(setN)} />
      </ControlGrid>
      <div className="mt-4 grid grid-cols-1 gap-4">
        <ChoiceRow label="Level 1 − α: α =" value={String(alpha)} options={ALPHAS.map((a) => ({ value: String(a), label: alphaLabel(a) }))} onChange={(v) => fresh(setAlpha)(Number(v))} />
        <ChoiceRow label="Method" value={method} options={METHODS.map((m) => ({ value: m, label: METHOD_NAMES[m] }))} onChange={fresh(setMethod)} />
      </div>
      <ButtonRow>
        <ActionButton onClick={() => setDrawn((d) => d + 1)}>Draw 1</ActionButton>
        <ActionButton onClick={() => setDrawn((d) => d + 100)}>Draw 100 more</ActionButton>
        <ActionButton
          onClick={() => {
            setSeed((s) => s + 1)
            setDrawn(I41_SHOWN)
          }}
        >
          New seed
        </ActionButton>
        <ResetButton onClick={reset} />
      </ButtonRow>
      <div className="mt-4">
        <ChartPlot
          x={[0, 1]}
          y={[-9, 101]}
          xTicks={tenths}
          yTicks={[]}
          xLabel="parameter value"
          height={(w) => Math.min(520, Math.max(380, w * 0.8))}
          label={`The latest ${recent.length} ${METHOD_NAMES[method]} confidence intervals for p, newest on top, with the true p = ${p.toFixed(2)} as a vertical line; ${hits} of ${drawn} intervals drawn so far contain it. A bar at the bottom shows the running fraction of hits with a dashed mark at ${(1 - alpha).toFixed(2)}.`}
        >
          {(c) => (
            <g>
              <VLine c={c} x={p} series="lib-c4" width={2} />
              {recent.map((d, r) => {
                const y = row(r)
                const colour = seriesColour(d.hit ? 'lib-c1' : 'lib-c3')
                return (
                  <g key={r}>
                    {d.collapsed ? null : <line x1={c.sx(clip(d.lo))} x2={c.sx(clip(d.hi))} y1={c.sy(y)} y2={c.sy(y)} style={{ stroke: colour }} strokeWidth={2} strokeLinecap="round" />}
                    <circle cx={c.sx(d.xbar)} cy={c.sy(y)} r={d.collapsed ? 3 : 2} style={{ fill: d.collapsed ? colour : 'var(--lib-c2)' }} />
                  </g>
                )
              })}
              {firstCollapsed >= 0 ? (
                <HaloText x={c.sx(Math.min(0.62, recent[firstCollapsed].xbar + 0.03))} y={c.sy(row(firstCollapsed)) + 4} size={11} series="lib-c3">
                  collapsed to a point
                </HaloText>
              ) : null}
              <rect x={c.sx(0)} y={c.sy(-3)} width={c.sx(1) - c.sx(0)} height={c.sy(-8) - c.sy(-3)} className="fill-none stroke-ink-muted" strokeWidth={1} />
              {frac !== null ? <rect x={c.sx(0)} y={c.sy(-3)} width={Math.max(0, c.sx(frac) - c.sx(0))} height={c.sy(-8) - c.sy(-3)} style={{ fill: 'var(--lib-c1)', fillOpacity: 0.6 }} /> : null}
              <line x1={c.sx(1 - alpha)} x2={c.sx(1 - alpha)} y1={c.sy(-1.5)} y2={c.sy(-9)} className="stroke-ink" strokeWidth={1.75} strokeDasharray="4 3" />
            </g>
          )}
        </ChartPlot>
      </div>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'interval contains p (hit)' },
          { swatch: lineSwatch(STROKE[2]), label: 'interval misses p' },
          { swatch: boxSw(1), label: 'sample proportion K/n' },
          { swatch: lineSwatch(STROKE[3]), label: 'true p' },
          { swatch: lineSwatch('stroke-ink', '4 3'), label: 'nominal level 1 − α (tally bar below)' },
        ]}
      />
      <StatGrid cols={3}>
        <Stat label="Samples drawn" value={String(drawn)} />
        <Stat label="Hits" value={String(hits)} />
        <Stat label="Running hit fraction" value={frac === null ? '-' : frac.toFixed(3)} emphasis />
        <Stat label={`Exact coverage ${method === 'JH' ? '(valid for every n)' : '(asymptotic)'}`} value={<CovText v={cov} />} sub={`${METHOD_NAMES[method]}, n = ${n}, p = ${p.toFixed(2)}, 1 − α = ${(1 - alpha).toFixed(2)}`} />
        <Stat label="Chance of a degenerate plug-in interval" value={f4(degenerateProb(n, p))} sub="(1 − p)ⁿ + pⁿ" />
        <Stat label="Length of the latest interval" value={last ? f4(last.hi - last.lo) : '-'} sub="unclipped" />
      </StatGrid>
      {method === 'J3' && collapsedShown > 0 ? <Status>{collapsedShown} of the {recent.length} intervals shown collapsed to a point (K = 0 or K = n): the plug-in interval has length 0 and misses p.</Status> : null}
      <Hint>
        q = Φ⁻¹(1 − α/2) = {f3(q)}. Segments are clipped to [0, 1] for drawing only; hits are decided on the unclipped interval. The exact coverage is summed over all n + 1 possible values of K.
      </Hint>
    </Fig>
  )
}

/* ───────────────────────── f4-1 ───────────────────────── */

function F41Fig() {
  const hatch = useSvgId()
  const bell = useMemo(() => sample(normPdf, -4, 4, 320), [])
  const region = (q: number) => [[-q, 0] as [number, number], ...sample(normPdf, -q, q, 200), [q, 0] as [number, number]]
  const tail = (a: number, b: number) => [[a, 0] as [number, number], ...sample(normPdf, a, b, 120), [b, 0] as [number, number]]
  const regions = [region(2.576), region(1.96), region(1.645)]
  const opac = [0.12, 0.2, 0.3]
  const labelY = [0.046, 0.03, 0.014]
  const qs = [2.576, 1.96, 1.645]
  const lvl = ['99%', '95%', '90%']
  return (
    <Fig
      id="f4-1"
      number="4.2"
      title="The central region of the standard Gaussian holds probability 1 − α."
      note="The curve is the standard Gaussian density. The shaded central band between −q and q has area 1 − α, and each unshaded tail has area α/2. Every interval of the chapter has half-width proportional to q, so moving from 95% to 99% lengthens it by the factor 2.576/1.960 = 1.31."
    >
      <ChartPlot x={[-4, 4]} y={[0, 0.42]} xTicks={[-4, -3, -2, -1, 0, 1, 2, 3, 4]} yTicks={[0, 0.1, 0.2, 0.3, 0.4]} xLabel="z" yLabel="density" height={(w) => Math.min(380, Math.max(260, w * 0.55))} label="Standard Gaussian density on −4 to 4 with three nested shaded central regions for 90, 95 and 99 percent, bounded by plus and minus 1.645, 1.960 and 2.576; the two tails beyond 1.960 are hatched and each has area 0.025">
        {(c) => (
          <g>
            <defs>
              <pattern id={hatch} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <line x1="0" y1="0" x2="0" y2="6" style={{ stroke: 'var(--lib-c3)' }} strokeWidth="2" />
              </pattern>
            </defs>
            {regions.map((r, i) => (
              <Area key={i} c={c} pts={r} series="lib-c2" opacity={opac[i]} />
            ))}
            {[tail(1.96, 4), tail(-4, -1.96)].map((t, i) => (
              <path key={i} d={t.map(([x, y], j) => `${j ? 'L' : 'M'}${c.sx(x).toFixed(2)},${c.sy(y).toFixed(2)}`).join('') + 'Z'} fill={`url(#${hatch})`} />
            ))}
            <Curve c={c} pts={bell} series="lib-c1" />
            {qs.map((q, i) => (
              <g key={q}>
                {[-q, q].map((x) => (
                  <line key={x} x1={c.sx(x)} x2={c.sx(x)} y1={c.sy(0)} y2={c.sy(labelY[i] + 0.012)} className="stroke-ink" strokeWidth={1.25} />
                ))}
                <Tag c={c} x={q + 0.06} y={labelY[i]} anchor="start" size={11}>±{q.toFixed(q === 1.645 ? 3 : 3)} · {lvl[2 - i]}</Tag>
              </g>
            ))}
            <Tag c={c} x={2.25} y={0.1} anchor="start" series="lib-c3" size={12}>α/2 = 0.025</Tag>
            <Tag c={c} x={-2.25} y={0.1} anchor="end" series="lib-c3" size={12}>α/2 = 0.025</Tag>
          </g>
        )}
      </ChartPlot>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'standard Gaussian density' },
          { swatch: boxSw(1), label: 'central regions 90% ⊂ 95% ⊂ 99%' },
          { swatch: boxSw(2), label: 'tails of the 95% case (hatched)' },
        ]}
      />
      <table className="mt-3 w-full max-w-sm border-collapse text-sm text-ink">
        <caption className="mb-1 text-left text-ink-muted">Cut-offs</caption>
        <thead>
          <tr className="border-b border-line-strong text-left text-ink-muted">
            <th className="py-1 pr-3 font-normal">level</th>
            <th className="py-1 pr-3 font-normal">α</th>
            <th className="py-1 font-normal">q<sub>α/2</sub></th>
          </tr>
        </thead>
        <tbody className="font-mono">
          {F41_LEVELS.map((r) => (
            <tr key={r.level} className="border-b border-line">
              <td className="py-1 pr-3">{r.level}</td>
              <td className="py-1 pr-3">{r.alpha.toFixed(2)}</td>
              <td className="py-1">{r.q.toFixed(3)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-2 text-xs text-ink-faint">Check: 2(1 − Φ(1.645)) = {(2 * (1 - normCdf(1.645))).toFixed(3)}, 2(1 − Φ(1.96)) = {(2 * (1 - normCdf(1.96))).toFixed(3)}, 2(1 − Φ(2.576)) = {(2 * (1 - normCdf(2.576))).toFixed(3)}.</p>
    </Fig>
  )
}

/* ───────────────────────── f4-2 ───────────────────────── */

/** Squared error (x̄ − p)² and the allowed error c p (1 − p) of f4-2. */
const F42_C = f42Roots().c
const A42 = (p: number) => (F42.xbar - p) ** 2
const B42 = (p: number) => F42_C * p * (1 - p)

function F42Fig() {
  const { c: cc, lo, hi } = f42Roots()
  const xb = F42.xbar
  const A = A42
  const B = B42
  const j3 = interval('J3', xb, F42.n, 0.05)
  const j1 = interval('J1', xb, F42.n, 0.05)
  const mid = (lo + hi) / 2
  // Region between the curves for p in [lo, hi]: along the arch B, back along the parabola A.
  const lens = [...sample(B, lo, hi, 120), ...sample(A, hi, lo, 120)]
  const curveA = useMemo(() => sample(A42, 0, 0.45, 300), [])
  const curveB = useMemo(() => sample(B42, 0, 0.45, 300), [])
  const bars: { name: string; lo: number; hi: number; series: (typeof SERIES)[number]; y: number; text: string }[] = [
    { name: 'J₂', lo, hi, series: 'lib-c2', y: 3, text: `J₂ = [${lo.toFixed(4)}, ${hi.toFixed(4)}]` },
    { name: 'J₃', lo: j3[0], hi: j3[1], series: 'lib-c3', y: 2, text: `plug-in J₃ = [${j3[0].toFixed(4)}, ${j3[1].toFixed(4)}]` },
    { name: 'J₁', lo: Math.max(0, j1[0]), hi: j1[1], series: 'lib-c4', y: 1, text: `conservative J₁ = [${fx(j1[0], 3)}, ${j1[1].toFixed(3)}]` },
  ]
  const xr: [number, number] = [-0.02, 0.45]
  const ticks = [0, 0.1, 0.2, 0.3, 0.4]
  return (
    <Fig
      id="f4-2"
      number="4.3"
      title="Solving the quadratic inequality: the interval is where the squared error stays below the allowed squared error."
      note={`The parabola is the squared distance between the data and a candidate value p; the arch is the squared error that the CLT allows at that p. The interval from solving for p consists of the p where the parabola lies under the arch. It extends further to the right of 0.15 than to the left, so its centre, ${mid.toFixed(3)}, lies between 0.15 and 1/2.`}
    >
      <p className="mb-2 text-sm text-ink-muted">Data: n = {F42.n}, x̄ = {xb}, q = {F42.q}, c = q²/n = {cc.toFixed(5)}.</p>
      <ChartPlot x={xr} y={[0, 0.03]} xTicks={ticks} yTicks={[0, 0.01, 0.02, 0.03]} yFormat={(v) => v.toFixed(2)} xLabel="candidate p" yLabel="squared error" height={(w) => Math.min(340, Math.max(250, w * 0.5))} label={`The parabola (0.15 − p) squared and the arch ${cc.toFixed(5)} p (1 − p) for p from 0 to 0.45; they cross at p = ${lo.toFixed(4)} and p = ${hi.toFixed(4)}, and the region where the parabola is below the arch is shaded`}>
        {(c) => (
          <g>
            <Area c={c} pts={lens} series="lib-c2" opacity={0.2} />
            <Curve c={c} pts={curveA} series="lib-c1" />
            <Curve c={c} pts={curveB} series="lib-c2" />
            <VLine c={c} x={xb} dash="5 4" />
            {[lo, hi].map((x) => (
              <circle key={x} cx={c.sx(x)} cy={c.sy(A(x))} r={4.5} className="fill-ink" style={{ stroke: 'var(--color-paper)' }} strokeWidth={1.5} />
            ))}
            <Tag c={c} x={lo - 0.012} y={A(lo) + 0.0035} anchor="end" size={11}>{lo.toFixed(4)}</Tag>
            <Tag c={c} x={hi + 0.012} y={A(hi) + 0.0035} anchor="start" size={11}>{hi.toFixed(4)}</Tag>
            <Tag c={c} x={xb + 0.008} y={0.0285} anchor="start" size={11}>x̄ = 0.15</Tag>
          </g>
        )}
      </ChartPlot>
      <ChartPlot x={xr} y={[0.4, 3.9]} xTicks={ticks} yTicks={[]} xLabel="p" yLabel=" " height={() => 150} label={`Three intervals for p: J2 from ${lo.toFixed(4)} to ${hi.toFixed(4)}, plug-in from ${j3[0].toFixed(4)} to ${j3[1].toFixed(4)}, and the conservative interval from ${j1[0].toFixed(3)} to ${j1[1].toFixed(3)} which extends below 0; the dashed line marks 0.15 and a triangle marks the middle ${mid.toFixed(4)} of J2`}>
        {(c) => (
          <g>
            <VLine c={c} x={xb} dash="5 4" />
            <VLine c={c} x={0} width={1} />
            {bars.map((b) => (
              <g key={b.name}>
                <line x1={c.sx(b.lo)} x2={c.sx(b.hi)} y1={c.sy(b.y)} y2={c.sy(b.y)} style={{ stroke: seriesColour(b.series) }} strokeWidth={6} strokeLinecap="butt" />
                <Tag c={c} x={0.455 - 0.005} y={b.y + 0.42} anchor="end" size={11}>{b.text}</Tag>
              </g>
            ))}
            <polygon points={`${c.sx(-0.003)},${c.sy(1)} ${c.sx(-0.003) + 8},${c.sy(1) - 7} ${c.sx(-0.003) + 8},${c.sy(1) + 7}`} style={{ fill: 'var(--lib-c4)' }} />
            <polygon points={`${c.sx(mid)},${c.sy(3) + 7} ${c.sx(mid) - 6},${c.sy(3) + 17} ${c.sx(mid) + 6},${c.sy(3) + 17}`} className="fill-ink" />
          </g>
        )}
      </ChartPlot>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'squared error (x̄ − p)²' },
          { swatch: lineSwatch(STROKE[1]), label: 'allowed error c p (1 − p)' },
          { swatch: boxSw(1), label: 'J₂ (solve for p)' },
          { swatch: boxSw(2), label: 'J₃ (plug-in)' },
          { swatch: boxSw(3), label: 'J₁ (conservative, clipped at 0)' },
          { swatch: lineSwatch(STROKE_MUTED, '5 4'), label: 'x̄ = 0.15' },
        ]}
      />
      <Hint>The triangle under J₂ marks its midpoint {mid.toFixed(4)}; the arrowhead at the left of J₁ shows that this interval continues below 0 ({fx(j1[0], 3)}).</Hint>
    </Fig>
  )
}

/* ───────────────────────── f4-3 ───────────────────────── */

function F43Fig() {
  const clip = useSvgId()
  const grid = useMemo(() => coverageGrid(40, 0.05), [])
  const mins = useMemo(() => Object.fromEntries(METHODS.map((m) => [m, minOverGrid(grid.cov[m])])) as Record<Method, { value: number; p: number }>, [grid])
  const panels: { m: Method; series: (typeof SERIES)[number] }[] = [
    { m: 'J1', series: 'lib-c1' },
    { m: 'J2', series: 'lib-c1' },
    { m: 'J3', series: 'lib-c1' },
  ]
  return (
    <Fig
      id="f4-3"
      number="4.4"
      title="Exact coverage of the three Bernoulli intervals at n = 40."
      note="Each curve gives the exact probability, at n = 40, that the interval computed from the data contains the true p, plotted against p. The dashed line is the nominal level 0.95. The saw-tooth shape comes from the discreteness of the binomial distribution."
    >
      <PanelGrid cols={3}>
        {panels.map(({ m }) => {
          const pts = grid.ps.map((p, i) => [p, grid.cov[m][i]] as [number, number])
          const marks = F43_POINTS.map((p) => ({ p, v: grid.cov[m][Math.round(p * 1000) - 1] }))
          return (
            <Panel key={m} title={METHOD_LABEL[m]}>
              <ChartPlot x={[0, 1]} y={[0.3, 1]} xTicks={[0, 0.5, 1]} yTicks={[0.3, 0.5, 0.7, 0.9, 1]} yFormat={(v) => v.toFixed(2)} xLabel="p" yLabel="coverage" height={() => 250} label={`Exact coverage of the ${METHOD_NAMES[m]} interval at n = 40 against p, with the dashed nominal level 0.95; minimum ${mins[m].value.toFixed(4)} near p = ${mins[m].p.toFixed(3)} over the grid 0.010 to 0.990`}>
                {(c) => (
                  <g>
                    <BoxClip c={c} id={`${clip}-${m}`} />
                    <line x1={c.box.l} x2={c.box.r} y1={c.sy(0.95)} y2={c.sy(0.95)} style={{ stroke: 'var(--lib-c3)' }} strokeWidth={1.5} strokeDasharray="6 4" />
                    <g clipPath={`url(#${clip}-${m})`}>
                      <Curve c={c} pts={pts} series="lib-c1" width={1.5} />
                    </g>
                    {marks.map(({ p, v }) => (v >= 0.3 ? <circle key={p} cx={c.sx(p)} cy={c.sy(v)} r={4} style={{ fill: 'var(--lib-c2)', stroke: 'var(--color-paper)' }} strokeWidth={1} /> : null))}
                    <circle cx={c.sx(mins[m].p)} cy={c.sy(Math.max(0.3, mins[m].value))} r={5} style={{ fill: 'none', stroke: 'var(--lib-c4)' }} strokeWidth={2.25} />
                    {m === 'J3' ? <HaloText x={c.box.l + 6} y={c.box.b - 8} size={11}>continues to 0 below p ≈ 0.009 and above 0.991</HaloText> : null}
                  </g>
                )}
              </ChartPlot>
              <ul className="mt-2 space-y-0.5 text-sm text-ink-muted">
                {marks.map(({ p, v }) => (
                  <li key={p} className="font-mono">p = {p.toFixed(2)}: {f4(v)}</li>
                ))}
                <li className="font-mono text-ink">min {f4(mins[m].value)} at p = {mins[m].p.toFixed(3)}</li>
              </ul>
            </Panel>
          )
        })}
      </PanelGrid>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'exact coverage C(p)' },
          { swatch: lineSwatch(STROKE[2], '6 4'), label: 'nominal 0.95' },
          { swatch: boxSw(1), label: 'labelled points (listed under each panel)' },
          { swatch: lineSwatch(STROKE[3]), label: 'minimum over the grid 0.010 … 0.990' },
        ]}
      />
      <Hint>The plug-in curve leaves the bottom of the plotted range for p below about 0.009 and above about 0.991 (it continues to 0).</Hint>
    </Fig>
  )
}

/* ───────────────────────── i4-2 ───────────────────────── */

const I42_DEFAULT = { n: 40, alpha: 0.05, p: 0.2 } as const

function I42Fig() {
  const [n, setN] = useState<number>(I42_DEFAULT.n)
  const [alpha, setAlpha] = useState<number>(I42_DEFAULT.alpha)
  const [shown, setShown] = useState<Record<Method, boolean>>({ J1: true, J2: true, J3: true, JH: true })
  const [pRead, setPRead] = useState<number>(I42_DEFAULT.p)
  const [showLen, setShowLen] = useState(false)
  const grid = useMemo(() => coverageGrid(n, alpha), [n, alpha])
  const active = METHODS.filter((m) => shown[m])
  const curves = useMemo(
    () => ({
      cov: Object.fromEntries(METHODS.map((m) => [m, grid.ps.map((p, i) => [p, grid.cov[m][i]] as [number, number])])) as Record<Method, [number, number][]>,
      len: Object.fromEntries(METHODS.map((m) => [m, grid.ps.map((p, i) => [p, grid.len[m][i]] as [number, number])])) as Record<Method, [number, number][]>,
    }),
    [grid],
  )
  const readouts = useMemo(
    () =>
      Object.fromEntries(
        METHODS.map((m) => [m, { cov: exactCoverage(m, n, pRead, alpha), len: expectedLength(m, n, pRead, alpha), min: minOverGrid(grid.cov[m]) }]),
      ) as Record<Method, { cov: number; len: number; min: { value: number; p: number } }>,
    [grid, n, pRead, alpha],
  )
  const lenTop = Math.max(0.05, ...active.flatMap((m) => Array.from(grid.len[m])))
  const lenMax = Math.ceil(lenTop * 20) / 20
  const setRead = (v: number) => setPRead(Math.min(0.999, Math.max(0.001, Math.round(v * 1000) / 1000)))
  const reset = () => {
    setN(I42_DEFAULT.n)
    setAlpha(I42_DEFAULT.alpha)
    setShown({ J1: true, J2: true, J3: true, JH: true })
    setPRead(I42_DEFAULT.p)
    setShowLen(false)
  }
  return (
    <Fig
      id="i4-2"
      number="4.5"
      kind="Interactive"
      title="Coverage and length explorer for Bernoulli confidence intervals."
      note={`Each curve is the exact probability that the chosen interval contains p when the data are ${n} Bernoulli(p) observations. Move n and watch where the curves approach the nominal level; switch on the length panel to see what each guarantee costs.`}
    >
      <ControlGrid>
        <LogSliderField label="Sample size n" value={n} min={5} max={2000} onChange={setN} />
        <SliderField label="Readout point p_read" value={pRead} min={0.001} max={0.999} step={0.001} onChange={setRead} format={(v) => v.toFixed(3)} />
      </ControlGrid>
      <div className="mt-4 grid grid-cols-1 gap-4">
        <ChoiceRow label="Level 1 − α: α =" value={String(alpha)} options={ALPHAS.map((a) => ({ value: String(a), label: alphaLabel(a) }))} onChange={(v) => setAlpha(Number(v))} />
        <div role="group" aria-label="Methods shown" className="flex flex-wrap gap-x-5 gap-y-2">
          {METHODS.map((m) => (
            <CheckField
              key={m}
              checked={shown[m]}
              onChange={(v) => setShown((s) => ({ ...s, [m]: v }))}
              label={
                <span className="inline-flex items-center gap-2">
                  {boxSw(METHOD_SW[m])}
                  {METHOD_LABEL[m]}
                </span>
              }
            />
          ))}
          <CheckField checked={showLen} onChange={setShowLen} label="Show length panel" />
        </div>
      </div>
      <ButtonRow>
        <ResetButton onClick={reset} />
      </ButtonRow>
      {active.length === 0 ? (
        <Status>Select at least one interval</Status>
      ) : (
        <div className="mt-4 space-y-6">
          <Panel title="Exact coverage against p (drag the dot on the axis to move the readout point)">
            <Plane x={[0, 1]} y={[0.3, 1]} equal={false} aspect={0.55} maxHeight={380} tickStep={[0.1, 0.1]} axisLabels={['p', 'coverage']} label={`Exact coverage curves of ${active.map((m) => METHOD_NAMES[m]).join(', ')} for n = ${n} and alpha = ${alpha}, with a dashed line at ${(1 - alpha).toFixed(2)} and a draggable readout cursor at p = ${pRead.toFixed(3)}`}>
              <Segment a={[0, 1 - alpha]} b={[1, 1 - alpha]} className="stroke-ink-muted" dashed />
              {active.map((m) => (
                <PolyLine key={m} pts={curves.cov[m]} series={METHOD_SERIES[m]} width={1.75} />
              ))}
              <Segment a={[pRead, 0.3]} b={[pRead, 1]} className="stroke-ink" dashed width={1.25} />
              <DragPoint at={[pRead, 0.3]} label="Readout point p_read" series="lib-c4" snap={0.001} step={0.001} shiftFactor={10} onChange={([x]) => setRead(x)} />
              <PlaneText at={[0.985, 1 - alpha]} anchor="end" offset={[0, -6]} className="fill-ink-muted text-[11px]">{`1 − α = ${(1 - alpha).toFixed(2)}`}</PlaneText>
            </Plane>
          </Panel>
          {showLen ? (
            <Panel title="Expected length of the interval clipped to [0, 1]">
              <Plane x={[0, 1]} y={[0, lenMax]} equal={false} aspect={0.45} maxHeight={320} tickStep={[0.1, lenMax / 4]} axisLabels={['p', 'length']} label={`Expected clipped length of ${active.map((m) => METHOD_NAMES[m]).join(', ')} against p for n = ${n} and alpha = ${alpha}`}>
                {active.map((m) => (
                  <PolyLine key={m} pts={curves.len[m]} series={METHOD_SERIES[m]} width={1.75} />
                ))}
                <Segment a={[pRead, 0]} b={[pRead, lenMax]} className="stroke-ink" dashed width={1.25} />
              </Plane>
            </Panel>
          ) : null}
        </div>
      )}
      {active.length > 0 ? (
        <div className="@container mt-4">
          <div aria-live="polite" className="grid grid-cols-1 gap-3 @min-[34rem]:grid-cols-2">
            {active.map((m) => {
              const r = readouts[m]
              return (
                <div key={m} className="rounded-sm border border-line-strong px-4 py-3">
                  <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-ink">
                    {boxSw(METHOD_SW[m])}
                    {METHOD_LABEL[m]}
                  </p>
                  <dl className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 text-sm">
                    <dt className="text-ink-muted">coverage at p = {pRead.toFixed(3)}</dt>
                    <dd className="text-right font-mono text-ink"><CovText v={r.cov} /></dd>
                    <dt className="text-ink-muted">expected length (clipped)</dt>
                    <dd className="text-right font-mono text-ink">{f4(r.len)}</dd>
                    <dt className="text-ink-muted">minimum over 0.010 … 0.990</dt>
                    <dd className="text-right font-mono text-ink">{f4(r.min.value)} at {r.min.p.toFixed(3)}</dd>
                    {m === 'J1' ? (
                      <>
                        <dt className="text-ink-muted">limiting coverage</dt>
                        <dd className="text-right font-mono text-ink">{f4(limitingCoverageJ1(pRead, alpha))}</dd>
                      </>
                    ) : null}
                  </dl>
                </div>
              )
            })}
          </div>
        </div>
      ) : null}
      <Hint>Exact sums over k = 0 … n with endpoint tolerance 10⁻¹²; coverage values above 0.99995 are shown as 1.0000 (hover: rounded, not exactly 1). The grid is p = 0.001 … 0.999. Ties for the minimum (symmetry p ↔ 1 − p) report the smaller p.</Hint>
    </Fig>
  )
}

/* ───────────────────────── f4-4 ───────────────────────── */

function F44Fig() {
  const t0 = Math.log(20)
  const c5 = useMemo(() => sample((t) => pivotCdf(5, t), 0, 5, 200), [])
  const c20 = useMemo(() => sample((t) => pivotCdf(20, t), 0, 5, 200), [])
  const lim = useMemo(() => sample(expCdf1, 0, 5, 200), [])
  const heights = [
    { v: pivotCdf(5, t0), text: '0.990', series: 'lib-c1' as const },
    { v: pivotCdf(20, t0), text: '0.961', series: 'lib-c2' as const },
    { v: expCdf1(t0), text: '0.950', series: 'lib-c3' as const },
  ]
  const ex = f44Example()
  return (
    <Fig
      id="f4-4"
      number="4.6"
      title="The rescaled shortfall of the sample maximum has an exact cdf that lies above its exponential limit."
      note="The curves are the cdf of n(1 − Mₙ/θ) for n = 5 and n = 20 and its exponential limit; none depends on θ. At t = log 20 the limit equals 0.95 while the exact cdfs are higher, so the asymptotic interval over-covers at every n. The inset shows the two intervals of Worked example 4.8, both lying entirely above the maximum 7.8."
    >
      <ChartPlot x={[0, 5]} y={[0, 1]} xTicks={[0, 1, 2, 3, 4, 5]} yTicks={[0, 0.25, 0.5, 0.75, 1]} xLabel="t" yLabel="cdf" height={(w) => Math.min(380, Math.max(260, w * 0.55))} label={`Cdfs of n(1 − M_n/theta) for n = 5 and n = 20 and the limit 1 − e^(−t) on t from 0 to 5; at t = log 20 = ${t0.toFixed(4)} they equal ${heights.map((h) => h.v.toFixed(4)).join(', ')} in that order`}>
        {(c) => (
          <g>
            <VLine c={c} x={t0} />
            <Curve c={c} pts={c5} series="lib-c1" />
            <Curve c={c} pts={c20} series="lib-c2" />
            <Curve c={c} pts={lim} series="lib-c3" dash="6 4" />
            {heights.map((h, i) => (
              <g key={h.text}>
                <line x1={c.sx(t0) - 7} x2={c.sx(t0) + 7} y1={c.sy(h.v)} y2={c.sy(h.v)} style={{ stroke: seriesColour(h.series) }} strokeWidth={2.5} />
                <HaloText x={c.sx(t0) + 12} y={c.sy(h.v) + [-6, 4, 16][i]} size={11} series={h.series}>{h.text}</HaloText>
              </g>
            ))}
            <HaloText x={c.sx(t0) - 6} y={c.box.t + 14} anchor="end" size={11}>t = log 20 = {t0.toFixed(4)}</HaloText>
          </g>
        )}
      </ChartPlot>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'n = 5' },
          { swatch: lineSwatch(STROKE[1]), label: 'n = 20' },
          { swatch: lineSwatch(STROKE[2], '6 4'), label: 'limit Exp(1)' },
        ]}
      />
      <div className="mt-6">
        <Panel title="Worked example 4.8: n = 25, M₂₅ = 7.8">
          <ChartPlot x={[7.5, 9]} y={[0, 3]} xTicks={[7.5, 7.8, 8, 8.5, 9]} yTicks={[]} xLabel="θ" yLabel=" " height={() => 140} label={`Number line from 7.5 to 9.0 with the asymptotic interval [7.8, ${ex.asymptotic[1].toFixed(3)}], the exact interval [7.8, ${ex.exact[1].toFixed(3)}] and a cross at the unbiased estimate ${ex.unbiased.toFixed(3)}`}>
            {(c) => (
              <g>
                <line x1={c.sx(ex.asymptotic[0])} x2={c.sx(ex.asymptotic[1])} y1={c.sy(2.2)} y2={c.sy(2.2)} style={{ stroke: 'var(--lib-c1)' }} strokeWidth={6} />
                <line x1={c.sx(ex.exact[0])} x2={c.sx(ex.exact[1])} y1={c.sy(1.2)} y2={c.sy(1.2)} style={{ stroke: 'var(--lib-c2)' }} strokeWidth={6} />
                <VLine c={c} x={7.8} dash="3 3" />
                <path d={`M${c.sx(ex.unbiased) - 6},${c.sy(0.55) - 6} l12,12 m0,-12 l-12,12`} style={{ stroke: 'var(--lib-c4)' }} strokeWidth={2.5} fill="none" />
                <HaloText x={c.sx(8.9)} y={c.sy(2.2) - 9} anchor="end" size={11}>asymptotic [7.8, {ex.asymptotic[1].toFixed(3)}]</HaloText>
                <HaloText x={c.sx(8.9)} y={c.sy(1.2) - 9} anchor="end" size={11}>exact [7.8, {ex.exact[1].toFixed(3)}]</HaloText>
                <HaloText x={c.sx(ex.unbiased) + 12} y={c.sy(0.55) + 4} size={11}>unbiased {ex.unbiased.toFixed(3)}</HaloText>
              </g>
            )}
          </ChartPlot>
        </Panel>
      </div>
      <Legend
        items={[
          { swatch: boxSw(0), label: 'asymptotic interval [M, M/(1 − log 20/n)]' },
          { swatch: boxSw(1), label: 'exact interval [M, M/0.05^(1/n)]' },
          { swatch: <span className="text-sm text-ink">✕</span>, label: 'unbiased estimate (n + 1)M/n' },
        ]}
      />
    </Fig>
  )
}

export function Ch04Visual({ id }: { id: string }) {
  switch (id) {
    case 'i4-1':
      return <I41Fig />
    case 'f4-1':
      return <F41Fig />
    case 'f4-2':
      return <F42Fig />
    case 'f4-3':
      return <F43Fig />
    case 'i4-2':
      return <I42Fig />
    case 'f4-4':
      return <F44Fig />
    default:
      return null
  }
}
