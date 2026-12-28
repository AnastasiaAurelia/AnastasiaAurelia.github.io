import { useMemo, useState } from 'react'
import { ControlGrid, Legend, ResetButton, SliderField, Toggle, boxSwatch, lineSwatch, niceTicks } from '@/components/long-form/chart-kit'
import { ActionButton, ButtonRow, FnPlot, LegendItem, Plane, PlaneText, PolyLine, SeriesLine, fmt, type Vec2 } from '@/components/library/viz-kit'
import { ChartPlot, HaloText, seriesColour, type ChartColour } from '@/components/library/prob-kit'
import { Fig2, Hint, Split } from './parts-ch07-09'
import { AreaUnder, Cross, Triangle, VBand, areaPath, f3, f4, pathOf, sampleFn } from './parts-ch10-12'
import { LegendList, Panel, PanelGrid, SeriesDot, Status, useSvgId } from './shared'
import {
  binomPmfArray,
  chebyshevBound,
  densityM,
  densityS,
  densityZ,
  drawPoll,
  expTail,
  f104Compute,
  f105Area,
  F105,
  f105ExactLe21,
  f105Normal,
  F101_CHEB_POINTS,
  F101_MARKOV_POINTS,
  F102_NS,
  F103_NS,
  I101_DEFAULT,
  I102_DEFAULT,
  I102_NS,
  i102Compute,
  markovBound,
  maxDensity,
  maxOutsideBand,
  normCdf,
  normPdf,
  pollCompute,
  pollStrip,
  requiredNChebyshev,
  requiredNClt,
  snapN,
  SUMMANDS,
  twoSidedTail,
  type SummandId,
} from './math-ch10'

const SW = ['bg-[var(--lib-c1)]', 'bg-[var(--lib-c2)]', 'bg-[var(--lib-c3)]', 'bg-[var(--lib-c4)]']
const STROKE = ['stroke-[var(--lib-c1)]', 'stroke-[var(--lib-c2)]', 'stroke-[var(--lib-c3)]', 'stroke-[var(--lib-c4)]']
const SERIES3 = ['lib-c1', 'lib-c2', 'lib-c3'] as const

/* ───────────────────────── f10-1 ───────────────────────── */

function F101() {
  const markovPts = useMemo(() => sampleFn(markovBound, 1, 6, 120), [])
  const chebPts = useMemo(() => sampleFn(chebyshevBound, 1, 5, 120), [])
  const twoPts = useMemo(() => sampleFn(twoSidedTail, 0.5, 5, 200, [1]), [])
  return (
    <Fig2
      id="f10-1"
      number="10.1"
      title="The Markov and Chebyshev bounds compared with exact tail probabilities of an exponential random variable with mean 1."
      note="For an exponential variable with mean 1 and variance 1, the solid curves are exact tail probabilities and the dashed curves are the Markov (left) and Chebyshev (right) bounds. The bounds are always valid, but at a = 5 Markov's 0.2 is thirty times the true 0.0067: universal guarantees are usually loose."
    >
      <PanelGrid>
        <Panel title="Markov: P(X ≥ a) ≤ E[X]/a">
          <Plane x={[0.5, 6]} y={[0, 1.05]} equal={false} aspect={0.8} maxHeight={340} tickStep={[1, 0.2]} axisLabels={['a', 'probability']} label="Markov bound against the exact exponential tail: the dashed bound 1/a stays well above the exact tail e to the minus a at every a from 0.5 to 6">
            <PolyLine pts={[[0.5, 1], [1, 1]]} series="lib-c2" width={1} opacity={0.9} dashed />
            <PlaneText at={[1, 1]} anchor="start" offset={[10, 4]} className="fill-ink-muted text-[12px]">bound ≥ 1: says nothing</PlaneText>
            <FnPlot f={expTail} series="lib-c1" samples={200} />
            <PolyLine pts={markovPts} series="lib-c2" width={2.25} dashed />
            {F101_MARKOV_POINTS.map((a) => (
              <g key={a}>
                <SeriesDot at={[a, expTail(a)]} series="lib-c1" r={4} />
                <PlaneText at={[a, expTail(a)]} anchor="start" offset={[7, -7]} className="fill-ink text-[12px]">{f4(expTail(a))}</PlaneText>
                <SeriesDot at={[a, markovBound(a)]} series="lib-c2" r={4} />
                <PlaneText at={[a, markovBound(a)]} anchor="start" offset={[7, -7]} className="fill-ink text-[12px]">{f4(markovBound(a))}</PlaneText>
              </g>
            ))}
          </Plane>
        </Panel>
        <Panel title="Chebyshev: P(|X − 1| ≥ c) ≤ var(X)/c²">
          <Plane x={[0.5, 5]} y={[0, 1.05]} equal={false} aspect={0.8} maxHeight={340} tickStep={[1, 0.2]} axisLabels={['c', 'probability']} label="Chebyshev bound against the exact two-sided exponential tail: the dashed bound 1/c squared stays above the exact tail, which has a visible kink at c equal to 1">
            <PolyLine pts={[[0.5, 1], [1, 1]]} series="lib-c2" width={1} opacity={0.9} dashed />
            <PlaneText at={[1, 1]} anchor="start" offset={[10, 4]} className="fill-ink-muted text-[12px]">bound ≥ 1: says nothing</PlaneText>
            <PolyLine pts={twoPts} series="lib-c1" width={2.25} />
            <PolyLine pts={chebPts} series="lib-c2" width={2.25} dashed />
            {F101_CHEB_POINTS.map((c) => (
              <g key={c}>
                <SeriesDot at={[c, twoSidedTail(c)]} series="lib-c1" r={4} />
                <PlaneText at={[c, twoSidedTail(c)]} anchor="start" offset={[7, -7]} className="fill-ink text-[12px]">{f4(twoSidedTail(c))}</PlaneText>
                <SeriesDot at={[c, chebyshevBound(c)]} series="lib-c2" r={4} />
                <PlaneText at={[c, chebyshevBound(c)]} anchor="start" offset={[7, -7]} className="fill-ink text-[12px]">{f4(chebyshevBound(c))}</PlaneText>
              </g>
            ))}
          </Plane>
        </Panel>
      </PanelGrid>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'exact' },
          { swatch: lineSwatch(STROKE[1], '5 4'), label: 'bound' },
          { swatch: lineSwatch(STROKE[1], '2 3'), label: 'bound ≥ 1 (clipped at 1, dotted)' },
        ]}
      />
      <Hint>The exact two-sided curve has a sharp corner at c = 1: beyond it the left tail has disappeared because X ≥ 0.</Hint>
    </Fig2>
  )
}

