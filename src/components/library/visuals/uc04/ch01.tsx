import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, SliderField, Stat, StatGrid } from '@/components/long-form/chart-kit'
import { Scene3D, type Scene3DLine } from '@/components/library/surface-kit'
import type { Quad3 } from '@/components/library/view3d'
import {
  ActionButton,
  AngleArc,
  Arrow,
  ButtonRow,
  DragPoint,
  Dot,
  LegendItem,
  MatrixInput,
  Plane,
  PlaneText,
  PolyLine,
  Poly,
  Ring,
  RightAngle,
  Segment,
  SeriesLine,
  fmt,
  type Vec2,
} from '@/components/library/viz-kit'
import { Brace, Fig, LegendList, Lines, OnOff, Panel, PanelGrid, ToolRow } from './shared'
import { add3, faceQuad, scale3, type P3 } from './vec3'
import {
  analyzeDot,
  dihedral,
  F11,
  F11_SUM,
  F12,
  F13,
  fmtSig,
  lawOfCosines,
  medianFacts,
  rot90,
  TACK_DEFAULT,
  TACK_MAX,
  tack,
  TETRA_C1,
  TETRA_C2,
  TETRA_N1,
  TETRA_N2,
  V0,
  V1,
  V2_,
  V3,
} from './math-ch01'

const pair = (v: number[], d = 0): string => `(${v.map((x) => fmt(x, d)).join(', ')})`

/* ───────────────────────── f1-1 ───────────────────────── */

