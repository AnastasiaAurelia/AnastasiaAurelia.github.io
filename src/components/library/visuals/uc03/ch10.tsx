import { useEffect, useMemo, useState } from 'react'
import { ControlGrid, Legend, ResetButton, SliderField, Stat, StatGrid, Toggle, lineSwatch } from '@/components/long-form/chart-kit'
import { ActionButton, Arrow, ButtonRow, DragPoint, Plane, PlaneText, Poly, PolyLine, Segment } from '@/components/library/viz-kit'
import { ChartPlot, HaloText, seriesColour, type ChartCtx } from '@/components/library/prob-kit'
import { BoxClip, CheckField, ChoiceRow, Curve, Fig, Hint, LogSliderField, OpenDot, Panel, PanelGrid, PlaneDot, Pt, STROKE, SW, Seg, Status, fx, sample, useSvgId } from './shared'
import {
  DIST10_NAMES,
  DIST10_RANGE,
  F101_DATA,
  F101_EXTRA,
  F101_N,
  F101_TICKS,
  F102_DATA,
  F104_X,
  F104_Y,
  I101_DEFAULT,
  I101_N_RANGE,
  I102_BINS,
  I102_DEFAULT,
  I102_X_MAX,
  KOLMOGOROV_5,
  M_OPTIONS,
  QQ_X,
  QQ_Y,
  bary,
  binom2,
  binomMle,
  bridgePath,
  cdf10,
  chunkSize,
  defaultThreshold,
  densityHist,
  drawSample,
  exceed,
  exitX,
  fmtFrac,
  ksQuantile95,
  ksReplicate,
  ksStat,
  ksTwoSample,
  pearson,
  permutationCount,
  qqCurve,
  qqLine,
  quantile95,
  simSeed,
  staircase,
  type Dist10,
  type QQKey,
} from './math-ch10'

const boxSw = (i: number) => <span className={`block h-3 w-5 rounded-[2px] ${SW[i]}`} />
const minus = (v: number) => String(v).replace('-', '−')

/** Vertical double-headed arrow between data y-values at data x inside <ChartPlot> pixel space. */
function VDouble({ c, x, y0, y1, series = 'lib-c3', width = 2.5 }: { c: ChartCtx; x: number; y0: number; y1: number; series?: 'lib-c1' | 'lib-c2' | 'lib-c3' | 'lib-c4'; width?: number }) {
  const px = c.sx(x)
  const a = c.sy(y0)
  const b = c.sy(y1)
  const dir = Math.sign(b - a) || 1
  const h = Math.min(8, Math.abs(b - a) / 2.5)
  const col = seriesColour(series)
  return (
    <g>
      <line x1={px} x2={px} y1={a} y2={b} style={{ stroke: col }} strokeWidth={width} />
      <path d={`M${px - 4},${a + dir * h} L${px},${a} L${px + 4},${a + dir * h}`} style={{ stroke: col }} className="fill-none" strokeWidth={width} />
      <path d={`M${px - 4},${b - dir * h} L${px},${b} L${px + 4},${b - dir * h}`} style={{ stroke: col }} className="fill-none" strokeWidth={width} />
    </g>
  )
}

/* ───────────────────────── f10-1 ───────────────────────── */

