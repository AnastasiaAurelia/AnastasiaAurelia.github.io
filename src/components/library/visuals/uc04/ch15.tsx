import { useCallback, useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, ResetButton } from '@/components/long-form/chart-kit'
import { ActionButton, Arrow, ButtonRow, DragPoint, FnPlot, LegendItem, ParamPlot, Plane, Poly, PolyLine, Ring, Segment, fmt, usePlane, type Series, type Vec2 } from '@/components/library/viz-kit'
import { FieldArrows, HatchPath, HeatGrid, Heads, SegHead, Tag, circlePts, divergingMix } from './field-kit'
import { Fig, LabelPick, LegendList, Lines, Panel, PanelGrid, RangeField, SeriesDot, WideOnly } from './shared'
import {
  F151_A,
  F151_ARC_S,
  F151_B,
  F151_CIRCLE,
  F151_DT,
  F151_FIELD,
  F151_HEIGHT_FOOT,
  F151_HEIGHT_TIP,
  F151_LATTICE_X,
  F151_LATTICE_Y,
  F151_PARALLELOGRAM,
  F151_SCALE,
  F152_ANNULUS,
  F152_CUTS,
  F152_ELLIPSE,
  F152_HOLES,
  F152_NORMAL_ANGLES,
  F152_SLIT_OFFSET,
  F153_CAP,
  F153_CURVES,
  F153_LATTICE,
  F153_MIN_R,
  F153_SCALE,
  F154_LOOP,
  F154_PANELS,
  F154_TITLE,
  I151_CAP,
  I151_DEFAULT,
  I151_LATTICE,
  I151_SCALE,
  I152_CAP,
  I152_DEFAULT,
  I152_DIV_RANGE,
  I152_LATTICE,
  I152_SCALE,
  f151ArcNormal,
  f151ArcPoint,
  f152EllipseNormal,
  fluxOf,
  i152Div,
  i152Field,
  i152Ratio,
  squareFlux,
  type RegionId,
} from './math-ch15'

const PI = Math.PI
const unit = (t: number): Vec2 => [Math.cos(t), Math.sin(t)]
const add = (p: Vec2, v: Vec2, k = 1): Vec2 => [p[0] + k * v[0], p[1] + k * v[1]]
const f4 = (v: number) => fmt(v, 4)
const f6 = (v: number) => fmt(v, 6)

/** Fill (or hatch) the region bounded by the given closed point lists, using the even-odd rule so inner rings are holes. */
function Fill({ rings, series = 'lib-c2', opacity = 0.25, hatch }: { rings: Vec2[][]; series?: Series; opacity?: number; hatch?: boolean }) {
  const { sx, sy } = usePlane()
  const d = rings.map((r) => `M${r.map((p) => `${sx(p[0]).toFixed(2)},${sy(p[1]).toFixed(2)}`).join('L')}Z`).join('')
  if (hatch) return <HatchPath d={d} series={series} />
  return <path d={d} fillRule="evenodd" className="stroke-none" style={{ fill: `var(--${series})`, fillOpacity: opacity }} />
}

/* ───────── f15-1 ───────── */

const constField = (): Vec2 => F151_FIELD

