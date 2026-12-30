import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, Toggle, niceTicks } from '@/components/long-form/chart-kit'
import { InlineMath } from '@/components/portable-text/math'
import { ActionButton, DragPoint, LegendItem, Plane, PlaneText, PolyLine, SeriesLine, StrictSliderField, fmt, usePlane, type Vec2 } from '@/components/library/viz-kit'
import { ChartPlot, HaloText } from '@/components/library/prob-kit'
import { Scene3D, type Scene3DLabel, type Scene3DLine } from '@/components/library/surface-kit'
import type { P3, Quad3 } from '@/components/library/view3d'
import { Fig, Lines, MarkerSwatch, signed } from './shared'
import { Area, ClipBox, HRule, Inactive, Trace, VRule, areaUnder, sample } from './chart'
import {
  F61,
  F62,
  F63,
  F64,
  F65_D2,
  I62_CRIT,
  I62_X,
  I62_Y,
  I61_N,
  SERIES,
  ar1Reference,
  changeTest,
  f24Pdf,
  f24Upper,
  f61Projection,
  fitAt,
  fitBasis,
  normalPdf,
  ridgeFactor,
  t4Pdf,
  tTwoSidedP,
  type Basis,
} from './math-ch06'

const minus = (s: string) => s.replace('-', '−')
const fmtP = (p: number) => (p < 0.0001 ? '< 0.0001' : fmt(p, 4))

/* ───────────── f6-1 ───────────── */

function F61Fig() {
  const r = useMemo(() => f61Projection(), [])
  const { x1, x2, y } = F61
  const yhat = r.yhat as P3
  const eps = r.eps as P3
  const corner = (a: number, b: number): P3 => [a * x1[0] + b * x2[0], a * x1[1] + b * x2[1], a * x1[2] + b * x2[2]]
  const quad: Quad3 = { pts: [corner(-0.5, -0.5), corner(2, -0.5), corner(2, 2), corner(-0.5, 2)], z: 1.5, series: 'lib-c4', opacity: 0.2 }
  const nrm = (v: P3) => Math.hypot(...v)
  const s = 0.35
  const u = yhat.map((v) => -v / nrm(yhat)) as P3
  const v = eps.map((e) => e / nrm(eps)) as P3
  const at = (a: number, b: number): P3 => [yhat[0] + a * u[0] + b * v[0], yhat[1] + a * u[1] + b * v[1], yhat[2] + a * u[2] + b * v[2]]
  const lines: Scene3DLine[] = [
    { pts: [[-1, 0, 0], [4.5, 0, 0]], series: 'muted', width: 1, arrow: 'end', under: true },
    { pts: [[0, -1, 0], [0, 4.5, 0]], series: 'muted', width: 1, arrow: 'end', under: true },
    { pts: [[0, 0, -1], [0, 0, 4.5]], series: 'muted', width: 1, arrow: 'end', under: true },
    { pts: [[0, 0, 0], x1 as P3], series: 'lib-c2', width: 1.5, arrow: 'end' },
    { pts: [[0, 0, 0], x2 as P3], series: 'lib-c2', width: 1.5, arrow: 'end' },
    { pts: [[0, 0, 0], y as P3], series: 'lib-c1', width: 3.5, arrow: 'end' },
    { pts: [[0, 0, 0], yhat], series: 'lib-c3', width: 3.5, arrow: 'end' },
    { pts: [yhat, y as P3], series: 'lib-c4', width: 2.5, dashed: true },
    { pts: [at(s, 0), at(s, s), at(0, s)], series: 'lib-ink', width: 1.5 },
  ]
  const labels: Scene3DLabel[] = [
    { at: [4.5, 0, 0], text: 'y₁', series: 'muted', offset: [6, 4] },
    { at: [0, 4.5, 0], text: 'y₂', series: 'muted', offset: [6, 4] },
    { at: [0, 0, 4.5], text: 'y₃', series: 'muted', offset: [-4, -8], anchor: 'end' },
    { at: x1 as P3, text: 'x₁', series: 'lib-c2', offset: [6, 4], minWidth: 0 },
    { at: x2 as P3, text: 'x₂', series: 'lib-c2', offset: [-6, 4], anchor: 'end', minWidth: 0 },
    { at: y as P3, text: 'y', series: 'lib-c1', offset: [8, -4] },
    { at: yhat, text: 'ŷ', series: 'lib-c3', offset: [-8, 14], anchor: 'end' },
    { at: [(yhat[0] + y[0]) / 2, (yhat[1] + y[1]) / 2, (yhat[2] + y[2]) / 2], text: 'ε̂ = y − ŷ', series: 'lib-c4', offset: [10, 4], minWidth: 380 },
    { at: corner(2, 2), text: 'column space of X', series: 'muted', offset: [-4, -8], anchor: 'end', minWidth: 380 },
  ]
  return (
    <Fig
      id="f6-1"
      number="6.1"
      title="Least squares drops a perpendicular from y onto the column space of X."
      note="The response y = (1, 1, 4) and the plane spanned by the columns (1, 1, 1) and (0, 1, 2). The fitted vector ŷ = (0.5, 2, 3.5) is the foot of the perpendicular from y; the residual (0.5, −1, 0.5) is orthogonal to both columns, which is what the normal equations say."
    >
      <Scene3D
        view={[35, 20]}
        bounds={[[-1, 4.5], [-1, 4.5], [-1.5, 6.5]]}
        label="Three-dimensional view: the plane spanned by the columns x1 = (1, 1, 1) and x2 = (0, 1, 2), the response y = (1, 1, 4), its projection ŷ = (0.5, 2, 3.5) lying in the plane, and the dashed residual from ŷ to y with a right-angle marker at ŷ"
        quads={[quad]}
        quadSeries="lib-c4"
        quadOpacity={0.2}
        quadStroke="muted"
        lines={lines}
        dots={[{ at: yhat, series: 'lib-c3', r: 4 }, { at: y as P3, series: 'lib-c1', r: 4 }]}
        labels={labels}
        maxHeight={460}
        aspectPad={30}
      />
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c2">Columns x₁ = (1, 1, 1) and x₂ = (0, 1, 2) (thin); the translucent parallelogram is the column space of X</LegendItem>
        <LegendItem series="lib-c1">Response y = (1, 1, 4) (thick)</LegendItem>
        <LegendItem series="lib-c3">Fitted vector ŷ = 0.5 x₁ + 1.5 x₂ = (0.5, 2, 3.5), in the plane (thick)</LegendItem>
        <LegendItem series="lib-c4">Residual ε̂ = y − ŷ = (0.5, −1, 0.5) (dashed); the small square marks the right angle at ŷ</LegendItem>
      </ul>
      <p className="mt-3 rounded-sm border border-line px-3 py-2 text-sm text-ink" role="note">
        ‖y‖² = {fmt(r.yy, 0)} = {fmt(r.yhatNorm2, 1)} + {fmt(r.epsNorm2, 1)}; ε̂·x₁ = {fmt(r.dotX1, 0)}, ε̂·x₂ = {fmt(r.dotX2, 0)}
      </p>
    </Fig>
  )
}

