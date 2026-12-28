import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, Legend, ResetButton, SliderField, Stat, StatGrid, lineSwatch, niceTicks } from '@/components/long-form/chart-kit'
import { ActionButton, Arrow, ButtonRow, Plane, PlaneText, Poly, PolyLine, RightAngle, Segment, StrictSliderField, usePlane } from '@/components/library/viz-kit'
import { ChartPlot, HaloText } from '@/components/library/prob-kit'
import { InlineMath } from '@/components/portable-text/math'
import { BoxClip, BandRect, CheckField, ChoiceRow, Curve, Fig, Hint, OpenDot, Panel, PanelGrid, PlaneDot, Pt, STROKE, SW, Seg, Status, VLine, fx, useSvgId } from './shared'
import {
  F121,
  F122_LAMBDA,
  F122_POINTS,
  F123,
  F124,
  FUNCS,
  I121_DEFAULT,
  I121_WINDOW,
  I122_DEFAULT,
  activeSet,
  bestK,
  breakpoints,
  circle,
  contour,
  contourLevel121,
  diamond,
  drawData,
  excess,
  f123Sample,
  f123Truth,
  f124Best,
  f124Bias2,
  f124Bound,
  f124Grid,
  f124Hstar,
  f124Risk,
  f124Var,
  gridIndex,
  hardThreshold,
  kStar,
  lambdaMax,
  lassoPath,
  lassoSolve,
  localAverage,
  localRisk,
  lsSolution,
  mean,
  pEmpty,
  residCorr,
  ridgeSolve,
  riskCurve,
  rss121,
  softThreshold,
  windowFit,
  type FnId,
  type V2,
} from './math-ch12'

const boxSw = (i: number) => <span className={`block h-3 w-5 rounded-[2px] ${SW[i]}`} />
const M = (latex: string): ReactNode => <InlineMath latex={latex} />
const minus = (v: number) => String(v).replace('-', '−')
const pair = (b: V2, d = 4) => `(${fx(b[0], d)}, ${fx(b[1], d)})`
const logTick = (v: number) => `1e${String(Math.round(v)).replace('-', '−')}`

/* ───────────────────────── f12-1 ───────────────────────── */

function F121Fig() {
  const { minNorm, other1, other2, level } = F121
  const ys = (c: number, x: number) => (c - x) / 2
  const xr = 2
  const lines = F121.deltas.flatMap((d) => [level - d, level + d])
  const ordered = [...lines].sort((a, b) => a - b)
  const a0: V2 = [0.55, ys(level, 0.55)]
  const a1: V2 = [a0[0] + 0.8, a0[1] - 0.4]
  return (
    <Fig
      id="f12-1"
      number="12.1"
      title="With a rank-deficient design the least squares solutions form a line, and the pseudo-inverse picks its point closest to the origin."
      note="Each point of the plane is a candidate coefficient vector; contour lines join vectors with the same sum of squares. Because the second column is twice the first, the contours are parallel lines and the minimum is attained on the whole thick line; the pseudo-inverse returns its point nearest the origin."
    >
      <Plane
        x={[-1.5, 2]}
        y={[-1, 1.5]}
        tickStep={0.5}
        axisLabels={['b₁', 'b₂']}
        label={`The plane of coefficient vectors (b1, b2) for a design whose second column is twice the first. Parallel contour lines b1 + 2 b2 = 13/14 plus or minus 0.2, 0.4 and 0.6 have sums of squares 2.4886, 4.1686 and 6.9686; the thick line b1 + 2 b2 = 13/14 is the set of all least squares solutions with minimum sum of squares 27/14 = 1.9286. The solution nearest the origin is (0.1857, 0.3714), with a right angle between the dashed perpendicular from the origin and the line. Other solutions (0.929, 0) and (0, 0.464) are marked.`}
      >
        {ordered.map((c) => (
          <Segment key={c} a={[-1.5, ys(c, -1.5)]} b={[xr, ys(c, xr)]} className="stroke-[var(--lib-c1)]" width={1} />
        ))}
        <Segment a={[-1.5, ys(level, -1.5)]} b={[xr, ys(level, xr)]} className="stroke-[var(--lib-c2)]" width={3.5} />
        <Segment a={[0, 0]} b={minNorm} className="stroke-ink" dashed width={1.5} />
        <RightAngle at={minNorm} a={[-minNorm[0], -minNorm[1]]} b={[2, -1]} size={0.09} />
        <Arrow from={a0} to={a1} series="lib-c3" width={2.5} />
        <OpenDot at={other1} series="lib-c4" r={5} />
        <OpenDot at={other2} series="lib-c4" r={5} />
        <PlaneDot at={minNorm} series="lib-c2" r={6} />
        <PlaneDot at={[0, 0]} series="lib-c4" r={3.5} />
        {F121.deltas.flatMap((d) => [-d, d]).map((d) => (
          <PlaneText key={d} at={[xr, ys(level + d, xr)]} anchor="end" offset={[-4, -5]} className="fill-ink-muted text-[11px]">
            {contourLevel121(Math.abs(d)).toFixed(2)}
          </PlaneText>
        ))}
        <PlaneText at={minNorm} anchor="start" offset={[10, -8]} series="lib-c2">min-norm</PlaneText>
        <PlaneText at={other1} anchor="middle" offset={[0, 18]}>(0.929, 0)</PlaneText>
        <PlaneText at={other2} anchor="start" offset={[10, 4]}>(0, 0.464)</PlaneText>
      </Plane>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'contours of equal RSS (levels printed at the right ends: 2.49, 4.17, 6.97)' },
          { swatch: lineSwatch(STROKE[1]), label: M('\\text{all least squares solutions: } b_1 + 2b_2 = 13/14') },
          { swatch: lineSwatch(STROKE[2]), label: M('\\text{null direction } (2, -1)') },
          { swatch: lineSwatch('stroke-ink', '5 4'), label: 'perpendicular from the origin (right angle marked)' },
          { swatch: boxSw(1), label: M('\\text{minimum-norm solution } (0.186, 0.371)') },
          { swatch: <span className="block h-2.5 w-2.5 rounded-full border-2 border-ink-muted" />, label: 'also solutions: (0.929, 0) and (0, 0.464)' },
        ]}
      />
      <ul className="mt-3 space-y-1 font-mono text-xs text-ink-muted">
        <li>every solution gives Ŷ = (13/14)(1, 2, 3); RSS = 27/14 = {F121.rssMin.toFixed(4)}</li>
        <li>RSS at the three marked solutions: {rss121(...minNorm).toFixed(4)}, {rss121(...other1).toFixed(4)}, {rss121(...other2).toFixed(4)}; ‖β̂†‖ = {Math.hypot(...minNorm).toFixed(4)}</li>
      </ul>
    </Fig>
  )
}

