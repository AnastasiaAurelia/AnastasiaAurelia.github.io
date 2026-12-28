import { useId, useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, ResetButton } from '@/components/long-form/chart-kit'
import { ContourLines, Scene3D, type Scene3DLabel, type Scene3DLine } from '@/components/library/surface-kit'
import { paramQuads, surfaceQuads, type Quad3 } from '@/components/library/view3d'
import { ActionButton, AngleArc, Arrow, ButtonRow, CircleHandle, DragPoint, FnPlot, LegendItem, ParamPlot, Plane, PlaneText, Poly, PolyLine, RightAngle, Ring, fmt, usePlane, type Vec2 } from '@/components/library/viz-kit'
import { Fig, LabelPick, LegendList, Lines, OnOff, Panel, PanelGrid, RangeField, SeriesDot, ToolRow } from './shared'
import { add3, faceQuad, planePatch, rightAngle3, scale3, type P3 } from './vec3'
import {
  F91_ARROW_SCALE,
  F91_LEVELS,
  F91_R,
  F92_GRAD_F,
  F92_GRAD_G,
  F92_P,
  F92_T_RANGE,
  F92_U,
  F92_V,
  F92_VIEW_DIR,
  F93_P,
  F93_VIEW_DIR,
  F94_BASE,
  F94_DTHETA,
  F94_THETA,
  I91_CANDIDATES,
  I91_DEFAULT,
  I91_LEVELS,
  PYR_BEST,
  PYR_CENTROID,
  PYR_F_RANGE,
  PYR_H,
  PYR_OPT,
  PYR_SIDES,
  PYR_VERTS,
  f91Crossings,
  f91F,
  f91Grads,
  f92Circle,
  f92Velocity,
  f93PathA,
  f93PathB,
  f93WA,
  f94Moved,
  f94Rates,
  f91f,
  i91F,
  nearestCandidate,
  pyrConstraint,
  pyrFeet,
  pyrInside,
  pyrPhi,
  pyrProject,
  pyrSideArea,
  pyrU,
  pyrZeroCount,
  reduceAngle,
  viewFromDirection,
  walk,
  wrapDeg,
  type Tri,
} from './math-ch09'

const Tag = ({ at, children, anchor = 'middle', offset = [0, 0] }: { at: Vec2; children: ReactNode; anchor?: 'start' | 'middle' | 'end'; offset?: Vec2 }) => (
  <PlaneText at={at} anchor={anchor} offset={offset} className="fill-ink-muted text-[11px]">
    {children}
  </PlaneText>
)
const RAD = Math.PI / 180

/* ───────── f9-1 ───────── */