function F11Fig() {
  const { A, B } = F11
  return (
    <Fig
      id="f1-1"
      number="1.1"
      title="Adding vectors head to tail, and subtracting them tail to tail."
      note="Axes are the x and y coordinates in plain units. The two routes from O to (4, 3) show A + B = B + A. The dashed arrow joining the heads of B and A is A − B, pointing from B towards A."
    >
      <Plane x={[-1, 5]} y={[-1, 4]} tickStep={1} maxHeight={380} label="Vectors A = (3, 1) and B = (1, 2) from the origin, their sum A + B = (4, 3) as the diagonal of a parallelogram, and the difference A − B = (2, −1) as the arrow from the head of B to the head of A">
        <Poly pts={[[0, 0], A, F11_SUM, B]} series="lib-c3" opacity={0.08} width={0.5} />
        <Arrow from={A} to={F11_SUM} series="lib-c2" dashed width={2} />
        <Arrow from={B} to={F11_SUM} series="lib-c1" dashed width={2} />
        <Arrow to={A} series="lib-c1" width={2.75} />
        <Arrow to={B} series="lib-c2" width={2.75} />
        <Arrow to={F11_SUM} series="lib-c3" width={4} />
        <Arrow from={B} to={A} series="lib-c4" width={3.5} dashed />
        <PlaneText at={[1.5, 0.5]} series="lib-c1" anchor="middle" offset={[10, 20]}>A = (3, 1)</PlaneText>
        <PlaneText at={[0.5, 1]} series="lib-c2" anchor="end" offset={[-10, 4]}>B = (1, 2)</PlaneText>
        <PlaneText at={[2, 1.5]} series="lib-c3" anchor="end" offset={[-8, -12]}>A + B = (4, 3)</PlaneText>
        <PlaneText at={[2, 1.5]} series="lib-c4" anchor="start" offset={[12, 22]}>A − B = (2, −1)</PlaneText>
        <Dot at={[0, 0]} r={3.5} label="O" labelOffset={[-14, 16]} />
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">A = (3, 1), and its dashed copy from (1, 2)</LegendItem>
        <LegendItem series="lib-c2">B = (1, 2), and its dashed copy from (3, 1)</LegendItem>
        <LegendItem series="lib-c3">A + B = (4, 3)</LegendItem>
        <LegendItem series="lib-c4">A − B = (2, −1), from the head of B to the head of A</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f1-2 ───────────────────────── */

function F12Fig() {
  const { A, B, C } = F12
  const m = medianFacts()
  return (
    <Fig
      id="f1-2"
      number="1.2"
      title="The three medians of a triangle meet at its centroid, two thirds of the way along each."
      note="The coordinates are in plain units. Each median is cut by G into a long piece and a short piece in the ratio 2:1. G is the average of the three vertices."
    >
      <Plane x={[0, 8]} y={[0, 7]} tickStep={1} maxHeight={420} label="Triangle with vertices A = (1, 1), B = (7, 2), C = (3, 6), its three medians and their common point, the centroid G = (11/3, 3), which cuts the median from A into pieces of length 3.33 and 1.67">
        <Segment a={A} b={B} className="stroke-ink-muted" width={1.5} />
        <Segment a={B} b={C} className="stroke-ink-muted" width={1.5} />
        <Segment a={C} b={A} className="stroke-ink-muted" width={1.5} />
        <PolyLine pts={[A, m.mBC]} series="lib-c1" width={2.25} />
        <PolyLine pts={[B, m.mAC]} series="lib-c2" width={2.25} />
        <PolyLine pts={[C, m.mAB]} series="lib-c4" width={2.25} />
        <Brace a={A} b={m.G} off={0.32} label="2/3 · 3.33" labelGap={0.55} />
        <Brace a={m.G} b={m.mBC} off={0.32} label="1/3 · 1.67" labelGap={0.55} />
        <Dot at={A} r={5} label="A" labelOffset={[-16, 16]} />
        <Dot at={B} r={5} label="B" labelOffset={[8, 16]} />
        <Dot at={C} r={5} label="C" labelOffset={[8, -8]} />
        <Ring at={m.mBC} series="lib-c1" r={4.5} label="(5, 4)" labelOffset={[8, -6]} />
        <Ring at={m.mAC} series="lib-c2" r={4.5} label="(2, 3.5)" labelOffset={[-62, -2]} />
        <Ring at={m.mAB} series="lib-c4" r={4.5} label="(4, 1.5)" labelOffset={[-18, 24]} />
        <Dot at={m.G} className="fill-[var(--lib-c3)]" r={7} label="G = (11/3, 3)" labelOffset={[-36, 28]} />
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">median from A to the midpoint (5, 4) of BC</LegendItem>
        <LegendItem series="lib-c2">median from B to the midpoint (2, 3.5) of AC</LegendItem>
        <LegendItem series="lib-c4">median from C to the midpoint (4, 1.5) of AB</LegendItem>
        <LegendItem series="lib-c3">G = (A + B + C)/3 = (11/3, 3)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f1-3 ───────────────────────── */

function F13Fig() {
  const { A, B } = F13
  const L = lawOfCosines()
  const foot = L.proj
  const aAngle = Math.atan2(A[1], A[0])
  const bAngle = Math.atan2(B[1], B[0])
  return (
    <Fig
      id="f1-3"
      number="1.3"
      title="Two vectors, the triangle they span, and the shadow of one on the other."
      note="Axes are plain coordinates. The triangle with sides A, B and A − B obeys the law of cosines; comparing it with the algebraic expansion of (A − B)·(A − B) gives A·B. The thick segment is the projection of B on A."
    >
      <Plane x={[-1, 6]} y={[-3, 4]} tickStep={1} maxHeight={420} label={`Vectors A = (4, 1) and B = (1, 3), the dashed third side A − B = (3, −2), the angle θ ≈ ${fmt(L.thetaDeg, 1)}° between A and B, and the projection of B on A, the thick segment from the origin to (1.647, 0.412)`}>
        <Arrow from={B} to={A} series="lib-c4" dashed width={2.25} />
        <Arrow to={A} series="lib-c1" width={2.75} />
        <Arrow to={B} series="lib-c2" width={2.75} />
        <Segment a={B} b={foot} className="stroke-ink-muted" dashed width={1.25} />
        <PolyLine pts={[[0, 0], foot]} series="lib-c3" width={5} />
        <RightAngle at={foot} a={[-A[0], -A[1]]} b={[B[0] - foot[0], B[1] - foot[1]]} size={0.22} />
        <AngleArc from={aAngle} sweep={bAngle - aAngle} r={0.9} series="lib-c4" arrow={false} />
        <PlaneText at={[1.55, 1.05]} offset={[2, -2]}>θ ≈ {fmt(L.thetaDeg, 1)}°</PlaneText>
        <PlaneText at={[2, 0.5]} series="lib-c1" anchor="middle" offset={[16, 24]}>A: √17</PlaneText>
        <PlaneText at={[0.5, 1.5]} series="lib-c2" anchor="end" offset={[-8, 0]}>B: √10</PlaneText>
        <PlaneText at={[2.5, 2]} series="lib-c4" anchor="start" offset={[10, -4]}>A − B: √13</PlaneText>
        <PlaneText at={[0.8, 0.2]} series="lib-c3" anchor="middle" offset={[0, 28]}>projection</PlaneText>
        <PlaneText at={[-0.8, -1.6]} offset={[0, 0]}>13 = 17 + 10 − 2·7</PlaneText>
        <PlaneText at={[-0.8, -2.3]} className="fill-ink-muted text-[12px]">A·B = 7, comp = 7/√17 ≈ 1.698</PlaneText>
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">A = (4, 1), length √17</LegendItem>
        <LegendItem series="lib-c2">B = (1, 3), length √10</LegendItem>
        <LegendItem series="lib-c4">A − B = (3, −2), length √13 (dashed, from the head of B to the head of A)</LegendItem>
        <LegendItem series="lib-c3">projection of B on A = (28/17, 7/17) ≈ (1.647, 0.412)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i1-1 ───────────────────────── */

const DOT_DEFAULT = { A: [4, 1] as Vec2, B: [1, 3] as Vec2 }

function I11Fig() {
  const [A, setA] = useState<Vec2>(DOT_DEFAULT.A)
  const [B, setB] = useState<Vec2>(DOT_DEFAULT.B)
  const [projB, setProjB] = useState(true)
  const [projA, setProjA] = useState(false)
  const [tri, setTri] = useState(false)
  const r = useMemo(() => analyzeDot(A, B), [A, B])
  const reset = () => {
    setA(DOT_DEFAULT.A)
    setB(DOT_DEFAULT.B)
    setProjB(true)
    setProjA(false)
    setTri(false)
  }
  const aAngle = Math.atan2(A[1], A[0])
  const sweep = r.thetaDeg === null ? 0 : ((B[0] * A[1] - B[1] * A[0] > 0 ? -1 : 1) * r.thetaDeg * Math.PI) / 180
  const showGeo = !r.zero
  const perpLen = (foot: Vec2 | null, tip: Vec2): number => (foot ? Math.hypot(tip[0] - foot[0], tip[1] - foot[1]) : 0)
  const label = `Plane with vectors A = (${fmt(A[0], 1)}, ${fmt(A[1], 1)}) and B = (${fmt(B[0], 1)}, ${fmt(B[1], 1)}) from the origin. ${r.zero ? r.status : `A·B = ${fmt(r.dot, 3)}, angle ${fmt(r.thetaDeg ?? 0, 2)} degrees, ${r.status}`}`
  return (
    <Fig
      id="i1-1"
      number="1.4"
      kind="Interactive"
      title="Drag two vectors and watch the dot product, the angle and the projection."
      note="Axes are plain x and y coordinates. Dragging changes the vectors; A·B, the angle and the projection change together. The identity A·B = |A||B|cos θ holds at every position, and the status line follows the sign of the cosine."
    >
      <Plane x={[-6, 6]} y={[-6, 6]} tickStep={1} maxHeight={480} label={label}>
        {tri && showGeo ? <Arrow from={B} to={A} series="lib-c4" dashed width={1.75} /> : null}
        {showGeo && r.thetaDeg !== null && r.parallel === 'none' ? <AngleArc from={aAngle} sweep={sweep} r={Math.min(1.1, 0.4 * Math.min(r.normA, r.normB) + 0.2)} series="lib-c4" arrow={false} /> : null}
        {projB && r.proj ? (
          <>
            {perpLen(r.proj, B) > 1e-6 && showGeo ? <Segment a={B} b={r.proj} className="stroke-ink-muted" dashed width={1.25} /> : null}
            <PolyLine pts={[[0, 0], r.proj]} series="lib-c3" width={5} />
          </>
        ) : null}
        {projA && r.projAonB ? (
          <>
            {perpLen(r.projAonB, A) > 1e-6 && showGeo ? <Segment a={A} b={r.projAonB} className="stroke-ink-muted" dashed width={1.25} /> : null}
            <PolyLine pts={[[0, 0], r.projAonB]} series="lib-c3" width={5} dashed />
          </>
        ) : null}
        <Arrow to={A} series="lib-c1" label="A" labelOffset={[8, 16]} />
        <Arrow to={B} series="lib-c2" label="B" labelOffset={[8, -10]} />
        <DragPoint at={A} onChange={setA} label="Head of A" series="lib-c1" snap={0.1} step={0.1} shiftFactor={10} />
        <DragPoint at={B} onChange={setB} label="Head of B" series="lib-c2" snap={0.1} step={0.1} shiftFactor={10} />
      </Plane>
      <div className="mt-5 flex flex-wrap items-start gap-x-8 gap-y-4">
        <MatrixInput label="A" value={[[A[0], A[1]]]} min={-6} max={6} onChange={(m) => setA([m[0][0], m[0][1]])} message="enter a number between −6 and 6" invalidMessage="enter a number between −6 and 6" />
        <MatrixInput label="B" value={[[B[0], B[1]]]} min={-6} max={6} onChange={(m) => setB([m[0][0], m[0][1]])} message="enter a number between −6 and 6" invalidMessage="enter a number between −6 and 6" />
      </div>
      <ToolRow>
        <OnOff label="show projection of B on A" value={projB} onChange={setProjB} />
        <OnOff label="show projection of A on B" value={projA} onChange={setProjA} />
        <OnOff label="show A−B triangle" value={tri} onChange={setTri} />
      </ToolRow>
      <ButtonRow label="Actions">
        <ActionButton onClick={() => setB(rot90(A) as Vec2)}>Perpendicular</ActionButton>
        <ResetButton onClick={reset} />
      </ButtonRow>
      <div className="mt-4">
        <StatGrid cols={4}>
          <Stat label="A · B" value={fmt(r.dot, 3)} emphasis />
          <Stat label="|A|" value={fmt(r.normA, 3)} />
          <Stat label="|B|" value={fmt(r.normB, 3)} />
          <Stat label="cos θ" value={r.cos === null ? '—' : fmtSig(r.cos)} />
          <Stat label="θ" value={r.thetaDeg === null ? '—' : `${fmt(r.thetaDeg, 2)}°`} />
          <Stat label="comp_A B" value={r.comp === null ? '—' : fmt(r.comp, 3)} />
          <Stat label="proj_A B" value={r.proj === null ? '—' : pair(r.proj, 3)} />
        </StatGrid>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-ink" aria-live="polite">
        {r.status}
      </p>
      <LegendList>
        <LegendItem series="lib-c1">A</LegendItem>
        <LegendItem series="lib-c2">B</LegendItem>
        <LegendItem series="lib-c3">projection (thick), with the dashed perpendicular from the head</LegendItem>
        <LegendItem series="lib-c4">angle between A and B{tri ? '; dashed arrow A − B' : ''}</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i1-2 ───────────────────────── */

function I12Fig() {
  const [alpha, setAlpha] = useState(TACK_DEFAULT.alpha)
  const [beta, setBeta] = useState(TACK_DEFAULT.beta)
  const t = useMemo(() => tack(alpha, beta), [alpha, beta])
  const a = (alpha * Math.PI) / 180
  const sDir: Vec2 = [Math.cos(a), Math.sin(a)]
  const bDir: Vec2 = [Math.cos(a + (beta * Math.PI) / 180), Math.sin(a + (beta * Math.PI) / 180)]
  const reset = () => {
    setAlpha(TACK_DEFAULT.alpha)
    setBeta(TACK_DEFAULT.beta)
  }
  const tipRight = t.w2[0] >= 0
  return (
    <Fig
      id="i1-2"
      number="1.5"
      kind="Interactive"
      title="Tacking: the wind projected twice can push a boat against the wind."
      note="The axes show the horizontal and vertical components of the forces, with the wind strength equal to 1. Moving α and β changes the sail and keel directions; the wind itself stays fixed. The arrow w2 points against the wind when α + β exceeds 90°, and one eighth is the largest backward fraction in this model."
    >
      <Plane x={[-1.2, 1.2]} y={[-0.2, 1.2]} tickStep={0.2} maxHeight={420} label={`The wind w = (1, 0), its projection w1 on the line perpendicular to the sail at angle ${fmt(alpha, 1)} degrees, and the second projection w2 on the boat axis at angle ${fmt(alpha + beta, 1)} degrees; w2 = (${fmt(t.x, 4)}, ${fmt(t.y, 4)}), ${t.status}`}>
        <SeriesLine p={[0, 0]} d={[0, 1]} muted dashed width={1.25} />
        <SeriesLine p={[0, 0]} d={sDir} muted width={1.25} />
        <SeriesLine p={[0, 0]} d={bDir} muted width={1.25} />
        <AngleArc from={0} sweep={a} r={0.28} series="lib-ink" arrow={false} width={1.5} />
        <AngleArc from={a} sweep={(beta * Math.PI) / 180} r={0.4} series="lib-ink" arrow={false} width={1.5} />
        <Arrow to={[1, 0]} series="lib-c1" label="w" labelOffset={[-4, -10]} />
        <Arrow to={t.w1} series="lib-c2" width={2.5} />
        <Arrow to={t.w2} series="lib-c3" width={4} />
        <PlaneText at={t.w2} series="lib-c3" anchor={tipRight ? 'start' : 'end'} offset={[tipRight ? 10 : -10, -10]}>w₂ = ({fmt(t.x, 3)}, {fmt(t.y, 3)})</PlaneText>
        {alpha > 0 ? <PlaneText at={[0.28 * Math.cos(a / 2), 0.28 * Math.sin(a / 2)]} offset={[8, 14]} className="fill-ink text-[12px]">α</PlaneText> : null}
        {beta > 0 ? <PlaneText at={[0.4 * Math.cos(a + (beta * Math.PI) / 360), 0.4 * Math.sin(a + (beta * Math.PI) / 360)]} offset={[-14, -6]} className="fill-ink text-[12px]">β</PlaneText> : null}
      </Plane>
      <div className="mt-5">
        <ControlGrid max={2}>
          <SliderField label="α, angle of the line perpendicular to the sail" unit="°" value={alpha} min={0} max={TACK_MAX} step={0.5} onChange={setAlpha} format={(v) => `${fmt(v, 1)}°`} />
          <SliderField label="β, angle from that line to the boat axis" unit="°" value={beta} min={0} max={TACK_MAX} step={0.5} onChange={setBeta} format={(v) => `${fmt(v, 1)}°`} />
        </ControlGrid>
      </div>
      <ButtonRow label="Actions">
        <ActionButton
          onClick={() => {
            setAlpha(60)
            setBeta(60)
          }}
        >
          Best setting
        </ActionButton>
        <ResetButton onClick={reset} />
      </ButtonRow>
      <div className="mt-4">
        <StatGrid cols={3}>
          <Stat label="α + β" value={`${fmt(t.sumDeg, 1)}°`} />
          <Stat label="x-component of w₂" value={fmt(t.x, 4)} sub={`${fmt(t.pct, 1)} % of the wind`} emphasis />
          <Stat label="y-component of w₂" value={fmt(t.y, 4)} />
          <Stat label="|w₁| = cos α" value={fmt(t.len1, 4)} />
          <Stat label="|w₂| = cos α cos β" value={fmt(t.len2, 4)} />
        </StatGrid>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-ink" aria-live="polite">
        {t.status}
      </p>
      <LegendList>
        <LegendItem series="lib-c1">wind w = (1, 0)</LegendItem>
        <LegendItem series="lib-c2">w₁, the wind projected on the line perpendicular to the sail</LegendItem>
        <LegendItem series="lib-c3">w₂, w₁ projected on the boat axis (dashed vertical line: x = 0)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f1-4 ───────────────────────── */

const CUBE: P3[] = [
  [0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0],
  [0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1],
]
const CUBE_EDGES: [number, number][] = [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]]

function F14Fig() {
  const d = dihedral()
  const lines = useMemo<Scene3DLine[]>(() => {
    const L: Scene3DLine[] = CUBE_EDGES.map(([i, j]) => ({ pts: [CUBE[i], CUBE[j]], series: 'muted', width: 1, opacity: 0.7 }))
    const tet: [P3, P3][] = [[V0, V2_], [V0, V3], [V1, V2_], [V1, V3], [V2_, V3]]
    tet.forEach(([p, q]) => L.push({ pts: [p, q], series: 'lib-c1', width: 3 }))
    L.push({ pts: [V0, V1], series: 'lib-c4', width: 4.5 })
    L.push({ pts: [TETRA_C1, add3(TETRA_C1, scale3(TETRA_N1, 0.5))], series: 'lib-c1', width: 2.75, arrow: 'end' })
    L.push({ pts: [TETRA_C2, add3(TETRA_C2, scale3(TETRA_N2, 0.5))], series: 'lib-c2', width: 2.75, arrow: 'end' })
    return L
  }, [])
  const quads = useMemo<Quad3[]>(() => [{ ...faceQuad(V0, V1, V3), series: 'lib-c1' }, { ...faceQuad(V0, V1, V2_), series: 'lib-c2' }], [])
  const bounds = useMemo<[[number, number], [number, number], [number, number]]>(() => [[-0.3, 1.3], [-0.3, 1.3], [-0.3, 1.15]], [])
  const view = useMemo<[number, number]>(() => [35, 25], [])
  const ang = (d.dihedralDeg * Math.PI) / 180
  const nFrom = (160.5288 * Math.PI) / 180
  return (
    <Fig
      id="f1-4"
      number="1.6"
      title="A regular tetrahedron inside the unit cube, with the outward normals of two faces."
      note="The cube has side 1. Alternate corners of a cube form a regular tetrahedron. The angle between the outward normals plus the interior dihedral angle is 180°."
    >
      <PanelGrid>
        <Panel title="The cube and the tetrahedron">
          <Scene3D
            view={view}
            bounds={bounds}
            label="The unit cube with the regular tetrahedron on the corners (0,0,0), (1,1,0), (0,1,1), (1,0,1), the shared edge from (0,0,0) to (1,1,0) highlighted, and the outward normals (1,−1,−1) and (−1,1,−1) of the two faces on that edge"
            quads={quads}
            quadOpacity={0.22}
            quadStroke="none"
            lines={lines}
            dots={[V0, V1, V2_, V3].map((p) => ({ at: p, series: 'lib-ink' as const, r: 3.5 }))}
            labels={[
              { at: V0, text: 'V0 (0,0,0)', anchor: 'end', offset: [-8, 14], series: 'lib-ink' },
              { at: V1, text: 'V1 (1,1,0)', offset: [8, 14], series: 'lib-ink' },
              { at: V2_, text: 'V2 (0,1,1)', anchor: 'end', offset: [-8, -8], series: 'lib-ink' },
              { at: V3, text: 'V3 (1,0,1)', offset: [8, -8], series: 'lib-ink' },
              { at: add3(TETRA_C1, scale3(TETRA_N1, 0.5)), text: 'n₁', series: 'lib-c1', offset: [8, 12] },
              { at: add3(TETRA_C2, scale3(TETRA_N2, 0.5)), text: 'n₂', series: 'lib-c2', anchor: 'end', offset: [-8, 12] },
            ]}
            maxHeight={400}
            aspectPad={40}
          />
        </Panel>
        <Panel title="Cross-section, looking along the shared edge">
          <Plane x={[-2, 2.5]} y={[-1.8, 2.2]} tickStep={1} grid={false} bare maxHeight={380} label={`Cross-section: the two faces meet at an angle of ${fmt(d.dihedralDeg, 2)} degrees, and their outward normals make an angle of ${fmt(d.betweenNormalsDeg, 2)} degrees`}>
            <PolyLine pts={[[2.2, 0], [0, 0], [2.2 * Math.cos(ang), 2.2 * Math.sin(ang)]]} series="lib-ink" width={2.5} />
            <Dot at={[0, 0]} className="fill-[var(--lib-c4)]" r={5} />
            <Arrow from={[1, 0]} to={[1, -1.1]} series="lib-c1" width={2.5} />
            <Arrow from={[Math.cos(ang), Math.sin(ang)]} to={[Math.cos(ang) + 1.1 * Math.cos(nFrom), Math.sin(ang) + 1.1 * Math.sin(nFrom)]} series="lib-c2" width={2.5} />
            <Arrow to={[0, -1.1]} series="lib-c1" dotted width={1.5} />
            <Arrow to={[1.1 * Math.cos(nFrom), 1.1 * Math.sin(nFrom)]} series="lib-c2" dotted width={1.5} />
            <AngleArc from={0} sweep={ang} r={0.8} series="lib-c4" arrow={false} />
            <AngleArc from={nFrom} sweep={(d.betweenNormalsDeg * Math.PI) / 180} r={0.5} series="lib-ink" arrow={false} />
            <PlaneText at={[0.95 * Math.cos(ang / 2), 0.95 * Math.sin(ang / 2)]} series="lib-c4" offset={[6, -2]}>{fmt(d.dihedralDeg, 2)}°</PlaneText>
            <PlaneText at={[0.5 * Math.cos(nFrom + 0.95), 0.5 * Math.sin(nFrom + 0.95)]} anchor="end" offset={[-10, 14]}>{fmt(d.betweenNormalsDeg, 2)}°</PlaneText>
            <PlaneText at={[1, -1.1]} series="lib-c1" offset={[6, 12]}>n₁</PlaneText>
            <PlaneText at={[Math.cos(ang) + 1.1 * Math.cos(nFrom), Math.sin(ang) + 1.1 * Math.sin(nFrom)]} series="lib-c2" anchor="end" offset={[-6, -4]}>n₂</PlaneText>
            <PlaneText at={[0, 0]} series="lib-c4" anchor="end" offset={[-10, 16]}>edge V0V1</PlaneText>
          </Plane>
        </Panel>
      </PanelGrid>
      <Lines>
        <p>
          angle between normals {fmt(d.betweenNormalsDeg, 2)}°, dihedral angle {fmt(d.dihedralDeg, 2)}°; (1,−1,−1)·(−1,1,−1) = {d.dot}, each normal has length √3, so cos = −1/3
        </p>
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">face V0 V1 V3 and its outward normal n₁ = (1, −1, −1)</LegendItem>
        <LegendItem series="lib-c2">face V0 V1 V2 and its outward normal n₂ = (−1, 1, −1)</LegendItem>
        <LegendItem series="lib-c4">shared edge V0V1</LegendItem>
      </LegendList>
    </Fig>
  )
}

export function Ch01Visual({ id }: { id: string }) {
  switch (id) {
    case 'f1-1':
      return <F11Fig />
    case 'f1-2':
      return <F12Fig />
    case 'f1-3':
      return <F13Fig />
    case 'i1-1':
      return <I11Fig />
    case 'i1-2':
      return <I12Fig />
    case 'f1-4':
      return <F14Fig />
    default:
      return null
  }
}
