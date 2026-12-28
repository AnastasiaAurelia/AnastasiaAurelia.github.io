import { useDeferredValue, useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, Legend, ResetButton, SliderField, Stat, StatGrid, lineSwatch, niceTicks } from '@/components/long-form/chart-kit'
import { ActionButton, Arrow, ButtonRow, CircleHandle, Line, Plane, PlaneText, Poly, PolyLine, Segment } from '@/components/library/viz-kit'
import { ChartPlot, HaloText } from '@/components/library/prob-kit'
import { Scene3D, type Scene3DLine } from '@/components/library/surface-kit'
import { paramQuads, type P3 } from '@/components/library/view3d'
import { InlineMath } from '@/components/portable-text/math'
import { BarLayer, BoxClip, ChoiceRow, CheckField, Curve, Fig, OpenDot, Panel, PlaneDot, Pt, STROKE, SW, Seg, Status, Tag, VLine, fx, useSvgId } from './shared'
import {
  F141_BOX,
  F143_KEPT,
  F143_MEAN,
  F143_V,
  F143_X,
  F144_ALPHA,
  F144_LAMBDA,
  I141_DEFAULT,
  I142_DEFAULT,
  I142_NS,
  PHI_DEG,
  QUIZ,
  QUIZ_C,
  QUIZ_LAMBDA,
  QUIZ_MEAN,
  QUIZ_V1,
  QUIZ_V1_DEG,
  QUIZ_V2,
  angleCurve,
  collisions,
  f143Plane,
  f143Projection,
  f143Scores,
  f144Cumulative,
  f144K,
  i141Flag,
  mahalanobis2,
  project,
  projVariance,
  quizEllipse,
  simulateSpike,
  spikePrediction,
  stackLevels,
  unit,
  varianceCurve,
  type V2,
} from './math-ch14'

const boxSw = (i: number) => <span className={`block h-3 w-5 rounded-[2px] ${SW[i]}`} />
const M = (latex: string): ReactNode => <InlineMath latex={latex} />
const wrap180 = (deg: number) => ((deg % 180) + 180) % 180
const fmtTick = (v: number) => String(v).replace('-', '−')
const add = (a: V2, b: V2, s = 1): V2 => [a[0] + s * b[0], a[1] + s * b[1]]

/* ───────────────────────── f14-1 ───────────────────────── */

function F141Fig() {
  const e1 = useMemo(() => quizEllipse(1), [])
  const e2 = useMemo(() => quizEllipse(2), [])
  const [mx, my] = QUIZ_MEAN
  const tip1 = add(QUIZ_MEAN, QUIZ_V1, Math.sqrt(QUIZ_LAMBDA[0]))
  const tip2 = add(QUIZ_MEAN, QUIZ_V2, Math.sqrt(QUIZ_LAMBDA[1]))
  return (
    <Fig
      id="f14-1"
      number="14.1"
      title="The quiz cloud, its covariance ellipses and its principal axes."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note="Each dot is one student's pair of quiz marks. The ellipses are level sets of the quadratic form of S⁻¹ around the mean; their axes point along the eigenvectors of S, with half-lengths c√λⱼ. The spread along v₁ (26) exceeds the spread along either coordinate axis."
    >
      <Plane
        x={[0, 20]}
        y={[-2, 12]}
        tickStep={[5, 2]}
        axisLabels={['quiz 1 mark', 'quiz 2 mark']}
        label={`Five students' quiz marks (15, 10), (3, 4), (12, 1), (14, 7), (6, 3) with mean (10, 5), the covariance ellipses with c = 1 (solid, semi-axes 5.099 and 2.449) and c = 2 (dashed, semi-axes 10.198 and 4.899), tilted at 26.565 degrees, and the principal axes: v1 = (0.894, 0.447) with variance 26 and v2 = (−0.447, 0.894) with variance 6. Horizontal and vertical lines through the mean carry the coordinate variances 22 and 10. All five points lie inside the c = 2 ellipse.`}
      >
        <Segment a={[0, my]} b={[20, my]} className="stroke-ink-muted" width={1} dashed />
        <Segment a={[mx, -2]} b={[mx, 12]} className="stroke-ink-muted" width={1} dashed />
        <PolyLine pts={e2} series="lib-c1" width={2} dashed />
        <PolyLine pts={e1} series="lib-c1" width={2.25} />
        <Arrow from={QUIZ_MEAN} to={tip1} series="lib-c2" width={3.5} />
        <Arrow from={QUIZ_MEAN} to={tip2} series="lib-c3" width={3.5} />
        {QUIZ.map((p, i) => (
          <g key={i}>
            <PlaneDot at={p} series="lib-c4" r={4.5} />
            <PlaneText at={p} offset={[8, -8]} anchor="start">
              {String(i + 1)}
            </PlaneText>
          </g>
        ))}
        <Segment a={[mx - 0.35, my - 0.35]} b={[mx + 0.35, my + 0.35]} className="stroke-ink" width={2.25} />
        <Segment a={[mx - 0.35, my + 0.35]} b={[mx + 0.35, my - 0.35]} className="stroke-ink" width={2.25} />
        <PlaneText at={QUIZ_MEAN} anchor="start" offset={[8, 18]}>
          X̄ = (10, 5)
        </PlaneText>
        <PlaneText at={tip1} anchor="start" offset={[8, 18]} series="lib-c2">
          v₁, variance 26
        </PlaneText>
        <PlaneText at={tip2} anchor="end" offset={[-8, -8]} series="lib-c3">
          v₂, variance 6
        </PlaneText>
        <PlaneText at={[20, my]} anchor="end" offset={[-4, -6]} className="fill-ink-muted text-[12px]">
          variance 22
        </PlaneText>
        <PlaneText at={[mx, 12]} anchor="start" offset={[6, 14]} className="fill-ink-muted text-[12px]">
          variance 10
        </PlaneText>
      </Plane>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: M('c = 1: (\\mathbf{x}-\\bar{\\mathbf X})^\\top S^{-1}(\\mathbf{x}-\\bar{\\mathbf X}) = 1') },
          { swatch: lineSwatch(STROKE[0], '6 4'), label: M('c = 2') },
          { swatch: lineSwatch(STROKE[1]), label: M('\\mathbf{v}_1 = (2,1)/\\sqrt5') },
          { swatch: lineSwatch(STROKE[2]), label: M('\\mathbf{v}_2 = (-1,2)/\\sqrt5') },
          { swatch: lineSwatch('stroke-ink-muted', '4 3'), label: 'coordinate axes through the mean' },
        ]}
      />
      <ul className="mt-3 space-y-1 font-mono text-xs text-ink-muted">
        <li>squared Mahalanobis distances of points 1–5: {QUIZ.map((p) => mahalanobis2(p).toFixed(3)).join(', ')} (all below 4: inside the c = 2 ellipse)</li>
        <li>
          c = 2 bounding box: x in [{F141_BOX.x[0].toFixed(2)}, {F141_BOX.x[1].toFixed(2)}], y in [{F141_BOX.y[0].toFixed(2)}, {F141_BOX.y[1].toFixed(2)}]
        </li>
      </ul>
    </Fig>
  )
}