/* ───────────────────────── f12-2 ───────────────────────── */

function Square({ at, series, r = 5 }: { at: V2; series: 'lib-c1' | 'lib-c2'; r?: number }) {
  const { sx, sy } = usePlane()
  return <rect x={sx(at[0]) - r} y={sy(at[1]) - r} width={2 * r} height={2 * r} style={{ fill: `var(--${series})`, stroke: 'var(--color-paper)' }} strokeWidth={1.25} />
}

function F122Fig() {
  const lam = F122_LAMBDA
  const s = Math.sqrt(lam)
  const L = 4
  const band = (w: number): V2[] => [[-w, -L], [w, -L], [w, L], [-w, L]]
  return (
    <Fig
      id="f12-2"
      number="12.2"
      title="The ℓ₀ penalty hard-thresholds and the Lasso soft-thresholds the least squares coefficient."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note="Horizontal: the least squares coefficient z_j of an orthonormal design; vertical: the penalised estimate with λ = 2. Hard thresholding leaves surviving coefficients untouched but jumps; soft thresholding is continuous but pulls every survivor towards zero by λ/2."
    >
      <Plane
        x={[-L, L]}
        y={[-L, L]}
        tickStep={1}
        axisLabels={['z', 'estimate']}
        label={`Penalised estimate against the least squares coefficient z for lambda = 2: the dashed identity line, the hard threshold (zero for |z| up to ${s.toFixed(4)}, then equal to z, with jumps at plus and minus ${s.toFixed(4)}) and the soft threshold (zero for |z| up to 1, then z shrunk by 1). The marked values z = 3.1, −0.4, 1.6, 0.9 give hard estimates 3.1, 0, 1.6, 0 and soft estimates 2.1, 0, 0.6, 0.`}
      >
        <Poly pts={band(1)} series="lib-c1" opacity={0.1} width={0} />
        <Poly pts={band(s)} series="lib-c2" opacity={0.1} width={0} />
        <Segment a={[-L, -L]} b={[L, L]} className="stroke-[var(--lib-c4)]" dashed width={1.75} />
        <Segment a={[-L, -L]} b={[-s, -s]} className="stroke-[var(--lib-c2)]" width={2.75} />
        <Segment a={[-s, 0]} b={[s, 0]} className="stroke-[var(--lib-c2)]" width={2.75} />
        <Segment a={[s, s]} b={[L, L]} className="stroke-[var(--lib-c2)]" width={2.75} />
        <PolyLine pts={[[-L, -(L - lam / 2)], [-lam / 2, 0], [lam / 2, 0], [L, L - lam / 2]]} series="lib-c1" width={2.75} />
        {[s, -s].map((z) => (
          <g key={z}>
            <OpenDot at={[z, z]} series="lib-c2" r={4.5} />
            <PlaneDot at={[z, 0]} series="lib-c2" r={4.5} />
          </g>
        ))}
        {F122_POINTS.map((z) => (
          <g key={z}>
            <Square at={[z, hardThreshold(z, lam)]} series="lib-c2" />
            <PlaneDot at={[z, softThreshold(z, lam)]} series="lib-c1" r={5} />
          </g>
        ))}
        <Arrow from={[3.1, 3.1]} to={[3.1, 2.1]} series="lib-c3" width={2.5} />
        <PlaneText at={[3.0, 2.55]} anchor="end" series="lib-c3">shrinkage λ/2 = 1</PlaneText>
        <PlaneText at={[-L + 0.1, 3.55]} anchor="start" series="lib-c4">identity</PlaneText>
      </Plane>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[3], '6 4'), label: 'least squares (identity)' },
          { swatch: lineSwatch(STROKE[1]), label: M('\\ell_0 \\text{ / subset selection: hard threshold at } \\sqrt\\lambda') },
          { swatch: lineSwatch(STROKE[0]), label: M('\\text{Lasso: soft threshold at } \\lambda/2') },
          { swatch: boxSw(0), label: '|z| ≤ 1: the Lasso kills the coefficient' },
          { swatch: boxSw(1), label: '|z| ≤ 1.4142: subset selection kills it' },
        ]}
      />
      <ul className="mt-3 space-y-1 font-mono text-xs text-ink-muted">
        <li>z: {F122_POINTS.map((z) => fx(z, 1)).join(', ')}</li>
        <li>hard (squares): {F122_POINTS.map((z) => fx(hardThreshold(z, lam), 1)).join(', ')}</li>
        <li>soft (circles): {F122_POINTS.map((z) => fx(softThreshold(z, lam), 1)).join(', ')}</li>
      </ul>
    </Fig>
  )
}