/* ───────────────────────── f10-2 ───────────────────────── */

function F102() {
  return (
    <Fig2
      id="f10-2"
      number="10.2"
      title="Convergence in probability: the density of the maximum of n uniform numbers piles up against 1."
      note="Each curve is the density of the largest of n independent uniform numbers. The grey strip is a band of half-width 0.1 around the limit 1, and each shaded area is the probability of being outside it: 0.81, 0.59 and 0.12 for n = 2, 5, 20. For every band, however narrow, this area tends to zero; that is convergence in probability to 1."
    >
      <Plane x={[0, 1.02]} y={[0, 20.5]} equal={false} aspect={0.62} maxHeight={420} tickStep={[0.1, 5]} axisLabels={['w', 'density of Wₙ']} label="Densities of the maximum of n uniform numbers for n equal 2, 5 and 20, rising towards w equal 1; the grey strip marks the band within 0.1 of the limit 1, and the shaded areas to the left of 0.9 are the probabilities of being outside it">
        <VBand lo={0.9} hi={1} series="muted" opacity={0.16} />
        <PlaneText at={[0.9, 20.5]} anchor="end" offset={[-6, 40]} className="fill-ink-muted text-[12px]">band: within 0.1 of the limit 1</PlaneText>
        {F102_NS.map((n, i) => (
          <g key={n}>
            <AreaUnder f={(w) => maxDensity(n, w)} a={0} b={0.9} series={SERIES3[i]} opacity={0.28} />
            <PolyLine pts={[...sampleFn((w) => maxDensity(n, w), 0, 1, 240), [1, 0]]} series={SERIES3[i]} width={2.25} />
          </g>
        ))}
      </Plane>
      <LegendList>
        {F102_NS.map((n, i) => (
          <LegendItem key={n} series={SERIES3[i]}>
            n = {n}: P(|W<sub>{n}</sub> − 1| ≥ 0.1) = {f4(maxOutsideBand(n, 0.1))} (shaded area left of 0.9)
          </LegendItem>
        ))}
      </LegendList>
    </Fig2>
  )
}

/* ───────────────────────── i10-1 ───────────────────────── */

const bound = (raw: number) => (raw >= 1 ? '1 (no information)' : f4(raw))
const tidyTicks = (lo: number, hi: number, target = 5) => niceTicks(lo, hi, target).filter((t) => t >= lo - 1e-9 && t <= hi + 1e-9)

