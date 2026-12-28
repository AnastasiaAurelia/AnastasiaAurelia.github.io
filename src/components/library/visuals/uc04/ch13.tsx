import { useCallback, useMemo, useState } from 'react'
import { ControlGrid, ResetButton } from '@/components/long-form/chart-kit'
import { AngleArc, ButtonRow, DragPoint, LegendItem, ParamPlot, Plane, Poly, PolyLine, RightAngle, Ring, Segment, fmt, type Vec2 } from '@/components/library/viz-kit'
import { FieldArrows, GreyContours, Heads, RadioMenu, SegHead, Tag, circlePts } from './field-kit'
import { Fig, LabelPick, LegendList, Lines, Panel, PanelGrid, RangeField, SeriesDot } from './shared'
import {
  F131_A,
  F131_B,
  F131_B_ANGLE,
  F131_CAP,
  F131_LATTICE,
  F131_LEVELS,
  F131_SCALE,
  F131_WORK,
  F132_CAP,
  F132_LATTICE_X,
  F132_LATTICE_Y,
  F132_LEVELS,
  F132_ROUTES,
  F132_SCALE,
  F133_CURVES,
  F133_LATTICE,
  F134_LATTICE,
  F134_CAP,
  F134_PANELS,
  F134_PARTIALS,
  F134_SCALE,
  F134_TITLE,
  F134_WHEEL_POINTS,
  F134_WHEEL_RADIUS,
  I131_CAP,
  I131_DEFAULT,
  I131_LATTICE,
  I131_SCALE,
  I132_CAP,
  I132_DEFAULT,
  I132_FIELDS,
  I132_FIELD_TEXT,
  I132_LATTICE,
  I132_SCALE,
  f131Field,
  f131Potential,
  f132ContourY,
  f132Field,
  f132Potential,
  f134Field,
  i131Area,
  i131Circulation,
  i131Curl,
  i131Prediction,
  i131Status,
  i131Window,
  i132Candidate,
  i132Compute,
  i132Field,
  linearField,
  swirl,
  type PotentialFieldId,
  type WheelId,
} from './math-ch13'
import { capArrow } from './math-ch12'

const unit = (t: number): Vec2 => [Math.cos(t), Math.sin(t)]
const signed = (v: number, d = 4) => (Math.abs(v) < 1e-12 ? '0' : v > 0 ? `+${fmt(v, d)}` : fmt(v, d))
const skipOrigin = (x: number, y: number) => Math.abs(x) < 1e-9 && Math.abs(y) < 1e-9

/* ───────── f13-1 ───────── */

function F131Fig() {
  const O: Vec2 = [0, 0]
  const A = F131_A
  const B = F131_B
  return (
    <Fig
      id="f13-1"
      number="13.1"
      title="The field ⟨y, x⟩ is the gradient of xy: it crosses the level curves at right angles, and work around the sector is the sum of three changes in xy."
      note="Arrows show F = ⟨y, x⟩; grey curves are the level curves of f = xy. The work along each piece equals the change in the value of f between that piece's end points, so the loop O, A, B, O returns to the value it started with."
    >
      <Plane x={[-1.8, 1.8]} y={[-1.8, 1.8]} tickStep={0.5} maxHeight={560} axisLabels={['x', 'y']} label="The field F = ⟨y, x⟩ as arrows over grey hyperbolas xy = c; the axes are the level f = 0. The loop O to A along the x-axis (work 0), along the unit circle to B at 30 degrees (work +0.4330), and straight back to O (work −0.4330); total 0. At (1, 1) the arrow ⟨1, 1⟩ is perpendicular to the level curve xy = 1.">
        <GreyContours f={f131Potential} levels={F131_LEVELS} cells={140} />
        {F131_LEVELS.map((c) => (
          <Tag key={c} at={[1.62, c / 1.62]} anchor="end" offset={[0, c > 0 ? -3 : 12]}>
            {c}
          </Tag>
        ))}
        <FieldArrows field={f131Field} xs={F131_LATTICE} ys={F131_LATTICE} scale={F131_SCALE} cap={F131_CAP} series="lib-c1" width={1.75} skip={skipOrigin} />
        <PolyLine pts={[O, A]} series="lib-c2" width={4} />
        <ParamPlot p={unit} t={[0, F131_B_ANGLE]} series="lib-c3" width={4} samples={40} />
        <PolyLine pts={[B, O]} series="lib-c4" width={4} />
        <SegHead a={O} b={A} series="lib-c2" />
        <Heads p={unit} ts={[F131_B_ANGLE / 2]} dt={0.05} series="lib-c3" width={3} />
        <SegHead a={B} b={O} series="lib-c4" />
        <RightAngle at={[1, 1]} a={[1, 1]} b={[1, -1]} size={0.14} />
        <Ring at={O} series="lib-ink" r={5} width={1.75} label="O: F = 0, f = 0" labelOffset={[-88, 22]} />
        <SeriesDot at={A} series="lib-c2" r={4.5} label="A: f = 0" labelOffset={[-6, 20]} />
        <SeriesDot at={B} series="lib-c4" r={4.5} label="B: f = 0.4330" labelOffset={[8, -8]} />
      </Plane>
      <LegendList>
        <LegendItem series="lib-c2">C1 (O to A): work {signed(F131_WORK[0])}</LegendItem>
        <LegendItem series="lib-c3">C2 (arc A to B): work {signed(F131_WORK[1])} = f(B) − f(A)</LegendItem>
        <LegendItem series="lib-c4">C3 (B to O): work {signed(F131_WORK[2])} = f(O) − f(B)</LegendItem>
        <li className="pl-6">Total: 0</li>
        <li className="pl-6">Grey numbers are the values of c on the level curves xy = c; the level c = 0 is the pair of axes. The small square at (1, 1) marks the right angle between ⟨1, 1⟩ and the curve xy = 1.</li>
      </LegendList>
    </Fig>
  )
}

