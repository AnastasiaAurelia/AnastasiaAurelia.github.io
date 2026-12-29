import { useMemo, useRef, useState } from 'react'
import { ControlGrid, ResetButton } from '@/components/long-form/chart-kit'
import { ActionButton, Arrow, ButtonRow, CircleHandle, DragPoint, LegendItem, ParamPlot, Plane, PlaneText, Poly, PolyLine, Ring, Segment, usePlane, FnPlot, type Vec2 } from '@/components/library/viz-kit'
import { Curve, HLine, TickGrid, VLine, sampleFn } from '@/components/library/plot-kit'
import { Scene3D, type Scene3DDot, type Scene3DLabel, type Scene3DLine } from '@/components/library/surface-kit'
import { paramQuads, type Quad3 } from '@/components/library/view3d'
import { CLine, Fig, LegendList, Lines, NumField, Panel, PanelGrid, SDot, StarMark, ticks } from './shared'
import { HistBars, stair } from './plots'
import { clipHalfPlane, dec, rectPoly, sci, type Pt } from './math-shared'
import {
  F151_C,
  F151_LEVELS,
  F152_CORNERS,
  F152_EDGES,
  F152_SDP_OPTIMUM,
  F153_LAMBDA_STAR,
  F153_PSTAR,
  F154_BARS,
  F154_BALL_BOUND,
  F154_P_SDP,
  F154_P_STAR,
  F154_ROUNDED_BALL,
  F154_SAMPLES,
  F155_BIN_LEFT,
  F155_BIN_W,
  F155_EIG_GREEDY,
  F155_EIG_HEUR,
  F155_GREEDY_STAIRS,
  F155_P_SDP,
  F155_P_STAR,
  F155_POLISHED,
  F155_RAW,
  F155_RAW_STAIRS,
  GW_ALPHA,
  GW_T_STAR,
  GW_THETA_STAR_DEG,
  I151_DEFAULT_DEG,
  I151_LINE_KEEP,
  I152_DEFAULT,
  ccpPath,
  ccpStatus,
  ccpStep,
  degToRad,
  dualG,
  elliptopePoint,
  expectedProduct,
  f151Value,
  globalMinimiser,
  gwMinimum,
  gwRatio,
  gwRatioT,
  halfPlaneLevel,
  makeLineSource,
  objective,
  optimalValue,
  sepProb,
  separatingArcs,
  sqNorm,
  stdErr,
  traceWX,
  type LineDraw,
  type P3,
} from './math-ch15'

const TXT = 'fill-ink text-[12px]'
const TXT_MUTED = 'fill-ink-muted text-[11px]'
const snap = (v: number, step: number): number => Number((Math.round(v / step) * step).toFixed(6))

/* ───────────────────────── f15-1 ───────────────────────── */

const PARABOLA: Pt[] = Array.from({ length: 81 }, (_, i) => {
  const x = -1.6 + (3.2 * i) / 80
  return [x, x * x] as Pt
})

