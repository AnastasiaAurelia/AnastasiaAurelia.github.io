import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, Toggle } from '@/components/long-form/chart-kit'
import { InlineMath } from '@/components/portable-text/math'
import { Arrow, LegendItem, Plane, PolyLine, SeriesLine, StrictSliderField, fmt, usePlane, type Vec2 } from '@/components/library/viz-kit'
import { ChartPlot, HaloText, seriesColour } from '@/components/library/prob-kit'
import { BandRect, Pt } from '../uc03/shared'
import { Fig, Lines, Panel, PanelGrid, signed } from './shared'
import { Trace, HRule } from './chart'
import { SBar } from './draw'
import {
  BASE_YIELDS,
  CUM_5Y,
  CUM_6D,
  EIGEN_5Y,
  F81,
  F84,
  I81_DEFAULT,
  I81_N,
  I81_SEED,
  I82_DEFAULT,
  LOADINGS,
  SCORE_SD,
  SHARES_5Y,
  SHARES_6D,
  TENORS,
  TENOR_LABELS,
  cloud,
  curveChange,
  ellipsePoints,
  normalPairs,
  pca2,
} from './math-ch08'

const minus = (s: string) => s.replace('-', '−')
const range = (a: number, b: number) => `Allowed range: ${minus(String(a))} to ${b}`

/** Faint point cloud inside a viz-kit <Plane>. */
function Cloud({ pts, colour = 'var(--lib-c4)', opacity = 0.4, r = 2.2 }: { pts: readonly [number, number][]; colour?: string; opacity?: number; r?: number }) {
  const { sx, sy } = usePlane()
  return (
    <g style={{ fill: colour, fillOpacity: opacity }}>
      {pts.map(([x, y], i) => (
        <circle key={i} cx={sx(x)} cy={sy(y)} r={r} />
      ))}
    </g>
  )
}

/* ───────────── f8-1 ───────────── */

function F81Fig() {
  const p = useMemo(() => pca2(F81.s11, F81.s22, F81.s12), [])
  const e1 = useMemo(() => ellipsePoints(p, 1, 160), [p])
  const e2 = useMemo(() => ellipsePoints(p, 2, 160), [p])
  const pts = useMemo(() => cloud(normalPairs(F81.n, F81.seed), F81.s11, F81.s22, F81.s12), [])
  const s1 = Math.sqrt(p.l1)
  const s2 = Math.sqrt(p.l2)
  return (
    <Fig
      id="f8-1"
      number="8.1"
      title="Two regressions and one principal axis through the same covariance ellipse."
      note="The ellipse shows where data with this covariance concentrate. Regression lines minimise vertical or horizontal errors and depend on which variable is called dependent; the PC1 line minimises perpendicular errors and runs along the ellipse's long axis."
    >
      <Plane x={[-12, 12]} y={[-12, 12]} tickStep={4} maxHeight={520} axisLabels={['2-year yield change (bp)', '10-year yield change (bp)']} label="Covariance ellipses (one and two standard deviations) of 2-year and 10-year yield changes with Σ = [[25, 12], [12, 18]], a faint cloud of 200 sampled points, the regression line of y on x (slope 0.48), the regression of x on y drawn in the same plane (slope 1.5), the first principal axis (slope 0.75) lying between them and the second principal axis as a dashed segment">
        <Cloud pts={pts} colour="var(--color-ink-muted)" opacity={0.28} r={1.8} />
        <PolyLine pts={e2 as Vec2[]} series="lib-ink" width={1.25} opacity={0.35} />
        <PolyLine pts={e1 as Vec2[]} series="lib-ink" width={1.75} opacity={0.8} />
        <SeriesLine p={[0, 0]} d={[1, 0.48]} series="lib-c1" width={2.25} />
        <SeriesLine p={[0, 0]} d={[1, 1.5]} series="lib-c2" width={2.25} />
        <SeriesLine p={[0, 0]} d={[p.g1[0], p.g1[1]]} series="lib-c3" width={3.5} />
        <PolyLine pts={[[-6 * p.g2[0], -6 * p.g2[1]], [6 * p.g2[0], 6 * p.g2[1]]]} series="lib-c3" width={2} dashed />
        <Arrow from={[0, 0]} to={[s1 * p.g1[0], s1 * p.g1[1]]} series="lib-c3" width={2} label="PC1: sd 5.83" labelOffset={[6, 16]} />
        <Arrow from={[0, 0]} to={[s2 * p.g2[0], s2 * p.g2[1]]} series="lib-c3" width={2} label="PC2: sd 3" labelOffset={[-84, -6]} />
      </Plane>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">y on x, slope 0.48 (minimises vertical errors)</LegendItem>
        <LegendItem series="lib-c2">x on y, slope 1.5 (minimises horizontal errors; y = 1.5x in this plane)</LegendItem>
        <LegendItem series="lib-c3">PC1, slope 0.75 (thick; minimises perpendicular errors); PC2 dashed through the origin</LegendItem>
        <li>Grey ellipses: one standard deviation (solid) and two (lighter), eigenvalues 34 and 9, semi-axes 5.831 and 3; faint dots: 200 draws from N(0, Σ).</li>
      </ul>
    </Fig>
  )
}