/* ───────────────────────── f14-2 ───────────────────────── */

const F142_PANELS = [
  { u: [1, 0] as V2, title: 'onto e₁: variance 22', series: 'lib-c4' as const, sw: 3 },
  { u: QUIZ_V1, title: 'onto v₁: variance 26 (maximum)', series: 'lib-c2' as const, sw: 1 },
  { u: QUIZ_V2, title: 'onto v₂: variance 6 (minimum)', series: 'lib-c3' as const, sw: 2 },
]

function NumberLine({ u, series, title }: { u: V2; series: 'lib-c2' | 'lib-c3' | 'lib-c4'; title: string }) {
  const vals = project(u)
  const lv = stackLevels(vals)
  const top = Math.max(...lv) + 1
  const ymax = 0.5 + top * 0.9
  const hits = collisions(vals, 1e-6)
  const desc = vals.map((v, i) => `point ${i + 1}: ${fx(v, 3)}`).join('; ')
  return (
    <Panel title={title}>
      <ChartPlot
        x={[-8, 8]}
        y={[0, ymax]}
        xTicks={[-8, -4, 0, 4, 8]}
        yTicks={[]}
        xFormat={fmtTick}
        xLabel="projected coordinate uᵀcᵢ"
        height={() => 60 + 34 * top + 36}
        label={`Number line from −8 to 8 with the projected coordinates ${desc}.${hits.length ? ` Collisions: ${hits.map(([a, b]) => `points ${a} and ${b} coincide`).join('; ')}.` : ' No two points coincide.'}`}
      >
        {(c) => (
          <g>
            {vals.map((v, i) => (
              <g key={i}>
                <Pt c={c} x={v} y={0.45 + lv[i] * 0.9} series={series} r={5} />
                <HaloText x={c.sx(v) + 9} y={c.sy(0.45 + lv[i] * 0.9) + 4} anchor="start" size={12}>
                  {String(i + 1)}
                </HaloText>
              </g>
            ))}
            {hits.length
              ? Array.from(new Set(hits.map(([a]) => vals[a - 1]))).map((v) => (
                  <HaloText key={v} x={c.sx(v) + 22} y={c.sy(0.9) + 4} anchor="start" size={11} series="lib-c2">
                    collision
                  </HaloText>
                ))
              : null}
          </g>
        )}
      </ChartPlot>
    </Panel>
  )
}