function F101Fig() {
  const curve = useMemo(() => Array.from({ length: 201 }, (_, i) => bary(binom2(i / 200))), [])
  const th = binomMle(F101_DATA)
  const fit = binom2(th)
  const dataXY = bary(F101_DATA)
  const fitXY = bary(fit)
  const stat = pearson(F101_DATA, fit, F101_N)
  const tangent: [number, number] = (() => {
    const d: [number, number] = [1, (Math.sqrt(3) / 2) * 2 * (1 - 2 * th)]
    const n = Math.hypot(d[0], d[1])
    return [d[0] / n, d[1] / n]
  })()
  const tri: [number, number][] = [bary([1, 0, 0]), bary([0, 1, 0]), bary([0, 0, 1])]
  const ext = bary(F101_EXTRA)
  return (
    <Fig
      id="f10-1"
      number="10.1"
      title="The binomial family Bin(2, p) is a curve inside the triangle of all distributions on three values."
      note="Each point of the triangle is a distribution on {0, 1, 2}; the curve is the one-parameter binomial family. Fitting p moves the reference point along the curve, so the test only measures the deviation off the curve, which is why the chi-square limit has K − d − 1 = 1 degree of freedom here."
    >
      <Plane
        x={[-0.05, 1.05]}
        y={[-0.05, 0.92]}
        tickStep={0.25}
        grid={false}
        bare
        label={`The triangle of probability vectors on {0, 1, 2} with corners always 0, always 1 and always 2. The binomial curve Bin(2, p) runs from the left corner to the right corner and peaks at (0.5, 0.433). The data point (0.30, 0.30, 0.40) sits at (0.55, 0.260); its nearest binomial point for the estimate ${th.toFixed(2)} is (${fit.map((v) => v.toFixed(4)).join(', ')}) at (0.55, ${fitXY[1].toFixed(4)}), joined by a dashed segment. The point (0.5, 0, 0.5) lies off the curve.`}
      >
        <Poly pts={tri} series="lib-c4" opacity={0.05} width={1.5} />
        <PolyLine pts={curve} series="lib-c2" width={2.75} />
        {F101_TICKS.map((p) => {
          const q = bary(binom2(p))
          return (
            <g key={p}>
              <PlaneDot at={q} />
              <PlaneText at={[q[0], q[1]]} anchor={p < 0.5 ? 'end' : 'start'} offset={[p < 0.5 ? -7 : 7, -7]} className="fill-ink-muted text-[11px]">
                {p}
              </PlaneText>
            </g>
          )
        })}
        <Segment a={dataXY} b={fitXY} className="stroke-[var(--lib-c3)]" dashed width={2.25} />
        <Arrow from={fitXY} to={[fitXY[0] + 0.14 * tangent[0], fitXY[1] + 0.14 * tangent[1]]} series="lib-c4" width={2} />
        <PlaneDot at={dataXY} series="lib-c1" r={5.5} />
        <PlaneDot at={fitXY} series="lib-c2" r={5.5} />
        <OpenDot at={tri[0]} series="lib-c2" r={4} />
        <OpenDot at={tri[2]} series="lib-c2" r={4} />
        <OpenDot at={ext} series="lib-c4" r={5} />
        <PlaneText at={tri[0]} anchor="start" offset={[8, 16]}>always 0</PlaneText>
        <PlaneText at={tri[1]} anchor="middle" offset={[0, -8]}>always 1</PlaneText>
        <PlaneText at={tri[2]} anchor="end" offset={[-8, 16]}>always 2</PlaneText>
        <PlaneText at={dataXY} anchor="start" offset={[9, 14]} series="lib-c1">data p̂</PlaneText>
        <PlaneText at={fitXY} anchor="start" offset={[9, -9]} series="lib-c2">p(θ̂)</PlaneText>
        <PlaneText at={ext} anchor="middle" offset={[0, 17]} series="lib-c4">(0.5, 0, 0.5)</PlaneText>
      </Plane>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[1]), label: 'Bin(2, p), d = 1; ticks at p = 0.1, 0.3, 0.5, 0.7, 0.9; open circles: the limits p = 0 and p = 1' },
          { swatch: boxSw(0), label: 'data p̂ = (0.30, 0.30, 0.40)' },
          { swatch: boxSw(1), label: `p(θ̂), θ̂ = ${th.toFixed(2)}: (${fit.map((v) => v.toFixed(4)).join(', ')})` },
          { swatch: lineSwatch(STROKE[2], '5 4'), label: 'remaining deviation: 1 direction' },
          { swatch: lineSwatch(STROKE[3]), label: 'absorbed by fitting θ (arrow along the curve)' },
          { swatch: <span className="block h-2.5 w-2.5 rounded-full border-2 border-ink-muted" />, label: '(0.5, 0, 0.5): not binomial for any p' },
        ]}
      />
      <ul className="mt-3 space-y-1 font-mono text-xs text-ink-muted">
        <li>data (0.30, 0.30, 0.40) → plane point ({fx(dataXY[0], 2)}, {fx(dataXY[1], 4)}); fitted → ({fx(fitXY[0], 2)}, {fx(fitXY[1], 4)})</li>
        <li>n = {F101_N}: composite Pearson statistic = {fx(stat, 2)}, K − d − 1 = 3 − 1 − 1 = 1</li>
      </ul>
    </Fig>
  )
}

/* ───────────────────────── i10-1 ───────────────────────── */

const DIST_OPTIONS = (['unif', 'norm', 'exp'] as Dist10[]).map((d) => ({ value: d, label: DIST10_NAMES[d] }))
const sig3 = (v: number) => (Number.isFinite(v) ? String(Number(v.toPrecision(3))).replace('-', '−') : '—')