/* ───────────────────────── i12-1 ───────────────────────── */

function I121Fig() {
  const clipPath = useSvgId()
  const [lambda, setLambda] = useState<number>(I121_DEFAULT.lambda)
  const [rho, setRho] = useState<number>(I121_DEFAULT.rho)
  const [c1, setC1] = useState<number>(I121_DEFAULT.c1)
  const [c2, setC2] = useState<number>(I121_DEFAULT.c2)
  const [ridge, setRidge] = useState(false)
  const p = useMemo(() => ({ rho, c: [c1, c2] as V2 }), [rho, c1, c2])
  const ls = lsSolution(p)
  const bL = lassoSolve(p, lambda)
  const lmax = lambdaMax(p)
  const t = Math.abs(bL[0]) + Math.abs(bL[1])
  const rc = residCorr(p, bL)
  const lvl = excess(p, ls, bL)
  const W = I121_WINDOW
  const upTo = lmax + 0.5
  const path = useMemo(() => lassoPath(p, upTo, 400), [p, upTo])
  const bps = useMemo(() => breakpoints(p, path), [p, path])
  const pathPts1 = useMemo(() => path.map((q) => [q.lambda, q.b[0]] as [number, number]), [path])
  const pathPts2 = useMemo(() => path.map((q) => [q.lambda, q.b[1]] as [number, number]), [path])
  const bg = useMemo(() => [0.25, 1, 2.25, 4].map((l) => contour(p, ls, l)), [p, ls])
  const touch = useMemo(() => (lvl > 1e-12 ? contour(p, ls, lvl) : []), [p, ls, lvl])
  const rd = ridgeSolve(p, lambda)
  const ringR = Math.hypot(rd[0], rd[1])
  const noSignal = c1 === 0 && c2 === 0
  const atMax = lambda >= lmax && !noSignal
  const lsOut = Math.abs(ls[0]) > W || Math.abs(ls[1]) > W
  const vals = path.flatMap((q) => q.b)
  const yLo = Math.min(0, ...vals)
  const yHi = Math.max(0, ...vals)
  const pad = Math.max(0.25, (yHi - yLo) * 0.08)
  const reset = () => {
    setLambda(I121_DEFAULT.lambda)
    setRho(I121_DEFAULT.rho)
    setC1(I121_DEFAULT.c1)
    setC2(I121_DEFAULT.c2)
    setRidge(false)
  }
  const yt = niceTicks(yLo - pad, yHi + pad, 5)
  return (
    <Fig
      id="i12-1"
      number="12.3"
      kind="Interactive"
      title="Watch the Lasso diamond meet the least squares ellipses."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note="Ellipses are contours of the residual sum of squares around the least squares point; the shaded diamond is the set of coefficient vectors with the same ℓ₁ norm as the Lasso solution. The two touch at the Lasso solution, and a touch at a corner means a coefficient is exactly zero."
    >
      <ControlGrid max={2}>
        <SliderField label="Penalty λ" value={lambda} min={0} max={6} step={0.01} onChange={setLambda} format={(v) => v.toFixed(2)} />
        <StrictSliderField name="Correlation ρ" message="Collinear covariates: least squares is not unique (rank 1). ρ must be between −0.95 and 0.95." label="Correlation ρ between the covariates" value={rho} min={-0.95} max={0.95} step={0.01} onChange={setRho} format={(v) => v.toFixed(2)} />
        <SliderField label="Correlation of covariate 1 with the response, c₁" value={c1} min={-3} max={3} step={0.05} onChange={setC1} format={(v) => v.toFixed(2)} />
        <SliderField label="Correlation of covariate 2 with the response, c₂" value={c2} min={-3} max={3} step={0.05} onChange={setC2} format={(v) => v.toFixed(2)} />
      </ControlGrid>
      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
        <CheckField label="Show ridge ball" checked={ridge} onChange={setRidge} />
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-4 grid grid-cols-1 gap-6 @min-[38rem]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="min-w-0">
          <Plane x={[-W, W]} y={[-W, W]} tickStep={1} axisLabels={['b₁', 'b₂']} label={`Coefficient plane: contours of the residual sum of squares around the least squares point ${pair(ls)}, the Lasso solution ${pair(bL)} where the contour touches the ℓ1 diamond of radius ${t.toFixed(4)}${ridge ? ', and the ridge ball through the ridge solution' : ''}`}>
            {bg.map((pts, i) => (
              <PolyLine key={i} pts={pts} series="lib-c4" width={1} />
            ))}
            {touch.length ? <PolyLine pts={touch} series="lib-c1" width={2.25} /> : null}
            <Poly pts={diamond(t)} series="lib-c2" opacity={0.15} width={2} />
            {ridge ? <PolyLine pts={circle(ringR)} series="lib-c3" width={2} dashed /> : null}
            {t === 0 ? <PlaneDot at={[0, 0]} series="lib-c2" r={4} /> : null}
            <Segment a={[ls[0] - 0.09, ls[1] - 0.09]} b={[ls[0] + 0.09, ls[1] + 0.09]} className="stroke-ink-muted" width={2.5} />
            <Segment a={[ls[0] - 0.09, ls[1] + 0.09]} b={[ls[0] + 0.09, ls[1] - 0.09]} className="stroke-ink-muted" width={2.5} />
            <PlaneDot at={bL} series="lib-c1" r={5.5} />
            <PlaneText at={ls} anchor="start" offset={[10, -8]}>LS</PlaneText>
            <PlaneText at={bL} anchor="end" offset={[-10, 18]} series="lib-c1">Lasso</PlaneText>
          </Plane>
        </div>
        <div className="min-w-0">
          <ChartPlot
            x={[0, upTo]}
            y={[yLo - pad, yHi + pad]}
            xTicks={niceTicks(0, upTo, 5)}
            yTicks={yt}
            xFormat={(v) => String(Number(v.toFixed(2)))}
            yFormat={minus}
            xLabel="λ"
            yLabel="coefficient"
            height={(w) => Math.min(360, Math.max(250, w * 0.8))}
            label={`Lasso path: the coefficients b1 (blue) and b2 (green) against lambda from 0 to ${upTo.toFixed(2)}, with a dashed marker at the current lambda ${lambda.toFixed(2)}; coefficients become exactly zero at ${bps.length ? bps.map((b) => `b${b.j + 1} at ${b.lambda.toFixed(3)}`).join(' and ') : 'no breakpoint inside the range'}`}
          >
            {(c) => (
              <g>
                <BoxClip c={c} id={clipPath} />
                <g clipPath={`url(#${clipPath})`}>
                  <Seg c={c} a={[0, 0]} b={[upTo, 0]} series="muted" width={1} />
                  <Curve c={c} pts={pathPts1} series="lib-c1" />
                  <Curve c={c} pts={pathPts2} series="lib-c3" />
                  <VLine c={c} x={Math.min(lambda, upTo)} series="lib-c2" dash="6 4" width={1.75} />
                </g>
                {bps.map((b) => (
                  <Pt key={`${b.j}${b.lambda}`} c={c} x={b.lambda} y={0} series={b.j === 0 ? 'lib-c1' : 'lib-c3'} r={4.5} open />
                ))}
              </g>
            )}
          </ChartPlot>
        </div>
      </div>
      <Legend
        items={[
          { swatch: boxSw(1), label: 'ℓ₁ diamond |b₁| + |b₂| ≤ ‖β̂ᴸ‖₁' },
          { swatch: lineSwatch(STROKE[0]), label: 'contour through the Lasso solution; grey: contours at +0.25, 1, 2.25, 4' },
          { swatch: lineSwatch(STROKE[0]), label: 'path b₁(λ)' },
          { swatch: lineSwatch(STROKE[2]), label: 'path b₂(λ); open circles: a coefficient becomes exactly 0' },
          ...(ridge ? [{ swatch: lineSwatch(STROKE[2], '6 4'), label: 'ridge ℓ₂ ball through (G + λI)⁻¹c' }] : []),
        ]}
      />
      <StatGrid cols={3}>
        <Stat label="Least squares β̂" value={pair(ls)} />
        <Stat label="Lasso β̂ᴸ" value={pair(bL)} emphasis />
        <Stat label="Active set" value={activeSet(bL)} />
        <Stat label="‖β̂ᴸ‖₁" value={t.toFixed(4)} />
        <Stat label="λmax = 2 max|cⱼ|" value={lmax.toFixed(3)} />
        <Stat label={`Residual correlations cⱼ − (Gβ̂ᴸ)ⱼ, vs ±λ/2 = ±${(lambda / 2).toFixed(4)}`} value={pair(rc)} />
      </StatGrid>
      {noSignal ? <Status>No signal: LS and Lasso are both 0.</Status> : null}
      {atMax ? <Status>λ ≥ λmax: all coefficients are exactly 0.</Status> : null}
      {lambda === 0 ? <Status>λ = 0: Lasso = least squares.</Status> : null}
      {lsOut ? <Status>LS point outside the window.</Status> : null}
    </Fig>
  )
}