function F151() {
  return (
    <Fig
      id="f15-1"
      number="15.1"
      title="Lifting one variable: the parabola of lifted points and the convex region the semidefinite relaxation puts in its place."
      note="Each point (x, X) of the plane is a candidate pair of the lifted problem. The relaxation keeps the convex region on or above the parabola instead of the parabola itself; with X = 1 imposed, the relaxed set is the segment between the two feasible lifted points, so the linear objective 0.8x is minimized at the endpoint (−1, 1) and the bound is exact."
    >
      <Plane x={[-1.6, 1.6]} y={[-0.2, 2.6]} bare maxHeight={460} label="The parabola X = x² of lifted points and the convex region X ≥ x² above it. The horizontal line X = 1 meets the parabola at the lifted feasible points (−1, 1) and (1, 1); the relaxed feasible set is the segment between them. Dashed vertical level lines of the objective 0.8x at x = −1, −0.5, 0, 0.5, 1 carry the values −0.8, −0.4, 0, 0.4, 0.8; the relaxed optimum (−1, 1) equals the Boolean optimum, value −0.8.">
        <TickGrid xTicks={ticks(-1.5, 1.5, 0.5, 1)} yTicks={ticks(0, 2.5, 0.5, 1)} xLabel="x" yLabel="X" />
        <Poly pts={[...PARABOLA, [1.6, 2.6], [-1.6, 2.6]]} series="lib-c3" opacity={0.2} width={0} />
        {F151_LEVELS.map((x) => (
          <g key={x}>
            <VLine x={x} dashed width={1} />
            <PlaneText at={[x, 2.6]} anchor="middle" offset={[0, 14]} className={TXT_MUTED}>{dec(f151Value(x), 1)}</PlaneText>
          </g>
        ))}
        <HLine y={1} dashed={false} width={1} />
        <PolyLine pts={PARABOLA} series="lib-c1" width={2.75} />
        <PolyLine pts={[[-1, 1], [1, 1]]} series="lib-c3" width={6} />
        <PlaneText at={[0, 1]} anchor="middle" offset={[0, -10]} className={TXT}>relaxed feasible set</PlaneText>
        <PlaneText at={[-1.2, 1.44]} anchor="end" offset={[-8, 0]} className={TXT}>X = x²</PlaneText>
        <PlaneText at={[0, 1.75]} anchor="middle" className={TXT}>relaxation X ≥ x²</PlaneText>
        <Arrow from={[0.4, 2.2]} to={[-0.4, 2.2]} series="lib-c4" width={2.5} />
        {([[-1, 1], [1, 1]] as Pt[]).map((p) => (
          <g key={p[0]}>
            <SDot at={p} series="lib-c2" r={5.5} />
            <PlaneText at={p} anchor="middle" offset={[0, 20]} className={TXT}>{p[0] < 0 ? 'x = −1' : 'x = +1'}</PlaneText>
          </g>
        ))}
        <Ring at={[-1, 1]} series="lib-c2" r={11} width={2} />
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">X = x²: lifted points (x, xxᵀ); the Boolean constraint x² = 1 becomes the line X = 1</LegendItem>
        <LegendItem series="lib-c3">shaded: the relaxation X ≥ x²; thick segment: the relaxed feasible set {'{(x, 1) : −1 ≤ x ≤ 1}'}</LegendItem>
        <LegendItem series="lib-c2">the lifted feasible points (±1, 1); ringed: the relaxed optimum (−1, 1), equal to the Boolean optimum, value −{dec(F151_C, 1)} = p⋆</LegendItem>
        <LegendItem series="lib-c4">arrow: the direction in which the objective 0.8x decreases; dashed verticals: its level lines, value printed at the top</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f15-2 ───────────────────────── */

const F152_VIEW: [number, number] = [35, 25]
const F152_BOUNDS: [[number, number], [number, number], [number, number]] = [[-1, 1], [-1, 1], [-1, 1]]
const SQ3 = Math.sqrt(3)

const CUBE_CORNERS: P3[] = [-1, 1].flatMap((a) => [-1, 1].flatMap((b) => [-1, 1].map((c) => [a, b, c] as P3)))

function f152Scene() {
  const quads: Quad3[] = paramQuads((s, t) => elliptopePoint(s, t), [0, Math.PI], [-Math.PI, Math.PI], 30, 60)
  const cube: Scene3DLine[] = []
  for (let i = 0; i < CUBE_CORNERS.length; i++) for (let j = i + 1; j < CUBE_CORNERS.length; j++) {
    const d = CUBE_CORNERS[i].filter((v, k) => v !== CUBE_CORNERS[j][k]).length
    if (d === 1) cube.push({ pts: [CUBE_CORNERS[i], CUBE_CORNERS[j]], series: 'muted', width: 1, opacity: 0.55 })
  }
  const lines: Scene3DLine[] = [
    ...cube,
    ...F152_EDGES.map(([i, j]) => ({ pts: [F152_CORNERS[i].at, F152_CORNERS[j].at], series: 'lib-c3' as const, width: 1.75 })),
    { pts: [[0, 0, 0], [-0.6 / SQ3, -0.6 / SQ3, -0.6 / SQ3]], series: 'lib-c4', width: 3, arrow: 'end' },
  ]
  const face: Quad3 = { pts: [F152_CORNERS[1].at, F152_CORNERS[2].at, F152_CORNERS[3].at, F152_CORNERS[3].at], z: -1, series: 'lib-c3', opacity: 0.25 }
  const dots: Scene3DDot[] = [...F152_CORNERS.map((c) => ({ at: c.at, series: 'lib-c3' as const, r: 5.5 })), { at: F152_SDP_OPTIMUM, series: 'lib-c2', r: 6.5 }]
  const labels: Scene3DLabel[] = [
    ...F152_CORNERS.map((c, i) => ({ at: c.at, text: c.label, series: 'lib-c3' as const, anchor: (i === 0 ? 'start' : 'middle') as 'start' | 'middle', offset: ([i === 0 ? 8 : 0, i === 0 ? -8 : 18] as Vec2), minWidth: 460 })),
    { at: F152_SDP_OPTIMUM, text: 'X⋆ = 3/2 I − 1/2 11ᵀ', series: 'lib-c2' as const, anchor: 'start' as const, offset: [10, -10] as Vec2, minWidth: 460 },
    { at: [-0.6 / SQ3, -0.6 / SQ3, -0.6 / SQ3], text: 'decreasing Tr(WX)', series: 'lib-c4' as const, anchor: 'end' as const, offset: [-8, 14] as Vec2, minWidth: 460 },
    ...[-1, 0, 1].map((t) => ({ at: [t, -1, -1] as P3, text: t === 0 ? '0' : t > 0 ? '1' : '−1', series: 'muted' as const, anchor: 'middle' as const, offset: [0, 15] as Vec2 })),
    ...[-1, 0, 1].map((t) => ({ at: [1, t, -1] as P3, text: t === 0 ? '0' : t > 0 ? '1' : '−1', series: 'muted' as const, anchor: 'start' as const, offset: [8, 14] as Vec2 })),
    ...[-1, 0, 1].map((t) => ({ at: [1, -1, t] as P3, text: t === 0 ? '0' : t > 0 ? '1' : '−1', series: 'muted' as const, anchor: 'start' as const, offset: [8, 4] as Vec2 })),
    { at: [0, -1, -1], text: 'X₁₂', series: 'lib-ink' as const, anchor: 'middle' as const, offset: [0, 32] as Vec2 },
    { at: [1, 0, -1], text: 'X₁₃', series: 'lib-ink' as const, anchor: 'start' as const, offset: [26, 28] as Vec2 },
    { at: [1, -1, 0], text: 'X₂₃', series: 'lib-ink' as const, anchor: 'start' as const, offset: [26, 4] as Vec2 },
  ]
  return { quads: [...quads, face], lines, dots, labels }
}

function F152() {
  const sc = useMemo(f152Scene, [])
  return (
    <Fig
      id="f15-2"
      number="15.2"
      title="The elliptope of 3 by 3 correlation matrices, its four rank-one corners, and the bulge that creates the triangle's relaxation gap."
      note="The axes are the three off-diagonal entries of a correlation matrix. The four sharp corners are the lifted partitions xxᵀ; the tetrahedron they span is what an exact convex description would need, while the relaxation uses the larger rounded body. Minimizing 2(X₁₂ + X₁₃ + X₂₃) reaches −3 on the curved surface, against −2 at the best corners."
    >
      <Scene3D view={F152_VIEW} bounds={F152_BOUNDS} label={`The elliptope of 3 by 3 correlation matrices in the coordinates (X12, X13, X23): a rounded body inside the cube [−1, 1]³ with four sharp corners (1,1,1), (1,−1,−1), (−1,1,−1), (−1,−1,1), the lifted partitions. The tetrahedron through the corners is drawn with its face a + b + c = −1 shaded, where Tr(WX) = −2. The semidefinite optimum (−1/2, −1/2, −1/2) lies on the curved surface beyond that face, with Tr(WX) = −3.`} quads={sc.quads} quadSeries="lib-c1" quadOpacity={0.4} quadStroke="line" lines={sc.lines} dots={sc.dots} labels={sc.labels} maxHeight={480} aspectPad={24} />
      <LegendList>
        <LegendItem series="lib-c1">the elliptope {'{X ⪰ 0, diag X = 1}'}: boundary 1 + 2abc − a² − b² − c² = 0 with (a, b, c) = (X₁₂, X₁₃, X₂₃)</LegendItem>
        <LegendItem series="lib-c3">the four rank-one corners and the tetrahedron (cut polytope) they span; shaded face: a + b + c = −1 (the three best corners, Tr(WX) = −2). Corners: (1,1,1) all together, (1,−1,−1) {'{1,2}|{3}'}, (−1,1,−1) {'{1,3}|{2}'}, (−1,−1,1) {'{2,3}|{1}'}</LegendItem>
        <LegendItem series="lib-c2">the semidefinite optimum X⋆ = 3/2 I − 1/2 11ᵀ = (−½, −½, −½): on the surface (determinant 1 − ¼ − ¾ = 0), Tr(WX) = {traceWX(F152_SDP_OPTIMUM)}; it lies 1/(2√3) = 0.2887 beyond the face along (1,1,1)/√3</LegendItem>
        <LegendItem series="lib-c4">arrow: the direction in which Tr(WX) = 2(X₁₂ + X₁₃ + X₂₃) decreases</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f15-3 ───────────────────────── */

function F153() {
  const curve = useMemo(() => sampleFn(dualG, 1.05, 4, 300), [])
  return (
    <Fig
      id="f15-3"
      number="15.3"
      title="Perfect duality for a one-constraint QCQP: the dual function peaks exactly at the primal optimal value."
      note="Each value g(λ) is a lower bound on the optimum of the nonconvex problem. The bounds improve as λ increases from 1, reach the optimal value −2 exactly at λ = 3/2, and then deteriorate; for λ ≤ 1 the Lagrangian is unbounded below and gives no bound."
    >
      <Plane x={[0, 4]} y={[-6, -1.5]} equal={false} bare aspect={0.62} maxHeight={430} label="The dual function g(λ) = −λ − 1/(4(λ − 1)) for λ from 1.05 to 4, clipped at −6: values −3.6 at 1.1, −2.25 at 1.25, a maximum of −2 at λ = 3/2, −2.25 at 2, −3.125 at 3 and −4.083 at 4. The band 0 ≤ λ ≤ 1 is shaded: there g = −∞. A dashed line marks the primal optimum −2, and a thin line joins the equal weaker bounds at λ = 1.25 and λ = 2.">
        <TickGrid xTicks={ticks(0, 4, 0.5, 1)} yTicks={ticks(-6, -2, 1, 0)} xLabel="multiplier λ" yLabel="dual bound g(λ)" />
        <Poly pts={rectPoly([0, 1], [-6, -1.5])} series="lib-c4" opacity={0.14} width={0} />
        <PlaneText at={[0.5, -5.3]} anchor="middle" className={TXT}>g = −∞</PlaneText>
        <HLine y={F153_PSTAR} series="lib-c2" dashed width={2} />
        <PlaneText at={[4, F153_PSTAR]} anchor="end" offset={[-4, -8]} className={TXT}>p⋆ = −2 (primal optimum)</PlaneText>
        <Curve pts={curve} series="lib-c1" width={2.75} />
        <Segment a={[1.25, -2.25]} b={[2, -2.25]} className="stroke-ink-muted" width={1.25} dashed />
        <SDot at={[1.25, -2.25]} series="lib-c3" r={5} />
        <SDot at={[2, -2.25]} series="lib-c3" r={5} />
        <PlaneText at={[1.625, -2.25]} anchor="middle" offset={[0, 18]} className={TXT}>weaker bounds</PlaneText>
        <SDot at={[F153_LAMBDA_STAR, F153_PSTAR]} series="lib-c2" r={6} />
        <PlaneText at={[F153_LAMBDA_STAR, F153_PSTAR]} anchor="middle" offset={[0, -14]} className={TXT}>λ⋆ = 3/2</PlaneText>
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">g(λ) = −λ − 1/(4(λ − 1)) for λ &gt; 1 (the Lagrangian minimum for minimize x₁² − x₂² + x₂ subject to x₁² + x₂² ≤ 1)</LegendItem>
        <LegendItem series="lib-c2">p⋆ = −2 at (0, −1), reached by g exactly at λ⋆ = 3/2 (certificate P₀ + λ⋆I = diag(2.5, 0.5))</LegendItem>
        <LegendItem series="lib-c3">g(1.25) = g(2) = −2.25: two equal, weaker bounds</LegendItem>
        <LegendItem series="lib-c4">shaded band 0 ≤ λ ≤ 1: g(λ) = −∞ (the Lagrangian is unbounded below)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i15-1 ───────────────────────── */

const GW = gwMinimum()

interface Draws {
  theta: number
  n: number
  s: number
  lines: LineDraw[]
}
const emptyDraws = (theta: number): Draws => ({ theta, n: 0, s: 0, lines: [] })

function arcPts(a: number, b: number, r = 1.05): Pt[] {
  const n = Math.max(4, Math.ceil(((b - a) * 180) / Math.PI / 3))
  return Array.from({ length: n + 1 }, (_, i) => [r * Math.cos(a + ((b - a) * i) / n), r * Math.sin(a + ((b - a) * i) / n)] as Pt)
}

function I151() {
  const [theta, setTheta] = useState(I151_DEFAULT_DEG)
  const [draws, setDraws] = useState<Draws>(() => emptyDraws(I151_DEFAULT_DEG))
  const source = useRef(makeLineSource())
  const th = degToRad(theta)
  const t = Math.cos(th)
  const P = sepProb(theta)
  const ratio = gwRatio(theta)
  const cur = draws.theta === theta ? draws : emptyDraws(theta)
  const emp = cur.n > 0 ? cur.s / cur.n : null
  const se = stdErr(P, cur.n)
  const changeTheta = (deg: number) => {
    const v = Math.min(180, Math.max(0, snap(deg, 0.5)))
    setTheta(v)
    setDraws(emptyDraws(v))
  }
  const draw = (count: number) => {
    let n = cur.n
    let s = cur.s
    const lines = cur.lines.slice()
    for (let i = 0; i < count; i++) {
      const d = source.current(theta)
      n++
      if (d.sep) s++
      lines.push(d)
      if (lines.length > I151_LINE_KEEP) lines.shift()
    }
    setDraws({ theta, n, s, lines })
  }
  const reset = () => {
    source.current = makeLineSource()
    setTheta(I151_DEFAULT_DEG)
    setDraws(emptyDraws(I151_DEFAULT_DEG))
  }
  const arcs = separatingArcs(theta)
  const v2: Pt = [Math.cos(th), Math.sin(th)]
  const onHandle = (deg: number) => changeTheta(deg > 180 ? (deg < 270 ? 180 : 0) : deg)
  return (
    <Fig
      id="i15-1"
      number="15.4"
      kind="Interactive"
      title="Random hyperplanes and the arcsine law: how often does a random line separate two unit vectors?"
      note="The upper panel shows two unit vectors and random lines through the origin; a line cuts the pair when the vectors fall on opposite sides. The fraction of cutting lines approaches θ/π, which is the arcsine law. The lower panel shows that the cutting probability is always at least 0.8786 times the relaxation's share ½(1 − cos θ), the Goemans–Williamson constant."
    >
      <PanelGrid cols={2}>
        <Panel title="two unit vectors and random lines through the origin">
          <Plane x={[-1.3, 1.3]} y={[-1.3, 1.3]} bare maxHeight={340} label={`Unit vectors v1 = (1, 0) and v2 at angle ${dec(theta, 1)} degrees, the unit circle, the two arcs of line normals that separate them (total length 2θ), and ${cur.lines.length} of the ${cur.n} most recent random lines through the origin.`}>
            <ParamPlot p={(a) => [Math.cos(a), Math.sin(a)]} t={[0, 2 * Math.PI]} muted width={1.25} />
            {arcs.map(([a, b], i) => <PolyLine key={i} pts={arcPts(a, b)} series="lib-c2" width={5} />)}
            {cur.lines.map((l, i) => <CLine key={i} p={[0, 0]} d={[-Math.sin(l.psi), Math.cos(l.psi)]} series={l.sep ? 'lib-c2' : 'lib-c3'} width={1.5} opacity={0.5} />)}
            <Arrow from={[0, 0]} to={[1, 0]} series="lib-c1" width={2.5} />
            <Arrow from={[0, 0]} to={v2} series="lib-c1" width={2.5} />
            <PlaneText at={[1, 0]} anchor="start" offset={[8, 16]} className={TXT}>v₁</PlaneText>
            <PlaneText at={v2} anchor="start" offset={[8, -8]} className={TXT}>v₂</PlaneText>
            <CircleHandle angle={theta} onChange={onHandle} label="Tip of v₂ (angle θ)" series="lib-c1" step={0.5} shiftStep={5} snap={0.5} />
          </Plane>
        </Panel>
        <Panel title="Goemans–Williamson ratio against t = cos θ">
          <Plane x={[-1, 1]} y={[0.8, 3]} equal={false} bare aspect={0.8} maxHeight={340} label={`The ratio (2/π) arccos(t)/(1 − t) against t = cos θ from −1 to 1 (vertical axis 0.8 to 3, clipped above). A dashed line marks α = ${GW_ALPHA}; the minimum is at t = ${GW_T_STAR}, θ = ${GW_THETA_STAR_DEG} degrees. The current angle is marked on the curve${ratio === null ? ' (not defined at θ = 0)' : ''}.`}>
            <TickGrid xTicks={ticks(-1, 1, 0.5, 1)} yTicks={ticks(1, 3, 0.5, 1)} xLabel="t = cos θ" yLabel="ratio ρ" />
            <HLine y={GW_ALPHA} series="lib-c4" dashed width={1.75} />
            <FnPlot f={(x) => (x < 0.999 ? gwRatioT(x) : NaN)} series="lib-c1" width={2.5} samples={300} />
            {ratio !== null ? <SDot at={[t, ratio]} series="lib-c2" r={5.5} /> : null}
            <SDot at={[GW.t, GW.ratio]} series="lib-c4" r={5} />
            <Segment a={[GW.t, 1.38]} b={[GW.t, 0.93]} className="stroke-ink-muted" width={1.25} />
            <PlaneText at={[-0.95, 1.5]} anchor="start" className={TXT}>{`α = ${dec(GW.ratio, 4)} at ${dec(GW.deg, 2)}°`}</PlaneText>
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">v₁ = (1, 0), v₂ = (cos θ, sin θ); drag the tip of v₂ around the circle (arrow keys move it by 0.5°)</LegendItem>
        <LegendItem series="lib-c2">thick arcs: normal directions whose line separates v₁ and v₂; separating random lines in the same colour, non-separating lines in c3</LegendItem>
        <LegendItem series="lib-c4">dashed: α = 0.878567; dot: its minimum</LegendItem>
      </LegendList>
      <div className="mt-4 space-y-2" role="group" aria-label="Empirical separation fraction against the theoretical value">
        {([
          ['empirical S/N', emp, 'lib-c2'],
          ['theory θ/π', P, 'lib-c1'],
        ] as const).map(([name, v, series]) => (
          <div key={name} className="flex items-center gap-3 text-sm">
            <span className="w-28 shrink-0 text-ink-muted">{name}</span>
            <span className="relative h-3 min-w-0 flex-1 rounded-sm border border-line">
              {v !== null ? <span className="absolute inset-y-0 left-0 rounded-sm" style={{ width: `${Math.round(v * 1000) / 10}%`, background: `var(--${series})` }} /> : null}
            </span>
            <span className="w-16 shrink-0 text-right font-mono">{v === null ? '—' : dec(v, 4)}</span>
          </div>
        ))}
      </div>
      <div className="mt-6 space-y-6">
        <ControlGrid max={1}>
          <NumField label="Angle θ" unit="degrees" value={theta} min={0} max={180} step={0.5} onChange={changeTheta} format={(v) => dec(v, 1)} />
        </ControlGrid>
        <ButtonRow label="Draw random lines">
          <ActionButton onClick={() => draw(1)}>Draw 1 line</ActionButton>
          <ActionButton onClick={() => draw(10)}>Draw 10 lines</ActionButton>
          <ActionButton onClick={() => draw(1000)}>Draw 1000 lines</ActionButton>
          <ResetButton onClick={reset} />
        </ButtonRow>
      </div>
      <Lines>
        <p>{`θ = ${dec(theta, 1)}° = ${dec(th, 4)} rad · t = cos θ = ${dec(t, 6)}`}</p>
        <p>{`theoretical P = θ/π = ${dec(P, 6)} · E[x̂₁x̂₂] = (2/π) arcsin t = ${dec(expectedProduct(theta), 6)}`}</p>
        <p>{`lines drawn N = ${cur.n} · separating S = ${cur.s} · empirical S/N = ${emp === null ? '—' : dec(emp, 4)} · standard error = ${se === null ? '—' : dec(se, 4)}`}</p>
        <p>{ratio === null ? 'ratio ρ: not defined at θ = 0 (0/0); the limit is +∞' : `ratio ρ = (2/π) θ/(1 − cos θ) = ${dec(ratio, 6)}, ≥ α = ${GW_ALPHA}`}</p>
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f15-4 ───────────────────────── */

function BarsRects({ w = 0.008 }: { w?: number }) {
  const { sx, sy } = usePlane()
  return (
    <g>
      {F154_BARS.map((b) => {
        const f = b.count / F154_SAMPLES
        const x0 = sx(b.ratio - w / 2)
        return (
          <g key={b.ratio}>
            <rect x={x0} y={sy(f)} width={sx(b.ratio + w / 2) - x0} height={sy(0) - sy(f)} style={{ fill: 'var(--lib-c1)' }} />
            <text x={(x0 + sx(b.ratio + w / 2)) / 2} y={sy(f) - 5} textAnchor="middle" className="fill-ink text-[11px]">{String(b.count)}</text>
          </g>
        )
      })}
    </g>
  )
}

function F154() {
  const r = (v: number) => v / F154_P_SDP
  return (
    <Fig
      id="f15-4"
      number="15.5"
      title="Boolean least squares with 12 unknowns: randomized rounding from the SDP distribution versus the bound and a heuristic."
      note="Each bar counts how many of 1000 randomized sign vectors achieved a given objective value, measured relative to the SDP lower bound. The best bar is the true optimum, found by enumeration; the gap between it and the bound at 1 is the relaxation's own gap. The rounded ball solution, the slides' least-squares heuristic, is the second-best sign vector."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
    >
      <Plane x={[0.95, 1.45]} y={[0, 0.5]} equal={false} bare aspect={0.62} maxHeight={420} label={`Histogram of ${F154_SAMPLES} randomized roundings of the SDP solution, by squared residual divided by the SDP bound ${dec(F154_P_SDP, 2)}: ${F154_BARS.map((b) => `ratio ${dec(b.ratio, 4)}: ${b.count} samples`).join('; ')}. Vertical lines mark the bound at 1, the optimum ${dec(F154_P_STAR, 2)} at 1.0622 and the rounded ball solution ${dec(F154_ROUNDED_BALL, 2)} at 1.1000.`}>
        <TickGrid xTicks={ticks(0.95, 1.45, 0.05, 2)} yTicks={ticks(0, 0.5, 0.1, 1)} xLabel="‖Ax̂ − b‖² / p_sdp" yLabel="frequency" />
        <BarsRects />
        <VLine x={1} series="lib-c3" dashed={false} width={2.25} />
        <VLine x={r(F154_P_STAR)} series="lib-c2" dashed={false} width={2.25} />
        <VLine x={r(F154_ROUNDED_BALL)} series="lib-c4" dashed width={2.25} />
        <PlaneText at={[1, 0.5]} anchor="start" offset={[6, 28]} className={TXT}>{`SDP bound ${dec(F154_P_SDP, 2)}`}</PlaneText>
        <PlaneText at={[r(F154_P_STAR), 0.5]} anchor="start" offset={[6, 46]} className={TXT}>{`optimum ${dec(F154_P_STAR, 2)} (by enumeration)`}</PlaneText>
        <PlaneText at={[r(F154_ROUNDED_BALL), 0.5]} anchor="start" offset={[6, 64]} className={TXT}>{`rounded ball solution ${dec(F154_ROUNDED_BALL, 2)}`}</PlaneText>
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">bars: number of the 1000 samples at each objective value (432, 397, 146, 25 at ratios 1.0622, 1.1000, 1.3418, 1.3670)</LegendItem>
        <LegendItem series="lib-c3">SDP bound p_sdp = {dec(F154_P_SDP, 2)} (ratio 1)</LegendItem>
        <LegendItem series="lib-c2">optimum p⋆ = {dec(F154_P_STAR, 2)}, ratio 1.0622</LegendItem>
        <LegendItem series="lib-c4">dashed: rounded ball solution {dec(F154_ROUNDED_BALL, 2)}, ratio 1.1000</LegendItem>
      </LegendList>
      <p className="mt-3 rounded-sm border border-line px-3 py-2 text-sm leading-relaxed">
        best of 20 samples: 77.91 (optimal, first reached at sample 2); 432/1000 samples optimal; ball bound {dec(F154_BALL_BOUND, 2)} (ratio {dec(F154_BALL_BOUND / F154_P_SDP, 3)}) off scale
      </p>
    </Fig>
  )
}

/* ───────────────────────── f15-5 ───────────────────────── */

function OutlineBars({ counts, x0, w, series }: { counts: number[]; x0: number; w: number; series: 'lib-c1' }) {
  const { sx, sy } = usePlane()
  return (
    <g style={{ fill: 'none', stroke: `var(--${series})` }} strokeWidth={1.75}>
      {counts.map((c, i) => (c > 0 ? <rect key={i} x={sx(x0 + i * w)} y={sy(c)} width={sx(x0 + (i + 1) * w) - sx(x0 + i * w)} height={sy(0) - sy(c)} /> : null))}
    </g>
  )
}

const lg = (k: number) => Math.log10(k)
const logStair = (pts: [number, number][]): Pt[] => stair(pts.map(([k, c]) => [k, c] as Pt), 1000).map(([k, c]) => [lg(k), c] as Pt)

function F155() {
  const raw = useMemo(() => logStair(F155_RAW_STAIRS), [])
  const greedy = useMemo(() => logStair(F155_GREEDY_STAIRS), [])
  const logT = [0, 1, 2, 3].map((e) => ({ v: e, label: String(10 ** e) }))
  return (
    <Fig
      id="f15-5"
      number="15.6"
      title="Partitioning 16 elements: distribution of randomized partitions and best cost against the number of samples."
      note="Left: costs of 1000 sign-rounded samples from the SDP Gaussian, before and after greedy single-flip polishing. Right: the best cost found so far; the optimum −296 is reached at sample 18 (raw) and sample 5 (polished), while the SDP bound −333.09 is never approached, because the relaxation itself has a gap of about 37."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
    >
      <PanelGrid cols={2}>
        <Panel title="cost of 1000 sampled partitions">
          <Plane x={[-340, 0]} y={[0, 1000]} equal={false} bare aspect={0.85} maxHeight={380} label="Histogram of the cost of 1000 sign-rounded samples in bins of width 20 from −340 to 0: raw samples are outlined (299, 342, 148, 14, 133, 6, 20, 25, 1, 1, 4, 7 in the bins from −300 up to −60), greedy-polished samples are filled (904 in the bin from −300 to −280 and 96 in the bin from −280 to −260). Vertical lines mark the SDP bound −333.09 and the optimum −296.">
            <TickGrid xTicks={ticks(-320, 0, 80, 0)} yTicks={ticks(0, 1000, 250, 0)} xLabel="cost" yLabel="samples" />
            <HistBars counts={F155_POLISHED} x0={F155_BIN_LEFT} w={F155_BIN_W} series="lib-c2" opacity={0.6} />
            <OutlineBars counts={F155_RAW} x0={F155_BIN_LEFT} w={F155_BIN_W} series="lib-c1" />
            <VLine x={F155_P_SDP} series="lib-c3" dashed={false} width={2} />
            <VLine x={F155_P_STAR} series="lib-c2" dashed={false} width={2} />
            <PlaneText at={[F155_P_SDP, 1000]} anchor="start" offset={[5, 14]} className={TXT_MUTED}>SDP bound</PlaneText>
            <PlaneText at={[F155_P_STAR, 1000]} anchor="start" offset={[5, 30]} className={TXT_MUTED}>optimum</PlaneText>
          </Plane>
        </Panel>
        <Panel title="best cost found against the number of samples">
          <Plane x={[0, 3]} y={[-345, -200]} equal={false} bare aspect={0.85} maxHeight={380} label="Best cost found so far against the number of samples k from 1 to 1000 on a logarithmic axis. Raw rounding: −212 at k = 1, −276 at 2, −288 from 3, −292 from 10 and the optimum −296 from k = 18. Greedy-polished rounding: −288 from k = 1, −292 at 4 and −296 from k = 5. Horizontal lines: SDP bound −333.09, optimum −296, eigenvector heuristic −280 and eigenvector plus greedy −292. The band between the bound and the optimum is the relaxation gap.">
            <TickGrid xTicks={logT} yTicks={ticks(-340, -200, 20, 0)} xLabel="samples k" />
            <Poly pts={rectPoly([0, 3], [F155_P_SDP, F155_P_STAR])} series="lib-c3" opacity={0.14} width={0} />
            <PlaneText at={[1.5, (F155_P_SDP + F155_P_STAR) / 2]} anchor="middle" offset={[0, 4]} className={TXT}>relaxation gap</PlaneText>
            <HLine y={F155_P_SDP} series="lib-c3" dashed={false} width={2} />
            <HLine y={F155_P_STAR} series="lib-c2" dashed width={1.75} />
            <HLine y={F155_EIG_HEUR} series="lib-c4" dotted width={1.75} />
            <HLine y={F155_EIG_GREEDY} series="lib-c4" dotted width={1.75} />
            <PlaneText at={[3, F155_P_SDP]} anchor="end" offset={[-4, -6]} className={TXT_MUTED}>SDP bound −333.09</PlaneText>
            <PlaneText at={[3, F155_P_STAR]} anchor="end" offset={[-4, 16]} className={TXT_MUTED}>optimum −296</PlaneText>
            <PlaneText at={[3, F155_EIG_HEUR]} anchor="end" offset={[-4, -6]} className={TXT_MUTED}>eigenvector heuristic</PlaneText>
            <PlaneText at={[3, F155_EIG_GREEDY]} anchor="end" offset={[-4, -6]} className={TXT_MUTED}>eigenvector + greedy</PlaneText>
            <PolyLine pts={raw} series="lib-c1" width={2.5} />
            <PolyLine pts={greedy} series="lib-c2" width={2.5} />
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">raw rounding: outlined bars; best-so-far staircase (optimum at sample 18; 97 of the 1000 raw samples are optimal)</LegendItem>
        <LegendItem series="lib-c2">greedy polishing: filled bars (maximum −272; 349 samples at the optimum); staircase reaches the optimum at sample 5; dashed: optimum −296</LegendItem>
        <LegendItem series="lib-c3">SDP bound −333.09 (certified bracket [−333.094526, −333.094525]; the eigenvalue bound n·λ_min(W) = −392.99 is weaker)</LegendItem>
        <LegendItem series="lib-c4">dotted: eigenvector heuristic −280 and eigenvector + greedy −292</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i15-2 ───────────────────────── */

const I152_WIN: [number, number] = [-2, 2]
const I152_RECT = rectPoly(I152_WIN, I152_WIN)
const LIM = 1.9
const clampLim = (v: number) => Math.min(LIM, Math.max(-LIM, v))

function I152() {
  const [a, setA] = useState<Pt>(I152_DEFAULT.a)
  const [x0, setX0] = useState<Pt>(I152_DEFAULT.x0)
  const [steps, setSteps] = useState(0)
  const path = useMemo(() => ccpPath(a, x0, steps), [a, x0, steps])
  const k = path.length - 1
  const x = path[k]
  const status = ccpStatus(a, x)
  const infeasible = sqNorm(x0) < 1 - 1e-12
  const next = infeasible ? null : ccpStep(x, a)
  const c = halfPlaneLevel(x)
  const fk = objective(x, a)
  const fStar = optimalValue(a)
  const xStar = globalMinimiser(a)
  const half = useMemo(() => (sqNorm(x) > 0 ? clipHalfPlane(I152_RECT, x, c) : []), [x, c])
  const lastDec = k > 0 ? objective(path[k - 1], a) - fk : null
  const aNorm = Math.hypot(a[0], a[1])
  const moveA = (p: Pt) => {
    setA([clampLim(p[0]), clampLim(p[1])])
    setSteps(0)
  }
  const moveX = (p: Pt) => {
    setX0([clampLim(p[0]), clampLim(p[1])])
    setSteps(0)
  }
  const reset = () => {
    setA(I152_DEFAULT.a)
    setX0(I152_DEFAULT.x0)
    setSteps(0)
  }
  const advance = (n: number) => setSteps(steps + n)
  const gapAbs = fk - fStar
  return (
    <Fig
      id="i15-2"
      number="15.7"
      kind="Interactive"
      title="The convex-concave procedure: getting close to a target while staying outside the unit disk."
      note="Grey is forbidden. At each step the procedure replaces the nonconvex constraint by the half-plane bounded by the tangent of ‖x‖² at the current point, which lies entirely in the feasible region, and moves to the closest point of that half-plane to the target. The objective never increases, but from the point opposite the target the procedure cannot move."
    >
      <Plane x={I152_WIN} y={I152_WIN} tickStep={1} maxHeight={470} label={`Convex-concave procedure for minimising the squared distance to the target a = (${dec(a[0], 2)}, ${dec(a[1], 2)}) over the region outside the unit disk. Iteration ${k}: x = (${dec(x[0], 6)}, ${dec(x[1], 6)}), f = ${dec(fk, 6)}, f⋆ = ${dec(fStar, 6)}.`}>
        <Poly pts={Array.from({ length: 100 }, (_, i) => [Math.cos((2 * Math.PI * i) / 100), Math.sin((2 * Math.PI * i) / 100)] as Pt)} series="lib-ink" opacity={0.12} width={1.25} />
        <PlaneText at={[0, 0]} anchor="middle" offset={[0, 4]} className={TXT_MUTED}>infeasible ‖x‖ &lt; 1</PlaneText>
        {half.length >= 3 ? <Poly pts={half} series="lib-c2" opacity={0.15} width={0} /> : null}
        {sqNorm(x) > 0 ? <CLine p={[(x[0] * c) / sqNorm(x), (x[1] * c) / sqNorm(x)]} d={[-x[1], x[0]]} series="lib-c2" width={2} /> : null}
        {next ? <PolyLine pts={[a, next]} series="lib-c4" width={1.75} dashed /> : null}
        {path.length > 1 ? <PolyLine pts={path} series="lib-c1" width={1.25} /> : null}
        {path.map((p, i) => (i < k ? <SDot key={i} at={p} series="lib-c1" r={2.5} /> : null))}
        {path.map((p, i) => (i > 0 && i % 5 === 0 && i < k ? <PlaneText key={`n${i}`} at={p} anchor="start" offset={[6, -6]} className={TXT_MUTED}>{String(i)}</PlaneText> : null))}
        {xStar ? <StarMark at={xStar} series="lib-c2" r={8} /> : null}
        <SDot at={x} series="lib-c1" r={5.5} />
        <DragPoint at={x0} onChange={moveX} label="Start point x₀" series="lib-c1" snap={0.01} step={0.01} shiftFactor={10} />
        <DragPoint at={a} onChange={moveA} label="Target a" series="lib-c4" snap={0.01} step={0.01} shiftFactor={10} />
        <PlaneText at={a} anchor="start" offset={[10, -10]} className={TXT}>a</PlaneText>
      </Plane>
      <LegendList>
        <LegendItem series="lib-c4">target a (draggable); dashed: the projection of a onto the current half-plane, giving the next iterate</LegendItem>
        <LegendItem series="lib-c1">current iterate x_k (the start x₀ is draggable); the trail of iterates is numbered every 5 steps</LegendItem>
        <LegendItem series="lib-c2">shaded: the half-plane H_k = {'{x : x_kᵀx ≥ c_k}'} with its boundary line; star: the global minimiser</LegendItem>
        <li>the grey disc is the infeasible region ‖x‖ &lt; 1</li>
      </LegendList>
      <div className="mt-6 space-y-6">
        <ControlGrid max={2}>
          <NumField label="Target a₁" value={a[0]} min={-LIM} max={LIM} step={0.01} onChange={(v) => moveA([snap(v, 0.01), a[1]])} format={(v) => dec(v, 2)} />
          <NumField label="Target a₂" value={a[1]} min={-LIM} max={LIM} step={0.01} onChange={(v) => moveA([a[0], snap(v, 0.01)])} format={(v) => dec(v, 2)} />
          <NumField label="Start x₀,₁" value={x0[0]} min={-LIM} max={LIM} step={0.01} onChange={(v) => moveX([snap(v, 0.01), x0[1]])} format={(v) => dec(v, 2)} />
          <NumField label="Start x₀,₂" value={x0[1]} min={-LIM} max={LIM} step={0.01} onChange={(v) => moveX([x0[0], snap(v, 0.01)])} format={(v) => dec(v, 2)} />
        </ControlGrid>
        <ButtonRow label="Run">
          <ActionButton onClick={() => advance(1)} disabled={infeasible}>Step</ActionButton>
          <ActionButton onClick={() => advance(50)} disabled={infeasible}>Run 50 steps</ActionButton>
          <ResetButton onClick={reset} />
        </ButtonRow>
      </div>
      <Lines>
        <p>{`k = ${k} · x_k = (${dec(x[0], 6)}, ${dec(x[1], 6)}) · f(x_k) = ${dec(fk, 6)}`}</p>
        <p>{`‖x_k‖² = ${dec(sqNorm(x), 6)} · c_k = ${dec(c, 6)}`}</p>
        <p>{`f⋆ = ${sci(fStar, 3)} · f(x_k) − f⋆ = ${sci(Math.max(0, gapAbs), 3)}`}</p>
        <p>{lastDec === null ? 'no step taken yet' : `f decreased by ${sci(Math.max(0, lastDec), 3)} in the last step`}</p>
        {infeasible ? <p className="font-semibold">start point is infeasible (‖x0‖ &lt; 1): drag it outside the disk</p> : null}
        {aNorm >= 1 ? <p className="font-semibold">target is feasible: the optimum is a itself (f⋆ = 0)</p> : null}
        {aNorm === 0 ? <p className="font-semibold">every point of the circle is optimal (f⋆ = 1)</p> : null}
        {!infeasible && status === 'stationary' ? <p className="font-semibold">stationary point of the procedure, not the global minimizer</p> : null}
        {!infeasible && status === 'converged' ? <p className="font-semibold">converged to the global minimizer</p> : null}
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch15Visual({ id }: { id: string }) {
  switch (id) {
    case 'f15-1':
      return <F151 />
    case 'f15-2':
      return <F152 />
    case 'f15-3':
      return <F153 />
    case 'i15-1':
      return <I151 />
    case 'f15-4':
      return <F154 />
    case 'f15-5':
      return <F155 />
    case 'i15-2':
      return <I152 />
    default:
      return null
  }
}