function I101Fig() {
  const clipA = useSvgId()
  const clipB = useSvgId()
  const [dist, setDist] = useState<Dist10>(I101_DEFAULT.dist)
  const [n, setN] = useState<number>(I101_DEFAULT.n)
  const [seed, setSeed] = useState(0) // 0 = the fixed default data (Worked example 10.4)
  const [bottom, setBottom] = useState(true)
  const fresh = () => 1 + Math.floor(Math.random() * 1_000_000)
  const isDefault = seed === 0 && dist === 'unif' && n === I101_DEFAULT.n
  const xs = useMemo(() => (isDefault ? F102_DATA.slice() : drawSample(dist, n, seed)), [isDefault, dist, n, seed])
  const [lo, hi] = DIST10_RANGE[dist]
  const ks = useMemo(() => ksStat(xs, (t) => cdf10(dist, t)), [xs, dist])
  const stairs = useMemo(() => staircase(xs, lo, hi), [xs, lo, hi])
  const us = useMemo(() => xs.map((t) => cdf10(dist, t)), [xs, dist])
  const bridge = useMemo(() => bridgePath(us), [us])
  const Fcurve = useMemo(() => sample((t) => cdf10(dist, t), lo, hi, 300), [dist, lo, hi])
  const sqrtN = Math.sqrt(n)
  const envPlus = useMemo(() => sample((u) => Math.sqrt(u * (1 - u)), 0, 1, 100), [])
  const envMinus = useMemo(() => envPlus.map(([u, v]) => [u, -v] as [number, number]), [envPlus])
  const Fat = cdf10(dist, ks.at)
  const gapLo = ks.side === 'upper' ? Fat : (ks.index - 1) / n
  const gapHi = ks.side === 'upper' ? ks.index / n : Fat
  const reset = () => {
    setDist(I101_DEFAULT.dist)
    setN(I101_DEFAULT.n)
    setSeed(0)
    setBottom(true)
  }
  const markers = n <= 500
  return (
    <Fig
      id="i10-1"
      number="10.2"
      kind="Interactive"
      title="Watch the empirical cdf converge to the true cdf, and the scaled gap refuse to vanish."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note="Top: the empirical cdf (staircase) of n observations and the true cdf. Bottom: the error √n (F_n − F) plotted on the clock u = F(t), pinned at 0 at both ends like a Brownian bridge. As n grows the top gap shrinks, but the scaled bottom picture keeps the same size, and looks the same for every continuous F."
    >
      <ControlGrid max={2}>
        <ChoiceRow label="Distribution" value={dist} options={DIST_OPTIONS} onChange={(d) => { setDist(d); setSeed(fresh()) }} />
        <LogSliderField label="Sample size n" value={n} min={I101_N_RANGE[0]} max={I101_N_RANGE[1]} onChange={(v) => { setN(v); setSeed(fresh()) }} rangeMessage="n must be between 5 and 2000" />
      </ControlGrid>
      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
        <ButtonRow>
          <ActionButton onClick={() => setSeed(fresh())}>New sample</ActionButton>
        </ButtonRow>
        <CheckField label="Show bottom panel" checked={bottom} onChange={setBottom} />
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-4">
        <ChartPlot
          x={[lo, hi]}
          y={[0, 1.02]}
          xTicks={(w) => (dist === 'norm' ? [-3, -2, -1, 0, 1, 2, 3] : dist === 'exp' ? [0, 1, 2, 3, 4, 5, 6] : w < 420 ? [0, 0.5, 1] : [0, 0.25, 0.5, 0.75, 1])}
          yTicks={[0, 0.25, 0.5, 0.75, 1]}
          xFormat={minus}
          yFormat={(v) => v.toFixed(2)}
          xLabel="t"
          yLabel="cdf"
          height={(w) => Math.min(380, Math.max(260, w * 0.55))}
          label={`True cdf F (smooth) and the empirical cdf F_n staircase of ${n} ${DIST10_NAMES[dist]} observations; the largest vertical gap is ${ks.d.toFixed(3)} at t = ${sig3(ks.at)}`}
        >
          {(c) => (
            <g>
              <BoxClip c={c} id={clipA} />
              <g clipPath={`url(#${clipA})`}>
                <Curve c={c} pts={Fcurve} series="lib-c2" />
                <Curve c={c} pts={stairs} series="lib-c1" width={n > 200 ? 1.5 : 2} />
              </g>
              {markers
                ? xs.map((t, i) => (n <= 60 ? <Pt key={i} c={c} x={Math.min(hi, Math.max(lo, t))} y={(i + 1) / n} series="lib-c1" r={3} /> : <circle key={i} cx={c.sx(Math.min(hi, Math.max(lo, t)))} cy={c.sy((i + 1) / n)} r={1.6} style={{ fill: 'var(--lib-c1)' }} />))
                : null}
              <VDouble c={c} x={Math.min(hi, Math.max(lo, ks.at))} y0={gapLo} y1={gapHi} />
              <HaloText x={c.sx(ks.at) + (c.sx(ks.at) > (c.box.l + c.box.r) / 2 ? -9 : 9)} y={c.sy((gapLo + gapHi) / 2) + 4} anchor={c.sx(ks.at) > (c.box.l + c.box.r) / 2 ? 'end' : 'start'} size={12} series="lib-c3">
                largest gap {ks.d.toFixed(3)}
              </HaloText>
            </g>
          )}
        </ChartPlot>
      </div>
      {bottom ? (
        <div className="mt-2">
          <ChartPlot
            x={[0, 1]}
            y={[-2, 2]}
            xTicks={[0, 0.25, 0.5, 0.75, 1]}
            yTicks={[-2, -1, 0, 1, 2]}
            xFormat={(v) => v.toFixed(2)}
            yFormat={minus}
            xLabel="u = F(t)"
            yLabel="√n (F_n − F)"
            height={(w) => Math.min(300, Math.max(210, w * 0.42))}
            label={`The scaled error √n (F_n(t) − F(t)) against u = F(t) with the Kolmogorov 5 percent envelope ±${KOLMOGOROV_5} dashed and the pointwise standard deviation ±√(u(1 − u)) dotted; its largest absolute value is ${(sqrtN * ks.d).toFixed(3)}`}
          >
            {(c) => (
              <g>
                <BoxClip c={c} id={clipB} />
                <g clipPath={`url(#${clipB})`}>
                  <Seg c={c} a={[0, 0]} b={[1, 0]} series="lib-c4" width={1.25} />
                  <Seg c={c} a={[0, KOLMOGOROV_5]} b={[1, KOLMOGOROV_5]} series="lib-c4" dash="7 4" width={1.5} />
                  <Seg c={c} a={[0, -KOLMOGOROV_5]} b={[1, -KOLMOGOROV_5]} series="lib-c4" dash="7 4" width={1.5} />
                  <Curve c={c} pts={envPlus} series="lib-c4" dash="2 3" width={1.5} />
                  <Curve c={c} pts={envMinus} series="lib-c4" dash="2 3" width={1.5} />
                  <Curve c={c} pts={bridge} series="lib-c1" width={n > 200 ? 1.25 : 1.75} />
                </g>
              </g>
            )}
          </ChartPlot>
        </div>
      ) : null}
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[1]), label: 'true cdf F' },
          { swatch: lineSwatch(STROKE[0]), label: 'empirical cdf F_n' },
          { swatch: lineSwatch(STROKE[2]), label: 'largest gap' },
          ...(bottom ? [{ swatch: lineSwatch(STROKE[3], '7 4'), label: '±1.358 (Kolmogorov 5%)' }, { swatch: lineSwatch(STROKE[3], '2 3'), label: '±√(u(1 − u)) (pointwise sd)' }] : []),
        ]}
      />
      <StatGrid cols={4}>
        <Stat label="sup |F_n − F|" value={ks.d.toFixed(3)} emphasis />
        <Stat label="√n · sup |F_n − F|" value={(sqrtN * ks.d).toFixed(3)} emphasis />
        <Stat label="attained at t" value={sig3(ks.at)} sub={ks.side === 'upper' ? 'on the i/n − F side (F_n above F)' : 'on the F − (i − 1)/n side (F_n below F)'} />
        <Stat label="Kolmogorov 5% threshold" value="1.358" sub={sqrtN * ks.d > KOLMOGOROV_5 ? 'exceeded by this sample' : 'not exceeded by this sample'} />
      </StatGrid>
      {isDefault ? <Hint>Default data: the eight p-values of Worked example 10.4. Changing the distribution or n draws a new sample; “Reset” restores these values.</Hint> : null}
    </Fig>
  )
}