/* ───────────────────────── f12-3 ───────────────────────── */

const F123_TITLES = ['h = 0.005: overfitting', 'h = 1: underfitting', 'h = 0.2']

function F123Panel({ h, title, sample }: { h: number; title: string; sample: { x: number[]; y: number[] } }) {
  const clip = useSvgId()
  const fit = useMemo(() => windowFit(sample.x, sample.y, h), [sample, h])
  const truth = useMemo(() => Array.from({ length: 101 }, (_, i) => [i / 100, f123Truth(i / 100)] as [number, number]), [])
  const ybar = mean(sample.y)
  return (
    <Panel title={title}>
      <ChartPlot
        x={[0, 1]}
        y={[-0.3, 0.55]}
        xTicks={[0, 0.5, 1]}
        yTicks={[-0.2, 0, 0.2, 0.4]}
        yFormat={minus}
        xLabel="x"
        height={(w) => Math.min(320, Math.max(240, w * 0.9))}
        label={`Window estimator with half-width ${h} on the same 100 simulated points; true curve x(1 − x)${h === 0.005 ? `; ${(fit.emptyFraction * 100).toFixed(1)} percent of the grid has an empty window where the estimate is 0` : h === 1 ? `; flat line at the overall mean ${ybar.toFixed(3)}` : '; the estimate follows the arch'}`}
      >
        {(c) => (
          <g>
            <BoxClip c={c} id={clip} />
            <g clipPath={`url(#${clip})`}>
              {sample.x.map((x, i) => (
                <circle key={i} cx={c.sx(x)} cy={c.sy(sample.y[i])} r={2} style={{ fill: 'var(--lib-c4)', fillOpacity: 0.6 }} />
              ))}
              <Curve c={c} pts={truth} series="lib-c3" width={1.25} />
              <Curve c={c} pts={fit.curve} series="lib-c1" width={2} />
              {h === 0.005
                ? fit.empty.map(([a, b], i) => <rect key={i} x={c.sx(a)} y={c.box.b - 6} width={Math.max(1.5, c.sx(b) - c.sx(a))} height={6} style={{ fill: 'var(--lib-c2)' }} />)
                : null}
            </g>
            {h === 0.005 ? (
              <g>
                <HaloText x={c.box.l + 6} y={c.box.t + 14} anchor="start" size={11} series="lib-c2">empty window: f̂ = 0</HaloText>
                <HaloText x={c.box.l + 6} y={c.box.t + 29} anchor="start" size={11}>{`${(fit.emptyFraction * 100).toFixed(1)}% of the grid`}</HaloText>
              </g>
            ) : null}
            {h === 1 ? <HaloText x={c.box.r - 6} y={c.sy(ybar) - 8} anchor="end" size={11}>{`Ȳ₁₀₀ = ${ybar.toFixed(3)}`}</HaloText> : null}
          </g>
        )}
      </ChartPlot>
    </Panel>
  )
}

