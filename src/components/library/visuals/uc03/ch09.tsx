import { useMemo, useState } from 'react'
import { ControlGrid, Legend, ResetButton, SliderField, Stat, StatGrid, Toggle, lineSwatch } from '@/components/long-form/chart-kit'
import { Dot, Plane, PlaneText, Poly, Segment } from '@/components/library/viz-kit'
import { ChartPlot, HaloText } from '@/components/library/prob-kit'
import { Scene3D, type Scene3DLine } from '@/components/library/surface-kit'
import { paramQuads, type P3 } from '@/components/library/view3d'
import { Area, BoxClip, Curve, Fig, Hint, Pt, STROKE, SW, Seg, Status, Tag, VLine, fx, sample, useSvgId } from './shared'
import {
  ALPHAS9,
  F91_DS,
  F91_X_MAX,
  F91_Y_MAX,
  F92_HALF,
  F92_MEAN,
  F92_PROJ,
  F92_RESID,
  F92_Z,
  F93_CIRCLE,
  F93_HAT,
  F93_N,
  F93_P1,
  F93_P2,
  F94_CHECK_NS,
  F94_NS,
  I91_DEFAULT,
  I91_X,
  I91_Y,
  I92_DEFAULT,
  P_RANGE,
  chi2Crit,
  chi2Pdf,
  circlePoints,
  coinTests,
  compareT,
  decision,
  dot3,
  euclid,
  pText,
  helmert,
  logLik,
  lrtLevel,
  normPdf,
  normSq3,
  parabola,
  planePoint,
  tPdf,
  waldBoundary,
  waldEllipse,
  waldLevel,
  waldStat,
} from './math-ch09'

const minus = (v: number) => String(v).replace('-', '−')
const boxSw = (i: number) => <span className={`block h-3 w-5 rounded-[2px] ${SW[i]}`} />

/* ───────────────────────── f9-1 ───────────────────────── */

const F91_SERIES = ['lib-c1', 'lib-c2', 'lib-c3', 'lib-c4', 'lib-c1'] as const

function F91Fig() {
  const clip = useSvgId()
  // Cubic spacing puts most of the points near 0, where the d = 1 and d = 2 densities change fastest.
  const xs = useMemo(() => Array.from({ length: 501 }, (_, i) => F91_X_MAX * (i / 500) ** 3), [])
  const curves = useMemo(() => F91_DS.map((d) => xs.map((x) => [x, Math.min(2, chi2Pdf(Math.max(x, 1e-9), d))] as [number, number])), [xs])
  const quant = useMemo(() => F91_DS.map((d) => chi2Crit(d)), [])
  const tail5 = useMemo(() => {
    const q = quant[3]
    return [[q, 0] as [number, number], ...sample((x) => chi2Pdf(x, 5), q, F91_X_MAX, 120), [F91_X_MAX, 0] as [number, number]]
  }, [quant])
  return (
    <Fig
      id="f9-1"
      number="9.1"
      title="Chi-square densities move right and spread out as the degrees of freedom grow."
      note="Each curve is the density of a sum of d squared independent standard Gaussians. As d grows the hump moves to the right (mean d) and widens (standard deviation √(2d)); the ticks mark the values exceeded with probability 5%, which are the thresholds of the chi-square tests in this chapter."
    >
      <ChartPlot x={[0, F91_X_MAX]} y={[0, F91_Y_MAX]} xTicks={(w) => (w < 420 ? [0, 5, 10, 15, 20, 25] : [0, 2.5, 5, 7.5, 10, 12.5, 15, 17.5, 20, 22.5, 25])} yTicks={[0, 0.1, 0.2, 0.3, 0.4, 0.5]} xFormat={(v) => String(v)} yFormat={(v) => v.toFixed(1)} xLabel="x" yLabel="density" height={(w) => Math.min(420, Math.max(300, w * 0.62))} label={`Chi-square densities for d = 1, 2, 3, 5 and 10 degrees of freedom on 0 to 25; the d = 1 curve is cut off at the top of the frame; ticks on the axis at the 95 percent quantiles ${quant.map((q) => q.toFixed(3)).join(', ')}; the tail beyond ${quant[3].toFixed(3)} for d = 5 is shaded with area 0.05`}>
        {(c) => (
          <g>
            <BoxClip c={c} id={clip} />
            <g clipPath={`url(#${clip})`}>
              <Area c={c} pts={tail5} series="lib-c4" opacity={0.3} />
              {curves.map((pts, i) => (
                <Curve key={F91_DS[i]} c={c} pts={pts} series={F91_SERIES[i]} dash={i === 4 ? '7 4' : undefined} />
              ))}
            </g>
            {quant.map((q, i) => (
              <g key={F91_DS[i]}>
                <line x1={c.sx(q)} x2={c.sx(q)} y1={c.box.b} y2={c.box.b - 10} style={{ stroke: `var(--${F91_SERIES[i]})` }} strokeWidth={3} />
                <HaloText x={c.sx(q)} y={c.box.b - 16 - (i % 3) * 13} anchor="middle" size={11} series={F91_SERIES[i]}>{q.toFixed(3)}</HaloText>
              </g>
            ))}
            <Tag c={c} x={quant[3] + 2.2} y={0.045} series="lib-c4" size={12}>area 0.05</Tag>
          </g>
        )}
      </ChartPlot>
      <Legend items={F91_DS.map((d, i) => ({ swatch: lineSwatch(STROKE[i % 4], i === 4 ? '7 4' : undefined), label: `d = ${d} (95% quantile ${quant[i].toFixed(3)})` }))} />
      <Hint>The d = 1 density is infinite at 0 and is clipped at the top of the frame instead of rescaling the axis; the shaded tail is the 5% beyond the d = 5 quantile.</Hint>
    </Fig>
  )
}

