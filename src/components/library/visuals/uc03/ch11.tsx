import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, Legend, ResetButton, SliderField, Stat, StatGrid, lineSwatch } from '@/components/long-form/chart-kit'
import { ActionButton, Arrow, ButtonRow, DragPoint, Plane, PlaneText, Poly, PolyLine, Segment, StrictSliderField, usePlane } from '@/components/library/viz-kit'
import { ChartPlot, HaloText } from '@/components/library/prob-kit'
import { Scene3D, type Scene3DLine } from '@/components/library/surface-kit'
import { paramQuads, type P3 } from '@/components/library/view3d'
import { InlineMath } from '@/components/portable-text/math'
import { CheckField, Curve, Fig, OpenDot, PlaneDot, Pt, STROKE, SW, Seg, Split, Status, fx, sample, useSvgId } from './shared'
import {
  F111_CROSS,
  F111_CURVE,
  F111_LINE,
  F111_MIN_RISK,
  F112_X,
  F112_Y,
  F113_FIT,
  F113_ONE,
  F113_RESID,
  F113_X,
  F113_Y,
  F114_ALPHA,
  F114_KS,
  F115,
  I111_DEFAULT,
  I112_DEFAULT,
  I112_WINDOW,
  candidateIsLs,
  ellipse95,
  f111Cloud,
  f111Gap,
  f115Ellipse,
  fwerBonferroni,
  fwerUncorrected,
  fwerUnion,
  inflation,
  lsFit,
  norm3,
  penalty,
  planePoint,
  pointsHit,
  residuals,
  rss,
  simulatePairs,
} from './math-ch11'

const boxSw = (i: number) => <span className={`block h-3 w-5 rounded-[2px] ${SW[i]}`} />
const M = (latex: string): ReactNode => <InlineMath latex={latex} />

/* ───────────────────────── f11-1 ───────────────────────── */

function F111Fig() {
  const cloud = useMemo(() => f111Cloud(), [])
  const curve = useMemo(() => sample(F111_CURVE, 0, 1, 100), [])
  const gaps: [number, string][] = [[0, '+1/6'], [0.5, '−1/12'], [1, '+1/6']]
  return (
    <Fig
      id="f11-1"
      number="11.1"
      title="The theoretical linear regression of Y = X² + η on X is the best line, not the true curve."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note="Points are a sample from the joint law; the curve is the conditional mean and the straight line minimises E[(Y − a − bX)²] over all lines. The line is too low at both ends and too high in the middle, yet its errors have mean zero and are uncorrelated with X."
    >
      <Plane
        x={[0, 1]}
        y={[-0.35, 1.25]}
        equal={false}
        aspect={0.7}
        tickStep={[0.2, 0.25]}
        axisLabels={['x', 'y']}
        label={`Scatter of 200 simulated points around the curve y = x², the curve itself, and the best straight line y = −1/6 + x. The line crosses the curve at x = ${F111_CROSS[0].toFixed(4)} and ${F111_CROSS[1].toFixed(4)}; the gap between curve and line is +1/6 at x = 0, −1/12 at x = 0.5 and +1/6 at x = 1.`}
      >
        {cloud.map(([x, y], i) => (
          <PlaneDot key={i} at={[x, y]} series="lib-c4" r={2.5} opacity={0.4} />
        ))}
        <PolyLine pts={curve} series="lib-c1" width={2.5} />
        <Segment a={[0, F111_LINE(0)]} b={[1, F111_LINE(1)]} className="stroke-[var(--lib-c2)]" width={3.5} />
        {F111_CROSS.map((x) => (
          <OpenDot key={x} at={[x, F111_LINE(x)]} series="lib-c4" r={5} />
        ))}
        {gaps.map(([x, t], i) => (
          <g key={x}>
            <Arrow from={[x, F111_LINE(x)]} to={[x, F111_CURVE(x)]} series="lib-c3" width={2.25} />
            <PlaneText at={[x, (F111_LINE(x) + F111_CURVE(x)) / 2]} anchor={i === 2 ? 'end' : 'start'} offset={[i === 2 ? -8 : 8, 4]} series="lib-c3">{t}</PlaneText>
          </g>
        ))}
      </Plane>
      <Legend
        items={[
          { swatch: boxSw(3), label: 'sample of 200 points (illustrative)' },
          { swatch: lineSwatch(STROKE[0]), label: M('\\mathbb{E}[Y \\mid X = x] = x^2') },
          { swatch: lineSwatch(STROKE[1]), label: M('\\text{theoretical linear regression } -1/6 + x') },
          { swatch: lineSwatch(STROKE[2]), label: 'gap curve − line: +1/6, −1/12, +1/6' },
          { swatch: <span className="block h-2.5 w-2.5 rounded-full border-2 border-ink-muted" />, label: `crossings x = ${F111_CROSS[0].toFixed(4)}, ${F111_CROSS[1].toFixed(4)}` },
        ]}
      />
      <p className="mt-3 inline-block rounded-sm border border-line px-3 py-1.5 text-sm text-ink">
        {M('\\min\\mathbb{E}(Y - a - bX)^2 = 0.01 + 1/180 \\approx 0.0156')} ({fx(F111_MIN_RISK, 4)}); gap at 0: {fx(f111Gap(0), 4)}, at 0.5: {fx(f111Gap(0.5), 4)}
      </p>
    </Fig>
  )
}

