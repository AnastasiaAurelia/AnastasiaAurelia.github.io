import { useId, useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid } from '@/components/long-form/chart-kit'
import { Scene3D, type Scene3DLine } from '@/components/library/surface-kit'
import { surfaceQuads, type Quad3 } from '@/components/library/view3d'
import {
  AngleArc,
  Arrow,
  ButtonRow,
  DragPoint,
  Dot,
  LegendItem,
  MatrixInput,
  Plane,
  PlaneText,
  Poly,
  PolyLine,
  RightAngle,
  SeriesLine,
  StrictSliderField,
  fmt,
  usePlane,
  type Series,
  type Vec2,
} from '@/components/library/viz-kit'
import { Fig, LabelPick, LegendList, Lines, OnOff, PlaneNotes, ToolRow } from './shared'
import { add3, arc3, axes3, faceQuad, fanQuads, planeBoxPolygon, rightAngle3, scale3, sub3, type P3 } from './vec3'
import { aPrime, analyzeDet, checker, crossFacts, DET_DEFAULT, expandColumn, F21, F22_T, F23_M, F24, F25, F26, heightOver, minorMatrix, PLANE_DEFAULT, planeFromPoints, shearTip, tripleFacts } from './math-ch02'

type Box = [[number, number], [number, number], [number, number]]

/* ───────────────────────── f2-1 ───────────────────────── */