function I101() {
  const [f, setF] = useState(I101_DEFAULT.f)
  const [n, setN] = useState(I101_DEFAULT.n)
  const [eps, setEps] = useState(I101_DEFAULT.eps)
  const [draws, setDraws] = useState(0)
  const [drawn, setDrawn] = useState<{ key: string; k: number } | null>(null)
  const key = `${f}|${n}|${eps}`
  const pmf = useMemo(() => binomPmfArray(n, f), [n, f])
  const res = useMemo(() => pollCompute(f, n, eps, pmf), [f, n, eps, pmf])
  const strip = useMemo(() => pollStrip(f, eps), [f, eps])
  const marker = drawn && drawn.key === key ? drawn.k : null
  const reset = () => {
    setF(I101_DEFAULT.f)
    setN(I101_DEFAULT.n)
    setEps(I101_DEFAULT.eps)
    setDrawn(null)
  }
  const sd = Math.sqrt((f * (1 - f)) / n)
  const w = Math.max(1.4 * eps, 4.5 * sd)
  const lo = Math.max(0, f - w)
  const hi = Math.min(1, f + w)
  let ymax = 0
  for (let k = 0; k <= n; k++) if (k / n >= lo && k / n <= hi && pmf[k] > ymax) ymax = pmf[k]
  ymax = Math.max(ymax * 1.12, 1e-6)
  const yt = tidyTicks(0, ymax, 4)
  const xt = tidyTicks(lo, hi, 6)
  const inside = (k: number) => k > res.a && k < res.b
  const markerM = marker === null ? null : marker / n
  const markerInside = marker === null ? false : inside(marker)
  const needCheb = requiredNChebyshev(eps)
  const needClt = requiredNClt(eps)

  // log-scale strip: log10 values, drawn only where the value is at least 1e-6 (otherwise the line is broken)
  const LOGMIN = -6
  const stripSeries: { key: 'exact' | 'chebWorst' | 'n1'; series: ChartColour; dash?: string; label: string }[] = [
    { key: 'exact', series: 'lib-c1', label: 'exact E' },
    { key: 'chebWorst', series: 'lib-c2', dash: '6 4', label: 'Chebyshev, worst case' },
    { key: 'n1', series: 'lib-c3', dash: '2 3', label: 'CLT with ½ correction' },
  ]
  return (
    <Fig2
      id="i10-1"
      number="10.3"
      kind="Interactive"
      title="The pollster's problem: exact probability of missing the target band, compared with the Chebyshev bound and the normal approximation."
      note="Bars show the exact distribution of the fraction of yes answers in a poll of n people when the true fraction is f; the grey band is the target f plus or minus ε. The readouts compare the exact probability of landing outside the band with the Chebyshev guarantee and with normal approximations. The guarantee is safe but large; the exact probability falls much faster as n grows."
    >
      <ControlGrid>
        <SliderField label="f (true fraction)" value={f} min={0.05} max={0.95} step={0.05} onChange={(v) => setF(v)} format={(v) => v.toFixed(2)} />
        <SliderField label="n (sample size)" value={n} min={10} max={2000} step={10} onChange={(v) => setN(v)} format={(v) => String(v)} />
        <SliderField label="ε (accuracy)" value={eps} min={0.01} max={0.2} step={0.01} onChange={(v) => setEps(v)} format={(v) => v.toFixed(2)} />
      </ControlGrid>
      <ButtonRow>
        <ActionButton
          onClick={() => {
            const next = draws + 1
            setDraws(next)
            setDrawn({ key, k: drawPoll(n, f, 12345 + 7919 * next) })
          }}
        >
          Draw a poll
        </ActionButton>
        <ResetButton onClick={reset} />
      </ButtonRow>
      <div className="mt-4">
        <Split
          side={
            <dl aria-live="polite" className="space-y-2 text-sm leading-snug">
              {[
                ['exact miss probability E', res.coversAll ? f4(0) : f4(res.exact)],
                ['Chebyshev, true variance', bound(res.chebTrueRaw)],
                ['Chebyshev, worst case', bound(res.chebWorstRaw)],
                ['CLT, no correction N₀', f4(res.n0)],
                ['CLT with ½ correction N₁', f4(res.n1)],
                ['conservative CLT Nw', f4(res.nw)],
                ['n for 95 %, Chebyshev', String(needCheb)],
                ['n for 95 %, CLT', String(needClt)],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-ink-muted">{k}</dt>
                  <dd className="font-mono text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          }
        >
          <ChartPlot
            x={[lo, hi]}
            y={[0, ymax]}
            xTicks={xt}
            yTicks={yt}
            yFormat={(v) => String(Number(v.toFixed(3)))}
            xFormat={(v) => String(Number(v.toFixed(3)))}
            xLabel="fraction M = S/n"
            yLabel="probability"
            height={() => 280}
            label={`Probability of each possible poll result for n equal ${n} and true fraction ${fmt(f, 2)}; the grey band from ${fmt(f - eps, 2)} to ${fmt(f + eps, 2)} marks the target, and bars outside it are drawn in a second colour; the exact probability of landing outside is ${f4(res.exact)}`}
          >
            {({ sx, sy, box }) => {
              const bw = Math.max(1, ((sx(1) - sx(0)) / n) * (n > 300 ? 1.02 : 0.8))
              return (
                <g>
                  <rect x={sx(Math.max(lo, f - eps))} y={box.t} width={Math.max(0, sx(Math.min(hi, f + eps)) - sx(Math.max(lo, f - eps)))} height={box.b - box.t} style={{ fill: 'var(--color-ink-muted)', fillOpacity: 0.14 }} />
                  {pmf.map((v, k) => {
                    const m = k / n
                    if (m < lo - 1 / n || m > hi + 1 / n) return null
                    return <rect key={k} x={sx(m) - bw / 2} y={sy(Math.min(v, ymax))} width={bw} height={Math.max(0, box.b - sy(Math.min(v, ymax)))} style={{ fill: inside(k) ? 'var(--lib-c1)' : 'var(--lib-c2)', fillOpacity: 0.85 }} />
                  })}
                  <line x1={sx(f)} x2={sx(f)} y1={box.t} y2={box.b} style={{ stroke: 'var(--lib-c3)' }} strokeWidth={2} />
                  <HaloText x={sx(f) + 5} y={box.t + 12} series="lib-c3" size={12}>f</HaloText>
                  {markerM !== null && markerM >= lo && markerM <= hi ? <Triangle x={sx(markerM)} y={box.b - 9} series={markerInside ? 'lib-c3' : 'lib-c1'} filled={markerInside} /> : null}
                </g>
              )
            }}
          </ChartPlot>
        </Split>
      </div>
      <Legend
        items={[
          { swatch: boxSwatch(SW[0]), label: 'inside the band' },
          { swatch: boxSwatch(SW[1]), label: 'outside the band (a miss)' },
          { swatch: lineSwatch(STROKE[2]), label: 'true fraction f' },
          { swatch: boxSwatch('bg-ink-muted/30'), label: 'band f ± ε' },
        ]}
      />
      {res.coversAll ? <Status>band covers every possible value: the poll cannot miss, so E = 0 and N₁ = 0</Status> : null}
      {marker !== null ? (
        <p aria-live="polite" className="mt-3 text-sm leading-relaxed text-ink">
          Drawn poll: {marker} yes of {n}, M = {fmt(marker / n, 3)} — {markerInside ? 'inside the band (filled triangle, green)' : 'outside the band (open-centred triangle, red)'}.
        </p>
      ) : null}
      <p className="label-mono mt-5 mb-1 text-ink-muted">Miss probability against n (log scale), current f and ε</p>
      <ChartPlot
        x={[10, 2000]}
        y={[LOGMIN, 0]}
        xTicks={(wd) => (wd < 420 ? [10, 1000, 2000] : [10, 500, 1000, 1500, 2000])}
        yTicks={[-6, -5, -4, -3, -2, -1, 0]}
        yFormat={(v) => (v === 0 ? '1' : `1e${v}`.replace('-', '−'))}
        xLabel="sample size n"
        yLabel="probability"
        height={() => 220}
        label={`Miss probability against sample size from 10 to 2000 on a logarithmic scale: the exact value E, the worst-case Chebyshev bound and the half-corrected normal approximation; the current n equal ${n} is marked`}
      >
        {({ sx, sy }) => (
          <g>
            {stripSeries.map((s) => {
              let d = ''
              let pen = false
              for (const p of strip) {
                const v = p[s.key]
                if (!(v >= 1e-6)) {
                  pen = false
                  continue
                }
                d += `${pen ? 'L' : 'M'}${sx(p.n).toFixed(2)},${sy(Math.log10(v)).toFixed(2)}`
                pen = true
              }
              return <path key={s.key} d={d} fill="none" style={{ stroke: seriesColour(s.series) }} strokeWidth={2} strokeDasharray={s.dash} />
            })}
            <line x1={sx(n)} x2={sx(n)} y1={sy(0)} y2={sy(LOGMIN)} className="stroke-ink-muted" strokeWidth={1} strokeDasharray="3 3" />
            {[res.exact, res.chebWorst, res.n1].map((v, i) => (v >= 1e-6 ? <circle key={i} cx={sx(n)} cy={sy(Math.log10(v))} r={4} style={{ fill: seriesColour(stripSeries[i].series) }} /> : null))}
          </g>
        )}
      </ChartPlot>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'exact E' },
          { swatch: lineSwatch(STROKE[1], '5 4'), label: 'Chebyshev, worst case' },
          { swatch: lineSwatch(STROKE[2], '2 3'), label: 'CLT with ½ correction' },
        ]}
      />
      <Hint>A curve leaves the chart where its value is exactly 0 or falls below 10⁻⁶.</Hint>
    </Fig2>
  )
}