/* ───────────────────────── f10-2 ───────────────────────── */

function F102Fig() {
  const xs = F102_DATA
  const n = xs.length
  const ks = useMemo(() => ksStat(xs, (t) => t), [xs])
  const stairs = useMemo(() => staircase(xs, 0, 1), [xs])
  const pad = 0.04
  return (
    <Fig
      id="f10-2"
      number="10.3"
      title="The Kolmogorov-Smirnov gap for eight p-values tested against the uniform distribution."
      note="The staircase is the empirical cdf of eight p-values and the diagonal is the uniform cdf they should follow under the null. The largest gap, 0.295, sits at the top of the jump at 0.58; it is well below the 5% critical value 0.454 for n = 8, so uniformity is not rejected."
    >
      <Plane
        x={[-pad, 1 + pad]}
        y={[-pad, 1 + pad]}
        tickStep={0.25}
        axisLabels={['x', 'cdf']}
        label={`The empirical cdf staircase F_8 of the eight p-values 0.03, 0.11, 0.18, 0.21, 0.36, 0.52, 0.58 and 0.95 against the diagonal F0(x) = x. The largest vertical gap is ${ks.d.toFixed(3)} at x = 0.58, between F0 = 0.58 and F_8 = 0.875.`}
      >
        <Segment a={[0, 0]} b={[1, 1]} className="stroke-[var(--lib-c2)]" width={2.25} />
        {xs.map((x, i) => {
          const up = (i + 1) / n - x
          const lo = x - i / n
          const [a, b] = up >= lo ? [x, (i + 1) / n] : [i / n, x]
          return <Segment key={`g${i}`} a={[x, a]} b={[x, b]} className="stroke-ink-muted" width={1.25} />
        })}
        <PolyLine pts={stairs} series="lib-c1" width={2.25} />
        {xs.map((x, i) => {
          const next = i + 1 < n ? xs[i + 1] : 1
          return (
            <g key={`d${i}`}>
              <PlaneDot at={[x, (i + 1) / n]} series="lib-c1" r={3.5} />
              <OpenDot at={[next, (i + 1) / n]} series="lib-c1" r={3.5} />
            </g>
          )
        })}
        <Arrow from={[ks.at, 0.58]} to={[ks.at, 0.875]} series="lib-c3" width={3} />
        <Arrow from={[ks.at, 0.875]} to={[ks.at, 0.58]} series="lib-c3" width={3} />
        <PlaneText at={[ks.at - 0.03, 0.82]} anchor="end" series="lib-c3">0.295 = sup |F₈ − F₀|</PlaneText>
        <PlaneText at={[0.04, 0.12]} anchor="start" series="lib-c2">F₀(x) = x</PlaneText>
      </Plane>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'F₈: filled dot at the left end of each step, open dot at its end' },
          { swatch: lineSwatch(STROKE[1]), label: 'F₀(x) = x' },
          { swatch: lineSwatch(STROKE[2]), label: 'largest gap, at the jump x = 0.58' },
          { swatch: lineSwatch('stroke-ink-muted'), label: 'shorter gap at every other jump' },
        ]}
      />
      <p className="mt-3 inline-block rounded-sm border border-line px-3 py-1.5 font-mono text-sm text-ink">
        √8 × {ks.d.toFixed(3)} = {(Math.sqrt(8) * ks.d).toFixed(3)} &lt; 1.358
      </p>
    </Fig>
  )
}