function F21Fig() {
  const { A, B } = F21
  const Ap = aPrime(A)
  const h = heightOver(A, B)
  const sum: Vec2 = [A[0] + B[0], A[1] + B[1]]
  const thA = Math.atan2(A[1], A[0])
  const thB = Math.atan2(B[1], B[0])
  const theta = ((thB - thA) * 180) / Math.PI
  return (
    <Fig
      id="f2-1"
      number="2.1"
      title="Rotating A by a quarter turn turns “base times height” into a dot product."
      note="The dashed vector A′ is A turned counterclockwise by 90°. Its dot product with B equals the height of B above the line through A times the length of A, which is the area 11 of the shaded parallelogram."
    >
      <Plane x={[-3, 7]} y={[-1, 6]} tickStep={1} maxHeight={440} label={`Vectors A = (4, 1) and B = (1, 3) from the origin, the shaded parallelogram of area 11, the dashed vector A′ = (−1, 4), the dashed perpendicular from the head of B to the line through A of length 11/√17 ≈ 2.668, and the angle θ ≈ ${fmt(theta, 1)}° between A and B`}>
        <Poly pts={[[0, 0], A, sum, B]} series="lib-c3" opacity={0.18} width={1} />
        <SeriesLine p={[0, 0]} d={A} muted dashed width={1} opacity={0.5} />
        <PolyLine pts={[B, h.foot]} series="lib-c4" dashed width={1.75} />
        <RightAngle at={h.foot} a={[-A[0], -A[1]]} b={h.heightVec} size={0.25} />
        <Arrow to={Ap} series="lib-c4" dashed width={2.25} label="A′ = ⟨−1, 4⟩" labelOffset={[-96, -4]} />
        <RightAngle at={[0, 0]} a={A} b={Ap} size={0.3} />
        <Arrow to={A} series="lib-c1" width={2.75} label="A = ⟨4, 1⟩" labelOffset={[8, 16]} />
        <Arrow to={B} series="lib-c2" width={2.75} label="B = ⟨1, 3⟩" labelOffset={[8, -4]} />
        <AngleArc from={thA} sweep={thB - thA} r={1.5} series="lib-ink" width={1.5} arrow={false} />
        <PlaneText at={[1.75, 0.95]} offset={[4, -4]}>θ ≈ {fmt(theta, 1)}°</PlaneText>
        <PlaneText at={[(B[0] + h.foot[0]) / 2, (B[1] + h.foot[1]) / 2]} series="lib-c4" anchor="start" offset={[8, 0]}>height = 11/√17</PlaneText>
        <PlaneNotes lines={['A′·B = 11 = det(A, B) = area']} at={[7, -0.6]} anchor="end" min={440} />
        <Dot at={[0, 0]} r={3.5} label="O" labelOffset={[-14, 16]} />
      </Plane>
      <Lines>
        <p>A′·B = −1·1 + 4·3 = 11 = det(A, B) = 4·3 − 1·1 = area of the parallelogram; |A| = |A′| = √17 ≈ 4.123; height = 11/√17 ≈ 2.668.</p>
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">A = ⟨4, 1⟩</LegendItem>
        <LegendItem series="lib-c2">B = ⟨1, 3⟩</LegendItem>
        <LegendItem series="lib-c4">A′ = ⟨−1, 4⟩ (dashed) and the height of B above the line through A (dashed)</LegendItem>
        <LegendItem series="lib-c3">parallelogram with edges A and B, area 11</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f2-2 ───────────────────────── */

function F22Fig() {
  const A = F21.A
  const B = F21.B
  const h = heightOver(A, B)
  const unitN: Vec2 = [h.heightVec[0] / h.height, h.heightVec[1] / h.height]
  const base: Vec2 = [A[0] * 2.2, A[1] * 2.2]
  const top: Vec2 = [base[0] + h.heightVec[0], base[1] + h.heightVec[1]]
  const mid: Vec2 = [(base[0] + top[0]) / 2, (base[1] + top[1]) / 2]
  const tips = F22_T.map((t) => shearTip(A, B, t))
  return (
    <Fig
      id="f2-2"
      number="2.2"
      title="Sliding the tip of B parallel to A does not change the area."
      note="A stays fixed and the tip of B slides along a line parallel to A. The base length and the distance between the two parallel lines (the height) do not change, so all three parallelograms have area 11."
    >
      <Plane x={[-1, 12]} y={[-1, 7]} tickStep={1} maxHeight={420} label="Vector A = (4, 1) fixed and the tips B_t = (1, 3) + t(4, 1) for t = 0, 1, 2, namely (1, 3), (5, 4), (9, 5), all on a dashed line parallel to A. The three parallelograms have the same base and the same height 2.67 above the line through the origin and A, so each has determinant 11">
        <SeriesLine p={[0, 0]} d={A} muted width={1.25} />
        <SeriesLine p={B} d={A} series="lib-c4" dashed width={1.75} label="parallel to A" labelAt={0.12} labelOffset={[0, -10]} />
        {[2, 1, 0].map((t) => (
          <Poly key={t} pts={[[0, 0], A, add2(A, tips[t]), tips[t]]} series="lib-c3" opacity={t === 0 ? 0.2 : 0} width={t === 0 ? 1.25 : 1.25} dashed={t > 0} />
        ))}
        {tips.map((p, t) => (
          <Arrow key={t} to={p} series="lib-c2" width={2.5 - t * 0.5} />
        ))}
        <Arrow to={A} series="lib-c1" width={3} label="A" labelOffset={[10, 18]} />
        <Arrow from={mid} to={base} series="lib-ink" width={1.5} />
        <Arrow from={mid} to={top} series="lib-ink" width={1.5} />
        <PlaneText at={mid} anchor="start" offset={[8, 4]}>height 2.67</PlaneText>
        {tips.map((p, t) => (
          <Dot key={t} at={p} r={3.5} className="fill-[var(--lib-c2)]" label={`B${t === 0 ? '₀' : t === 1 ? '₁' : '₂'}`} labelOffset={[-4, -10]} />
        ))}
        <LabelPick at={[-0.8, -0.35]} long={`t = 0, 1, 2 · unit normal (${fmt(unitN[0], 2)}, ${fmt(unitN[1], 2)})`} short="t = 0, 1, 2" min={460} />
      </Plane>
      <Lines>
        <p>det(A, B_t) = 4·(3 + t) − 1·(1 + 4t) = 11 for every t: det = 11, 11, 11. Every parallelogram has base |A| = √17 and height 11/√17 ≈ 2.668; the unit normal is ({fmt(unitN[0], 2)}, {fmt(unitN[1], 2)}).</p>
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">A = ⟨4, 1⟩ (fixed)</LegendItem>
        <LegendItem series="lib-c2">B₀ = ⟨1, 3⟩, B₁ = ⟨5, 4⟩, B₂ = ⟨9, 5⟩ (progressively lighter)</LegendItem>
        <LegendItem series="lib-c4">line through the tips, parallel to A (dashed)</LegendItem>
        <LegendItem series="lib-c3">t = 0 filled; t = 1 and t = 2 dashed outlines</LegendItem>
      </LegendList>
    </Fig>
  )
}
const add2 = (a: Vec2, b: Vec2): Vec2 => [a[0] + b[0], a[1] + b[1]]

/* ───────────────────────── i2-1 ───────────────────────── */

/** Polygon filled with diagonal hatching in a series colour (used for negative orientation). */
function HatchPoly({ pts, series }: { pts: Vec2[]; series: Series }) {
  const { sx, sy } = usePlane()
  const id = useId().replace(/:/g, '')
  return (
    <g>
      <defs>
        <pattern id={`${id}-hatch`} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="7" style={{ stroke: `var(--${series})` }} strokeWidth={2} />
        </pattern>
      </defs>
      <polygon points={pts.map((p) => `${sx(p[0])},${sy(p[1])}`).join(' ')} fill={`url(#${id}-hatch)`} fillOpacity={0.55} style={{ stroke: `var(--${series})` }} strokeWidth={1.5} />
    </g>
  )
}

function I21Fig() {
  const [A, setA] = useState<Vec2>(DET_DEFAULT.A)
  const [B, setB] = useState<Vec2>(DET_DEFAULT.B)
  const [t, setT] = useState(DET_DEFAULT.t)
  const [tri, setTri] = useState(false)
  const [ap, setAp] = useState(false)
  const [ang, setAng] = useState(true)
  const r = useMemo(() => analyzeDet(A, B, t), [A, B, t])
  const reset = () => {
    setA(DET_DEFAULT.A)
    setB(DET_DEFAULT.B)
    setT(DET_DEFAULT.t)
    setTri(false)
    setAp(false)
    setAng(true)
  }
  const Bd = r.B
  const sum = add2(A, Bd)
  const draw = !r.zeroA && !r.zeroB
  const thA = Math.atan2(A[1], A[0])
  const thRad = r.thetaDeg === null ? 0 : (r.thetaDeg * Math.PI) / 180
  const Ap = aPrime(A)
  const arcR = Math.min(1.4, 0.4 * Math.min(Math.hypot(...A), Math.hypot(...Bd)) + 0.2)
  const label = `Plane with vectors A = (${fmt(A[0], 1)}, ${fmt(A[1], 1)}) and B = (${fmt(Bd[0], 1)}, ${fmt(Bd[1], 1)}) and the parallelogram they span. det = ${fmt(r.det, 1)}, area ${fmt(r.area, 1)}, ${r.note ?? r.orientation}`
  return (
    <Fig
      id="i2-1"
      number="2.3"
      kind="Interactive"
      title="Drag two vectors and watch the signed area."
      note="The shaded parallelogram has edges A and B. Its area is |det(A, B)|. Hatching and the word “clockwise” mark negative determinants. Dragging B across the line through A changes the sign; the shear slider changes B along a line parallel to A and leaves det unchanged."
    >
      <Plane x={[-7, 7]} y={[-7, 7]} tickStep={1} maxHeight={480} label={label}>
        {draw && !r.parallel ? (r.det > 0 ? <Poly pts={[[0, 0], A, sum, Bd]} series="lib-c3" opacity={0.25} width={1.25} /> : <HatchPoly pts={[[0, 0], A, sum, Bd]} series="lib-c3" />) : null}
        {draw && tri ? <Poly pts={[[0, 0], A, Bd]} series="lib-c3" opacity={0} width={2.25} /> : null}
        {draw && ap ? (
          <>
            <Arrow to={Ap} series="lib-c4" dashed width={2} label="A′" labelOffset={[8, -6]} />
            <RightAngle at={[0, 0]} a={A} b={Ap} size={0.4} />
          </>
        ) : null}
        {draw && ang && r.showAngle ? <AngleArc from={thA} sweep={thRad} r={arcR} series="lib-ink" width={1.5} /> : null}
        {t !== 0 && !r.zeroB ? <Arrow to={B} series="lib-c2" dotted muted width={1.5} /> : null}
        <Arrow to={A} series="lib-c1" label="A" labelOffset={[8, 16]} />
        <Arrow to={Bd} series="lib-c2" label={t !== 0 ? 'B + tA' : 'B'} labelOffset={[8, -10]} />
        <DragPoint at={A} onChange={setA} label="Head of A" series="lib-c1" snap={0.5} step={0.5} shiftFactor={2} />
        <DragPoint at={B} onChange={setB} label="Head of B" series="lib-c2" snap={0.5} step={0.5} shiftFactor={2} />
      </Plane>
      <div className="mt-5 flex flex-wrap items-start gap-x-8 gap-y-4">
        <MatrixInput label="A = (a1, a2)" value={[[A[0], A[1]]]} min={-6} max={6} onChange={(m) => setA([m[0][0], m[0][1]])} message="enter a number between −6 and 6" invalidMessage="enter a number between −6 and 6" />
        <MatrixInput label="B = (b1, b2)" value={[[B[0], B[1]]]} min={-6} max={6} onChange={(m) => setB([m[0][0], m[0][1]])} message="enter a number between −6 and 6" invalidMessage="enter a number between −6 and 6" />
      </div>
      <div className="mt-4">
        <ControlGrid max={2}>
          <StrictSliderField name="shear t" message="enter a number between −3 and 3" label="shear t (B becomes B + t·A)" value={t} min={-3} max={3} step={0.1} onChange={setT} format={(v) => fmt(v, 1)} />
        </ControlGrid>
      </div>
      <ToolRow>
        <OnOff label="show triangle" value={tri} onChange={setTri} />
        <OnOff label="show A′" value={ap} onChange={setAp} />
        <OnOff label="show angle" value={ang} onChange={setAng} />
      </ToolRow>
      <ButtonRow label="Actions">
        <ResetButton onClick={reset} />
      </ButtonRow>
      <div className="mt-4">
        <StatGrid cols={3}>
          <Stat label="det(A, B) = a1·b2 − a2·b1" value={fmt(r.det, 1)} emphasis />
          <Stat label="parallelogram area |det|" value={fmt(r.area, 1)} />
          <Stat label="triangle area |det|/2" value={fmt(r.triangle, 1)} />
          <Stat label="|A||B| sin θ" value={fmt(r.sinForm, 1)} />
          <Stat label="θ" value={r.thetaDeg === null ? 'angle undefined' : `${fmt(r.thetaDeg, 1)}°`} />
        </StatGrid>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-ink" aria-live="polite">
        {r.note ?? `Orientation: ${r.orientation}.`}
      </p>
      <LegendList>
        <LegendItem series="lib-c1">A (first edge)</LegendItem>
        <LegendItem series="lib-c2">B{t !== 0 ? ' + t·A, shown solid; the dotted arrow is the original B' : ' (second edge)'}</LegendItem>
        <LegendItem series="lib-c3">parallelogram, plain when det &gt; 0, hatched when det &lt; 0{tri ? '; triangle outline = half the area' : ''}</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f2-3 ───────────────────────── */

function CofactorPanel({ tag, row, col }: { tag: string; row: number; col: number }) {
  const M = F23_M
  const minor = minorMatrix(M, row, col)
  const { terms } = expandColumn(M, col)
  const t = terms[row]
  const mFmt = (v: number) => String(v).replace('-', '−')
  const sign = checker(row, col)
  return (
    <div className="min-w-0 rounded-sm border border-line p-3">
      <p className="label-mono mb-2 text-ink-muted">
        ({tag}) entry a{row + 1}
        {col + 1} = {mFmt(t.entry)}
      </p>
      <div role="img" aria-label={`Matrix M with the entry in row ${row + 1}, column ${col + 1} (${mFmt(t.entry)}) highlighted and its row and column struck out; surviving minor ${minor.map((r) => r.map(mFmt).join(' ')).join(' / ')}`} className="mx-auto grid w-max grid-cols-3 gap-x-1 gap-y-1 font-mono text-base tabular-nums">
        {M.map((rr, i) =>
          rr.map((v, j) => {
            const hit = i === row && j === col
            const struck = !hit && (i === row || j === col)
            return (
              <span
                key={`${i}${j}`}
                className={`px-2.5 py-1 text-center ${struck ? 'text-ink-muted line-through opacity-60' : ''} ${hit ? 'rounded-sm font-bold' : ''}`}
                style={hit ? { background: 'color-mix(in srgb, var(--lib-c3) 28%, transparent)', color: 'var(--lib-c3)' } : struck ? undefined : { color: 'var(--lib-c1)' }}
              >
                {mFmt(v)}
              </span>
            )
          }),
        )}
      </div>
      <p className="mt-3 text-sm leading-relaxed text-ink">
        minor{' '}
        <span className="font-mono" style={{ color: 'var(--lib-c1)' }}>
          |{mFmt(minor[0][0])} {mFmt(minor[0][1])}; {mFmt(minor[1][0])} {mFmt(minor[1][1])}| = {mFmt(t.minor)}
        </span>
        <br />
        sign{' '}
        <span className="font-mono font-bold" style={{ color: 'var(--lib-c2)' }}>
          {sign > 0 ? '+' : '−'}
        </span>
        {sign < 0 ? <>, cofactor {t.cofactor > 0 ? '+' : ''}{mFmt(t.cofactor)}</> : null}
        <br />
        term{' '}
        <span className="font-mono font-bold" style={{ color: 'var(--lib-c3)' }}>
          {mFmt(t.entry)}·{mFmt(t.cofactor)} = {mFmt(t.term)}
        </span>
      </p>
    </div>
  )
}

function F23Fig() {
  const used = new Set(['0,1', '1,1', '2,1'])
  return (
    <Fig
      id="f2-3"
      number="2.4"
      title="Cofactor expansion along column 2 of a 3 by 3 determinant."
      note="The sign belongs to the position of the entry in the checkerboard, not to the entry itself. The three terms 0, 18 and 5 add up to 23, the same value as the expansion along row 1."
    >
      <p className="mb-3 text-sm text-ink-muted">M = rows ⟨2, 0, 1⟩, ⟨1, 3, −2⟩, ⟨4, 1, 5⟩; expand along column 2.</p>
      <div className="@container">
        <div className="grid grid-cols-1 gap-4 @min-[44rem]:grid-cols-3">
          <CofactorPanel tag="a" row={1} col={1} />
          <CofactorPanel tag="b" row={2} col={1} />
          <CofactorPanel tag="c" row={0} col={1} />
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-3">
        <p className="font-mono text-base text-ink" aria-live="polite">
          0 + 18 + 5 = <span className="font-bold">23</span>
        </p>
        <div role="img" aria-label="Checkerboard of signs: plus minus plus, minus plus minus, plus minus plus; the positions in column 2 are outlined" className="grid w-max grid-cols-3 gap-1 font-mono text-sm">
          {[0, 1, 2].map((i) =>
            [0, 1, 2].map((j) => (
              <span key={`${i}${j}`} className={`h-6 w-6 text-center leading-6 ${used.has(`${i},${j}`) ? 'rounded-sm border-2 font-bold' : 'text-ink-muted'}`} style={used.has(`${i},${j}`) ? { borderColor: 'var(--lib-c2)', color: 'var(--lib-c2)' } : undefined}>
                {checker(i, j) > 0 ? '+' : '−'}
              </span>
            )),
          )}
        </div>
      </div>
      <LegendList>
        <LegendItem series="lib-c3">highlighted entry and its product term</LegendItem>
        <LegendItem series="lib-c1">surviving 2 by 2 minor (struck-out row and column in grey)</LegendItem>
        <LegendItem series="lib-c2">checkerboard sign of the position</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── 3-D helpers ───────────────────────── */

const P3_ORIGIN: P3 = [0, 0, 0]
const lineOf = (pts: P3[], series: Scene3DLine['series'], width = 2.5, extra: Partial<Scene3DLine> = {}): Scene3DLine => ({ pts, series, width, ...extra })
const arrow3 = (from: P3, to: P3, series: Scene3DLine['series'], width = 2.75, extra: Partial<Scene3DLine> = {}): Scene3DLine => lineOf([from, to], series, width, { arrow: 'end', ...extra })
const VIEW: [number, number] = [35, 25]

/* ───────────────────────── f2-4 ───────────────────────── */

function F24Fig() {
  const { A, B } = F24
  const f = crossFacts()
  const centre: P3 = [1, 1, 1.5]
  const tip = add3(centre, f.n)
  const bounds: Box = [[0, 4], [-6, 2], [0, 4]]
  const ax = useMemo(() => axes3(bounds), [])
  const lines = useMemo<Scene3DLine[]>(() => {
    const sum = add3(A, B)
    return [
      ...ax.lines,
      lineOf([A, sum, B], 'lib-c3', 1.5),
      arrow3(P3_ORIGIN, A, 'lib-c1'),
      arrow3(P3_ORIGIN, B, 'lib-c2'),
      arrow3(centre, tip, 'lib-c3', 4),
      lineOf(rightAngle3(centre, A, f.n, 0.5), 'lib-ink', 1.25),
      lineOf(rightAngle3(centre, B, f.n, 0.5), 'lib-ink', 1.25),
      lineOf(arc3(P3_ORIGIN, A, B, 0.8), 'lib-ink', 1.5),
    ]
  }, [ax, A, B, f.n])
  const quads = useMemo<Quad3[]>(() => [faceQuad(P3_ORIGIN, A, add3(A, B), B)], [A, B])
  return (
    <Fig
      id="f2-4"
      number="2.5"
      title="The cross product is perpendicular to the parallelogram, and its length is the parallelogram’s area."
      note="The thumb of the right hand points along A×B when the fingers curl from A towards B. The length 7 of the arrow equals the area of the shaded parallelogram, and swapping A and B would reverse the arrow."
    >
      <Scene3D
        view={VIEW}
        bounds={bounds}
        label="Vectors A = (2, 1, 0) and B = (0, 1, 3) from the origin spanning a shaded parallelogram, and the thick arrow A×B = (3, −6, 2) of length 7 drawn from the parallelogram’s centre perpendicular to it, with right-angle marks and the angle θ between A and B"
        quads={quads}
        quadSeries="lib-c3"
        quadOpacity={0.25}
        lines={lines}
        dots={[{ at: P3_ORIGIN, series: 'lib-ink', r: 3 }]}
        labels={[
          ...ax.labels,
          { at: A, text: 'A', series: 'lib-c1', offset: [8, 14] },
          { at: B, text: 'B', series: 'lib-c2', offset: [-4, -8] },
          { at: tip, text: 'A×B = ⟨3, −6, 2⟩, length 7', series: 'lib-c3', anchor: 'end', offset: [-8, -6] },
          { at: [0.45, 0.5, 0.55], text: `θ ≈ ${fmt(f.thetaDeg, 1)}°`, series: 'lib-ink', offset: [-6, 18], anchor: 'end' },
        ]}
        maxHeight={420}
        aspectPad={30}
      />
      <HandInset />
      <Lines>
        <p>
          A×B = ⟨1·3 − 0·1, 0·0 − 2·3, 2·1 − 1·0⟩ = ⟨3, −6, 2⟩, length √(9 + 36 + 4) = 7. cos θ = 1/√50, sin θ = 7/√50, |A||B| sin θ = √5·√10·7/√50 = 7.
        </p>
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">A = ⟨2, 1, 0⟩</LegendItem>
        <LegendItem series="lib-c2">B = ⟨0, 1, 3⟩</LegendItem>
        <LegendItem series="lib-c3">parallelogram with area 7, and A×B drawn from its centre (1, 1, 1.5)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/** Small schematic of the right-hand rule: fingers curl from A to B, thumb along A×B. */
function HandInset() {
  return (
    <svg role="img" aria-label="Right-hand rule sketch: the fingers curl from A towards B and the thumb points along A cross B" width={220} height={96} viewBox="0 0 220 96" className="mt-3 block max-w-full">
      <defs>
        <marker id="uc04-hand-head" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" style={{ fill: 'var(--lib-c3)' }} />
        </marker>
      </defs>
      <ellipse cx="70" cy="62" rx="34" ry="22" className="fill-none stroke-ink-muted" strokeWidth={1.5} />
      <path d="M42 56 C 52 34, 92 34, 100 52" className="fill-none" style={{ stroke: 'var(--lib-c1)' }} strokeWidth={2.5} markerEnd="url(#uc04-hand-head)" />
      <line x1="70" y1="44" x2="70" y2="8" style={{ stroke: 'var(--lib-c3)' }} strokeWidth={3} markerEnd="url(#uc04-hand-head)" />
      <text x="112" y="50" className="fill-ink text-[12px]">fingers: A → B</text>
      <text x="80" y="18" className="fill-ink text-[12px]">thumb: A×B</text>
      <text x="112" y="82" className="fill-ink-muted text-[11px]">right-hand rule</text>
    </svg>
  )
}

/* ───────────────────────── f2-5 ───────────────────────── */

function F25Fig() {
  const { A, B, C } = F25
  const f = tripleFacts()
  const bounds: Box = [[0, 4], [0, 5], [0, 6]]
  const ax = useMemo(() => axes3(bounds), [])
  const BC = add3(B, C)
  const baseCentre = scale3(BC, 0.5)
  const nTip = add3(baseCentre, scale3(f.nHat, 2))
  const corners = useMemo(() => ({ AB: add3(A, B), AC: add3(A, C), ABC: add3(add3(A, B), C) }), [A, B, C])
  const quads = useMemo<Quad3[]>(() => {
    const O = P3_ORIGIN
    const { AB, AC, ABC } = corners
    return [
      { ...faceQuad(O, B, BC, C), series: 'lib-c3' },
      { ...faceQuad(O, A, AB, B), series: 'lib-c1' },
      { ...faceQuad(O, A, AC, C), series: 'lib-c4' },
      { ...faceQuad(A, AB, ABC, AC), series: 'lib-c1' },
      { ...faceQuad(B, AB, ABC, BC), series: 'lib-c2' },
      { ...faceQuad(C, AC, ABC, BC), series: 'lib-c4' },
    ]
  }, [A, B, C, corners, BC])
  const lines = useMemo<Scene3DLine[]>(() => {
    const { AB, AC, ABC } = corners
    const edges: [P3, P3][] = [[A, AB], [A, AC], [B, AB], [B, BC], [C, AC], [C, BC], [AB, ABC], [AC, ABC], [BC, ABC]]
    return [
      ...ax.lines,
      ...edges.map(([p, q]) => lineOf([p, q], 'muted', 1, { opacity: 0.8 })),
      arrow3(P3_ORIGIN, A, 'lib-c1', 3),
      arrow3(P3_ORIGIN, B, 'lib-c2', 3),
      arrow3(P3_ORIGIN, C, 'lib-c4', 3),
      arrow3(baseCentre, nTip, 'lib-c3', 3.5),
      lineOf([A, f.foot], 'lib-c4', 2, { dashed: true }),
    ]
  }, [ax, A, B, C, corners, baseCentre, nTip, f.foot])
  return (
    <Fig
      id="f2-5"
      number="2.6"
      title="Volume of a parallelepiped is base area times height, which is the triple product."
      note="The dashed segment is the height of the box above the base spanned by B and C. Slanting A sideways without changing its height would leave the volume unchanged."
    >
      <Scene3D
        view={[50, 22]}
        bounds={bounds}
        label={`The box spanned by A = (2, 1, 0), B = (0, 3, 1) and C = (1, 0, 4) with the base face on B and C shaded, base area about ${fmt(f.baseArea, 2)}, the dashed perpendicular height about ${fmt(f.height, 2)} from the tip of A to the base plane, and volume 25`}
        quads={quads}
        quadOpacity={0.14}
        quadStroke="none"
        lines={lines}
        dots={[{ at: P3_ORIGIN, series: 'lib-ink', r: 3 }]}
        labels={[
          ...ax.labels,
          { at: A, text: 'A', series: 'lib-c1', offset: [8, 14] },
          { at: B, text: 'B', series: 'lib-c2', offset: [-8, -6], anchor: 'end' },
          { at: C, text: 'C', series: 'lib-c4', offset: [8, 14] },
          { at: nTip, text: 'B×C (drawn shortened)', series: 'lib-c3', offset: [8, -4] },
          { at: [(A[0] + f.foot[0]) / 2, (A[1] + f.foot[1]) / 2, (A[2] + f.foot[2]) / 2], text: `height ≈ ${fmt(f.height, 2)}`, series: 'lib-c4', anchor: 'end', offset: [-8, 6] },
          { at: baseCentre, text: `base area ≈ ${fmt(f.baseArea, 2)}`, series: 'lib-c3', anchor: 'end', offset: [-10, 16] },
          { at: corners.ABC, text: 'volume = 25', series: 'lib-ink', offset: [8, -6] },
        ]}
        maxHeight={440}
        aspectPad={40}
      />
      <Lines>
        <p>
          B×C = ⟨12, 1, −3⟩, |B×C| = √154 ≈ {fmt(f.baseArea, 2)}; unit normal ≈ ({fmt(f.nHat[0], 3)}, {fmt(f.nHat[1], 3)}, {fmt(f.nHat[2], 3)}); A·n = 25/√154 ≈ {fmt(f.height, 2)}; volume = det(A, B, C) = {fmt(f.volume, 0)}. The arrow B×C is drawn at a fixed short length (its true length is {fmt(f.baseArea, 2)}).
        </p>
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">A = ⟨2, 1, 0⟩</LegendItem>
        <LegendItem series="lib-c2">B = ⟨0, 3, 1⟩</LegendItem>
        <LegendItem series="lib-c4">C = ⟨1, 0, 4⟩ and the dashed height</LegendItem>
        <LegendItem series="lib-c3">base face on B and C, and B×C from its centre</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f2-6 ───────────────────────── */

function F26Fig() {
  const { P1, P2, P3: P3_, N } = F26
  const bounds: Box = [[-1, 5], [-1, 5], [-2, 3]]
  const ax = useMemo(() => axes3(bounds), [])
  const quads = useMemo<Quad3[]>(() => surfaceQuads((x, y) => (5 + x - 3 * y) / 5, [-1, 5], [0, 4], 6, [-2, 3]), [])
  const v12 = sub3(P2, P1)
  const v13 = sub3(P3_, P1)
  const nTip = add3(P1, scale3(N, 0.5))
  const lines = useMemo<Scene3DLine[]>(
    () => [
      ...ax.lines,
      lineOf([P1, P2, P3_, P1], 'lib-c3', 1.75),
      arrow3(P1, P2, 'lib-c1'),
      arrow3(P1, P3_, 'lib-c2'),
      arrow3(P1, nTip, 'lib-c3', 4),
      lineOf(rightAngle3(P1, N, v12, 0.35), 'lib-ink', 1.25),
      lineOf(rightAngle3(P1, N, v13, 0.35), 'lib-ink', 1.25),
    ],
    [ax, P1, P2, P3_, nTip, N, v12, v13],
  )
  return (
    <Fig
      id="f2-6"
      number="2.7"
      title="A plane is the set of points whose displacement from P1 is perpendicular to the normal."
      note="P1P2 and P1P3 lie in the plane, so their cross product N is perpendicular to the plane. Any point P of the plane satisfies N·P1P = 0, which expands to −x + 3y + 5z = 5."
    >
      <Scene3D
        view={[30, 22]}
        bounds={bounds}
        label="The plane −x + 3y + 5z = 5 as a shaded patch with the points P1 = (1, 2, 0), P2 = (3, 1, 1), P3 = (2, 4, −1), the vectors P1P2 and P1P3 in the plane, and the normal N = (−1, 3, 5) drawn at half scale from P1 with right-angle marks"
        quads={quads}
        quadOpacity={0.16}
        lines={lines}
        dots={[P1, P2, P3_].map((p) => ({ at: p, series: 'lib-ink' as const, r: 3.5 }))}
        labels={[
          ...ax.labels,
          { at: P1, text: 'P1', series: 'lib-ink', offset: [-8, 16], anchor: 'end' },
          { at: P2, text: 'P2', series: 'lib-c1', offset: [8, 12] },
          { at: P3_, text: 'P3', series: 'lib-c2', offset: [8, -4] },
          { at: nTip, text: 'N, drawn at half scale', series: 'lib-c3', offset: [8, -4] },
          { at: [4.4, 0.1, 1], text: '−x + 3y + 5z = 5', series: 'lib-c3', offset: [0, 18] },
        ]}
        maxHeight={440}
        aspectPad={50}
      />
      <Lines>
        <p>
          P1P2 = ⟨2, −1, 1⟩, P1P3 = ⟨1, 2, −1⟩, N = P1P2 × P1P3 = ⟨−1, 3, 5⟩. N·P1P2 = 0 and N·P1P3 = 0. Check: P1: −1 + 6 + 0 = 5; P2: −3 + 3 + 5 = 5; P3: −2 + 12 − 5 = 5.
        </p>
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">P1P2 = ⟨2, −1, 1⟩</LegendItem>
        <LegendItem series="lib-c2">P1P3 = ⟨1, 2, −1⟩</LegendItem>
        <LegendItem series="lib-c3">normal N = ⟨−1, 3, 5⟩ (thick) and the triangle P1P2P3</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i2-2 ───────────────────────── */

const PT_LIMIT = 4
const AXES = ['x', 'y', 'z'] as const

function I22Fig() {
  const [P1, setP1] = useState<P3>(PLANE_DEFAULT.P1)
  const [P2, setP2] = useState<P3>(PLANE_DEFAULT.P2)
  const [P3_, setP3] = useState<P3>(PLANE_DEFAULT.P3)
  const [Q, setQ] = useState<P3>(PLANE_DEFAULT.Q)
  const [showN, setShowN] = useState(true)
  const [showT, setShowT] = useState(true)
  const [az, setAz] = useState(35)
  const r = useMemo(() => planeFromPoints(P1, P2, P3_, Q), [P1, P2, P3_, Q])
  const reset = () => {
    setP1(PLANE_DEFAULT.P1)
    setP2(PLANE_DEFAULT.P2)
    setP3(PLANE_DEFAULT.P3)
    setQ(PLANE_DEFAULT.Q)
    setShowN(true)
    setShowT(true)
    setAz(35)
  }
  const bounds: Box = [[-5, 5], [-5, 5], [-5, 5]]
  const ax = useMemo(() => axes3(bounds), [])
  const view = useMemo<[number, number]>(() => [az, 22], [az])
  const quads = useMemo<Quad3[]>(() => (r.degenerate ? [] : fanQuads(planeBoxPolygon(r.N, r.d, -5, 5))), [r])
  const lines = useMemo<Scene3DLine[]>(() => {
    const L: Scene3DLine[] = [...ax.lines]
    if (showT) L.push(lineOf([P1, P2, P3_, P1], 'lib-c3', 1.75))
    if (!r.degenerate && showN) L.push(arrow3(P1, add3(P1, scale3(r.N, 2 / r.normN)), 'lib-c3', 4))
    if (!r.degenerate && r.foot && Math.abs(r.r) > 1e-9) L.push(lineOf([Q, r.foot], 'lib-c4', 2, { dashed: true }))
    return L
  }, [ax, P1, P2, P3_, Q, r, showT, showN])
  const nTxt = r.degenerate ? '' : `N = (${r.N.map((c) => fmt(c, Number.isInteger(c) ? 0 : 1)).join(', ')})`
  const setCoord = (set: (p: P3) => void, p: P3, i: number, v: number) => {
    const n: P3 = [...p]
    n[i] = v
    set(n)
  }
  const sliders = (name: string, p: P3, set: (p: P3) => void) =>
    AXES.map((a, i) => <StrictSliderField key={`${name}${a}`} name={`${name}.${a}`} message="enter a number between −4 and 4" label={`${name} ${a}`} value={p[i]} min={-PT_LIMIT} max={PT_LIMIT} step={0.5} onChange={(v) => setCoord(set, p, i, v)} format={(v) => fmt(v, 1)} />)
  return (
    <Fig
      id="i2-2"
      number="2.8"
      kind="Interactive"
      title="Build a plane from three points and test a fourth."
      note="Move the three points to move the plane; the normal is always perpendicular to the triangle. The test point is on the plane exactly when the residual is zero."
    >
      <Scene3D
        view={view}
        bounds={bounds}
        label={r.degenerate ? 'Three points on one line: no plane is defined' : `Plane ${r.equation} through P1 = (${P1.join(', ')}), P2 = (${P2.join(', ')}), P3 = (${P3_.join(', ')}), normal ${nTxt}, test point Q = (${Q.join(', ')}): ${r.status}`}
        quads={quads}
        quadOpacity={0.14}
        quadStroke="none"
        lines={lines}
        dots={[
          { at: P1, series: 'lib-c1', r: 5 },
          { at: P2, series: 'lib-c2', r: 5 },
          { at: P3_, series: 'lib-c4', r: 5 },
          { at: Q, series: 'lib-ink', r: 4.5 },
        ]}
        labels={[
          ...ax.labels,
          { at: P1, text: 'P1', series: 'lib-c1', offset: [8, -8] },
          { at: P2, text: 'P2', series: 'lib-c2', offset: [8, -8] },
          { at: P3_, text: 'P3', series: 'lib-c4', offset: [8, -8] },
          { at: Q, text: 'Q', series: 'lib-ink', offset: [8, 14] },
        ]}
        maxHeight={440}
        aspectPad={20}
      />
      <div className="mt-5">
        <ControlGrid max={3}>
          {sliders('P1', P1, setP1)}
          {sliders('P2', P2, setP2)}
          {sliders('P3', P3_, setP3)}
          {sliders('Q', Q, setQ)}
          <StrictSliderField name="view angle" message="enter a number between 0 and 360" label="view rotation (azimuth)" unit="°" value={az} min={0} max={360} step={5} onChange={setAz} format={(v) => `${fmt(v, 0)}°`} />
        </ControlGrid>
      </div>
      <ToolRow>
        <OnOff label="show normal" value={showN} onChange={setShowN} />
        <OnOff label="show triangle" value={showT} onChange={setShowT} />
      </ToolRow>
      <ButtonRow label="Actions">
        <ResetButton onClick={reset} />
      </ButtonRow>
      {r.degenerate ? (
        <p className="mt-4 text-sm leading-relaxed text-ink" aria-live="polite">
          {r.equation}. Triangle area 0; plane, normal and distance are hidden.
        </p>
      ) : (
        <>
          <div className="mt-4">
            <StatGrid cols={3}>
              <Stat label="normal N = (P2 − P1) × (P3 − P1)" value={nTxt.replace('N = ', '')} />
              <Stat label="plane" value={r.equation} emphasis />
              <Stat label="triangle area |N|/2" value={fmt(r.area, 3)} />
              <Stat label="residual r = N·Q − d" value={fmt(r.r, 3)} />
              <Stat label="signed distance r/|N|" value={fmt(r.distance, 3)} />
            </StatGrid>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-ink" aria-live="polite">
            {r.status}.
          </p>
        </>
      )}
      <LegendList>
        <LegendItem series="lib-c1">P1 (base point of the normal)</LegendItem>
        <LegendItem series="lib-c2">P2</LegendItem>
        <LegendItem series="lib-c4">P3, and the dashed segment from Q to its foot on the plane</LegendItem>
        <LegendItem series="lib-c3">plane patch, triangle P1P2P3 and the normal (drawn at fixed length 2; true components in the readout)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch02Visual({ id }: { id: string }) {
  switch (id) {
    case 'f2-1':
      return <F21Fig />
    case 'f2-2':
      return <F22Fig />
    case 'i2-1':
      return <I21Fig />
    case 'f2-3':
      return <F23Fig />
    case 'f2-4':
      return <F24Fig />
    case 'f2-5':
      return <F25Fig />
    case 'f2-6':
      return <F26Fig />
    case 'i2-2':
      return <I22Fig />
    default:
      return null
  }
}