/* ───────────── i8-1 ───────────── */

function I81Fig() {
  const [s11, setS11] = useState<number>(I81_DEFAULT.s11)
  const [s22, setS22] = useState<number>(I81_DEFAULT.s22)
  const [s12, setS12] = useState<number>(I81_DEFAULT.s12)
  const [std, setStd] = useState(false)
  const u = useMemo(() => normalPairs(I81_N, I81_SEED), [])
  const p = useMemo(() => pca2(s11, s22, s12, std), [s11, s22, s12, std])
  const valid = p.state !== 'invalid'
  const pts = useMemo(() => (valid ? (std ? cloud(u, 1, 1, p.rho) : cloud(u, s11, s22, s12)) : []), [u, valid, std, s11, s22, s12, p.rho])
  const e1 = useMemo(() => (valid ? ellipsePoints(p, 1, 160) : []), [p, valid])
  const reset = () => {
    setS11(I81_DEFAULT.s11)
    setS22(I81_DEFAULT.s22)
    setS12(I81_DEFAULT.s12)
    setStd(false)
  }
  const axes = p.state === 'ok' || p.state === 'singular'
  const a1 = 2 * Math.sqrt(p.l1)
  const a2 = 2 * Math.sqrt(p.l2)
  const label = valid
    ? `Point cloud of 300 draws from the normal distribution with the chosen covariance, its one-standard-deviation ellipse, and ${axes ? `the principal axes: PC1 at ${fmt(p.theta, 2)} degrees (solid) and PC2 (dashed)` : 'no principal axes (every direction has the same variance)'}`
    : 'Nothing drawn: the entries do not form a covariance matrix'
  return (
    <Fig
      id="i8-1"
      number="8.2"
      kind="Interactive"
      title="Set a 2 by 2 covariance matrix and watch its principal axes."
      note="The sliders set the entries of the covariance matrix; the ellipse and cloud show the implied data, the coloured axes the principal components. The total variance σ11 + σ22 is always λ1 + λ2; what changes is how it is split and in which directions."
    >
      <Plane x={[-15, 15]} y={[-15, 15]} tickStep={5} maxHeight={520} label={label}>
        {valid ? <Cloud pts={pts} /> : null}
        {valid ? <PolyLine pts={e1 as Vec2[]} series="lib-ink" width={1.75} opacity={0.8} /> : null}
        {axes ? <PolyLine pts={[[-a1 * p.g1[0], -a1 * p.g1[1]], [a1 * p.g1[0], a1 * p.g1[1]]]} series="lib-c1" width={3} /> : null}
        {axes && a2 > 1e-6 ? <PolyLine pts={[[-a2 * p.g2[0], -a2 * p.g2[1]], [a2 * p.g2[0], a2 * p.g2[1]]]} series="lib-c2" width={2.5} dashed /> : null}
      </Plane>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink-muted">
        <LegendItem series="lib-c1">PC1 axis (solid, ±2√λ₁)</LegendItem>
        <LegendItem series="lib-c2">PC2 axis (dashed, ±2√λ₂)</LegendItem>
        <LegendItem series="lib-c4">300 sampled points</LegendItem>
      </ul>
      <div className="mt-5">
        <ControlGrid max={3}>
          <StrictSliderField name="σ11" message={range(1, 100)} label="σ11" value={s11} min={1} max={100} step={1} unit="bp²" format={(v) => String(v)} onChange={setS11} />
          <StrictSliderField name="σ22" message={range(1, 100)} label="σ22" value={s22} min={1} max={100} step={1} unit="bp²" format={(v) => String(v)} onChange={setS22} />
          <StrictSliderField name="σ12" message={range(-100, 100)} label="σ12" value={s12} min={-100} max={100} step={0.5} unit="bp²" format={(v) => fmt(v, 1)} onChange={setS12} />
        </ControlGrid>
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
          <span className="flex items-center gap-2 text-sm text-ink-muted">
            Standardise (correlation PCA)
            <Toggle label="Standardise (correlation PCA)" options={[{ value: 'off', label: 'Off' }, { value: 'on', label: 'On' }]} value={std ? 'on' : 'off'} onChange={(v) => setStd(v === 'on')} />
          </span>
          <ResetButton onClick={reset} />
        </div>
      </div>
      <Lines>
        {!valid ? <p role="status" className="font-semibold text-accent">Not a covariance matrix: σ12² must not exceed σ11·σ22 (the matrix would have a negative eigenvalue).</p> : null}
        {p.state === 'isotropic' ? <p role="status" className="font-semibold">Every direction has the same variance: PC1 is not defined.</p> : null}
        {p.state === 'singular' ? <p role="status">The data lie on a line: λ₂ = 0 and the ellipse is a segment.</p> : null}
        {p.nearlyEqual ? <p role="status" className="font-semibold text-accent">Eigenvalues nearly equal: PC1 is poorly determined and sensitive to noise.</p> : null}
      </Lines>
      <div className="mt-3">
        <StatGrid cols={3}>
          <Stat label="λ1" value={valid ? fmt(p.l1, 2) : '—'} sub={std ? 'correlation matrix R' : 'bp²'} emphasis />
          <Stat label="λ2" value={valid ? fmt(p.l2, 2) : '—'} />
          <Stat label="PC1 share λ1/(λ1 + λ2)" value={valid ? `${fmt(p.share1 * 100, 2)}%` : '—'} />
          <Stat label="PC1 angle θ" value={axes ? `${fmt(p.theta, 2)}°` : '—'} />
          <Stat label="PC1 loadings (cos θ, sin θ)" value={axes ? `(${fmt(p.g1[0], 4)}, ${fmt(p.g1[1], 4)})` : '—'} />
          <Stat label="Correlation ρ" value={valid ? fmt(p.rho, 3) : '—'} />
          <Stat label="Eigenvalue ratio λ1/λ2" value={!valid ? '—' : p.state === 'singular' ? '∞ (data lie on a line)' : fmt(p.ratio, 2)} />
        </StatGrid>
      </div>
      {valid ? (
        <div className="mt-4" role="img" aria-label={`Variance split: PC1 ${fmt(p.share1 * 100, 2)} percent, PC2 ${fmt((1 - p.share1) * 100, 2)} percent`}>
          <p className="label-mono mb-1 text-ink-muted">Variance shares</p>
          <div className="flex h-4 w-full overflow-hidden rounded-[2px] border border-line">
            <span style={{ width: `${p.share1 * 100}%`, background: 'var(--lib-c1)' }} />
            <span style={{ width: `${(1 - p.share1) * 100}%`, background: 'var(--lib-c2)' }} />
          </div>
          <p className="mt-1 text-xs text-ink-muted">PC1 {fmt(p.share1 * 100, 2)}% · PC2 {fmt((1 - p.share1) * 100, 2)}%</p>
        </div>
      ) : null}
    </Fig>
  )
}

