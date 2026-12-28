import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, ResetButton } from '@/components/long-form/chart-kit'
import { InlineMath } from '@/components/portable-text/math'
import { ActionButton, AngleArc, Arrow, ButtonRow, DragPoint, LegendItem, ParamPlot, Plane, PlaneText, Poly, PolyLine, fmt, type Vec2 } from '@/components/library/viz-kit'
import { Fig, LabelPick, LegendList, Lines, Panel, RangeField, SeriesDot } from './shared'
import {
  BLOCK_ZERO,
  F111_CELL,
  F111_CELL_AREA,
  F111_ELLIPSE_AREA,
  F111_FACTOR,
  F111_GRID,
  F111_IMAGE_AREA,
  F111_SX,
  F111_SY,
  F112,
  F112_CELL_AREA,
  F112_GRID_U,
  F112_GRID_V,
  F112_PARALLELOGRAM_AREA,
  F113_CELL_AREA,
  F113_R,
  F113_RINGS,
  F113_THETA,
  F114_LABELLED,
  F114_TRIANGLE,
  F114_V,
  I111_DEFAULT,
  I111_VIEW,
  I112_DEFAULT,
  I112_U_RANGE,
  I112_V_RANGE,
  MAP_IDS,
  MAP_J_TEXT,
  MAP_LABEL,
  SINGULAR_TEXT,
  UNIT_SQUARE,
  applyLin,
  diskHalfChord,
  f111Image,
  f112Image,
  f114Entry,
  f114Exit,
  f114Hyperbola,
  isSingular,
  leavesView,
  linReadout,
  microscope,
  microscopeWindow,
  partials,
  rectCorners,
  sig,
  swapRows,
  type Anchor,
  type Lin,
  type MapId,
} from './math-ch11'

type Series = 'lib-c1' | 'lib-c2' | 'lib-c3' | 'lib-c4'
const Tag = ({ at, children, anchor = 'middle', offset = [0, 0], series }: { at: Vec2; children: ReactNode; anchor?: 'start' | 'middle' | 'end'; offset?: Vec2; series?: Series }) => (
  <PlaneText at={at} anchor={anchor} offset={offset} className="fill-ink-muted text-[11px]" series={series}>
    {children}
  </PlaneText>
)
const sample = (n: number, p: (t: number) => Vec2): Vec2[] => Array.from({ length: n + 1 }, (_, k) => p(k / n))
const circlePts = (r: number, n = 120): Vec2[] => Array.from({ length: n }, (_, k) => [r * Math.cos((2 * Math.PI * k) / n), r * Math.sin((2 * Math.PI * k) / n)] as Vec2)
const centroid = (pts: Vec2[]): Vec2 => [pts.reduce((s, p) => s + p[0], 0) / pts.length, pts.reduce((s, p) => s + p[1], 0) / pts.length]

/** Source panel, a connector carrying the map's label, and the target panel (stacked on narrow containers, side by side from 40rem). */
function TwoPanel({ left, right, map, note }: { left: ReactNode; right: ReactNode; map: string; note?: string }) {
  return (
    <div className="@container">
      <div className="grid grid-cols-1 items-start gap-4 @min-[40rem]:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
        <div className="min-w-0">{left}</div>
        <div className="flex flex-col items-center justify-center gap-2 self-center text-center text-sm text-ink-muted @min-[40rem]:max-w-[7.5rem]">
          <span className="font-mono text-xs leading-snug text-ink">{map}</span>
          <span aria-hidden="true" className="text-2xl leading-none text-ink">
            <span className="@min-[40rem]:hidden">↓</span>
            <span className="hidden @min-[40rem]:inline">→</span>
          </span>
          {note ? (
            <span className="text-xs leading-snug" style={{ color: 'var(--lib-c4)' }}>
              <span aria-hidden="true" className="block border-t-2 border-dashed" style={{ borderColor: 'var(--lib-c4)' }} />
              {note}
            </span>
          ) : null}
        </div>
        <div className="min-w-0">{right}</div>
      </div>
    </div>
  )
}

/* ───────── f11-1 ───────── */

