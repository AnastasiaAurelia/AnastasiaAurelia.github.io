import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, ResetButton, SliderField } from '@/components/long-form/chart-kit'
import { ContourLines, Scene3D, type Scene3DLabel, type Scene3DLine } from '@/components/library/surface-kit'
import { paramQuads, type Quad3 } from '@/components/library/view3d'
import { ActionButton, Arrow, ButtonRow, DragPoint, FnPlot, LegendItem, Plane, PlaneText, PolyLine, RightAngle, fmt, type Vec2 } from '@/components/library/viz-kit'
import { Fig, LabelPick, LegendList, Lines, OnOff, Panel, PanelGrid, RangeField, SeriesDot, ToolRow } from './shared'
import { add3, faceQuad, rightAngle3, scale3, type P3 } from './vec3'
import {
  analyze8,
  circleF,
  clampPoint8,
  directionGraph,
  ellipseF,
  ellipsoid,
  F81_ARROW_SCALE,
  F81_CIRCLE_LEVELS,
  F81_ELLIPSE_LEVELS,
  F82_E1,
  F82_E2,
  F82_GRAD,
  F82_NORMAL,
  F82_P0,
  F82_VELOCITY,
  f81Circle,
  f81Ellipse,
  f82Section,
  F83_GRAD_DIR,
  F83_MAX,
  F83_U_DIR,
  F83_ZEROS,
  f83D,
  f83Slice,
  f83Tangent,
  F84_GRAD_NORM,
  F84_LEVELS,
  f84Walk,
  gradArrowLength,
  I81_DEFAULT,
  I81_LIMIT,
  I8_FUNCTIONS,
  toRad,
  type Fn8,
} from './math-ch08'

const Tag = ({ at, children, anchor = 'middle', offset = [0, 0] }: { at: Vec2; children: ReactNode; anchor?: 'start' | 'middle' | 'end'; offset?: Vec2 }) => (
  <PlaneText at={at} anchor={anchor} offset={offset} className="fill-ink-muted text-[11px]">
    {children}
  </PlaneText>
)

/* ───────── f8-1 ───────── */

const F81_WIN: [number, number] = [-3.8, 3.8]