/* ───────────────────────── f9-2 ───────────────────────── */

const add3 = (a: P3, b: P3): P3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
const scale3 = (a: P3, s: number): P3 => [a[0] * s, a[1] * s, a[2] * s]
const unit3 = (a: P3): P3 => scale3(a, 1 / Math.sqrt(dot3(a, a)))

function F92Fig() {
  const patch = useMemo(() => paramQuads((u, v) => planePoint(u, v) as P3, [-F92_HALF, F92_HALF], [-F92_HALF, F92_HALF], 8, 8), [])
  const w = helmert(F92_Z)
  const z = F92_Z as P3
  const proj = F92_PROJ as P3
  const toOrigin = scale3(unit3(proj), -0.55)
  const toZ = scale3(unit3(F92_RESID as P3), 0.55)
  const lines: Scene3DLine[] = [
    { pts: [[-4, 0, 0], [8, 0, 0]], series: 'muted', width: 1, arrow: 'end' },
    { pts: [[0, -4, 0], [0, 8, 0]], series: 'muted', width: 1, arrow: 'end' },
    { pts: [[0, 0, -4], [0, 0, 8]], series: 'muted', width: 1, arrow: 'end' },
    { pts: [[0, 0, 0], [6, 6, 6]], series: 'lib-c2', width: 1 },
    { pts: [[0, 0, 0], F92_RESID as P3], series: 'lib-c3', width: 2, dashed: true, arrow: 'end' },
    { pts: [[0, 0, 0], z], series: 'lib-c1', width: 2.75, arrow: 'end' },
    { pts: [[0, 0, 0], proj], series: 'lib-c2', width: 2.75, arrow: 'end' },
    { pts: [proj, z], series: 'lib-c3', width: 2.75, arrow: 'end' },
    { pts: [add3(proj, toOrigin), add3(add3(proj, toOrigin), toZ), add3(proj, toZ)], series: 'lib-ink', width: 1.25 },
  ]
  return (
    <Fig
      id="f9-2"
      number="9.2"
      title="Cochran's theorem in three dimensions: the mean and the residuals live in perpendicular subspaces."
      note="The data vector (blue) is the sum of its projection onto the diagonal direction (1, 1, 1), which records the sample mean, and a residual perpendicular to it. Residuals always sum to zero, so they lie in the grey plane, which has dimension n − 1 = 2; for Gaussian data the two perpendicular pieces are independent."
    >
      <Scene3D
        view={[35, 20]}
        bounds={[[-5, 8], [-5, 8], [-5, 8]]}
        label="Three-dimensional view of the data vector z = (1, 4, 7), its projection (4, 4, 4) on the diagonal line through (1, 1, 1), and the residual (−3, 0, 3) from the projection to z, which lies in the grey plane x1 + x2 + x3 = 0 through the origin; a right angle is marked at the projection"
        quads={patch}
        quadSeries="lib-c4"
        quadOpacity={0.25}
        quadStroke="muted"
        lines={lines}
        dots={[{ at: proj, series: 'lib-c2', r: 3.5 }]}
        labels={[
          { at: z, text: 'data z = (1, 4, 7)', series: 'lib-c1', offset: [8, -8] },
          { at: proj, text: 'projection z̄1 = (4, 4, 4)', series: 'lib-c2', offset: [10, 16] },
          { at: [(proj[0] + z[0]) / 2, (proj[1] + z[1]) / 2, (proj[2] + z[2]) / 2], text: 'residual (−3, 0, 3)', series: 'lib-c3', anchor: 'end', offset: [-10, -4] },
          { at: [8, 0, 0], text: 'x₁', series: 'muted', offset: [6, 14] },
          { at: [0, 8, 0], text: 'x₂', series: 'muted', offset: [6, 4] },
          { at: [0, 0, 8], text: 'x₃', series: 'muted', offset: [8, 4] },
          { at: [4, -4, 0], text: 'plane x₁ + x₂ + x₃ = 0', series: 'muted', anchor: 'middle', offset: [0, 18] },
        ]}
        maxHeight={420}
      />
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'data z = (1, 4, 7)' },
          { swatch: lineSwatch(STROKE[1]), label: 'projection z̄1 = (4, 4, 4), z̄ = 4' },
          { swatch: lineSwatch(STROKE[2]), label: 'residual z − z̄1 = (−3, 0, 3)' },
          { swatch: lineSwatch(STROKE[2], '6 4'), label: 'the residual drawn from the origin, inside the plane' },
        ]}
      />
      <p className="mt-3 inline-block rounded-sm border border-line px-3 py-1.5 font-mono text-sm text-ink">
        {normSq3(proj)} + {normSq3(F92_RESID as P3)} = {normSq3(z)}
      </p>
      <ul className="mt-3 space-y-1 font-mono text-xs text-ink-muted">
        <li>|z̄1|² = {normSq3(proj)}, |z − z̄1|² = {normSq3(F92_RESID as P3)}, |z|² = {normSq3(z)}; z̄ = {F92_MEAN}</li>
        <li>Helmert coordinates of z: w₁ = {fx(w[0], 3)}, w₂ = {fx(w[1], 3)}, w₃ = {fx(w[2], 3)}</li>
      </ul>
    </Fig>
  )
}