function F123Fig() {
  const sample = useMemo(() => f123Sample(), [])
  const fit = useMemo(() => windowFit(sample.x, sample.y, 0.005), [sample])
  return (
    <Fig
      id="f12-3"
      number="12.4"
      title="The bandwidth decides between overfitting, underfitting and a sensible fit."
      evidence={['SYNTHESIS', 'FORMAL MODEL']}
      note="Same 100 simulated points in every panel; only the window half-width h changes. Small h chases individual points and drops to the conventional value 0 in empty windows; h = 1 averages everything; h = 0.2 follows the arch, a little flattened at the peak and lifted at the edges."
    >
      <PanelGrid cols={3}>
        {F123.hs.map((h, i) => (
          <F123Panel key={h} h={h} title={F123_TITLES[i]} sample={sample} />
        ))}
      </PanelGrid>
      <Legend
        items={[
          { swatch: boxSw(3), label: '100 simulated points' },
          { swatch: lineSwatch(STROKE[2]), label: M('x(1 - x)') },
          { swatch: lineSwatch(STROKE[0]), label: M('\\hat f_{n,h}(x)') },
          { swatch: boxSw(1), label: 'grid stretches with an empty window' },
        ]}
      />
      <ul className="mt-3 space-y-1 font-mono text-xs text-ink-muted">
        <li>h = 0.005: {(fit.emptyFraction * 100).toFixed(1)}% of the 1001 grid points have an empty window (interior reference 0.99¹⁰⁰ = {pEmpty(0.005).toFixed(3)})</li>
        <li>h = 1: every window contains all points, f̂ ≡ Ȳ₁₀₀ = {mean(sample.y).toFixed(3)} (expected value 1/6 = 0.167)</li>
      </ul>
    </Fig>
  )
}

/* ───────────────────────── i12-2 ───────────────────────── */