/* ───────────── f6-2 ───────────── */

function F62Fig() {
  const t4 = useMemo(() => sample(t4Pdf, -5, 5, 320), [])
  const nrm = useMemo(() => sample(normalPdf, -5, 5, 320), [])
  const pObs = tTwoSidedP(F62.tObs, F62.df)
  const tail = (a: number, b: number) => areaUnder(sample(t4Pdf, a, b, 80))
  const crit = F62.crit
  const obs = F62.tObs
  return (
    <Fig
      id="f6-2"
      number="6.2"
      title="The t test for beta = 1 in Worked example 6.3, as areas under the t distribution with 4 degrees of freedom."
      note={<>Under the null hypothesis <InlineMath latex="\beta = 1" />, the statistic has a t distribution with n − p = 4 degrees of freedom. The observed 3.24 lies beyond the critical value 2.78, so the test rejects at the 5% level; the darker area, 0.0316, is the P-value.</>}
    >
      <ChartPlot
        x={[-5, 5]}
        y={[0, 0.42]}
        xTicks={[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5]}
        yTicks={[0, 0.1, 0.2, 0.3, 0.4]}
        yFormat={(v) => v.toFixed(1)}
        xLabel="t"
        yLabel="density"
        label={`Density of the t distribution with 4 degrees of freedom compared with the standard normal (dashed); the two tails beyond ±2.7764 are shaded (total area 0.05) and the tails beyond the observed t = ${fmt(obs, 2)} are shaded darker (area ${fmt(pObs, 4)}, the P-value); dotted lines at ±1.96 and ±2.776`}
        height={(w) => Math.min(420, Math.max(300, w * 0.64))}
      >
        {(c) => (
          <g>
            {[tail(crit, 5), tail(-5, -crit)].map((pts, i) => (
              <Area key={i} pts={pts} c={c} series="lib-c2" opacity={0.3} />
            ))}
            {[tail(obs, 5), tail(-5, -obs)].map((pts, i) => (
              <Area key={i} pts={pts} c={c} series="lib-c3" opacity={0.55} />
            ))}
            {[-1.96, 1.96, -crit, crit].map((x) => (
              <VRule key={x} c={c} x={x} series="muted" dotted dashed={false} width={1.5} />
            ))}
            <Trace pts={nrm} c={c} series="muted" width={1.75} dashed />
            <Trace pts={t4} c={c} series="lib-c1" width={2.5} />
            <VRule c={c} x={obs} series="lib-c3" dashed={false} width={2} />
            {[-1, 1].map((sg) => (
              <g key={sg}>
                <HaloText x={c.sx(sg * 1.96)} y={c.box.t + 12} anchor="middle" size={11} series="muted">{minus(String(sg * 1.96))}</HaloText>
                <HaloText x={c.sx(sg * crit)} y={c.box.t + 26} anchor="middle" size={11} series="muted">{minus(String(sg * 2.776))}</HaloText>
              </g>
            ))}
            <HaloText x={c.sx(obs) + 5} y={c.box.t + 40} size={11} series="lib-c3" bold>observed t = {fmt(obs, 2)}</HaloText>
            <HaloText x={c.sx(-4.9)} y={c.sy(0.17)} size={11} series="lib-c2" bold>rejection region,</HaloText>
            <HaloText x={c.sx(-4.9)} y={c.sy(0.17) + 13} size={11} series="lib-c2" bold>total area 0.05</HaloText>
            <HaloText x={c.sx(4.9)} y={c.sy(0.1)} anchor="end" size={11} series="lib-c3" bold>P-value = {fmt(pObs, 4)}</HaloText>
            <HaloText x={c.sx(-1.2)} y={c.sy(normalPdf(1.2)) - 6} anchor="end" size={11} series="muted">N(0,1)</HaloText>
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Density of t₄</LegendItem>
        <LegendItem series="lib-c2">Rejection regions |t| &gt; 2.7764 (each tail 0.025)</LegendItem>
        <LegendItem series="lib-c3">|t| ≥ 3.2418: two-sided P-value 0.0316; observed t = 3.2418</LegendItem>
        <li>Grey dashed: the standard normal N(0,1); grey dotted lines: ±1.96 (normal 5% value) and ±2.776 (t₄ 5% value).</li>
      </ul>
    </Fig>
  )
}

/* ───────────── f6-3 ───────────── */

function F63Fig() {
  const f = useMemo(() => sample(f24Pdf, 0, 18, 300), [])
  const reject = useMemo(() => areaUnder(sample(f24Pdf, F63.crit, 18, 120)), [])
  return (
    <Fig
      id="f6-3"
      number="6.3"
      title="Two F statistics on 2 and 4 degrees of freedom: one falls short of the 5% critical value, one goes far beyond it."
      note={<>The F(2, 4) density, with the 5% critical value 6.94. The test of Worked example 6.5 (do size and value add to the market?) does not reject; the test of Worked example 6.6 (did the regression change between periods?) does.</>}
    >
      <ChartPlot
        x={[0, 18]}
        y={[0, 1.05]}
        xTicks={[0, 2, 4, 6, 8, 10, 12, 14, 16, 18]}
        yTicks={[0, 0.25, 0.5, 0.75, 1]}
        yFormat={(v) => v.toFixed(2)}
        xLabel="F"
        yLabel="density"
        label="Density of the F distribution with 2 and 4 degrees of freedom on 0 to 18, starting at 1 and falling; the region beyond the 5 percent critical value 6.944 is shaded; vertical lines at the factor test F = 4.27 (P = 0.102, not significant) and the change test F = 14.45 (P = 0.015, significant); dotted line at the mean 2"
        height={(w) => Math.min(400, Math.max(290, w * 0.6))}
      >
        {(c) => (
          <g>
            <Area pts={reject} c={c} series="lib-c2" opacity={0.3} />
            <VRule c={c} x={F63.mean} series="muted" dotted dashed={false} width={1.5} />
            <Trace pts={f} c={c} series="lib-c1" width={2.5} />
            <VRule c={c} x={F63.factor} series="lib-c3" dashed={false} width={2} />
            <VRule c={c} x={F63.change} series="lib-c4" dashed={false} width={2} />
            <HaloText x={c.sx(F63.mean) + 5} y={c.sy(0.45)} size={11} series="muted">mean = 2</HaloText>
            <HaloText x={c.sx(F63.factor) + 5} y={c.box.t + 16} size={11} series="lib-c3" bold>factor test</HaloText>
            <HaloText x={c.sx(F63.factor) + 5} y={c.box.t + 29} size={11} series="lib-c3" bold>F = 4.27, P = 0.102</HaloText>
            <HaloText x={c.sx(F63.change) - 5} y={c.box.t + 52} anchor="end" size={11} series="lib-c4" bold>change test</HaloText>
            <HaloText x={c.sx(F63.change) - 5} y={c.box.t + 65} anchor="end" size={11} series="lib-c4" bold>F = 14.45, P = 0.015</HaloText>
            <HaloText x={c.sx(7.3)} y={c.sy(0.16)} size={11} series="lib-c2" bold>5% rejection</HaloText>
            <HaloText x={c.sx(7.3)} y={c.sy(0.16) + 13} size={11} series="lib-c2" bold>region (F &gt; 6.94)</HaloText>
          </g>
        )}
      </ChartPlot>
      <p className="mt-3 text-sm leading-relaxed text-ink-muted">
        P(F &gt; x) = (1 + x/2)⁻²: at x = 6.944 it is {fmt(f24Upper(F63.crit), 4)}, at 4.268 it is {fmt(f24Upper(F63.factor), 4)} and at 14.449 it is {fmt(f24Upper(F63.change), 4)}.
      </p>
    </Fig>
  )
}

/* ───────────── i6-2 ───────────── */

const I62_START: Vec2[] = I62_X.map((x, i) => [x, I62_Y[i]] as Vec2)

function I62() {
  const [pts, setPts] = useState<Vec2[]>(I62_START)
  const [nA, setNA] = useState(4)
  const [showRes, setShowRes] = useState(false)
  const xs = pts.map((p) => p[0])
  const ys = pts.map((p) => p[1])
  const t = useMemo(() => changeTest(xs, ys, nA), [xs.join(','), ys.join(','), nA]) // eslint-disable-line react-hooks/exhaustive-deps
  const reset = () => {
    setPts(I62_START)
    setNA(4)
    setShowRes(false)
  }
  const move = (i: number, p: Vec2) => setPts((q) => q.map((v, k) => (k === i ? p : v)))
  const range = (from: number, to: number) => {
    const sub = xs.slice(from, to)
    return [Math.min(...sub) - 0.5, Math.max(...sub) + 0.5] as const
  }
  const line = (fit: { a: number; b: number; ok: boolean }, lo: number, hi: number): Vec2[] | null => (fit.ok ? [[lo, fit.a + fit.b * lo], [hi, fit.a + fit.b * hi]] : null)
  const [aLo, aHi] = range(0, nA)
  const [bLo, bHi] = range(nA, 8)
  const lineA = line(t.A, aLo, aHi)
  const lineB = line(t.B, bLo, bHi)
  const barMax = Math.max(t.rss0, t.rss, 1e-9)
  const fitOf = (i: number) => {
    const f = i < nA ? t.A : t.B
    return f.ok ? f.a + f.b * xs[i] : null
  }
  const state = t.state
  const label = `Eight draggable points in two periods: points 1 to ${nA} (circles) and ${nA + 1} to 8 (squares), with a separate least-squares line for each period and a dashed pooled line`
  return (
    <Fig
      id="i6-2"
      number="6.4"
      kind="Interactive"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="Drag the points and move the split: when does a regression change between periods?"
      note="Points 1 to 4 (circles) form period A and 5 to 8 (squares) period B in the default. The F statistic compares the pooled residual sum of squares with the sum of the two periods' residual sums of squares, per restriction and per degree of freedom."
    >
      <Plane x={[-4, 6]} y={[-6, 10]} equal={false} aspect={0.8} tickStep={2} maxHeight={460} axisLabels={['x', 'y']} label={label}>
        <SeriesLine p={[0, t.pooled.a]} d={[1, t.pooled.ok ? t.pooled.b : 0]} muted dashed width={1.75} />
        {showRes
          ? pts.map((p, i) => {
              const f = fitOf(i)
              return f === null ? null : <PolyLine key={`r${i}`} pts={[p, [p[0], f]]} series={i < nA ? 'lib-c1' : 'lib-c2'} width={1.25} opacity={0.7} />
            })
          : null}
        {lineA ? <PolyLine pts={lineA} series="lib-c1" width={2.5} /> : null}
        {lineB ? <PolyLine pts={lineB} series="lib-c2" width={2.5} /> : null}
        {pts.map((p, i) => (
          <DragPoint key={i} at={p} onChange={(q) => move(i, q)} label={`Point ${i + 1} (period ${i < nA ? 'A' : 'B'})`} series={i < nA ? 'lib-c1' : 'lib-c2'} snap={0.1} step={0.1} shiftFactor={10} />
        ))}
        {pts.map((p, i) => (i < nA ? null : <SquareMarker key={`s${i}`} at={p} />))}
        {pts.map((p, i) => (
          <PlaneText key={`t${i}`} at={p} offset={[9, -9]} className="fill-ink text-[11px] font-semibold">{String(i + 1)}</PlaneText>
        ))}
      </Plane>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <li className="flex items-center gap-2"><MarkerSwatch shape="circle" series="lib-c1" /> Period A: points 1 to {nA} and its own line</li>
        <li className="flex items-center gap-2"><MarkerSwatch shape="square" series="lib-c2" /> Period B: points {nA + 1} to 8 and its own line</li>
        <li>Grey dashed line: the pooled fit to all 8 points. Each period's line is drawn 0.5 beyond its own x-range. F(2, 4) critical value 6.944.</li>
      </ul>
      <div className="mt-5">
        <ControlGrid max={2}>
          <StrictSliderField name="Split" label="Split n_A (points in period A)" value={nA} min={2} max={6} step={1} onChange={setNA} format={(v) => String(v)} />
        </ControlGrid>
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
          <span className="flex items-center gap-2 text-sm text-ink-muted">
            Show residuals
            <Toggle label="Show residuals" options={[{ value: 'off', label: 'Off' }, { value: 'on', label: 'On' }]} value={showRes ? 'on' : 'off'} onChange={(v) => setShowRes(v === 'on')} />
          </span>
          <ActionButton onClick={reset}>Restore Worked example 6.6</ActionButton>
          <ResetButton onClick={reset} />
        </div>
      </div>
      <Lines>
        {state === 'notIdentifiable' ? <p role="status" className="font-semibold text-accent">Slope in period {t.badPeriod} is not identifiable: its x values are all equal</p> : null}
        {state === 'exactFit' ? <p role="status" className="font-semibold">F = ∞: each period is fitted exactly; any difference is significant</p> : null}
        {state === 'allOnOneLine' ? <p role="status" className="font-semibold">All 8 points lie on one line: no evidence of change (F undefined)</p> : null}
        {t.twoPointPeriod ? <p>A period with 2 points is fitted exactly and contributes nothing to RSS</p> : null}
      </Lines>
      <div className="mt-3">
        <StatGrid cols={3}>
          <Stat label="Period A: a_A, b_A, RSS_A" value={t.A.ok ? `${fmt(t.A.a, 4)}, ${fmt(t.A.b, 4)}, ${fmt(t.A.rss, 4)}` : `n/a, n/a, ${fmt(t.A.rss, 4)}`} />
          <Stat label="Period B: a_B, b_B, RSS_B" value={t.B.ok ? `${fmt(t.B.a, 4)}, ${fmt(t.B.b, 4)}, ${fmt(t.B.rss, 4)}` : `n/a, n/a, ${fmt(t.B.rss, 4)}`} />
          <Stat label="Pooled: a, b, RSS_0" value={t.pooled.ok ? `${fmt(t.pooled.a, 4)}, ${fmt(t.pooled.b, 4)}, ${fmt(t.pooled.rss, 4)}` : `n/a, n/a, ${fmt(t.pooled.rss, 4)}`} />
          <Stat label="Change in intercept δ₁ = a_B − a_A" value={t.A.ok && t.B.ok ? signed(t.dIntercept, 4) : '—'} />
          <Stat label="Change in slope δ₂ = b_B − b_A" value={t.A.ok && t.B.ok ? signed(t.dSlope, 4) : '—'} />
          <Stat
            label="F = [(RSS_0 − RSS)/2] / [RSS/4]"
            value={state === 'ok' ? fmt(t.F, 3) : state === 'exactFit' ? '∞' : '—'}
            emphasis
          />
          <Stat label="P-value = (1 + F/2)^(−2)" value={state === 'ok' ? fmtP(t.p) : state === 'exactFit' ? '0' : '—'} />
          <Stat label="Decision at 5%" value={state === 'ok' || state === 'exactFit' ? (t.reject ? 'reject no change' : 'do not reject no change') : '—'} sub={`reject iff F > ${I62_CRIT}`} emphasis />
        </StatGrid>
      </div>
      <div className="mt-4" role="img" aria-label={`Bar comparison: pooled RSS_0 ${fmt(t.rss0, 4)} against RSS_A plus RSS_B ${fmt(t.rss, 4)}`}>
        <p className="label-mono mb-2 text-ink-muted">Residual sums of squares</p>
        {[
          { name: 'RSS₀ (pooled)', v: t.rss0, series: 'var(--lib-ink)' },
          { name: 'RSS_A + RSS_B', v: t.rss, series: 'var(--lib-c3)' },
        ].map((b) => (
          <div key={b.name} className="mb-1.5 flex items-center gap-2 text-xs text-ink-muted">
            <span className="w-28 shrink-0">{b.name}</span>
            <span className="h-3 rounded-[2px]" style={{ width: `${Math.max(0.5, (b.v / barMax) * 60)}%`, background: b.series }} />
            <span className="text-ink">{fmt(b.v, 4)}</span>
          </div>
        ))}
      </div>
    </Fig>
  )
}

/** Square drawn over a DragPoint's circle (pointer events pass through to the handle underneath). */
function SquareMarker({ at }: { at: Vec2 }) {
  const { sx, sy } = usePlane()
  return <rect x={sx(at[0]) - 7} y={sy(at[1]) - 7} width={14} height={14} pointerEvents="none" style={{ fill: 'var(--lib-c2)', stroke: 'var(--color-paper)' }} strokeWidth={2} />
}

/* ───────────── f6-4 ───────────── */

function F64Fig() {
  const f = (l: { alpha: number; beta: number }): Vec2 => [1, l.beta]
  return (
    <Fig
      id="f6-4"
      number="6.5"
      title="GE's CAPM regression: one pooled line hides two different regimes."
      note="Fitted CAPM lines for GE daily excess returns from the course's Lecture 8 notes: one regression on all 1676 days and the two-period regression with an indicator for days after 2018-12-27. The F test rejects the hypothesis that one line describes both periods."
    >
      <Plane x={[-0.06, 0.06]} y={[-0.075, 0.075]} equal={false} aspect={0.8} tickStep={[0.02, 0.025]} maxHeight={460} axisLabels={['market excess return (daily)', 'GE excess return (daily)']} label="GE daily excess return against the market excess return: the pooled line with intercept −0.00054 and slope 1.083, the line for period A (to 2018-12-27) with intercept −0.00288 and slope 0.774, the line for period B with intercept 0.00046 and slope 1.128, and the dotted line of slope 1">
        <SeriesLine p={[0, 0]} d={[1, 1]} muted dashed width={1.25} />
        <SeriesLine p={[0, F64.pooled.alpha]} d={f(F64.pooled)} muted dashed width={2} />
        <SeriesLine p={[0, F64.A.alpha]} d={f(F64.A)} series="lib-c1" width={2.75} label="A" labelAt={0.96} labelOffset={[-4, 16]} labelAnchor="end" />
        <SeriesLine p={[0, F64.B.alpha]} d={f(F64.B)} series="lib-c2" width={2.75} label="B" labelAt={0.9} labelOffset={[-4, -10]} labelAnchor="end" />
      </Plane>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">period A (to 2018-12-27): α = −0.00288, β = 0.774</LegendItem>
        <LegendItem series="lib-c2">period B: α = 0.00046, β = 1.128</LegendItem>
        <li>Grey dashed: pooled, α = −0.00054, β = 1.083. Thin grey dashed line: y = x (β = 1, α = 0).</li>
        <li>The period lines cross at x = {fmt(F64.cross, 6)}; at x = 0.04 the fitted values are 0.04278 (pooled), 0.02807 (A) and 0.04557 (B). No data points are shown (the course's data are not reproduced).</li>
      </ul>
      <p className="mt-3 rounded-sm border border-line px-3 py-2 text-sm text-ink" role="note">F = 9.396 on 2 and 1672 df, P = 8.75e−5</p>
    </Fig>
  )
}

/* ───────────── i6-1 ───────────── */

const I61_DEFAULT = { basis: 'polynomial' as Basis, d: 3, K: 2, prev: true }

function I61() {
  const [basis, setBasis] = useState<Basis>(I61_DEFAULT.basis)
  const [d, setD] = useState(I61_DEFAULT.d)
  const [K, setK] = useState(I61_DEFAULT.K)
  const [prev, setPrev] = useState(I61_DEFAULT.prev)
  const order = basis === 'polynomial' ? d : K
  const fit = useMemo(() => fitBasis(basis, order), [basis, order])
  const ghost = useMemo(() => (order > 0 ? fitBasis(basis, order - 1) : null), [basis, order])
  const curve = useMemo(() => Array.from({ length: (I61_N - 1) * 4 + 1 }, (_, k) => k / 4).map((i) => [i, fitAt(fit, i)] as [number, number]), [fit])
  const ghostCurve = useMemo(() => (ghost ? Array.from({ length: (I61_N - 1) * 4 + 1 }, (_, k) => k / 4).map((i) => [i, fitAt(ghost, i)] as [number, number]) : []), [ghost])
  const ar = useMemo(() => ar1Reference(), [])
  const series = basis === 'polynomial' ? 'lib-c1' : 'lib-c2'
  const resMax = Math.max(0.4, Math.ceil(Math.max(...fit.residuals.map(Math.abs)) * 10) / 10)
  const reset = () => {
    setBasis(I61_DEFAULT.basis)
    setD(I61_DEFAULT.d)
    setK(I61_DEFAULT.K)
    setPrev(I61_DEFAULT.prev)
  }
  const coefNames = (b: Basis, o: number): string[] => (b === 'polynomial' ? Array.from({ length: o + 1 }, (_, j) => `β${j} (u^${j})`) : ['β0', ...Array.from({ length: o }, (_, j) => [`a${j + 1} (cos)`, `b${j + 1} (sin)`]).flat()])
  const names = coefNames(basis, order)
  const significant = fit.pValue !== null && fit.pValue < 0.05
  const xTicks = niceTicks(0, I61_N - 1, 6)
  return (
    <Fig
      id="i6-1"
      number="6.6"
      kind="Interactive"
      evidence={['SYNTHESIS', 'FORMAL MODEL']}
      title="Polynomial or Fourier? Fit a spread series with more and more terms and watch what R-squared and the F test say."
      note="Synthetic spread series of 84 months (trend plus two waves plus small irregular noise) built to mimic the shape of the course's Baa-minus-Treasury plots. Choose the basis and the number of terms; the F statistic tests only the term(s) just added."
    >
      <ChartPlot
        x={[0, I61_N - 1]}
        y={[1.8, 3.2]}
        xTicks={xTicks}
        yTicks={[1.8, 2.2, 2.6, 3, 3.2]}
        yFormat={(v) => v.toFixed(1)}
        yLabel="spread (percentage points)"
        label={`Synthetic monthly spread series of 84 points with a ${basis === 'polynomial' ? `degree ${d} polynomial` : `Fourier fit with ${K} cycles`} (${fit.p} coefficients): R-squared ${fmt(fit.r2, 4)}`}
        height={(w) => Math.min(380, Math.max(260, w * 0.55))}
      >
        {(c) => (
          <g>
            <ClipBox c={c}>
              {prev && ghost ? <Trace pts={ghostCurve} c={c} series={series} width={1.5} dashed opacity={0.8} /> : null}
              <Trace pts={curve} c={c} series={series} width={3} />
            </ClipBox>
            {SERIES.map((v, i) => (
              <circle key={i} cx={c.sx(i)} cy={c.sy(v)} r={2.2} className="fill-ink" />
            ))}
          </g>
        )}
      </ChartPlot>
      <ChartPlot
        x={[0, I61_N - 1]}
        y={[-resMax, resMax]}
        xTicks={xTicks}
        yTicks={[-resMax, 0, resMax]}
        yFormat={(v) => minus(v.toFixed(1))}
        xLabel="month (0 = start)"
        yLabel="residual"
        label={`Residuals of the current fit, between ${fmt(Math.min(...fit.residuals), 3)} and ${fmt(Math.max(...fit.residuals), 3)}`}
        height={(w) => Math.min(220, Math.max(160, w * 0.3))}
      >
        {(c) => (
          <g>
            <HRule c={c} y={0} series="muted" dashed={false} width={1} />
            {fit.residuals.map((r, i) => (
              <line key={i} x1={c.sx(i)} x2={c.sx(i)} y1={c.sy(0)} y2={c.sy(r)} className="stroke-ink-muted" strokeWidth={Math.max(1.5, ((c.box.r - c.box.l) / I61_N) * 0.5)} />
            ))}
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series={series}>Current fit ({basis === 'polynomial' ? `degree ${d}` : `K = ${K}`}); black dots are the data; the lower panel shows the residuals</LegendItem>
        {prev && ghost ? <li>Dashed line of the same colour: the previous fit ({basis === 'polynomial' ? `degree ${d - 1}` : `K = ${K - 1}`}).</li> : null}
      </ul>
      <div className="mt-5">
        <ControlGrid max={2}>
          <div className="space-y-2">
            <p className="label-mono text-ink-muted">Basis</p>
            <Toggle label="Basis" options={[{ value: 'polynomial', label: 'Polynomial' }, { value: 'fourier', label: 'Fourier' }]} value={basis} onChange={(v) => setBasis(v as Basis)} />
          </div>
          <div className="space-y-2">
            <p className="label-mono text-ink-muted">Previous fit</p>
            <Toggle label="Show previous fit" options={[{ value: 'on', label: 'Shown' }, { value: 'off', label: 'Hidden' }]} value={prev ? 'on' : 'off'} onChange={(v) => setPrev(v === 'on')} />
          </div>
          <Inactive off={basis !== 'polynomial'} onUse={() => setBasis('polynomial')}>
            <StrictSliderField name="d" label="Polynomial degree d" value={d} min={0} max={8} step={1} onChange={setD} format={(v) => String(v)} />
          </Inactive>
          <Inactive off={basis !== 'fourier'} onUse={() => setBasis('fourier')}>
            <StrictSliderField name="K" label="Fourier cycles K" value={K} min={0} max={6} step={1} onChange={setK} format={(v) => String(v)} />
          </Inactive>
        </ControlGrid>
        <div className="mt-5">
          <ResetButton onClick={reset} />
        </div>
      </div>
      <Lines>
        {fit.unstable ? <p role="status" className="font-semibold text-accent">numerically unstable fit</p> : null}
        {order === 0 ? <p>F: — (no previous model)</p> : null}
        {fit.pValue !== null && !fit.unstable ? <p role="status" className="font-semibold">{significant ? 'last term significant at 5%' : 'not significant at 5%'}</p> : null}
      </Lines>
      <div className="mt-3">
        <StatGrid cols={3}>
          <Stat label="Coefficients p" value={String(fit.p)} />
          <Stat label="RSS" value={fmt(fit.rss, 5)} />
          <Stat label="R²" value={fmt(fit.r2, 4)} />
          <Stat label="Adjusted R²" value={signed(fit.adjR2, 4).replace('+', '')} />
          <Stat label="σ̂" value={fmt(fit.sigma, 4)} />
          <Stat label={fit.df ? `F for the last term(s) added, df (${fit.df[0]}, ${fit.df[1]})` : 'F for the last term(s) added'} value={fit.F === null ? '— (no previous model)' : fit.unstable ? '—' : Number.isFinite(fit.F) ? fmt(fit.F, 3) : '∞'} emphasis />
          <Stat label="P-value" value={fit.pValue === null || fit.unstable ? '—' : fmtP(fit.pValue)} />
        </StatGrid>
      </div>
      <div className="mt-4 overflow-x-auto" tabIndex={0} role="region" aria-label="Coefficients of the current fit">
        <table className="w-full min-w-[16rem] border-collapse text-sm">
          <caption className="label-mono pb-2 text-left text-ink-muted">Coefficients of the current fit {basis === 'polynomial' ? '(in the rescaled time u = 2i/83 − 1)' : '(period T = 7 years)'}</caption>
          <tbody>
            {names.map((n, j) => (
              <tr key={n} className="border-t border-line">
                <th scope="row" className="py-1 pr-4 text-left font-normal text-ink-muted">{n}</th>
                <td className="py-1 text-right tabular-nums text-ink">{minus(fit.beta[j].toFixed(4))}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-ink-muted">
        AR(1) reference, as a note only: regressing sᵢ on sᵢ₋₁ gives slope {fmt(ar.slope, 4)} and R² = {fmt(ar.r2, 4)}.
      </p>
    </Fig>
  )
}

/* ───────────── f6-5 ───────────── */

const LAMBDA_LOG: [number, number] = [-1, 5]
const pcSeries = ['lib-c1', 'lib-c2', 'lib-c3', 'lib-c4'] as const
const pcShapes = ['circle', 'square', 'triangle', 'diamond'] as const
const REFS = [6.928, 55.849]

function F65Fig() {
  const curves = useMemo(() => F65_D2.map((d2) => sample((t) => ridgeFactor(d2, 10 ** t), LAMBDA_LOG[0], LAMBDA_LOG[1], 240)), [])
  return (
    <Fig
      id="f6-5"
      number="6.7"
      title="Ridge regression shrinks the least-squares fit most in the directions where the predictors hardly vary."
      note="Shrinkage factors of ridge regression along the four principal directions of the standardized SPY, MDY, QQQ and DIA weekly returns (612 weeks). Directions with small singular values (PC4, variance 0.011) are shrunk first."
    >
      <ChartPlot
        x={LAMBDA_LOG}
        y={[0, 1]}
        xTicks={[-1, 0, 1, 2, 3, 4, 5]}
        yTicks={[0, 0.25, 0.5, 0.75, 1]}
        xFormat={(v) => (v < 0 ? '0.1' : v === 5 ? '1e5' : String(10 ** v))}
        yFormat={(v) => v.toFixed(2)}
        xLabel="ridge penalty λ (log scale)"
        yLabel="shrinkage factor d²/(d² + λ)"
        label="Ridge shrinkage factors d squared over d squared plus lambda for the four principal components against lambda on a logarithmic axis from 0.1 to 100000; each curve falls from 1 and equals one half at lambda equal to its d squared: 2221.76, 159.46, 55.85 and 6.93; vertical dotted lines at lambda 6.93 and 55.85"
        height={(w) => Math.min(420, Math.max(300, w * 0.64))}
      >
        {(c) => (
          <g>
            <HRule c={c} y={0.5} series="muted" dotted dashed={false} width={1.25} />
            {REFS.map((lam) => (
              <VRule key={lam} c={c} x={Math.log10(lam)} series="muted" dotted dashed={false} width={1.25} />
            ))}
            {curves.map((pts, j) => (
              <Trace key={j} pts={pts} c={c} series={pcSeries[j]} width={2.5} />
            ))}
            {REFS.map((lam) =>
              F65_D2.map((d2, j) => (
                <circle key={`${lam}-${j}`} cx={c.sx(Math.log10(lam))} cy={c.sy(ridgeFactor(d2, lam))} r={4} style={{ fill: `var(--${pcSeries[j]})`, stroke: 'var(--color-paper)' }} strokeWidth={1.25}>
                  <title>{`λ = ${lam}, PC ${j + 1}: ${ridgeFactor(d2, lam).toFixed(4)}`}</title>
                </circle>
              )),
            )}
            {F65_D2.map((d2, j) => (
              <g key={j}>
                <circle cx={c.sx(Math.log10(d2))} cy={c.sy(0.5)} r={5} style={{ fill: 'var(--color-paper)', stroke: `var(--${pcSeries[j]})` }} strokeWidth={2} />
                <HaloText x={c.sx(Math.log10(d2)) - 8} y={c.sy(0.5) + 17} anchor="end" size={11} series={pcSeries[j]}>PC {j + 1}</HaloText>
              </g>
            ))}
            <HaloText x={c.sx(Math.log10(REFS[0])) - 4} y={c.box.t + 14} anchor="end" size={11} series="muted">λ = 6.93</HaloText>
            <HaloText x={c.sx(Math.log10(REFS[1])) + 4} y={c.box.t + 28} size={11} series="muted">λ = 55.85</HaloText>
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        {F65_D2.map((d2, j) => (
          <li key={j} className="flex items-center gap-2">
            <MarkerSwatch shape={pcShapes[j]} series={pcSeries[j]} />
            <span>PC {j + 1} (d² = {fmt(d2, 3)}): factor 0.5 at λ = {fmt(d2, 2)}</span>
          </li>
        ))}
        <li>Dotted lines: λ = 6.93 gives factors (0.9969, 0.9584, 0.8896, 0.5000); λ = 55.85 gives (0.9755, 0.7406, 0.5000, 0.1104). Open circles mark the half-points.</li>
      </ul>
      <p className="mt-3 rounded-sm border border-line px-3 py-2 text-sm text-ink" role="note">LS = all factors 1; PC regression = factors 1 or 0 (m = 3 keeps PC 1–3: factors 1, 1, 1, 0); ridge = smooth factors</p>
    </Fig>
  )
}

/* ───────────── dispatcher ───────────── */

export function Ch06Visual({ id }: { id: string }) {
  switch (id) {
    case 'f6-1':
      return <F61Fig />
    case 'f6-2':
      return <F62Fig />
    case 'f6-3':
      return <F63Fig />
    case 'i6-2':
      return <I62 />
    case 'f6-4':
      return <F64Fig />
    case 'i6-1':
      return <I61 />
    case 'f6-5':
      return <F65Fig />
    default:
      return null
  }
}