/* ───────────────────────── i10-2 ───────────────────────── */

interface SimResult {
  key: string
  A: Float64Array
  B: Float64Array
}

function useKsSimulation(n: number, M: number, seed: number) {
  const key = `${n}|${M}|${seed}`
  const [res, setRes] = useState<SimResult | null>(null)
  useEffect(() => {
    let cancelled = false
    const A = new Float64Array(M)
    const B = new Float64Array(M)
    const rng = simSeed(n, M, seed)
    const chunk = chunkSize(n)
    let done = 0
    const step = () => {
      if (cancelled) return
      const cnt = Math.min(chunk, M - done)
      ksReplicate(n, cnt, rng, A, B, done)
      done += cnt
      if (done < M) setTimeout(step, 0)
      else setRes({ key, A, B })
    }
    const t = setTimeout(step, 0)
    return () => {
      cancelled = true
      clearTimeout(t)
    }
  }, [n, M, seed, key])
  return res && res.key === key ? res : null
}

function I102Fig() {
  const [n, setN] = useState<number>(I102_DEFAULT.n)
  const [M, setM] = useState<number>(I102_DEFAULT.M)
  const [scale, setScale] = useState<'D' | 'sqrtn'>(I102_DEFAULT.scale)
  const [seed, setSeed] = useState<number>(I102_DEFAULT.seed)
  const [cOver, setCOver] = useState<number | null>(null)
  const sim = useKsSimulation(n, M, seed)
  const ksQ = useMemo(() => ksQuantile95(n), [n])
  const c = cOver ?? defaultThreshold(n)
  const mult = scale === 'D' ? 1 : Math.sqrt(n)
  const xMax = I102_X_MAX[scale]
  const cMaxD = 0.6
  const hist = useMemo(() => (sim ? { a: densityHist(sim.A, mult, xMax), b: densityHist(sim.B, mult, xMax) } : null), [sim, mult, xMax])
  const stats = useMemo(() => {
    if (!sim) return null
    return { ea: exceed(sim.A, c), eb: exceed(sim.B, c), lil: quantile95(sim.B) }
  }, [sim, c])
  const yMax = useMemo(() => {
    if (!hist) return 10
    const m = Math.max(...hist.a.dens, ...hist.b.dens, 1e-6)
    const step = m > 20 ? 5 : m > 8 ? 2 : m > 4 ? 1 : 0.5
    return Math.max(step * 2, Math.ceil((m * 1.12) / step) * step)
  }, [hist])
  const busy = sim === null
  const heavy = M === 50000 && n === 400
  const reset = () => {
    setN(I102_DEFAULT.n)
    setM(I102_DEFAULT.M)
    setScale(I102_DEFAULT.scale)
    setSeed(I102_DEFAULT.seed)
    setCOver(null)
  }
  const outline = (h: { centres: number[]; dens: number[] }): [number, number][] => {
    const w = xMax / I102_BINS
    const pts: [number, number][] = [[0, 0]]
    h.dens.forEach((d, j) => {
      pts.push([j * w, d], [(j + 1) * w, d])
    })
    pts.push([xMax, 0])
    return pts
  }
  const cDisp = Math.min(c * mult, xMax)
  const cFieldMax = Math.min(xMax, cMaxD * mult)
  const lilD = stats?.lil ?? NaN
  return (
    <Fig
      id="i10-2"
      number="10.4"
      kind="Interactive"
      title="Plugging in estimated parameters shifts the null distribution of the KS statistic to the left."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note="Blue: the KS statistic when the true mean and variance are used; orange: the same statistic after plugging in the sample mean and variance. The orange distribution sits to the left, so using the blue (KS) quantile almost never rejects; the correct Lilliefors quantile is the 95% point of the orange histogram."
    >
      <ControlGrid max={2}>
        <fieldset disabled={busy && heavy} className="min-w-0 border-0 p-0">
          <SliderField label="Sample size n" value={n} min={5} max={400} step={1} onChange={(v) => { setN(v); setCOver(null) }} format={(v) => String(v)} />
        </fieldset>
        <SliderField label={`Threshold c (${scale === 'D' ? 'D scale' : '√n D scale'})`} value={Math.min(cFieldMax, Math.round(cDisp * 1000) / 1000)} min={0} max={cFieldMax} step={0.001} onChange={(v) => setCOver(v / mult)} format={(v) => v.toFixed(3)} />
        <Toggle label="Replications M" value={String(M)} onChange={(v) => setM(Number(v))} options={M_OPTIONS.map((m) => ({ value: String(m), label: m.toLocaleString('en-US') }))} />
        <Toggle label="Scale" value={scale} onChange={(v) => setScale(v as 'D' | 'sqrtn')} options={[{ value: 'D', label: 'D' }, { value: 'sqrtn', label: '√n D' }]} />
      </ControlGrid>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <ButtonRow>
          <ActionButton onClick={() => setSeed((s) => s + 1)}>Resimulate</ActionButton>
        </ButtonRow>
        <ResetButton onClick={reset} />
        {busy ? <span role="status" aria-live="polite" className="text-sm text-accent">simulating…</span> : null}
      </div>
      <div className="mt-4">
        <Plane
          x={[0, xMax]}
          y={[0, yMax]}
          equal={false}
          aspect={0.55}
          tickStep={[scale === 'D' ? 0.1 : 0.4, yMax > 20 ? 5 : yMax > 8 ? 2 : yMax > 4 ? 1 : 0.5]}
          axisLabels={[scale === 'D' ? 'D' : '√n D', 'density']}
          label={`Histograms of the KS statistic over ${M} replications for n = ${n}: true-parameter statistic (blue) and plug-in statistic (orange)${hist && stats ? `; threshold c = ${cDisp.toFixed(3)}, simulated Lilliefors 5 percent quantile ${(lilD * mult).toFixed(3)}, exact KS 5 percent quantile ${(ksQ * mult).toFixed(3)}` : '; simulating'}`}
        >
          {hist ? (
            <g>
              <Poly pts={outline(hist.a)} series="lib-c1" opacity={0.35} width={1.25} />
              <Poly pts={outline(hist.b)} series="lib-c2" opacity={0.35} width={1.25} />
              <Segment a={[ksQ * mult, 0]} b={[ksQ * mult, yMax]} className="stroke-[var(--lib-c4)]" dashed width={1.75} />
              {stats ? <Segment a={[lilD * mult, 0]} b={[lilD * mult, yMax]} className="stroke-[var(--lib-c4)]" dashed width={1.75} /> : null}
              <Segment a={[cDisp, 0]} b={[cDisp, yMax]} className="stroke-[var(--lib-c3)]" width={2.5} />
              <PlaneText at={[ksQ * mult + xMax * 0.01, yMax * 0.96]} anchor="start" series="lib-c4">KS 5%</PlaneText>
              <PlaneText at={[lilD * mult - xMax * 0.01, yMax * 0.88]} anchor="end" series="lib-c4">Lilliefors 5%</PlaneText>
              <PlaneText at={[cDisp + xMax * 0.01 * (cDisp > xMax * 0.8 ? -1 : 1), yMax * 0.76]} anchor={cDisp > xMax * 0.8 ? 'end' : 'start'} series="lib-c3">c = {cDisp.toFixed(3)}</PlaneText>
              <DragPoint at={[cDisp, yMax * 0.5]} label="Threshold c" series="lib-c3" snap={0.001 * mult} step={0.001 * mult} shiftFactor={10} onChange={([x]) => setCOver(Math.min(cMaxD, Math.max(0, x / mult)))} />
            </g>
          ) : (
            <PlaneText at={[xMax * 0.35, yMax * 0.5]} anchor="start">simulating…</PlaneText>
          )}
        </Plane>
      </div>
      <Legend
        items={[
          { swatch: boxSw(0), label: 'true μ, σ' },
          { swatch: boxSw(1), label: 'estimated μ, σ' },
          { swatch: lineSwatch(STROKE[3], '7 4'), label: 'KS 5% (exact) and Lilliefors 5% (simulated)' },
          { swatch: lineSwatch(STROKE[2]), label: 'threshold c (drag, arrow keys, or type)' },
        ]}
      />
      <StatGrid cols={2}>
        <Stat label="P(true-parameter statistic > c)" value={stats && sim ? fmtFrac(stats.ea.count, M, 3) : '—'} emphasis />
        <Stat label="P(plug-in statistic > c)" value={stats && sim ? fmtFrac(stats.eb.count, M, 4) : '—'} sub="the true level of the naive test when c is the KS quantile" emphasis />
        <Stat label="Lilliefors 5% quantile (simulated)" value={stats ? (lilD * mult).toFixed(3) : '—'} />
        <Stat label="KS 5% quantile (exact)" value={(ksQ * mult).toFixed(3)} />
      </StatGrid>
      {hist && (hist.a.beyond > 0 || hist.b.beyond > 0) ? <Status>{hist.a.beyond + hist.b.beyond} simulated values lie beyond the plotted range (0 to {xMax}) and are not drawn.</Status> : null}
      {cOver !== null && cOver * mult > xMax ? <Status>The threshold lies beyond the plotted range.</Status> : null}
      <Hint>Simulated with {M.toLocaleString('en-US')} replications; Monte-Carlo error is about ±0.007 on a probability near 0.05. Changing n resets c to the exact KS 5% quantile and resimulates.</Hint>
    </Fig>
  )
}