function I122Fig() {
  const clipT = useSvgId()
  const clipB = useSvgId()
  const [fn, setFn] = useState<FnId>(I122_DEFAULT.fn)
  const [n, setN] = useState<number>(I122_DEFAULT.n)
  const [sigma, setSigma] = useState<number>(I122_DEFAULT.sigma)
  const [kRaw, setK] = useState<number>(I122_DEFAULT.k)
  const [x0, setX0] = useState<number>(I122_DEFAULT.x0)
  const [seed, setSeed] = useState<number>(I122_DEFAULT.seed)
  const k = Math.min(kRaw, n)
  const i0 = gridIndex(n, x0)
  const { f } = FUNCS[fn]
  const r = localRisk(fn, n, sigma, k, i0)
  const ks = kStar(fn, n, sigma)
  const best = useMemo(() => bestK(fn, n, sigma, i0), [fn, n, sigma, i0])
  const kMax = Math.min(n, 100)
  const curve = useMemo(() => riskCurve(fn, n, sigma, i0, kMax), [fn, n, sigma, i0, kMax])
  const y = useMemo(() => drawData(fn, n, sigma, seed), [fn, n, sigma, seed])
  const est = useMemo(() => localAverage(y, k), [y, k])
  const lo = Math.max(0, i0 - k)
  const hi = Math.min(n, i0 + k)
  const interior = k <= i0 && i0 <= n - k
  const truth = useMemo(() => Array.from({ length: 201 }, (_, i) => [i / 200, f(i / 200)] as [number, number]), [f])
  const estPts = useMemo(() => est.map((v, i) => [i / n, v] as [number, number]), [est, n])
  const yLo = Math.min(...y, ...truth.map((q) => q[1]))
  const yHi = Math.max(...y, ...truth.map((q) => q[1]))
  const ypad = Math.max(0.05, (yHi - yLo) * 0.06)
  const lg = (v: number) => Math.log10(Math.max(v, 1e-300))
  const mk = (pick: (q: ReturnType<typeof localRisk>) => number) => curve.map((q, j) => [j + 1, lg(pick(q))] as [number, number])
  const bias2 = useMemo(() => mk((q) => q.bias * q.bias), [curve]) // eslint-disable-line react-hooks/exhaustive-deps
  const vari = useMemo(() => mk((q) => q.variance), [curve]) // eslint-disable-line react-hooks/exhaustive-deps
  const risk = useMemo(() => mk((q) => q.risk), [curve]) // eslint-disable-line react-hooks/exhaustive-deps
  const bound = useMemo(() => mk((q) => q.bound), [curve]) // eslint-disable-line react-hooks/exhaustive-deps
  const reset = () => {
    setFn(I122_DEFAULT.fn)
    setN(I122_DEFAULT.n)
    setSigma(I122_DEFAULT.sigma)
    setK(I122_DEFAULT.k)
    setX0(I122_DEFAULT.x0)
    setSeed(I122_DEFAULT.seed)
  }
  const cancels = interior && Math.abs(r.bias) < 1e-9
  return (
    <Fig
      id="i12-2"
      number="12.5"
      kind="Interactive"
      title="Choose the number of neighbours and watch bias trade against variance."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note="Top: one noisy dataset on a regular grid and its local-average estimate with k neighbours on each side. Bottom: the exact squared bias, variance and risk at the marked point as functions of k, against the bound of Theorem 12.10. The bound protects against the worst Lipschitz function and recommends a narrower window than this f needs."
    >
      <ControlGrid max={3}>
        <ChoiceRow label="Regression function" value={fn} options={[{ value: 'f1', label: 'f₁ = x(1 − x)' }, { value: 'f2', label: 'f₂ = 0.25 + 0.1 cos(6πx)' }]} onChange={setFn} />
        <SliderField label="Grid size n" value={n} min={20} max={400} step={10} onChange={setN} format={(v) => String(v)} />
        <SliderField label="Noise level σ" value={sigma} min={0.01} max={0.5} step={0.01} onChange={setSigma} format={(v) => v.toFixed(2)} />
        <SliderField label="Neighbours k on each side" value={k} min={1} max={n} step={1} onChange={setK} format={(v) => String(v)} />
        <SliderField label="Point x₀ (snapped to the grid)" value={x0} min={0} max={1} step={0.01} onChange={setX0} format={(v) => v.toFixed(2)} />
      </ControlGrid>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <ButtonRow>
          <ActionButton onClick={() => setSeed((s) => s + 1)}>Resample noise</ActionButton>
        </ButtonRow>
        <ResetButton onClick={reset} />
      </div>
      {kRaw > n ? <Status>n is now {n}, below the previous k = {kRaw}: k was set to n = {n}.</Status> : null}
      <div className="mt-4">
        <ChartPlot
          x={[0, 1]}
          y={[yLo - ypad, yHi + ypad]}
          xTicks={[0, 0.25, 0.5, 0.75, 1]}
          yTicks={niceTicks(yLo - ypad, yHi + ypad, 5)}
          xFormat={(v) => v.toFixed(2)}
          yFormat={minus}
          xLabel="x"
          yLabel="y"
          height={(w) => Math.min(380, Math.max(260, w * 0.55))}
          label={`${n + 1} noisy observations of ${FUNCS[fn].name} on a regular grid, the local-average estimate with ${k} neighbours on each side, and the window around x = ${(i0 / n).toFixed(2)} containing ${r.size} points`}
        >
          {(c) => (
            <g>
              <BoxClip c={c} id={clipT} />
              <g clipPath={`url(#${clipT})`}>
                <BandRect c={c} x={[lo / n, hi / n]} series="lib-c2" opacity={0.15} />
                {y.map((v, i) => (
                  <circle key={i} cx={c.sx(i / n)} cy={c.sy(v)} r={n > 200 ? 1.6 : 2.2} style={{ fill: 'var(--lib-c4)', fillOpacity: 0.7 }} />
                ))}
                <Curve c={c} pts={truth} series="lib-c3" width={1.25} />
                <Curve c={c} pts={estPts} series="lib-c1" width={2.25} />
              </g>
              <Pt c={c} x={i0 / n} y={est[i0]} series="lib-c1" r={5} />
            </g>
          )}
        </ChartPlot>
      </div>
      <div className="mt-2">
        <ChartPlot
          x={[1, Math.max(2, kMax)]}
          y={[-6, -1]}
          xTicks={(w) => (w < 420 ? [1, 25, 50, 75, 100].filter((v) => v <= kMax) : [1, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100].filter((v) => v <= kMax))}
          yTicks={[-6, -5, -4, -3, -2, -1]}
          yFormat={logTick}
          xLabel="neighbours k"
          yLabel="logarithmic scale"
          height={(w) => Math.min(340, Math.max(250, w * 0.5))}
          label={`Squared bias, variance, exact risk and the bound of Theorem 12.10 at x = ${(i0 / n).toFixed(2)} against k on a logarithmic axis; the exact best k is ${best.k} with risk ${best.risk.toFixed(7)}, the bound recommends k* = ${ks.toFixed(3)}`}
        >
          {(c) => (
            <g>
              <BoxClip c={c} id={clipB} />
              <g clipPath={`url(#${clipB})`}>
                <Curve c={c} pts={bias2} series="lib-c3" width={1.75} />
                <Curve c={c} pts={vari} series="lib-c4" width={1.75} />
                <Curve c={c} pts={bound} series="lib-c2" dash="7 4" width={2} />
                <Curve c={c} pts={risk} series="lib-c1" width={3} />
                <VLine c={c} x={Math.min(k, kMax)} muted width={1.75} />
                <VLine c={c} x={Math.min(best.k, kMax)} series="lib-c1" dash="2 3" width={1.75} />
                <VLine c={c} x={Math.min(Math.max(ks, 1), kMax)} series="lib-c2" dash="2 3" width={1.75} />
              </g>
            </g>
          )}
        </ChartPlot>
      </div>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[2]), label: 'squared bias b²' },
          { swatch: lineSwatch(STROKE[3]), label: 'variance σ²/|I|' },
          { swatch: lineSwatch(STROKE[0]), label: 'exact risk b² + v' },
          { swatch: lineSwatch(STROKE[1], '7 4'), label: M('B(k) = L^2k^2/n^2 + \\sigma^2/k') },
          { swatch: lineSwatch('stroke-ink-muted'), label: 'current k' },
          { swatch: lineSwatch(STROKE[0], '2 3'), label: 'exact best k' },
          { swatch: lineSwatch(STROKE[1], '2 3'), label: 'bound-optimal k*' },
        ]}
      />
      <StatGrid cols={4}>
        <Stat label="Window size |I(x₀)|" value={String(r.size)} sub={`${interior ? 'interior' : 'boundary'} (x₀ = ${(i0 / n).toFixed(3)})`} />
        <Stat label="Bias" value={fx(r.bias, 6)} />
        <Stat label="Variance" value={r.variance.toFixed(6)} />
        <Stat label="Risk b² + v" value={r.risk.toFixed(7)} emphasis />
        <Stat label="Bound B(k)" value={r.bound.toFixed(6)} />
        <Stat label="Bound-optimal k*" value={ks.toFixed(3)} />
        <Stat label="Exact best k" value={String(best.k)} emphasis />
        <Stat label="Risk at the best k" value={best.risk.toFixed(7)} />
      </StatGrid>
      {k === n ? <Status>Window covers all data: f̂ is the overall mean.</Status> : null}
      {cancels ? <Status>Bias cancels at this point by symmetry.</Status> : null}
      <Hint>The exact best k is computed by direct summation over k = 1, …, n (ties go to the smaller k); the lower panel shows k up to {kMax}.</Hint>
    </Fig>
  )
}