function F91Fig() {
  const r = F91_R
  const ang = -35 * RAD
  const sc = F91_ARROW_SCALE
  const tip = (p: Vec2, g: Vec2): Vec2 => [p[0] + sc * g[0], p[1] + sc * g[1]]
  const pos = f91Grads(r, r)
  const neg = f91Grads(-r, -r)
  const crossings: Vec2[] = f91Crossings(32).flatMap((x) => [[x, 8 / x], [-x, -8 / x]] as Vec2[])
  return (
    <Fig
      id="f9-1"
      number="9.1"
      title="At the point of xy = 8 closest to the origin, the level circle of f = x² + y² touches the hyperbola and the two gradients are parallel."
      note="Grey circles are level curves of the squared distance f = x² + y²; the coloured curve is the constraint xy = 8. Shrinking the circle, the last one that still meets the hyperbola, f = 16, touches it; there ∇f and ∇g lie on the same line and ∇f = 2∇g."
    >
      <Plane x={[-8, 8]} y={[-8, 8]} tickStep={2} maxHeight={560} axisLabels={['x', 'y']} label="Level circles of f = x² + y² for f = 8, 16, 32, 50 and both branches of the hyperbola xy = 8; the circle f = 16 touches the hyperbola at (2√2, 2√2) and (−2√2, −2√2), where ∇f = ⟨4√2, 4√2⟩ and ∇g = ⟨2√2, 2√2⟩ lie on one line, ∇f = 2∇g">
        <ContourLines f={f91F} levels={[8, 32, 50]} series="lib-c1" width={1.25} cells={240} />
        <ContourLines f={f91F} levels={[16]} series="lib-c1" width={3.5} cells={240} />
        {F91_LEVELS.map((c) => (
          <Tag key={c} at={[Math.sqrt(c) * Math.cos(ang), Math.sqrt(c) * Math.sin(ang)]} anchor="start" offset={[5, 14]}>
            {`f = ${c}`}
          </Tag>
        ))}
        <ParamPlot p={(t) => [t, 8 / t]} t={[1, 8]} series="lib-c2" width={3} samples={200} />
        <ParamPlot p={(t) => [t, 8 / t]} t={[-8, -1]} series="lib-c2" width={3} samples={200} />
        <PlaneText at={[4.5, 8 / 4.5]} anchor="start" offset={[8, 20]} series="lib-c2">
          xy = 8
        </PlaneText>
        {crossings.map((c) => (
          <Ring key={`${c[0]}`} at={c} series="lib-c4" r={5} width={2} />
        ))}
        <Arrow from={[r, r]} to={tip([r, r], pos.gf)} series="lib-c1" width={5} />
        <Arrow from={[r, r]} to={tip([r, r], pos.gg)} series="lib-c2" width={2.5} />
        <Arrow from={[-r, -r]} to={tip([-r, -r], neg.gf)} series="lib-c1" width={5} />
        <Arrow from={[-r, -r]} to={tip([-r, -r], neg.gg)} series="lib-c2" width={2.5} />
        <LabelPick at={tip([r, r], pos.gf)} long="∇f = 2∇g" short="∇f" anchor="start" offset={[10, -4]} series="lib-c1" min={420} />
        <PlaneText at={tip([r, r], pos.gg)} anchor="start" offset={[12, 20]} series="lib-c2">
          ∇g
        </PlaneText>
        <SeriesDot at={[r, r]} series="lib-c3" r={5.5} />
        <SeriesDot at={[-r, -r]} series="lib-c3" r={5.5} />
        <LabelPick at={[r, r]} long="(2√2, 2√2), f = 16" short="f = 16" anchor="end" offset={[-10, -10]} series="lib-c3" min={420} />
        <LabelPick at={[-r, -r]} long="(−2√2, −2√2), f = 16" short="f = 16" anchor="start" offset={[10, 20]} series="lib-c3" min={420} />
      </Plane>
      <Lines>
        <p>
          At (2√2, 2√2) ≈ ({fmt(r, 2)}, {fmt(r, 2)}): ∇f = ⟨4√2, 4√2⟩ ≈ ⟨{fmt(pos.gf[0], 2)}, {fmt(pos.gf[1], 2)}⟩ and ∇g = ⟨y, x⟩ ≈ ⟨{fmt(pos.gg[0], 2)}, {fmt(pos.gg[1], 2)}⟩, so ∇f = 2∇g (arrows drawn at scale 0.35, lengths in proportion 2 : 1).
        </p>
        <p className="text-ink-muted">The circle f = 8 misses the hyperbola; f = 32 and f = 50 each cross it at four points (hollow rings: the four crossings of f = 32).</p>
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">level circles f = 8, 16 (thick, tangent), 32, 50 and the gradient ∇f (thick arrow)</LegendItem>
        <LegendItem series="lib-c2">the constraint xy = 8 and the gradient ∇g (thin arrow, half the length)</LegendItem>
        <LegendItem series="lib-c3">the two tangency points</LegendItem>
        <LegendItem series="lib-c4">crossings of f = 32 with the hyperbola</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── f9-2 ───────── */

function F92Fig() {
  const view = useMemo(() => viewFromDirection(F92_VIEW_DIR), [])
  const P = F92_P
  const quads = useMemo<Quad3[]>(() => {
    const sphere = paramQuads((a, e) => [3 * Math.cos(e) * Math.cos(a), 3 * Math.cos(e) * Math.sin(a), 3 * Math.sin(e)], [0, 2 * Math.PI], [-Math.PI / 2, Math.PI / 2], 28, 14).map((q) => ({ ...q, series: 'lib-c2' as const }))
    const plane = planePatch([1, 2, 2], P, 1.5, 3).map((q) => ({ ...q, series: 'lib-c4' as const }))
    return [...sphere, ...plane]
  }, [P])
  const { lines, labels } = useMemo(() => {
    const arc = (dir: P3): P3[] => Array.from({ length: 61 }, (_, i) => f92Circle(dir, F92_T_RANGE[0] + ((F92_T_RANGE[1] - F92_T_RANGE[0]) * i) / 60))
    const v1 = f92Velocity(F92_U)
    const v2 = f92Velocity(F92_V)
    // ∇f is drawn slightly to the side of ∇g so that the two parallel arrows can both be seen.
    const side = scale3([2 / Math.sqrt(5), -1 / Math.sqrt(5), 0], 0.14)
    const f0 = add3(P, side)
    const g1 = add3(P, scale3(F92_GRAD_G, 0.4))
    const f1 = add3(f0, scale3(F92_GRAD_F, 0.4))
    const L: Scene3DLine[] = [
      { pts: arc(F92_U), series: 'lib-c4', width: 2.5 },
      { pts: arc(F92_V), series: 'lib-c4', width: 2.5 },
      { pts: [P, add3(P, scale3(v1, 0.5))], series: 'lib-c4', width: 3, arrow: 'end' },
      { pts: [P, add3(P, scale3(v2, 0.5))], series: 'lib-c4', width: 3, arrow: 'end' },
      { pts: [P, g1], series: 'lib-c2', width: 3.5, arrow: 'end' },
      { pts: [f0, f1], series: 'lib-c1', width: 3.5, arrow: 'end' },
      ...[F92_GRAD_G, F92_GRAD_F].flatMap((g) => [v1, v2].map((v) => ({ pts: rightAngle3(P, g, v, 0.16), series: 'muted' as const, width: 1.25 }))),
    ]
    const Lb: Scene3DLabel[] = [
      { at: f92Circle(F92_U, 0.9), text: 'r₁(t)', series: 'lib-c4', anchor: 'start', offset: [6, 4] },
      { at: f92Circle(F92_V, 0.9), text: 'r₂(t)', series: 'lib-c4', anchor: 'start', offset: [6, 4] },
      { at: add3(P, scale3(v1, 0.5)), text: 'r₁′(0)', series: 'lib-c4', anchor: 'start', offset: [8, 4] },
      { at: add3(P, scale3(v2, 0.5)), text: 'r₂′(0)', series: 'lib-c4', anchor: 'start', offset: [8, 12] },
      { at: g1, text: '∇g', series: 'lib-c2', anchor: 'start', offset: [8, -2] },
      { at: f1, text: '∇f = ½∇g', series: 'lib-c1', anchor: 'end', offset: [-8, -4] },
      { at: P, text: 'P = (1, 2, 2), f = 9', series: 'lib-c3', anchor: 'end', offset: [-10, 18], minWidth: 420 },
      { at: add3(P, [-1.2, 1.2, 0]), text: 'level set f = 9 = tangent plane', series: 'lib-c4', anchor: 'end', offset: [-6, 4], minWidth: 420 },
    ]
    return { lines: L, labels: Lb }
  }, [P])
  return (
    <Fig
      id="f9-2"
      number="9.2"
      title="At a constrained maximum, both gradients are perpendicular to every curve in the surface, so they are parallel."
      note="Two curves on the sphere x² + y² + z² = 9 pass through the maximum point P of f = x + 2y + 2z. Their velocity vectors span the tangent plane; ∇f and ∇g are both perpendicular to it, so ∇f = λ∇g, here with λ = ½."
    >
      <Scene3D
        view={view}
        bounds={[[-3, 3], [-3, 3], [-3, 3]]}
        label="The sphere x² + y² + z² = 9 as a translucent surface with the point P = (1, 2, 2), two great circles r1(t) and r2(t) through P, their velocity vectors at P, the tangent plane x + 2y + 2z = 9 (which is also the level set f = 9) as a square patch, and the parallel gradients ∇g = (2, 4, 4) and ∇f = (1, 2, 2) perpendicular to the plane"
        quads={quads}
        quadOpacity={0.1}
        quadStroke="muted"
        lines={lines}
        dots={[{ at: P, series: 'lib-c3', r: 5.5 }]}
        labels={labels}
        maxHeight={500}
        aspectPad={30}
      />
      <LegendList>
        <LegendItem series="lib-c2">the sphere g = 9 and its gradient ∇g = ⟨2, 4, 4⟩ at P (scale 0.4)</LegendItem>
        <LegendItem series="lib-c1">∇f = ⟨1, 2, 2⟩ = ½∇g (scale 0.4, drawn slightly to the side so that the two parallel arrows are both visible)</LegendItem>
        <LegendItem series="lib-c4">two great circles through P, their velocities 3û ≈ ⟨2.68, −1.34, 0⟩ and 3v̂ ≈ ⟨0.89, 1.79, −2.24⟩ (half length) and the tangent plane square (side 3), which is also the level set f = 9</LegendItem>
        <LegendItem series="lib-c3">P = (1, 2, 2), where f = 9 is the maximum of f on the sphere; the small squares mark the right angles</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── i9-1 ───────── */

const I91_TICKS = I91_CANDIDATES

function I91Fig() {
  const [t, setT] = useState(I91_DEFAULT.t)
  const [showLevel, setShowLevel] = useState(I91_DEFAULT.level)
  const w = useMemo(() => walk(t), [t])
  const tm = wrapDeg(t)
  const heavy = useMemo(() => [w.f], [w.f])
  const reset = () => {
    setT(I91_DEFAULT.t)
    setShowLevel(I91_DEFAULT.level)
  }
  const p: Vec2 = [w.x, w.y]
  const tan: Vec2 = [-w.y, w.x]
  const note = w.gradFZero ? '∇f = 0 (an ordinary critical point of f): λ = 0' : Math.abs(tm - 180) < 1e-9 ? 'λ = 2 (local minimum on the circle, not global)' : w.parallel && w.lambda !== null && Math.abs(w.lambda - 3) < 1e-6 ? 'λ = 3 (maximum of f on the circle, f = 3.5)' : null
  return (
    <Fig
      id="i9-1"
      number="9.3"
      kind="Interactive"
      title="Walk around the unit circle and watch where ∇f and ∇g line up."
      note="The coloured circle is the constraint x² + y² = 1; the grey curves are level curves of f = x² − 2x + 3y². Moving the point changes f at the rate df/dt, which vanishes exactly where ∇f and ∇g are parallel and the level curve through the point touches the circle."
    >
      <PanelGrid cols={2}>
        <Panel title="Contour plot of f and the constraint circle (drag the point)">
          <Plane x={[-1.6, 1.6]} y={[-1.6, 1.6]} tickStep={0.5} maxHeight={460} axisLabels={['x', 'y']} label={`Level curves of f = x² − 2x + 3y² on −1.6 ≤ x, y ≤ 1.6, the unit circle x² + y² = 1, and the point (${fmt(w.x, 3)}, ${fmt(w.y, 3)}) at t = ${fmt(t, 0)} degrees with ∇f and ∇g drawn at scale 0.25`}>
            <ContourLines f={f91f} levels={I91_LEVELS} series="lib-c1" width={1} cells={150} />
            {showLevel ? <ContourLines f={f91f} levels={heavy} series="lib-c1" width={3.5} cells={170} /> : null}
            <ParamPlot p={(a) => [Math.cos(a), Math.sin(a)]} t={[0, 2 * Math.PI]} series="lib-c2" width={3} samples={180} />
            {I91_TICKS.map((c) => (
              <Ring key={c} at={[Math.cos(c * RAD), Math.sin(c * RAD)]} series="lib-c3" r={8} width={1.5} />
            ))}
            <PolyLine pts={[[p[0] - 0.3 * tan[0], p[1] - 0.3 * tan[1]], [p[0] + 0.3 * tan[0], p[1] + 0.3 * tan[1]]]} series="lib-c4" width={3} />
            {w.gradFZero ? null : <Arrow from={p} to={[p[0] + 0.25 * w.fx, p[1] + 0.25 * w.fy]} series="lib-c1" width={w.parallel ? 5 : 3} />}
            <Arrow from={p} to={[p[0] + 0.25 * w.gx, p[1] + 0.25 * w.gy]} series="lib-c2" width={w.parallel ? 2.5 : 3} />
            <CircleHandle angle={wrapDeg(t)} onChange={(d) => setT(d)} label="Point on the circle" series="lib-c3" step={1} shiftStep={15} snap={1} />
          </Plane>
        </Panel>
        <Panel title="F(t) = f(cos t, sin t)">
          <Plane x={[0, 360]} y={[-1.5, 4]} equal={false} aspect={0.75} maxHeight={300} tickStep={[60, 1]} axisLabels={['t (degrees)', 'F']} label={`The value of f along the circle against the angle t, with minimum −1 at 0 degrees, local minimum 3 at 180 degrees and maxima 3.5 at 120 and 240 degrees; the current point t = ${fmt(t, 0)} has F = ${fmt(w.f, 3)}`}>
            <FnPlot f={i91F} series="lib-c1" width={3} samples={360} />
            {I91_TICKS.map((c) => (
              <PolyLine key={c} pts={[[c, -0.2], [c, 0.2]]} series="lib-c3" width={3} />
            ))}
            {I91_TICKS.map((c) => (
              <Ring key={`r${c}`} at={[c, i91F(c)]} series="lib-c3" r={6} width={2} />
            ))}
            <SeriesDot at={[tm, w.f]} series="lib-c3" r={5.5} />
          </Plane>
        </Panel>
      </PanelGrid>
      <div className="mt-4">
        <ControlGrid max={1}>
          <RangeField name="t" message="Enter an angle in degrees" label="Angle t" value={t} min={0} max={360} step={1} unit="degrees" wrap={reduceAngle} onChange={setT} format={(v) => fmt(v, 0)} />
        </ControlGrid>
      </div>
      <ToolRow>
        <OnOff label="Show level curve through point" value={showLevel} onChange={setShowLevel} />
      </ToolRow>
      <ButtonRow label="Actions">
        <ActionButton onClick={() => setT(nearestCandidate(t))}>Snap to nearest candidate</ActionButton>
        <ResetButton onClick={reset} />
      </ButtonRow>
      <Lines>
        <p>
          point (x, y) = ({fmt(w.x, 3)}, {fmt(w.y, 3)}), f = {fmt(w.f, 3)}
        </p>
        <p>
          ∇f = ⟨{fmt(w.fx, 3)}, {fmt(w.fy, 3)}⟩, ∇g = ⟨{fmt(w.gx, 3)}, {fmt(w.gy, 3)}⟩
        </p>
        <p>
          f_x g_y − f_y g_x = {fmt(w.cross, 3)}
        </p>
        <p>df/dt = {fmt(w.dfdt, 3)} (per radian, counterclockwise)</p>
        <p className="font-semibold" style={{ color: 'var(--lib-c3)' }}>
          gradients parallel: {w.parallel ? 'yes' : 'no'}
          {w.parallel && w.lambda !== null ? `, λ = ${fmt(w.lambda, 3)}` : ''}
        </p>
        {note ? <p>{note}</p> : null}
      </Lines>
      <LegendList>
        <LegendItem series="lib-c2">the constraint circle and ∇g (scale 0.25)</LegendItem>
        <LegendItem series="lib-c1">level curves of f (the one through the point thick) and ∇f (scale 0.25)</LegendItem>
        <LegendItem series="lib-c3">the point, and the four candidates t = 0°, 120°, 180°, 240° (rings, also marked on the graph)</LegendItem>
        <LegendItem series="lib-c4">tangent direction to the circle at the point</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── i9-2 ───────── */

/** Heat map of the side area over the base triangle: cells clipped by the triangle. */
function Heat() {
  const { sx, sy } = usePlane()
  const cid = useId().replace(/:/g, '')
  const nx = 44
  const ny = 33
  const cells = useMemo(() => {
    const out: { x: number; y: number; v: number }[] = []
    for (let i = 0; i < nx; i++)
      for (let j = 0; j < ny; j++) {
        const cx = ((i + 0.5) * 4) / nx
        const cy = ((j + 0.5) * 3) / ny
        if (!pyrInside(cx, cy, 0.12)) continue
        const f = pyrSideArea(pyrU(Math.min(4, Math.max(0, cx)), Math.min(3, Math.max(0, cy))))
        out.push({ x: i, y: j, v: Math.min(1, Math.max(0, (f - PYR_F_RANGE[0]) / (PYR_F_RANGE[1] - PYR_F_RANGE[0]))) })
      }
    return out
  }, [])
  const w = sx(4 / nx) - sx(0)
  const h = sy(0) - sy(3 / ny)
  return (
    <g>
      <clipPath id={cid}>
        <polygon points={PYR_VERTS.map((v) => `${sx(v[0])},${sy(v[1])}`).join(' ')} />
      </clipPath>
      <g clipPath={`url(#${cid})`}>
        {cells.map((c) => (
          <rect key={`${c.x}-${c.y}`} x={sx((c.x * 4) / nx)} y={sy(((c.y + 1) * 3) / ny)} width={w + 0.5} height={h + 0.5} style={{ fill: 'var(--lib-c1)', fillOpacity: 0.06 + 0.7 * c.v }} />
        ))}
      </g>
    </g>
  )
}

const OUTSIDE = 'Q must lie in the base: outside it the three small triangles overlap and the constraint ½Σaᵢuᵢ = A no longer holds.'
const EDGE = 'Q on a side of the base: that face is vertical over the edge.'

function I92Fig() {
  const [q, setQ] = useState<Vec2>([...PYR_CENTROID])
  const [outside, setOutside] = useState(false)
  const [showInc, setShowInc] = useState(false)
  const move = (a: number, b: number) => {
    const pr = pyrProject(a, b)
    setOutside(!pyrInside(a, b))
    setQ(pr)
  }
  const reset = () => {
    setQ([...PYR_CENTROID])
    setOutside(false)
    setShowInc(false)
  }
  const u = useMemo(() => pyrU(q[0], q[1]), [q])
  const f = pyrSideArea(u)
  const phi = pyrPhi(u)
  const feet = useMemo(() => pyrFeet(q[0], q[1]), [q])
  const zeros = pyrZeroCount(u)
  const apex: P3 = [q[0], q[1], PYR_H]
  const quads = useMemo<Quad3[]>(() => {
    const V = PYR_VERTS.map((v) => [v[0], v[1], 0] as P3)
    const base: Quad3 = { ...faceQuad(V[0], V[1], V[2]), series: 'lib-c2' }
    const sides: Quad3[] = [0, 1, 2].map((i) => ({ ...faceQuad(V[i], V[(i + 1) % 3], apex), series: 'lib-c1' as const }))
    return [base, ...sides]
  }, [apex[0], apex[1]]) // eslint-disable-line react-hooks/exhaustive-deps
  const lines = useMemo<Scene3DLine[]>(() => {
    const V = PYR_VERTS.map((v) => [v[0], v[1], 0] as P3)
    return [
      { pts: [...V, V[0]], series: 'lib-c2', width: 2.5 },
      ...V.map((v) => ({ pts: [v, apex], series: 'lib-c1' as const, width: 1.75 })),
      { pts: [[q[0], q[1], 0], apex], series: 'lib-c4', width: 1.75, dashed: true },
    ]
  }, [apex[0], apex[1]]) // eslint-disable-line react-hooks/exhaustive-deps
  const names = ['u₁', 'u₂', 'u₃']
  return (
    <Fig
      id="i9-2"
      number="9.4"
      kind="Interactive"
      title="Place the apex of a golden pyramid and minimize its side area."
      note="Left: the 3-4-5 base seen from above, with the foot Q of the apex and its distances u₁, u₂, u₃ to the sides; shading shows the total side area. Right: the pyramid of height 4. The area is smallest, 6√17 ≈ 24.739, when Q is the incentre (1, 1), where the three distances are equal."
    >
      <PanelGrid cols={2}>
        <Panel title="Base seen from above (drag Q); darker = larger side area">
          <Plane x={[-0.4, 4.4]} y={[-0.4, 3.4]} tickStep={1} maxHeight={420} axisLabels={['x', 'y']} label={`The 3-4-5 base triangle with vertices (0, 0), (4, 0), (0, 3), shaded by the total side area, the foot Q = (${fmt(q[0], 2)}, ${fmt(q[1], 2)}) of the apex and its distances u1 = ${fmt(u[0], 3)}, u2 = ${fmt(u[1], 3)}, u3 = ${fmt(u[2], 3)} to the three sides`}>
            <Heat />
            <Poly pts={PYR_VERTS} series="lib-c2" opacity={0} width={3} />
            {showInc ? (
              <>
                <ParamPlot p={(a) => [1 + Math.cos(a), 1 + Math.sin(a)]} t={[0, 2 * Math.PI]} series="lib-c4" width={2} dashed samples={120} />
                <Ring at={PYR_OPT} series="lib-c3" r={7} width={2.5} />
              </>
            ) : null}
            {feet.map((ft, i) => (
              <g key={names[i]}>
                <PolyLine pts={[q, ft]} series="lib-c4" width={2.25} />
                <PlaneText at={[(q[0] + ft[0]) / 2, (q[1] + ft[1]) / 2]} anchor="middle" offset={[i === 1 ? -12 : i === 0 ? 10 : 14, i === 0 ? 14 : -4]} series="lib-c4">
                  {names[i]}
                </PlaneText>
              </g>
            ))}
            <DragPoint at={q} onChange={(p) => move(p[0], p[1])} label="Foot Q of the apex" series="lib-c3" snap={0.01} step={0.01} shiftFactor={10} />
          </Plane>
        </Panel>
        <Panel title="The pyramid, height 4">
          <Scene3D view={[-37.5, 28]} bounds={[[0, 4], [0, 3], [0, PYR_H]]} label={`The pyramid with the 3-4-5 base and apex (${fmt(q[0], 2)}, ${fmt(q[1], 2)}, 4); total side area ${fmt(f, 3)}`} quads={quads} quadOpacity={0.3} quadStroke="muted" lines={lines} dots={[{ at: apex, series: 'lib-c3', r: 5 }, { at: [q[0], q[1], 0], series: 'lib-c3', r: 4, open: true }]} maxHeight={400} />
        </Panel>
      </PanelGrid>
      <div className="mt-4">
        <ControlGrid max={2}>
          <RangeField name="q₁" message="Enter a number between 0 and 4" label="q₁" value={q[0]} min={0} max={4} step={0.01} wrap={(v) => Math.min(4, Math.max(0, v))} wrapNote={OUTSIDE} onChange={(v) => move(v, q[1])} format={(v) => fmt(v, 2)} />
          <RangeField name="q₂" message="Enter a number between 0 and 3" label="q₂" value={q[1]} min={0} max={3} step={0.01} wrap={(v) => Math.min(3, Math.max(0, v))} wrapNote={OUTSIDE} onChange={(v) => move(q[0], v)} format={(v) => fmt(v, 2)} />
        </ControlGrid>
      </div>
      <ToolRow>
        <OnOff label="Show incentre and inscribed circle" value={showInc} onChange={setShowInc} />
      </ToolRow>
      <ButtonRow label="Actions">
        <ActionButton onClick={() => move(PYR_OPT[0], PYR_OPT[1])}>Move to incentre</ActionButton>
        <ResetButton onClick={reset} />
      </ButtonRow>
      <Lines>
        <p>
          u₁ = {fmt(u[0], 3)}, u₂ = {fmt(u[1], 3)}, u₃ = {fmt(u[2], 3)}
        </p>
        <p>
          constraint ½(a₁u₁ + a₂u₂ + a₃u₃) = ½({PYR_SIDES[0]}u₁ + {PYR_SIDES[1]}u₂ + {PYR_SIDES[2]}u₃) = {fmt(pyrConstraint(u), 3)}
        </p>
        <p className="font-semibold" style={{ color: 'var(--lib-c1)' }}>
          side area f = {fmt(f, 3)}
        </p>
        <p>
          φᵢ = uᵢ/√(uᵢ² + 16): φ₁ = {fmt(phi[0], 3)}, φ₂ = {fmt(phi[1], 3)}, φ₃ = {fmt(phi[2], 3)}
        </p>
        <p>
          f − 6√17 = {fmt(f - PYR_BEST, 4)} (6√17 ≈ {fmt(PYR_BEST, 3)})
        </p>
        {outside ? <p className="text-accent">{OUTSIDE}</p> : null}
        {!outside && zeros > 0 ? <p className="text-ink-muted">{EDGE}</p> : null}
      </Lines>
      <LegendList>
        <LegendItem series="lib-c2">the base triangle (sides a₁ = 4, a₂ = 3, a₃ = 5)</LegendItem>
        <LegendItem series="lib-c1">heat map of the side area (24.74 to 26.50) and the side faces of the pyramid</LegendItem>
        <LegendItem series="lib-c3">the foot Q (draggable), and the incentre (1, 1) when shown</LegendItem>
        <LegendItem series="lib-c4">perpendiculars u₁, u₂, u₃ to the sides; the inscribed circle (radius 1, dashed) when shown</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── f9-3 ───────── */

function F93Fig() {
  const view = useMemo(() => viewFromDirection(F93_VIEW_DIR), [])
  const quads = useMemo<Quad3[]>(() => surfaceQuads((x, y) => x * x + y * y, [-1.8, 1.8], [-1.8, 1.8], 28, [0, 3.2]).map((qd) => ({ ...qd, series: 'lib-c2' as const })), [])
  const { lines, labels } = useMemo(() => {
    const A: P3[] = Array.from({ length: 29 }, (_, i) => f93PathA((1.4 * i) / 28))
    const B: P3[] = Array.from({ length: 41 }, (_, i) => f93PathB(Math.PI / 2 - ((Math.PI / 2) * i) / 40))
    const R = Math.sqrt(6)
    const wire: Scene3DLine[] = []
    for (let k = 0; k < 12; k++) {
      const az = (k * Math.PI) / 6
      wire.push({ pts: Array.from({ length: 25 }, (_, i) => { const e = (Math.PI / 2) * (i / 24); return [R * Math.cos(e) * Math.cos(az), R * Math.cos(e) * Math.sin(az), R * Math.sin(e)] as P3 }), series: 'lib-c1', width: 0.75, opacity: 0.25 })
    }
    for (const e of [0, 0.4, 0.8, 1.2]) {
      wire.push({ pts: Array.from({ length: 49 }, (_, i) => { const az = (2 * Math.PI * i) / 48; return [R * Math.cos(e) * Math.cos(az), R * Math.cos(e) * Math.sin(az), R * Math.sin(e)] as P3 }), series: 'lib-c1', width: 0.75, opacity: 0.25 })
    }
    const L: Scene3DLine[] = [...wire, { pts: A, series: 'lib-c4', width: 3, arrow: 'end' }, { pts: B, series: 'lib-c1', width: 3, arrow: 'end' }]
    const Lb: Scene3DLabel[] = [
      { at: A[A.length - 1], text: 'y = 1 held fixed: (∂w/∂x)_y = 10', series: 'lib-c4', anchor: 'end', offset: [-8, -8] },
      { at: B[B.length - 1], text: 'z = 2 held fixed: (∂w/∂x)_z = 0', series: 'lib-c1', anchor: 'start', offset: [10, 14] },
      { at: F93_P, text: 'P = (1, 1, 2)', series: 'lib-c3', anchor: 'start', offset: [10, 20] },
      { at: [R * Math.cos(0.6), 0, R * Math.sin(0.6)] as P3, text: 'w = 6', series: 'lib-c1', anchor: 'end', offset: [-6, -4] },
      { at: [0, 0, 0], text: 'origin', series: 'muted', anchor: 'end', offset: [-8, 14] },
    ]
    return { lines: L, labels: Lb }
  }, [])
  return (
    <Fig
      id="f9-3"
      number="9.5"
      title='On the paraboloid z = x² + y², "∂w/∂x" depends on whether y or z is held fixed.'
      note="Both coloured paths lie on the paraboloid z = x² + y² and pass through P with x increasing. Holding y fixed, the point climbs away from the origin and w grows at rate 10; holding z fixed, it moves on a circle that lies on the sphere w = 6, so w does not change."
    >
      <Scene3D
        view={view}
        bounds={[[-2.45, 2.45], [-2.45, 2.45], [0, 3.2]]}
        label="The paraboloid z = x² + y² (translucent) with the point P = (1, 1, 2) and two paths through it with x increasing: the path in the plane y = 1 (y held fixed), along which w = x² + y² + z² grows at rate 10, and the horizontal circle z = 2 (z held fixed), which lies on the sphere w = 6 so that w is constant; the sphere is shown as a faint wireframe"
        quads={quads}
        quadOpacity={0.14}
        quadStroke="muted"
        lines={lines}
        dots={[{ at: F93_P, series: 'lib-c3', r: 5.5 }, { at: [0, 0, 0], series: 'lib-ink', r: 3.5 }]}
        labels={labels}
        maxHeight={500}
        aspectPad={30}
      />
      <Lines>
        <p>
          w at P = 1 + 1 + 4 = 6. Along y = 1: w(s) = s² + 1 + (s² + 1)², so w(1) = {fmt(f93WA(1), 0)}, w(1.2) = {fmt(f93WA(1.2), 4)} and dw/ds = 10 at s = 1. Along z = 2: w = 6 constant.
        </p>
        <p className="text-ink-muted">Tangent directions at P: ⟨1, 0, 2⟩ along the path y = 1; ⟨−1, 1, 0⟩ along the circle (x increases as the angle decreases).</p>
      </Lines>
      <LegendList>
        <LegendItem series="lib-c2">the paraboloid z = x² + y² for x² + y² ≤ 3.2</LegendItem>
        <LegendItem series="lib-c4">path A: y = 1 held fixed, (s, 1, s² + 1), 0 ≤ s ≤ 1.4</LegendItem>
        <LegendItem series="lib-c1">path B: z = 2 held fixed, the circle of radius √2, and the faint upper half of the sphere w = 6</LegendItem>
        <LegendItem series="lib-c3">P = (1, 1, 2); the origin is marked</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── f9-4 ───────── */

function TriPanel({ panel, title, held, label }: { panel: 1 | 2 | 3; title: string; held: string; label: string }) {
  const moved = useMemo(() => f94Moved(panel), [panel])
  const rates = f94Rates(2, 2 * Math.SQRT2, F94_THETA)
  const rate = rates[panel - 1]
  const tri = (t: Tri) => [t.O, t.C, t.B] as Vec2[]
  const closed = (t: Tri) => [t.O, t.C, t.B, t.O] as Vec2[]
  const rightC = panel !== 1
  const Bn = moved.B
  const m: Vec2 = [Bn[0] / 2, Bn[1] / 2]
  const thales = (phiDeg: number): Vec2 => [m[0] + Math.SQRT2 * Math.cos(phiDeg * RAD), m[1] + Math.SQRT2 * Math.sin(phiDeg * RAD)]
  const hold = (a: Vec2, b: Vec2) => <PolyLine pts={[a, b]} series="lib-c2" width={5} />
  return (
    <Panel
      title={title}
      footer={
        <>
          θ → θ + {F94_DTHETA}°: area 2 → {fmt(moved.area, 3)}
          <br />
          <span className="font-semibold" style={{ color: 'var(--lib-c3)' }}>
            {label}
          </span>
        </>
      }
    >
      <Plane x={[-0.4, 3.1]} y={[-0.45, 3.3]} tickStep={1} maxHeight={340} label={`Right triangle with vertices (0, 0), (2, 0), (2, 2) and angle 45 degrees at the origin, drawn solid, and the triangle after the angle is increased by ${F94_DTHETA} degrees, drawn dashed, while ${held}; area ${fmt(moved.area, 3)} afterwards, rate ${rate}`}>
        {panel === 3 ? <ParamPlot p={thales} t={[-125, 55]} series="lib-c4" width={1.25} samples={60} dashed /> : null}
        <Poly pts={tri(F94_BASE)} series="lib-c1" opacity={0.14} width={2.25} />
        <PolyLine pts={closed(moved)} series="lib-c4" width={2.25} dashed />
        {panel === 1 ? (
          <>
            {hold(F94_BASE.O, F94_BASE.C)}
            {hold(F94_BASE.O, F94_BASE.B)}
          </>
        ) : panel === 2 ? (
          hold(F94_BASE.O, F94_BASE.C)
        ) : (
          hold(F94_BASE.O, F94_BASE.B)
        )}
        <AngleArc from={0} sweep={F94_THETA * RAD} r={0.55} series="lib-c1" width={2} arrow={false} />
        <AngleArc from={0} sweep={(F94_THETA + F94_DTHETA) * RAD} r={0.8} series="lib-c4" width={2} arrow={false} />
        <Tag at={[0.62 * Math.cos(0.4), 0.62 * Math.sin(0.4)]} anchor="start" offset={[2, 0]}>
          θ
        </Tag>
        <Tag at={[0.88 * Math.cos(1.05), 0.88 * Math.sin(1.05)]} anchor="end" offset={[-4, -2]}>
          θ + Δθ
        </Tag>
        <RightAngle at={F94_BASE.C} a={[-1, 0]} b={[0, 1]} size={0.16} />
        {rightC ? <RightAngle at={moved.C} a={[-1, 0]} b={[0, 1]} size={0.16} /> : null}
        <PlaneText at={panel === 3 ? [Bn[0] / 2, Bn[1] / 2] : [1, 0]} anchor={panel === 3 ? 'end' : 'middle'} offset={panel === 3 ? [-14, -4] : [0, 24]} series="lib-c2">
          {held === 'a and b stay fixed' ? 'held fixed: a and b' : panel === 2 ? 'held fixed: a' : 'held fixed: b'}
        </PlaneText>
        <SeriesDot at={Bn} series="lib-c3" r={4} />
      </Plane>
    </Panel>
  )
}

function F94Fig() {
  return (
    <Fig
      id="f9-4"
      number="9.6"
      title="Three ways to increase the angle of a right triangle give three different rates of change of its area."
      note="Each panel increases θ by 10° while holding something different fixed: both sides (the triangle stops being right-angled), the adjacent side a, or the hypotenuse b. The three rates of change of the area at 45° are 2, 4 and 0."
    >
      <PanelGrid cols={3}>
        <TriPanel panel={1} title="a and b fixed" held="a and b stay fixed" label="rate 2 (area 2.317; the triangle is no longer right-angled)" />
        <TriPanel panel={2} title="a fixed, right angle kept" held="a stays fixed and the right angle is kept" label="rate 4 (area 2.856)" />
        <TriPanel panel={3} title="b fixed, right angle kept" held="b stays fixed and the right angle is kept" label="rate 0 (area 1.879; the area is maximal at 45°)" />
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">the original triangle: O = (0, 0), C = (2, 0), B = (2, 2); a = OC = 2, b = OB = 2√2, area 2</LegendItem>
        <LegendItem series="lib-c4">the triangle after θ + 10° (dashed), and in the right panel the Thales semicircle on the new OB</LegendItem>
        <LegendItem series="lib-c2">the side held fixed (thick)</LegendItem>
        <LegendItem series="lib-c3">the new far vertex and the rate of change of the area at 45° per radian</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── dispatcher ───────── */

export function Ch09Visual({ id }: { id: string }) {
  switch (id) {
    case 'f9-1':
      return <F91Fig />
    case 'f9-2':
      return <F92Fig />
    case 'i9-1':
      return <I91Fig />
    case 'i9-2':
      return <I92Fig />
    case 'f9-3':
      return <F93Fig />
    case 'f9-4':
      return <F94Fig />
    default:
      return null
  }
}