/* ───────────────────────── i9-1 ───────────────────────── */

function I91Fig() {
  const [d, setD] = useState<number>(I91_DEFAULT.d)
  const [alpha, setAlpha] = useState<number>(I91_DEFAULT.alpha)
  const hatch = useSvgId()
  const r = compareT(d, alpha)
  const [x0, x1] = I91_X
  const tCurve = useMemo(() => sample((x) => tPdf(x, d), x0, x1, 400), [d, x0, x1])
  const gCurve = useMemo(() => sample(normPdf, x0, x1, 300), [x0, x1])
  const off = r.qt > x1
  const edge = Math.min(r.qt, x1)
  const tail = (a: number, b: number) => [[a, 0] as [number, number], ...sample((x) => tPdf(x, d), a, b, 80), [b, 0] as [number, number]]
  const reset = () => {
    setD(I91_DEFAULT.d)
    setAlpha(I91_DEFAULT.alpha)
  }
  const qzText = r.qz.toFixed(3)
  return (
    <Fig
      id="i9-1"
      number="9.3"
      kind="Interactive"
      title="Student's t against the Gaussian: how the tails, the honest cut-off and the error of using 1.96 depend on the degrees of freedom."
      note="The solid curve is Student's t with d degrees of freedom, the law of the studentized mean of d + 1 Gaussian observations; the dashed curve is the standard Gaussian. The shaded tails have total area α; the hatched strips show how much extra probability a test using the Gaussian cut-off would wrongly reject. Only d and α change; the Gaussian stays fixed."
    >
      <ControlGrid max={2}>
        <SliderField label="Degrees of freedom d" value={d} min={1} max={100} step={1} onChange={setD} format={(v) => String(v)} />
        <Toggle label="Level α" value={String(alpha)} onChange={(v) => setAlpha(Number(v))} options={ALPHAS9.map((a) => ({ value: String(a), label: a.toFixed(2) }))} />
      </ControlGrid>
      <div className="mt-3">
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-4">
        <ChartPlot x={I91_X} y={I91_Y} xTicks={[-6, -4, -2, 0, 2, 4, 6]} yTicks={[0, 0.1, 0.2, 0.3, 0.4]} xFormat={minus} yFormat={(v) => v.toFixed(1)} xLabel="t" yLabel="density" height={(w) => Math.min(400, Math.max(270, w * 0.58))} label={`Student t density with ${d} degrees of freedom (solid) and the standard Gaussian (dashed); the two tails beyond ±${r.qt.toFixed(3)} have total area ${alpha}; the Gaussian cut-off ±${qzText} is dashed and the strips between the two cut-offs are hatched${off ? '; the t cut-off lies beyond the plotted range and is shown by an arrow at the frame edge' : ''}`}>
          {(c) => (
            <g>
              <defs>
                <pattern id={hatch} patternUnits="userSpaceOnUse" width={6} height={6} patternTransform="rotate(45)">
                  <line x1={0} y1={0} x2={0} y2={6} style={{ stroke: 'var(--lib-c3)' }} strokeWidth={2.5} />
                </pattern>
              </defs>
              {!off ? (
                <g>
                  <Area c={c} pts={tail(r.qt, x1)} series="lib-c1" opacity={0.35} />
                  <Area c={c} pts={tail(x0, -r.qt)} series="lib-c1" opacity={0.35} />
                </g>
              ) : null}
              {[1, -1].map((s) => {
                const a = s * r.qz
                const b = s * edge
                const pts = tail(Math.min(a, b), Math.max(a, b))
                const dpath = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${c.sx(x).toFixed(2)},${c.sy(y).toFixed(2)}`).join('') + 'Z'
                return <path key={s} d={dpath} style={{ fill: `url(#${hatch})` }} />
              })}
              <Curve c={c} pts={gCurve} series="lib-c2" dash="7 4" />
              <Curve c={c} pts={tCurve} series="lib-c1" />
              <VLine c={c} x={r.qz} series="lib-c2" dash="6 4" />
              <VLine c={c} x={-r.qz} series="lib-c2" dash="6 4" />
              {!off ? (
                <g>
                  <VLine c={c} x={r.qt} series="lib-c1" width={2} />
                  <VLine c={c} x={-r.qt} series="lib-c1" width={2} />
                </g>
              ) : null}
              <HaloText x={c.sx(r.qz) + 5} y={c.box.t + 14} size={11} series="lib-c2">±{qzText}</HaloText>
              {!off ? (
                <HaloText x={c.sx(r.qt) + 5} y={c.box.t + 30} size={11} series="lib-c1">±{r.qt.toFixed(3)}</HaloText>
              ) : (
                <g>
                  <HaloText x={c.box.r - 6} y={c.box.t + 48} anchor="end" size={11} series="lib-c1">{`${r.qt.toFixed(3)} →`}</HaloText>
                  <HaloText x={c.box.l + 6} y={c.box.t + 48} anchor="start" size={11} series="lib-c1">{`← −${r.qt.toFixed(3)}`}</HaloText>
                </g>
              )}
              <HaloText x={c.sx(0)} y={c.box.b - 10} anchor="middle" size={11} series="lib-c3">hatched: extra false rejections</HaloText>
            </g>
          )}
        </ChartPlot>
      </div>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: `Student t, d = ${d}` },
          { swatch: lineSwatch(STROKE[1], '7 4'), label: 'standard Gaussian' },
          { swatch: boxSw(0), label: `tails beyond ±q_t, total area ${alpha}` },
          { swatch: boxSw(2), label: 'extra false rejections of the Gaussian cut-off' },
        ]}
      />
      <StatGrid cols={3}>
        <Stat label="Cut-off q_α/2 of t_d" value={r.qt.toFixed(3)} emphasis />
        <Stat label="Cut-off q_α/2 of N(0, 1)" value={qzText} />
        <Stat label="True level with the Gaussian cut-off, P(|t_d| > q_z)" value={r.naive.toFixed(3)} emphasis />
        <Stat label="Ratio true level / α" value={r.ratio.toFixed(2)} />
        <Stat label="Variance of t_d, d/(d − 2)" value={r.variance === null ? 'infinite (d ≤ 2)' : r.variance.toFixed(3)} />
      </StatGrid>
      {d === 1 ? <Status>t₁ is the Cauchy distribution: no mean.</Status> : null}
      {off ? <Status>The cut-off {r.qt.toFixed(3)} lies outside the plotted range [−6, 6]; it is shown by an arrow at the frame edge.</Status> : null}
    </Fig>
  )
}