function F81Fig() {
  const circ = useMemo(() => f81Circle(), [])
  const ell = useMemo(() => f81Ellipse(), [])
  const tip = (p: Vec2, g: Vec2): Vec2 => [p[0] + F81_ARROW_SCALE * g[0], p[1] + F81_ARROW_SCALE * g[1]]
  const lab = (a: number, r: number): Vec2 => [r * Math.cos(toRad(a)), r * Math.sin(toRad(a))]
  const ellPt = (c: number, deg: number): Vec2 => [Math.sqrt(c) * Math.cos(toRad(deg)), Math.sqrt(c / 2) * Math.sin(toRad(deg))]
  const t0 = ell[1]
  return (
    <Fig
      id="f8-1"
      number="8.1"
      title="The gradient arrows cross every level curve at a right angle and point towards higher values."
      note="Left: level curves of x² + y² and gradient arrows at eight points of the level curve f = 4; all have length 4 and point radially outward. Right: the same for x² + 2y²; the arrows are no longer radial but still meet the ellipses at right angles, and they are longest where the ellipses are closest together (the y-direction)."
    >
      <PanelGrid cols={2}>
        <Panel title="f = x² + y²">
          <Plane x={F81_WIN} y={F81_WIN} tickStep={1} maxHeight={420} axisLabels={['x', 'y']} label="Circular level curves f = 1, 4, 9 of x² + y² with gradient arrows of length 4 (drawn at scale 0.4) at eight equally spaced points of the circle f = 4, all pointing radially outward and perpendicular to the circle">
            <ContourLines f={circleF} levels={F81_CIRCLE_LEVELS} series="lib-c1" width={2} cells={200} />
            {F81_CIRCLE_LEVELS.map((c) => (
              <Tag key={c} at={lab(112.5, Math.sqrt(c))} offset={[0, -3]}>
                {c}
              </Tag>
            ))}
            {circ.map((p) => (
              <g key={p.angle}>
                <Arrow from={p.p} to={tip(p.p, p.grad)} series="lib-c2" width={2.25} />
                <RightAngle at={p.p} a={p.grad} b={p.tangent} size={0.18} />
              </g>
            ))}
            <Arrow from={lab(67.5, 2.15)} to={lab(67.5, 2.85)} muted width={2} />
            <LabelPick at={lab(67.5, 2.85)} long="arrows point toward larger f" short="larger f" anchor="start" offset={[8, -4]} min={400} />
          </Plane>
        </Panel>
        <Panel title="f = x² + 2y²">
          <Plane x={F81_WIN} y={F81_WIN} tickStep={1} maxHeight={420} axisLabels={['x', 'y']} label="Elliptical level curves f = 2, 4, 6, 8 of x² + 2y² with gradient arrows (drawn at the same scale 0.4) at eight points of the ellipse f = 4; they meet the ellipse at right angles, are longest on the y-axis, and one tangent vector is drawn at (√2·√2, 1)">
            <ContourLines f={ellipseF} levels={F81_ELLIPSE_LEVELS} series="lib-c1" width={2} cells={200} />
            {F81_ELLIPSE_LEVELS.map((c) => (
              <Tag key={c} at={ellPt(c, 112.5)} offset={[0, -3]}>
                {c}
              </Tag>
            ))}
            {ell.map((p) => (
              <g key={p.angle}>
                <Arrow from={p.p} to={tip(p.p, p.grad)} series="lib-c2" width={2.25} />
                <RightAngle at={p.p} a={p.grad} b={p.tangent} size={0.18} />
              </g>
            ))}
            <Arrow from={t0.p} to={[t0.p[0] + t0.tangent[0], t0.p[1] + t0.tangent[1]]} series="lib-c4" width={2.5} />
            <PlaneText at={[t0.p[0] + t0.tangent[0], t0.p[1] + t0.tangent[1]]} anchor="end" offset={[-6, -6]} series="lib-c4">
              tangent
            </PlaneText>
            <Arrow from={ellPt(4, 292.5)} to={ellPt(8, 292.5)} muted width={2} />
            <LabelPick at={ellPt(8, 292.5)} long="arrows point toward larger f" short="larger f" anchor="start" offset={[8, 14]} min={400} />
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">level curves, labelled with their value (circles 1, 4, 9; ellipses 2, 4, 6, 8)</LegendItem>
        <LegendItem series="lib-c2">gradient ∇f at eight points of the level f = 4, same drawing scale 0.4 in both panels</LegendItem>
        <LegendItem series="lib-c4">tangent vector at the point (1.414, 1) of the ellipse f = 4; the small squares mark the right angles</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── f8-2 ───────── */

const F82_BOX: [[number, number], [number, number], [number, number]] = [[-5, 5], [-3.6, 3.6], [-2.5, 2.5]]
const F82_VIEW: [number, number] = [140, 28]

function patchQuads(centre: P3, e1: P3, e2: P3, half: number, cells: number): Quad3[] {
  const pt = (i: number, j: number): P3 => add3(centre, add3(scale3(e1, -half + (2 * half * i) / cells), scale3(e2, -half + (2 * half * j) / cells)))
  const out: Quad3[] = []
  for (let i = 0; i < cells; i++) for (let j = 0; j < cells; j++) out.push({ ...faceQuad(pt(i, j), pt(i + 1, j), pt(i + 1, j + 1), pt(i, j + 1)), series: 'lib-c4' })
  return out
}

function F82Fig() {
  const quads = useMemo<Quad3[]>(() => {
    const surf = paramQuads((a, e) => ellipsoid(a, e), [0, 2 * Math.PI], [-Math.PI / 2, Math.PI / 2], 30, 15).map((q) => ({ ...q, series: 'lib-c1' as const }))
    return [...surf, ...patchQuads(F82_P0, F82_E1, F82_E2, 2, 4)]
  }, [])
  const lines = useMemo<Scene3DLine[]>(() => {
    const P = F82_P0
    const section: P3[] = Array.from({ length: 121 }, (_, i) => f82Section((2 * Math.PI * i) / 120))
    const nLo = add3(P, scale3(F82_NORMAL, -0.15))
    const nHi = add3(P, scale3(F82_NORMAL, 0.15))
    const g = add3(P, scale3(F82_GRAD, 0.1))
    const vel = add3(P, scale3(F82_VELOCITY, 0.5))
    return [
      { pts: section, series: 'lib-c1', width: 3.5 },
      { pts: [nLo, nHi], series: 'lib-c2', width: 1.75, dashed: true },
      { pts: [P, g], series: 'lib-c2', width: 3.5, arrow: 'end' },
      { pts: [P, vel], series: 'lib-c4', width: 3, arrow: 'end' },
      { pts: rightAngle3(P, F82_NORMAL, F82_VELOCITY, 0.35), series: 'muted', width: 1.5 },
    ]
  }, [])
  const labels = useMemo<Scene3DLabel[]>(() => {
    const P = F82_P0
    return [
      { at: P, text: 'P0 = (1, 2, 2)', series: 'lib-c3', anchor: 'end', offset: [-10, 18] },
      { at: add3(P, scale3(F82_GRAD, 0.1)), text: 'gradient (2, 8, 16)', series: 'lib-c2', anchor: 'start', offset: [10, -4] },
      { at: add3(P, scale3(F82_VELOCITY, 0.5)), text: 'velocity of a curve in the surface', series: 'lib-c4', anchor: 'end', offset: [-8, 4] },
      { at: add3(P, add3(scale3(F82_E1, -2), scale3(F82_E2, 2))), text: 'plane x + 4y + 8z = 25', series: 'lib-c4', anchor: 'end', offset: [-6, 4] },
    ]
  }, [])
  return (
    <Fig
      id="f8-2"
      number="8.2"
      title="The tangent plane to an ellipsoid at one point, with its normal line along the gradient."
      note="The ellipsoid x² + 2y² + 4z² = 25, its tangent plane at (1, 2, 2) and the gradient ⟨2, 8, 16⟩ (proportional to ⟨1, 4, 8⟩). The gradient is perpendicular to every curve through the point that lies on the surface, such as the section y = 2, whose velocity ⟨−4, 0, 0.5⟩ lies in the plane."
    >
      <Scene3D
        view={F82_VIEW}
        bounds={F82_BOX}
        label="The ellipsoid x² + 2y² + 4z² = 25 as a translucent surface, the point P0 = (1, 2, 2), the tangent plane x + 4y + 8z = 25 as a square patch, the normal line and the gradient arrow (2, 8, 16) from P0, and the section curve y = 2 with its velocity vector (−4, 0, 0.5) lying in the plane"
        quads={quads}
        quadOpacity={0.14}
        quadStroke="muted"
        lines={lines}
        dots={[{ at: F82_P0, series: 'lib-c3', r: 5.5 }]}
        labels={labels}
        maxHeight={460}
        aspectPad={30}
      />
      <LegendList>
        <LegendItem series="lib-c1">the ellipsoid, and its section y = 2 (thick curve)</LegendItem>
        <LegendItem series="lib-c4">the tangent plane patch (side 4) and the velocity ⟨−4, 0, 0.5⟩ of the section at P0, drawn at scale 0.5</LegendItem>
        <LegendItem series="lib-c2">the normal line P0 + t⟨1, 4, 8⟩ (dashed, −0.15 ≤ t ≤ 0.15) and the gradient ∇F = ⟨2, 8, 16⟩ at scale 0.1</LegendItem>
        <LegendItem series="lib-c3">P0 = (1, 2, 2): 1 + 8 + 16 = 25; the small square marks the right angle between the normal and the velocity</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── f8-3 ───────── */

function F83Fig() {
  return (
    <Fig
      id="f8-3"
      number="8.3"
      title="The directional derivative is the slope of a vertical slice, and it varies like a cosine with the direction."
      note="Left: f along the line through (1, 1) in the direction u = ⟨0.6, 0.8⟩; the slope of the tangent at s = 0 is the directional derivative 4.4. Right: the same slope computed for every compass direction φ. The curve is |∇f| cos θ, where θ is the angle from the gradient direction: it peaks along the gradient and vanishes along the level curve."
    >
      <PanelGrid cols={2}>
        <Panel title="Vertical slice above P + s u">
          <Plane x={[-0.6, 1]} y={[0, 10]} equal={false} aspect={0.8} maxHeight={400} tickStep={[0.2, 2]} axisLabels={['s', 'f']} label="The height f(s) = 3 + 4.4s + 1.64s² of the graph of x² + 2y² above the line through (1, 1) in direction (0.6, 0.8), for −0.6 ≤ s ≤ 1, its dashed tangent line of slope 4.4 at s = 0 and a slope triangle with run 0.5 and rise 2.2">
            <FnPlot f={f83Slice} series="lib-c1" width={3} />
            <PolyLine pts={[[-0.4, f83Tangent(-0.4)], [0.8, f83Tangent(0.8)]]} series="lib-c4" width={2} dashed />
            <PolyLine pts={[[0, 3], [0.5, 3], [0.5, 5.2]]} series="lib-c4" width={2} />
            <PlaneText at={[0.25, 3]} anchor="middle" offset={[0, 16]} className="fill-ink-muted text-[11px]">
              run 0.5
            </PlaneText>
            <PlaneText at={[0.5, 4.1]} anchor="start" offset={[8, 4]} className="fill-ink-muted text-[11px]">
              rise 2.2
            </PlaneText>
            <SeriesDot at={[0, 3]} series="lib-c3" r={5} />
            <LabelPick at={[0, 3]} long="u = (0.6, 0.8): 4.4" short="slope 4.4" anchor="end" offset={[-10, -8]} series="lib-c3" min={400} />
          </Plane>
        </Panel>
        <Panel title="Slope D(φ) in every direction">
          <Plane x={[0, 360]} y={[-5, 5]} equal={false} aspect={0.8} maxHeight={400} tickStep={[60, 1]} axisLabels={['φ (degrees)', 'D']} label="The directional derivative D(φ) = 2 cos φ + 4 sin φ = √20 cos(φ − 63.435°) for φ from 0 to 360 degrees: maximum 4.472 at 63.435 degrees, zero at 153.435 and 333.435 degrees, minimum −4.472 at 243.435 degrees, and 4.4 at the chosen direction 53.13 degrees">
            <PolyLine pts={[[0, 0], [360, 0]]} series="lib-c4" width={1} dashed />
            <FnPlot f={f83D} series="lib-c1" width={3} samples={360} />
            <PolyLine pts={[[F83_GRAD_DIR, -5], [F83_GRAD_DIR, 5]]} series="lib-c2" width={1.75} dashed />
            {F83_ZEROS.map((z) => (
              <PolyLine key={z} pts={[[z, -5], [z, 5]]} series="lib-c4" width={1.75} dashed />
            ))}
            <LabelPick at={[F83_GRAD_DIR, F83_MAX]} long="gradient: +4.472" short="+4.472" anchor="start" offset={[8, 14]} series="lib-c2" min={400} />
            <LabelPick at={[F83_ZEROS[0], 0]} long="level-curve directions: 0" short="0" anchor="start" offset={[8, -8]} series="lib-c4" min={400} />
            <SeriesDot at={[F83_U_DIR, 4.4]} series="lib-c3" r={5} />
            <LabelPick at={[F83_U_DIR, 4.4]} long="u = (0.6, 0.8): 4.4" short="4.4" anchor="end" offset={[-10, -8]} series="lib-c3" min={400} />
          </Plane>
        </Panel>
      </PanelGrid>
      <Lines>
        <p>
          D(0°) = 2 = f_x, D(90°) = 4 = f_y; maximum +4.472 at φ = 63.435° (the gradient direction); zero at φ = 153.435° and 333.435° (along the level curve x² + 2y² = 3); minimum −4.472 at φ = 243.435°.
        </p>
        <p>
          At u = ⟨0.6, 0.8⟩ (φ = 53.130°): D = ∇f · u = 4.4. Slice: f(0) = 3, f(1) = 9.04, f(−0.6) = 0.95.
        </p>
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">the slice f(s) and the cosine curve D(φ)</LegendItem>
        <LegendItem series="lib-c4">tangent line and slope triangle; the two zero directions (dashed)</LegendItem>
        <LegendItem series="lib-c2">the gradient direction (dashed)</LegendItem>
        <LegendItem series="lib-c3">the chosen direction u on both panels</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── f8-4 ───────── */

function F84Fig() {
  const a = f84Walk(4)!
  const b = f84Walk(3.2)!
  const P: Vec2 = [1, 1]
  const g: Vec2 = [2 / Math.sqrt(20), 4 / Math.sqrt(20)]
  const tan: Vec2 = [-g[1], g[0]]
  const pt = (c: number, deg: number): Vec2 => [Math.sqrt(c) * Math.cos(toRad(deg)), Math.sqrt(c / 2) * Math.sin(toRad(deg))]
  const others = F84_LEVELS.filter((c) => c !== 3)
  return (
    <Fig
      id="f8-4"
      number="8.5"
      title="Reading the gradient from a contour map: the spacing to the next contour gives its size."
      note="Contours of f = x² + 2y² with the point (1, 1) on the level 3. Walking from P perpendicular to the contour to the next contour measures Δs; then |∇f| ≈ Δc/Δs. With a gap of 1 the estimate is about 8% high; with a gap of 0.2 it is about 2% high."
    >
      <Plane x={[-0.5, 3]} y={[-0.4, 2.2]} tickStep={0.5} maxHeight={520} axisLabels={['x', 'y']} label="Contours of f = x² + 2y² at f = 1 to 8, the contour f = 3 (thick) through P = (1, 1), the thin dashed contour f = 3.2, the gradient arrow (2, 4) at scale 0.25 and two measuring segments from P along the gradient direction: length 0.2065 to the contour f = 4 and length 0.04394 to the contour f = 3.2">
        <ContourLines f={ellipseF} levels={others} series="lib-c1" width={1.5} cells={240} />
        <ContourLines f={ellipseF} levels={[3.2]} series="lib-c1" width={1.25} dashedLevels={[3.2]} cells={240} />
        <ContourLines f={ellipseF} levels={[3]} series="lib-c1" width={3.5} cells={240} />
        {others.map((c) => (
          <Tag key={c} at={pt(c, c <= 2 ? 15 : 10 + 4 * c)} offset={[0, -3]}>
            {c}
          </Tag>
        ))}
        <Arrow from={P} to={[P[0] + 0.25 * 2, P[1] + 0.25 * 4]} series="lib-c2" width={3} />
        <PolyLine pts={[P, a.end]} series="lib-c4" width={3} />
        <PolyLine pts={[P, b.end]} series="lib-c4" width={3} />
        <RightAngle at={P} a={g} b={tan} size={0.07} />
        <SeriesDot at={P} series="lib-c3" r={5} />
        <PlaneText at={P} anchor="end" offset={[-10, 20]} series="lib-c3">
          P, f = 3
        </PlaneText>
        <PlaneText at={a.end} anchor="start" offset={[10, 8]} series="lib-c4">
          0.2065
        </PlaneText>
        <PlaneText at={b.end} anchor="end" offset={[-8, 16]} series="lib-c4">
          0.04394
        </PlaneText>
        <PlaneText at={[P[0] + 0.5, P[1] + 1]} anchor="start" offset={[8, -4]} series="lib-c2">
          ∇f = ⟨2, 4⟩
        </PlaneText>
        <LabelPick at={pt(3, 22)} long="f = 3" short="3" anchor="start" offset={[6, -6]} min={0} />
        <LabelPick at={pt(3.2, 66)} long="f = 3.2" short="3.2" anchor="start" offset={[6, 2]} min={0} />
      </Plane>
      <Lines>
        <p>
          gap Δc = 1: Δs = {fmt(a.s, 4)}, estimate 1/{fmt(a.s, 4)} ≈ {fmt(1 / a.s, 2)}
        </p>
        <p>
          gap Δc = 0.2: Δs = {fmt(b.s, 5)}, estimate 0.2/{fmt(b.s, 5)} ≈ {fmt(0.2 / b.s, 2)}
        </p>
        <p>true |∇f| = √20 = {fmt(F84_GRAD_NORM, 3)}</p>
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">contours f = 1, …, 8 (labelled), the contour f = 3 thick, the contour f = 3.2 thin dashed</LegendItem>
        <LegendItem series="lib-c2">the gradient ∇f(P) = ⟨2, 4⟩ drawn at scale 0.25</LegendItem>
        <LegendItem series="lib-c4">measuring segments from P perpendicular to the contour; the small square marks the right angle</LegendItem>
        <LegendItem series="lib-c3">P = (1, 1)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── i8-1 ───────── */

const FN_ORDER: Fn8[] = ['bowl', 'saddle', 'hill']
const FN_WORD: Record<Fn8, string> = { bowl: 'Bowl', saddle: 'Saddle', hill: 'Hill' }

function I81Fig() {
  const [fn, setFn] = useState<Fn8>(I81_DEFAULT.fn)
  const [p, setP] = useState(I81_DEFAULT.p)
  const [q, setQ] = useState(I81_DEFAULT.q)
  const [phi, setPhi] = useState(I81_DEFAULT.phi)
  const [showGrad, setShowGrad] = useState(true)
  const [showTan, setShowTan] = useState(true)
  const F = I8_FUNCTIONS[fn]
  const g = useMemo(() => analyze8(fn, p, q, phi), [fn, p, q, phi])
  const levels = F.levels
  const heavy = useMemo(() => [g.f], [g.f])
  const clamp = (v: number) => clampPoint8(v, 0).p
  const onBoundary = Math.abs(p) >= I81_LIMIT - 1e-9 || Math.abs(q) >= I81_LIMIT - 1e-9
  const reset = () => {
    setFn(I81_DEFAULT.fn)
    setP(I81_DEFAULT.p)
    setQ(I81_DEFAULT.q)
    setPhi(I81_DEFAULT.phi)
    setShowGrad(true)
    setShowTan(true)
  }
  const ghat: Vec2 = g.critical ? [0, 0] : [g.fx / g.norm, g.fy / g.norm]
  const gl = gradArrowLength(g.norm)
  const tan: Vec2 = [-ghat[1], ghat[0]]
  const R = Math.max(1, Math.ceil(g.norm))
  const crossing = fn === 'saddle' && g.critical
  const uTip: Vec2 = [p + g.u[0], q + g.u[1]]
  return (
    <Fig
      id="i8-1"
      number="8.4"
      kind="Interactive"
      title="Explore the gradient and the directional derivative on a contour plot."
      note="The contour plot shows level curves of the chosen function. The gradient arrow is ∇f at P, the second arrow is the direction u you chose, and the dashed segment is tangent to the level curve. Move P and the gradient changes, but it stays at right angles to the level curve; turn u and df/ds follows |∇f| cos θ."
    >
      <ButtonRow label="Function">
        {FN_ORDER.map((k) => (
          <ActionButton key={k} pressed={fn === k} onClick={() => setFn(k)}>
            {FN_WORD[k]}: {I8_FUNCTIONS[k].title}
          </ActionButton>
        ))}
      </ButtonRow>
      <div className="mt-4">
        <PanelGrid cols={2}>
          <Panel title="Contour plot (drag P)">
            <Plane x={[-I81_LIMIT, I81_LIMIT]} y={[-I81_LIMIT, I81_LIMIT]} tickStep={1} maxHeight={460} axisLabels={['x', 'y']} label={`Level curves of ${F.title} on −3 ≤ x, y ≤ 3 with the point P = (${fmt(p, 2)}, ${fmt(q, 2)}), the gradient ${g.critical ? 'which is zero here' : `of size ${fmt(g.norm, 3)} pointing at ${fmt(g.gradDir ?? 0, 1)} degrees`}, the chosen direction at ${fmt(phi, 0)} degrees and the level-curve tangent`}>
              <ContourLines f={F.f} levels={levels} series="lib-c1" width={1.25} cells={150} />
              <ContourLines f={F.f} levels={heavy} series="lib-c1" width={3.5} cells={150} />
              {showTan && !g.critical ? <PolyLine pts={[[p - tan[0], q - tan[1]], [p + tan[0], q + tan[1]]]} series="lib-c4" width={2.5} dashed /> : null}
              {showGrad && !g.critical ? <Arrow from={[p, q]} to={[p + ghat[0] * gl, q + ghat[1] * gl]} series="lib-c2" width={3} /> : null}
              {showGrad && showTan && !g.critical ? <RightAngle at={[p, q]} a={ghat} b={tan} size={0.18} /> : null}
              <Arrow from={[p, q]} to={uTip} series="lib-c3" width={3} />
              <DragPoint at={[p, q]} onChange={([x, y]) => { setP(x); setQ(y) }} label="Point P" series="lib-c3" snap={0.05} step={0.05} shiftFactor={10} />
            </Plane>
          </Panel>
          <Panel title="Slope D(φ′) = ∇f · (cos φ′, sin φ′) in every direction">
            <Plane x={[0, 360]} y={[-R, R]} equal={false} aspect={0.8} maxHeight={460} tickStep={[60, Math.max(1, Math.round(R / 4))]} axisLabels={['φ′ (degrees)', 'D']} label={g.critical ? 'The direction graph: the gradient is zero, so the slope is 0 in every direction' : `The directional derivative D(φ′) for φ′ from 0 to 360 degrees, with the current direction ${fmt(phi, 1)} degrees marked at ${fmt(g.dfds, 3)}`}>
              <PolyLine pts={[[0, 0], [360, 0]]} series="lib-c4" width={1} dashed />
              {g.critical ? null : <FnPlot f={(d) => directionGraph(g.fx, g.fy, d)} series="lib-c1" width={3} samples={360} />}
              <PolyLine pts={[[phi, -R], [phi, R]]} series="lib-c3" width={1.5} dashed />
              <SeriesDot at={[phi, g.dfds]} series="lib-c3" r={5.5} />
            </Plane>
          </Panel>
        </PanelGrid>
      </div>
      <div className="mt-4">
        <ControlGrid max={3}>
          <RangeField name="p" message="Enter a number between -3 and 3" label="p (x of P)" value={p} min={-I81_LIMIT} max={I81_LIMIT} step={0.05} wrap={clamp} wrapNote="P was outside the plot: moved to the boundary." onChange={setP} format={(v) => fmt(v, 2)} />
          <RangeField name="q" message="Enter a number between -3 and 3" label="q (y of P)" value={q} min={-I81_LIMIT} max={I81_LIMIT} step={0.05} wrap={clamp} wrapNote="P was outside the plot: moved to the boundary." onChange={setQ} format={(v) => fmt(v, 2)} />
          <SliderField label="Direction φ" value={phi} min={0} max={360} step={1} unit="degrees" onChange={setPhi} format={(v) => fmt(v, 1)} />
        </ControlGrid>
      </div>
      <ToolRow>
        <OnOff label="Show gradient" value={showGrad} onChange={setShowGrad} />
        <OnOff label="Show level-curve tangent" value={showTan} onChange={setShowTan} />
      </ToolRow>
      <ButtonRow label="Snap the direction">
        <ActionButton disabled={g.critical} onClick={() => g.gradDir !== null && setPhi(g.gradDir)}>
          Snap to steepest ascent
        </ActionButton>
        <ActionButton disabled={g.critical} onClick={() => g.tangentDir !== null && setPhi(g.tangentDir)}>
          Snap to level-curve direction
        </ActionButton>
        <ResetButton onClick={reset} />
      </ButtonRow>
      <Lines>
        <p>
          f(P) = {fmt(g.f, 2)}, P = ({fmt(p, 2)}, {fmt(q, 2)})
        </p>
        <p>
          ∇f(P) = ⟨{fmt(g.fx, 2)}, {fmt(g.fy, 2)}⟩
        </p>
        <p>|∇f| = {fmt(g.norm, 3)}</p>
        {g.critical ? (
          <p className="font-semibold" style={{ color: 'var(--lib-c2)' }}>
            ∇f = 0: critical point, no steepest direction
          </p>
        ) : null}
        <p>direction of ∇f: {g.gradDir === null ? '—' : `${fmt(g.gradDir, 1)}°`}</p>
        <p>
          u = ⟨cos φ, sin φ⟩ = ⟨{fmt(g.u[0], 3)}, {fmt(g.u[1], 3)}⟩
        </p>
        <p style={{ color: 'var(--lib-c3)' }} className="font-semibold">
          df/ds = ∇f · u = {fmt(g.dfds, 3)}
        </p>
        <p>angle θ between ∇f and u: {g.theta === null ? '—' : `${fmt(g.theta, 1)}°`}</p>
        <p>|∇f| cos θ = {g.normCos === null ? '—' : fmt(g.normCos, 3)}</p>
        {crossing ? <p className="text-ink-muted">level curve crosses itself: no single tangent</p> : null}
        <p className="text-ink-muted">{onBoundary ? 'P is on the boundary of the plot window: positions outside it are moved to the boundary.' : 'P stays inside the plot window −3 ≤ p, q ≤ 3; positions outside it are moved to the boundary.'}</p>
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">level curves (the one through P thicker)</LegendItem>
        <LegendItem series="lib-c2">∇f at P, drawn with length |∇f|/2 (at most 3); the true length is in the readout</LegendItem>
        <LegendItem series="lib-c3">P, the direction u (length 1) and the slope in that direction</LegendItem>
        <LegendItem series="lib-c4">the tangent to the level curve at P (length 2); the small square marks the right angle</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── dispatcher ───────── */

export function Ch08Visual({ id }: { id: string }) {
  switch (id) {
    case 'f8-1':
      return <F81Fig />
    case 'f8-2':
      return <F82Fig />
    case 'f8-3':
      return <F83Fig />
    case 'i8-1':
      return <I81Fig />
    case 'f8-4':
      return <F84Fig />
    default:
      return null
  }
}