function F142Fig() {
  const feet = QUIZ_C.map((c) => {
    const s = c[0] * QUIZ_V2[0] + c[1] * QUIZ_V2[1]
    return [s * QUIZ_V2[0], s * QUIZ_V2[1]] as V2
  })
  return (
    <Fig
      id="f14-2"
      number="14.2"
      title="Projected onto a good direction the points stay apart; onto a bad one they collide."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note="The five centred points are projected onto three lines through the mean; each number line shows the projected coordinates uᵀcᵢ. The direction of largest sample variance keeps the points most spread out, while the direction of smallest variance makes some of them coincide."
    >
      <div className="mx-auto max-w-[26rem]">
        <Plane
          x={[-8, 8]}
          y={[-8, 8]}
          tickStep={4}
          maxHeight={340}
          label="The five centred quiz points (5, 5), (−7, −1), (2, −4), (4, 2), (−4, −2) with three lines through the origin: e1, the horizontal axis (projected variance 22); v1 at 26.565 degrees (variance 26, the maximum); v2 at 116.565 degrees (variance 6, the minimum). Dashed perpendicular segments run from each point to the line of v2; points 1 and 2 land on the same spot, and so do points 4 and 5."
        >
          <Line p={[0, 0]} d={[1, 0]} className="stroke-[var(--lib-c4)]" width={2} />
          <Line p={[0, 0]} d={QUIZ_V1} className="stroke-[var(--lib-c2)]" width={2.5} />
          <Line p={[0, 0]} d={QUIZ_V2} className="stroke-[var(--lib-c3)]" width={2.5} />
          {QUIZ_C.map((c, i) => (
            <Segment key={i} a={c} b={feet[i]} className="stroke-ink-muted" dashed width={1.25} />
          ))}
          {QUIZ_C.map((c, i) => (
            <g key={i}>
              <PlaneDot at={c} series="lib-c4" r={4.5} />
              <PlaneText at={c} offset={[8, -7]}>
                {String(i + 1)}
              </PlaneText>
            </g>
          ))}
        </Plane>
      </div>
      <div className="mt-6 space-y-6">
        {F142_PANELS.map((p) => (
          <NumberLine key={p.title} u={p.u} series={p.series === 'lib-c4' ? 'lib-c4' : p.series} title={p.title} />
        ))}
      </div>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[3]), label: M('\\mathbf{e}_1') },
          { swatch: lineSwatch(STROKE[1]), label: M('\\mathbf{v}_1') },
          { swatch: lineSwatch(STROKE[2]), label: M('\\mathbf{v}_2') },
          { swatch: lineSwatch('stroke-ink-muted', '4 3'), label: M('\\text{perpendicular drops to the line of } \\mathbf{v}_2') },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i14-1 ───────────────────────── */