/* ───────────────────────── f11-2 ───────────────────────── */

function Star({ at, r = 9 }: { at: [number, number]; r?: number }) {
  const { sx, sy } = usePlane()
  const cx = sx(at[0])
  const cy = sy(at[1])
  const pts = Array.from({ length: 10 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5
    const rr = i % 2 === 0 ? r : r * 0.42
    return `${cx + rr * Math.cos(a)},${cy + rr * Math.sin(a)}`
  }).join(' ')
  return <polygon points={pts} style={{ fill: 'var(--color-ink)', stroke: 'var(--color-paper)' }} strokeWidth={1.25} />
}

function F112Fig() {
  const fit = lsFit(F112_X, F112_Y)
  const res = residuals(F112_X, F112_Y, fit.a, fit.b)
  const fits = F112_X.map((x) => fit.a + fit.b * x)
  return (
    <Fig
      id="f11-2"
      number="11.2"
      title="Least squares minimises the sum of squared vertical residuals."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note="Each vertical segment is a residual yᵢ − ŷᵢ; least squares minimises the sum of their squares, 1.9 here. The dashed line passes through three points exactly but has the larger sum 2.0; both lines pass near the point of averages, and the LS line passes exactly through it."
    >
      <Plane
        x={[0, 6]}
        y={[0, 8]}
        equal={false}
        aspect={0.72}
        tickStep={1}
        axisLabels={['dose x (g)', 'growth y (cm)']}
        label={`Five points (1, 2), (2, 3), (3, 5), (4, 4), (5, 6) with the least squares line y = 1.3 + 0.9x (sum of squared residuals 1.9) and the dashed comparison line y = 1 + x (sum 2.0). Residuals are ${res.map((r) => r.toFixed(1)).join(', ')}. The line passes through the point of averages (3, 4).`}
      >
        <Segment a={[0, 1]} b={[6, 7]} className="stroke-[var(--lib-c2)]" dashed width={2.25} />
        <Segment a={[0, fit.a]} b={[6, fit.a + 6 * fit.b]} className="stroke-[var(--lib-c1)]" width={2.75} />
        {F112_X.map((x, i) => (
          <g key={x}>
            <Segment a={[x, fits[i]]} b={[x, F112_Y[i]]} className="stroke-[var(--lib-c3)]" width={3} />
            <PlaneText at={[x, (fits[i] + F112_Y[i]) / 2]} anchor="start" offset={[8, 4]} series="lib-c3">{fx(res[i], 1)}</PlaneText>
          </g>
        ))}
        {F112_X.map((x, i) => (
          <PlaneDot key={`p${x}`} at={[x, F112_Y[i]]} series="lib-c4" r={5} />
        ))}
        <Star at={[3, 4]} />
        <PlaneText at={[3, 4]} anchor="end" offset={[-12, 16]}>(x̄, ȳ)</PlaneText>
        <PlaneText at={[5.9, 3.3]} anchor="end" series="lib-c1">1.3 + 0.9x: RSS 1.9</PlaneText>
        <PlaneText at={[5.9, 2.6]} anchor="end" series="lib-c2">1 + x: RSS 2.0</PlaneText>
      </Plane>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: '1.3 + 0.9x: RSS 1.9 (least squares)' },
          { swatch: lineSwatch(STROKE[1], '5 4'), label: '1 + x: RSS 2.0' },
          { swatch: lineSwatch(STROKE[2]), label: 'residuals yᵢ − ŷᵢ' },
          { swatch: <span aria-hidden="true">★</span>, label: 'point of averages (3, 4)' },
        ]}
      />
      <ul className="mt-3 space-y-1 font-mono text-xs text-ink-muted">
        <li>fitted: {fits.map((v) => fx(v, 1)).join(', ')} · residuals: {res.map((v) => fx(v, 1)).join(', ')}</li>
        <li>RSS = {fx(rss(F112_X, F112_Y, fit.a, fit.b), 1)} for 1.3 + 0.9x and {fx(rss(F112_X, F112_Y, 1, 1), 1)} for 1 + x (residuals 0, 0, 1, −1, 0)</li>
      </ul>
    </Fig>
  )
}