function F151Fig() {
  const F = F151_FIELD
  const mid: Vec2 = [0, 1]
  const nPart: Vec2 = [F[0] * 0.4, 0]
  const tPart: Vec2 = [0, F[1] * 0.4]
  return (
    <Fig
      id="f15-1"
      number="15.1"
      title="Flux counts what crosses a curve: the fluid crossing a segment in time Δt fills a parallelogram of height (F · n) Δt, and n always points to the right of the direction of travel."
      note="Left: a uniform flow F = ⟨2, 1⟩ crosses the segment from (0, 0) to (0, 2); the fluid that crosses in time Δt fills the shaded parallelogram, whose height is the normal component of F times Δt. Right: the unit normal is the unit tangent turned a quarter turn clockwise, so it points out of a counterclockwise closed curve and to the right of travel on an open curve."
    >
      <PanelGrid cols={2}>
        <Panel title="A uniform flow across a segment">
          <Plane x={[-2, 2]} y={[-1, 3]} tickStep={1} maxHeight={420} axisLabels={['x', 'y']} label="The uniform field F = ⟨2, 1⟩ drawn as arrows. The segment C from A = (0, 0) to B = (0, 2) has unit tangent T = ⟨0, 1⟩ and unit normal n = ⟨1, 0⟩, to the right of the direction of travel. The parallelogram with vertices (0, 0), (0, 2), (−1, 1.5), (−1, −0.5) is the fluid that crosses C in time Δt = 0.5; its height is (F · n) Δt = 1 and its area is 2. At (0, 1) the field splits into the normal part ⟨2, 0⟩, which carries fluid across C, and the tangential part ⟨0, 1⟩, which carries it along C.">
            <Poly pts={F151_PARALLELOGRAM} series="lib-c1" opacity={0.2} width={1} />
            <FieldArrows field={constField} xs={F151_LATTICE_X} ys={F151_LATTICE_Y} scale={F151_SCALE} cap={1} series="lib-c1" width={1.5} />
            <PolyLine pts={[F151_A, F151_B]} series="lib-c2" width={4} />
            <SegHead a={F151_A} b={F151_B} t={0.8} len={0.3} series="lib-c2" width={3} />
            <Segment a={F151_HEIGHT_TIP} b={F151_HEIGHT_FOOT} dashed className="stroke-ink" width={1.5} />
            <Arrow from={mid} to={add(mid, [0.5, 0])} series="lib-c3" width={3.5} label="n" labelOffset={[2, -9]} />
            <Arrow from={mid} to={add(mid, nPart)} series="lib-c4" width={1.5} />
            <Arrow from={mid} to={add(mid, tPart)} series="lib-c4" width={1.5} />
            <SeriesDot at={F151_A} series="lib-ink" r={4} label="A" labelOffset={[-14, 16]} />
            <SeriesDot at={F151_B} series="lib-ink" r={4} label="B" labelOffset={[-14, -4]} />
            <Tag at={[0, 0.5]} anchor="end" offset={[-8, 0]} series="lib-c2">T</Tag>
            <LabelPick at={[-0.5, 0.35]} long="crosses in time Δt" short="Δt" anchor="middle" offset={[0, 0]} min={380} series="lib-c1" />
            <LabelPick at={[-0.5, 1.5]} long="(F · n) Δt" short="height" anchor="middle" offset={[0, -6]} min={380} />
            <LabelPick at={add(mid, tPart)} long="carries fluid along C" short="along" anchor="start" offset={[8, -2]} min={380} series="lib-c4" />
            <LabelPick at={add(mid, nPart)} long="carries fluid across C" short="across" anchor="start" offset={[8, 14]} min={380} series="lib-c4" />
          </Plane>
        </Panel>
        <Panel title="Which way n points">
          <Plane x={[-1.6, 2.2]} y={[-1.4, 1.6]} tickStep={1} maxHeight={420} axisLabels={['x', 'y']} label="Left: the counterclockwise unit circle with the unit tangent T (grey) and unit normal n (green) at eight points: n always points out of the circle. Right: the open arc (0.9 + s, −1.2 + s²), traversed with increasing s, with the normal n at s = 0.25, 0.5, 0.75 pointing to the right of the direction of travel.">
            <ParamPlot p={unit} t={[0, 2 * PI]} series="lib-c2" width={2.5} samples={120} />
            <Heads p={unit} ts={[PI / 8, (5 * PI) / 8, (9 * PI) / 8, (13 * PI) / 8]} dt={0.06} series="lib-c2" width={3} />
            {F151_CIRCLE.map((c, k) => (
              <g key={k}>
                <Arrow from={c.p} to={add(c.p, c.T, 0.3)} muted width={1.5} />
                <Arrow from={c.p} to={add(c.p, c.n, 0.3)} series="lib-c3" width={2} />
              </g>
            ))}
            <LabelPick at={[0, 0]} long="counterclockwise: n points out" short="n points out" anchor="middle" offset={[0, 4]} min={380} />
            <ParamPlot p={f151ArcPoint} t={[0, 1]} series="lib-c2" width={3} samples={50} />
            <Heads p={f151ArcPoint} ts={[0.15, 0.6]} dt={0.03} series="lib-c2" width={3} />
            {F151_ARC_S.map((s) => (
              <Arrow key={s} from={f151ArcPoint(s)} to={add(f151ArcPoint(s), f151ArcNormal(s), 0.3)} series="lib-c3" width={2} />
            ))}
            <LabelPick at={[1.0, -1.3]} long="n is on your right" short="n on right" anchor="start" offset={[0, 0]} min={380} series="lib-c3" />
          </Plane>
        </Panel>
      </PanelGrid>
      <Lines>
        <p>L = 2, F · n = 2, area crossing in Δt = 0.5: 2 (= L · (F · n) · Δt = {fmt(2 * 2 * F151_DT, 0)})</p>
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">the uniform field F = ⟨2, 1⟩ (0.4 grid units per unit of |F|) and the fluid that crosses C in Δt</LegendItem>
        <LegendItem series="lib-c2">the segment C (left) and the curves (right), with direction arrowheads</LegendItem>
        <LegendItem series="lib-c3">the unit normal n, a quarter turn clockwise from the tangent T (grey on the right)</LegendItem>
        <LegendItem series="lib-c4">F split at (0, 1) into its normal part ⟨2, 0⟩ and tangential part ⟨0, 1⟩</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── i15-1 ───────── */

function I151Fig() {
  const D = I151_DEFAULT
  const [M, setM] = useState(D.M)
  const [N, setN] = useState(D.N)
  const [P, setP] = useState<Vec2>(D.P)
  const [Q, setQ] = useState<Vec2>(D.Q)
  const r = useMemo(() => fluxOf(M, N, P, Q), [M, N, P, Q])
  const field = useCallback((): Vec2 => [M, N], [M, N])
  const reset = () => {
    setM(D.M)
    setN(D.N)
    setP(D.P)
    setQ(D.Q)
  }
  const mid: Vec2 = [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2]
  const showPar = r.state === 'normal' && Math.abs(r.flux) >= 0.0005
  const message = r.state === 'zero-length' ? 'Segment has zero length: no normal direction is defined; flux = 0' : r.state === 'zero-field' ? 'F = 0: no flow, flux 0' : null
  const direction = r.direction === 'left-to-right' ? 'net crossing left to right' : r.direction === 'right-to-left' ? 'net crossing right to left' : 'no net crossing (segment parallel to F or F = 0)'
  const f1 = (v: number) => fmt(v, 1)
  return (
    <Fig
      id="i15-1"
      number="15.2"
      kind="Interactive"
      title="Flux of a uniform flow across a segment you can move: (F · n) L = M Δy − N Δx."
      note="Arrows show the uniform flow F = ⟨M, N⟩; drag P and Q to move the segment. The flux is the normal component times the length, which for a uniform field equals M Δy − N Δx and depends only on the end points; swapping the end points reverses n and the sign."
    >
      <Plane x={[-4, 4]} y={[-4, 4]} tickStep={1} maxHeight={560} axisLabels={['x', 'y']} label={`The uniform flow F = ⟨${f1(M)}, ${f1(N)}⟩ and the segment from P = (${f1(P[0])}, ${f1(P[1])}) to Q = (${f1(Q[0])}, ${f1(Q[1])}). ${message ?? `Flux ${f4(r.flux)}: ${direction}.`}`}>
        <FieldArrows field={field} xs={I151_LATTICE} ys={I151_LATTICE} scale={I151_SCALE} cap={I151_CAP} series="lib-c1" width={1} />
        {showPar ? <Poly pts={r.parallelogram} series={r.flux > 0 ? 'lib-c1' : 'lib-c4'} opacity={0.25} width={1} /> : null}
        {r.state !== 'zero-length' ? (
          <>
            <Arrow from={P} to={Q} series="lib-c2" width={3.5} />
            {r.T ? <Arrow from={mid} to={add(mid, r.T, 0.8)} muted width={2} label="T" labelOffset={[4, 12]} /> : null}
            {r.n ? <Arrow from={mid} to={add(mid, r.n, 0.8)} series="lib-c3" width={2.5} label="n" labelOffset={[4, -6]} /> : null}
          </>
        ) : null}
        {r.direction !== 'none' ? (
          <Tag at={mid} anchor="middle" offset={[0, r.n && r.n[1] > 0 ? 28 : -22]} series={r.flux > 0 ? 'lib-c1' : 'lib-c4'}>
            {r.direction === 'left-to-right' ? 'left to right' : 'right to left'}
          </Tag>
        ) : null}
        <DragPoint at={P} onChange={setP} label="Point P" series="lib-c2" snap={0.1} step={0.1} shiftFactor={10} />
        <DragPoint at={Q} onChange={setQ} label="Point Q" series="lib-c2" snap={0.1} step={0.1} shiftFactor={10} />
        <Tag at={P} anchor="start" offset={[10, -10]}>P</Tag>
        <Tag at={Q} anchor="start" offset={[10, -10]}>Q</Tag>
      </Plane>
      <div className="mt-4">
        <ControlGrid max={2}>
          <RangeField name="M" label="M" value={M} min={-3} max={3} step={0.1} onChange={setM} format={f1} />
          <RangeField name="N" label="N" value={N} min={-3} max={3} step={0.1} onChange={setN} format={f1} />
        </ControlGrid>
      </div>
      <ButtonRow label="Actions">
        <ActionButton
          onClick={() => {
            setP(Q)
            setQ(P)
          }}
        >
          Reverse direction
        </ActionButton>
        <ResetButton onClick={reset} />
      </ButtonRow>
      <Lines mono>
        <p>Δx = {fmt(r.dx, 2)}, Δy = {fmt(r.dy, 2)}</p>
        <p>L = √(Δx² + Δy²) = {f4(r.L)}</p>
        <p>F · n = (M Δy − N Δx)/L = {r.fn === null ? '—' : f4(r.fn)}</p>
        <p>flux = M Δy − N Δx = {f4(r.flux)}</p>
        <p>Check: (F · n) · L = {r.fn === null ? f4(0) : f4(r.fn * r.L)}</p>
        <p className="font-semibold">{message ?? direction}</p>
      </Lines>
      <LegendList>
        <LegendItem series="lib-c2">the segment from P to Q (drag the handles, or use the arrow keys)</LegendItem>
        <LegendItem series="lib-c3">the unit normal n at the midpoint (to the right of the direction of travel); T is grey</LegendItem>
        <LegendItem series="lib-c1">shaded: fluid crossing in Δt = 0.25, orange when it crosses left to right, purple when right to left</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── i15-2 ───────── */

const clamp2 = (v: number) => Math.min(2, Math.max(-2, v))
const heatDiv = (v: number) => divergingMix(v, I152_DIV_RANGE[0], I152_DIV_RANGE[1], 'lib-c3', 'lib-c4', 70)
const fieldI152 = (x: number, y: number): Vec2 => i152Field(x, y)

function I152Fig() {
  const D = I152_DEFAULT
  const [x0, setX0] = useState(D.x0)
  const [y0, setY0] = useState(D.y0)
  const [h, setH] = useState(D.h)
  const q = useMemo(() => squareFlux(x0, y0, h), [x0, y0, h])
  const reset = () => {
    setX0(D.x0)
    setY0(D.y0)
    setH(D.h)
  }
  const x1 = x0 - h / 2
  const x2 = x0 + h / 2
  const y1 = y0 - h / 2
  const y2 = y0 + h / 2
  const sides: { key: string; flux: number; from: Vec2; out: Vec2; anchor: 'start' | 'middle' | 'end'; off: Vec2 }[] = [
    { key: 'right', flux: q.right, from: [x2, y0], out: [1, 0], anchor: 'start', off: [8, 4] },
    { key: 'left', flux: q.left, from: [x1, y0], out: [-1, 0], anchor: 'end', off: [-8, 4] },
    { key: 'top', flux: q.top, from: [x0, y2], out: [0, 1], anchor: 'middle', off: [0, -10] },
    { key: 'bottom', flux: q.bottom, from: [x0, y1], out: [0, -1], anchor: 'middle', off: [0, 18] },
  ]
  const maxAbs = Math.max(...sides.map((s) => Math.abs(s.flux)), 1e-9)
  const k = Math.min(0.45, 0.9 / maxAbs)
  const f2 = (v: number) => fmt(v, 2)
  const sink = q.total < 0
  const insetY: [number, number] = [q.div - 0.1, q.div + 0.45]
  return (
    <Fig
      id="i15-2"
      number="15.3"
      kind="Interactive"
      title="Divergence is flux out per unit area: shrink the square and watch flux/area approach div F."
      note="Arrows show F = ⟨x², y³/3 + x⟩ over a map of its divergence 2x + y². The four labelled side fluxes add up to the flux out of the square; divided by the area they approach the divergence at the centre, with error exactly h²/12 for this field."
    >
      <Plane x={[-3, 3]} y={[-3, 3]} tickStep={1} maxHeight={560} axisLabels={['x', 'y']} label={`The field F = ⟨x², y³/3 + x⟩ over a heat map of its divergence 2x + y². The square of side ${f2(h)} centred at (${f2(x0)}, ${f2(y0)}) with outward flux arrows on its sides: right ${f6(q.right)}, left ${f6(q.left)}, top ${f6(q.top)}, bottom ${f6(q.bottom)}. Total ${f6(q.total)}, ratio ${f6(q.ratio)}, divergence at the centre ${f6(q.div)}.`}>
        <HeatGrid g={i152Div} x={[-3, 3]} y={[-3, 3]} nx={48} ny={48} colour={heatDiv} opacity={0.55} />
        <FieldArrows field={fieldI152} xs={I152_LATTICE} ys={I152_LATTICE} scale={I152_SCALE} cap={I152_CAP} series="lib-c1" width={1} />
        <Poly pts={[[x1, y1], [x2, y1], [x2, y2], [x1, y2]]} series="lib-c2" opacity={0.12} width={2.5} />
        <SegHead a={[x1, y1]} b={[x2, y1]} series="lib-c2" len={Math.min(0.3, h * 0.6)} />
        <SegHead a={[x2, y1]} b={[x2, y2]} series="lib-c2" len={Math.min(0.3, h * 0.6)} />
        <SegHead a={[x2, y2]} b={[x1, y2]} series="lib-c2" len={Math.min(0.3, h * 0.6)} />
        <SegHead a={[x1, y2]} b={[x1, y1]} series="lib-c2" len={Math.min(0.3, h * 0.6)} />
        {sides.map((s) => {
          const L = s.flux * k
          const tip = add(s.from, s.out, L)
          return (
            <g key={s.key}>
              <Arrow from={s.from} to={tip} series={s.flux >= 0 ? 'lib-c3' : 'lib-c4'} width={3} />
              <Tag at={tip} anchor={s.anchor} offset={s.off} series={s.flux >= 0 ? 'lib-c3' : 'lib-c4'}>{fmt(s.flux, 3)}</Tag>
            </g>
          )
        })}
        <DragPoint at={[x0, y0]} onChange={(p) => { setX0(clamp2(p[0])); setY0(clamp2(p[1])) }} label="Square centre" series="lib-c2" snap={0.05} step={0.05} shiftFactor={10} />
      </Plane>
      <div className="mt-4">
        <ControlGrid max={3}>
          <RangeField name="x₀" label="Centre x₀" value={x0} min={-2} max={2} step={0.05} onChange={setX0} format={f2} />
          <RangeField name="y₀" label="Centre y₀" value={y0} min={-2} max={2} step={0.05} onChange={setY0} format={f2} />
          <RangeField name="h" label="Side h" value={h} min={0.05} max={2} step={0.05} onChange={setH} format={f2} />
        </ControlGrid>
      </div>
      <ButtonRow label="Actions">
        <ResetButton onClick={reset} />
      </ButtonRow>
      <Lines mono>
        <p>Right: h(x₀ + h/2)² = {f6(q.right)}</p>
        <p>Left: −h(x₀ − h/2)² = {f6(q.left)}</p>
        <p>Top: h(y₀ + h/2)³/3 + h x₀ = {f6(q.top)}</p>
        <p>Bottom: −h(y₀ − h/2)³/3 − h x₀ = {f6(q.bottom)}</p>
        <p className="font-semibold">Total flux out = {f6(q.total)}</p>
        <p>Area h² = {f4(q.area)}</p>
        <p>Ratio total/area = {f6(q.ratio)}</p>
        <p>div F at the centre = 2x₀ + y₀² = {f6(q.div)}</p>
        <p>Error ratio − div = {f6(q.error)} (= h²/12)</p>
        {sink ? <p className="font-semibold">more fluid enters than leaves: net sink here</p> : null}
        {Math.abs(q.div) < 0.0005 ? <p className="font-semibold">div F = 0 at the centre</p> : null}
      </Lines>
      <div className="mt-4 max-w-md">
        <p className="label-mono mb-1 text-ink-muted">Ratio against h</p>
        <Plane x={[0, 2]} y={insetY} equal={false} aspect={0.5} maxHeight={220} axisLabels={['h', 'ratio']} label={`The ratio total flux over area as a function of the side h from 0.05 to 2, rising from ${f6(i152Ratio(x0, y0, 0.05))} to ${f6(i152Ratio(x0, y0, 2))}, with the horizontal line at the divergence ${f6(q.div)} and a dot at the current h = ${f2(h)}.`}>
          <Segment a={[0, q.div]} b={[2, q.div]} dashed className="stroke-ink" width={1.5} />
          <FnPlot f={(t) => i152Ratio(x0, y0, Math.max(0.05, t))} series="lib-c2" samples={80} width={2.5} />
          <SeriesDot at={[h, q.ratio]} series="lib-c2" r={5} />
        </Plane>
      </div>
      <LegendList>
        <LegendItem series="lib-c2">the square, traversed counterclockwise (drag its centre or use the arrow keys)</LegendItem>
        <LegendItem series="lib-c3">outward flux across a side (length proportional to the flux; arrow inward and purple when the flux is negative); the longest arrow is at most 0.9 units</LegendItem>
        <LegendItem series="lib-c1">the field F; the heat map is div F = 2x + y² (green positive, purple negative, white 0; range −6 to 15)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── f15-2 ───────── */

const ELLIPSE_RING = Array.from({ length: 161 }, (_, i) => F152_ELLIPSE((2 * PI * i) / 160))
const ellipseT = (t: number): Vec2 => F152_ELLIPSE(t)

function F152Fig() {
  const holeRings = F152_HOLES.map((h) => circlePts(h.c, h.r, 80))
  const holeCw = (h: { c: Vec2; r: number }) => (t: number): Vec2 => [h.c[0] + h.r * Math.cos(-t), h.c[1] + h.r * Math.sin(-t)]
  const cutArrows = F152_CUTS.map(([a, b]) => ({ a, b, m: [(a[0] + b[0]) / 2, 0] as Vec2 }))
  const annOuter = circlePts([0, 0], F152_ANNULUS.r2, 100)
  const annInner = circlePts([0, 0], F152_ANNULUS.r1, 80)
  const slit = F152_SLIT_OFFSET
  return (
    <Fig
      id="f15-2"
      number="15.4"
      title="Green's theorem for a region with holes: orient every boundary curve with the region on its left, and cut the region into hole-free pieces whose cuts cancel."
      note="Left: a region with two holes; the outer curve runs counterclockwise and the two inner curves clockwise, so the region is always on the left and the normals point away from it; the dashed cuts split it into two pieces without holes. Right: with one hole a single slit suffices; the two trips along the slit cancel."
    >
      <PanelGrid cols={2}>
        <Panel title="A region with two holes" footer={<span>sum over C₁, C₂, C₃ of the line integral of F · dr = double integral over R of curl F dA</span>}>
          <Plane x={[-4.5, 4.5]} y={[-3.5, 3.5]} tickStep={1} maxHeight={380} axisLabels={['x', 'y']} label="The region R inside the ellipse x²/16 + y²/9 = 1 and outside two discs of radius 0.7 centred at (−1.6, 0) and (1.6, 0). The outer boundary C₁ runs counterclockwise and the inner circles C₂ and C₃ clockwise; short arrows are the normals pointing away from R. Dashed cuts along y = 0 split R into an upper piece R₁ and a lower piece R₂ with positively oriented boundaries B₁ and B₂; along each cut two small arrows run in opposite directions.">
            <Fill rings={[ELLIPSE_RING, ...holeRings]} series="lib-c1" opacity={0.15} />
            <ParamPlot p={ellipseT} t={[0, 2 * PI]} series="lib-c2" width={2.5} samples={160} />
            <Heads p={ellipseT} ts={[0.5, PI - 0.5, PI + 0.5, 2 * PI - 0.5]} dt={0.06} series="lib-c2" width={3} />
            {F152_HOLES.map((h, i) => (
              <g key={i}>
                <ParamPlot p={(t) => [h.c[0] + h.r * Math.cos(t), h.c[1] + h.r * Math.sin(t)]} t={[0, 2 * PI]} series="lib-c3" width={2.5} samples={80} />
                <Heads p={holeCw(h)} ts={[-PI / 4, -PI / 4 - PI]} dt={0.12} series="lib-c3" width={3} />
                <Arrow from={[h.c[0], h.c[1] + h.r]} to={[h.c[0], h.c[1] + h.r - 0.4]} series="lib-c4" width={2} />
                <Arrow from={[h.c[0], h.c[1] - h.r]} to={[h.c[0], h.c[1] - h.r + 0.4]} series="lib-c4" width={2} />
              </g>
            ))}
            {F152_NORMAL_ANGLES.map((t) => {
              const p = F152_ELLIPSE(t)
              const n = f152EllipseNormal(t)
              return <Arrow key={t} from={p} to={add(p, n, 0.45)} series="lib-c4" width={2} />
            })}
            {F152_CUTS.map(([a, b], i) => (
              <Segment key={i} a={a} b={b} dashed className="stroke-ink" width={1.5} />
            ))}
            {cutArrows.map((c, i) => (
              <g key={i}>
                <SegHead a={[c.m[0] - 0.4, 0.14]} b={[c.m[0] + 0.4, 0.14]} series="lib-c1" len={0.4} width={2} />
                <SegHead a={[c.m[0] + 0.4, -0.14]} b={[c.m[0] - 0.4, -0.14]} series="lib-c1" len={0.4} width={2} />
              </g>
            ))}
            <Tag at={[0, 1.8]} series="lib-c1">R₁ (y ≥ 0)</Tag>
            <Tag at={[0, -1.9]} offset={[0, 6]} series="lib-c1">R₂ (y ≤ 0)</Tag>
            <WideOnly
              min={460}
              fallback={
                <>
                  <Tag at={[-3, 1.3]} anchor="middle">B₁</Tag>
                  <Tag at={[-3, -1.5]} anchor="middle" offset={[0, 6]}>B₂</Tag>
                </>
              }
            >
              <Tag at={[-3, 1.3]} anchor="middle">B₁ = C₁ (upper part) + cuts</Tag>
              <Tag at={[-3, -1.5]} anchor="middle" offset={[0, 6]}>B₂ = C₁ (lower part) + cuts</Tag>
            </WideOnly>
            <Tag at={[4, 0]} anchor="start" offset={[8, -6]} series="lib-c2">C₁</Tag>
            <Tag at={[-1.6, 0]} offset={[0, 4]} series="lib-c3">C₂</Tag>
            <Tag at={[1.6, 0]} offset={[0, 4]} series="lib-c3">C₃</Tag>
          </Plane>
        </Panel>
        <Panel title="One hole, one slit">
          <Plane x={[-2.5, 2.5]} y={[-2.5, 2.5]} tickStep={1} maxHeight={380} axisLabels={['x', 'y']} label="The annulus 0.7 < r < 2. The outer circle runs counterclockwise and the inner circle clockwise. A slit along the positive x-axis from (0.7, 0) to (2, 0) is traversed twice: a grey arrow just above it points toward the origin and one just below it points outward, so the two contributions cancel.">
            <Fill rings={[annOuter, annInner]} series="lib-c1" opacity={0.15} />
            <ParamPlot p={(t) => [2 * Math.cos(t), 2 * Math.sin(t)]} t={[0, 2 * PI]} series="lib-c2" width={2.5} samples={120} />
            <Heads p={(t) => [2 * Math.cos(t), 2 * Math.sin(t)]} ts={[PI / 2, PI, (3 * PI) / 2]} dt={0.06} series="lib-c2" width={3} />
            <ParamPlot p={(t) => [0.7 * Math.cos(t), 0.7 * Math.sin(t)]} t={[0, 2 * PI]} series="lib-c3" width={2.5} samples={80} />
            <Heads p={(t) => [0.7 * Math.cos(-t), 0.7 * Math.sin(-t)]} ts={[-PI / 2, -PI, -(3 * PI) / 2]} dt={0.1} series="lib-c3" width={3} />
            <Segment a={[0.7, 0]} b={[2, 0]} dashed className="stroke-ink" width={1.25} />
            <Arrow from={[1.65, slit]} to={[1.05, slit]} muted width={1} />
            <Arrow from={[1.05, -slit]} to={[1.65, -slit]} muted width={1} />
            <LabelPick at={[1.35, 0]} long="slit traversed twice: contributions cancel" short="slit cancels" anchor="middle" offset={[0, 18]} min={420} />
            <Tag at={[-1.4, 1.4]} series="lib-c2">C₁ (counterclockwise)</Tag>
            <Tag at={[0, 0]} offset={[0, 4]} series="lib-c3">C₂ (clockwise)</Tag>
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c2">C₁, the outer boundary, counterclockwise</LegendItem>
        <LegendItem series="lib-c3">C₂ and C₃, the inner boundaries, clockwise</LegendItem>
        <LegendItem series="lib-c4">short outward normals, pointing away from R (into the holes)</LegendItem>
        <LegendItem series="lib-c1">the two pieces R₁ and R₂; their boundaries run in opposite directions along each dashed cut</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── f15-3 ───────── */

const swirlField = (x: number, y: number): Vec2 => {
  const r2 = x * x + y * y
  return [-y / r2, x / r2]
}
const skipNearOrigin = (x: number, y: number) => Math.hypot(x, y) < F153_MIN_R
const SER15: Record<number, Series | 'lib-ink'> = { 1: 'lib-c4', 2: 'lib-c2', 3: 'lib-c3', 4: 'lib-ink' }

function F153Fig() {
  return (
    <Fig
      id="f15-3"
      number="15.5"
      title="The swirl field G = ⟨−y, x⟩/(x² + y²) has zero curl, yet its circulation counts how many times a loop winds around the origin."
      note="Arrows show the swirl G, whose curl is zero wherever it is defined. A loop that misses the origin has circulation 0; any counterclockwise simple loop around the origin, whatever its shape, has circulation 2π; the dashed loop goes around twice and has 4π."
    >
      <Plane x={[-3.5, 3.5]} y={[-3.5, 3.5]} tickStep={1} maxHeight={600} axisLabels={['x', 'y']} label="The swirl field G = ⟨−y, x⟩/(x² + y²) as counterclockwise arrows, undefined at the origin (open circle). Four counterclockwise curves: a circle of radius 0.6 about (2.5, 2.5) with integral 0; the square with corners (±1, ±1) with integral 2π; the ellipse with semi-axes 3 and 1.6 with integral 2π; and a dashed curve that winds twice around the origin with integral 4π.">
        <FieldArrows field={swirlField} xs={F153_LATTICE} ys={F153_LATTICE} scale={F153_SCALE} cap={F153_CAP} series="lib-c1" width={1} skip={skipNearOrigin} />
        {F153_CURVES.map((c) => (
          <g key={c.id}>
            <ParamPlot p={c.p} t={c.t} series={SER15[c.id]} width={3} dashed={c.id === 4} samples={c.id === 4 ? 320 : 160} />
            <Heads p={c.p} ts={c.id === 2 ? [0.5, 2.5] : c.id === 4 ? [1, 1 + 2 * PI] : [PI / 4, (5 * PI) / 4]} dt={c.id === 2 ? 0.05 : 0.05} series={SER15[c.id]} width={3} />
          </g>
        ))}
        <Tag at={[2.5, 2.5]} offset={[0, 5]} series="lib-c4">0</Tag>
        <Tag at={[1, 1]} anchor="start" offset={[6, -8]} series="lib-c2">2π</Tag>
        <Tag at={[3, 0]} anchor="start" offset={[6, 4]} series="lib-c3">2π</Tag>
        <Tag at={[0, -2.02]} offset={[0, 16]}>4π</Tag>
        <Ring at={[0, 0]} series="lib-ink" r={5} width={1.75} label="G not defined" labelOffset={[8, 18]} />
      </Plane>
      <LegendList>
        <LegendItem series="lib-c4">circle about (2.5, 2.5), radius 0.6: integral 0</LegendItem>
        <LegendItem series="lib-c2">square with corners (±1, ±1): integral 2π = 6.2832 (each side π/2)</LegendItem>
        <LegendItem series="lib-c3">ellipse with semi-axes 3 and 1.6: integral 2π</LegendItem>
        <LegendItem series="lib-ink">dashed curve r = 1.6 + 0.6 cos(t/2), 0 ≤ t ≤ 4π, winding twice: integral 4π = 12.5664</LegendItem>
        <li className="pl-6">integral = 2π × (winding number)</li>
      </LegendList>
    </Fig>
  )
}

/* ───────── f15-4 ───────── */

const WIN = 2.5
const WINDOW_RING: Vec2[] = [[-WIN, -WIN], [WIN, -WIN], [WIN, WIN], [-WIN, WIN]]
const SQUARE_RING: Vec2[] = [[-1, -1], [1, -1], [1, 1], [-1, 1]]

const REGION_TEXT: Record<RegionId, string> = {
  a: 'the open disc x² + y² < 4, shaded, with a dashed boundary circle: simply connected',
  b: 'the punctured disc, shaded with an open circle at the origin; the marked loop of radius 1 surrounds the missing point, so it is not simply connected',
  c: 'the annulus 1 < r < 2, shaded; the marked loop of radius 1.5 encloses the excluded inner disc, which is hatched, so it is not simply connected',
  d: 'the disc with the slit from the origin to (2, 0) removed, shown as a dashed segment: simply connected',
  e: 'the open first quadrant, shaded, with dashed axes: simply connected',
  f: 'the plane minus the closed square |x| ≤ 1, |y| ≤ 1, clipped to the window; the marked loop of radius 1.8 encloses the excluded square, which is hatched, so it is not simply connected',
}

function RegionFigure({ p }: { p: RegionId }) {
  const disc = circlePts([0, 0], 2, 120)
  const hole = circlePts([0, 0], 1, 100)
  const loop = F154_LOOP[p]
  const loopPt = (t: number): Vec2 => [(loop ?? 1) * Math.cos(t), (loop ?? 1) * Math.sin(t)]
  let body: ReactNode = null
  switch (p) {
    case 'a':
      body = <Fill rings={[disc]} series="lib-c2" />
      break
    case 'b':
      body = <Fill rings={[disc]} series="lib-c2" />
      break
    case 'c':
      body = (
        <>
          <Fill rings={[disc, hole]} series="lib-c2" />
          <Fill rings={[hole]} series="lib-c1" hatch />
        </>
      )
      break
    case 'd':
      body = <Fill rings={[disc]} series="lib-c2" />
      break
    case 'e':
      body = <Fill rings={[[[0, 0], [WIN, 0], [WIN, WIN], [0, WIN]]]} series="lib-c2" />
      break
    default:
      body = (
        <>
          <Fill rings={[WINDOW_RING, SQUARE_RING]} series="lib-c2" />
          <Fill rings={[SQUARE_RING]} series="lib-c1" hatch />
        </>
      )
  }
  return (
    <Plane x={[-WIN, WIN]} y={[-WIN, WIN]} tickStep={1} maxHeight={250} axisLabels={['x', 'y']} label={`${F154_TITLE[p]}: ${REGION_TEXT[p]}`}>
      {body}
      {p === 'a' || p === 'b' || p === 'c' || p === 'd' ? <PolyLine pts={disc} series="lib-ink" width={1.25} dashed opacity={0.7} /> : null}
      {p === 'c' ? <PolyLine pts={hole} series="lib-ink" width={1.25} dashed opacity={0.7} /> : null}
      {p === 'd' ? <Segment a={[0, 0]} b={[2, 0]} dashed className="stroke-ink" width={2} /> : null}
      {p === 'e' ? (
        <>
          <Segment a={[0, 0]} b={[WIN, 0]} dashed className="stroke-ink" width={1.5} />
          <Segment a={[0, 0]} b={[0, WIN]} dashed className="stroke-ink" width={1.5} />
        </>
      ) : null}
      {p === 'f' ? <PolyLine pts={[...SQUARE_RING, SQUARE_RING[0]]} series="lib-ink" width={1.25} dashed opacity={0.7} /> : null}
      {p === 'b' ? <Ring at={[0, 0]} series="lib-ink" r={4.5} width={1.75} /> : null}
      {loop ? (
        <>
          <ParamPlot p={loopPt} t={[0, 2 * PI]} series="lib-c1" width={3} samples={100} />
          <Heads p={loopPt} ts={[PI / 4, (5 * PI) / 4]} dt={0.06} series="lib-c1" width={3} />
        </>
      ) : null}
    </Plane>
  )
}

function F154Fig() {
  return (
    <Fig
      id="f15-4"
      number="15.6"
      title="Six regions: simply connected means every loop in the region has its inside in the region."
      note="Shaded sets are the regions; white is excluded. For each region that is not simply connected a marked loop lies in the region while its inside contains excluded points. The slit disc and the quadrant are simply connected even though they are not discs."
    >
      <PanelGrid cols={3}>
        {F154_PANELS.map((p) => (
          <Panel key={p} title={F154_TITLE[p]}>
            <RegionFigure p={p} />
          </Panel>
        ))}
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c2">the region (shaded); excluded sets are white with a dashed boundary</LegendItem>
        <LegendItem series="lib-c1">the marked loop in the regions that are not simply connected (b, c, f), and the hatched part of its inside that is not in the region</LegendItem>
        <li className="pl-6">Panel (b): the open circle is the missing origin; (d): the dashed segment is the slit; (e) and (f) are clipped to the window.</li>
      </LegendList>
    </Fig>
  )
}

/* ───────── dispatcher ───────── */

export function Ch15Visual({ id }: { id: string }) {
  switch (id) {
    case 'f15-1':
      return <F151Fig />
    case 'i15-1':
      return <I151Fig />
    case 'i15-2':
      return <I152Fig />
    case 'f15-2':
      return <F152Fig />
    case 'f15-3':
      return <F153Fig />
    case 'f15-4':
      return <F154Fig />
    default:
      return null
  }
}