/* ───────────────────────── f10-3 ───────────────────────── */

const QQ_PANELS: { key: QQKey; title: string; left?: string; right?: string }[] = [
  { key: 'gauss', title: 'Gaussian' },
  { key: 'uniform', title: 'Uniform: S shape (light tails)', left: 'light', right: 'light' },
  { key: 'cauchy', title: 'Cauchy: very heavy tails', left: 'heavy', right: 'heavy' },
  { key: 'exponential', title: 'Exponential: convex (no left tail, heavy right tail)', left: 'light', right: 'heavy' },
  { key: 'laplace', title: 'Laplace: mildly heavy tails', left: 'heavy', right: 'heavy' },
]

function QQPanel({ k }: { k: QQKey }) {
  const clip = useSvgId()
  const spec = QQ_PANELS.find((p) => p.key === k)!
  const f = qqCurve[k]
  const line = qqLine[k]
  const [y0, y1] = QQ_Y[k]
  const pts = useMemo(() => sample(f, QQ_X[0], QQ_X[1], 400), [f])
  const exitUp = exitX(f, y1)
  const exitDown = k === 'exponential' ? null : exitX((x) => -f(-x), -y0)
  const yTicks = k === 'cauchy' ? [-15, -10, -5, 0, 5, 10, 15] : k === 'exponential' ? [-2, 0, 2, 4] : [-3, -2, -1, 0, 1, 2, 3]
  const tri = (cx: number, up: boolean) => (
    <path d={up ? `M${cx - 6},${0} L${cx + 6},${0} L${cx},${-9} Z` : `M${cx - 6},${0} L${cx + 6},${0} L${cx},${9} Z`} />
  )
  const asympt = k === 'uniform' ? Math.sqrt(3) : null
  return (
    <Panel title={spec.title}>
      <ChartPlot
        x={QQ_X}
        y={[y0, y1]}
        xTicks={[-2, -1, 0, 1, 2]}
        yTicks={yTicks}
        xFormat={minus}
        yFormat={minus}
        xLabel="theoretical N(0,1) quantile"
        yLabel="quantile of the distribution"
        height={(w) => Math.min(300, Math.max(230, w * 0.8))}
        label={`Normal QQ curve of the ${spec.title}${spec.left ? `; left tail ${spec.left}, right tail ${spec.right}` : ''}; the dashed line is the Gaussian with the same location and scale${k === 'cauchy' ? '; the curve leaves the panel at ±15 and is clipped, not rescaled' : ''}`}
      >
        {(c) => (
          <g>
            <BoxClip c={c} id={clip} />
            <g clipPath={`url(#${clip})`}>
              <Seg c={c} a={[QQ_X[0], line(QQ_X[0])]} b={[QQ_X[1], line(QQ_X[1])]} series="lib-c4" dash="6 4" width={1.5} />
              {asympt ? (
                <g>
                  <Seg c={c} a={[QQ_X[0], asympt]} b={[QQ_X[1], asympt]} series="lib-c4" dash="2 3" width={1} />
                  <Seg c={c} a={[QQ_X[0], -asympt]} b={[QQ_X[1], -asympt]} series="lib-c4" dash="2 3" width={1} />
                </g>
              ) : null}
              <Curve c={c} pts={pts} series="lib-c1" />
            </g>
            {exitUp !== null ? (
              <g transform={`translate(0 ${c.box.t})`} style={{ fill: 'var(--lib-c1)' }}>
                {tri(c.sx(exitUp), true)}
              </g>
            ) : null}
            {exitDown !== null ? (
              <g transform={`translate(0 ${c.box.b})`} style={{ fill: 'var(--lib-c1)' }}>
                {tri(c.sx(-exitDown), false)}
              </g>
            ) : null}
            {spec.left ? (
              <HaloText x={c.box.l + 6} y={c.box.t + 14} anchor="start" size={11} series="lib-c3">{`left tail: ${spec.left}`}</HaloText>
            ) : null}
            {spec.right ? (
              <HaloText x={c.box.r - 6} y={c.box.b - 8} anchor="end" size={11} series="lib-c3">{`right tail: ${spec.right}`}</HaloText>
            ) : null}
          </g>
        )}
      </ChartPlot>
    </Panel>
  )
}