function F111Fig() {
  const disk = useMemo(() => circlePts(1), [])
  const ell = useMemo(() => disk.map(f111Image), [disk])
  const cellUV: Vec2[] = [F111_CELL[0], [F111_CELL[1][0], F111_CELL[0][1]], F111_CELL[1], [F111_CELL[0][0], F111_CELL[1][1]]]
  const cellXY = cellUV.map(f111Image)
  return (
    <Fig
      id="f11-1"
      number="11.1"
      title="Undoing the stretch: the ellipse x²/9 + y²/4 ≤ 1 is the unit disk enlarged by 3 horizontally and 2 vertically."
      note="Left, the unit disk in the uv-plane with a grid of squares of side 0.25; right, its image under x = 3u, y = 2v. Every square becomes a 0.75 by 0.5 rectangle, six times larger, wherever it sits, so the ellipse has six times the area of the disk."
    >
      <TwoPanel
        map="x = 3u, y = 2v"
        left={
          <Panel title="uv-plane: the unit disk">
            <Plane x={[-1.3, 1.3]} y={[-1.3, 1.3]} tickStep={0.5} maxHeight={360} axisLabels={['u', 'v']} label="The unit disk u² + v² ≤ 1 in the uv-plane with grid lines every 0.25 and the cell 0.25 ≤ u, v ≤ 0.5 highlighted, area 0.0625">
              <Poly pts={disk} series="lib-c1" opacity={0.1} width={2.5} />
              {F111_GRID.map((c) => (
                <g key={c}>
                  <PolyLine pts={[[c, -diskHalfChord(c)], [c, diskHalfChord(c)]]} series="lib-c1" width={1} opacity={0.7} />
                  <PolyLine pts={[[-diskHalfChord(c), c], [diskHalfChord(c), c]]} series="lib-c1" width={1} opacity={0.7} />
                </g>
              ))}
              <Poly pts={cellUV} series="lib-c3" opacity={0.6} width={1.5} />
              <Tag at={[0.5, 0.5]} anchor="start" offset={[6, -6]} series="lib-c3">0.0625</Tag>
            </Plane>
          </Panel>
        }
        right={
          <Panel title="xy-plane: the ellipse" footer={<span>area = 6 × π = 6π ≈ {fmt(F111_ELLIPSE_AREA, 2)}</span>}>
            <Plane x={[-3.5, 3.5]} y={[-2.5, 2.5]} tickStep={1} maxHeight={360} axisLabels={['x', 'y']} label="The ellipse x²/9 + y²/4 ≤ 1 with semi-axes 3 and 2, the image of the disk, with grid lines x = 0.75k and y = 0.5k and the image cell 0.75 ≤ x ≤ 1.5, 0.5 ≤ y ≤ 1, area 0.375, six times the area 0.0625">
              <Poly pts={ell} series="lib-c2" opacity={0.1} width={2.5} />
              {F111_GRID.map((c) => (
                <g key={c}>
                  <PolyLine pts={[[F111_SX * c, -F111_SY * diskHalfChord(c)], [F111_SX * c, F111_SY * diskHalfChord(c)]]} series="lib-c2" width={1} opacity={0.7} />
                  <PolyLine pts={[[-F111_SX * diskHalfChord(c), F111_SY * c], [F111_SX * diskHalfChord(c), F111_SY * c]]} series="lib-c2" width={1} opacity={0.7} />
                </g>
              ))}
              <Poly pts={cellXY} series="lib-c3" opacity={0.6} width={1.5} />
              <Tag at={[1.5, 1]} anchor="start" offset={[6, -6]} series="lib-c3">0.375</Tag>
            </Plane>
          </Panel>
        }
      />
      <Lines>
        <p>
          Cell area {fmt(F111_CELL_AREA, 4)} → image area {fmt(F111_IMAGE_AREA, 3)} = {F111_FACTOR} × {fmt(F111_CELL_AREA, 4)}, so dx dy = {F111_FACTOR} du dv.
        </p>
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">the unit disk and its grid of side 0.25</LegendItem>
        <LegendItem series="lib-c2">the ellipse and the image grid (0.75 by 0.5 rectangles)</LegendItem>
        <LegendItem series="lib-c3">one cell and its image, with areas 0.0625 and 0.375</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── i11-1 ───────── */

const clampTo = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))

/** Vertex letters placed just outside the polygon (away from its centroid). */
function CornerLabels({ pts, names }: { pts: Vec2[]; names: string[] }) {
  const c = centroid(pts)
  return (
    <>
      {pts.map((p, k) => {
        const dx = p[0] - c[0]
        const dy = p[1] - c[1]
        const n = Math.hypot(dx, dy)
        const off: Vec2 = n < 1e-9 ? [8, -8] : [(dx / n) * 12, -(dy / n) * 12 + 4]
        return (
          <PlaneText key={names[k]} at={p} anchor="middle" offset={off} className="fill-ink text-[12px] font-semibold">
            {names[k]}
          </PlaneText>
        )
      })}
    </>
  )
}