function I141Fig() {
  const clip = useSvgId()
  const [theta, setTheta] = useState<number>(I141_DEFAULT.theta)
  const [overlay, setOverlay] = useState<boolean>(I141_DEFAULT.overlay)
  const u = unit(theta)
  const p = project(u)
  const V = projVariance(u)
  const hits = collisions(p)
  const flag = i141Flag(theta)
  const curve = useMemo(() => Array.from({ length: 361 }, (_, i) => [i / 2, varianceCurve(i / 2)] as V2), [])
  const ell = useMemo(() => quizEllipse(1).map(([x, y]) => [x - QUIZ_MEAN[0], y - QUIZ_MEAN[1]] as V2), [])
  const reset = () => {
    setTheta(I141_DEFAULT.theta)
    setOverlay(I141_DEFAULT.overlay)
  }
  return (
    <Fig
      id="i14-1"
      number="14.3"
      kind="Interactive"
      title="Turn a direction and watch the projected variance."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note="The left panel projects the five centred points onto the line of direction u(θ); the right panel plots the sample variance of the projections against θ. The curve is a shifted cosine with maximum λ₁ = 26 at v₁ and minimum λ₂ = 6 at v₂."
    >
      <ControlGrid max={1}>
        <SliderField label="Direction angle θ" value={theta} min={0} max={180} step={0.5} unit="°" onChange={setTheta} format={(v) => v.toFixed(1)} />
      </ControlGrid>
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
        <CheckField label="Show eigenvectors and ellipse" checked={overlay} onChange={setOverlay} />
        <ActionButton onClick={() => setTheta(QUIZ_V1_DEG)}>Jump to maximum</ActionButton>
        <ResetButton onClick={reset} />
      </div>
      <p className="mt-2 text-xs leading-snug text-ink-faint">The round handle at the tip of the direction arrow can also be dragged, or moved with the arrow keys; angles are taken modulo 180°.</p>
      <div className="mt-4 grid grid-cols-1 gap-6 @min-[38rem]:grid-cols-2">
        <div className="min-w-0">
          <Plane
            x={[-9, 9]}
            y={[-9, 9]}
            tickStep={3}
            maxHeight={400}
            label={`The five centred quiz points projected onto the line through the origin at angle ${theta.toFixed(1)} degrees, u = (${fx(u[0], 3)}, ${fx(u[1], 3)}). Projected coordinates ${p.map((v) => fx(v, 3)).join(', ')}; sample variance of the projections ${V.toFixed(3)} of the total 32.${overlay ? ' The eigenvector directions v1 and v2 and the c = 1 ellipse are overlaid.' : ''}`}
          >
            {overlay ? <PolyLine pts={ell} series="lib-c2" width={1.25} /> : null}
            <Line p={[0, 0]} d={u} className="stroke-[var(--lib-c1)]" width={2.25} />
            {QUIZ_C.map((c, i) => (
              <Segment key={i} a={c} b={[p[i] * u[0], p[i] * u[1]]} className="stroke-[var(--lib-c4)]" dashed width={1} />
            ))}
            {overlay ? (
              <g>
                <Arrow from={[0, 0]} to={[QUIZ_V1[0] * Math.sqrt(26), QUIZ_V1[1] * Math.sqrt(26)]} series="lib-c2" width={2.5} />
                <Arrow from={[0, 0]} to={[QUIZ_V2[0] * Math.sqrt(6), QUIZ_V2[1] * Math.sqrt(6)]} series="lib-c3" width={2.5} />
                <PlaneText at={[QUIZ_V1[0] * Math.sqrt(26), QUIZ_V1[1] * Math.sqrt(26)]} series="lib-c2" offset={[6, 16]}>
                  v₁
                </PlaneText>
                <PlaneText at={[QUIZ_V2[0] * Math.sqrt(6), QUIZ_V2[1] * Math.sqrt(6)]} series="lib-c3" anchor="end" offset={[-6, -6]}>
                  v₂
                </PlaneText>
              </g>
            ) : null}
            {QUIZ_C.map((_c, i) => (
              <OpenDot key={`o${i}`} at={[p[i] * u[0], p[i] * u[1]]} series="lib-c1" r={4.5} />
            ))}
            {QUIZ_C.map((c, i) => (
              <g key={i}>
                <PlaneDot at={c} series="lib-c4" r={4} />
                <PlaneText at={c} offset={[7, -6]}>
                  {String(i + 1)}
                </PlaneText>
              </g>
            ))}
            <Arrow from={[0, 0]} to={[8 * u[0], 8 * u[1]]} series="lib-c1" width={2.5} />
            <CircleHandle angle={theta} onChange={(deg) => setTheta(wrap180(deg))} label="Direction of u (θ in degrees)" radius={8} series="lib-c1" step={0.5} shiftStep={5} snap={0.5} />
          </Plane>
        </div>
        <div className="min-w-0">
          <ChartPlot
            x={[0, 180]}
            y={[0, 34]}
            xTicks={[0, 45, 90, 135, 180]}
            yTicks={[0, 6, 10, 20, 26, 32]}
            xLabel="direction angle θ (degrees)"
            yLabel="sample variance V(θ)"
            height={(w) => Math.min(380, Math.max(260, w * 0.9))}
            label={`The projected variance V(θ) = 16 + 10 cos(2θ − 53.13 degrees) for θ from 0 to 180 degrees, with a marker at the current angle ${theta.toFixed(1)} degrees where V = ${V.toFixed(3)}. Horizontal guide lines mark λ1 = 26, λ2 = 6 and the total variance 32.`}
          >
            {(c) => (
              <g>
                <BoxClip c={c} id={clip} />
                <g clipPath={`url(#${clip})`}>
                  <Seg c={c} a={[0, 32]} b={[180, 32]} series="muted" dash="3 3" width={1.25} />
                  <Seg c={c} a={[0, 26]} b={[180, 26]} series="lib-c2" dash="6 4" width={1.5} />
                  <Seg c={c} a={[0, 6]} b={[180, 6]} series="lib-c3" dash="6 4" width={1.5} />
                  <Curve c={c} pts={curve} series="lib-c1" width={2.5} />
                </g>
                <Tag c={c} x={178} y={32.9} anchor="end" size={11}>
                  total variance 32
                </Tag>
                <Tag c={c} x={178} y={27.3} anchor="end" series="lib-c2" size={11}>
                  λ₁ = 26
                </Tag>
                <Tag c={c} x={178} y={4.3} anchor="end" series="lib-c3" size={11}>
                  λ₂ = 6
                </Tag>
                <Pt c={c} x={theta} y={V} series="lib-c1" r={6} />
              </g>
            )}
          </ChartPlot>
        </div>
      </div>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'direction line, V(θ) curve' },
          { swatch: <span className="block h-2.5 w-2.5 rounded-full border-2" style={{ borderColor: 'var(--lib-c1)' }} />, label: 'projected points' },
          { swatch: lineSwatch(STROKE[3], '4 3'), label: 'perpendicular segments' },
          { swatch: lineSwatch(STROKE[1], '6 4'), label: M('\\lambda_1 = 26') },
          { swatch: lineSwatch(STROKE[2], '6 4'), label: M('\\lambda_2 = 6') },
        ]}
      />
      <StatGrid cols={3}>
        <Stat label="θ" value={`${theta.toFixed(1)}°`} />
        <Stat label="Direction u" value={`(${fx(u[0], 3)}, ${fx(u[1], 3)})`} />
        <Stat label="V(θ)" value={V.toFixed(3)} emphasis />
        <Stat label="Share of total V(θ)/32" value={`${((V / 32) * 100).toFixed(1)}%`} />
        <Stat label="Residual mean square 32 − V(θ)" value={(32 - V).toFixed(3)} />
        <Stat label="Projected values pᵢ" value={`(${p.map((v) => fx(v, 3)).join(', ')})`} />
      </StatGrid>
      {hits.length ? <Status>Collision: {hits.map(([a, b]) => `points ${a} and ${b}`).join('; ')} project to (almost) the same value.</Status> : null}
      {flag === 'same' ? <Status>Same line as θ = 0°: u and −u give the same variance.</Status> : null}
      {flag === 'max' ? <Status>Maximum: this is v₁ (variance 26, the largest eigenvalue).</Status> : null}
      {flag === 'min' ? <Status>Minimum: this is v₂ (variance 6, the smallest eigenvalue).</Status> : null}
      <p className="sr-only">φ = {PHI_DEG.toFixed(3)}°</p>
    </Fig>
  )
}