/* ───────────────────────── i11-1 ───────────────────────── */

/** Residual squares (true pixel squares) on the vertical segments of a line; `dir` = side the square extends to. */
function ResidualSquares({ xs, ys, a, b, series, dir }: { xs: number[]; ys: number[]; a: number; b: number; series: 'lib-c1' | 'lib-c2'; dir: 1 | -1 }) {
  const { sx, sy } = usePlane()
  return (
    <g>
      {xs.map((x, i) => {
        const yl = a + b * x
        const side = Math.abs(sy(ys[i]) - sy(yl))
        if (!(side > 0.5)) return null
        const px = sx(x)
        const py = Math.min(sy(ys[i]), sy(yl))
        return <rect key={i} x={dir > 0 ? px : px - side} y={py} width={side} height={side} style={{ fill: `var(--${series})`, fillOpacity: 0.25, stroke: `var(--${series})` }} strokeWidth={1} />
      })}
    </g>
  )
}

const clampTo = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))

function I111Fig() {
  const [pts, setPts] = useState<[number, number][]>(() => I111_DEFAULT.x.map((x, i) => [x, I111_DEFAULT.y[i]]))
  const [ac, setAc] = useState<number>(I111_DEFAULT.ac)
  const [bc, setBc] = useState<number>(I111_DEFAULT.bc)
  const [squares, setSquares] = useState(false)
  const xs = pts.map((p) => p[0])
  const ys = pts.map((p) => p[1])
  const fit = lsFit(xs, ys)
  const rssT = rss(xs, ys, ac, bc)
  const rssLs = fit.ok ? rss(xs, ys, fit.a, fit.b) : NaN
  const pen = fit.ok ? penalty(xs, fit, ac, bc) : NaN
  const hits = pointsHit(xs, ys, ac, bc)
  const same = candidateIsLs(fit, ac, bc)
  const reset = () => {
    setPts(I111_DEFAULT.x.map((x, i) => [x, I111_DEFAULT.y[i]]))
    setAc(I111_DEFAULT.ac)
    setBc(I111_DEFAULT.bc)
    setSquares(false)
  }
  const setCandidateLs = () => {
    if (!fit.ok) return
    setAc(clampTo(Math.round(fit.a * 10) / 10, -5, 10))
    setBc(clampTo(Math.round(fit.b * 20) / 20, -3, 3))
  }
  const lineY = (x: number) => ac + bc * x
  // two handles on the candidate line, at x = 0.5 and x = 5.5
  const H1 = 0.5
  const H2 = 5.5
  const moveHandle = (which: 1 | 2, y: number) => {
    const y1 = which === 1 ? y : lineY(H1)
    const y2 = which === 2 ? y : lineY(H2)
    const nb = clampTo(Math.round(((y2 - y1) / (H2 - H1)) * 20) / 20, -3, 3)
    const na = clampTo(Math.round((y1 - nb * H1) * 10) / 10, -5, 10)
    setBc(nb)
    setAc(na)
  }
  const scaleMax = Math.max(rssT, 4)
  const hRatio = (v: number) => `${Math.max(0, Math.min(100, (v / scaleMax) * 100))}%`
  const barLabel = fit.ok ? `RSS of the candidate ${rssT.toFixed(3)} = least squares minimum ${rssLs.toFixed(3)} + penalty ${pen.toFixed(3)}` : 'Slope not identifiable: no least squares decomposition'
  return (
    <Fig
      id="i11-1"
      number="11.3"
      kind="Interactive"
      title="Try to beat least squares."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note="Drag the points or the dashed candidate line. The bar splits the candidate's sum of squares into the least squares minimum and a non-negative penalty, which is zero only when the candidate is the least squares line."
    >
      <ControlGrid max={2}>
        <SliderField label="Candidate intercept a_c" value={ac} min={-5} max={10} step={0.1} onChange={setAc} format={(v) => v.toFixed(1)} />
        <SliderField label="Candidate slope b_c" value={bc} min={-3} max={3} step={0.05} onChange={setBc} format={(v) => v.toFixed(2)} />
      </ControlGrid>
      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
        <CheckField label="Show squares" checked={squares} onChange={setSquares} />
        <ButtonRow>
          <ActionButton onClick={setCandidateLs} disabled={!fit.ok}>Set candidate to least squares</ActionButton>
        </ButtonRow>
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-4">
        <Split
          side={
            <div className="min-w-0">
              <p className="label-mono mb-2 text-ink-muted">Sum of squares</p>
              <div role="img" aria-label={barLabel} className="flex h-56 items-end gap-3">
                <div className="flex h-full w-12 flex-col-reverse overflow-hidden rounded-[2px] border border-line">
                  {fit.ok ? (
                    <>
                      <div style={{ height: hRatio(rssLs), background: 'var(--lib-c1)' }} />
                      <div style={{ height: hRatio(pen), background: 'var(--lib-c3)' }} />
                    </>
                  ) : null}
                </div>
                <ul className="min-w-0 space-y-2 text-xs leading-snug text-ink-muted">
                  <li><span className="mr-1 inline-block h-2.5 w-2.5 align-middle" style={{ background: 'var(--lib-c3)' }} />penalty</li>
                  <li><span className="mr-1 inline-block h-2.5 w-2.5 align-middle" style={{ background: 'var(--lib-c1)' }} />RSS_LS</li>
                </ul>
              </div>
              <p className="mt-2 font-mono text-xs text-ink-muted">scale: bar height 4 or RSS(t)</p>
            </div>
          }
        >
          <Plane x={[0, 6]} y={[-2, 10]} equal={false} aspect={0.75} tickStep={[1, 2]} axisLabels={['x', 'y']} label={`Five draggable data points, the least squares line${fit.ok ? ` y = ${fit.a.toFixed(3)} + ${fit.b.toFixed(3)}x` : ' (hidden: all x are equal)'} and the dashed candidate line y = ${ac.toFixed(2)} + ${bc.toFixed(2)}x; the candidate passes through ${hits} of 5 points`}>
            {squares ? <ResidualSquares xs={xs} ys={ys} a={ac} b={bc} series="lib-c2" dir={1} /> : null}
            {squares && fit.ok ? <ResidualSquares xs={xs} ys={ys} a={fit.a} b={fit.b} series="lib-c1" dir={-1} /> : null}
            {fit.ok ? <Segment a={[0, fit.a]} b={[6, fit.a + 6 * fit.b]} className="stroke-[var(--lib-c1)]" width={2.75} /> : null}
            <Segment a={[0, lineY(0)]} b={[6, lineY(6)]} className="stroke-[var(--lib-c2)]" dashed width={2.5} />
            {pts.map((p, i) => (
              <Segment key={`r${i}`} a={[p[0], p[1]]} b={[p[0], lineY(p[0])]} className="stroke-[var(--lib-c2)]" width={1} />
            ))}
            <DragPoint at={[H1, clampTo(lineY(H1), -2, 10)]} label="Candidate line, left handle (x = 0.5)" series="lib-c2" snap={0.1} step={0.1} shiftFactor={10} onChange={([, y]) => moveHandle(1, y)} />
            <DragPoint at={[H2, clampTo(lineY(H2), -2, 10)]} label="Candidate line, right handle (x = 5.5)" series="lib-c2" snap={0.05} step={0.25} shiftFactor={4} onChange={([, y]) => moveHandle(2, y)} />
            {pts.map((p, i) => (
              <DragPoint key={`d${i}`} at={p} label={`Data point ${i + 1}`} series="lib-c4" snap={0.1} step={0.1} shiftFactor={10} onChange={(q) => setPts((cur) => cur.map((c, j) => (j === i ? q : c)))} />
            ))}
          </Plane>
        </Split>
      </div>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'least squares line' },
          { swatch: lineSwatch(STROKE[1], '5 4'), label: 'candidate line (drag its handles or use the sliders)' },
          { swatch: boxSw(3), label: 'data points (drag)' },
        ]}
      />
      <StatGrid cols={3}>
        <Stat label="Intercept â" value={fit.ok ? fit.a.toFixed(3) : '—'} />
        <Stat label="Slope b̂" value={fit.ok ? fit.b.toFixed(3) : '—'} />
        <Stat label="RSS_LS" value={fit.ok ? rssLs.toFixed(3) : '—'} emphasis />
        <Stat label="RSS(t), candidate" value={rssT.toFixed(3)} emphasis />
        <Stat label="Penalty ‖𝕏(β̂ − t)‖²" value={fit.ok ? pen.toFixed(3) : '—'} sub={fit.ok ? `RSS_LS + penalty = ${(rssLs + pen).toFixed(3)}` : undefined} />
        <Stat label="Points hit (|residual| < 0.05)" value={String(hits)} />
      </StatGrid>
      {!fit.ok ? <Status>Slope not identifiable: all doses are equal (S_xx = 0).</Status> : null}
      {same ? <Status>Candidate = least squares (penalty 0).</Status> : null}
    </Fig>
  )
}

