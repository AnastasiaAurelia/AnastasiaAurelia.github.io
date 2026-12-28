import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid } from '@/components/long-form/chart-kit'
import { Scene3D, type Scene3DLine } from '@/components/library/surface-kit'
import type { Quad3 } from '@/components/library/view3d'
import {
  ActionButton,
  Arrow,
  ButtonRow,
  Dot,
  LegendItem,
  MatrixInput,
  MatrixView,
  Plane,
  PlaneText,
  Poly,
  PolyLine,
  Segment,
  SeriesLine,
  StrictSliderField,
  fmt,
  type Series,
  type Vec2,
} from '@/components/library/viz-kit'
import { Fig, LegendList, Lines, Panel, PanelGrid, PlaneNotes } from './shared'
import { add3, arc3, axes3, faceQuad, norm3, planePatch, rightAngle3, scale3, sub3, unit3, type P3 } from './vec3'
import { toNumber } from './fraction'
import {
  applyM,
  classify,
  closestToOrigin,
  compose,
  detNote,
  detText,
  F31_A,
  F32,
  F33,
  F33_WINDOW,
  F34,
  F35_LINE,
  F35_PLANE,
  f34Gap,
  f35Line,
  f35Plane,
  FLAG,
  frDecimal,
  frVec,
  frVecDecimal,
  gridSegments,
  I31_DEFAULT,
  I31_IDENTITY,
  I31_LIMIT,
  I31_REJECT,
  I31_ROT90,
  SYS_DEFAULT,
  SYS_LIMIT,
  SYS_REJECT,
  UNIT_SQUARE,
  windowHalf,
  type M2,
} from './math-ch03'
import { frText } from './fraction'

type Box = [[number, number], [number, number], [number, number]]
const lineOf = (pts: P3[], series: Scene3DLine['series'], width = 2.5, extra: Partial<Scene3DLine> = {}): Scene3DLine => ({ pts, series, width, ...extra })
const arrow3 = (from: P3, to: P3, series: Scene3DLine['series'], width = 2.75, extra: Partial<Scene3DLine> = {}): Scene3DLine => lineOf([from, to], series, width, { arrow: 'end', ...extra })
const withSeries = (qs: Quad3[], series: Series): Quad3[] => qs.map((q) => ({ ...q, series }))
const mapPts = (M: M2, pts: Vec2[]): Vec2[] => pts.map((p) => applyM(M, p))

/* ───────────────────────── f3-1 ───────────────────────── */

