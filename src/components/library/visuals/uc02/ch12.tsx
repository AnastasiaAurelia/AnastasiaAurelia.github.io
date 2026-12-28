import { useMemo, useState } from 'react'
import { ControlGrid, Legend, ResetButton, SliderField, Toggle, lineSwatch, niceTicks } from '@/components/long-form/chart-kit'
import { ActionButton, Arrow, ButtonRow, DragPoint, LegendItem, Plane, PlaneText, SeriesLine, StrictSliderField, fmt } from '@/components/library/viz-kit'
import { ChartPlot, HaloText } from '@/components/library/prob-kit'
import { Fig2, Hint, Split } from './parts-ch07-09'
import { AreaUnder, Curve, PlaneArea, f3, f4, pathOf, sampleFn } from './parts-ch10-12'
import { LegendList, SeriesDot, Status } from './shared'
import { binomPmfArray, normPdf } from './math-ch10'
import {
  alphaOf,
  batchSeed,
  betaOf,
  drawBatch,
  exactCoverage,
  f122Fit,
  F121_MAX,
  F121_THETA_HAT,
  F122_DATA,
  F123_MARKS_A,
  F123_MARKS_B,
  fmtProb,
  I121_DEFAULT,
  I122_AXIS,
  I122_DEFAULT,
  I122_T_RANGE,
  levelCrossings,
  logLik,
  rocA,
  rocB,
  rocPoint,
  tally,
  thresholdFromAlpha,
  Z_LEVEL,
  type Level,
  type SigmaMode,
} from './math-ch12'

const STROKE = ['stroke-[var(--lib-c1)]', 'stroke-[var(--lib-c2)]', 'stroke-[var(--lib-c3)]', 'stroke-[var(--lib-c4)]']
const MUTED = 'var(--color-ink-muted)'
const signed = (v: number, d = 4) => `${v < 0 ? '−' : '+'} ${Math.abs(v).toFixed(d)}`

/* ───────────────────────── f12-1 ───────────────────────── */