/* ───────────── tenor axis helpers ───────────── */

const LOG_X: [number, number] = [Math.log10(0.2), Math.log10(26)]
const lx = (t: number) => Math.log10(t)
const tickLabel = (v: number) => {
  const i = TENORS.findIndex((t) => Math.abs(lx(t) - v) < 1e-9)
  return i >= 0 ? TENOR_LABELS[i] : ''
}
const tenorTicks = (w: number) => (w < 420 ? [0.25, 1, 2, 5, 10, 20] : [...TENORS]).map(lx)

/* ───────────── f8-2 ───────────── */

const PC_NAMES = ['PC1 level, 84.85%', 'PC2 slope, 9.26%', 'PC3 curvature, 2.91%'] as const
const PC_SERIES = ['lib-c1', 'lib-c2', 'lib-c3'] as const

function F82Fig() {
  return (
    <Fig
      id="f8-2"
      number="8.3"
      title="Level, slope and curvature: the first three loading vectors of US Treasury yield changes, 2001–2005."
      note="Each line is one eigenvector of the covariance of daily yield changes (1,247 days, 2001–2005); a loading is the weight of a tenor in that factor. Signs are arbitrary; here PC2 is positive at the long end."
    >
      <ChartPlot
        x={LOG_X}
        y={[-0.6, 0.6]}
        xTicks={tenorTicks}
        yTicks={[-0.6, -0.4, -0.2, 0, 0.2, 0.4, 0.6]}
        xFormat={tickLabel}
        yFormat={(v) => minus(v.toFixed(1))}
        xLabel="tenor (log scale)"
        yLabel="loading"
        label="Loadings of the first three principal components of nine Treasury yield changes against tenor on a log scale. PC1 (level) is positive at every tenor, from 0.11 at 3 months to 0.42 at 5 years and 0.31 at 20 years. PC2 (slope) rises from −0.52 at 3 months through zero between 3 and 5 years to 0.36 at 20 years. PC3 (curvature) is −0.54 at 3 months, peaks at 0.48 at 2 years and falls to −0.39 at 20 years. A shaded band marks the 2 to 3 year belly."
        height={(w) => Math.min(400, Math.max(300, w * 0.62))}
      >
        {(c) => (
          <g>
            <BandRect c={c} x={[lx(2), lx(3)]} series="muted" opacity={0.14} />
            <HRule c={c} y={0} series="muted" dashed={false} width={1.25} />
            {LOADINGS.map((g, k) => (
              <Trace key={k} pts={g.map((v, j) => [lx(TENORS[j]), v])} c={c} series={PC_SERIES[k]} width={2.25} />
            ))}
            {LOADINGS.map((g, k) => g.map((v, j) => <Pt key={`${k}${j}`} c={c} x={lx(TENORS[j])} y={v} series={PC_SERIES[k]} r={3.5} />))}
            <HaloText x={(c.sx(lx(2)) + c.sx(lx(3))) / 2} y={c.box.t + 12} anchor="middle" size={11} series="muted">PC3 peak (belly)</HaloText>
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        {PC_NAMES.map((n, k) => (
          <LegendItem key={n} series={PC_SERIES[k]}>{n}</LegendItem>
        ))}
        <li>Shaded band: 2Y–3Y, where PC3 peaks.</li>
      </ul>
    </Fig>
  )
}

/* ───────────── f8-3 ───────────── */

function Scree({ shares, cum, title, inset }: { shares: readonly number[]; cum: readonly number[]; title: string; inset?: readonly number[] }) {
  const n = shares.length
  return (
    <ChartPlot
      x={[0.4, n + 0.6]}
      y={[0, 100]}
      xTicks={Array.from({ length: n }, (_, i) => i + 1)}
      yTicks={[0, 20, 40, 60, 80, 100]}
      xFormat={(v) => `PC${v}`}
      yFormat={(v) => `${v}%`}
      xLabel="component"
      yLabel="variance explained"
      label={`${title}: bars of the share of variance for PC1 to PC${n}, ${shares.map((s) => `${fmt(s, 2)}`).join(', ')} percent; cumulative line ${cum.map((s) => fmt(s, 2)).join(', ')} percent${inset ? '; inset with the eigenvalues in bp squared on a log scale: ' + inset.map((v) => fmt(v, 2)).join(', ') : ''}`}
      height={(w) => Math.min(380, Math.max(280, w * 0.7))}
    >
      {(c) => {
        const ix0 = c.sx(4.55) + 24
        const ix1 = c.box.r - 4
        const iy0 = c.sy(86)
        const iy1 = c.sy(30)
        const ly = (v: number) => iy1 - ((Math.log10(v) - Math.log10(0.5)) / 3) * (iy1 - iy0)
        const px = (k: number) => ix0 + ((k - 1) / (n - 1)) * (ix1 - ix0)
        return (
          <g>
            {shares.map((s, i) => (
              <SBar key={i} c={c} x={i + 1} w={0.7} to={s} series="lib-c1" title={`PC${i + 1}: ${fmt(s, 2)}%`} />
            ))}
            <Trace pts={cum.map((v, i) => [i + 1, v])} c={c} series="lib-c2" width={2} />
            {cum.map((v, i) => (
              <Pt key={i} c={c} x={i + 1} y={v} series="lib-c2" r={3.5} />
            ))}
            {shares.slice(0, 3).map((s, i) => (
              <HaloText key={i} x={c.sx(i + 1)} y={c.sy(s) - 5} anchor="middle" size={11}>{fmt(s, 2)}%</HaloText>
            ))}
            {inset ? (
              <g>
                <rect x={ix0 - 26} y={iy0 - 22} width={ix1 - ix0 + 32} height={iy1 - iy0 + 38} className="fill-paper stroke-line" strokeWidth={1} />
                <text x={ix0 - 20} y={iy0 - 8} className="fill-ink-muted text-[11px]">eigenvalues, bp² (log)</text>
                {[1, 10, 100].map((t) => (
                  <g key={t}>
                    <line x1={ix0} x2={ix1} y1={ly(t)} y2={ly(t)} className="stroke-line" strokeWidth={1} />
                    <text x={ix0 - 4} y={ly(t) + 4} textAnchor="end" className="fill-ink-muted text-[11px]">{t}</text>
                  </g>
                ))}
                <path d={inset.map((v, k) => `${k ? 'L' : 'M'}${px(k + 1).toFixed(1)},${ly(v).toFixed(1)}`).join('')} className="fill-none" style={{ stroke: seriesColour('lib-c3') }} strokeWidth={1.75} />
                {inset.map((v, k) => (
                  <circle key={k} cx={px(k + 1)} cy={ly(v)} r={3} style={{ fill: seriesColour('lib-c3') }} />
                ))}
              </g>
            ) : null}
          </g>
        )
      }}
    </ChartPlot>
  )
}

function F83Fig() {
  return (
    <Fig
      id="f8-3"
      number="8.4"
      title="Scree plots: how fast the variance explained decays."
      note="Bars show each component's share of total variance, the line the running total. The inset uses a log scale, as the lecturer recommends, to show the separation of successive eigenvalues; the fifth eigenvalue of the six-day data is zero because only four independent changes remain after demeaning five days."
    >
      <PanelGrid>
        <Panel title="Six days, 2001 (reading)">
          <Scree shares={SHARES_6D} cum={CUM_6D} title="Six days 2001" />
        </Panel>
        <Panel title="Five years, 2001–2005 (R note)">
          <Scree shares={SHARES_5Y} cum={CUM_5Y} title="Five years 2001 to 2005" inset={EIGEN_5Y} />
        </Panel>
      </PanelGrid>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink-muted">
        <LegendItem series="lib-c1">share of variance (bars)</LegendItem>
        <LegendItem series="lib-c2">cumulative share (line)</LegendItem>
        <LegendItem series="lib-c3">eigenvalue, bp² (inset, log scale 0.5–500)</LegendItem>
      </ul>
    </Fig>
  )
}

/* ───────────── i8-2 ───────────── */

function I82Fig() {
  const [z1, setZ1] = useState<number>(I82_DEFAULT.z1)
  const [z2, setZ2] = useState<number>(I82_DEFAULT.z2)
  const [z3, setZ3] = useState<number>(I82_DEFAULT.z3)
  const [curves, setCurves] = useState(false)
  const r = useMemo(() => curveChange(z1, z2, z3), [z1, z2, z3])
  const reset = () => {
    setZ1(I82_DEFAULT.z1)
    setZ2(I82_DEFAULT.z2)
    setZ3(I82_DEFAULT.z3)
    setCurves(false)
  }
  const at = (j: number) => fmt(r.dy[j], 2)
  return (
    <Fig
      id="i8-2"
      number="8.5"
      kind="Interactive"
      title="Build a day's yield-curve move from three factor scores."
      note="Each score multiplies one loading shape; their sum is the day's change in the nine yields. The loadings stay fixed (2001–2005 estimates); only the scores change."
    >
      <ChartPlot
        x={LOG_X}
        y={[-60, 60]}
        xTicks={tenorTicks}
        yTicks={[-60, -40, -20, 0, 20, 40, 60]}
        xFormat={tickLabel}
        yFormat={(v) => minus(String(v))}
        xLabel="tenor (log scale)"
        yLabel="yield change Δy (bp)"
        label={`Yield change in basis points at the nine tenors for scores z1 = ${fmt(z1, 1)}, z2 = ${fmt(z2, 1)}, z3 = ${fmt(z3, 1)}: ${TENOR_LABELS.map((t, j) => `${t} ${at(j)}`).join(', ')}; thin lines show each scaled loading shape`}
        height={(w) => Math.min(380, Math.max(280, w * 0.6))}
      >
        {(c) => (
          <g>
            <HRule c={c} y={0} series="muted" dashed={false} width={1.25} />
            {r.shapes.map((s, k) => (
              <Trace key={k} pts={s.map((v, j) => [lx(TENORS[j]), v])} c={c} series={(['lib-c2', 'lib-c3', 'lib-c4'] as const)[k]} width={1.25} />
            ))}
            <Trace pts={r.dy.map((v, j) => [lx(TENORS[j]), v])} c={c} series="lib-c1" width={2.75} />
            {r.dy.map((v, j) => (
              <Pt key={j} c={c} x={lx(TENORS[j])} y={v} series="lib-c1" r={4} />
            ))}
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink-muted">
        <LegendItem series="lib-c1">Δy, the day's change (thick)</LegendItem>
        <LegendItem series="lib-c2">z₁γ₁ (level)</LegendItem>
        <LegendItem series="lib-c3">z₂γ₂ (slope)</LegendItem>
        <LegendItem series="lib-c4">z₃γ₃ (curvature)</LegendItem>
      </ul>
      {curves ? (
        <div className="mt-4">
          <p className="label-mono mb-1 text-ink-muted">Yield curve: 2 January 2001 and after the move</p>
          <ChartPlot
            x={LOG_X}
            y={[4, 6.5]}
            xTicks={tenorTicks}
            yTicks={[4, 4.5, 5, 5.5, 6, 6.5]}
            xFormat={tickLabel}
            yFormat={(v) => fmt(v, 1)}
            xLabel="tenor (log scale)"
            yLabel="yield (%)"
            label={`Base curve of 2 January 2001 (grey) and the new curve after adding the move (${r.newCurve.map((v, j) => `${TENOR_LABELS[j]} ${fmt(v, 3)}`).join(', ')} percent)`}
            height={(w) => Math.min(340, Math.max(260, w * 0.55))}
          >
            {(c) => (
              <g>
                <Trace pts={BASE_YIELDS.map((v, j) => [lx(TENORS[j]), v])} c={c} series="muted" width={2} />
                <Trace pts={r.newCurve.map((v, j) => [lx(TENORS[j]), v])} c={c} series="lib-c1" width={2.5} />
                {r.newCurve.map((v, j) => (
                  <Pt key={j} c={c} x={lx(TENORS[j])} y={v} series="lib-c1" r={3.5} />
                ))}
              </g>
            )}
          </ChartPlot>
          <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink-muted">
            <li className="flex items-center gap-2"><span className="inline-block h-0.5 w-5 bg-ink-muted" /> base curve, 2 January 2001</li>
            <LegendItem series="lib-c1">new curve = base + Δy/100</LegendItem>
          </ul>
        </div>
      ) : null}
      <div className="mt-5">
        <ControlGrid max={3}>
          <StrictSliderField name="PC1 score" message={range(-50, 50)} label="PC1 score z1" value={z1} min={-50} max={50} step={0.5} unit="bp" format={(v) => fmt(v, 1)} onChange={setZ1} />
          <StrictSliderField name="PC2 score" message={range(-20, 20)} label="PC2 score z2" value={z2} min={-20} max={20} step={0.5} unit="bp" format={(v) => fmt(v, 1)} onChange={setZ2} />
          <StrictSliderField name="PC3 score" message={range(-10, 10)} label="PC3 score z3" value={z3} min={-10} max={10} step={0.5} unit="bp" format={(v) => fmt(v, 1)} onChange={setZ3} />
        </ControlGrid>
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
          <span className="flex items-center gap-2 text-sm text-ink-muted">
            Show curves
            <Toggle label="Show curves" options={[{ value: 'off', label: 'Off' }, { value: 'on', label: 'On' }]} value={curves ? 'on' : 'off'} onChange={(v) => setCurves(v === 'on')} />
          </span>
          <ResetButton onClick={reset} />
        </div>
      </div>
      <Lines>
        {r.noMove ? <p role="status" className="font-semibold">No move</p> : null}
        {r.extreme ? <p role="status" className="font-semibold text-accent">Extreme: more than 4 standard deviations for this factor (2001–2005 calibration)</p> : null}
      </Lines>
      <div className="mt-3">
        <StatGrid cols={3}>
          <Stat label="Δy at 3M (bp)" value={signed(r.dy[0], 2)} />
          <Stat label="Δy at 2Y (bp)" value={signed(r.dy[3], 2)} />
          <Stat label="Δy at 10Y (bp)" value={signed(r.dy[7], 2)} />
          <Stat label="Δy at 20Y (bp)" value={signed(r.dy[8], 2)} />
          <Stat label="Slope change Δy10Y − Δy2Y (bp)" value={signed(r.slope, 2)} />
          <Stat label="Standardised scores z/√λ" value={r.std.map((v) => fmt(v, 2)).join(', ')} sub={`√λ = ${SCORE_SD.map((v) => fmt(v, 4)).join(', ')} bp`} />
          <Stat label="Variance-weighted size" value={fmt(r.size, 2)} sub="typical day ≈ 1" emphasis />
        </StatGrid>
      </div>
    </Fig>
  )
}

/* ───────────── f8-4 ───────────── */

const GROUP_SHORT = ['Outright', 'Steepener', 'Fly']

function F84Fig() {
  return (
    <Fig
      id="f8-4"
      number="8.6"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="Factor exposures of an outright 10-year position, a PC1-neutral steepener and a PC1/PC2-neutral fly."
      note={<>Bars are exposures to the first three factors (dollars per unit factor score); variance contributed by factor k is <InlineMath latex="e_k^2\lambda_k" />. Standard deviations use the full nine-factor covariance rebuilt from the R note.</>}
    >
      <ChartPlot
        x={[0.4, 3.6]}
        y={[-1.5, 0.6]}
        xTicks={[1, 2, 3]}
        yTicks={[-1.5, -1, -0.5, 0, 0.5]}
        xFormat={(v) => GROUP_SHORT[v - 1]}
        yFormat={(v) => minus(v.toFixed(1))}
        yLabel="exposure ($ per unit score)"
        padBottom={18}
        label={`Grouped bars of exposures to PC1, PC2 and PC3: ${F84.map((g) => `${g.name}: ${g.e.map((v) => fmt(v, 4)).join(', ')}`).join('; ')}. Daily standard deviations $${F84.map((g) => fmt(g.sd, 2)).join(', $')}.`}
        height={(w) => Math.min(400, Math.max(300, w * 0.62))}
      >
        {(c) => (
          <g>
            <HRule c={c} y={0} series="muted" dashed={false} width={1.25} />
            {F84.map((g, i) =>
              g.e.map((v, k) => <SBar key={`${i}${k}`} c={c} x={i + 1 + (k - 1) * 0.27} w={0.24} to={v} series={PC_SERIES[k]} title={`${g.name}, PC${k + 1}: ${fmt(v, 4)}`} />),
            )}
            {F84.map((g, i) => (
              <text key={i} x={c.sx(i + 1)} y={c.box.b + 32} textAnchor="middle" className="fill-ink text-[11px]">{`sd $${fmt(g.sd, 2)}`}</text>
            ))}
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink-muted">
        <LegendItem series="lib-c1">PC1 exposure</LegendItem>
        <LegendItem series="lib-c2">PC2 exposure</LegendItem>
        <LegendItem series="lib-c3">PC3 exposure</LegendItem>
      </ul>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[20rem] border-collapse text-sm tabular-nums">
          <caption className="sr-only">Exposures and daily standard deviations of the three portfolios</caption>
          <thead>
            <tr className="border-b border-line text-left text-ink-muted">
              <th className="py-1 pr-3 font-normal">Portfolio</th>
              <th className="py-1 pr-3 font-normal">PC1</th>
              <th className="py-1 pr-3 font-normal">PC2</th>
              <th className="py-1 pr-3 font-normal">PC3</th>
              <th className="py-1 font-normal">Daily sd</th>
            </tr>
          </thead>
          <tbody>
            {F84.map((g) => (
              <tr key={g.name} className="border-b border-line/60 align-top">
                <td className="py-1 pr-3">{g.name}</td>
                {g.e.map((v, k) => (
                  <td key={k} className="py-1 pr-3">{signed(v, 4)}</td>
                ))}
                <td className="py-1">${fmt(g.sd, 2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Fig>
  )
}

export function Ch08Visual({ id }: { id: string }) {
  switch (id) {
    case 'f8-1':
      return <F81Fig />
    case 'i8-1':
      return <I81Fig />
    case 'f8-2':
      return <F82Fig />
    case 'f8-3':
      return <F83Fig />
    case 'i8-2':
      return <I82Fig />
    case 'f8-4':
      return <F84Fig />
    default:
      return null
  }
}