/* ───────────────────────── f14-3 ───────────────────────── */

function F143Fig() {
  const proj = useMemo(() => F143_X.map(f143Projection), [])
  const scores = useMemo(() => f143Scores(), [])
  const patch = useMemo(() => paramQuads((s, t) => f143Plane(s, t), [-12, 12], [-9, 9], 8, 6), [])
  const m = F143_MEAN as P3
  const lines: Scene3DLine[] = [
    ...F143_X.map((x, i) => ({ pts: [proj[i], x] as P3[], series: 'lib-c3' as const, width: 2.75 })),
    { pts: [m, f143Plane(9, 0)], series: 'lib-c2', width: 3, arrow: 'end' },
    { pts: [m, f143Plane(0, 6)], series: 'lib-c2', width: 3, arrow: 'end', opacity: 0.55 },
    { pts: [[-6, -8, -8], [16, -8, -8]], series: 'muted', width: 1, under: true },
    { pts: [[-6, -8, -8], [-6, 16, -8]], series: 'muted', width: 1, under: true },
    { pts: [[-6, -8, -8], [-6, -8, 20]], series: 'muted', width: 1, under: true },
  ]
  return (
    <Fig
      id="f14-3"
      number="14.4"
      title="Four points in three dimensions, their best plane, and the two-dimensional output of PCA."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note="Left: the four observations, the plane through their mean spanned by the first two principal components, and the perpendicular drops to it. Right: the PCA output, the coordinates of the projected points in that plane, which form a rectangle with uncorrelated axes."
    >
      <div className="grid grid-cols-1 gap-6 @min-[40rem]:grid-cols-2">
        <Panel title="Observations, best plane and perpendicular drops">
          <Scene3D
            view={[-60, 20]}
            bounds={[[-6, 16], [-8, 16], [-8, 20]]}
            maxHeight={380}
            label="Three-dimensional view of the four points X1 = (13, 11, 9), X2 = (1, 11, 15), X3 = (3, 3, −5), X4 = (−1, −5, 5) with mean (4, 5, 6), the plane through the mean spanned by v1 = (1, 2, 2)/3 and v2 = (2, 1, −2)/3, the projected points (11, 13, 8), (3, 9, 16), (5, 1, −4), (−3, −3, 4) in that plane, and the perpendicular segments of length 3 from each point to its projection."
            quads={patch}
            quadSeries="lib-c1"
            quadOpacity={0.2}
            quadStroke="muted"
            lines={lines}
            dots={[
              ...F143_X.map((x) => ({ at: x as P3, series: 'lib-c4' as const, r: 4.5 })),
              ...proj.map((x) => ({ at: x, series: 'lib-c1' as const, r: 4.5, open: true })),
              { at: m, series: 'lib-ink', r: 4 },
            ]}
            labels={[
              ...F143_X.map((x, i) => ({ at: x as P3, text: String(i + 1), series: 'lib-c4' as const, offset: [8, -6] as V2 })),
              { at: [(proj[0][0] + F143_X[0][0]) / 2, (proj[0][1] + F143_X[0][1]) / 2, (proj[0][2] + F143_X[0][2]) / 2] as P3, text: 'length 3', series: 'lib-c3', anchor: 'start', offset: [8, 14] },
              { at: m, text: 'X̄', anchor: 'end', offset: [-8, 14] },
              { at: f143Plane(9, 0), text: 'v₁', series: 'lib-c2', offset: [6, 16] },
              { at: f143Plane(0, 6), text: 'v₂', series: 'lib-c2', offset: [6, -6] },
              { at: [16, -8, -8], text: 'x', anchor: 'end', offset: [0, 14] },
              { at: [-6, 16, -8], text: 'y', offset: [6, 14] },
              { at: [-6, -8, 20], text: 'z', offset: [6, 4] },
            ]}
          />
        </Panel>
        <Panel title="PCA output: scores on v₁ and v₂">
          <Plane
            x={[-12, 12]}
            y={[-9, 9]}
            tickStep={[6, 3]}
            maxHeight={360}
            axisLabels={['score on v₁ (variance 81)', 'score on v₂ (variance 36)']}
            label="The four score points (9, 6), (9, −6), (−9, 6), (−9, −6) in the plane of the first two principal components: the corners of a rectangle with uncorrelated axes. Score variances 81 on v1 and 36 on v2."
          >
            <Poly pts={[[9, 6], [9, -6], [-9, -6], [-9, 6]]} series="lib-c1" opacity={0.06} width={1.5} dashed />
            {scores.map((s, i) => (
              <g key={i}>
                <PlaneDot at={[s[0], s[1]]} series="lib-c1" r={5.5} />
                <PlaneText at={[s[0], s[1]]} offset={[s[0] > 0 ? 10 : -10, s[1] > 0 ? -8 : 16]} anchor={s[0] > 0 ? 'start' : 'end'}>
                  {String(i + 1)}
                </PlaneText>
              </g>
            ))}
          </Plane>
        </Panel>
      </div>
      <Legend
        items={[
          { swatch: boxSw(3), label: 'observations Xᵢ' },
          { swatch: <span className="block h-2.5 w-2.5 rounded-full border-2" style={{ borderColor: 'var(--lib-c1)' }} />, label: 'projections onto the plane' },
          { swatch: boxSw(0), label: 'plane through X̄ spanned by v₁, v₂' },
          { swatch: lineSwatch(STROKE[2]), label: 'perpendicular parts (length 3)' },
          { swatch: lineSwatch(STROKE[1]), label: 'v₁ (scaled 9), v₂ (scaled 6)' },
        ]}
      />
      <p className="mt-3 text-sm leading-relaxed text-ink-muted">
        Kept {F143_KEPT.kept} of {F143_KEPT.total} ({(F143_KEPT.share * 100).toFixed(1)}%); lost {M('\\lambda_3 = 9')}. Eigenvalues 81, 36, 9 with {M('\\mathbf{v}_3 = (2,-2,1)/3')} normal to the plane; {F143_V.length} orthonormal directions in all.
      </p>
    </Fig>
  )
}