function F103Fig() {
  return (
    <Fig
      id="f10-3"
      number="10.5"
      title="Population normal QQ curves for the five distributions of Problem Set 7."
      note="Each curve is what the normal QQ plot of a very large sample from that distribution would trace; the dashed line is the Gaussian with the same location and scale. The ends of each curve, relative to the line, show whether that tail is heavier or lighter than Gaussian."
    >
      <PanelGrid cols={2}>
        {QQ_PANELS.map((p) => (
          <QQPanel key={p.key} k={p.key} />
        ))}
      </PanelGrid>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'x ↦ G⁻¹(Φ(x))' },
          { swatch: lineSwatch(STROKE[3], '6 4'), label: 'Gaussian with the same mean and standard deviation' },
          { swatch: lineSwatch(STROKE[3], '2 3'), label: 'uniform asymptotes ±√3' },
        ]}
      />
      <ul className="mt-3 space-y-1 font-mono text-xs text-ink-muted">
        <li>Uniform: {fx(qqCurve.uniform(2), 3)} at x = 2 · Cauchy: {fx(qqCurve.cauchy(2), 2)} at x = 2, {fx(qqCurve.cauchy(2.5), 2)} at x = 2.5 (off the panel; triangles mark where it leaves)</li>
        <li>Exponential: {fx(qqCurve.exponential(2), 3)} at x = 2, {fx(qqCurve.exponential(-2), 3)} at x = −2 · Laplace: ±{fx(qqCurve.laplace(2), 3)} at x = ±2</li>
        <li>Variance: 1 for the Gaussian, uniform, exponential and Laplace; the Cauchy has no variance</li>
      </ul>
    </Fig>
  )
}