/* ───────── f13-2 ───────── */

function F132Fig() {
  const ROUTE_SERIES = ['lib-c1', 'lib-c2', 'lib-c3'] as const
  return (
    <Fig
      id="f13-2"
      number="13.2"
      title="Three routes from (0, 0) to (1, 2) for F = ⟨2xy, x² + 3y²⟩ all do 10 units of work, though their legs differ."
      note="Each route is drawn in its own colour with the work done on each leg beside it. The contours are the level curves of the potential f; the totals all equal f(1, 2) − f(0, 0) = 10."
    >
      <Plane x={[-0.2, 1.4]} y={[-0.2, 2.4]} tickStep={0.5} maxHeight={560} axisLabels={['x', 'y']} label="Three routes from (0, 0) to (1, 2) over grey field arrows and the level curves f = 2, 4, 6, 8, 10 of f = x²y + y³. Route 1 goes right then up with leg works 0 and 10; route 2 goes up then right with leg works 8 and 2; route 3 is the straight segment with work 10. Every route totals 10.">
        <GreyContours f={f132Potential} levels={F132_LEVELS} cells={140} width={1.25} />
        {F132_LEVELS.map((c) => {
          const y = f132ContourY(c, 1.3)
          return y === null ? null : (
            <Tag key={c} at={[1.3, y]} anchor="end" offset={[-4, -4]}>
              f = {c}
            </Tag>
          )
        })}
        <FieldArrows field={f132Field} xs={F132_LATTICE_X} ys={F132_LATTICE_Y} scale={F132_SCALE} cap={F132_CAP} muted width={1} />
        {F132_ROUTES.map((r) => (
          <g key={r.id}>
            <PolyLine pts={r.pts} series={ROUTE_SERIES[r.id - 1]} width={3.5} />
            {r.pts.slice(0, -1).map((p, k) => (
              <SegHead key={k} a={p} b={r.pts[k + 1]} series={ROUTE_SERIES[r.id - 1]} />
            ))}
          </g>
        ))}
        <Tag at={[0.5, 0]} offset={[0, 17]} series="lib-c1">0</Tag>
        <Tag at={[1, 1]} anchor="start" offset={[9, 4]} series="lib-c1">+10</Tag>
        <Tag at={[0, 1]} anchor="end" offset={[-8, 4]} series="lib-c2">+8</Tag>
        <Tag at={[0.5, 2]} offset={[0, -9]} series="lib-c2">+2</Tag>
        <Tag at={[0.5, 1]} anchor="end" offset={[-9, -2]} series="lib-c3">+10</Tag>
        <SeriesDot at={[0, 0]} series="lib-ink" r={4.5} label="S" labelOffset={[8, -8]} />
        <SeriesDot at={[1, 2]} series="lib-ink" r={4.5} label="E" labelOffset={[8, -6]} />
      </Plane>
      <p className="mt-3 rounded-sm border border-line px-3 py-2 text-sm text-ink">Total work: route 1 = 10, route 2 = 10, route 3 = 10 = f(E) − f(S)</p>
      <LegendList>
        <LegendItem series="lib-c1">Route 1: (0, 0) to (1, 0) to (1, 2); legs 0 and +10</LegendItem>
        <LegendItem series="lib-c2">Route 2: (0, 0) to (0, 2) to (1, 2); legs +8 and +2 (f(0, 2) = 8)</LegendItem>
        <LegendItem series="lib-c3">Route 3: the segment x = t, y = 2t; one leg, +10 (integrand 30t² dt)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── f13-3 ───────── */

const swirlField = (x: number, y: number) => swirl(x, y)
const SWIRL_ARROW = 0.45

function F133Fig() {
  const SER = { a: 'lib-c2', b: 'lib-c3', c: 'lib-c4' } as const
  const centre = (id: 'a' | 'b' | 'c') => F133_CURVES.find((c) => c.id === id)!
  const pt = (id: 'a' | 'b' | 'c') => (t: number): Vec2 => {
    const c = centre(id)
    return [c.centre[0] + c.radius * Math.cos(t), c.centre[1] + c.radius * Math.sin(t)]
  }
  return (
    <Fig
      id="f13-3"
      number="13.3"
      title="The swirl field G = ⟨−y, x⟩/(x² + y²) has zero curl everywhere, yet circles around the origin have circulation 2π."
      note="Each arrow is the value of G at its tail, with lengths proportional to the size 1/r. The two curves around the origin have the same circulation whatever their radius; the curve that does not enclose the origin has zero circulation although all three curves live in the same field."
    >
      <Plane x={[-4, 4]} y={[-4, 4]} tickStep={1} maxHeight={600} axisLabels={['x', 'y']} label="The swirl field G = ⟨−y, x⟩/(x² + y²) as counterclockwise arrows shrinking with distance, undefined at the origin (open circle). Counterclockwise circles of radius 1 and radius 2 about the origin each have circulation 2π; a circle of radius 1 centred at (3, 0), not enclosing the origin, has circulation 0. The half-plane x > 0 is lightly shaded: there θ = arctan(y/x) is a potential. A dashed ray along the negative x-axis marks where θ jumps by 2π.">
        <Poly pts={[[0, -4], [4, -4], [4, 4], [0, 4]]} series="lib-c1" opacity={0.06} width={0} />
        <Segment a={[0, 0]} b={[-4, 0]} dashed className="stroke-ink" width={1.25} />
        <FieldArrows field={swirlField} xs={F133_LATTICE} ys={F133_LATTICE} scale={SWIRL_ARROW} cap={SWIRL_ARROW} series="lib-c1" width={1.5} />
        {(['a', 'b', 'c'] as const).map((id) => (
          <g key={id}>
            <ParamPlot p={pt(id)} t={[0, 2 * Math.PI]} series={SER[id]} width={3} samples={120} />
            <Heads p={pt(id)} ts={[Math.PI / 4, (5 * Math.PI) / 4]} dt={0.05} series={SER[id]} width={3} />
          </g>
        ))}
        <LabelPick at={[0, -1]} long="circulation 2π" short="2π" anchor="middle" offset={[0, 16]} min={420} series="lib-c2" />
        <LabelPick at={[0, 2]} long="circulation 2π" short="2π" anchor="middle" offset={[0, -8]} min={420} series="lib-c3" />
        <LabelPick at={[3, -1]} long="circulation 0" short="0" anchor="middle" offset={[0, 16]} min={420} series="lib-c4" />
        <LabelPick at={[-4, 0]} long="θ jumps by 2π if the ray is crossed" short="θ jumps by 2π" anchor="start" offset={[6, -8]} min={420} />
        <LabelPick at={[0.1, 3.6]} long="θ = arctan(y/x) is a potential here" short="θ = arctan(y/x)" anchor="start" offset={[6, 0]} min={420} />
        <Ring at={[0, 0]} series="lib-ink" r={5} width={1.75} label="G not defined" labelOffset={[8, 18]} />
      </Plane>
      <LegendList>
        <LegendItem series="lib-c2">C_a: circle of radius 1 about the origin, circulation 2π = 6.2832</LegendItem>
        <LegendItem series="lib-c3">C_b: circle of radius 2 about the origin, circulation 2π = 6.2832</LegendItem>
        <LegendItem series="lib-c4">C_c: circle of radius 1 about (3, 0), circulation 0 (it lies where G = grad θ)</LegendItem>
      </LegendList>
      <Lines>
        <p>curl G = 0 at every point shown.</p>
        <p>The dashed ray along the negative x-axis: θ jumps by 2π if the ray is crossed, so θ is not single-valued on the punctured plane.</p>
      </Lines>
    </Fig>
  )
}

/* ───────── f13-4 ───────── */

/** A small paddle wheel (four blades of radius 0.25) at `at`, with a curved turning arrow when turn ≠ 0. */
function Wheel({ at, turn }: { at: Vec2; turn: -1 | 0 | 1 }) {
  const R = F134_WHEEL_RADIUS
  return (
    <g>
      {[0, 1, 2, 3].map((k) => (
        <PolyLine key={k} pts={[at, [at[0] + R * Math.cos((k * Math.PI) / 2 + 0.4), at[1] + R * Math.sin((k * Math.PI) / 2 + 0.4)]]} series="lib-c2" width={3} />
      ))}
      <SeriesDot at={at} series="lib-c2" r={3} />
      {turn !== 0 ? <AngleArc at={at} from={turn > 0 ? 0.5 : 2.6} sweep={turn > 0 ? 4.4 : -4.4} r={0.42} series="lib-c3" width={2} /> : null}
    </g>
  )
}

const WHEEL_TURN: Record<WheelId, -1 | 0 | 1> = { a: 0, b: 0, c: -1, d: 1 }
const WHEEL_TEXT: Record<WheelId, string> = {
  a: 'The constant field ⟨3, −2⟩: all arrows equal; curl 0; the wheels do not turn',
  b: 'The radial field ⟨x, y⟩: arrows point away from the origin; curl 0; the wheels do not turn',
  c: 'The shear field ⟨y, 0⟩: horizontal arrows growing with height; curl −1; the wheels turn clockwise',
  d: 'The rotation field ⟨−y, x⟩: arrows circle the origin counterclockwise; curl +2; the wheels turn counterclockwise',
}

function F134Panel({ p }: { p: WheelId }) {
  const field = useCallback((x: number, y: number): Vec2 => f134Field(p, x, y), [p])
  const q = F134_PARTIALS[p]
  return (
    <Panel
      title={F134_TITLE[p]}
      footer={
        <span>
          M_y = {fmt(q.My, 0)}, N_x = {fmt(q.Nx, 0)}, curl = {fmt(q.curl, 0)}
          {p === 'd' ? <span className="block">curl = 2ω with ω = 1</span> : null}
        </span>
      }
    >
      <Plane x={[-2, 2]} y={[-2, 2]} tickStep={1} maxHeight={320} axisLabels={['x', 'y']} label={`${F134_TITLE[p]}: ${WHEEL_TEXT[p]}; a wheel is drawn at the origin and at (1, 1)`}>
        <FieldArrows field={field} xs={F134_LATTICE} ys={F134_LATTICE} scale={F134_SCALE} cap={F134_CAP} series="lib-c1" width={1.25} />
        {F134_WHEEL_POINTS.map((w) => (
          <Wheel key={w.join(',')} at={w} turn={WHEEL_TURN[p]} />
        ))}
      </Plane>
    </Panel>
  )
}

function F134Fig() {
  return (
    <Fig
      id="f13-4"
      number="13.5"
      title="Curl as a paddle wheel: only shear and rotation make a tiny wheel turn."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note="The wheel at a point turns clockwise for negative curl and counterclockwise for positive curl. In the shear panel every streamline is a straight line, yet the faster upper stream pushes the wheel clockwise. The curl values are a formal model; the turning direction of the wheel is an illustration."
    >
      <PanelGrid cols={2}>
        {F134_PANELS.map((p) => (
          <F134Panel key={p} p={p} />
        ))}
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">field arrows on the lattice x, y ∈ {'{'}−2, −1.5, …, 2{'}'} (0.2 grid units per unit of |F|, capped at 0.4)</LegendItem>
        <LegendItem series="lib-c2">paddle wheels of radius 0.25 at the origin and at (1, 1)</LegendItem>
        <LegendItem series="lib-c3">the way the wheel turns: clockwise in (c), counterclockwise in (d), no turning in (a) and (b)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── i13-1 ───────── */

function I131Fig() {
  const D = I131_DEFAULT
  const [alpha, setAlpha] = useState(D.alpha)
  const [beta, setBeta] = useState(D.beta)
  const [gamma, setGamma] = useState(D.gamma)
  const [delta, setDelta] = useState(D.delta)
  const [a, setA] = useState(D.a)
  const [cx, setCx] = useState(D.cx)
  const [cy, setCy] = useState(D.cy)
  const lf = useMemo(() => ({ alpha, beta, gamma, delta }), [alpha, beta, gamma, delta])
  const circle = useMemo(() => ({ cx, cy, a }), [cx, cy, a])
  const field = useCallback((x: number, y: number): Vec2 => linearField(lf, x, y), [lf])
  const curl = i131Curl(lf)
  const area = i131Area(circle)
  const circ = useMemo(() => i131Circulation(lf, circle), [lf, circle])
  const predicted = i131Prediction(lf, circle)
  const zero = Math.abs(curl) < 0.0005
  const W = i131Window(circle)
  const disc = useMemo(() => circlePts([cx, cy], a, 90), [cx, cy, a])
  const tangents = useMemo(
    () =>
      Array.from({ length: 12 }, (_, k) => {
        const t = (k * Math.PI) / 6
        const p: Vec2 = [cx + a * Math.cos(t), cy + a * Math.sin(t)]
        const v = capArrow(linearField(lf, p[0], p[1]), I131_SCALE, I131_CAP)
        return { k, p, q: [p[0] + v[0], p[1] + v[1]] as Vec2 }
      }),
    [lf, cx, cy, a],
  )
  const circ4 = (t: number): Vec2 => [cx + a * Math.cos(t), cy + a * Math.sin(t)]
  const reset = () => {
    setAlpha(D.alpha)
    setBeta(D.beta)
    setGamma(D.gamma)
    setDelta(D.delta)
    setA(D.a)
    setCx(D.cx)
    setCy(D.cy)
  }
  const f1 = (v: number) => fmt(v, 1)
  return (
    <Fig
      id="i13-1"
      number="13.6"
      kind="Interactive"
      title="Circulation around a circle equals curl times area, for a linear field."
      note="The field is linear, F = ⟨αx + βy, γx + δy⟩; the circle is traced counterclockwise. Only the difference γ − β changes the circulation. When β = γ the circulation vanishes for every circle, as it must for a gradient field."
    >
      <Plane x={[-W, W]} y={[-W, W]} tickStep={1} maxHeight={560} axisLabels={['x', 'y']} label={`The linear field F = ⟨${f1(alpha)}x + ${f1(beta)}y, ${f1(gamma)}x + ${f1(delta)}y⟩ as arrows, and the counterclockwise circle of radius ${f1(a)} centred at (${f1(cx)}, ${f1(cy)}) with its enclosed disc shaded and the field drawn along the circle. Curl is ${fmt(curl, 3)}, circulation ${fmt(zero ? 0 : circ, 3)}.`}>
        <FieldArrows field={field} xs={I131_LATTICE} ys={I131_LATTICE} scale={I131_SCALE} cap={I131_CAP} series="lib-c1" width={1.25} />
        <Poly pts={disc} series="lib-c2" opacity={0.14} width={0} />
        <ParamPlot p={circ4} t={[0, 2 * Math.PI]} series="lib-c2" width={3} samples={120} />
        <Heads p={circ4} ts={[Math.PI / 4, (5 * Math.PI) / 4]} dt={0.05} series="lib-c2" width={3} />
        {tangents.map((t) => (
          <g key={t.k}>
            <PolyLine pts={[t.p, t.q]} series="lib-c3" width={2.25} />
          </g>
        ))}
        <SeriesDot at={[cx, cy]} series="lib-c2" r={4} />
      </Plane>
      <div className="mt-4">
        <ControlGrid>
          <RangeField name="α" label="α" value={alpha} min={-3} max={3} step={0.1} onChange={setAlpha} format={f1} />
          <RangeField name="β" label="β" value={beta} min={-3} max={3} step={0.1} onChange={setBeta} format={f1} />
          <RangeField name="γ" label="γ" value={gamma} min={-3} max={3} step={0.1} onChange={setGamma} format={f1} />
          <RangeField name="δ" label="δ" value={delta} min={-3} max={3} step={0.1} onChange={setDelta} format={f1} />
          <RangeField name="Radius a" label="Radius a" value={a} min={0.2} max={3} step={0.1} onChange={setA} format={f1} unit="length" />
          <RangeField name="Centre c_x" label="Centre c_x" value={cx} min={-2} max={2} step={0.1} onChange={setCx} format={f1} />
          <RangeField name="Centre c_y" label="Centre c_y" value={cy} min={-2} max={2} step={0.1} onChange={setCy} format={f1} />
        </ControlGrid>
      </div>
      <ButtonRow label="Actions">
        <ResetButton onClick={reset} />
      </ButtonRow>
      <Lines>
        <p>curl = γ − β = {fmt(curl, 3)}</p>
        <p>Area = πa² = {fmt(area, 3)}</p>
        <p className="font-semibold" style={{ color: 'var(--lib-c2)' }}>
          Circulation ∮ F · dr (2000 sub-intervals) = {fmt(zero ? 0 : circ, 3)}
        </p>
        <p>Prediction curl × area = {fmt(zero ? 0 : predicted, 3)}</p>
        <p>{i131Status(lf)}</p>
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">the field F on the integer lattice (0.12 grid units per unit of |F|, capped at 0.6)</LegendItem>
        <LegendItem series="lib-c2">the circle, traced counterclockwise, and the disc it encloses</LegendItem>
        <LegendItem series="lib-c3">F drawn at twelve points of the circle</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── i13-2 ───────── */

const CAND: Record<PotentialFieldId, (x: number, y: number) => number> = {
  A: (x, y) => i132Candidate('A', x, y),
  B: (x, y) => i132Candidate('B', x, y),
  C: (x, y) => i132Candidate('C', x, y),
}
const FIELD_FN: Record<PotentialFieldId, (x: number, y: number) => Vec2> = {
  A: (x, y) => i132Field('A', x, y),
  B: (x, y) => i132Field('B', x, y),
  C: (x, y) => i132Field('C', x, y),
}

const pair = (v: Vec2) => `(${fmt(v[0], 4)}, ${fmt(v[1], 4)})`
const six = (v: number) => fmt(v, 6)

function I132Fig() {
  const [field, setField] = useState<PotentialFieldId>(I132_DEFAULT.field)
  const [x1, setX1] = useState(I132_DEFAULT.x1)
  const [y1, setY1] = useState(I132_DEFAULT.y1)
  const r = useMemo(() => i132Compute(field, x1, y1), [field, x1, y1])
  const levels = useMemo(() => [r.candidate], [r.candidate])
  const reset = () => {
    setField(I132_DEFAULT.field)
    setX1(I132_DEFAULT.x1)
    setY1(I132_DEFAULT.y1)
  }
  const ext = (v: number) => Math.abs(v) > 0.05
  const sy = y1 >= 0 ? 1 : -1
  const sx = x1 >= 0 ? 1 : -1
  const rx = r.legs.x
  const ry = r.legs.y
  const hasPotential = field !== 'B'
  return (
    <Fig
      id="i13-2"
      number="13.4"
      kind="Interactive"
      title="Build a potential along the two broken lines, and see it fail for a field with no potential."
      note="The two broken lines run from the origin to the chosen endpoint along the axes. Their values are the work done along each route; a potential exists only if every pair of routes agrees. The fields are A and C (gradient fields) and B (not)."
    >
      <Plane x={[-3, 3]} y={[-3, 3]} tickStep={1} maxHeight={560} axisLabels={['x', 'y']} label={`Field ${field} (${I132_FIELD_TEXT[field]}) as light arrows. Route X runs along the x-axis from the origin to (${fmt(x1, 1)}, 0) and then vertically to the endpoint (${fmt(x1, 1)}, ${fmt(y1, 1)}) with legs ${six(rx[0])} and ${six(rx[1])}; route Y runs up the y-axis and then horizontally with legs ${six(ry[0])} and ${six(ry[1])}.`}>
        <g opacity={0.45}>
          <FieldArrows field={FIELD_FN[field]} xs={I132_LATTICE} ys={I132_LATTICE} scale={I132_SCALE} cap={I132_CAP} series="lib-c1" width={1.25} />
        </g>
        {hasPotential ? <GreyContours f={CAND[field]} levels={levels} cells={140} width={1.5} /> : null}
        <PolyLine pts={[[0, 0], [x1, 0], [x1, y1]]} series="lib-c2" width={3.5} />
        <PolyLine pts={[[0, 0], [0, y1], [x1, y1]]} series="lib-c3" width={3.5} />
        <SegHead a={[0, 0]} b={[x1, 0]} series="lib-c2" />
        <SegHead a={[x1, 0]} b={[x1, y1]} series="lib-c2" />
        <SegHead a={[0, 0]} b={[0, y1]} series="lib-c3" />
        <SegHead a={[0, y1]} b={[x1, y1]} series="lib-c3" />
        {ext(x1) ? <Tag at={[x1 / 2, 0]} offset={[0, sy > 0 ? 17 : -9]} series="lib-c2">{fmt(rx[0], 3)}</Tag> : null}
        {ext(y1) ? <Tag at={[x1, y1 / 2]} anchor={sx > 0 ? 'start' : 'end'} offset={[sx * 9, 4]} series="lib-c2">{fmt(rx[1], 3)}</Tag> : null}
        {ext(y1) ? <Tag at={[0, y1 / 2]} anchor={sx > 0 ? 'end' : 'start'} offset={[-sx * 9, 4]} series="lib-c3">{fmt(ry[0], 3)}</Tag> : null}
        {ext(x1) ? <Tag at={[x1 / 2, y1]} offset={[0, sy > 0 ? -9 : 17]} series="lib-c3">{fmt(ry[1], 3)}</Tag> : null}
        <DragPoint at={[x1, y1]} onChange={(p) => { setX1(p[0]); setY1(p[1]) }} label="Endpoint (x1, y1)" series="lib-c4" snap={0.1} step={0.1} shiftFactor={10} />
      </Plane>
      <RadioMenu legend="Field" name="i13-2-field" options={I132_FIELDS.map((f) => ({ value: f, text: I132_FIELD_TEXT[f] }))} value={field} onChange={setField} />
      <div className="mt-4">
        <ControlGrid max={2}>
          <RangeField name="x1" label="Endpoint x1" value={x1} min={-3} max={3} step={0.1} onChange={setX1} format={(v) => fmt(v, 1)} />
          <RangeField name="y1" label="Endpoint y1" value={y1} min={-3} max={3} step={0.1} onChange={setY1} format={(v) => fmt(v, 1)} />
        </ControlGrid>
      </div>
      <ButtonRow label="Actions">
        <ResetButton onClick={reset} />
      </ButtonRow>
      <Lines mono>
        <p style={{ color: 'var(--lib-c2)' }}>Route X: leg 1 {six(rx[0])}, leg 2 {six(rx[1])}, total {six(r.totalX)}</p>
        <p style={{ color: 'var(--lib-c3)' }}>Route Y: leg 1 {six(ry[0])}, leg 2 {six(ry[1])}, total {six(r.totalY)}</p>
        <p>Difference I_X − I_Y = {six(r.difference)}</p>
        <p>Candidate f(x1, y1) = I_X = {six(r.candidate)}</p>
        <p>grad f_cand = {pair(r.grad)}; F = {pair(r.F)}</p>
        <p className="font-semibold">{r.routesAgree ? 'The two routes agree: this endpoint is consistent with a potential' : 'The two routes disagree: no potential exists for this field'}</p>
        <p className="font-semibold">{r.gradientPasses ? 'Gradient check passes' : 'Gradient check FAILS'}</p>
      </Lines>
      <LegendList>
        <LegendItem series="lib-c2">route X: along the x-axis, then vertically (leg contributions beside it)</LegendItem>
        <LegendItem series="lib-c3">route Y: up the y-axis, then horizontally</LegendItem>
        <LegendItem series="lib-c4">the endpoint (drag it, or use the arrow keys)</LegendItem>
        {hasPotential ? <li className="pl-6">Grey curve: the level curve of f_cand through the endpoint.</li> : null}
      </LegendList>
    </Fig>
  )
}

/* ───────── dispatcher ───────── */

export function Ch13Visual({ id }: { id: string }) {
  switch (id) {
    case 'f13-1':
      return <F131Fig />
    case 'f13-2':
      return <F132Fig />
    case 'f13-3':
      return <F133Fig />
    case 'f13-4':
      return <F134Fig />
    case 'i13-1':
      return <I131Fig />
    case 'i13-2':
      return <I132Fig />
    default:
      return null
  }
}