/* ───────────────────────── f10-3 ───────────────────────── */

/** Density curve of the n-th scaled sum, with the vertical jump at the left end of its support drawn explicitly. */
function scaledCurve(f: (n: number, v: number) => number, n: number, lo: number, hi: number, start: number): Vec2[] {
  const from = Math.max(lo, start)
  const pts = sampleFn((v) => f(n, v), from, hi, 300)
  if (start >= lo) {
    // n = 1 starts with a jump; for n ≥ 2 the density rises from 0 smoothly
    return [[start, 0], ...pts.map(([x, y]) => [x, x === start && n > 1 ? 0 : y] as Vec2)]
  }
  return pts
}

function F103() {
  const panels = useMemo(
    () => [
      { title: 'Sₙ (variance n)', x: [0, 30] as [number, number], y: [0, 1.05] as [number, number], ticks: [5, 0.2] as [number, number], name: 's', f: densityS, start: () => 0 },
      { title: 'Mₙ = Sₙ/n (variance 1/n)', x: [0, 3] as [number, number], y: [0, 1.8] as [number, number], ticks: [0.5, 0.2] as [number, number], name: 'm', f: densityM, start: () => 0 },
      { title: 'Zₙ = (Sₙ − n)/√n (variance 1)', x: [-3.5, 3.5] as [number, number], y: [0, 1.05] as [number, number], ticks: [1, 0.2] as [number, number], name: 'z', f: densityZ, start: (n: number) => -Math.sqrt(n) },
    ],
    [],
  )
  const normalPts = useMemo(() => sampleFn(normPdf, -3.5, 3.5, 200), [])
  return (
    <Fig2
      id="f10-3"
      number="10.4"
      title="Three ways to scale a sum of n exponential random variables: Sₙ spreads out, Mₙ collapses, Zₙ keeps its width and becomes normal."
      note="The same sums of n exponential variables, scaled three ways. Unscaled, the distribution drifts and spreads; divided by n, it collapses to the mean 1; centred and divided by √n, it keeps zero mean and unit variance and its shape approaches the standard normal (dashed)."
    >
      <PanelGrid cols={3}>
        {panels.map((p, pi) => (
          <Panel key={p.name} title={p.title}>
            <Plane x={p.x} y={p.y} equal={false} aspect={0.85} maxHeight={320} tickStep={p.ticks} axisLabels={[p.name, 'density']} label={`Density of ${p.title} for n equal 1, 4 and 16${pi === 1 ? '; dotted vertical line at the mean 1' : ''}${pi === 2 ? '; the dashed curve is the standard normal density' : ''}`}>
              {pi === 1 ? <SeriesLine p={[1, 0]} d={[0, 1]} muted width={1.5} opacity={0.9} /> : null}
              {pi === 2 ? <PolyLine pts={normalPts} series="lib-c4" width={2} dashed /> : null}
              {F103_NS.map((n, i) => {
                const start = p.start(n)
                return <PolyLine key={n} pts={scaledCurve(p.f, n, p.x[0], p.x[1], start)} series={SERIES3[i]} width={2.25} />
              })}
            </Plane>
          </Panel>
        ))}
      </PanelGrid>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'n = 1' },
          { swatch: lineSwatch(STROKE[1]), label: 'n = 4' },
          { swatch: lineSwatch(STROKE[2]), label: 'n = 16' },
          { swatch: lineSwatch(STROKE[3], '5 4'), label: 'standard normal (right panel)' },
        ]}
      />
    </Fig2>
  )
}