/* ───────────────────────── f11-3 ───────────────────────── */

const add3 = (a: P3, b: P3): P3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
const scale3 = (a: P3, s: number): P3 => [a[0] * s, a[1] * s, a[2] * s]
const unit3 = (a: P3): P3 => scale3(a, 1 / norm3(a))

function F113Fig() {
  const patch = useMemo(() => paramQuads((s, t) => planePoint(s, t), [0, 2.6], [-1.5, 1.5], 8, 8), [])
  const yHat = F113_FIT as P3
  const y = F113_Y as P3
  const toOrigin = scale3(unit3(yHat), -0.45)
  const toY = scale3(unit3(F113_RESID), 0.45)
  const mid = scale3(add3(yHat, y), 0.5)
  const lines: Scene3DLine[] = [
    { pts: [[0, 0, 0], [3.4, 0, 0]], series: 'muted', width: 1, arrow: 'end' },
    { pts: [[0, 0, 0], [0, 3.4, 0]], series: 'muted', width: 1, arrow: 'end' },
    { pts: [[0, 0, 0], [0, 0, 3.4]], series: 'muted', width: 1, arrow: 'end' },
    { pts: [[0, 0, 0], F113_ONE as P3], series: 'lib-c1', width: 1.5, arrow: 'end' },
    { pts: [[0, 0, 0], F113_X as P3], series: 'lib-c1', width: 1.5, arrow: 'end' },
    { pts: [[0, 0, 0], y], series: 'lib-c4', width: 2.75, arrow: 'end' },
    { pts: [[0, 0, 0], yHat], series: 'lib-c2', width: 2.75, arrow: 'end' },
    { pts: [yHat, y], series: 'lib-c3', width: 2.75, arrow: 'end' },
    { pts: [add3(yHat, toOrigin), add3(add3(yHat, toOrigin), toY), add3(yHat, toY)], series: 'lib-ink', width: 1.25 },
  ]
  return (
    <Fig
      id="f11-3"
      number="11.4"
      title="Least squares as orthogonal projection onto the column space."
      note="The data vector Y lies off the plane of all vectors 𝕏t; least squares drops a perpendicular to it. The right angle is the normal equations, and Pythagoras gives ‖Y‖² = ‖Ŷ‖² + ‖ε̂‖²."
    >
      <Scene3D
        view={[35, 20]}
        bounds={[[-1.5, 3.6], [-0.5, 3.6], [-0.5, 3.6]]}
        label="Three-dimensional view of the plane spanned by the columns 1 = (1, 1, 1) and x = (−1, 0, 1), the data vector Y = (1, 3, 2) off the plane, its projection Ŷ = (1.5, 2, 2.5) in the plane, and the residual from Ŷ to Y with a right angle marked at Ŷ; squared lengths 14 = 12.5 + 1.5"
        quads={patch}
        quadSeries="lib-c1"
        quadOpacity={0.2}
        quadStroke="muted"
        lines={lines}
        dots={[{ at: yHat, series: 'lib-c2', r: 3.5 }]}
        labels={[
          { at: y, text: 'Y, length √14', series: 'lib-c4', offset: [8, -8] },
          { at: yHat, text: 'Ŷ, √12.5', series: 'lib-c2', anchor: 'end', offset: [-10, 14] },
          { at: mid, text: 'ε̂, √1.5', series: 'lib-c3', anchor: 'start', offset: [10, 0] },
          { at: F113_ONE as P3, text: '1', series: 'lib-c1', offset: [6, 14] },
          { at: F113_X as P3, text: 'x', series: 'lib-c1', anchor: 'end', offset: [-6, 14] },
          { at: planePoint(2.3, 1.2), text: 'col(𝕏)', series: 'lib-c1', anchor: 'middle', offset: [0, -8] },
        ]}
        maxHeight={420}
      />
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: M('\\mathbf{1},\\ \\mathbf{x}\\text{: columns of }\\mathbb{X}') },
          { swatch: lineSwatch(STROKE[3]), label: M('\\mathbf{Y} = (1, 3, 2),\\ \\|\\mathbf{Y}\\| = \\sqrt{14} \\approx 3.742') },
          { swatch: lineSwatch(STROKE[1]), label: M('\\hat{\\mathbf{Y}} = (1.5, 2, 2.5),\\ \\|\\hat{\\mathbf{Y}}\\| = \\sqrt{12.5} \\approx 3.536') },
          { swatch: lineSwatch(STROKE[2]), label: M('\\hat{\\boldsymbol\\varepsilon} = (-0.5, 1, -0.5),\\ \\|\\hat{\\boldsymbol\\varepsilon}\\| = \\sqrt{1.5} \\approx 1.225') },
        ]}
      />
      <p className="mt-3 inline-block rounded-sm border border-line px-3 py-1.5 font-mono text-sm text-ink">14 = 12.5 + 1.5</p>
    </Fig>
  )
}