function F31Fig() {
  const A = F31_A
  const img = mapPts(A, UNIT_SQUARE)
  const grid = (M: M2) =>
    gridSegments(M).map(([a, b], k) => <PolyLine key={k} pts={[a, b]} series="lib-c4" width={1} />)
  const I: Vec2 = [1, 0]
  const J: Vec2 = [0, 1]
  return (
    <Fig
      id="f3-1"
      number="3.1"
      title="A matrix sends the unit square to the parallelogram spanned by its columns."
      note="Each point s·i + t·j of the unit square goes to s·(3, 1) + t·(1, 2). The columns of A show where i and j go. The image has area 5, so A multiplies areas by 5."
    >
      <PanelGrid>
        <Panel title="The unit square, with i, j and a grid of spacing 1/3">
          <Plane x={[-1, 5]} y={[-1, 4]} tickStep={1} maxHeight={340} label="The unit square with corners (0,0), (1,0), (1,1), (0,1), the vectors i = (1, 0) and j = (0, 1), and a three by three grid of lines">
            <Poly pts={UNIT_SQUARE} series="lib-c3" opacity={0.08} width={1.5} />
            {grid([[1, 0], [0, 1]])}
            <Arrow to={I} series="lib-c1" width={3} label="i" labelOffset={[2, 16]} />
            <Arrow to={J} series="lib-c2" width={3} label="j" labelOffset={[-14, 10]} />
          </Plane>
        </Panel>
        <Panel title="After multiplying by A = [3 1; 1 2]">
          <Plane x={[-1, 5]} y={[-1, 4]} tickStep={1} maxHeight={340} label="The parallelogram with corners (0,0), (3,1), (4,3), (1,2), the image of the unit square, with A i = (3, 1), A j = (1, 2) and the mapped grid; its area is |det A| = 5">
            <Poly pts={img} series="lib-c3" opacity={0.2} width={1.5} />
            {grid(A)}
            <Arrow to={applyM(A, I)} series="lib-c1" width={3} label="A i = (3, 1)" labelOffset={[8, 14]} />
            <Arrow to={applyM(A, J)} series="lib-c2" width={3} label="A j = (1, 2)" labelOffset={[-86, -6]} />
            <Dot at={applyM(A, [1, 1])} r={3.5} label="(4, 3)" labelOffset={[8, -4]} />
            <PlaneNotes lines={['area = |det A| = |3·2 − 1·1| = 5']} at={[5, -0.6]} anchor="end" min={300} />
          </Plane>
        </Panel>
      </PanelGrid>
      <Lines>
        <p>multiply by A →: A i = (3, 1), A j = (1, 2), the corner (1, 1) goes to (4, 3). Area = |det A| = |3·2 − 1·1| = 5.</p>
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">i and its image A i = (3, 1)</LegendItem>
        <LegendItem series="lib-c2">j and its image A j = (1, 2)</LegendItem>
        <LegendItem series="lib-c3">unit square and its image, the parallelogram of area 5</LegendItem>
        <LegendItem series="lib-c4">grid lines of spacing 1/3 and their images</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i3-1 ───────────────────────── */

function ImagePanel({ title, M, half, fill, ghost, ghostSeries, label }: { title: string; M: M2; half: number; fill: Series; ghost?: M2; ghostSeries?: Series; label: string }) {
  const sq = mapPts(M, UNIT_SQUARE)
  const flag = mapPts(M, FLAG)
  const step = half <= 6 ? 1 : 2
  return (
    <Panel title={title}>
      <Plane x={[-half, half]} y={[-half, half]} tickStep={step} maxHeight={300} label={label}>
        <Poly pts={sq} series={fill} opacity={0.2} width={1.5} />
        {ghost ? <Poly pts={mapPts(ghost, UNIT_SQUARE)} series={ghostSeries ?? 'lib-c1'} opacity={0} width={1.75} dashed /> : null}
        <Poly pts={flag} series="lib-c4" opacity={0.55} width={1.25} />
        <Arrow to={applyM(M, [1, 0])} series="lib-c1" width={2.5} />
        <Arrow to={applyM(M, [0, 1])} series="lib-c2" width={2.5} />
      </Plane>
    </Panel>
  )
}

function I31Fig() {
  const [A, setA] = useState<M2>(I31_DEFAULT.A)
  const [B, setB] = useState<M2>(I31_DEFAULT.B)
  const c = useMemo(() => compose(A, B), [A, B])
  const half = useMemo(() => windowHalf(c.points), [c])
  const reset = () => {
    setA(I31_DEFAULT.A)
    setB(I31_DEFAULT.B)
  }
  const set = (which: 'A' | 'B', i: number, j: number, v: number) => {
    const M: M2 = which === 'A' ? [[...A[0]], [...A[1]]] : [[...B[0]], [...B[1]]]
    M[i][j] = v
    if (which === 'A') setA(M)
    else setB(M)
  }
  const field = (which: 'A' | 'B', i: number, j: number) => {
    const M = which === 'A' ? A : B
    const nm = `${which.toLowerCase()}${i + 1}${j + 1}`
    return <StrictSliderField key={nm} name={nm} message={I31_REJECT} label={nm} value={M[i][j]} min={-I31_LIMIT} max={I31_LIMIT} step={0.1} onChange={(v) => set(which, i, j, v)} format={(v) => fmt(v, 1)} />
  }
  const notes = [
    ['B U', detNote(c.detB)],
    ['A B U', detNote(c.detAB)],
    ['B A U', detNote(c.detBA)],
  ].filter((n): n is [string, string] => n[1] !== null)
  const p = (v: number[]) => `(${v.map((x) => fmt(x, 2)).join(', ')})`
  return (
    <Fig
      id="i3-1"
      number="3.2"
      kind="Interactive"
      title="Compose two matrices and compare the two orders."
      note="Edit the two matrices; panel 3 shows what AB does and panel 4 what BA does. The determinants always multiply, but the images differ unless A and B commute."
    >
      <PanelGrid cols={4}>
        <Panel title="U">
          <Plane x={[-half, half]} y={[-half, half]} tickStep={half <= 6 ? 1 : 2} maxHeight={300} label="Panel 1: the unit square U with i and j, and the small flag triangle">
            <Poly pts={UNIT_SQUARE} series="lib-c3" opacity={0.2} width={1.5} />
            <Poly pts={FLAG} series="lib-c4" opacity={0.55} width={1.25} />
            <Arrow to={[1, 0]} series="lib-c1" width={2.5} />
            <Arrow to={[0, 1]} series="lib-c2" width={2.5} />
          </Plane>
        </Panel>
        <ImagePanel title="B U" M={B} half={half} fill="lib-c1" label={`Panel 2: the image of the unit square under B; B i = ${p([B[0][0], B[1][0]])}, B j = ${p([B[0][1], B[1][1]])}`} />
        <ImagePanel title="A B U (first B, then A)" M={c.AB} half={half} fill="lib-c3" ghost={B} ghostSeries="lib-c1" label={`Panel 3: the image under AB, first B then A; A(B i) = ${p(c.ABi)}; dashed outline is B U`} />
        <ImagePanel title="B A U (first A, then B)" M={c.BA} half={half} fill="lib-c3" ghost={A} ghostSeries="lib-c2" label={`Panel 4: the image under BA, first A then B; B(A i) = ${p(c.BAi)}; dashed outline is A U`} />
      </PanelGrid>
      <div className="mt-5 space-y-5">
        <div>
          <p className="label-mono mb-2 text-ink-muted">A = [a11 a12; a21 a22]</p>
          <ControlGrid max={2}>{[field('A', 0, 0), field('A', 0, 1), field('A', 1, 0), field('A', 1, 1)]}</ControlGrid>
        </div>
        <div>
          <p className="label-mono mb-2 text-ink-muted">B = [b11 b12; b21 b22]</p>
          <ControlGrid max={2}>{[field('B', 0, 0), field('B', 0, 1), field('B', 1, 0), field('B', 1, 1)]}</ControlGrid>
        </div>
      </div>
      <ButtonRow label="Actions">
        <ActionButton
          onClick={() => {
            setA(B)
            setB(A)
          }}
        >
          Swap A and B
        </ActionButton>
        <ActionButton onClick={() => setB(I31_ROT90)}>Rotation by 90° as B</ActionButton>
        <ActionButton onClick={() => setB(I31_IDENTITY)}>Identity as B</ActionButton>
        <ResetButton onClick={reset} />
      </ButtonRow>
      <div className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-3">
        <MatrixView m={c.AB} digits={2} label="AB" />
        <MatrixView m={c.BA} digits={2} label="BA" />
      </div>
      <div className="mt-4">
        <StatGrid cols={4}>
          <Stat label="det A" value={fmt(c.detA, 2)} />
          <Stat label="det B" value={fmt(c.detB, 2)} />
          <Stat label="det(AB)" value={fmt(c.detAB, 2)} />
          <Stat label="det(BA)" value={fmt(c.detBA, 2)} />
        </StatGrid>
      </div>
      <Lines>
        <p>
          det AB = det A · det B: {fmt(c.detAB, 2)} = {fmt(c.detA, 2)} · {fmt(c.detB, 2)} (check: product {fmt(c.detA * c.detB, 2)})
        </p>
        <p>
          A(B i) = {p(c.ABi)}, B(A i) = {p(c.BAi)}
        </p>
        <p className="font-semibold" style={c.commute ? { color: 'var(--lib-c3)' } : undefined}>
          {c.commute ? 'AB = BA' : 'AB ≠ BA'}
        </p>
        {notes.map(([where, msg]) => (
          <p key={where} className="text-ink-muted">
            {where}: {msg}
          </p>
        ))}
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">image of i; panel 2 fill is B U</LegendItem>
        <LegendItem series="lib-c2">image of j</LegendItem>
        <LegendItem series="lib-c3">final image (panels 3 and 4), with the intermediate image dashed</LegendItem>
        <LegendItem series="lib-c4">flag triangle: shows rotations and flips</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f3-2 ───────────────────────── */

const F32_VIEW: [number, number] = [39.8, 27.1]

function F32Fig() {
  const rows = F32.A as number[][]
  const S = F32.S
  const N1 = rows[0] as P3
  const N2 = rows[1] as P3
  const N3 = rows[2] as P3
  const bounds: Box = [[-2, 6], [-2, 6], [-2, 6]]
  const ax = useMemo(() => axes3(bounds), [])
  const quads = useMemo<Quad3[]>(() => [...withSeries(planePatch(N1, S, 2.2), 'lib-c1'), ...withSeries(planePatch(N2, S, 2.2), 'lib-c2'), ...withSeries(planePatch(N3, S, 2.2), 'lib-c4')], [N1, N2, N3, S])
  const dir = F32.dir
  const lines = useMemo<Scene3DLine[]>(() => {
    const nn = (n: P3) => scale3(n, 1.6 / norm3(n))
    return [
      ...ax.lines,
      lineOf([F32.lineAt(-2.5), F32.lineAt(0)], 'lib-c3', 4),
      arrow3(S, add3(S, nn(N1)), 'lib-c1', 2.5),
      arrow3(S, add3(S, nn(N2)), 'lib-c2', 2.5),
      arrow3(S, add3(S, nn(N3)), 'lib-c4', 2.5),
      lineOf(rightAngle3(S, dir, N1, 0.3), 'lib-ink', 1.25),
      lineOf(rightAngle3(S, dir, N2, 0.3), 'lib-ink', 1.25),
    ]
  }, [ax, N1, N2, N3, S, dir])
  return (
    <Fig
      id="f3-2"
      number="3.3"
      title="Three planes meet in one point; the first two meet in a line that pierces the third."
      note="Each equation is a plane with normal equal to a row of A. The first two planes meet in the thick line, whose direction N1 × N2 is perpendicular to both normals. The third plane crosses that line at (1, 2, 3)."
    >
      <Scene3D
        view={F32_VIEW}
        bounds={bounds}
        label="Three planes x + y + z = 6, x − y + 2z = 5 and 2x + y − z = 1 as translucent patches meeting at the point (1, 2, 3); the thick line is where the first two planes meet, with direction (3, −1, −2); the normals are drawn from the point; det A = 7"
        quads={quads}
        quadOpacity={0.14}
        quadStroke="none"
        lines={lines}
        dots={[{ at: S, series: 'lib-c3', r: 6 }]}
        labels={[
          ...ax.labels,
          { at: S, text: '(1, 2, 3)', series: 'lib-c3', offset: [10, 18] },
          { at: add3(S, scale3(N1, 1.6 / norm3(N1))), text: 'N1', series: 'lib-c1', offset: [6, -6] },
          { at: add3(S, scale3(N2, 1.6 / norm3(N2))), text: 'N2', series: 'lib-c2', offset: [6, -6] },
          { at: add3(S, scale3(N3, 1.6 / norm3(N3))), text: 'N3', series: 'lib-c4', offset: [6, -6] },
          { at: F32.lineAt(-2.5), text: 'L', series: 'lib-c3', offset: [-10, -4], anchor: 'end' },
          { at: [-1.8, -1.8, 5.6], text: 'det A = 7 ≠ 0', series: 'lib-ink', offset: [0, 0] },
        ]}
        maxHeight={440}
        aspectPad={30}
      />
      <Lines>
        <p>
          P1: x + y + z = 6, N1 = ⟨1, 1, 1⟩ · P2: x − y + 2z = 5, N2 = ⟨1, −1, 2⟩ · P3: 2x + y − z = 1, N3 = ⟨2, 1, −1⟩. L = P1 ∩ P2: (11/2 + 3t, 1/2 − t, −2t), direction N1 × N2 = ⟨3, −1, −2⟩, through (1, 2, 3) at t = −3/2. det A = N3·(N1 × N2) = 7 ≠ 0.
        </p>
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">plane P1 and its normal N1</LegendItem>
        <LegendItem series="lib-c2">plane P2 and its normal N2</LegendItem>
        <LegendItem series="lib-c4">plane P3 and its normal N3</LegendItem>
        <LegendItem series="lib-c3">line L = P1 ∩ P2 (thick) and the solution point (1, 2, 3)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f3-3 ───────────────────────── */

const END_SERIES: Series[] = ['lib-c1', 'lib-c2', 'lib-c4']

function F33Fig() {
  const w = F33_WINDOW
  return (
    <Fig
      id="f3-3"
      number="3.4"
      title="Seven ways three planes can fail to meet in a single point, seen end-on."
      note="Each panel looks along the direction common to the three planes, so each plane appears as a line. Three lines through one point (2a) or coinciding lines (2b, 3a) give infinitely many solutions; otherwise (4a to 4d) there is no solution."
    >
      <PanelGrid cols={4}>
        {F33.map((p) => (
          <Panel key={p.id} title={`Case ${p.id} · det A = 0`} footer={<><span className="block font-mono text-xs">{p.system}</span><span className="block font-semibold text-ink">{p.solutions}{p.tag ? ` (${p.tag})` : ''}</span></>}>
            <Plane x={w} y={w} tickStep={1} maxHeight={220} axisLabels={[p.axes[0], p.axes[1]]} label={`Case ${p.id}: ${p.lines.length === 1 ? 'one line' : `${p.lines.length} lines`} seen end-on, coordinates ${p.axes.join(' and ')}; ${p.solutions}`}>
              {p.lines.map((ln, k) => (
                <SeriesLine key={k} p={ln.p} d={ln.d} series={END_SERIES[k]} width={2 + (ln.mult - 1) * 2} label={ln.mult > 1 ? `×${ln.mult}` : undefined} labelAt={0.7} labelOffset={[0, -8]} />
              ))}
              {p.point ? <Dot at={p.point} r={5} className="fill-[var(--lib-c3)]" /> : null}
            </Plane>
          </Panel>
        ))}
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">line 1</LegendItem>
        <LegendItem series="lib-c2">line 2</LegendItem>
        <LegendItem series="lib-c4">line 3; coinciding lines are drawn thicker and marked ×2 or ×3; the dot in 2a is the common point</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i3-2 ───────────────────────── */

const SYS_VIEW: [number, number] = [39.8, 27.1]
const SYS_BOUNDS: Box = [[-8, 8], [-8, 8], [-8, 8]]
const toRows = (M: number[][]): number[][] => M.map((r) => r.slice())

function I32Fig() {
  const [M, setM] = useState<number[][]>(SYS_DEFAULT.A.map((r, i) => [...r, SYS_DEFAULT.b[i]]))
  const A = M.map((r) => r.slice(0, 3))
  const b = M.map((r) => r[3])
  const r = useMemo(() => classify(M.map((row) => row.slice(0, 3)), M.map((row) => row[3])), [M])
  const reset = () => setM(SYS_DEFAULT.A.map((row, i) => [...row, SYS_DEFAULT.b[i]]))
  const ax = useMemo(() => axes3(SYS_BOUNDS), [])
  const scene = useMemo(() => {
    const quads: Quad3[] = []
    const lines: Scene3DLine[] = []
    const dots: { at: P3; series: Series; r: number }[] = []
    const cols: Series[] = ['lib-c1', 'lib-c2', 'lib-c4']
    const sol = r.kind === 'unique' && r.x ? (r.x.map(toNumber) as P3) : null
    const nums = M.map((row) => row.slice(0, 3) as P3)
    nums.forEach((n, i) => {
      if (norm3(n) < 1e-12) return
      const centre = sol ?? closestToOrigin(n, M[i][3])
      if (!centre) return
      quads.push(...withSeries(planePatch(n, centre, 2.2), cols[i]))
      lines.push(arrow3(centre, add3(centre, scale3(n, 1.5 / norm3(n))), cols[i], 2))
    })
    if (sol) dots.push({ at: sol, series: 'lib-c3', r: 6 })
    if (r.kind === 'line' && r.point && r.dir) {
      const p = r.point.map(toNumber) as P3
      const d = unit3(r.dir.map(toNumber) as P3)
      if (d) lines.push(lineOf([sub3(p, scale3(d, 7)), add3(p, scale3(d, 7))], 'lib-c3', 4))
    }
    return { quads, lines, dots, sol }
  }, [M, r])
  const off = scene.sol ? scene.sol.some((c) => Math.abs(c) > 8) : false
  const label = `Three planes ${M.map((row) => `${row.slice(0, 3).map((c) => fmt(c, 1)).join(', ')} | ${fmt(row[3], 1)}`).join('; ')}: ${r.headline}`
  return (
    <Fig
      id="i3-2"
      number="3.5"
      kind="Interactive"
      title="Change a 3 by 3 system and see which picture of three planes you get."
      note="Each row of the matrix is the normal of one plane and the right-hand side moves that plane parallel to itself. Change b with det A ≠ 0 and the point moves; make det A = 0 and the number of solutions depends on b."
    >
      <Scene3D
        view={SYS_VIEW}
        bounds={SYS_BOUNDS}
        label={label}
        quads={scene.quads}
        quadOpacity={0.14}
        quadStroke="none"
        lines={[...ax.lines, ...scene.lines]}
        dots={scene.dots}
        labels={[...ax.labels]}
        maxHeight={400}
        aspectPad={20}
      />
      <div className="mt-5">
        <MatrixInput label="[A | b]" value={M} min={-SYS_LIMIT} max={SYS_LIMIT} onChange={setM} message={SYS_REJECT} invalidMessage={SYS_REJECT} />
        <p className="mt-2 text-xs text-ink-muted">Columns 1–3 are A (each row is the normal of one plane); column 4 is b. Any decimal from −5 to 5.</p>
      </div>
      <ButtonRow label="Actions">
        <ActionButton onClick={() => setM(toRows(M).map((row, i) => (i === 2 ? [M[0][0] + M[1][0], M[0][1] + M[1][1], M[0][2] + M[1][2], M[0][3] + M[1][3]] : row)))}>Make row 3 = row 1 + row 2</ActionButton>
        <ActionButton onClick={() => setM(toRows(M).map((row, i) => (i === 2 ? [2 * M[0][0], 2 * M[0][1], 2 * M[0][2], M[0][3] + 1] : row)))}>Make row 3 parallel to row 1</ActionButton>
        <ResetButton onClick={reset} />
      </ButtonRow>
      <div className="mt-4">
        <StatGrid cols={3}>
          <Stat label="determinant" value={r.det.n === 0n ? 'det = 0: A is not invertible' : detText(r.det).replace('det A = ', '')} />
          <Stat label="rank A" value={String(r.rankA)} />
          <Stat label="rank [A | b]" value={String(r.rankAb)} />
        </StatGrid>
      </div>
      <Lines>
        <p className="font-semibold">{r.headline}</p>
        {r.kind === 'unique' && r.x ? (
          <>
            <p className="font-mono">x = {frVecDecimal(r.x)}</p>
            <p className="font-mono text-ink-muted">exactly {frVec(r.x)}</p>
          </>
        ) : null}
        {r.kind === 'line' && r.point && r.dir ? (
          <p className="font-mono">(x, y, z) = {frVec(r.point)} + t·{frVec(r.dir)}</p>
        ) : null}
        {r.kind === 'plane' && r.N && r.d ? (
          <p className="font-mono">
            N·x = d with N = {frVec(r.N)}, d = {frText(r.d)} ({frDecimal(r.d)})
          </p>
        ) : null}
        {r.kind === 'none' ? <p>no solution: right-hand side violates the relation between the rows{r.relation ? `: ${r.relation}` : ''}</p> : null}
        {r.notes.map((n) => (
          <p key={n} className="text-ink-muted">
            {n}
          </p>
        ))}
        {off ? <p className="text-ink-muted">The solution point lies outside the drawn box.</p> : null}
        {A.length ? null : <p>{b.length}</p>}
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">plane 1 (row 1) and its normal</LegendItem>
        <LegendItem series="lib-c2">plane 2 (row 2) and its normal</LegendItem>
        <LegendItem series="lib-c4">plane 3 (row 3) and its normal</LegendItem>
        <LegendItem series="lib-c3">solution point or line</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f3-4 ───────────────────────── */

function F34Fig() {
  const slope = 1 / (1 + F34.eps)
  const gap = (x: number, rhs: number) => f34Gap(x, rhs)
  return (
    <Fig
      id="f3-4"
      number="3.6"
      title="Two almost parallel lines: a tiny change in one constant moves the crossing point a long way."
      note="The left panel shows the lines at true scale, where you cannot tell them apart. The right panel magnifies the vertical gap by 10⁴. Changing the constant from 2.0001 to 2.0002 slides the crossing from (1, 1) to (0, 2)."
    >
      <PanelGrid>
        <Panel title="True scale">
          <Plane x={[-0.5, 2.5]} y={[-0.5, 2.5]} tickStep={0.5} maxHeight={340} label="The three lines x + y = 2, x + 1.0001y = 2.0001 and x + 1.0001y = 2.0002 drawn at true scale as one thick line, with the crossing points (1, 1) and (0, 2) marked, a distance √2 ≈ 1.41 apart">
            <SeriesLine p={[0, 2]} d={[1, -1]} series="lib-c4" width={7} opacity={0.55} label="all three lines" labelAt={0.78} labelOffset={[10, -10]} />
            <Dot at={[1, 1]} r={5.5} className="fill-[var(--lib-c1)]" label="(1, 1)" labelOffset={[10, 18]} />
            <Dot at={[0, 2]} r={5.5} className="fill-[var(--lib-c2)]" label="(0, 2)" labelOffset={[10, -8]} />
            <Segment a={[0.04, 1.96]} b={[0.96, 1.04]} className="stroke-ink" dashed width={1.25} />
            <PlaneText at={[0.5, 1.5]} anchor="start" offset={[10, 14]}>distance √2 ≈ 1.41</PlaneText>
          </Plane>
        </Panel>
        <Panel title="Vertical gap magnified 10⁴ times">
          <Plane x={[-0.5, 2.5]} y={[-1.5, 2.5]} equal={false} tickStep={[0.5, 0.5]} maxHeight={340} axisLabels={['x', 'gap, units of 10⁻⁴']} label="Vertical difference of each line from x + y = 2, in units of 10⁻⁴: the line with constant 2.0001 crosses zero at x = 1, the line with constant 2.0002 at x = 0, both with slope about 1">
            <SeriesLine p={[0, 0]} d={[1, 0]} series="lib-c4" width={2.5} label="L1 (value 0)" labelAt={0.9} labelOffset={[0, 18]} labelAnchor="end" />
            <SeriesLine p={[1, gap(1, 2.0001)]} d={[1, slope]} series="lib-c1" width={2.5} label="L2a" labelAt={0.95} labelOffset={[-6, 18]} labelAnchor="end" />
            <SeriesLine p={[0, gap(0, 2.0002)]} d={[1, slope]} series="lib-c2" width={2.5} label="L2b" labelAt={0.4} labelOffset={[-8, -10]} labelAnchor="end" />
            <Dot at={[1, 0]} r={5} className="fill-[var(--lib-c1)]" label="x = 1" labelOffset={[8, 18]} />
            <Dot at={[0, 0]} r={5} className="fill-[var(--lib-c2)]" label="x = 0" labelOffset={[8, 18]} />
          </Plane>
        </Panel>
      </PanelGrid>
      <Lines>
        <p>change in data 0.0001, change in solution 1.41. det A = 1.0001 − 1 = 0.0001. L1: x + y = 2; L2a: x + 1.0001y = 2.0001 crosses L1 at (1, 1); L2b: x + 1.0001y = 2.0002 crosses L1 at (0, 2).</p>
      </Lines>
      <LegendList>
        <LegendItem series="lib-c4">L1 (and, at true scale, all three lines)</LegendItem>
        <LegendItem series="lib-c1">L2a and its crossing (1, 1)</LegendItem>
        <LegendItem series="lib-c2">L2b and its crossing (0, 2)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f3-5 ───────────────────────── */

function F35Fig() {
  const pl = f35Plane()
  const ln = f35Line()
  const { N, P, Q } = F35_PLANE
  const R = pl.R
  const left: Box = [[-2, 4], [-3, 3], [0, 5]]
  const right: Box = [[0, 7.5], [-1, 4], [-1, 5]]
  const axL = useMemo(() => axes3(left), [])
  const axR = useMemo(() => axes3(right), [])
  const quadsL = useMemo<Quad3[]>(() => withSeries(planePatch(N, scale3(add3(Q, R), 0.5), 2.2), 'lib-c1'), [N, Q, R])
  const linesL = useMemo<Scene3DLine[]>(
    () => [
      ...axL.lines,
      arrow3(R, add3(R, N), 'lib-c4', 2.5),
      arrow3(P, Q, 'lib-c2', 2.75),
      lineOf([P, R], 'lib-c3', 4.5),
      lineOf(rightAngle3(R, sub3(P, R), sub3(Q, R), 0.3), 'lib-ink', 1.25),
      lineOf(arc3(P, sub3(Q, P), sub3(R, P), 0.7), 'lib-c4', 1.75),
    ],
    [axL, N, P, Q, R],
  )
  const { Q: Q2, v, P: P2 } = F35_LINE
  const R2 = ln.foot
  const quadsR = useMemo<Quad3[]>(() => [{ ...faceQuad(Q2, P2, add3(P2, v), add3(Q2, v)), series: 'lib-c4' }], [Q2, P2, v])
  const linesR = useMemo<Scene3DLine[]>(
    () => [
      ...axR.lines,
      lineOf([sub3(Q2, scale3(v, 0.5)), add3(Q2, scale3(v, 1.5))], 'lib-c1', 2.5),
      arrow3(Q2, add3(Q2, v), 'lib-c1', 3.5),
      arrow3(Q2, P2, 'lib-c2', 2.75),
      lineOf([P2, R2], 'lib-c3', 4.5),
      lineOf(rightAngle3(R2, sub3(P2, R2), v, 0.3), 'lib-ink', 1.25),
    ],
    [axR, Q2, P2, v, R2],
  )
  return (
    <Fig
      id="f3-5"
      number="3.7"
      title="The shortest distance from a point to a plane and to a line is perpendicular."
      note="Left: the distance from P to the plane is the length of the projection of PQ onto the normal N, namely |PQ·N|/|N| = 2. Right: the distance from P to the line is |QP × v|/|v|, the height of the parallelogram on QP and v, namely 5√5/3."
    >
      <PanelGrid>
        <Panel title="Point to plane: |PQ·N| / |N|">
          <Scene3D
            view={[35, 25]}
            bounds={left}
            label="The plane 2x − 2y + z = 3 with normal N = (2, −2, 1), the point P = (2, −1, 3), the plane point Q = (0, 0, 3), the vector PQ, and the perpendicular segment PR of length 2 to the foot R = (2/3, 1/3, 7/3), with a right-angle marker at R"
            quads={quadsL}
            quadOpacity={0.16}
            quadStroke="none"
            lines={linesL}
            dots={[{ at: P, series: 'lib-ink', r: 4 }, { at: Q, series: 'lib-ink', r: 4 }, { at: R, series: 'lib-c3', r: 4.5 }]}
            labels={[
              ...axL.labels,
              { at: P, text: 'P', series: 'lib-ink', offset: [8, -8] },
              { at: Q, text: 'Q', series: 'lib-ink', offset: [-8, -8], anchor: 'end' },
              { at: R, text: 'R', series: 'lib-c3', offset: [8, 16] },
              { at: add3(R, N), text: 'N', series: 'lib-c4', offset: [8, -4] },
              { at: scale3(add3(P, Q), 0.5), text: 'PQ', series: 'lib-c2', offset: [-8, -6], anchor: 'end' },
            ]}
            maxHeight={380}
            aspectPad={20}
          />
          <p className="mt-2 text-sm text-ink-muted">
            PQ = ⟨−2, 1, 0⟩, PQ·N = {pl.dotPQN}, |N| = {pl.normN}, distance = |−6|/3 = {fmt(pl.dist, 0)}
          </p>
        </Panel>
        <Panel title="Point to line: |QP × v| / |v|">
          <Scene3D
            view={[35, 25]}
            bounds={right}
            label="The line through Q = (1, 0, 2) with direction v = (2, 1, 2), the point P = (5, 2, 1), the vector QP, the shaded parallelogram on QP and v, and the perpendicular segment PR of length 5√5/3 ≈ 3.727 to the foot R = (25/9, 8/9, 34/9)"
            quads={quadsR}
            quadOpacity={0.2}
            quadStroke="none"
            lines={linesR}
            dots={[{ at: Q2, series: 'lib-ink', r: 4 }, { at: P2, series: 'lib-ink', r: 4 }, { at: R2, series: 'lib-c3', r: 4.5 }]}
            labels={[
              ...axR.labels,
              { at: P2, text: 'P', series: 'lib-ink', offset: [8, 14] },
              { at: Q2, text: 'Q', series: 'lib-ink', offset: [-8, 14], anchor: 'end' },
              { at: R2, text: 'R', series: 'lib-c3', offset: [-8, -6], anchor: 'end' },
              { at: add3(Q2, v), text: 'v', series: 'lib-c1', offset: [-6, -8], anchor: 'end' },
              { at: scale3(add3(Q2, P2), 0.5), text: 'QP', series: 'lib-c2', offset: [8, 16] },
            ]}
            maxHeight={380}
            aspectPad={20}
          />
          <p className="mt-2 text-sm text-ink-muted">
            QP = ⟨4, 2, −1⟩, QP × v = ⟨5, −10, 0⟩, |QP × v| = 5√5, |v| = 3, distance = 5√5/3 ≈ {fmt(ln.dist, 3)}
          </p>
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">plane (left) and the line with direction v (right)</LegendItem>
        <LegendItem series="lib-c2">PQ (left) and QP (right)</LegendItem>
        <LegendItem series="lib-c3">shortest segment PR, perpendicular at R</LegendItem>
        <LegendItem series="lib-c4">normal N (left, with the angle between PQ and N); parallelogram on QP and v (right)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch03Visual({ id }: { id: string }) {
  switch (id) {
    case 'f3-1':
      return <F31Fig />
    case 'i3-1':
      return <I31Fig />
    case 'f3-2':
      return <F32Fig />
    case 'f3-3':
      return <F33Fig />
    case 'i3-2':
      return <I32Fig />
    case 'f3-4':
      return <F34Fig />
    case 'f3-5':
      return <F35Fig />
    default:
      return null
  }
}
