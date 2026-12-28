import { useCallback, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { ControlGrid, ResetButton, Toggle } from '@/components/long-form/chart-kit'
import { ActionButton, Arrow, ButtonRow, DragPoint, LegendItem, ParamPlot, Plane, PlaneText, Poly, PolyLine, Ring, Segment, fmt, usePlane, type Vec2 } from '@/components/library/viz-kit'
import { FieldArrows, GreyContours, HeatGrid, Heads, RadioMenu, SegHead, Tag, divergingMix } from './field-kit'
import { Fig, LabelPick, LegendList, Lines, Panel, PanelGrid, PlayButton, RangeField, SeriesDot, WideOnly, usePlayer } from './shared'
import {
  F141_ARROW_THETAS,
  F141_EIGHT_ARROW_TS,
  F141_LEFT_THETAS,
  F142_CIRCLES,
  F142_CLIP,
  F142_LEVELS,
  F143_A,
  F143_B,
  F143_CUT_OFFSET,
  F144_AREA,
  F144_RECT_AREA,
  GREEN_FIELDS,
  GREEN_FIELD_TEXT,
  I141_DEFAULT_VERTICES,
  I141_WINDOW,
  I142_A_RANGE,
  I142_B_RANGE,
  I142_DEFAULT,
  SHAPES,
  SHAPE_TEXT,
  analyzePolygon,
  exactArea,
  f141Eight,
  f141LeftMarker,
  f141Point,
  f142Curl,
  f143Ellipse,
  f143F1,
  f143F2,
  f144Arch,
  greenField,
  planimeter,
  sampleCurve,
  tracePoints,
  type GreenFieldId,
  type ShapeId,
} from './math-ch14'

const PI = Math.PI
const f4 = (v: number) => fmt(v, 4)

/* ───────── f14-1 ───────── */

const REGION = sampleCurve(f141Point, 0, 2 * PI, 240)
/** The same curve traversed with decreasing θ (for the reversed panel arrowheads). */
const reversedPoint = (t: number): Vec2 => f141Point(-t)

function F141Region({ reversed }: { reversed: boolean }) {
  return (
    <>
      <Poly pts={REGION} series="lib-c1" opacity={0.2} width={2} />
      <Heads p={reversed ? reversedPoint : f141Point} ts={F141_ARROW_THETAS.map((t) => (reversed ? -t : t))} dt={0.05} series="lib-c1" width={3} />
    </>
  )
}

function F141Fig() {
  const lefts = F141_LEFT_THETAS.map(f141LeftMarker)
  const eightUp = (t: number) => f141Eight(t)
  return (
    <Fig
      id="f14-1"
      number="14.1"
      title="The ingredients of Green's theorem: a region, its positively oriented boundary, and two curves the theorem does not cover as stated."
      note="Green's theorem pairs a region R with its boundary C, traversed so that R is always on the left. Reversing the direction changes the sign of the line integral; a figure eight must be cut into its two loops, which are traversed in opposite senses."
    >
      <PanelGrid cols={3}>
        <Panel title="(a) positively oriented">
          <Plane x={[-3, 3]} y={[-3, 3]} tickStep={1} maxHeight={320} axisLabels={['x', 'y']} label="The region R bounded by the three-lobed curve r = 2 + 0.5 cos 3θ, with its boundary C traversed counterclockwise (arrowheads at θ = 0, 2π/3, 4π/3) and short arrows pointing from the boundary into the region, showing that the region is on the left of the direction of travel.">
            <F141Region reversed={false} />
            {lefts.map((a, k) => (
              <Arrow key={k} from={a[0]} to={a[1]} series="lib-c3" width={2.5} />
            ))}
            <LabelPick at={lefts[0][1]} long="region on the left" short="on the left" anchor="start" offset={[6, -2]} min={0} series="lib-c3" />
            <Tag at={[0, 0]} offset={[0, 5]}>R</Tag>
            <Tag at={[0, 2]} offset={[0, -10]} series="lib-c1">C</Tag>
          </Plane>
        </Panel>
        <Panel title="(b) reversed">
          <Plane x={[-3, 3]} y={[-3, 3]} tickStep={1} maxHeight={320} axisLabels={['x', 'y']} label="The same region with the boundary traversed clockwise (arrowheads reversed): the integral changes sign.">
            <F141Region reversed />
            <LabelPick at={[0, -2.6]} long="clockwise: integral changes sign" short="clockwise: sign flips" anchor="middle" offset={[0, 0]} min={300} />
            <Tag at={[0, 0]} offset={[0, 5]}>R</Tag>
          </Plane>
        </Panel>
        <Panel title="(c) closed but not simple">
          <Plane x={[-3, 3]} y={[-3, 3]} tickStep={1} maxHeight={320} axisLabels={['x', 'y']} label="The figure eight x = 2 sin 2t, y = 2 sin t. The upper lobe is traversed counterclockwise and the lower lobe clockwise; the curve crosses itself at the origin (open circle), so it is not simple.">
            <Poly pts={sampleCurve(eightUp, 0, PI, 120)} series="lib-c1" opacity={0.15} width={2} />
            <Poly pts={sampleCurve(eightUp, PI, 2 * PI, 120)} series="lib-c2" opacity={0.15} width={2} />
            <Heads p={eightUp} ts={[F141_EIGHT_ARROW_TS[0]]} dt={0.05} series="lib-c1" width={3} />
            <Heads p={eightUp} ts={[F141_EIGHT_ARROW_TS[1]]} dt={0.05} series="lib-c2" width={3} />
            <LabelPick at={[0, 1.1]} long="counterclockwise" short="ccw" anchor="middle" offset={[0, 0]} min={300} series="lib-c1" />
            <LabelPick at={[0, -1.1]} long="clockwise" short="cw" anchor="middle" offset={[0, 8]} min={300} series="lib-c2" />
            <Ring at={[0, 0]} series="lib-ink" r={5} width={1.75} label="crossing: not simple" labelOffset={[8, 4]} />
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">region R and its boundary C (c1); arrowheads show the direction of increasing θ in (a), decreasing θ in (b)</LegendItem>
        <LegendItem series="lib-c3">short arrows at θ = π/3, π, 5π/3: the unit tangent turned a quarter turn counterclockwise (0.4 long) points into R, so R is on the left</LegendItem>
        <LegendItem series="lib-c2">the lower lobe of the figure eight, traversed clockwise, opposite to the upper lobe</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── f14-2 ───────── */

const heatColour = (v: number) => divergingMix(v, F142_CLIP[0], F142_CLIP[1], 'lib-c1', 'lib-c2', 80)
const CIRCLE_PT = (rho: number) => (t: number): Vec2 => [rho * Math.cos(t), rho * Math.sin(t)]

function F142Fig() {
  const zeroStop = (-F142_CLIP[0] / (F142_CLIP[1] - F142_CLIP[0])) * 100
  const bar = `linear-gradient(to right, ${heatColour(F142_CLIP[0])} 0%, ${heatColour(-8)} ${zeroStop / 2}%, ${heatColour(0)} ${zeroStop}%, ${heatColour(F142_CLIP[1])} 100%)`
  return (
    <Fig
      id="f14-2"
      number="14.2"
      title="The loop that collects the most work runs along the zero level of the curl."
      note="Colours show the curl of F = ⟨y³/3, 9x − x³/3⟩; the circulation around a counterclockwise loop is the integral of this colour over the enclosed region. The circle of radius 3, where the curl changes sign, encloses all the positive part and none of the negative part, so it gives the largest circulation."
    >
      <p className="mb-2 text-sm text-ink">
        Field F = ⟨y³/3, 9x − x³/3⟩, curl F = 9 − x² − y².
      </p>
      <Plane x={[-5, 5]} y={[-5, 5]} tickStep={1} maxHeight={600} axisLabels={['x', 'y']} label="Heat map of curl F = 9 − x² − y², warm where positive and cool where negative, with contour lines at −16, −7, 0, 5 and 8 and the zero contour, the circle of radius 3, drawn heavy. Three counterclockwise circles about the origin: radius 2 with circulation 28π ≈ 87.96, radius 3 with circulation 81π/2 ≈ 127.23, the maximum, and radius 4 with circulation 16π ≈ 50.27.">
        <HeatGrid g={f142Curl} x={[-5, 5]} y={[-5, 5]} nx={60} ny={60} colour={heatColour} opacity={0.75} />
        <GreyContours f={f142Curl} levels={F142_LEVELS} heavy={[0]} cells={160} series="lib-ink" width={1} heavyWidth={2.5} opacity={0.55} />
        {F142_CIRCLES.map((c) => (
          <g key={c.rho}>
            <ParamPlot p={CIRCLE_PT(c.rho)} t={[0, 2 * PI]} series={c.series} width={c.rho === 3 ? 4 : 2.5} dashed={c.rho !== 3} samples={160} />
            <Heads p={CIRCLE_PT(c.rho)} ts={[PI / 4]} dt={0.04} series={c.series} width={3} />
          </g>
        ))}
        <LabelPick at={[0, 2]} long={F142_CIRCLES[0].label} short="28π" anchor="middle" offset={[0, -6]} min={480} series="lib-c2" />
        <LabelPick at={[0, 3]} long={F142_CIRCLES[1].label} short="81π/2 max" anchor="middle" offset={[0, -6]} min={480} series="lib-c1" />
        <LabelPick at={[0, 4]} long={F142_CIRCLES[2].label} short="16π" anchor="middle" offset={[0, -6]} min={480} series="lib-c3" />
      </Plane>
      <div className="mt-3">
        <p className="label-mono mb-1 text-ink-muted">curl F = 9 − x² − y²</p>
        <div role="img" aria-label="Colour bar from −16 (cool, blue) through 0 (white) to 9 (warm, orange)" className="h-3 w-full max-w-sm rounded-sm border border-line" style={{ background: bar }} />
        <div className="flex max-w-sm justify-between text-xs text-ink-muted tabular-nums">
          <span>−16</span>
          <span>0</span>
          <span>9</span>
        </div>
      </div>
      <LegendList>
        {F142_CIRCLES.map((c) => (
          <LegendItem key={c.rho} series={c.series}>
            circle of radius {c.rho}: {c.label}
          </LegendItem>
        ))}
        <li className="pl-6">Heavy black curve: the zero level of the curl, the circle of radius 3.</li>
      </LegendList>
    </Fig>
  )
}

/* ───────── f14-3 ───────── */

const ELL_RIGHT = sampleCurve(f143Ellipse, -PI / 2, PI / 2, 100)
const ELL_LEFT = sampleCurve(f143Ellipse, PI / 2, (3 * PI) / 2, 100)

function F143Fig() {
  const o = F143_CUT_OFFSET
  const f1 = (x: number): Vec2 => [x, f143F1(x)]
  const f2 = (x: number): Vec2 => [x, f143F2(x)]
  const a = F143_A
  const b = F143_B
  const region = [...sampleCurve((x) => f1(x), a, b, 80), ...sampleCurve((x) => f2(x), b, a, 80)]
  const r1: Vec2[] = [...ELL_LEFT, [-o, -2], [-o, 2]]
  const r2: Vec2[] = [...ELL_RIGHT, [o, 2], [o, -2]]
  return (
    <Fig
      id="f14-3"
      number="14.4"
      title="Two moves of the proof: cancellation along a cut, and the four sides of a vertically simple region."
      note="Left: the boundaries of the two halves both run along the cut, in opposite directions, so their contributions cancel and only the outer boundary remains. Right: for the field ⟨M, 0⟩ the vertical sides carry no work, the bottom gives the integral of M(x, f₁(x)) and the top, traversed backwards, gives minus the integral of M(x, f₂(x))."
    >
      <PanelGrid cols={2}>
        <Panel title="Cutting along a line">
          <Plane x={[-3.5, 3.5]} y={[-2.5, 2.5]} tickStep={1} maxHeight={360} axisLabels={['x', 'y']} label="The ellipse x²/9 + y²/4 ≤ 1 cut along the segment x = 0 into a left half R₁ (orange) and a right half R₂ (blue), each with its boundary counterclockwise. Along the cut the two boundaries run side by side: R₁'s copy upward, R₂'s copy downward, so they cancel.">
            <Poly pts={r1} series="lib-c1" opacity={0.2} width={2} />
            <Poly pts={r2} series="lib-c2" opacity={0.2} width={2} />
            <Heads p={f143Ellipse} ts={[PI, 0]} dt={0.06} series="lib-c1" width={3} />
            <SegHead a={[-o, -0.3]} b={[-o, 0.3]} series="lib-c1" len={0.6} width={2.5} />
            <SegHead a={[o, 0.3]} b={[o, -0.3]} series="lib-c2" len={0.6} width={2.5} />
            <Tag at={[-1.6, 0]} offset={[0, 4]} series="lib-c1">R₁</Tag>
            <Tag at={[1.6, 0]} offset={[0, 4]} series="lib-c2">R₂</Tag>
            <LabelPick at={[0, -1.6]} long="cut traversed twice, opposite directions: cancels" short="cut cancels" anchor="middle" offset={[0, 0]} min={460} />
          </Plane>
        </Panel>
        <Panel title="A vertically simple region">
          <Plane x={[0, 4]} y={[0, 3.5]} tickStep={0.5} maxHeight={360} axisLabels={['x', 'y']} label="The region between y = f₁(x) = 0.5 + 0.3 sin x below and y = f₂(x) = 2.5 + 0.5 cos 1.5x above for x from a = 0.5 to b = 3.5. The boundary is C₁ along the graph of f₁ to the right, C₂ up the vertical side x = b, C₃ back along the graph of f₂ to the left, and C₄ down the vertical side x = a; on C₂ and C₄ dx = 0. A dashed vertical line at x = 2 shows the inner integral.">
            <Poly pts={region} series="lib-c1" opacity={0.2} width={0} />
            <ParamPlot p={f1} t={[a, b]} series="lib-c1" width={2.5} samples={80} />
            <ParamPlot p={f2} t={[a, b]} series="lib-c3" width={2.5} samples={80} />
            <PolyLine pts={[[b, f143F1(b)], [b, f143F2(b)]]} series="lib-c2" width={2.5} />
            <PolyLine pts={[[a, f143F2(a)], [a, f143F1(a)]]} series="lib-c4" width={2.5} />
            <Heads p={f1} ts={[1.2, 2.8]} dt={0.06} series="lib-c1" width={3} />
            <Heads p={(t) => f2(a + b - t)} ts={[1.5, 2.9]} dt={0.06} series="lib-c3" width={3} />
            <SegHead a={[b, f143F1(b)]} b={[b, f143F2(b)]} series="lib-c2" len={0.3} width={3} />
            <SegHead a={[a, f143F2(a)]} b={[a, f143F1(a)]} series="lib-c4" len={0.3} width={3} />
            <Segment a={[2, f143F1(2)]} b={[2, f143F2(2)]} dashed className="stroke-ink" width={1.5} />
            <Tag at={[2, 1.7]} anchor="start" offset={[6, 0]}>inner integral</Tag>
            <Tag at={[1.0, f143F1(1.0)]} anchor="middle" offset={[0, 16]} series="lib-c1">y = f₁(x)</Tag>
            <Tag at={[1.4, f143F2(1.4)]} anchor="middle" offset={[0, -8]} series="lib-c3">y = f₂(x)</Tag>
            <Tag at={[b, 1.6]} anchor="start" offset={[6, 0]} series="lib-c2">dx = 0</Tag>
            <Tag at={[a, 1.7]} anchor="end" offset={[-6, 0]} series="lib-c4">dx = 0</Tag>
            <Tag at={[a, 0]} offset={[0, -6]}>a</Tag>
            <Tag at={[b, 0]} offset={[0, -6]}>b</Tag>
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">left: R₁ and its counterclockwise boundary; right: C₁, the graph of f₁ from x = a to b (arrow right)</LegendItem>
        <LegendItem series="lib-c2">left: R₂ and its counterclockwise boundary; right: C₂, the side x = b upward</LegendItem>
        <LegendItem series="lib-c3">C₃, the graph of f₂ from x = b back to a (arrow left)</LegendItem>
        <LegendItem series="lib-c4">C₄, the side x = a downward</LegendItem>
        <li className="pl-6">Dashed line at x = 2 from f₁(2) to f₂(2): inner integral ∫ M_y dy = M(x, f₂) − M(x, f₁).</li>
      </LegendList>
    </Fig>
  )
}

/* ───────── f14-4 ───────── */

const ARCH_REGION: Vec2[] = [...sampleCurve(f144Arch, 0, 2 * PI, 160), [0, 0]]
const RECT: Vec2[] = [[0, 0], [2 * PI, 0], [2 * PI, 2], [0, 2], [0, 0]]

function F144Fig() {
  const arrowAt = (theta: number, dir: 1 | -1, d = 0.1): [Vec2, Vec2] => [f144Arch(theta - dir * d), f144Arch(theta + dir * d)]
  const inc = arrowAt(PI / 2, 1, 0.12)
  const dec = arrowAt((3 * PI) / 2, -1, 0.12)
  return (
    <Fig
      id="f14-4"
      number="14.6"
      title="The region under one arch of a cycloid and its positively oriented boundary."
      note="Shown for a wheel of radius a = 1. Increasing θ runs along the arch from left to right, but with the region on the left the boundary goes right along the axis and back over the arch from right to left. The area 3πa² is three quarters of the dashed rectangle."
    >
      <Plane x={[-0.5, 6.8]} y={[-0.3, 2.4]} tickStep={1} maxHeight={420} axisLabels={['x', 'y']} label="One arch of the cycloid x = θ − sin θ, y = 1 − cos θ for θ from 0 to 2π, with the shaded region under it, the segment C₁ on the x-axis from (0, 0) to (2π, 0) with an arrow to the right, and a dashed bounding rectangle of width 2π and height 2. A thin grey arrow on the arch at θ = π/2 points in the direction of increasing θ; a heavy arrow at θ = 3π/2 points in the direction of decreasing θ, the positive orientation −C₂. Area 3π ≈ 9.425; rectangle 4π ≈ 12.566.">
        <Poly pts={ARCH_REGION} series="lib-c1" opacity={0.25} width={0} />
        <PolyLine pts={RECT} series="lib-ink" width={1.25} dashed opacity={0.5} />
        <ParamPlot p={f144Arch} t={[0, 2 * PI]} series="lib-c1" width={2.5} samples={160} />
        <PolyLine pts={[[0, 0], [2 * PI, 0]]} series="lib-c2" width={2.5} />
        <SegHead a={[0, 0]} b={[2 * PI, 0]} t={0.5} len={0.5} series="lib-c2" width={3} />
        <Arrow from={inc[0]} to={inc[1]} muted width={1.5} />
        <Arrow from={dec[0]} to={dec[1]} series="lib-c1" width={3.5} />
        <WideOnly min={460}>
          <Tag at={f144Arch(PI / 2)} anchor="end" offset={[-12, 4]}>increasing θ</Tag>
          <Tag at={f144Arch((3 * PI) / 2)} anchor="start" offset={[12, 4]} series="lib-c1">positive orientation: −C₂</Tag>
        </WideOnly>
        <Tag at={[PI, 0]} offset={[0, -8]} series="lib-c2">C₁</Tag>
        <Tag at={f144Arch(1)} anchor="end" offset={[-8, -10]} series="lib-c1">C₂</Tag>
        <LabelPick at={[PI, 0.9]} long="area = 3πa² ≈ 9.425 (a = 1)" short="area ≈ 9.425" anchor="middle" offset={[0, 0]} min={460} />
        <WideOnly min={460}>
          <PlaneText at={[PI, 0.6]} anchor="middle" offset={[0, 10]} className="fill-ink text-[12px]">rectangle 4πa² ≈ 12.566</PlaneText>
        </WideOnly>
        <SeriesDot at={[0, 0]} series="lib-ink" r={4} />
        <SeriesDot at={[PI, 2]} series="lib-ink" r={4} />
        <SeriesDot at={[2 * PI, 0]} series="lib-ink" r={4} />
        <WideOnly min={460}>
          <PlaneText at={[0, 0]} anchor="start" offset={[6, -8]} className="fill-ink text-[12px]">(0, 0)</PlaneText>
          <PlaneText at={[PI, 2]} anchor="start" offset={[8, -8]} className="fill-ink text-[12px]">(π, 2)</PlaneText>
          <PlaneText at={[2 * PI, 0]} anchor="start" offset={[-52, -8]} className="fill-ink text-[12px]">(2π, 0)</PlaneText>
        </WideOnly>
      </Plane>
      <LegendList>
        <LegendItem series="lib-c2">C₁: the segment 0 ≤ x ≤ 2π on the x-axis, traversed to the right</LegendItem>
        <LegendItem series="lib-c1">C₂: the arch; the positive boundary traverses it backwards (−C₂); region area = {fmt(F144_AREA, 3)} = 3πa², rectangle {fmt(F144_RECT_AREA, 3)} = 4πa² (a = 1); the thin arrow shows increasing θ; the marked points are (0, 0), (π, 2) and (2π, 0)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── i14-1 ───────── */

/** The polygon as a draggable body: pointer drag or arrow keys (Shift = 1, otherwise 0.1) translate every vertex, clamped to the window. */
function PolygonBody({ verts, onMove, label }: { verts: Vec2[]; onMove: (v: Vec2[]) => void; label: string }) {
  const { sx, sy, inv, domain } = usePlane()
  const grab = useRef<{ at: Vec2; v: Vec2[] } | null>(null)
  const shift = (v: Vec2[], dx: number, dy: number): Vec2[] => {
    const xs = v.map((p) => p[0])
    const ys = v.map((p) => p[1])
    const cx = Math.min(domain.x[1] - Math.max(...xs), Math.max(domain.x[0] - Math.min(...xs), dx))
    const cy = Math.min(domain.y[1] - Math.max(...ys), Math.max(domain.y[0] - Math.min(...ys), dy))
    return v.map((p) => [Number((p[0] + cx).toFixed(6)), Number((p[1] + cy).toFixed(6))] as Vec2)
  }
  const local = (e: PointerEvent<SVGElement>): Vec2 => {
    const svg = (e.currentTarget as SVGElement).ownerSVGElement!
    const r = svg.getBoundingClientRect()
    return inv(e.clientX - r.left, e.clientY - r.top)
  }
  const onKey = (e: KeyboardEvent<SVGGElement>) => {
    const k = e.shiftKey ? 1 : 0.1
    const m: Record<string, Vec2> = { ArrowRight: [k, 0], ArrowLeft: [-k, 0], ArrowUp: [0, k], ArrowDown: [0, -k] }
    const d = m[e.key]
    if (!d) return
    e.preventDefault()
    onMove(shift(verts, d[0], d[1]))
  }
  const cxm = verts.reduce((s, p) => s + p[0], 0) / verts.length
  const cym = verts.reduce((s, p) => s + p[1], 0) / verts.length
  return (
    <g
      tabIndex={0}
      role="slider"
      aria-label={`${label}: drag, or use arrow keys (Shift for steps of 1)`}
      aria-valuetext={`centre (${fmt(cxm, 2)}, ${fmt(cym, 2)})`}
      className="cursor-move outline-none focus-visible:[&>polygon]:stroke-[var(--color-focus)]"
      onKeyDown={onKey}
      onPointerDown={(e) => {
        ;(e.currentTarget as SVGGElement).setPointerCapture(e.pointerId)
        grab.current = { at: local(e), v: verts }
      }}
      onPointerMove={(e) => {
        const g = grab.current
        if (!g) return
        const p = local(e)
        const snap = (v: number) => Math.round(v * 10) / 10
        onMove(shift(g.v, snap(p[0] - g.at[0]), snap(p[1] - g.at[1])))
      }}
      onPointerUp={() => {
        grab.current = null
      }}
    >
      <polygon points={verts.map((p) => `${sx(p[0])},${sy(p[1])}`).join(' ')} style={{ fill: 'var(--lib-c1)', fillOpacity: 0.2, stroke: 'var(--lib-c1)' }} strokeWidth={2} />
    </g>
  )
}

const latticeAll = Array.from({ length: 21 }, (_, i) => -5 + i * 0.5)

function I141Fig() {
  const [verts, setVerts] = useState<Vec2[]>(I141_DEFAULT_VERTICES)
  const [field, setField] = useState<GreenFieldId>(1)
  const r = useMemo(() => analyzePolygon(field, verts), [field, verts])
  const skip = useCallback((x: number, y: number) => field === 5 && Math.hypot(x, y) < 0.3, [field])
  const fieldFn = useCallback(
    (x: number, y: number): Vec2 | null => {
      const F = greenField(field, x, y)
      return Number.isFinite(F[0]) && Number.isFinite(F[1]) ? F : null
    },
    [field],
  )
  const scale = useMemo(() => {
    let m = 0
    for (const x of latticeAll)
      for (const y of latticeAll) {
        if (skip(x, y)) continue
        const F = fieldFn(x, y)
        if (F) m = Math.max(m, Math.hypot(F[0], F[1]))
      }
    return m > 1e-12 ? 0.45 / m : 0.1
  }, [fieldFn, skip])
  const reset = () => {
    setVerts(I141_DEFAULT_VERTICES)
    setField(1)
  }
  const setVertex = (i: number) => (p: Vec2) => setVerts((vs) => vs.map((q, k) => (k === i ? p : q)))
  const degenerate = r.kind === 'degenerate'
  const clockwise = !degenerate && r.orientation === 'clockwise'
  const lineText = r.line !== null ? f4(r.line) : (r.lineNote ?? 'undefined')
  const doubleText = r.double !== null ? f4(r.double) : (r.doubleNote ?? '—')
  const edgeMids = verts.map((p, i) => [p, verts[(i + 1) % verts.length]] as [Vec2, Vec2])
  return (
    <Fig
      id="i14-1"
      number="14.3"
      kind="Interactive"
      title="Green's theorem on a polygon you can reshape."
      note="Drag the vertices to reshape the polygon; the line integral is computed along the edges and the double integral over the inside, independently. They agree for every simple polygon and every field differentiable inside it, and stop agreeing in exactly the two situations the hypotheses exclude."
    >
      <Plane x={[-I141_WINDOW, I141_WINDOW]} y={[-I141_WINDOW, I141_WINDOW]} tickStep={1} maxHeight={600} axisLabels={['x', 'y']} label={`Field ${GREEN_FIELD_TEXT[field]} as light arrows and a five-sided polygon with vertices ${verts.map((p, i) => `P${i + 1} (${fmt(p[0], 1)}, ${fmt(p[1], 1)})`).join(', ')}, traversed in the order P1 to P5 and back, ${degenerate ? 'degenerate' : r.orientation}. Line integral ${lineText}; double integral ${doubleText}.`}>
        <g opacity={0.55}>
          <FieldArrows field={fieldFn} xs={latticeAll} ys={latticeAll} scale={scale} cap={0.45} series="lib-c4" width={1} skip={skip} />
        </g>
        <Segment a={[-0.2, 0]} b={[0.2, 0]} className="stroke-ink" width={1.5} />
        <Segment a={[0, -0.2]} b={[0, 0.2]} className="stroke-ink" width={1.5} />
        <PolygonBody verts={verts} onMove={setVerts} label="Polygon body" />
        {edgeMids.map(([p, q], i) => (
          <SegHead key={i} a={p} b={q} series="lib-c1" len={0.4} width={2.5} />
        ))}
        {verts.map((p, i) => (
          <g key={i}>
            <DragPoint at={p} onChange={setVertex(i)} label={`Vertex P${i + 1}`} series="lib-c2" snap={0.1} step={0.1} shiftFactor={10} />
            <Tag at={p} anchor="start" offset={[10, -10]}>P{i + 1}</Tag>
          </g>
        ))}
      </Plane>
      <RadioMenu legend="Field" name="i14-1-field" options={GREEN_FIELDS.map((f) => ({ value: f, text: GREEN_FIELD_TEXT[f] }))} value={field} onChange={setField} />
      <ButtonRow label="Actions">
        <ActionButton onClick={() => setVerts((vs) => [...vs].reverse())}>Reverse order</ActionButton>
        <ResetButton onClick={reset} />
      </ButtonRow>
      <Lines mono>
        <p>Line integral ∮ M dx + N dy = {lineText}</p>
        <p>
          {clockwise ? '−∬ curl F dA = ' : 'Double integral ∬ curl F dA = '}
          {doubleText}
        </p>
        <p>Area = {f4(r.area)}</p>
        <p>Orientation: {degenerate ? '—' : r.orientation}</p>
        <p>Difference = {r.difference !== null ? fmt(r.difference, 6) : '—'}</p>
        {r.message ? <p className="font-semibold" role="status">{r.message}</p> : null}
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">the polygon, traversed P1 → P2 → … → P5 → P1 (arrowheads mid-edge); drag its body to move it</LegendItem>
        <LegendItem series="lib-c2">vertex handles: drag or use the arrow keys (Shift = 1 unit)</LegendItem>
        <LegendItem series="lib-c4">the chosen field, longest drawn arrow 0.45 units</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── i14-2 ───────── */

const SHAPE_DEFAULT_A: Record<ShapeId, number> = { ellipse: 3, cycloid: 1, pentagon: 3 }

function windowFor(shape: ShapeId, a: number, b: number): { x: [number, number]; y: [number, number] } {
  if (shape === 'ellipse') return { x: [-a - 0.8, a + 0.8], y: [-b - 0.8, b + 0.8] }
  if (shape === 'cycloid') return { x: [-0.6 * a, 2 * PI * a + 0.6 * a], y: [-0.4 * a, 2.4 * a] }
  return { x: [-1.8, 4.8], y: [-0.8, 4.8] }
}

function I142Fig() {
  const D = I142_DEFAULT
  const [shape, setShape] = useState<ShapeId>(D.shape)
  const [a, setA] = useState(D.a)
  const [b, setB] = useState(D.b)
  const [s, setS] = useState(D.s)
  const [cw, setCw] = useState(D.clockwise)
  const player = usePlayer(s, 1, 1 / 6, setS)
  const res = useMemo(() => planimeter(shape, a, b, cw, s), [shape, a, b, cw, s])
  const outline = useMemo(() => tracePoints(shape, a, b, cw, 1), [shape, a, b, cw])
  const traced = useMemo(() => tracePoints(shape, a, b, cw, s), [shape, a, b, cw, s])
  const win = windowFor(shape, a, b)
  const closed = Math.abs(s - 1) < 1e-9
  const area = exactArea(shape, a, b)
  const reset = () => {
    player.stop()
    setShape(D.shape)
    setA(D.a)
    setB(D.b)
    setS(D.s)
    setCw(D.clockwise)
  }
  const pick = (v: ShapeId) => {
    player.stop()
    setShape(v)
    setA(SHAPE_DEFAULT_A[v])
  }
  const aRange = I142_A_RANGE[shape]
  const status = closed ? `curve closed: all three equal the signed area${cw ? ' (clockwise: signed area is negative)' : ''}` : 'curve open: these are not areas'
  const f3 = (v: number) => fmt(v, 3)
  return (
    <Fig
      id="i14-2"
      number="14.5"
      kind="Interactive"
      title="A planimeter you can drive: three boundary integrals that agree only when the curve closes."
      note="The pen traces the boundary; the three readouts are three different line integrals whose curl is 1. Along an open path they disagree by the change in xy, which is why a planimeter's dial means nothing until the tracing closes; at the end all three equal the enclosed area (negative if traced clockwise)."
    >
      <Plane x={win.x} y={win.y} maxHeight={520} axisLabels={['x', 'y']} label={`${SHAPE_TEXT[shape]} traced ${cw ? 'clockwise' : 'counterclockwise'} from its start point; progress s = ${fmt(s, 3)}; the pen is at (${f3(res.pen[0])}, ${f3(res.pen[1])}). ∫x dy = ${f3(res.X)}, −∫y dx = ${f3(res.Y)}, ½∫(x dy − y dx) = ${f3(res.H)}.${closed ? ' The curve is closed and the enclosed region is shaded.' : ''}`}>
        {closed ? <Poly pts={outline} series="lib-c1" opacity={0.15} width={0} /> : null}
        <PolyLine pts={outline} series="lib-ink" width={1.5} opacity={0.3} />
        {traced.length > 1 ? <PolyLine pts={traced} series="lib-c1" width={4} /> : null}
        <SeriesDot at={res.pen} series="lib-c2" r={6} label={`(${f3(res.pen[0])}, ${f3(res.pen[1])})`} labelOffset={[10, -10]} />
      </Plane>
      <RadioMenu legend="Shape" name="i14-2-shape" options={SHAPES.map((v) => ({ value: v, text: SHAPE_TEXT[v] }))} value={shape} onChange={pick} />
      <div className="mt-4">
        <ControlGrid max={2}>
          {shape !== 'pentagon' ? (
            <RangeField key={`a-${shape}`} name="a" message={`a must be between ${aRange[0]} and ${aRange[1]}`} label={shape === 'ellipse' ? 'Semi-axis a' : 'Wheel radius a'} value={a} min={aRange[0]} max={aRange[1]} step={0.1} onChange={setA} format={(v) => fmt(v, 1)} />
          ) : null}
          {shape === 'ellipse' ? <RangeField name="b" message={`b must be between ${I142_B_RANGE[0]} and ${I142_B_RANGE[1]}`} label="Semi-axis b" value={b} min={I142_B_RANGE[0]} max={I142_B_RANGE[1]} step={0.1} onChange={setB} format={(v) => fmt(v, 1)} /> : null}
          <RangeField name="s" message="s must be between 0 and 1" label="Progress s" value={s} min={0} max={1} step={0.005} onChange={setS} format={(v) => fmt(v, 3)} />
        </ControlGrid>
      </div>
      <ButtonRow label="Actions">
        <Toggle
          label="Direction"
          options={[
            { value: 'ccw', label: 'Counterclockwise' },
            { value: 'cw', label: 'Clockwise' },
          ]}
          value={cw ? 'cw' : 'ccw'}
          onChange={(v) => setCw(v === 'cw')}
        />
        <PlayButton playing={player.playing} onClick={player.toggle} />
        <ResetButton onClick={reset} />
      </ButtonRow>
      <Lines mono>
        <p>∫ x dy = {f3(res.X)}</p>
        <p>−∫ y dx = {f3(res.Y)}</p>
        <p>½∫(x dy − y dx) = {f3(res.H)}</p>
        <p>x·y at the pen = {f3(res.xyPen)}</p>
        <p>X − Y = x·y (pen) − x·y (start): {f3(res.X - res.Y)} = {f3(res.xyPen)} − 0.000</p>
        <p>Enclosed area = {f3(area)}</p>
        <p className="font-semibold">{status}</p>
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">the part of the boundary traced so far (the whole outline is the faint grey curve)</LegendItem>
        <LegendItem series="lib-c2">the pen, with its coordinates; the enclosed region is shaded only when s = 1</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── dispatcher ───────── */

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
    case 'i14-2':
      return <I142Fig />
    case 'f14-4':
      return <F144Fig />
    default:
      return null
  }
}