/* ───────────────────────── f14-4 ───────────────────────── */

function F144Fig() {
  const cum = useMemo(() => f144Cumulative(), [])
  const k = f144K()
  const YMAX = 6.5
  const toLeft = (p: number) => (p / 1.05) * YMAX
  return (
    <Fig
      id="f14-4"
      number="14.5"
      title="A scree plot and the cumulative proportion of explained variance."
      evidence={['SYNTHESIS']}
      note="Bars: the ordered eigenvalues of S (the scree plot). Line: the proportion of the total variance kept by the first k components. The steep part of the scree ends at j = 3, where the cumulative proportion first exceeds 0.9."
    >
      <ChartPlot
        x={[0.4, 9.5]}
        y={[0, YMAX]}
        xTicks={[1, 2, 3, 4, 5, 6, 7, 8]}
        yTicks={[0, 1, 2, 3, 4, 5, 6]}
        xLabel="component j"
        yLabel="eigenvalue λⱼ"
        height={(w) => Math.min(400, Math.max(280, w * 0.65))}
        label={`Scree plot of the eight eigenvalues ${F144_LAMBDA.join(', ')} (total 10) as bars, and the cumulative proportion of explained variance ${cum.map((v) => v.toFixed(3)).join(', ')} as a line against the right axis. The dashed line at 1 − α = 0.9 is first reached at j = ${k}, which is also the elbow of the scree.`}
      >
        {(c) => (
          <g>
            <BarLayer c={c} bars={F144_LAMBDA.map((l, i) => ({ x: i + 1, h: l, title: `λ${i + 1} = ${l}` }))} width={0.6} series="lib-c1" opacity={0.7} />
            <Seg c={c} a={[0.4, toLeft(1 - F144_ALPHA)]} b={[8.6, toLeft(1 - F144_ALPHA)]} series="lib-c3" dash="6 4" width={1.75} />
            <VLine c={c} x={k} series="lib-c4" dash="5 4" width={1.5} />
            <Curve c={c} pts={cum.map((v, i) => [i + 1, toLeft(v)] as V2)} series="lib-c2" width={2.25} />
            {cum.map((v, i) => (
              <g key={i}>
                <Pt c={c} x={i + 1} y={toLeft(v)} series="lib-c2" r={4.5} />
                <HaloText x={c.sx(i + 1)} y={c.sy(toLeft(v)) - 10} anchor="middle" size={11}>
                  {v.toFixed(2)}
                </HaloText>
              </g>
            ))}
            <Tag c={c} x={4.6} y={toLeft(1 - F144_ALPHA) - 0.35} anchor="start" series="lib-c3" size={12}>
              1 − α = 0.9
            </Tag>
            <Tag c={c} x={k + 0.12} y={3.3} anchor="start" series="lib-c4" size={12}>
              {`elbow and first crossing: k = ${k}`}
            </Tag>
            <line x1={c.sx(8.75)} x2={c.sx(8.75)} y1={c.box.t} y2={c.box.b} className="stroke-ink-muted" strokeWidth={1.25} />
            {[0, 0.25, 0.5, 0.75, 1].map((p) => (
              <g key={p}>
                <line x1={c.sx(8.75)} x2={c.sx(8.75) + 4} y1={c.sy(toLeft(p))} y2={c.sy(toLeft(p))} className="stroke-ink-muted" strokeWidth={1.25} />
                <text x={c.sx(8.75) + 7} y={c.sy(toLeft(p)) + 4} className="fill-ink-muted text-[11px]">
                  {String(p)}
                </text>
              </g>
            ))}
            <text transform={`translate(${c.sx(9.4) - 2} ${(c.box.t + c.box.b) / 2}) rotate(90)`} textAnchor="middle" className="fill-ink-muted text-[12px]">
              cumulative proportion
            </text>
          </g>
        )}
      </ChartPlot>
      <Legend
        items={[
          { swatch: boxSw(0), label: 'eigenvalue λⱼ (left axis)' },
          { swatch: lineSwatch(STROKE[1]), label: 'cumulative proportion (right axis)' },
          { swatch: lineSwatch(STROKE[2], '6 4'), label: M('1-\\alpha = 0.9') },
          { swatch: lineSwatch(STROKE[3], '5 4'), label: `k = ${k}` },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i14-2 ───────────────────────── */

function I142Fig() {
  const clipS = useSvgId()
  const clipA = useSvgId()
  const [gamma, setGamma] = useState<number>(I142_DEFAULT.gamma)
  const [ell, setEll] = useState<number>(I142_DEFAULT.ell)
  const [n, setN] = useState<number>(I142_DEFAULT.n)
  const [seed, setSeed] = useState<number>(I142_DEFAULT.seed)
  const pred = useMemo(() => spikePrediction(gamma, ell), [gamma, ell])
  const sim = { gamma: useDeferredValue(gamma), ell: useDeferredValue(ell), n: useDeferredValue(n), seed: useDeferredValue(seed) }
  const run = useMemo(() => simulateSpike(sim.gamma, sim.ell, sim.n, sim.seed), [sim.gamma, sim.ell, sim.n, sim.seed])
  const stale = sim.gamma !== gamma || sim.ell !== ell || sim.n !== n || sim.seed !== seed
  const curve = useMemo(() => angleCurve(gamma), [gamma])
  const yMax = Math.max(ell, pred.lambda1, pred.bPlus, run.eigs[0] ?? 0) * 1.12
  const count = run.eigs.length
  const reset = () => {
    setGamma(I142_DEFAULT.gamma)
    setEll(I142_DEFAULT.ell)
    setN(I142_DEFAULT.n)
  }
  const off = Math.abs(run.lambda1 - pred.lambda1) > 0.1
  return (
    <Fig
      id="i14-2"
      number="14.6"
      kind="Interactive"
      title="The spiked covariance model: when can PCA see a signal in high dimension?"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note="The population has one direction with variance ℓ and all others with variance 1. The panel compares the large-n, large-d predictions with one simulated sample: above the threshold the top sample eigenvalue escapes the noise bulk but overshoots ℓ, and below it the signal is lost."
    >
      <ControlGrid max={2}>
        <SliderField label="Dimension-to-sample ratio γ = d/n" value={gamma} min={0.05} max={4} step={0.05} onChange={(v) => setGamma(Number(v.toFixed(2)))} format={(v) => v.toFixed(2)} />
        <SliderField label="Spike strength ℓ (variance of the signal direction)" value={ell} min={1} max={10} step={0.1} onChange={(v) => setEll(Number(v.toFixed(1)))} format={(v) => v.toFixed(1)} />
      </ControlGrid>
      <div className="mt-3 grid gap-3">
        <ChoiceRow label="Sample size n for the simulation" value={String(n)} options={I142_NS.map((v) => ({ value: String(v), label: String(v) }))} onChange={(v) => setN(Number(v))} />
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <ButtonRow>
            <ActionButton onClick={() => setSeed((s) => s + 1)}>New sample</ActionButton>
          </ButtonRow>
          <ResetButton onClick={reset} />
        </div>
      </div>
      <div className="mt-4 grid grid-cols-1 gap-6 @min-[38rem]:grid-cols-2">
        <Panel title={`Largest ${count} sample eigenvalues (n = ${run.n}, d = ${run.d})`}>
          <ChartPlot
            x={[0, count + 1]}
            y={[0, yMax]}
            xTicks={[1, 5, 10, 15, 20, 25, 30].filter((t) => t <= count)}
            yTicks={niceTicks(0, yMax, 5).filter((t) => t <= yMax)}
            yFormat={(v) => String(Number(v.toFixed(1)))}
            xLabel="index of the sample eigenvalue"
            yLabel="eigenvalue"
            height={(w) => Math.min(380, Math.max(260, w * 0.85))}
            label={`Scree of the largest ${count} sample eigenvalues from one simulated sample with n = ${run.n} and d = ${run.d}; the largest is ${run.lambda1.toFixed(3)}. Horizontal lines mark the true spike ℓ = ${ell.toFixed(1)}, the predicted limit of the top sample eigenvalue ${pred.lambda1.toFixed(3)}, and the noise edge ${pred.bPlus.toFixed(3)}.`}
          >
            {(c) => (
              <g>
                <BoxClip c={c} id={clipS} />
                <g clipPath={`url(#${clipS})`}>
                  <Seg c={c} a={[0, pred.bPlus]} b={[count + 1, pred.bPlus]} series="lib-c3" dash="2 3" width={2} />
                  <Seg c={c} a={[0, pred.lambda1]} b={[count + 1, pred.lambda1]} series="lib-c1" dash="7 4" width={1.75} />
                  <Seg c={c} a={[0, ell]} b={[count + 1, ell]} series="lib-c2" width={1.75} />
                </g>
                {run.eigs.map((v, i) => (
                  <Pt key={i} c={c} x={i + 1} y={v} series={i === 0 ? 'lib-c1' : 'lib-c4'} r={i === 0 ? 6 : 3.5} />
                ))}
                <Tag c={c} x={count + 0.7} y={pred.bPlus - yMax * 0.045} anchor="end" series="lib-c3" size={11}>
                  noise edge
                </Tag>
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Predicted angle between the top eigenvector and the signal">
          <ChartPlot
            x={[1, 10]}
            y={[0, 90]}
            xTicks={[1, 2, 4, 6, 8, 10]}
            yTicks={[0, 30, 60, 90]}
            xLabel="spike strength ℓ"
            yLabel="angle (degrees)"
            height={(w) => Math.min(380, Math.max(260, w * 0.85))}
            label={`Predicted angle in degrees between the top sample eigenvector and the true signal direction as a function of ℓ for γ = ${gamma.toFixed(2)}: 90 degrees up to the threshold ${pred.tau.toFixed(3)} and then decreasing. A marker shows the current ℓ = ${ell.toFixed(1)} with angle ${pred.angle.toFixed(1)} degrees.`}
          >
            {(c) => (
              <g>
                <BoxClip c={c} id={clipA} />
                <g clipPath={`url(#${clipA})`}>
                  <VLine c={c} x={pred.tau} series="lib-c3" dash="6 4" width={1.75} />
                  <Curve c={c} pts={curve} series="lib-c1" width={2.5} />
                </g>
                <Tag c={c} x={Math.min(pred.tau + 0.12, 7)} y={12} anchor="start" series="lib-c3" size={11}>
                  {`threshold 1 + √γ = ${pred.tau.toFixed(3)}`}
                </Tag>
                <Pt c={c} x={ell} y={pred.angle} series="lib-c1" r={6} />
              </g>
            )}
          </ChartPlot>
        </Panel>
      </div>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[1]), label: M('\\text{true spike } \\ell') },
          { swatch: lineSwatch(STROKE[0], '6 4'), label: M('\\text{predicted limit of } \\hat\\lambda_1') },
          { swatch: lineSwatch(STROKE[2], '2 3'), label: M('\\text{noise edge } b_+ = (1+\\sqrt\\gamma)^2') },
          { swatch: boxSw(3), label: 'sample eigenvalues (top one highlighted)' },
        ]}
      />
      <StatGrid cols={3}>
        <Stat label="Threshold τ = 1 + √γ" value={pred.tau.toFixed(3)} />
        <Stat label="Noise edge b₊ = (1 + √γ)²" value={pred.bPlus.toFixed(3)} />
        <Stat label="Predicted λ̂₁ (limit)" value={pred.lambda1.toFixed(3)} emphasis />
        <Stat label="Relative bias (λ̂₁ − ℓ)/ℓ" value={`${pred.bias >= 0 ? '+' : '−'}${Math.abs(pred.bias * 100).toFixed(1)}%`} />
        <Stat label="Predicted cos² of the angle" value={pred.cos2.toFixed(3)} />
        <Stat label="Predicted angle" value={`${pred.angle.toFixed(1)}°`} />
        <Stat label="Simulated λ̂₁ (one random sample)" value={run.lambda1.toFixed(3)} sub={stale ? 'updating…' : undefined} />
        <Stat label="Simulated |v̂₁ᵀe₁|² (one random sample)" value={run.cos2.toFixed(3)} />
      </StatGrid>
      {off ? <Status>Finite-sample noise: may differ from the limit (simulated λ̂₁ = {run.lambda1.toFixed(3)} versus predicted {pred.lambda1.toFixed(3)}).</Status> : null}
      {pred.noSpike ? <Status>No spike: Σ = I; every direction has variance 1. Only the noise edge is drawn as the limit.</Status> : null}
      {!pred.noSpike && !pred.detected ? (
        <Status>Below the detection threshold 1 + √γ: the top sample eigenvalue sits at the noise edge and the sample eigenvector is asymptotically orthogonal to the signal.</Status>
      ) : null}
    </Fig>
  )
}

export function Ch14Visual({ id }: { id: string }) {
  switch (id) {
    case 'f14-1':
      return <F141Fig />
    case 'f14-2':
      return <F142Fig />
    case 'i14-1':
      return <I141Fig />
    case 'f14-3':
      return <F143Fig />
    case 'f14-4':
      return <F144Fig />
    case 'i14-2':
      return <I142Fig />
    default:
      return null
  }
}