function F121() {
  const cross = useMemo(() => levelCrossings(1), [])
  const pts = useMemo(() => sampleFn(logLik, 0.1, 3, 400), [])
  const level = F121_MAX - 1
  const leftArm = F121_THETA_HAT - cross.left
  const rightArm = cross.right - F121_THETA_HAT
  return (
    <Fig2
      id="f12-1"
      number="12.1"
      title="The log-likelihood of five exponential lifetimes peaks at 10/13 and is lopsided around the peak."
      note="Each point of the curve says how plausible the five lifetimes are if the true rate were that value of θ. The curve is highest at the maximum likelihood estimate and falls off more slowly to the right than to the left."
    >
      <ChartPlot x={[0.1, 3]} y={[-15, -6]} xTicks={[0.5, 1, 1.5, 2, 2.5, 3]} yTicks={[-15, -14, -13, -12, -11, -10, -9, -8, -7, -6]} yFormat={(v) => String(v).replace('-', '−')} xLabel="θ (rate per hour)" yLabel="log-likelihood" height={() => 340} label={`Log-likelihood of five exponential lifetimes against the rate theta: a curve peaking at theta equal 10/13, about 0.769, with value ${f4(F121_MAX)}; the level one unit below the peak crosses the curve at about ${fmt(cross.left, 2)} and ${fmt(cross.right, 2)}, so the right arm is longer than the left`}>
        {({ sx, sy, box }) => (
          <g>
            <line x1={box.l} x2={box.r} y1={sy(level)} y2={sy(level)} style={{ stroke: MUTED }} strokeWidth={1.5} strokeDasharray="6 4" />
            <HaloText x={box.r - 6} y={sy(level) - 6} anchor="end" size={12}>one unit below the maximum</HaloText>
            <line x1={sx(F121_THETA_HAT)} x2={sx(F121_THETA_HAT)} y1={sy(F121_MAX)} y2={box.b} style={{ stroke: 'var(--lib-c3)' }} strokeWidth={1.75} strokeDasharray="6 4" />
            <path d={pathOf(pts, sx, sy)} fill="none" style={{ stroke: 'var(--lib-c1)' }} strokeWidth={2.75} />
            <circle cx={sx(F121_THETA_HAT)} cy={sy(F121_MAX)} r={5} style={{ fill: 'var(--lib-c3)' }} />
            <HaloText x={sx(F121_THETA_HAT) + 10} y={sy(F121_MAX) - 4} series="lib-c3" size={12}>θ̂ = 10/13 = 0.769</HaloText>
            {[cross.left, cross.right].map((t) => (
              <circle key={t} cx={sx(t)} cy={sy(level)} r={4} style={{ fill: 'var(--color-paper)', stroke: MUTED }} strokeWidth={2} />
            ))}
            {/* bracket: left arm and right arm below the level line */}
            <path d={`M${sx(cross.left)},${sy(level) + 22}V${sy(level) + 30}H${sx(F121_THETA_HAT)}V${sy(level) + 22}`} fill="none" style={{ stroke: 'var(--color-ink)' }} strokeWidth={1.5} />
            <path d={`M${sx(F121_THETA_HAT)},${sy(level) + 22}V${sy(level) + 30}H${sx(cross.right)}V${sy(level) + 22}`} fill="none" style={{ stroke: 'var(--color-ink)' }} strokeWidth={1.5} />
            <HaloText x={(sx(cross.left) + sx(F121_THETA_HAT)) / 2} y={sy(level) + 46} anchor="middle" size={12}>left {f3(leftArm)}</HaloText>
            <HaloText x={(sx(F121_THETA_HAT) + sx(cross.right)) / 2} y={sy(level) + 46} anchor="middle" size={12}>right {f3(rightArm)}</HaloText>
          </g>
        )}
      </ChartPlot>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'log-likelihood of the data' },
          { swatch: lineSwatch(STROKE[2], '5 4'), label: `maximum at θ̂ = ${f4(F121_THETA_HAT)}, l = ${f4(F121_MAX)}` },
          { swatch: lineSwatch('stroke-ink-muted', '5 4'), label: `level one unit below the maximum: crosses at θ = ${f3(cross.left)} and ${f3(cross.right)}` },
        ]}
      />
    </Fig2>
  )
}

/* ───────────────────────── i12-1 ───────────────────────── */

const LEVELS: { value: Level; label: string }[] = [
  { value: '90', label: '90%' },
  { value: '95', label: '95%' },
  { value: '99', label: '99%' },
]
const MODES: { value: SigmaMode; label: string }[] = [
  { value: 'known', label: 'known sigma' },
  { value: 'plugin', label: 'plug-in' },
]
const pct = (v: number) => `${(v * 100).toFixed(1)}%`