/* ───────────────────────── f9-3 ───────────────────────── */

function F93Fig() {
  const ell = useMemo(() => waldEllipse(), [])
  const boundary = useMemo(() => waldBoundary(), [])
  const circle = useMemo(() => circlePoints(F93_CIRCLE), [])
  const t1 = waldStat(F93_P1)
  const t2 = waldStat(F93_P2)
  const d1 = euclid(F93_P1)
  const d2 = euclid(F93_P2)
  const end = (i: 0 | 1, s: number): [number, number] => [F93_HAT[0] + s * ell.semi[i] * ell.vectors[i][0], F93_HAT[1] + s * ell.semi[i] * ell.vectors[i][1]]
  const cross = 0.03
  return (
    <Fig
      id="f9-3"
      number="9.4"
      title="Wald's test measures distance in the geometry of the Fisher information: its acceptance region is an ellipse, not a circle."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note="The ellipse contains the null values θ₀ that Wald's test would not reject given this MLE and Fisher information; the dashed circle is what an unweighted distance would use. P1 is closer to the estimate than P2 yet is rejected, because it lies in the direction in which the data are most informative. The numbers are an author-built illustration."
    >
      <Plane x={[0.5, 1.9]} y={[0.2, 1.6]} tickStep={0.2} axisLabels={['θ₁', 'θ₂']} label={`Wald acceptance ellipse at level 5 percent around the MLE (1.2, 0.9) with semi-axes ${ell.semi[0].toFixed(3)} along (0.862, 0.507) and ${ell.semi[1].toFixed(3)} along (0.507, −0.862), and a dashed circle of radius 0.40; point P1 = (1.46, 1.05) at distance ${d1.toFixed(3)} is rejected with T = ${t1.toFixed(2)}, point P2 = (1.40, 0.55) at distance ${d2.toFixed(3)} is not rejected with T = ${t2.toFixed(2)}`}>
        <Poly pts={boundary} series="lib-c1" opacity={0.3} width={2.25} />
        <Poly pts={circle} series="lib-c4" opacity={0} width={2} dashed />
        <Segment a={end(0, -1)} b={end(0, 1)} className="stroke-[var(--lib-c1)]" width={1.25} />
        <Segment a={end(1, -1)} b={end(1, 1)} className="stroke-[var(--lib-c1)]" width={1.25} />
        <Segment a={F93_HAT} b={F93_P1} className="stroke-ink-muted" width={1.25} />
        <Segment a={F93_HAT} b={F93_P2} className="stroke-ink-muted" width={1.25} />
        <Segment a={[F93_P1[0] - cross, F93_P1[1] - cross]} b={[F93_P1[0] + cross, F93_P1[1] + cross]} className="stroke-[var(--lib-c3)]" width={3} />
        <Segment a={[F93_P1[0] - cross, F93_P1[1] + cross]} b={[F93_P1[0] + cross, F93_P1[1] - cross]} className="stroke-[var(--lib-c3)]" width={3} />
        <Dot at={F93_P2} className="fill-[var(--lib-c2)]" r={5} />
        <Dot at={F93_HAT} className="fill-ink" r={5} />
        <PlaneText at={[1.23, 0.84]} anchor="start">MLE (1.2, 0.9)</PlaneText>
        <PlaneText at={[1.88, 1.2]} anchor="end" series="lib-c3">P1: T = {t1.toFixed(2)}, rejected</PlaneText>
        <PlaneText at={[1.88, 0.5]} anchor="end" series="lib-c2">P2: T = {t2.toFixed(2)}, not rejected</PlaneText>
        <PlaneText at={[0.52, 1.5]} anchor="start" series="lib-c1">Wald acceptance region, level 5%</PlaneText>
        <PlaneText at={[0.52, 0.32]} anchor="start" series="lib-c4">Euclidean radius {F93_CIRCLE.toFixed(2)}</PlaneText>
      </Plane>
      <Legend
        items={[
          { swatch: boxSw(0), label: 'Wald acceptance region, level 5%' },
          { swatch: lineSwatch(STROKE[3], '6 4'), label: `Euclidean circle, radius ${F93_CIRCLE.toFixed(2)}` },
          { swatch: lineSwatch(STROKE[0]), label: `high information (along (0.862, 0.507)), half-length ${ell.semi[0].toFixed(3)}` },
          { swatch: lineSwatch(STROKE[0]), label: `low information (along (0.507, −0.862)), half-length ${ell.semi[1].toFixed(3)}` },
        ]}
      />
      <ul className="mt-3 space-y-1 font-mono text-xs text-ink-muted">
        <li>n = {F93_N}, I = [[2, 0.9], [0.9, 1]], eigenvalues {ell.values[0].toFixed(3)} and {ell.values[1].toFixed(3)}</li>
        <li>P1 = (1.46, 1.05): distance {d1.toFixed(3)}, T = {t1.toFixed(2)}, rejected</li>
        <li>P2 = (1.40, 0.55): distance {d2.toFixed(3)}, T = {t2.toFixed(2)}, not rejected</li>
      </ul>
    </Fig>
  )
}