/* ───────────────────────── f10-4 ───────────────────────── */

function stairPath(xs: number[], ps: number[], sx: (v: number) => number, sy: (v: number) => number, x0: number, x1: number): string {
  let cum = 0
  let d = `M${sx(x0)},${sy(0)}`
  xs.forEach((x, i) => {
    if (ps[i] <= 0) return
    d += `L${sx(x)},${sy(cum)}`
    cum += ps[i]
    d += `L${sx(x)},${sy(Math.min(1, cum))}`
  })
  d += `L${sx(x1)},${sy(Math.min(1, cum))}`
  return d
}

function F104() {
  const r = useMemo(() => f104Compute(), [])
  const xsA = r.a.p.map((_, i) => r.a.offset + r.a.d * i)
  const xsB = r.b.p.map((_, i) => r.b.offset + r.b.d * i)
  const xTicks = (w: number) => (w < 380 ? [8, 16, 24, 32, 40, 48, 56] : Array.from({ length: 13 }, (_, i) => 8 + 4 * i))
  const normalPts = useMemo(() => sampleFn((x) => normCdf((x - r.mean) / r.sd), 8, 56, 200), [r])
  return (
    <Fig2
      id="f10-4"
      number="10.5"
      title="Two summand distributions with the same mean and variance give very different PMFs for the sum of 8 copies, but nearly the same CDF."
      note="A and B have the same mean (4) and variance (6). The PMFs of the sums of 8 copies look nothing alike, because A's sum can only take every third integer. Their CDFs, however, both stay close to the same normal CDF with mean 32 and standard deviation 6.93."
    >
      <PanelGrid>
        <Panel title="PMFs of the sums of 8 copies">
          <ChartPlot x={[7, 57]} y={[0, 0.18]} xTicks={xTicks} yTicks={[0, 0.03, 0.06, 0.09, 0.12, 0.15, 0.18]} yFormat={(v) => v.toFixed(2)} xLabel="value of the sum" yLabel="probability" height={() => 280} label={`Probability mass functions of the sum of 8 copies of A, which takes only every third integer from 8 to 56 with a maximum of ${f4(Math.max(...r.a.p))}, and of B, which takes every integer and peaks at ${f4(Math.max(...r.b.p))}`}>
            {({ sx, sy }) => (
              <g>
                {xsB.map((x, i) => (
                  <g key={`b${x}`}>
                    <line x1={sx(x)} x2={sx(x)} y1={sy(0)} y2={sy(r.b.p[i])} style={{ stroke: 'var(--lib-c2)' }} strokeWidth={1.5} />
                    <Cross x={sx(x)} y={sy(r.b.p[i])} size={3.5} series="lib-c2" />
                  </g>
                ))}
                {xsA.map((x, i) => (
                  <g key={`a${x}`}>
                    <line x1={sx(x)} x2={sx(x)} y1={sy(0)} y2={sy(r.a.p[i])} style={{ stroke: 'var(--lib-c1)' }} strokeWidth={1.5} />
                    <circle cx={sx(x)} cy={sy(r.a.p[i])} r={3.8} style={{ fill: 'var(--lib-c1)' }} />
                  </g>
                ))}
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="CDFs and the normal CDF">
          <ChartPlot x={[8, 56]} y={[0, 1]} xTicks={xTicks} yTicks={[0, 0.2, 0.4, 0.6, 0.8, 1]} yFormat={(v) => v.toFixed(1)} xLabel="value of the sum" yLabel="cumulative probability" height={() => 280} label={`Cumulative distribution functions of the two sums as staircases, with the smooth normal CDF of mean 32 and standard deviation ${fmt(r.sd, 2)}; largest vertical gap ${f3(r.gapA.gap)} for A and ${f3(r.gapB.gap)} for B`}>
            {({ sx, sy, box }) => (
              <g>
                <path d={stairPath(xsA, r.a.p, sx, sy, 8, 56)} fill="none" style={{ stroke: 'var(--lib-c1)' }} strokeWidth={2} />
                <path d={stairPath(xsB, r.b.p, sx, sy, 8, 56)} fill="none" style={{ stroke: 'var(--lib-c2)' }} strokeWidth={1.5} />
                <path d={pathOf(normalPts, sx, sy)} fill="none" style={{ stroke: 'var(--lib-c4)' }} strokeWidth={2} />
                <HaloText x={box.r - 6} y={sy(0.12)} anchor="end" size={12} bold>max gap: A {f3(r.gapA.gap)}, B {f3(r.gapB.gap)}</HaloText>
              </g>
            )}
          </ChartPlot>
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">sum of 8 copies of A (values 1, 4, 7): filled circles</LegendItem>
        <LegendItem series="lib-c2">sum of 8 copies of B (values 1, 2, 4, 6, 7): crosses</LegendItem>
        <LegendItem series="lib-c4">normal CDF</LegendItem>
      </LegendList>
    </Fig2>
  )
}

/* ───────────────────────── i10-2 ───────────────────────── */

const Z_RANGE = 4
const Y_TOP = 0.6

function I102() {
  const [summand, setSummand] = useState<SummandId>(I102_DEFAULT.summand)
  const [n, setN] = useState<number>(I102_DEFAULT.n)
  const res = useMemo(() => i102Compute(summand, n), [summand, n])
  const normalPdfPts = useMemo(() => sampleFn(normPdf, -Z_RANGE, Z_RANGE, 160), [])
  const normalCdfPts = useMemo(() => sampleFn(normCdf, -Z_RANGE, Z_RANGE, 160), [])
  const clipId = useSvgId()
  const shown = res.atoms.filter((a) => Math.abs(a.z) <= Z_RANGE + res.barWidth)
  const reset = () => {
    setSummand(I102_DEFAULT.summand)
    setN(I102_DEFAULT.n)
  }
  const xt = [-4, -3, -2, -1, 0, 1, 2, 3, 4]
  return (
    <Fig2
      id="i10-2"
      number="10.6"
      kind="Interactive"
      title="Watch the central limit theorem work: the exact distribution of a standardized sum against the standard normal."
      note="The bars show the exact distribution of the standardized sum of n independent copies of the chosen summand, scaled so that areas are probabilities; the curve is the standard normal. The readout Dₙ is the largest vertical gap between the two CDFs. It shrinks for every summand, but skewed summands need many more terms."
    >
      <ControlGrid max={2}>
        <div className="grid min-w-0 content-start gap-2">
          <p className="text-sm leading-snug text-ink">Summand distribution</p>
          <div className="@container">
            <Toggle label="Summand distribution" value={summand} onChange={(v) => setSummand(v as SummandId)} options={SUMMANDS.map((s) => ({ value: s.id, label: s.label }))} />
          </div>
        </div>
        <SliderField label={`n (number of terms; allowed: ${I102_NS.join(', ')})`} value={n} min={1} max={64} step={1} onChange={(v) => setN(snapN(v, n))} format={(v) => String(v)} />
      </ControlGrid>
      <div className="mt-3">
        <ResetButton onClick={reset} />
      </div>
      <p className="label-mono mt-5 mb-1 text-ink-muted">PMF of Zₙ (bar area = probability) and the standard normal density</p>
      <ChartPlot x={[-Z_RANGE, Z_RANGE]} y={[0, Y_TOP]} xTicks={xt} yTicks={[0, 0.2, 0.4, 0.6]} yFormat={(v) => v.toFixed(1)} xLabel="z" yLabel="density" height={() => 260} label={`Bars: the exact distribution of the standardized sum of ${n} copies of the summand "${SUMMANDS.find((s) => s.id === summand)!.label}", scaled so that areas equal probabilities; curve: the standard normal density`}>
        {({ sx, sy, box }) => (
          <g>
            <defs>
              <clipPath id={clipId}>
                <rect x={box.l} y={box.t} width={box.r - box.l} height={box.b - box.t} />
              </clipPath>
            </defs>
            <g clipPath={`url(#${clipId})`}>
              {shown.map((a, i) => {
                const h = Math.min(a.height, Y_TOP)
                return <rect key={i} x={sx(a.z - res.barWidth / 2)} y={sy(h)} width={Math.max(1, sx(a.z + res.barWidth / 2) - sx(a.z - res.barWidth / 2) - 0.5)} height={Math.max(0, box.b - sy(h))} style={{ fill: 'var(--lib-c1)', fillOpacity: 0.6, stroke: 'var(--lib-c1)' }} strokeWidth={0.75} />
              })}
              <path d={pathOf(normalPdfPts, sx, sy)} fill="none" style={{ stroke: 'var(--lib-c4)' }} strokeWidth={2.25} />
            </g>
            {shown
              .filter((a) => a.height > Y_TOP)
              .map((a, i) => (
                <g key={`c${i}`}>
                  <path d={`M${sx(a.z) - 5},${box.t + 12}L${sx(a.z)},${box.t + 2}L${sx(a.z) + 5},${box.t + 12}Z`} style={{ fill: 'var(--lib-c1)' }} />
                  <HaloText x={sx(a.z) + 8} y={box.t + 14} size={12}>{fmt(a.height, 2)}</HaloText>
                </g>
              ))}
          </g>
        )}
      </ChartPlot>
      <p className="label-mono mt-4 mb-1 text-ink-muted">CDF of Zₙ (staircase) against Φ(z)</p>
      <ChartPlot x={[-Z_RANGE, Z_RANGE]} y={[0, 1]} xTicks={xt} yTicks={[0, 0.2, 0.4, 0.6, 0.8, 1]} yFormat={(v) => v.toFixed(1)} xLabel="z" yLabel="cumulative probability" height={() => 260} label={`Staircase CDF of the standardized sum of ${n} copies against the standard normal CDF; the largest vertical gap is ${f4(res.gap)}`}>
        {({ sx, sy, box }) => {
          let d = ''
          let h = 0
          let started = false
          for (const a of res.atoms) {
            if (a.z < -Z_RANGE) {
              h = a.after
              continue
            }
            if (!started) {
              d += `M${sx(-Z_RANGE)},${sy(h)}`
              started = true
            }
            if (a.z > Z_RANGE) break
            d += `L${sx(a.z)},${sy(a.before)}L${sx(a.z)},${sy(a.after)}`
            h = a.after
          }
          if (!started) d += `M${sx(-Z_RANGE)},${sy(h)}`
          d += `L${sx(Z_RANGE)},${sy(h)}`
          const atGap = Math.abs(res.gapAt) <= Z_RANGE
          return (
            <g>
              {atGap ? <line x1={sx(res.gapAt)} x2={sx(res.gapAt)} y1={box.t} y2={box.b} className="stroke-ink-muted" strokeWidth={1.5} strokeDasharray="3 3" opacity={0.6} /> : null}
              <path d={d} fill="none" style={{ stroke: 'var(--lib-c1)' }} strokeWidth={2.25} />
              <path d={pathOf(normalCdfPts, sx, sy)} fill="none" style={{ stroke: 'var(--lib-c4)' }} strokeWidth={2} strokeDasharray="6 4" />
              {atGap ? <HaloText x={sx(res.gapAt) + 5} y={box.b - 8} size={12}>Dₙ attained here</HaloText> : null}
            </g>
          )
        }}
      </ChartPlot>
      <Legend
        items={[
          { swatch: boxSwatch(SW[0]), label: 'exact distribution of Zₙ' },
          { swatch: lineSwatch(STROKE[3]), label: 'standard normal' },
          { swatch: lineSwatch('stroke-ink-muted', '3 3'), label: 'where the CDF gap Dₙ is attained' },
        ]}
      />
      {res.outside > 0.001 ? <Status>some probability lies outside the plotted range (|z| &gt; 4: {f4(res.outside)}); it is still counted in Dₙ</Status> : null}
      <div className="@container mt-4">
      <dl aria-live="polite" className="grid grid-cols-1 gap-x-8 gap-y-2 text-sm @min-[30rem]:grid-cols-2">
        {[
          ['summand mean', f4(res.mean)],
          ['summand variance', f4(res.variance)],
          ['mean n·μ of Sₙ', f3(res.sumMean)],
          ['standard deviation √(n σ²) of Sₙ', f3(res.sumSd)],
          ['Kolmogorov gap Dₙ', f4(res.gap)],
          ['skewness size (Berry-Esseen ratio)', f3(res.ratio)],
        ].map(([k, v]) => (
          <div key={k} className="flex flex-wrap items-baseline justify-between gap-x-3 border-b border-line py-1">
            <dt className="text-ink-muted">{k}</dt>
            <dd className="font-mono text-ink">{v}</dd>
          </div>
        ))}
      </dl>
      </div>
    </Fig2>
  )
}

/* ───────────────────────── f10-5 ───────────────────────── */

const F105_PMF = binomPmfArray(F105.n, F105.p)

function F105Fig() {
  const exact = f105ExactLe21()
  const ks = Array.from({ length: 21 }, (_, i) => 8 + i)
  const small = [17, 18, 19, 20, 21]
  return (
    <Fig2
      id="f10-5"
      number="10.7"
      title="The 1/2 correction: binomial bars of width 1 and the normal curve with the same mean and variance."
      note="Bars are the binomial PMF for 36 fair coin tosses, each centred on an integer with width 1; the curve is the normal density with the same mean 18 and standard deviation 3. Integrating the curve up to 21 or 22 misses or overshoots half a bar; integrating to 21.5 matches the bars for k ≤ 21 and gives 0.8783 against the exact 0.8785."
    >
      <ChartPlot x={[7.5, 28.5]} y={[0, 0.15]} xTicks={(w) => (w < 400 ? [8, 12, 16, 20, 24, 28] : Array.from({ length: 11 }, (_, i) => 8 + 2 * i))} yTicks={[0, 0.03, 0.06, 0.09, 0.12, 0.15]} yFormat={(v) => v.toFixed(2)} xLabel="k" yLabel="probability" height={() => 320} label={`Binomial bars for 36 fair coin tosses and the normal curve with mean 18 and standard deviation 3; vertical lines at 21, 21.5 and 22 with normal areas ${f4(f105Area(-Infinity, 21))}, ${f4(f105Area(-Infinity, 21.5))} and ${f4(f105Area(-Infinity, 22))}, against the exact P(S at most 21) of ${f4(exact)}`}>
        {({ sx, sy, box }) => (
          <g>
            <path d={areaPath(f105Normal, 7.5, 21.5, sx, sy, 200)} style={{ fill: 'var(--lib-c3)', fillOpacity: 0.16 }} />
            {ks.map((k) => (
              <rect key={k} x={sx(k - 0.5)} y={sy(F105_PMF[k])} width={sx(k + 0.5) - sx(k - 0.5)} height={box.b - sy(F105_PMF[k])} style={{ fill: 'var(--lib-c1)', fillOpacity: k <= 21 ? 0.32 : 0.12, stroke: 'var(--lib-c1)' }} strokeWidth={1} />
            ))}
            <path d={pathOf(sampleFn(f105Normal, 7.5, 28.5, 240), sx, sy)} fill="none" style={{ stroke: 'var(--lib-c4)' }} strokeWidth={2.25} />
            {[21, 22].map((x) => (
              <line key={x} x1={sx(x)} x2={sx(x)} y1={box.t} y2={box.b} style={{ stroke: 'var(--lib-c2)' }} strokeWidth={1.75} strokeDasharray="6 4" />
            ))}
            <line x1={sx(21.5)} x2={sx(21.5)} y1={box.t} y2={box.b} style={{ stroke: 'var(--lib-c3)' }} strokeWidth={2.25} />
            <HaloText x={sx(21) - 5} y={sy(0.122)} anchor="end" series="lib-c2" size={12}>to 21: Φ(1) = {f4(f105Area(-Infinity, 21))}</HaloText>
            <HaloText x={sx(22) + 5} y={sy(0.122)} anchor="start" series="lib-c2" size={12}>to 22: Φ(4/3) = {f4(f105Area(-Infinity, 22))}</HaloText>
            <HaloText x={sx(21.5)} y={sy(0.146)} anchor="middle" series="lib-c3" size={12}>to 21.5: Φ(7/6) = {f4(f105Area(-Infinity, 21.5))}</HaloText>
            <HaloText x={box.r - 6} y={sy(0.085)} anchor="end" size={12} bold>exact P(S ≤ 21) = {f4(exact)}</HaloText>
          </g>
        )}
      </ChartPlot>
      <Legend
        items={[
          { swatch: boxSwatch(SW[0]), label: 'binomial bars (darker for k ≤ 21)' },
          { swatch: lineSwatch(STROKE[3]), label: 'normal density, mean 18, sd 3' },
          { swatch: lineSwatch(STROKE[2]), label: 'x = 21.5 (area shaded)' },
          { swatch: lineSwatch(STROKE[1], '5 4'), label: 'x = 21 and x = 22' },
        ]}
      />
      <p className="label-mono mt-5 mb-1 text-ink-muted">Enlarged: the bar at k = 19 and the normal area from 18.5 to 19.5</p>
      <ChartPlot x={[16.5, 21.5]} y={[0, 0.17]} xTicks={small} yTicks={[0, 0.05, 0.1, 0.15]} yFormat={(v) => v.toFixed(2)} xLabel="k" yLabel="probability" height={() => 260} label={`Enlarged view of the bars for k from 17 to 21: the bar at k equal 19 has height ${f4(F105_PMF[19])}, and the normal area between 18.5 and 19.5 is ${f4(f105Area(18.5, 19.5))}`}>
        {({ sx, sy, box }) => (
          <g>
            {small.map((k) => (
              <rect key={k} x={sx(k - 0.5)} y={sy(F105_PMF[k])} width={sx(k + 0.5) - sx(k - 0.5)} height={box.b - sy(F105_PMF[k])} style={k === 19 ? { fill: 'var(--lib-c2)', fillOpacity: 0.3, stroke: 'var(--lib-c2)' } : { fill: 'var(--lib-c1)', fillOpacity: 0.2, stroke: 'var(--lib-c1)' }} strokeWidth={k === 19 ? 2.25 : 1} />
            ))}
            <path d={areaPath(f105Normal, 18.5, 19.5, sx, sy, 60)} style={{ fill: 'var(--lib-c3)', fillOpacity: 0.3 }} />
            <path d={pathOf(sampleFn(f105Normal, 16.5, 21.5, 120), sx, sy)} fill="none" style={{ stroke: 'var(--lib-c4)' }} strokeWidth={2.25} />
            <HaloText x={sx(19)} y={sy(0.158)} anchor="middle" series="lib-c2" size={12}>bar P(S = 19) = {f4(F105_PMF[19])}</HaloText>
            <HaloText x={sx(19)} y={sy(0.145)} anchor="middle" series="lib-c3" size={12}>normal area = {f4(f105Area(18.5, 19.5))}</HaloText>
          </g>
        )}
      </ChartPlot>
      <Hint>The lecture's table computation gives 0.124 for the normal area; the exact integral is 0.1253.</Hint>
    </Fig2>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch10Visual({ id }: { id: string }) {
  switch (id) {
    case 'f10-1':
      return <F101 />
    case 'f10-2':
      return <F102 />
    case 'i10-1':
      return <I101 />
    case 'f10-3':
      return <F103 />
    case 'f10-4':
      return <F104 />
    case 'i10-2':
      return <I102 />
    case 'f10-5':
      return <F105Fig />
    default:
      return null
  }
}