function I111Fig() {
  const [m, setM] = useState<Lin>(I111_DEFAULT.m)
  const [corner, setCorner] = useState<Vec2>([I111_DEFAULT.x0, I111_DEFAULT.y0])
  const [w, setW] = useState(I111_DEFAULT.w)
  const [h, setH] = useState(I111_DEFAULT.h)
  const singular = isSingular(m)
  const allZero = m.a === 0 && m.b === 0 && m.c === 0 && m.d === 0
  const R = linReadout(m, w, h)
  const rect = rectCorners(corner[0], corner[1], w, h)
  const img = (pts: Vec2[]) => pts.map((p) => applyLin(m, p))
  const unitImg = img(UNIT_SQUARE)
  const rectImg = img(rect)
  const col1: Vec2 = [m.a, m.c]
  const col2: Vec2 = [m.b, m.d]
  const outside = leavesView([...unitImg, ...rectImg, col1, col2])
  const grid = Array.from({ length: 9 }, (_, k) => -2 + k * 0.5)
  const reset = () => {
    setM(I111_DEFAULT.m)
    setCorner([I111_DEFAULT.x0, I111_DEFAULT.y0])
    setW(I111_DEFAULT.w)
    setH(I111_DEFAULT.h)
  }
  const field = (name: 'a' | 'b' | 'c' | 'd', label: string) => (
    <RangeField key={name} name={name} message="enter a value between −4 and 4" label={label} value={m[name]} min={-4} max={4} step={0.1} onChange={(v) => setM({ ...m, [name]: v })} format={(v) => fmt(v, 1)} />
  )
  const orient = R.orientation === 'kept' ? 'kept (det > 0)' : R.orientation === 'reversed' ? 'reversed (det < 0)' : 'collapsed (det = 0)'
  return (
    <Fig
      id="i11-1"
      number="11.2"
      kind="Interactive"
      title="A linear change of variables multiplies every area by the same factor |det|."
      note="Left, the xy-plane with the unit square and a movable rectangle; right, their images under u = ax + by, v = cx + dy. However you move or resize the rectangle, the ratio of areas stays |ad − bc|; a negative determinant reverses the order of the corner labels."
    >
      <TwoPanel
        map="u = ax + by, v = cx + dy"
        left={
          <Panel title="xy-plane (drag the rectangle's lower-left corner)">
            <Plane x={[-3, 3]} y={[-3, 3]} tickStep={1} maxHeight={360} axisLabels={['x', 'y']} label={`The xy-plane with the unit square A B C D, a background grid of squares of side 0.5, and a movable rectangle with lower-left corner (${fmt(corner[0], 2)}, ${fmt(corner[1], 2)}), width ${fmt(w, 2)} and height ${fmt(h, 2)}`}>
              {grid.map((c) => (
                <g key={c}>
                  <PolyLine pts={[[c, -2], [c, 2]]} series="lib-c1" width={1} opacity={0.25} />
                  <PolyLine pts={[[-2, c], [2, c]]} series="lib-c1" width={1} opacity={0.25} />
                </g>
              ))}
              <Poly pts={rect} series="lib-c3" opacity={0.3} width={2} />
              <Poly pts={UNIT_SQUARE} series="lib-c1" opacity={0.12} width={2.5} />
              <CornerLabels pts={UNIT_SQUARE} names={['A', 'B', 'C', 'D']} />
              <AngleArc at={[0.5, 0.5]} from={0.6} sweep={4.6} r={0.16} series="lib-c1" width={1.75} />
              <DragPoint at={corner} onChange={(p) => setCorner([clampTo(p[0], -2.5, 2.5), clampTo(p[1], -2.5, 2.5)])} label="Rectangle lower-left corner" series="lib-c3" snap={0.05} step={0.05} shiftFactor={10} />
            </Plane>
          </Panel>
        }
        right={
          <Panel title="uv-plane: the images">
            <Plane x={[-I111_VIEW, I111_VIEW]} y={[-I111_VIEW, I111_VIEW]} tickStep={2} maxHeight={360} axisLabels={['u', 'v']} label={`The uv-plane with the image of the unit square (area ${fmt(R.unitArea, 2)}), the image of the movable rectangle (area ${fmt(R.imageArea, 3)}) and the images of the grid lines; the column vectors (${fmt(m.a, 1)}, ${fmt(m.c, 1)}) and (${fmt(m.b, 1)}, ${fmt(m.d, 1)}) are drawn from the origin`}>
              {grid.map((c) => (
                <g key={c}>
                  <PolyLine pts={[applyLin(m, [c, -2]), applyLin(m, [c, 2])]} series="lib-c2" width={1} opacity={0.25} />
                  <PolyLine pts={[applyLin(m, [-2, c]), applyLin(m, [2, c])]} series="lib-c2" width={1} opacity={0.25} />
                </g>
              ))}
              <Poly pts={rectImg} series="lib-c3" opacity={0.45} width={2} />
              <Poly pts={unitImg} series="lib-c2" opacity={0.12} width={2.5} />
              {allZero ? <SeriesDot at={[0, 0]} series="lib-c2" r={5} /> : null}
              <CornerLabels pts={unitImg} names={['A′', 'B′', 'C′', 'D′']} />
              {singular ? null : <AngleArc at={centroid(unitImg)} from={0.6} sweep={R.orientation === 'kept' ? 4.6 : -4.6} r={0.45} series="lib-c2" width={1.75} />}
              <Arrow from={[0, 0]} to={col1} series="lib-c4" width={2.5} />
              <Arrow from={[0, 0]} to={col2} series="lib-c4" width={2.5} />
              <LabelPick at={col1} long="(a, c)" short="" anchor="start" offset={[8, 14]} series="lib-c4" min={0} />
              <LabelPick at={col2} long="(b, d)" short="" anchor="start" offset={[8, -8]} series="lib-c4" min={0} />
            </Plane>
          </Panel>
        }
      />
      <div className="mt-4">
        <ControlGrid max={2}>
          {field('a', 'a (u = ax + by)')}
          {field('b', 'b')}
          {field('c', 'c (v = cx + dy)')}
          {field('d', 'd')}
          <RangeField name="width" message="width must be between 0.1 and 2" label="Rectangle width w" value={w} min={0.1} max={2} step={0.05} onChange={setW} format={(v) => fmt(v, 2)} />
          <RangeField name="height" message="height must be between 0.1 and 2" label="Rectangle height h" value={h} min={0.1} max={2} step={0.05} onChange={setH} format={(v) => fmt(v, 2)} />
        </ControlGrid>
      </div>
      <ButtonRow label="Actions">
        <ActionButton onClick={() => setM(swapRows(m))}>Swap rows</ActionButton>
        <ResetButton onClick={reset} />
      </ButtonRow>
      <Lines>
        <p>
          det = ad − bc = {fmt(R.det, 2)}; area of image of unit square = |ad − bc| = {fmt(R.unitArea, 2)}
        </p>
        <p>
          Rectangle area = w·h = {fmt(R.rectArea, 3)}; image area = |ad − bc|·w·h = {fmt(R.imageArea, 3)}
        </p>
        <p>Ratio = image area / rectangle area = {R.ratio === null ? '—' : fmt(R.ratio, 2)}</p>
        <p>Orientation: {orient}</p>
        {singular ? <p className="font-semibold" style={{ color: 'var(--lib-c4)' }}>{SINGULAR_TEXT}</p> : null}
        {outside ? <p className="text-ink-muted">part of the image is outside the view</p> : null}
        <p className="text-ink-muted">Rectangle corner ({fmt(corner[0], 2)}, {fmt(corner[1], 2)}); the unit square's corners A, B, C, D map to A′ = (0, 0), B′ = ({fmt(m.a, 1)}, {fmt(m.c, 1)}), C′ = ({fmt(m.a + m.b, 1)}, {fmt(m.c + m.d, 1)}), D′ = ({fmt(m.b, 1)}, {fmt(m.d, 1)}).</p>
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">the unit square and grid in the xy-plane (circular arrow: A → B → C → D)</LegendItem>
        <LegendItem series="lib-c2">their images in the uv-plane (circular arrow: traversal of A′ → B′ → C′ → D′)</LegendItem>
        <LegendItem series="lib-c3">the movable rectangle and its image</LegendItem>
        <LegendItem series="lib-c4">the column vectors (a, c) and (b, d), the images of the unit vectors</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── f11-2 ───────── */

function F112Fig() {
  const { u0, v0, du, dv } = F112
  const P = f112Image(u0, v0)
  const pt = partials('M1', u0, v0)
  const tU: Vec2 = [P[0] + pt.xu * du, P[1] + pt.yu * du]
  const tV: Vec2 = [P[0] + pt.xv * dv, P[1] + pt.yv * dv]
  const tUV: Vec2 = [tU[0] + pt.xv * dv, tU[1] + pt.yv * dv]
  const cell = useMemo<Vec2[]>(() => {
    const [a, b] = [u0, u0 + du]
    const [c, d] = [v0, v0 + dv]
    return [
      ...sample(20, (t) => f112Image(a + (b - a) * t, c)),
      ...sample(20, (t) => f112Image(b, c + (d - c) * t)),
      ...sample(20, (t) => f112Image(b - (b - a) * t, d)),
      ...sample(20, (t) => f112Image(a, d - (d - c) * t)),
    ]
  }, [u0, v0, du, dv])
  const [Q, S, Rr] = [f112Image(u0 + du, v0), f112Image(u0 + du, v0 + dv), f112Image(u0, v0 + dv)]
  return (
    <Fig
      id="f11-2"
      number="11.3"
      title="One cell of a curved grid is almost the parallelogram spanned by the two partial-derivative vectors."
      note="The shaded region is the grid cell 1 ≤ u ≤ 1.2, 0.5 ≤ v ≤ 0.7 of the map x = u² − v², y = 2uv, drawn in the xy-plane. The arrows are the partial-derivative vectors at P times Δu and Δv; the dashed parallelogram they span has area |J|ΔuΔv. At this cell size the two areas differ by about a fifth; the relative difference shrinks to zero as Δu and Δv shrink."
    >
      <Plane x={[0, 1.6]} y={[0.6, 2]} tickStep={0.2} maxHeight={560} axisLabels={['x', 'y']} label="The xy-plane with curved grid lines of the map x = u² − v², y = 2uv, the cell between u = 1 and 1.2 and v = 0.5 and 0.7 with corners P = (0.75, 1), Q = (1.19, 1.2), R = (0.51, 1.4), S = (0.95, 1.68), the two partial-derivative arrows from P times Δu and Δv, and the dashed parallelogram they span">
        {F112_GRID_U.map((u) => (
          <ParamPlot key={`u${u}`} p={(v) => f112Image(u, v)} t={[0.3, 0.9]} series="lib-c1" width={1.25} samples={60} />
        ))}
        {F112_GRID_V.map((v) => (
          <ParamPlot key={`v${v}`} p={(u) => f112Image(u, v)} t={[0.8, 1.4]} series="lib-c1" width={1.25} samples={60} />
        ))}
        <Tag at={f112Image(1, 0.85)} anchor="end" offset={[-6, 0]} series="lib-c1">u = 1</Tag>
        <Tag at={f112Image(1.2, 0.8)} anchor="end" offset={[-6, 0]} series="lib-c1">u = 1.2</Tag>
        <Tag at={f112Image(1.3, 0.5)} anchor="start" offset={[6, 14]} series="lib-c1">v = 0.5</Tag>
        <Tag at={f112Image(1.3, 0.7)} anchor="start" offset={[6, 14]} series="lib-c1">v = 0.7</Tag>
        <Poly pts={cell} series="lib-c2" opacity={0.28} width={2.5} />
        <Poly pts={[P, tU, tUV, tV]} series="lib-c3" opacity={0} width={2} dashed />
        <Arrow from={P} to={tU} series="lib-c4" width={3} />
        <Arrow from={P} to={tV} series="lib-c4" width={3} />
        <LabelPick at={tU} long="x_u Δu i + y_u Δu j" short="x_uΔu" anchor="start" offset={[8, 14]} series="lib-c4" min={440} />
        <LabelPick at={tV} long="x_v Δv i + y_v Δv j" short="x_vΔv" anchor="end" offset={[-8, 4]} series="lib-c4" min={440} />
        <SeriesDot at={P} series="lib-c2" r={4.5} label="P" labelOffset={[-14, 14]} />
        <SeriesDot at={Q} series="lib-c2" r={4.5} label="Q" labelOffset={[8, 14]} />
        <SeriesDot at={Rr} series="lib-c2" r={4.5} label="R" labelOffset={[-14, -6]} />
        <SeriesDot at={S} series="lib-c2" r={4.5} label="S" labelOffset={[8, -6]} />
      </Plane>
      <Lines>
        <p>
          P = ({fmt(P[0], 2)}, {fmt(P[1], 2)}); x_u = {fmt(pt.xu, 0)}, y_u = {fmt(pt.yu, 0)}, x_v = {fmt(pt.xv, 0)}, y_v = {fmt(pt.yv, 0)}; J = {fmt(pt.J, 0)}. The arrows end at ({fmt(tU[0], 2)}, {fmt(tU[1], 2)}) and ({fmt(tV[0], 2)}, {fmt(tV[1], 2)}).
        </p>
      </Lines>
      <LegendList>
        <LegendItem series="lib-c2">cell area {fmt(F112_CELL_AREA, 3)} (curved cell PQSR)</LegendItem>
        <LegendItem series="lib-c3">parallelogram area |J| Δu Δv = {fmt(F112_PARALLELOGRAM_AREA, 3)} (dashed)</LegendItem>
        <LegendItem series="lib-c4">partial-derivative vectors from P, scaled by Δu = Δv = 0.2</LegendItem>
        <LegendItem series="lib-c1">grid curves u = 0.8, 1, 1.2, 1.4 and v = 0.3, 0.5, 0.7, 0.9 (unlabelled ones are the others)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── i11-2 ───────── */

function I112Fig() {
  const [map, setMap] = useState<MapId>(I112_DEFAULT.map)
  const [uv, setUv] = useState<Vec2>([I112_DEFAULT.u0, I112_DEFAULT.v0])
  const [h, setH] = useState(I112_DEFAULT.h)
  const [anchor, setAnchor] = useState<Anchor>(I112_DEFAULT.anchor)
  const [u0, v0] = uv
  const M = useMemo(() => microscope(map, u0, v0, h, anchor), [map, u0, v0, h, anchor])
  const win = microscopeWindow(M.xy, M.J, h)
  const cellUV: Vec2[] = anchor === 'centre' ? [[u0 - h / 2, v0 - h / 2], [u0 + h / 2, v0 - h / 2], [u0 + h / 2, v0 + h / 2], [u0 - h / 2, v0 + h / 2]] : [[u0, v0], [u0 + h, v0], [u0 + h, v0 + h], [u0, v0 + h]]
  const reset = () => {
    setMap(I112_DEFAULT.map)
    setUv([I112_DEFAULT.u0, I112_DEFAULT.v0])
    setH(I112_DEFAULT.h)
    setAnchor(I112_DEFAULT.anchor)
  }
  const part = M.part
  const ok = M.blocked === null
  return (
    <Fig
      id="i11-2"
      number="11.4"
      kind="Interactive"
      title="The Jacobian microscope: shrink a square and its image becomes the predicted parallelogram."
      note="Left, a small square of side h in the uv-plane; right, its exact image under the chosen map (shaded) and the parallelogram predicted by the partial derivatives (dashed). The readouts compare the true area with |J|h²; as h shrinks their ratio approaches 1."
    >
      <TwoPanel
        map={MAP_LABEL[map]}
        left={
          <Panel title="uv-plane (drag the point)">
            <Plane x={[0, 2.2]} y={[-1.6, 1.6]} tickStep={0.5} maxHeight={420} axisLabels={['u', 'v']} label={`The uv-plane with a square of side ${fmt(h, 2)} ${anchor === 'centre' ? 'centred at' : 'with lower-left corner at'} (${fmt(u0, 2)}, ${fmt(v0, 2)})`}>
              <Poly pts={cellUV} series="lib-c1" opacity={0.4} width={2} />
              <DragPoint at={uv} onChange={(p) => setUv([clampTo(p[0], I112_U_RANGE[0], I112_U_RANGE[1]), clampTo(p[1], I112_V_RANGE[0], I112_V_RANGE[1])])} label={anchor === 'centre' ? 'Centre of the cell' : 'Lower-left corner of the cell'} series="lib-c1" snap={0.01} step={0.01} shiftFactor={10} />
            </Plane>
          </Panel>
        }
        right={
          <Panel title="xy-plane: exact image and predicted parallelogram">
            <Plane x={win.x} y={win.y} maxHeight={420} axisLabels={['x', 'y']} label={ok ? `The xy-plane centred on the image (${fmt(M.xy[0], 3)}, ${fmt(M.xy[1], 3)}) of the point: the exact image of the cell with area ${sig(M.exact, 5)}, the dashed predicted parallelogram of area ${sig(M.predicted, 4)}, and the two partial-derivative vectors` : 'No image is drawn: the cell reaches u = 0'}>
              {ok ? (
                <g>
                  <Poly pts={M.image} series="lib-c2" opacity={0.28} width={2.5} />
                  <Poly pts={M.para} series="lib-c3" opacity={0} width={2.25} dashed />
                  <Arrow from={M.xy} to={[M.xy[0] + part.xu * h, M.xy[1] + part.yu * h]} series="lib-c4" width={2.5} />
                  <Arrow from={M.xy} to={[M.xy[0] + part.xv * h, M.xy[1] + part.yv * h]} series="lib-c4" width={2.5} />
                  {M.orientation === 'reversed' ? <AngleArc at={centroid(M.image)} from={0.6} sweep={-4.6} r={(win.x[1] - win.x[0]) * 0.05} series="lib-c2" width={1.75} /> : null}
                  <SeriesDot at={M.xy} series="lib-c1" r={4} />
                </g>
              ) : null}
            </Plane>
          </Panel>
        }
      />
      <ButtonRow label="Map">
        {MAP_IDS.map((id) => (
          <ActionButton key={id} pressed={map === id} onClick={() => setMap(id)}>
            {MAP_LABEL[id]}
          </ActionButton>
        ))}
      </ButtonRow>
      <ButtonRow label="Cell anchor">
        <ActionButton pressed={anchor === 'centre'} onClick={() => setAnchor('centre')}>
          Anchor: centre
        </ActionButton>
        <ActionButton pressed={anchor === 'corner'} onClick={() => setAnchor('corner')}>
          Anchor: corner P
        </ActionButton>
      </ButtonRow>
      <div className="mt-4">
        <ControlGrid max={1}>
          <RangeField name="h" message="h must be between 0.01 and 0.5" label="Side h" value={h} min={0.01} max={0.5} step={0.01} onChange={setH} format={(v) => fmt(v, 2)} />
        </ControlGrid>
      </div>
      <ButtonRow label="Actions">
        <ResetButton onClick={reset} />
      </ButtonRow>
      <Lines>
        <p>
          Point (u₀, v₀) = ({fmt(u0, 2)}, {fmt(v0, 2)}) maps to (x, y) = ({fmt(M.xy[0], 3)}, {fmt(M.xy[1], 3)})
        </p>
        <p>
          {MAP_J_TEXT[map]}; J at the point = {fmt(M.J, 3)}
        </p>
        <p>Orientation: {M.orientation === 'kept' ? 'kept (J > 0)' : 'reversed (J < 0)'}</p>
        {M.blocked !== null ? (
          <p className="font-semibold" style={{ color: 'var(--lib-c4)' }}>{M.blocked}</p>
        ) : null}
        <p>Predicted area |J|h² = {ok || M.blocked !== BLOCK_ZERO ? sig(M.predicted, 4) : '—'}</p>
        <p>Exact area = {ok ? sig(M.exact, 5) : '—'}</p>
        <p>Ratio exact / predicted = {M.ratio === null ? '—' : fmt(M.ratio, 4)}</p>
        <p>Relative error = {M.relErrPct === null ? '—' : `${fmt(M.relErrPct, 2)}%`}</p>
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">the cell in the uv-plane and its point (u₀, v₀)</LegendItem>
        <LegendItem series="lib-c2">the exact image of the cell (outline traced at 200 points per side)</LegendItem>
        <LegendItem series="lib-c3">the predicted parallelogram: partial-derivative vectors times h</LegendItem>
        <LegendItem series="lib-c4">the vectors (x_u, y_u)h and (x_v, y_v)h from the image of the point</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── f11-3 ───────── */

function F113Fig() {
  const cells = useMemo(() => {
    const out: { r1: number; r2: number; t1: number; t2: number; k: number; j: number }[] = []
    for (let k = 0; k < 4; k++) for (let j = 0; j < 2; j++) out.push({ r1: F113_R[k], r2: F113_R[k + 1], t1: F113_THETA[j], t2: F113_THETA[j + 1], k, j })
    return out
  }, [])
  const ringPoly = (c: { r1: number; r2: number; t1: number; t2: number }): Vec2[] => [
    ...sample(24, (s) => [c.r1 * Math.cos(c.t1 + (c.t2 - c.t1) * s), c.r1 * Math.sin(c.t1 + (c.t2 - c.t1) * s)] as Vec2),
    ...sample(24, (s) => [c.r2 * Math.cos(c.t2 - (c.t2 - c.t1) * s), c.r2 * Math.sin(c.t2 - (c.t2 - c.t1) * s)] as Vec2),
  ]
  return (
    <Fig
      id="f11-3"
      number="11.5"
      title="Drawing r and θ as Cartesian coordinates: equal rectangles become annular pieces whose areas grow like r."
      note="Left, the rectangle 0 ≤ r ≤ 2, 0 ≤ θ ≤ π/2 drawn as if r and θ were Cartesian coordinates; right, its image, the quarter disk of radius 2. Equal cells on the left become pieces whose areas grow in proportion to r, as the Jacobian r predicts, and the left edge r = 0 shrinks to the origin."
    >
      <TwoPanel
        map="x = r cos θ, y = r sin θ"
        note="r = 0 collapses to a point"
        left={
          <Panel title="rθ-plane">
            <Plane x={[-0.15, 2.3]} y={[-0.15, 1.8]} tickStep={0.5} maxHeight={360} axisLabels={['r', 'θ']} label="The rθ-plane with the rectangle 0 ≤ r ≤ 2, 0 ≤ θ ≤ π/2 divided by r = 0.5, 1, 1.5 and θ = π/4 into eight cells of area 0.393 each; the edge r = 0 is drawn thick">
              {cells.map((c) => (
                <g key={`${c.k}${c.j}`}>
                  <Poly pts={[[c.r1, c.t1], [c.r2, c.t1], [c.r2, c.t2], [c.r1, c.t2]]} series="lib-c1" opacity={0.1} width={1.75} />
                  <Tag at={[(c.r1 + c.r2) / 2, (c.t1 + c.t2) / 2]} anchor="middle" offset={[0, 4]}>{fmt(F113_CELL_AREA, 3)}</Tag>
                </g>
              ))}
              <PolyLine pts={[[0, 0], [0, Math.PI / 2]]} series="lib-c4" width={5} />
            </Plane>
          </Panel>
        }
        right={
          <Panel title="xy-plane">
            <Plane x={[-0.15, 2.3]} y={[-0.15, 2.3]} tickStep={0.5} maxHeight={360} axisLabels={['x', 'y']} label="The quarter disk of radius 2 divided by the circles r = 0.5, 1, 1.5 and the ray θ = π/4 into eight pieces with areas 0.098, 0.295, 0.491 and 0.687 (two pieces for each ring); the whole edge r = 0 has collapsed to the origin">
              {cells.map((c) => (
                <g key={`${c.k}${c.j}`}>
                  <Poly pts={ringPoly(c)} series="lib-c2" opacity={0.1} width={1.75} />
                  <Tag at={[((c.r1 + c.r2) / 2) * Math.cos((c.t1 + c.t2) / 2), ((c.r1 + c.r2) / 2) * Math.sin((c.t1 + c.t2) / 2)]} anchor="middle" offset={[0, 4]}>{fmt(F113_RINGS[c.k], 3)}</Tag>
                </g>
              ))}
              <SeriesDot at={[0, 0]} series="lib-c4" r={6} />
            </Plane>
          </Panel>
        }
      />
      <Lines>
        <p>
          Every cell on the left has area 0.5 × π/4 ≈ {fmt(F113_CELL_AREA, 3)}. On the right the two pieces of each ring have area ½(r₂² − r₁²)(π/4): {F113_RINGS.map((a) => fmt(a, 3)).join(', ')} for the rings from the origin outwards.
        </p>
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">the eight equal cells of the rθ-rectangle (area 0.393 each)</LegendItem>
        <LegendItem series="lib-c2">their images: annular pieces whose areas grow with r</LegendItem>
        <LegendItem series="lib-c4">the edge r = 0 (thick, left) collapses to the origin (dot, right): J = r = 0</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── f11-4 ───────── */

function F114Fig() {
  return (
    <Fig
      id="f11-4"
      number="11.6"
      title="Two pictures of the same limits: hyperbolic slices in the rectangle, horizontal slices in the triangle."
      note="Left, the region of integration in the xy-plane with the curves v = xy = constant along which u = x increases; right, the same region in the uv-plane, where these curves become horizontal segments. Both pictures give the limits u from v/2 to 1 and v from 0 to 2."
    >
      <TwoPanel
        map="u = x, v = xy"
        note="x = 0 collapses to (0, 0)"
        left={
          <Panel title="xy-plane: the rectangle">
            <Plane x={[-0.1, 1.3]} y={[-0.1, 2.4]} tickStep={0.5} maxHeight={420} axisLabels={['x', 'y']} label="The rectangle 0 ≤ x ≤ 1, 0 ≤ y ≤ 2 cut by the hyperbolas xy = v for v = 0.25 to 1.75; each runs from its entry point (v/2, 2) on the top edge to its exit point (1, v) on the right edge; the left edge x = 0 is drawn thick">
              <Poly pts={[[0, 0], [1, 0], [1, 2], [0, 2]]} series="lib-c1" opacity={0.12} width={2.5} />
              {F114_V.map((v) => (
                <g key={v}>
                  <ParamPlot p={(t) => f114Hyperbola(v, t)} t={[0, 1]} series="lib-c4" width={F114_LABELLED.includes(v) ? 2.5 : 1.5} samples={40} />
                  <SeriesDot at={f114Entry(v)} series="lib-c4" r={3} />
                </g>
              ))}
              {F114_LABELLED.map((v) => (
                <Tag key={v} at={f114Exit(v)} anchor="start" offset={[6, 4]} series="lib-c4">{`v = ${v}`}</Tag>
              ))}
              <PolyLine pts={[[0, 0], [0, 2]]} series="lib-c3" width={5} />
              <Tag at={[1, 1.1]} anchor="end" offset={[-6, 0]}>x = 1</Tag>
              <Tag at={[0.5, 2]} anchor="middle" offset={[0, -8]}>y = 2</Tag>
              <Tag at={[0.5, 0]} anchor="middle" offset={[0, -8]}>y = 0</Tag>
            </Plane>
          </Panel>
        }
        right={
          <Panel title="uv-plane: the triangle">
            <Plane x={[-0.1, 1.3]} y={[-0.1, 2.4]} tickStep={0.5} maxHeight={420} axisLabels={['u', 'v']} label="The triangle with corners (0, 0), (1, 0), (1, 2) in the uv-plane; the same slices are horizontal segments v = constant from u = v/2 to u = 1; the whole left edge of the rectangle has collapsed to the origin">
              <Poly pts={F114_TRIANGLE} series="lib-c2" opacity={0.12} width={2.5} />
              {F114_V.map((v) => (
                <g key={v}>
                  <PolyLine pts={[[v / 2, v], [1, v]]} series="lib-c4" width={F114_LABELLED.includes(v) ? 2.5 : 1.5} />
                  <SeriesDot at={[v / 2, v]} series="lib-c4" r={3} />
                </g>
              ))}
              {F114_LABELLED.map((v) => (
                <Tag key={v} at={[1, v]} anchor="start" offset={[6, 4]} series="lib-c4">{`v = ${v}`}</Tag>
              ))}
              <SeriesDot at={[0, 0]} series="lib-c3" r={6} label="(0, 0)" labelOffset={[8, -8]} />
              <Tag at={[1, 1.9]} anchor="end" offset={[-6, 0]}>u = 1</Tag>
              <Tag at={[0.45, 0.9]} anchor="end" offset={[-4, 0]}>v = 2u</Tag>
              <Tag at={[0.5, 0]} anchor="middle" offset={[0, -8]}>v = 0</Tag>
            </Plane>
          </Panel>
        }
      />
      <Lines>
        <p>
          <InlineMath latex="\int_0^2\!\int_{v/2}^{1} \cdots\,du\,dv" />: for each v from 0 to 2 the slice enters at u = v/2 and leaves at u = 1; the hyperbola xy = 2 touches only the corner (1, 2).
        </p>
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">the rectangle 0 ≤ x ≤ 1, 0 ≤ y ≤ 2</LegendItem>
        <LegendItem series="lib-c2">the triangle with corners (0, 0), (1, 0), (1, 2)</LegendItem>
        <LegendItem series="lib-c4">slices xy = v (v = 0.25 to 1.75 in steps of 0.25; labelled v = 0.5, 1, 1.5), with their entry points as dots</LegendItem>
        <LegendItem series="lib-c3">the edge x = 0 (thick) and its image, the origin (dot)</LegendItem>
      </LegendList>
    </Fig>
  )
}

export function Ch11Visual({ id }: { id: string }) {
  switch (id) {
    case 'f11-1':
      return <F111Fig />
    case 'i11-1':
      return <I111Fig />
    case 'f11-2':
      return <F112Fig />
    case 'i11-2':
      return <I112Fig />
    case 'f11-3':
      return <F113Fig />
    case 'f11-4':
      return <F114Fig />
    default:
      return null
  }
}