/* ───────────────────────── f9-4 ───────────────────────── */

function F94Fig() {
  const lg = (n: number) => Math.log10(n)
  const wald = useMemo(() => F94_NS.map((n) => [lg(n), waldLevel(n)] as [number, number]), [])
  const lrt = useMemo(() => F94_NS.map((n) => [lg(n), lrtLevel(n)] as [number, number]), [])
  return (
    <Fig
      id="f9-4"
      number="9.5"
      title="True level of the chi-square-calibrated Wald and likelihood ratio tests for a Gaussian mean, against the sample size."
      note="Each curve is the exact probability that a nominal 5% test, calibrated with the chi-square limit, rejects a true null hypothesis about a Gaussian mean. The model and the nominal level are fixed; only the sample size varies. Both asymptotic tests reject too often in small samples, while Student's exact test, which is the same likelihood ratio test calibrated with the t distribution, does not."
    >
      <ChartPlot x={[lg(3), 2]} y={[0.04, 0.26]} xTicks={[3, 5, 10, 20, 50, 100].map(lg)} yTicks={[0.05, 0.1, 0.15, 0.2, 0.25]} xFormat={(v) => String(Math.round(10 ** v))} yFormat={(v) => v.toFixed(2)} xLabel="sample size n (logarithmic scale)" yLabel="true level" height={(w) => Math.min(420, Math.max(290, w * 0.62))} label="True rejection probability under the null of the chi-square-calibrated Wald test and likelihood ratio test for a Gaussian mean against the sample size n from 3 to 100 on a logarithmic axis; both start above 0.05 (0.251 and 0.150 at n = 3), fall toward it (0.096 and 0.070 at n = 10), and the dashed line at 0.05 is Student's exact test">
        {(c) => (
          <g>
            <Seg c={c} a={[lg(3), 0.05]} b={[2, 0.05]} series="lib-c2" dash="7 4" width={2} />
            <Curve c={c} pts={wald} series="lib-c3" />
            <Curve c={c} pts={lrt} series="lib-c1" />
            {F94_CHECK_NS.map((n) => (
              <g key={n}>
                <Pt c={c} x={lg(n)} y={waldLevel(n)} series="lib-c3" r={3.5} />
                <Pt c={c} x={lg(n)} y={lrtLevel(n)} series="lib-c1" r={3.5} />
              </g>
            ))}
            <Tag c={c} x={lg(3) + 0.03} y={0.0575} series="lib-c2" size={12}>Student's test: exactly 0.05</Tag>
            <Tag c={c} x={lg(10) + 0.07} y={0.135} series="lib-ink" size={12}>n = 10: LRT 0.070, Wald 0.096</Tag>
          </g>
        )}
      </ChartPlot>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[2]), label: 'Wald (χ²-calibrated)' },
          { swatch: lineSwatch(STROKE[0]), label: 'likelihood ratio (χ²-calibrated)' },
          { swatch: lineSwatch(STROKE[1], '7 4'), label: "Student's test: exactly 0.05" },
        ]}
      />
      <ul className="mt-3 space-y-1 font-mono text-xs text-ink-muted">
        {F94_CHECK_NS.map((n) => (
          <li key={n}>
            n = {n}: LRT {lrtLevel(n).toFixed(3)}, Wald {waldLevel(n).toFixed(3)}
          </li>
        ))}
      </ul>
    </Fig>
  )
}