function I121() {
  const [p, setP] = useState(I121_DEFAULT.p)
  const [n, setN] = useState(I121_DEFAULT.n)
  const [level, setLevel] = useState<Level>(I121_DEFAULT.level)
  const [mode, setMode] = useState<SigmaMode>(I121_DEFAULT.mode)
  const [count, setCount] = useState(I121_DEFAULT.count)
  const key = `${p}|${n}|${level}|${mode}`
  const [hist, setHist] = useState<{ key: string; batches: number }>({ key, batches: 1 })
  const batches = hist.key === key ? hist.batches : 1
  const pmf = useMemo(() => binomPmfArray(n, p), [n, p])
  const current = useMemo(() => drawBatch(p, n, level, mode, count, batchSeed(batches - 1), pmf), [p, n, level, mode, count, batches, pmf])
  const running = useMemo(() => {
    let covered = 0
    let total = 0
    for (let b = 0; b < batches; b++) {
      const t = b === batches - 1 ? tally(current) : tally(drawBatch(p, n, level, mode, count, batchSeed(b), pmf))
      covered += t.covered
      total += t.total
    }
    return { covered, total }
  }, [batches, current, p, n, level, mode, count, pmf])
  const exact = useMemo(() => exactCoverage(p, n, level, mode), [p, n, level, mode])
  const cur = tally(current)
  const anyZero = current.some((iv) => iv.zeroWidth)
  const nominal = Number(level) / 100
  const reset = () => {
    setP(I121_DEFAULT.p)
    setN(I121_DEFAULT.n)
    setLevel(I121_DEFAULT.level)
    setMode(I121_DEFAULT.mode)
    setCount(I121_DEFAULT.count)
    setHist({ key: `${I121_DEFAULT.p}|${I121_DEFAULT.n}|${I121_DEFAULT.level}|${I121_DEFAULT.mode}`, batches: 1 })
  }
  return (
    <Fig2
      id="i12-1"
      number="12.2"
      kind="Interactive"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title={'What does "95% confidence" mean? Repeat the experiment and watch the intervals.'}
      note="Each horizontal bar is one 95% (or chosen level) interval from a fresh sample; the vertical line is the fixed true probability. About 5% of the bars miss it, but you can never tell from one bar alone which kind it is. The exact coverage differs a little from the nominal level because the interval rests on the normal approximation to a discrete count."
    >
      <ControlGrid>
        <SliderField label="True probability p" value={p} min={0.05} max={0.95} step={0.01} onChange={setP} format={(v) => v.toFixed(2)} />
        <SliderField label="Sample size n" value={n} min={5} max={500} step={1} onChange={setN} format={(v) => String(v)} />
        <SliderField label="Number of intervals drawn" value={count} min={10} max={200} step={10} onChange={setCount} format={(v) => String(v)} />
      </ControlGrid>
      <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
        <div className="grid gap-1">
          <p className="text-sm text-ink">Confidence level</p>
          <Toggle label="Confidence level" value={level} onChange={(v) => setLevel(v as Level)} options={LEVELS} />
        </div>
        <div className="grid gap-1">
          <p className="text-sm text-ink">Standard deviation mode</p>
          <Toggle label="Standard deviation mode" value={mode} onChange={(v) => setMode(v as SigmaMode)} options={MODES} />
        </div>
      </div>
      <ButtonRow>
        <ActionButton onClick={() => setHist({ key, batches: batches + 1 })}>Draw new intervals</ActionButton>
        <ResetButton onClick={reset} />
      </ButtonRow>
      <div className="mt-4">
        <ChartPlot
          x={[0, 1]}
          y={[0, 1]}
          xTicks={(w) => (w < 420 ? [0, 0.25, 0.5, 0.75, 1] : [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1])}
          yTicks={[]}
          xLabel="estimated probability p̂ ± half-width"
          height={() => Math.min(560, Math.max(240, 70 + count * 4))}
          label={`${count} confidence intervals at the ${level} percent level, one per fresh sample of ${n}; the vertical line marks the true probability ${fmt(p, 2)}; ${cur.covered} of ${count} intervals cover it`}
        >
          {({ sx, box }) => {
            const rowH = (box.b - box.t) / current.length
            return (
              <g>
                {current.map((iv, i) => {
                  const y = box.t + (i + 0.5) * rowH
                  const colour = iv.covers ? 'var(--lib-c1)' : 'var(--lib-c2)'
                  const lo = Math.max(0, iv.lo)
                  const hi = Math.min(1, iv.hi)
                  const w = Math.min(2.5, Math.max(1, rowH * 0.55))
                  return (
                    <g key={i}>
                      {iv.zeroWidth ? null : <line x1={sx(lo)} x2={sx(hi)} y1={y} y2={y} style={{ stroke: colour }} strokeWidth={w} />}
                      {iv.lo < 0 ? <path d={`M${sx(0)},${y}l6,-${Math.max(2, w + 1)}v${2 * Math.max(2, w + 1)}z`} style={{ fill: colour }} /> : null}
                      {iv.hi > 1 ? <path d={`M${sx(1)},${y}l-6,-${Math.max(2, w + 1)}v${2 * Math.max(2, w + 1)}z`} style={{ fill: colour }} /> : null}
                      <circle cx={sx(iv.phat)} cy={y} r={Math.min(3.2, Math.max(1.5, rowH * 0.5))} style={{ fill: colour }} />
                    </g>
                  )
                })}
                <line x1={sx(p)} x2={sx(p)} y1={box.t} y2={box.b} style={{ stroke: 'var(--lib-c3)' }} strokeWidth={2} />
                <HaloText x={sx(p) + 5} y={box.t + 11} series="lib-c3" size={12}>true p = {fmt(p, 2)}</HaloText>
              </g>
            )
          }}
        </ChartPlot>
      </div>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'interval covers p' },
          { swatch: lineSwatch(STROKE[1]), label: 'interval misses p' },
          { swatch: lineSwatch(STROKE[2]), label: 'true probability p' },
        ]}
      />
      <div className="mt-4" role="img" aria-label={`Running fraction of intervals covering p: ${pct(running.total ? running.covered / running.total : 0)}; the nominal level ${level} percent is marked`}>
        <p className="mb-1 text-xs text-ink-muted">
          running fraction covered (marker: nominal {level}%)
        </p>
        <div className="relative h-3 w-full rounded-[2px] bg-ink-muted/15">
          <div className="h-3 rounded-[2px]" style={{ width: `${running.total ? (running.covered / running.total) * 100 : 0}%`, background: 'var(--lib-c1)' }} />
          <div className="absolute -top-1 h-5 w-[3px]" style={{ left: `calc(${nominal * 100}% - 1.5px)`, background: 'var(--lib-c4)' }} />
        </div>
      </div>
      <dl aria-live="polite" className="mt-4 space-y-1 text-sm leading-relaxed text-ink">
        <div>
          Intervals covering p: <span className="font-mono">{cur.total === 0 ? 'no intervals yet' : `${cur.covered} of ${cur.total} (${pct(cur.covered / cur.total)})`}</span>
        </div>
        <div>
          Running total: <span className="font-mono">{running.total === 0 ? 'no intervals yet' : `${running.covered} / ${running.total} (${pct(running.covered / running.total)})`}</span>
        </div>
        <div>
          Exact coverage of this procedure: <span className="font-mono">{exact.toFixed(4)}</span>
        </div>
      </dl>
      {anyZero ? <Status>zero-width interval (all outcomes equal)</Status> : null}
      <Hint>The running total restarts whenever p, n, the level or the mode changes, because intervals from different procedures should not be pooled. z = {Z_LEVEL[level]} for the {level}% level.</Hint>
    </Fig2>
  )
}