/* ───────────────────────── i11-2 ───────────────────────── */

function I112Fig() {
  const [r, setR] = useState<number>(I112_DEFAULT.r)
  const [n, setN] = useState<number>(I112_DEFAULT.n)
  const [sigma, setSigma] = useState<number>(I112_DEFAULT.sigma)
  const [seed, setSeed] = useState(1)
  const inf = inflation(r, n, sigma)
  const ell = useMemo(() => ellipse95(r, n, sigma), [r, n, sigma])
  const pairs = useMemo(() => simulatePairs(r, n, sigma, seed), [r, n, sigma, seed])
  const W = I112_WINDOW
  const beyond = inf.half > W || ell.some(([a, b]) => Math.abs(a) > W || Math.abs(b) > W)
  const rect: [number, number][] = [[-inf.half, -inf.half], [inf.half, -inf.half], [inf.half, inf.half], [-inf.half, inf.half]]
  const yMax = Math.max(0.1, Math.ceil(Math.max(inf.sd, inf.sdOrth) * 1.2 * 20) / 20)
  const clip = useSvgId()
  const reset = () => {
    setR(I112_DEFAULT.r)
    setN(I112_DEFAULT.n)
    setSigma(I112_DEFAULT.sigma)
    setSeed(1)
  }
  return (
    <Fig
      id="i11-2"
      number="11.5"
      kind="Interactive"
      title="Correlated covariates inflate the variance of their coefficients."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note="The ellipse is the 95% joint region for the two slope errors with known σ; the dashed rectangle shows the two separate 95% intervals. Correlation between the covariates stretches the region along the anti-diagonal: the data cannot tell which covariate deserves the credit."
    >
      <ControlGrid max={3}>
        <StrictSliderField name="Correlation r" message="Correlation must be between −0.99 and 0.99. |r| = 1 would be a rank-deficient design: coefficients not identifiable." label="Correlation r between the covariates" value={r} min={-0.99} max={0.99} step={0.01} onChange={setR} format={(v) => v.toFixed(2)} />
        <SliderField label="Sample size n" value={n} min={5} max={200} step={1} onChange={setN} format={(v) => String(v)} />
        <SliderField label="Noise level σ" value={sigma} min={0.1} max={5} step={0.1} onChange={setSigma} format={(v) => v.toFixed(1)} />
      </ControlGrid>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <ButtonRow>
          <ActionButton onClick={() => setSeed((s) => s + 1)}>Resample</ActionButton>
        </ButtonRow>
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-4 grid grid-cols-1 gap-6 @min-[38rem]:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <div className="min-w-0">
          <Plane x={[-W, W]} y={[-W, W]} tickStep={1} axisLabels={['d₂', 'd₃']} label={`Joint 95 percent region (ellipse) for the errors of the two slope estimates when the covariates have correlation ${r.toFixed(2)}, n = ${n} and σ = ${sigma.toFixed(1)}, with the rectangle of the two separate 95 percent intervals of half-width ${inf.half.toFixed(4)} and 300 simulated pairs`}>
            {pairs.map(([a, b], i) => (Math.abs(a) <= W && Math.abs(b) <= W ? <PlaneDot key={i} at={[a, b]} series="lib-c4" r={2} opacity={0.55} /> : null))}
            <Poly pts={ell} series="lib-c1" opacity={0.2} width={2} />
            <Poly pts={rect} series="lib-c2" opacity={0} width={2} dashed />
          </Plane>
        </div>
        <div className="min-w-0">
          <ChartPlot x={[0, 1]} y={[0, yMax]} xTicks={[]} yTicks={[0, yMax / 2, yMax]} yFormat={(v) => v.toFixed(2)} yLabel="sd(β̂₂)" height={() => 230} label={`Bar chart: the standard deviation of the estimate of beta 2 is ${inf.sd.toFixed(4)}, against the orthogonal design value ${inf.sdOrth.toFixed(4)} shown as a reference line`}>
            {(c) => (
              <g>
                <defs>
                  <clipPath id={clip}>
                    <rect x={c.box.l} y={c.box.t} width={c.box.r - c.box.l} height={c.box.b - c.box.t} />
                  </clipPath>
                </defs>
                <g clipPath={`url(#${clip})`}>
                  <rect x={c.sx(0.25)} y={c.sy(inf.sd)} width={c.sx(0.75) - c.sx(0.25)} height={c.sy(0) - c.sy(inf.sd)} style={{ fill: 'var(--lib-c1)', fillOpacity: 0.8 }} />
                </g>
                <Seg c={c} a={[0, inf.sdOrth]} b={[1, inf.sdOrth]} series="lib-c3" dash="6 4" width={2} />
                <HaloText x={c.box.r - 4} y={c.sy(inf.sdOrth) - 6} anchor="end" size={11} series="lib-c3">σ/√n = {inf.sdOrth.toFixed(4)}</HaloText>
              </g>
            )}
          </ChartPlot>
        </div>
      </div>
      <Legend
        items={[
          { swatch: boxSw(0), label: 'joint 95% region (ellipse)' },
          { swatch: lineSwatch(STROKE[1], '5 4'), label: 'two separate 95% intervals (rectangle)' },
          { swatch: boxSw(3), label: '300 simulated error pairs' },
          { swatch: lineSwatch(STROKE[2], '5 4'), label: 'orthogonal-design sd σ/√n' },
        ]}
      />
      <StatGrid cols={3}>
        <Stat label="Inflation factor 1/(1 − r²)" value={inf.inflation.toFixed(3)} emphasis />
        <Stat label="γ₂ = 1/(n(1 − r²))" value={inf.gamma2.toFixed(4)} />
        <Stat label="sd(β̂₂)" value={inf.sd.toFixed(4)} emphasis />
        <Stat label="95% half-width" value={inf.half.toFixed(4)} />
        <Stat label="corr(β̂₂, β̂₃) = −r" value={fx(inf.corr, 2)} />
      </StatGrid>
      {Math.abs(r) >= 0.99 ? <Status>Nearly collinear covariates: variance inflated {inf.inflation.toFixed(1)} times</Status> : null}
      {beyond ? <Status>Region extends beyond the plotted window.</Status> : null}
    </Fig>
  )
}