/* ───────────────────────── i9-2 ───────────────────────── */

function I92Fig() {
  const clip = useSvgId()
  const [n, setN] = useState<number>(I92_DEFAULT.n)
  const [k, setK] = useState<number>(I92_DEFAULT.k)
  const [p0, setP0] = useState<number>(I92_DEFAULT.p0)
  const kEff = Math.min(k, n)
  const t = coinTests(n, kEff, p0)
  const [pa, pb] = P_RANGE
  const yLo = t.lMax - 0.6
  const yHi = t.lMax + 0.05
  const lCurve = useMemo(() => sample((p) => logLik(t.hat, p), pa, pb, 300), [t.hat, pa, pb])
  const interior = t.tW !== null
  const qCurve = useMemo(() => (interior ? sample((p) => parabola(t.hat, p) as number, pa, pb, 300) : []), [interior, t.hat, pa, pb])
  const hatX = Math.min(pb, Math.max(pa, t.hat))
  const side = p0 > 0.65 ? 'left' : p0 < 0.35 ? 'right' : 'split'
  const offScale = t.lNull < yLo || (t.qNull !== null && t.qNull < yLo)
  const reset = () => {
    setN(I92_DEFAULT.n)
    setK(I92_DEFAULT.k)
    setP0(I92_DEFAULT.p0)
  }
  const dropLR = t.lMax - t.lNull
  const dropW = t.qNull === null ? null : t.lMax - t.qNull
  return (
    <Fig
      id="i9-2"
      number="9.6"
      kind="Interactive"
      title="Likelihood ratio versus Wald for a coin: the true drop of the log-likelihood against the drop of its parabola."
      note="The solid curve is the log-likelihood per toss, maximal at the observed frequency; the dashed parabola has the same peak and the curvature given by the Fisher information. Twice n times the solid drop at p₀ is the likelihood ratio statistic; twice n times the dashed drop is Wald's. Only n, the number of heads and p₀ change."
    >
      <ControlGrid>
        <SliderField label="Number of tosses n" value={n} min={5} max={500} step={1} onChange={(v) => { setN(v); setK((q) => Math.min(q, v)) }} format={(v) => String(v)} />
        <SliderField label="Number of heads k" value={kEff} min={0} max={n} step={1} onChange={setK} format={(v) => String(v)} />
        <SliderField label="Null value p₀" value={p0} min={0.05} max={0.95} step={0.01} onChange={setP0} format={(v) => v.toFixed(2)} />
      </ControlGrid>
      <div className="mt-3">
        <ResetButton onClick={reset} />
      </div>
      {k > n ? <Status>k was clamped to n = {n}.</Status> : null}
      <div className="mt-4">
        <ChartPlot x={[pa, pb]} y={[yLo, yHi]} xTicks={[0, 0.2, 0.4, 0.6, 0.8, 1].filter((v) => v >= pa && v <= pb).concat([pa, pb])} yTicks={[-0.6, -0.5, -0.4, -0.3, -0.2, -0.1, 0].map((v) => t.lMax + v)} xFormat={(v) => v.toFixed(2)} yFormat={(v) => fx(v - t.lMax, 1)} xLabel="p" yLabel="log-likelihood relative to its maximum" height={(w) => Math.min(420, Math.max(290, w * 0.62))} label={`Per-observation log-likelihood of a Bernoulli parameter p (solid) for ${kEff} heads in ${n} tosses with the maximum at ${t.hat.toFixed(3)}${interior ? ' and its quadratic approximation (dashed)' : '; the quadratic approximation does not exist because the estimate is on the boundary'}; at the null value ${p0.toFixed(2)} the likelihood ratio drop is ${fx(dropLR, 5)}${dropW === null ? '' : ` and the Wald drop is ${fx(dropW, 5)}`}`}>
          {(c) => {
            const xl = c.sx(p0 - 0.008)
            const xw = c.sx(p0 + 0.008)
            const yMax = c.sy(t.lMax)
            const yL = c.sy(t.lNull)
            const yW = t.qNull === null ? 0 : c.sy(t.qNull)
            const lblL = side === 'right' ? xw + 8 : xl - 8
            const mid = (a: number, b: number) => (a + b) / 2
            return (
              <g>
                <BoxClip c={c} id={clip} />
                <g clipPath={`url(#${clip})`}>
                  <Seg c={c} a={[pa, t.lMax]} b={[pb, t.lMax]} series="muted" dash="2 3" />
                  <VLine c={c} x={p0} series="lib-c4" width={1.5} />
                  <VLine c={c} x={hatX} series="lib-ink" width={1.5} muted={false} />
                  {interior ? <Curve c={c} pts={qCurve} series="lib-c2" dash="7 4" /> : null}
                  <Curve c={c} pts={lCurve} series="lib-c1" />
                  <line x1={xl} x2={xl} y1={yMax} y2={yL} style={{ stroke: 'var(--lib-c1)' }} strokeWidth={4} />
                  {interior ? <line x1={xw} x2={xw} y1={yMax} y2={yW} style={{ stroke: 'var(--lib-c2)' }} strokeWidth={4} /> : null}
                </g>
                <HaloText x={c.sx(hatX) + (hatX > 0.7 ? -5 : 5)} y={c.box.t + 14} anchor={hatX > 0.7 ? 'end' : 'start'} size={11}>{t.hat > pb || t.hat < pa ? `MLE p̂ = ${t.hat.toFixed(0)} (edge)` : 'MLE'}</HaloText>
                <HaloText x={c.sx(p0) + (p0 > 0.7 ? -5 : 5)} y={c.box.t + 30} anchor={p0 > 0.7 ? 'end' : 'start'} size={11} series="lib-c4">null p₀</HaloText>
                <HaloText x={lblL} y={Math.min(c.box.b - 6, mid(yMax, yL) - (side === 'split' ? 0 : 7))} anchor={side === 'right' ? 'start' : 'end'} size={11} series="lib-c1">LRT drop</HaloText>
                {interior ? <HaloText x={side === 'left' ? xl - 8 : xw + 8} y={Math.min(c.box.b - 6, mid(yMax, yW) + (side === 'split' ? 0 : 9))} anchor={side === 'left' ? 'end' : 'start'} size={11} series="lib-c2">Wald drop</HaloText> : null}
              </g>
            )
          }}
        </ChartPlot>
      </div>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'log-likelihood l(p)' },
          ...(interior ? [{ swatch: lineSwatch(STROKE[1], '7 4'), label: 'parabola Q(p), curvature n·I(p̂)' }] : []),
          { swatch: lineSwatch('stroke-ink'), label: 'MLE p̂' },
          { swatch: lineSwatch(STROKE[3]), label: 'null value p₀' },
        ]}
      />
      <StatGrid cols={3}>
        <Stat label="MLE p̂ = k/n" value={t.hat.toFixed(3)} />
        <Stat label="T_LR (likelihood ratio)" value={t.tLR.toFixed(3)} sub={`${pText(t.pLR)} · ${decision(t.pLR)}`} emphasis />
        <Stat label="T_W (Wald, I(p̂))" value={t.tW === null ? 'not defined' : t.tW.toFixed(3)} sub={t.tW === null ? 'p̂ on the boundary: I(p̂) is infinite · decision -' : `${pText(t.pW)} · ${decision(t.pW)}`} emphasis />
        <Stat label="T_S (Wald with I(p₀))" value={t.tS.toFixed(3)} sub={`${pText(t.pS)} · ${decision(t.pS)}`} />
        <Stat label="Ratio T_W / T_LR" value={t.tW === null || !(t.tLR > 0) ? '—' : (t.tW / t.tLR).toFixed(2)} />
      </StatGrid>
      {t.tW === null ? <Status>T_W is not defined (p̂ on the boundary: I(p̂) is infinite); the parabola is hidden. T_LR and T_S remain finite.</Status> : null}
      {offScale ? <Status>The drop at p₀ is larger than the plotted range; the brackets are cut at the bottom of the frame.</Status> : null}
      <Hint>Null decisions are taken at the 5% level against the chi-square(1) limit: p = 2(1 − Φ(√T)). p-values below 0.0005 are shown as “&lt; 0.001”.</Hint>
    </Fig>
  )
}

export function Ch09Visual({ id }: { id: string }) {
  switch (id) {
    case 'f9-1':
      return <F91Fig />
    case 'f9-2':
      return <F92Fig />
    case 'i9-1':
      return <I91Fig />
    case 'f9-3':
      return <F93Fig />
    case 'f9-4':
      return <F94Fig />
    case 'i9-2':
      return <I92Fig />
    default:
      return null
  }
}