/* ───────────────────────── f12-4 ───────────────────────── */

function F124Fig() {
  const clip = useSvgId()
  const hs = useMemo(() => f124Grid(), [])
  const best = useMemo(() => f124Best(), [])
  const hStar = f124Hstar()
  const lg = (v: number) => Math.log10(v)
  const mk = (f: (h: number) => number) => hs.map((h) => [h, lg(f(h))] as [number, number])
  const bias2 = useMemo(() => mk(f124Bias2), []) // eslint-disable-line react-hooks/exhaustive-deps
  const vari = useMemo(() => mk((h) => f124Var(h)), []) // eslint-disable-line react-hooks/exhaustive-deps
  const risk = useMemo(() => mk(f124Risk), []) // eslint-disable-line react-hooks/exhaustive-deps
  const bound = useMemo(() => mk((h) => f124Bound(h)), []) // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <Fig
      id="f12-4"
      number="12.6"
      title="For the window density estimator, variance dominates small windows and squared bias dominates large ones."
      note="Exact squared bias, variance and quadratic risk of the window estimator at x = 0.5 for 500 draws from the Beta(2, 2) density, as functions of the half-width h (logarithmic vertical scale), with the upper bound of Theorem 12.11 for L = 6. The bound has the right shape but is tuned to the worst density, not this smooth one."
    >
      <ChartPlot
        x={[0, 0.45]}
        y={[-5, 0]}
        xTicks={(w) => (w < 420 ? [0, 0.1, 0.2, 0.3, 0.4] : [0, 0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45])}
        yTicks={[-5, -4, -3, -2, -1, 0]}
        xFormat={(v) => String(Number(v.toFixed(2)))}
        yFormat={logTick}
        xLabel="half-width h"
        yLabel="logarithmic scale"
        height={(w) => Math.min(420, Math.max(290, w * 0.62))}
        label={`Exact squared bias, variance and risk of the window density estimator at x = 0.5 for the Beta(2, 2) density with 500 observations, and the bound of Theorem 12.11, against the half-width h on a logarithmic scale. The exact risk is smallest near h = ${best.h.toFixed(3)} with value ${best.risk.toFixed(5)}; the bound is smallest at h* = ${hStar.toFixed(4)} with value ${f124Bound(hStar).toFixed(4)}; at h = 0.1 the risk is ${f124Risk(0.1).toFixed(4)} and the bound is ${f124Bound(0.1).toFixed(2)}.`}
      >
        {(c) => (
          <g>
            <BoxClip c={c} id={clip} />
            <g clipPath={`url(#${clip})`}>
              <Seg c={c} a={[0.1, -5]} b={[0.1, 0]} series="muted" dash="2 3" width={1.5} />
              <Curve c={c} pts={bias2} series="lib-c3" width={1.75} />
              <Curve c={c} pts={vari} series="lib-c4" width={1.75} />
              <Curve c={c} pts={bound} series="lib-c2" dash="7 4" width={2} />
              <Curve c={c} pts={risk} series="lib-c1" width={3} />
            </g>
            <Pt c={c} x={best.h} y={lg(best.risk)} series="lib-c1" r={5} />
            <Pt c={c} x={hStar} y={lg(f124Bound(hStar))} series="lib-c2" r={5} />
            <HaloText x={c.sx(best.h) + 9} y={c.sy(lg(best.risk)) + 18} anchor="start" size={11} series="lib-c1">h ≈ {best.h.toFixed(3)}</HaloText>
            <HaloText x={c.sx(hStar) + 9} y={c.sy(lg(f124Bound(hStar))) - 8} anchor="start" size={11} series="lib-c2">h* ≈ {hStar.toFixed(3)}</HaloText>
            <HaloText x={c.sx(0.1) + 6} y={c.box.b - 8} anchor="start" size={11}>h = 0.1: risk {f124Risk(0.1).toFixed(4)}, bound {f124Bound(0.1).toFixed(2)}</HaloText>
          </g>
        )}
      </ChartPlot>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[2]), label: 'squared bias 4h⁴' },
          { swatch: lineSwatch(STROKE[3]), label: 'variance p(1 − p)/(4nh²)' },
          { swatch: lineSwatch(STROKE[0]), label: 'exact risk' },
          { swatch: lineSwatch(STROKE[1], '7 4'), label: M('\\text{bound } 9h^2 + 0.006/h') },
          { swatch: lineSwatch('stroke-ink-muted', '2 3'), label: 'h = 0.1 (Worked example 12.8)' },
        ]}
      />
      <ul className="mt-3 space-y-1 font-mono text-xs text-ink-muted">
        <li>exact risk minimum: h ≈ {best.h.toFixed(4)}, risk ≈ {best.risk.toFixed(6)}</li>
        <li>bound minimum: h* = (nL)^(−1/3) = {hStar.toFixed(5)}, value ≈ {f124Bound(hStar).toFixed(4)}</li>
        <li>h = 0.1: p_h = 0.296, risk = {f124Risk(0.1).toFixed(7)}, bound = {f124Bound(0.1).toFixed(2)} (n = {F124.n}, L = {F124.L})</li>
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
    case 'f12-3':
      return <F123Fig />
    case 'i12-2':
      return <I122Fig />
    case 'f12-4':
      return <F124Fig />
    default:
      return null
  }
}