/* ───────────────────────── f11-4 ───────────────────────── */

function F114Fig() {
  const unc = useMemo(() => F114_KS.map((k) => [k, fwerUncorrected(k)] as [number, number]), [])
  const uni = useMemo(() => F114_KS.map((k) => [k, fwerUnion(k)] as [number, number]), [])
  const bon = useMemo(() => F114_KS.map((k) => [k, fwerBonferroni(k)] as [number, number]), [])
  return (
    <Fig
      id="f11-4"
      number="11.6"
      title="Running many tests at level 5% inflates the chance of a false discovery; Bonferroni keeps it below 5%."
      note="Each curve is the probability of at least one false rejection among k true null hypotheses. Uncorrected tests (computed for independent tests) cross 50% at k = 14; the worst case is min(kα, 1); Bonferroni-corrected tests stay below the 5% line for every k."
    >
      <ChartPlot
        x={[0, 21]}
        y={[0, 1.05]}
        xTicks={(w) => (w < 420 ? [1, 5, 10, 15, 20] : [1, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20])}
        yTicks={[0, 0.2, 0.4, 0.6, 0.8, 1]}
        yFormat={(v) => v.toFixed(1)}
        xLabel="number of tests k"
        yLabel="P(at least one false rejection)"
        height={(w) => Math.min(400, Math.max(280, w * 0.6))}
        label={`Family-wise error rate against the number of true null hypotheses k from 1 to 20 at level 0.05: uncorrected independent tests rise from 0.05 to ${fwerUncorrected(20).toFixed(4)} and pass 0.5 at k = 14; the union bound min(0.05 k, 1) reaches 1 at k = 20; Bonferroni-corrected tests stay near 0.049`}
      >
        {(c) => (
          <g>
            <Seg c={c} a={[0, F114_ALPHA]} b={[21, F114_ALPHA]} series="muted" dash="2 3" width={1.5} />
            <Seg c={c} a={[14, 0]} b={[14, 1.05]} series="muted" dash="5 4" width={1.25} />
            <Curve c={c} pts={uni} series="lib-c3" dash="7 4" width={2} />
            <Curve c={c} pts={unc} series="lib-c2" />
            <Curve c={c} pts={bon} series="lib-c1" />
            {unc.map(([k, v]) => <Pt key={`u${k}`} c={c} x={k} y={v} series="lib-c2" r={3} />)}
            {bon.map(([k, v]) => <Pt key={`b${k}`} c={c} x={k} y={v} series="lib-c1" r={3} />)}
            <HaloText x={c.sx(14) - 6} y={c.sy(1.05) + 14} anchor="end" size={11}>uncorrected passes 50%</HaloText>
            <HaloText x={c.sx(21) - 4} y={c.sy(F114_ALPHA) - 6} anchor="end" size={11} series="lib-c4">α = 0.05</HaloText>
          </g>
        )}
      </ChartPlot>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[1]), label: M('1 - (1 - \\alpha)^k\\text{ (uncorrected, independent)}') },
          { swatch: lineSwatch(STROKE[2], '7 4'), label: M('\\min(k\\alpha, 1)\\text{ (union bound, worst case)}') },
          { swatch: lineSwatch(STROKE[0]), label: M('1 - (1 - \\alpha/k)^k\\text{ (Bonferroni, independent)}') },
          { swatch: lineSwatch('stroke-ink-muted', '2 3'), label: M('\\alpha = 0.05') },
        ]}
      />
      <ul className="mt-3 space-y-1 font-mono text-xs text-ink-muted">
        <li>uncorrected: k = 10 → {fwerUncorrected(10).toFixed(3)}, k = 13 → {fwerUncorrected(13).toFixed(4)}, k = 14 → {fwerUncorrected(14).toFixed(4)}, k = 20 → {fwerUncorrected(20).toFixed(4)}</li>
        <li>Bonferroni: k = 10 → {fwerBonferroni(10).toFixed(4)}, k = 20 → {fwerBonferroni(20).toFixed(4)}</li>
      </ul>
    </Fig>
  )
}