/* ───────────────────────── f10-4 ───────────────────────── */

function F104Fig() {
  const ks = useMemo(() => ksTwoSample(F104_X, F104_Y), [])
  const perm = useMemo(() => permutationCount(F104_X, F104_Y, ks.num), [ks.num])
  const sx = useMemo(() => staircase(F104_X, 0.5, 9.5), [])
  const sy = useMemo(() => staircase(F104_Y, 0.5, 9.5), [])
  return (
    <Fig
      id="f10-4"
      number="10.6"
      title="Two empirical cdfs and the largest gap between them."
      note="The blue and orange staircases are the empirical cdfs of the two samples; the arrow marks their largest vertical distance, the two-sample KS statistic. Under the null of equal distributions all 462 label orders of the pooled data are equally likely, and 82 of them give a gap at least this large."
    >
      <ChartPlot
        x={[0.5, 9.5]}
        y={[0, 1.05]}
        xTicks={[1, 2, 3, 4, 5, 6, 7, 8, 9]}
        yTicks={[0, 0.2, 0.4, 0.6, 0.8, 1]}
        yFormat={(v) => v.toFixed(1)}
        xLabel="t"
        yLabel="empirical cdf"
        height={(w) => Math.min(380, Math.max(260, w * 0.58))}
        label={`Empirical cdfs of the old instrument X (6 values) and the new instrument Y (5 values); the largest vertical gap is ${ks.t.toFixed(3)} at t = ${ks.at}, between F_6 = ${ks.fAt.toFixed(3)} and G_5 = ${ks.gAt.toFixed(1)}; exact permutation p-value ${perm.atLeast}/${perm.total} = ${(perm.atLeast / perm.total).toFixed(3)}`}
      >
        {(c) => (
          <g>
            <Curve c={c} pts={sx} series="lib-c1" width={2.5} />
            <Curve c={c} pts={sy} series="lib-c2" width={2.5} />
            {F104_X.map((t) => (
              <line key={`rx${t}`} x1={c.sx(t)} x2={c.sx(t)} y1={c.box.b} y2={c.box.b - 9} style={{ stroke: 'var(--lib-c1)' }} strokeWidth={2.25} />
            ))}
            {F104_Y.map((t) => (
              <line key={`ry${t}`} x1={c.sx(t)} x2={c.sx(t)} y1={c.box.b} y2={c.box.b - 15} style={{ stroke: 'var(--lib-c2)' }} strokeWidth={2.25} />
            ))}
            <VDouble c={c} x={ks.at} y0={ks.gAt} y1={ks.fAt} />
            <HaloText x={c.sx(ks.at) - 9} y={c.sy((ks.gAt + ks.fAt) / 2) + 4} anchor="end" size={12} series="lib-c3">T = 19/30 = {ks.t.toFixed(3)}</HaloText>
            <HaloText x={c.box.r - 6} y={c.sy(0.52)} anchor="end" size={12}>exact p-value {perm.atLeast}/{perm.total} = {(perm.atLeast / perm.total).toFixed(3)}</HaloText>
          </g>
        )}
      </ChartPlot>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'old instrument (X), n = 6' },
          { swatch: lineSwatch(STROKE[1]), label: 'new instrument (Y), m = 5' },
          { swatch: lineSwatch(STROKE[2]), label: `gap at t = ${ks.at}: F₆ = 5/6, G₅ = 1/5` },
        ]}
      />
      <Hint>Ticks on the t-axis are the observations (tall for Y, short for X). The exact 5% test rejects only when T ≥ 4/5.</Hint>
    </Fig>
  )
}

export function Ch10Visual({ id }: { id: string }) {
  switch (id) {
    case 'f10-1':
      return <F101Fig />
    case 'i10-1':
      return <I101Fig />
    case 'f10-2':
      return <F102Fig />
    case 'i10-2':
      return <I102Fig />
    case 'f10-3':
      return <F103Fig />
    case 'f10-4':
      return <F104Fig />
    default:
      return null
  }
}