/* ───────────────────────── f12-2 ───────────────────────── */

function F122() {
  const fit = useMemo(() => f122Fit(), [])
  const lin = fit.linear
  const q = fit.quad
  const quadPts = useMemo(() => sampleFn((x) => q.intercept + q.slope * x * x, 0, 10, 120), [q])
  return (
    <Fig2
      id="f12-2"
      number="12.3"
      title="A straight line and a quadratic curve fitted by least squares to the same five points."
      note="The grey segments are the residuals of the straight line; least squares chooses the line that makes the sum of their squares smallest. The curve y = 4.09 x² − 3.07 comes from the same formulas applied to the pairs (x squared, y), so it is still a linear regression in the parameters."
    >
      <ChartPlot x={[0, 10]} y={[-100, 450]} xTicks={(w) => (w < 400 ? [0, 2, 4, 6, 8, 10] : [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10])} yTicks={[-100, -50, 0, 50, 100, 150, 200, 250, 300, 350, 400, 450]} yFormat={(v) => String(v).replace('-', '−')} xLabel="x" yLabel="y" height={() => 360} label={`Five data points with a straight least-squares line y equal ${f4(lin.slope)} x ${signed(lin.intercept)} and a quadratic curve y equal ${f4(q.slope)} x squared ${signed(q.intercept)}; vertical segments show the residuals of the straight line; the quadratic follows the points far more closely`}>
        {({ sx, sy, box }) => (
          <g>
            <line x1={box.l} x2={box.r} y1={sy(0)} y2={sy(0)} className="stroke-line" strokeWidth={1} />
            {F122_DATA.map(([x, y], i) => (
              <line key={i} x1={sx(x)} x2={sx(x)} y1={sy(y)} y2={sy(lin.intercept + lin.slope * x)} style={{ stroke: MUTED }} strokeWidth={2} />
            ))}
            <line x1={sx(0)} x2={sx(10)} y1={sy(lin.intercept)} y2={sy(lin.intercept + lin.slope * 10)} style={{ stroke: 'var(--lib-c2)' }} strokeWidth={2.5} />
            <path d={pathOf(quadPts, sx, sy)} fill="none" style={{ stroke: 'var(--lib-c3)' }} strokeWidth={2.5} />
            {F122_DATA.map(([x, y], i) => (
              <circle key={i} cx={sx(x)} cy={sy(y)} r={5} style={{ fill: 'var(--lib-c1)', stroke: 'var(--color-paper)' }} strokeWidth={1.5} />
            ))}
          </g>
        )}
      </ChartPlot>
      <LegendList>
        <LegendItem series="lib-c1">data: (0.8, −2.3), (2.5, 20.9), (5, 103.5), (7.3, 215.8), (9.1, 334)</LegendItem>
        <LegendItem series="lib-c2">
          line: y = {f4(lin.slope)} x {signed(lin.intercept)}; R² = {lin.r2.toFixed(3)}; sum of squared residuals {lin.sse.toFixed(1)}
        </LegendItem>
        <LegendItem series="lib-c3">
          quadratic: y = {f4(q.slope)} x² {signed(q.intercept)}; R² = {q.r2.toFixed(4)}; sum of squared residuals {q.sse.toFixed(2)}
        </LegendItem>
        <li>grey vertical segments: residuals of the straight line only</li>
      </LegendList>
      <div className="@container mt-3 overflow-x-auto">
        <table className="w-full text-sm">
          <caption className="label-mono mb-1 text-left text-ink-muted">residuals of the straight line (data − fitted)</caption>
          <thead>
            <tr className="text-left text-ink-muted">
              <th className="py-1 pr-4 font-normal">x</th>
              {F122_DATA.map(([x]) => (
                <th key={x} className="py-1 pr-4 font-mono font-normal">{x}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <th className="py-1 pr-4 text-left font-normal text-ink-muted">residual</th>
              {fit.residuals.map((r, i) => (
                <td key={i} className="py-1 pr-4 font-mono text-ink">{r.toFixed(2).replace('-', '−')}</td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </Fig2>
  )
}

/* ───────────────────────── f12-3 ───────────────────────── */

function F123() {
  const a = useMemo(() => Array.from({ length: 601 }, (_, i) => rocA(-15 + (39 * i) / 600)), [])
  const b = useMemo(() => Array.from({ length: 401 }, (_, i) => rocB(-4 + (9 * i) / 400)), [])
  const region = useMemo<[number, number][]>(() => [...a, [1, 1]], [a])
  const marksA = F123_MARKS_A.map((m, i) => ({ label: `A${i + 1}`, t: m.t, pt: rocA(m.t) }))
  const marksB = F123_MARKS_B.map((m, i) => ({ label: `B${i + 1}`, c: m.c, pt: rocB(m.c) }))
  return (
    <Fig2
      id="f12-3"
      number="12.5"
      title="The likelihood ratio test gives the best trade-off between the two error probabilities."
      note="Each point of a curve is one threshold. Moving along a curve trades a smaller α for a larger β. At α = 0.05 the nine-observation likelihood ratio test misses H₁ with probability 0.088, the single-observation test with probability 0.74."
    >
      <Plane x={[0, 1]} y={[0, 1]} maxHeight={520} tickStep={0.1} axisLabels={['α (false rejection)', 'β (miss)']} label="Trade-off curves of the false-rejection probability alpha against the miss probability beta: the likelihood ratio test on nine observations lies far below the test that uses only the first observation; at alpha equal 0.05 the miss probabilities are 0.0877 and 0.7405">
        <PlaneArea pts={region} series="muted" opacity={0.12} />
        <PlaneText at={[0.48, 0.38]} anchor="start" className="fill-ink text-[12px]">no test can lie below</PlaneText>
        <PlaneText at={[0.48, 0.31]} anchor="start" className="fill-ink text-[12px]">the lower curve (A)</PlaneText>
        <SeriesLine p={[0.05, 0]} d={[0, 1]} muted dashed width={1.5} />
        <PlaneText at={[0.05, 1]} anchor="start" offset={[6, 14]} series="lib-c3">α = 0.05</PlaneText>
        <Curve pts={b} series="lib-c2" width={2.5} />
        <Curve pts={a} series="lib-c1" width={2.5} />
        {[marksA[0], marksB[0]].map((m) => (
          <Arrow key={m.label} from={m.pt} to={[0, m.pt[1]]} muted width={1.25} dashed />
        ))}
        {marksA.map((m) => (
          <MarkDot key={m.label} at={m.pt} series="lib-c1" label={m.label} />
        ))}
        {marksB.map((m) => (
          <MarkDot key={m.label} at={m.pt} series="lib-c2" label={m.label} />
        ))}
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">A: likelihood ratio test on n = 9 observations (reject when ΣXᵢ &gt; t)</LegendItem>
        <LegendItem series="lib-c2">B: test using only X₁ (reject when X₁ &gt; c)</LegendItem>
        {marksA.map((m) => (
          <li key={m.label} className="font-mono">
            {m.label}: t = {m.t}, (α, β) = ({f4(m.pt[0])}, {f4(m.pt[1])})
          </li>
        ))}
        {marksB.map((m) => (
          <li key={m.label} className="font-mono">
            {m.label}: c = {m.c}, (α, β) = ({f4(m.pt[0])}, {f4(m.pt[1])})
          </li>
        ))}
        <li>dashed arrows: at α = 0.05, β = 0.0877 for A and β = 0.7405 for B</li>
      </LegendList>
      <Hint>Curves A and B are drawn over their full threshold range (t from −15 to 24, c from −4 to 5), so each runs from (0, 1) to (1, 0).</Hint>
    </Fig2>
  )
}

/** Dot with a short letter label, inside a <Plane>. */
function MarkDot({ at, series, label }: { at: [number, number]; series: 'lib-c1' | 'lib-c2'; label: string }) {
  return (
    <g>
      <SeriesDot at={at} series={series} r={4.5} />
      <PlaneText at={at} anchor="start" offset={[8, -7]} className="fill-ink text-[12px] font-semibold">{label}</PlaneText>
    </g>
  )
}

/* ───────────────────────── i12-2 ───────────────────────── */

function I122() {
  const [n, setN] = useState(I122_DEFAULT.n)
  const [mu1, setMu1] = useState(I122_DEFAULT.mu1)
  const [alphaMode, setAlphaMode] = useState(I122_DEFAULT.alphaMode)
  const [alpha, setAlpha] = useState(I122_DEFAULT.alpha)
  const [tManual, setTManual] = useState(Number(thresholdFromAlpha(I122_DEFAULT.alpha, I122_DEFAULT.n).toFixed(2)))
  const [limited, setLimited] = useState(false)
  const sd = 1 / Math.sqrt(n)
  const t = alphaMode ? thresholdFromAlpha(alpha, n) : tManual
  const aV = alphaOf(t, n)
  const bV = betaOf(t, n, mu1)
  const ymax = Math.sqrt(n) * normPdf(0) * 1.15
  const yStep = niceTicks(0, ymax, 4)[1] - niceTicks(0, ymax, 4)[0] || ymax / 4
  const [x0, x1] = I122_AXIS
  const tShown = Math.min(x1, Math.max(x0, t))
  const dens = (m: number) => (x: number) => Math.sqrt(n) * normPdf((x - m) * Math.sqrt(n))
  const rocPts = useMemo(() => Array.from({ length: 401 }, (_, i) => rocPoint(-6 + ((12 + mu1 * Math.sqrt(n)) * i) / 400, n, mu1)), [n, mu1])
  const reset = () => {
    setN(I122_DEFAULT.n)
    setMu1(I122_DEFAULT.mu1)
    setAlpha(I122_DEFAULT.alpha)
    setAlphaMode(true)
    setTManual(Number(thresholdFromAlpha(I122_DEFAULT.alpha, I122_DEFAULT.n).toFixed(2)))
    setLimited(false)
  }
  const toggleMode = (v: string) => {
    const on = v === 'on'
    if (!on) setTManual(Math.min(I122_T_RANGE[1], Math.max(I122_T_RANGE[0], Number(t.toFixed(2)))))
    setAlphaMode(on)
    setLimited(false)
  }
  return (
    <Fig2
      id="i12-2"
      number="12.4"
      kind="Interactive"
      title="Move the threshold, trade one error for the other, then collect more data."
      note="The blue and orange curves are the distribution of the sample mean when H₀ or H₁ is true. The shaded tails are the two error probabilities. Moving the threshold shifts the tails in opposite directions; raising n narrows both curves, so both tails shrink together."
    >
      <ControlGrid>
        <SliderField label="Sample size n" value={n} min={1} max={50} step={1} onChange={setN} format={(v) => String(v)} />
        <SliderField label="Alternative mean μ₁" value={mu1} min={0.2} max={3} step={0.1} onChange={setMu1} format={(v) => v.toFixed(1)} />
        {alphaMode ? (
          <SliderField label="α (false-rejection probability)" value={alpha} min={0.001} max={0.5} step={0.001} onChange={setAlpha} format={(v) => v.toFixed(3)} />
        ) : (
          <div>
            <StrictSliderField
              name="Threshold t"
              message="threshold limited to the plotted range (−1 to 3)"
              label="Threshold t on the sample mean"
              value={tManual}
              min={I122_T_RANGE[0]}
              max={I122_T_RANGE[1]}
              step={0.01}
              onChange={(v) => {
                setTManual(v)
                setLimited(false)
              }}
              format={(v) => v.toFixed(2)}
            />
          </div>
        )}
      </ControlGrid>
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-3">
        <div className="grid gap-1">
          <p className="text-sm text-ink">Choose threshold by α</p>
          <Toggle label="Choose threshold by alpha" value={alphaMode ? 'on' : 'off'} onChange={toggleMode} options={[{ value: 'on', label: 'on' }, { value: 'off', label: 'off' }]} />
        </div>
        <ResetButton onClick={reset} />
      </div>
      {limited ? <Status>threshold limited to the plotted range</Status> : null}
      <div className="mt-4">
        <Split
          side={
            <div>
              <p className="label-mono mb-1 text-ink-muted">α–β trade-off at this n and μ₁</p>
              <Plane x={[0, 1]} y={[0, 1]} maxHeight={220} tickStep={0.5} axisLabels={['α', 'β']} label={`Trade-off curve of alpha against beta for n equal ${n} and mu 1 equal ${fmt(mu1, 1)}; the dot marks the current threshold with alpha ${fmtProb(aV)} and beta ${fmtProb(bV)}`}>
                <Curve pts={rocPts} series="lib-c4" width={2} />
                <MarkerDot at={[aV, bV]} />
              </Plane>
            </div>
          }
        >
          <Plane x={[x0, x1]} y={[0, ymax]} equal={false} aspect={0.62} maxHeight={380} tickStep={[1, yStep]} axisLabels={['sample mean', 'density']} label={`Densities of the sample mean of ${n} observations under H0 (mean 0) and under H1 (mean ${fmt(mu1, 1)}), both with standard deviation ${fmt(sd, 3)}; the vertical threshold line at ${fmt(t, 3)} separates accept H0 on the left from reject H0 on the right; the tail of H0 right of it is alpha ${fmtProb(aV)} and the tail of H1 left of it is beta ${fmtProb(bV)}`}>
            <AreaUnder f={dens(0)} a={tShown} b={x1} series="lib-c1" opacity={0.4} samples={200} />
            <AreaUnder f={dens(mu1)} a={x0} b={tShown} series="lib-c2" opacity={0.4} samples={200} />
            <Curve pts={sampleFn(dens(0), x0, x1, 300)} series="lib-c1" width={2.25} />
            <Curve pts={sampleFn(dens(mu1), x0, x1, 300)} series="lib-c2" width={2.25} />
            <SeriesLine p={[tShown, 0]} d={[0, 1]} series="lib-c3" width={2.25} />
            <PlaneText at={[tShown, ymax]} anchor={tShown - x0 > 1.4 ? 'end' : 'start'} offset={[tShown - x0 > 1.4 ? -6 : 6, 14]} className="fill-ink text-[12px]">{tShown - x0 > 1.4 ? '← accept H₀' : 'accept H₀ ←'}</PlaneText>
            <PlaneText at={[tShown, ymax]} anchor={x1 - tShown > 1.4 ? 'start' : 'end'} offset={[x1 - tShown > 1.4 ? 6 : -6, 30]} className="fill-ink text-[12px]">{x1 - tShown > 1.4 ? 'reject H₀ →' : '→ reject H₀'}</PlaneText>
            {alphaMode ? (
              <MarkerDot at={[tShown, ymax * 0.9]} />
            ) : (
              <DragPoint
                at={[tShown, ymax * 0.9]}
                onChange={(pt) => {
                  const raw = pt[0]
                  const v = Math.min(I122_T_RANGE[1], Math.max(I122_T_RANGE[0], Number(raw.toFixed(2))))
                  setLimited(Math.abs(v - raw) > 1e-9)
                  setTManual(v)
                }}
                label="Threshold t"
                series="lib-c3"
                snap={0.01}
                step={0.01}
                shiftFactor={10}
              />
            )}
          </Plane>
        </Split>
      </div>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'sample mean under H₀ (shaded right of t: α)' },
          { swatch: lineSwatch(STROKE[1]), label: 'sample mean under H₁ (shaded left of t: β)' },
          { swatch: lineSwatch(STROKE[2]), label: 'threshold t' },
        ]}
      />
      <dl aria-live="polite" className="@container mt-4 grid grid-cols-1 gap-x-8 gap-y-2 text-sm @min-[30rem]:grid-cols-2">
        {[
          ['threshold on the sample mean', f3(t)],
          ['equivalent threshold on the sum, t·n', f3(t * n)],
          ['α (false rejection)', fmtProb(aV)],
          ['β (miss)', fmtProb(bV)],
        ].map(([k, v]) => (
          <div key={k} className="flex flex-wrap items-baseline justify-between gap-x-3 border-b border-line py-1">
            <dt className="text-ink-muted">{k}</dt>
            <dd className="font-mono text-ink">{v}</dd>
          </div>
        ))}
      </dl>
    </Fig2>
  )
}

/** A non-interactive filled marker (circle) at a data point inside a <Plane>. */
function MarkerDot({ at }: { at: [number, number] }) {
  return <SeriesDot at={at} series="lib-c3" r={5.5} />
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch12Visual({ id }: { id: string }) {
  switch (id) {
    case 'f12-1':
      return <F121 />
    case 'i12-1':
      return <I121 />
    case 'f12-2':
      return <F122 />
    case 'i12-2':
      return <I122 />
    case 'f12-3':
      return <F123 />
    default:
      return null
  }
}