/* ───────────────────────── f11-5 ───────────────────────── */

function F115Fig() {
  const ell = useMemo(() => f115Ellipse(), [])
  const [[x0, x1], [y0, y1]] = F115.rect
  const rect: [number, number][] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
  const [c2, c3] = F115.centre
  const [t2, t3] = F115.tInterval
  const tick = 0.06
  return (
    <Fig
      id="f11-5"
      number="11.7"
      title="The F confidence ellipse and the Bonferroni rectangle for the chemist's two factors."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note="Horizontal axis: temperature coefficient β₂; vertical: catalyst coefficient β₃. The ellipse is the set of values the F test would not reject at 5%; the dashed rectangle is the product of the two Bonferroni intervals. The ellipse's axes are parallel to the coordinate axes because the design is orthogonal."
    >
      <Plane
        x={[-0.5, 3.5]}
        y={[-1.5, 3]}
        tickStep={0.5}
        axisLabels={['β₂', 'β₃']}
        label={`The 95 percent F confidence ellipse centred at (1.5, 0.75) with semi-axes 1.3628 and 1.6691, and the dashed Bonferroni rectangle from ${x0.toFixed(4)} to ${x1.toFixed(4)} in beta 2 and from ${y0.toFixed(4)} to ${y1.toFixed(4)} in beta 3. The origin, the hypothesis that both coefficients are zero, lies outside both regions (quadratic form 15.75 against 11.144).`}
      >
        <Poly pts={ell} series="lib-c1" opacity={0.2} width={2.25} />
        <Poly pts={rect} series="lib-c2" opacity={0} width={2.25} dashed />
        {[c2 - t2, c2 + t2].map((x) => <Segment key={`tx${x}`} a={[x, -tick]} b={[x, tick]} className="stroke-ink" width={1.25} />)}
        {[c3 - t3, c3 + t3].map((y) => <Segment key={`ty${y}`} a={[-tick, y]} b={[tick, y]} className="stroke-ink" width={1.25} />)}
        <PlaneDot at={[c2, c3]} series="lib-c4" r={5} />
        <Segment a={[-0.09, -0.09]} b={[0.09, 0.09]} className="stroke-[var(--lib-c3)]" width={3} />
        <Segment a={[-0.09, 0.09]} b={[0.09, -0.09]} className="stroke-[var(--lib-c3)]" width={3} />
        <PlaneText at={[c2, c3]} anchor="start" offset={[9, -9]}>β̂</PlaneText>
        <PlaneText at={[0, 0]} anchor="start" offset={[10, 18]} series="lib-c3">H₀: β₂ = β₃ = 0</PlaneText>
      </Plane>
      <Legend
        items={[
          { swatch: boxSw(0), label: M('6(c_2 - 1.5)^2 + 4(c_3 - 0.75)^2 \\le 11.144\\ \\text{(F test, exact level 95\\%)}') },
          { swatch: lineSwatch(STROKE[1], '5 4'), label: `Bonferroni: [${fx(x0, 3)}, ${fx(x1, 3)}] × [${fx(y0, 3)}, ${fx(y1, 3)}]` },
          { swatch: lineSwatch('stroke-ink'), label: `individual 95% t intervals (axis ticks): 1.5 ± ${t2.toFixed(3)} and 0.75 ± ${t3.toFixed(3)}` },
        ]}
      />
      <p className="mt-3 inline-block rounded-sm border border-line px-3 py-1.5 font-mono text-sm text-ink">origin: 15.75 &gt; 11.144, rejected</p>
    </Fig>
  )
}

export function Ch11Visual({ id }: { id: string }) {
  switch (id) {
    case 'f11-1':
      return <F111Fig />
    case 'f11-2':
      return <F112Fig />
    case 'i11-1':
      return <I111Fig />
    case 'f11-3':
      return <F113Fig />
    case 'i11-2':
      return <I112Fig />
    case 'f11-4':
      return <F114Fig />
    case 'f11-5':
      return <F115Fig />
    default:
      return null
  }
}
