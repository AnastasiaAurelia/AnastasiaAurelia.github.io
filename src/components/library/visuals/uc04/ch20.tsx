import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, ResetButton } from '@/components/long-form/chart-kit'
import type { Scene3DLabel, Scene3DLine } from '@/components/library/surface-kit'
import { paramQuads } from '@/components/library/view3d'
import { InlineMath } from '@/components/portable-text/math'
import { ActionButton, AngleArc, Arrow, ButtonRow, Dot, LegendItem, ParamPlot, Plane, Poly, PolyLine, PlaneText, Segment, fmt, type Vec2 } from '@/components/library/viz-kit'
import { Heads, circlePts } from './field-kit'
import { Fig, LegendList, Lines, PlayButton, Panel, PanelGrid, RangeField, SeriesDot, usePlayer } from './shared'
import { ScenePanel, heads3, normalArrow, type Box3 } from './scene3'
import { arrow3, curve, cyl, discPatch, lineOf, revolvedGraph, sph, spherePatch, tint, type P3, type Quad3 } from './solid3'
import { add3, axes3, scale3 } from './vec3'
import {
  BODY,
  F202,
  F203,
  I201_DEFAULT,
  I201_LIMITS,
  I202_DEFAULT,
  I202_LIMITS,
  RAY_ANGLES,
  arcSweep,
  cleanZero,
  faraday,
  gaussFlux,
  lobedRadius,
  rayThroughSquare,
  rescaleTime,
  secPhi,
  statusOf,
  timeMaxMs,
  timeStepMs,
  torques,
} from './math-ch20'

const PI = Math.PI
const O3: P3 = [0, 0, 0]
const f3 = (v: number) => fmt(cleanZero(v, 3), 3)
const f4 = (v: number) => fmt(cleanZero(v, 4), 4)

/* ───────── f20-1 ───────── */

const VIEW_20: [number, number] = [45, 28]

function Statement({ children }: { children: string }) {
  return (
    <p className="mt-1 overflow-x-auto text-sm text-ink">
      <InlineMath latex={children} />
    </p>
  )
}

function F201Fig() {
  const disc = useMemo(() => circlePts([0, 0], 1, 72), [])
  const edge = (t: number): Vec2 => [Math.cos(t), Math.sin(t)]
  const hemi = useMemo(() => {
    const rim = (t: number): P3 => cyl(1, t, 0)
    const lines: Scene3DLine[] = [lineOf(curve(rim, 0, 2 * PI, 60), 'lib-c4', 4.5), ...heads3(rim, [0, PI / 2, PI, (3 * PI) / 2], 'lib-c4'), normalArrow([0, 0, 1], [0, 0, 1]), normalArrow([0.707, 0, 0.707], [1, 0, 1])]
    return { quads: tint(spherePatch(1, [0, PI / 2], [0, 2 * PI], 6, 24), 'lib-c1', 0.3), lines }
  }, [])
  const ball = useMemo(() => {
    // the octant x > 0, y < 0, z > 0 (facing the viewer) is cut away; its three flat faces show the inside
    const q = (f: (r: number, t: number) => P3, t: [number, number]) => paramQuads(f, [0, 1], t, 3, 6)
    const quads: Quad3[] = [
      ...tint(spherePatch(1, [0, PI], [0, 1.5 * PI], 8, 18), 'lib-c1', 0.3),
      ...tint(spherePatch(1, [PI / 2, PI], [1.5 * PI, 2 * PI], 4, 6), 'lib-c1', 0.3),
      ...tint(q((r, t) => cyl(r, t, 0), [-PI / 2, 0]), 'lib-c2', 0.35),
      ...tint(q((r, t) => [r * Math.cos(t), 0, r * Math.sin(t)], [0, PI / 2]), 'lib-c2', 0.35),
      ...tint(q((r, t) => [0, -r * Math.cos(t), r * Math.sin(t)], [0, PI / 2]), 'lib-c2', 0.35),
    ]
    const pts: P3[] = [[0, 0, 1], [0.707, 0.707, 0], [-0.707, 0.707, 0], [0, 0, -1]]
    return { quads, lines: pts.map((p) => normalArrow(p, p)) }
  }, [])
  const dimTag = (t: string) => <span className="text-ink-muted">{t}</span>
  const cell = (n: number, title: string, tag: string, body: ReactNode, statement: string) => (
    <Panel
      key={n}
      title={`${n}. ${title}`}
      footer={
        <>
          {dimTag(tag)}
          <Statement>{statement}</Statement>
        </>
      }
    >
      {body}
    </Panel>
  )
  return (
    <Fig
      id="f20-1"
      number="20.5"
      title="The family of integral theorems: the integral of a derivative over a region equals an integral over its boundary."
      note="Each panel shows a region and its boundary. The left side of each theorem is the integral of a derivative (f′, gradient, curl, divergence) over the region, the right side is an integral of the undifferentiated quantity over the boundary. Green's theorem is Stokes' theorem in the plane, and Green's flux form is the divergence theorem in the plane."
    >
      <PanelGrid cols={3}>
        {cell(
          1,
          'fundamental theorem of calculus',
          'region dim 1, boundary dim 0',
          <Plane x={[0, 5]} y={[-1, 1]} equal={false} aspect={0.4} maxHeight={150} bare label="The interval from a = 1 to b = 4 on a number line, drawn as a thick band. Its boundary is two points: b, at 4, with the label plus f of b, and a, at 1, with the label minus f of a. Inside the interval sits the derivative f prime.">
            <PolyLine pts={[[1, 0], [4, 0]]} series="lib-c1" width={12} opacity={0.3} />
            <Arrow from={[1.2, 0.0]} to={[3.8, 0.0]} series="lib-c4" width={2.5} />
            <SeriesDot at={[1, 0]} series="lib-c4" r={6} />
            <SeriesDot at={[4, 0]} series="lib-c4" r={6} />
            <PlaneText at={[1, 0]} anchor="middle" offset={[0, 28]} series="lib-c3">−f(a)</PlaneText>
            <PlaneText at={[4, 0]} anchor="middle" offset={[0, 28]} series="lib-c3">+f(b)</PlaneText>
            <PlaneText at={[2.5, 0]} anchor="middle" offset={[0, -16]} series="lib-c2">f′</PlaneText>
          </Plane>,
          '\\int_a^b f^{\\prime}\\,dx = f(b) - f(a)',
        )}
        {cell(
          2,
          'line integral of a gradient',
          'curve, boundary 2 points',
          <Plane x={[-0.4, 3.6]} y={[-0.4, 2.6]} aspect={0.7} maxHeight={220} bare label="The curve y = (2/9) x² from P0 = (0, 0) to P1 = (3, 2) in the xy-plane, drawn thick with an arrow along it. Its boundary is the two end points: P1 with the label plus f of P1 and P0 with the label minus f of P0. Along the curve the gradient of f is integrated.">
            <ParamPlot p={(x) => [x, (2 / 9) * x * x]} t={[0, 3]} series="lib-c1" width={9} />
            <Heads p={(x) => [x, (2 / 9) * x * x]} ts={[1.5]} dt={0.12} series="lib-c4" />
            <ParamPlot p={(x) => [x, (2 / 9) * x * x]} t={[0, 3]} series="lib-c4" width={2} />
            <SeriesDot at={[0, 0]} series="lib-c4" r={6} />
            <SeriesDot at={[3, 2]} series="lib-c4" r={6} />
            <PlaneText at={[0, 0]} anchor="start" offset={[10, -10]} series="lib-c3">−f(P₀)</PlaneText>
            <PlaneText at={[3, 2]} anchor="end" offset={[-10, -10]} series="lib-c3">+f(P₁)</PlaneText>
            <PlaneText at={[1.2, 0.8]} anchor="end" offset={[-8, -8]} series="lib-c2">∇f</PlaneText>
          </Plane>,
          '\\int_C \\nabla f\\cdot d\\mathbf{r} = f(P_1) - f(P_0)',
        )}
        {cell(
          3,
          "Green's theorem, work form",
          'region dim 2, boundary dim 1',
          <Plane x={[-1.5, 1.5]} y={[-1.5, 1.5]} maxHeight={220} bare label="The unit disc, shaded, with its boundary circle thick and directed counterclockwise. Inside the disc the derivative curl-z equals N sub x minus M sub y.">
            <Poly pts={disc} series="lib-c1" opacity={0.3} width={0} />
            <PolyLine pts={disc} series="lib-c4" width={4} />
            <Heads p={edge} ts={[0.4, PI / 2 + 0.4, PI + 0.4, 1.5 * PI + 0.4]} dt={0.1} series="lib-c4" width={4} />
            <PlaneText at={[0, 0]} anchor="middle" offset={[0, 4]} series="lib-c2">curl_z = N_x − M_y</PlaneText>
          </Plane>,
          '\\oint_C M\\,dx + N\\,dy = \\iint_R (N_x - M_y)\\,dA',
        )}
        {cell(
          4,
          "Green's theorem, flux form",
          'region dim 2, boundary dim 1',
          <Plane x={[-1.5, 1.5]} y={[-1.5, 1.5]} maxHeight={220} bare label="The unit disc, shaded, with its boundary circle thick. Outward normals of length 0.3 are drawn at the angles 0, 90, 180 and 270 degrees. Inside the disc the derivative divergence equals P sub x plus Q sub y.">
            <Poly pts={disc} series="lib-c1" opacity={0.3} width={0} />
            <PolyLine pts={disc} series="lib-c4" width={4} />
            {[0, 1, 2, 3].map((k) => {
              const t = (k * PI) / 2
              return <Arrow key={k} from={edge(t)} to={[1.3 * Math.cos(t), 1.3 * Math.sin(t)]} series="lib-ink" width={2.5} />
            })}
            <PlaneText at={[0, 0]} anchor="middle" offset={[0, 4]} series="lib-c2">div F = P_x + Q_y</PlaneText>
          </Plane>,
          '\\oint_C \\mathbf{F}\\cdot\\mathbf{n}\\,ds = \\iint_R (P_x + Q_y)\\,dA',
        )}
        {cell(
          5,
          "Stokes' theorem",
          'surface dim 2, boundary dim 1',
          <ScenePanel label="The upper unit hemisphere z ≥ 0 seen from the direction (2, −2, 1.5), with its boundary circle z = 0 thick and counterclockwise seen from above, and outward normals at (0, 0, 1) and (0.707, 0, 0.707). On the surface the derivative curl F dot n is integrated." bounds={[[-1.3, 1.3], [-1.3, 1.3], [-0.2, 1.5]]} quads={hemi.quads} lines={hemi.lines} labels={[{ at: [0, 0, 0.7], text: 'curl F · n', series: 'lib-c2', anchor: 'middle', offset: [-26, -6] }]} view={VIEW_20} max={230} pad={20} />,
          '\\oint_C \\mathbf{F}\\cdot d\\mathbf{r} = \\iint_S \\operatorname{curl}\\mathbf{F}\\cdot\\mathbf{n}\\,dS',
        )}
        {cell(
          6,
          'divergence theorem',
          'solid dim 3, boundary dim 2',
          <ScenePanel label="The unit ball drawn as a sphere with outward normals at four points and a cut-away octant, in the near corner, whose three flat faces show the shaded inside. In the solid the derivative div F is integrated." bounds={[[-1.3, 1.3], [-1.3, 1.3], [-1.3, 1.3]]} quads={ball.quads} lines={ball.lines} labels={[{ at: [0, 0, 0], text: 'div F', series: 'lib-c2', anchor: 'middle', offset: [0, 14] }]} view={VIEW_20} max={230} pad={20} />,
          '\\iint_S \\mathbf{F}\\cdot\\mathbf{n}\\,dS = \\iiint_D \\operatorname{div}\\mathbf{F}\\,dV',
        )}
      </PanelGrid>
      <LegendList>
        <li><span className="text-ink-muted">Special cases (dashed arrows in the textbook figure): </span></li>
        <li>panel 5 ⇢ panel 3: Green is Stokes in the plane</li>
        <li>panel 6 ⇢ panel 4: Green flux is the divergence theorem in the plane</li>
        <li>panel 2 ⇢ panel 1: dimension 1</li>
        <LegendItem series="lib-c1">the region (interval, curve, disc, surface, solid)</LegendItem>
        <LegendItem series="lib-c4">its boundary, with orientation</LegendItem>
        <LegendItem series="lib-c2">the derivative inside (f′, ∇f, curl, div)</LegendItem>
        <LegendItem series="lib-c3">the boundary values</LegendItem>
        <LegendItem series="lib-ink">outward normals</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── f20-2 ───────── */

const B202: Box3 = [[-1.2, 1.2], [-1.2, 1.2], [0, 1.2]]

function F202Fig() {
  const base = useMemo(() => {
    const quads: Quad3[] = [...tint(revolvedGraph((r) => r, 1, 5, 36), 'lib-c1', 0.3), ...tint(discPatch(1, 0, 3, 36), 'lib-c2', 0.25)]
    const lines: Scene3DLine[] = [...axes3([[0, 1.2], [0, 1.2], [0, 1.2]]).lines.map((l) => ({ ...l, opacity: 0.6 })), lineOf(curve((t) => cyl(1, t, 1), 0, 2 * PI, 72), 'lib-c4', 3.5)]
    for (let k = 0; k < 8; k++) lines.push(lineOf([O3, cyl(1, (k * PI) / 4, 1)], 'lib-c1', 1.25, { opacity: 0.8 }))
    return { quads, lines }
  }, [])
  const a = useMemo(() => {
    const { x, y } = F202.point
    const z0 = Math.sqrt(x * x + y * y)
    return { lines: [...base.lines, lineOf([[x, y, 0], [x, y, z0]], 'muted', 1.25, { dashed: true }), lineOf([[x, y, z0], [x, y, 1]], 'lib-c3', 4.5)], dots: [{ at: [x, y, z0] as P3, series: 'lib-c3' as const, r: 4.5 }, { at: [x, y, 1] as P3, series: 'lib-c3' as const, r: 4.5 }] }
  }, [base])
  const b = useMemo(() => {
    const r0 = F202.polar.r
    const t0 = (F202.polar.thetaDeg * PI) / 180
    const lines: Scene3DLine[] = [...base.lines]
    for (const r of [0.25, 0.5, 0.75, 1]) lines.push(lineOf(curve((t) => cyl(r, t, 0), 0, 2 * PI, 48), 'muted', 0.8, { opacity: 0.7 }))
    for (let k = 0; k < 8; k++) lines.push(lineOf([O3, cyl(1, (k * PI) / 4, 0)], 'muted', 0.8, { opacity: 0.7 }))
    lines.push(lineOf([cyl(r0, t0, 0), cyl(r0, t0, r0)], 'muted', 1.25, { dashed: true }), lineOf([cyl(r0, t0, r0), cyl(r0, t0, 1)], 'lib-c3', 4.5))
    return { lines, dots: [{ at: cyl(r0, t0, r0), series: 'lib-c3' as const, r: 4.5 }, { at: cyl(r0, t0, 1), series: 'lib-c3' as const, r: 4.5 }] }
  }, [base])
  const c = useMemo(() => {
    const th = (30 * PI) / 180
    const lines: Scene3DLine[] = [...base.lines]
    for (let k = 0; k < 8; k++) lines.push(lineOf([O3, sph(Math.SQRT2, PI / 4, (k * PI) / 4)], 'lib-c1', 1.25, { dashed: true }))
    const dots: { at: P3; series: 'lib-c3'; r: number }[] = []
    for (const phiDeg of F202.phiDeg) {
      const end = sph(secPhi(phiDeg), (phiDeg * PI) / 180, th)
      lines.push(lineOf([O3, end], 'lib-c3', 4))
      dots.push({ at: end, series: 'lib-c3', r: 4.5 })
    }
    return { lines, dots }
  }, [base])
  const labels: Scene3DLabel[] = [
    { at: [1.2, 0, 0], text: 'x', series: 'muted', offset: [6, 14] },
    { at: [0, 1.2, 0], text: 'y', series: 'muted', offset: [6, 4] },
    { at: [0, 0, 1.2], text: 'z', series: 'muted', offset: [8, 4] },
  ]
  const footer = (text: string, extra?: string) => (
    <>
      <Statement>{text}</Statement>
      {extra ? <Statement>{extra}</Statement> : null}
      <p className="mt-1 font-semibold text-ink">{F202.footer}</p>
    </>
  )
  return (
    <Fig
      id="f20-2"
      number="20.4"
      title="One solid, three coordinate systems: the region above the cone z = √(x² + y²) and below the plane z = 1."
      note="In (a) and (b) every vertical line over the disc enters the solid on the cone and leaves through the plane; (a) uses x and y, (b) uses r and θ, which makes the disc easy. In (c) the slicing is by rays from the origin and the plane becomes the bound ρ = sec φ. The three integrals all equal π/3."
    >
      <PanelGrid cols={3}>
        <Panel title="(a) rectangular" footer={footer('z \\text{ from } (x^2 + y^2)^{1/2} \\text{ to } 1')}>
          <ScenePanel label="Panel (a), rectangular: the solid above the cone z = √(x² + y²) and below the plane z = 1, with the unit disc in the xy-plane as its shadow. One vertical segment over the point (0.5, 0.3) runs from z = 0.583 on the cone to z = 1 on the plane." bounds={B202} quads={base.quads} lines={a.lines} dots={a.dots} labels={labels} max={260} />
        </Panel>
        <Panel title="(b) cylindrical" footer={footer('z \\text{ from } r \\text{ to } 1,\\ \\text{then } r\\,dr\\,d\\theta', 'V = 2\\pi\\left(\\tfrac12 - \\tfrac13\\right) = \\tfrac{\\pi}{3}')}>
          <ScenePanel label="Panel (b), cylindrical: the same solid with a polar grid, r = 0.25, 0.5, 0.75, 1 and θ every 45 degrees, on the shadow disc. One vertical segment over (r, θ) = (0.6, 30°) runs from z = 0.6 on the cone to z = 1 on the plane." bounds={B202} quads={base.quads} lines={b.lines} dots={b.dots} labels={labels} max={260} />
        </Panel>
        <Panel title="(c) spherical" footer={footer('\\rho \\text{ from } 0 \\text{ to } \\sec\\phi,\\ \\ \\phi \\text{ from } 0 \\text{ to } \\pi/4', 'V = \\tfrac{2\\pi}{3}\\left(1 - \\tfrac12\\right) = \\tfrac{\\pi}{3}')}>
          <ScenePanel label="Panel (c), spherical: three rays from the origin at θ = 30° and φ = 0, 20 and 40 degrees, ending on the plane z = 1 at ρ = sec φ = 1, 1.064 and 1.305. The cone φ = 45° is drawn dashed." bounds={B202} quads={base.quads} lines={c.lines} dots={c.dots} labels={labels} max={260} />
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">the solid: cone wall z = √(x² + y²); the top is the unit disc at z = 1 (outlined in c4)</LegendItem>
        <LegendItem series="lib-c2">the shadow: the unit disc in the xy-plane</LegendItem>
        <LegendItem series="lib-c3">the slice: (a) vertical segment over (0.5, 0.3), z from 0.583 to 1; (b) over (r, θ) = (0.6, 30°), z from 0.6 to 1; (c) rays at φ = 0°, 20°, 40° with ρ = sec φ = 1, 1.064, 1.305</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── f20-3 ───────── */

const GX: [number, number] = [-3.5, 3.5]

function Rays() {
  return (
    <g>
      {RAY_ANGLES.map((deg) => {
        const t = (deg * PI) / 180
        const c = Math.cos(t)
        const s = Math.sin(t)
        return (
          <g key={deg}>
            <Segment a={[0, 0]} b={[F203.rayLength * c, F203.rayLength * s]} className="stroke-ink-muted" width={1} />
            <Arrow from={[(F203.headAt - 0.2) * c, (F203.headAt - 0.2) * s]} to={[F203.headAt * c, F203.headAt * s]} muted width={1.5} />
          </g>
        )
      })}
    </g>
  )
}

function F203Fig() {
  const flux = gaussFlux()
  const text = `${fmt(flux, 1)} V m`
  const circle = useMemo(() => circlePts([0, 0], 3, 120), [])
  const square: Vec2[] = [[-1, -1], [1, -1], [1, 1], [-1, 1], [-1, -1]]
  const lobed = useMemo(() => Array.from({ length: 181 }, (_, i) => {
    const t = (i * 2 * PI) / 180
    return [lobedRadius(t) * Math.cos(t), lobedRadius(t) * Math.sin(t)] as Vec2
  }), [])
  const sq2: Vec2[] = [[1, 1], [2, 1], [2, 2], [1, 2]]
  const hits = useMemo(() => RAY_ANGLES.map((a) => rayThroughSquare(a)).filter((h): h is NonNullable<typeof h> => h !== null), [])
  return (
    <Fig
      id="f20-3"
      number="20.3"
      title="Gauss's law: every closed surface around the charge has the same flux, a surface that does not contain the charge has none."
      note={`The rays are field lines of E, which spread out like 1/ρ² so that the flux through a sphere is independent of its radius. The curves are cross-sections of closed surfaces. Each surface around the charge has flux Q/ε₀ = ${text} for Q = 3 nC; the square at the right encloses no charge and has zero net flux.`}
    >
      <PanelGrid cols={2}>
        <Panel title="surfaces that contain the charge">
          <Plane x={GX} y={GX} grid={false} maxHeight={380} label={`Cross-section z = 0 of three closed surfaces around the charge Q = 3 nC at the origin: a circle of radius 3, the square from −1 to 1 in both directions and the closed curve r = 2 + 0.5 cos 3θ. Twelve field-line rays leave the origin every 30 degrees with arrowheads pointing outward. Each surface has the flux ${text}. A dashed circle of radius 0.5 marks the singular point cut out in the proof.`}>
            <Rays />
            <ParamPlot p={(t) => [0.5 * Math.cos(t), 0.5 * Math.sin(t)]} t={[0, 2 * PI]} muted dashed width={1.75} />
            <PolyLine pts={circle} series="lib-c1" width={3} />
            <PolyLine pts={square} series="lib-c2" width={3} />
            <PolyLine pts={lobed} series="lib-c3" width={3} />
            <SeriesDot at={[0, 0]} series="lib-ink" r={7} />
            <PlaneText at={[0, 0]} anchor="start" offset={[-4, 24]} series="lib-ink">Q = 3 nC</PlaneText>
            <PlaneText at={[0, 3]} anchor="middle" offset={[0, -8]} series="lib-c1">{text}</PlaneText>
            <PlaneText at={[1, -1]} anchor="start" offset={[8, 18]} series="lib-c2">{text}</PlaneText>
            <PlaneText at={[-1.25, 2.165]} anchor="end" offset={[-6, -6]} series="lib-c3">{text}</PlaneText>
          </Plane>
        </Panel>
        <Panel title="a surface that does not contain the charge" footer={<span>flux = 0: what goes in comes out</span>}>
          <Plane x={GX} y={GX} grid={false} maxHeight={380} label="Cross-section z = 0: the charge Q = 3 nC at the origin with twelve field-line rays, and the square from 1 to 2 in both directions, which does not contain the charge. Only the rays at 30 and 60 degrees cross it: the ray at 30 degrees enters through the bottom edge at (1.732, 1) and leaves through the right edge at (2, 1.155); the ray at 60 degrees enters through the left edge at (1, 1.732) and leaves through the top edge at (1.155, 2). What goes in comes out: flux = 0.">
            <Rays />
            <Poly pts={sq2} series="lib-c2" opacity={0.18} width={3} />
            <SeriesDot at={[0, 0]} series="lib-ink" r={7} />
            <PlaneText at={[0, 0]} anchor="start" offset={[-4, 24]} series="lib-ink">Q = 3 nC</PlaneText>
            {hits.map((h) => {
              const enterBottom = Math.abs(h.enter[1] - 1) < 1e-9
              const exitRight = Math.abs(h.exit[0] - 2) < 1e-9
              return (
                <g key={h.angleDeg}>
                  <SeriesDot at={h.enter} series="lib-c3" r={4.5} />
                  <SeriesDot at={h.exit} series="lib-c4" r={4.5} />
                  <PlaneText at={h.enter} anchor={enterBottom ? 'middle' : 'end'} offset={enterBottom ? [0, 20] : [-9, 4]} series="lib-c3">in</PlaneText>
                  <PlaneText at={h.exit} anchor={exitRight ? 'start' : 'middle'} offset={exitRight ? [9, 4] : [0, -9]} series="lib-c4">out</PlaneText>
                </g>
              )
            })}
            <PlaneText at={[1.5, 1.5]} anchor="middle" offset={[0, 4]} series="lib-ink">flux = 0</PlaneText>
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">circle of radius 3: flux {text}</LegendItem>
        <LegendItem series="lib-c2">square [−1, 1] × [−1, 1]: flux {text}; square [1, 2] × [1, 2] (right panel): flux 0</LegendItem>
        <LegendItem series="lib-c3">closed curve r = 2 + 0.5 cos 3θ: flux {text}; "in" marks where a field line enters the right-hand square</LegendItem>
        <LegendItem series="lib-c4">"out" marks where a field line leaves it</LegendItem>
        <LegendItem series="lib-ink">dashed grey circle of radius 0.5 around the charge: the singular point cut out in the proof (extended divergence theorem)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── i20-1 ───────── */

const LATTICE = Array.from({ length: 9 }, (_, i) => -1 + i * 0.25)

function I201Fig() {
  const D = I201_DEFAULT
  const L = I201_LIMITS
  const [a, setA] = useState(D.a)
  const [b, setB] = useState(D.b)
  const [c, setC] = useState(D.c)
  const [d, setD] = useState(D.d)
  const [alpha, setAlpha] = useState(D.alpha)
  const t = useMemo(() => torques(a, b, c, d, alpha), [a, b, c, d, alpha])
  const status = statusOf(t)
  const F = (x: number, y: number): Vec2 => [a * x + b * y, c * x + d * y]
  const maxLen = Math.max(...LATTICE.flatMap((x) => LATTICE.map((y) => Math.hypot(...F(x, y)))))
  const k = maxLen > 1e-9 ? 0.2 / maxLen : 0
  const al = (alpha * PI) / 180
  const ends: Vec2[] = [[0.5 * Math.cos(al), 0.5 * Math.sin(al)], [-0.5 * Math.cos(al), -0.5 * Math.sin(al)]]
  const reset = () => {
    setA(D.a)
    setB(D.b)
    setC(D.c)
    setD(D.d)
    setAlpha(D.alpha)
  }
  const sw = (v: number) => (Math.abs(v) < BODY.zeroTol ? 0 : (arcSweep(v) * PI) / 180)
  const label = `The linear force field F = (${fmt(a, 1)} x + ${fmt(b, 1)} y, ${fmt(c, 1)} x + ${fmt(d, 1)} y) on the square from −1 to 1, a round disc of radius 0.5 and a dumbbell with its rod at ${fmt(alpha, 0)} degrees, both centred at the origin. Curl ${f3(t.curl)}. Disc angular acceleration ${f3(t.discAccel)}. Dumbbell torque ${f4(t.tau)}, angular acceleration ${f3(t.dumbAccel)}. ${status.text}.`
  return (
    <Fig
      id="i20-1"
      number="20.1"
      kind="Interactive"
      title="Does this force field spin a small body? A round disc against a dumbbell."
      note="Arrows show the force per unit mass of a linear field. The curved arrows show the angular acceleration of each body about its centre. Set the curl to zero (b = c) and rotate the rod: the disc stays at rest, the dumbbell does not, except at the angles where its torque happens to cancel."
    >
      <Plane x={[-1.3, 1.3]} y={[-1.3, 1.3]} grid={false} maxHeight={460} label={label}>
        {LATTICE.flatMap((x) =>
          LATTICE.map((y) => {
            const v = F(x, y)
            if (Math.hypot(v[0], v[1]) < 1e-9) return <Dot key={`${x},${y}`} at={[x, y]} className="fill-ink-muted" r={2} />
            return <Arrow key={`${x},${y}`} from={[x, y]} to={[x + k * v[0], y + k * v[1]]} series="lib-c1" width={1.5} />
          }),
        )}
        <Poly pts={circlePts([0, 0], BODY.discR, 48)} series="lib-c2" opacity={0.3} width={2} />
        <Segment a={ends[0]} b={ends[1]} className="stroke-[var(--lib-c3)]" width={4} />
        {ends.map((e, i) => {
          const v = F(e[0], e[1])
          return <Arrow key={i} from={e} to={[e[0] + 1.6 * k * v[0], e[1] + 1.6 * k * v[1]]} series="lib-c4" width={4.5} />
        })}
        {ends.map((e, i) => (
          <SeriesDot key={`m${i}`} at={e} series="lib-c3" r={7} />
        ))}
        <AngleArc from={PI / 2 - sw(t.discAccel) / 2} sweep={sw(t.discAccel)} r={0.64} series="lib-c2" width={3.5} />
        <AngleArc from={-PI / 2 - sw(t.dumbAccel) / 2} sweep={sw(t.dumbAccel)} r={0.8} series="lib-c3" width={3.5} />
      </Plane>
      <div className="mt-4">
        <ControlGrid max={3}>
          {([['a', a, setA], ['b', b, setB], ['c', c, setC], ['d', d, setD]] as [string, number, (v: number) => void][]).map(([n, v, set]) => (
            <RangeField key={n} name={n} label={n} value={v} min={L.coef.min} max={L.coef.max} step={L.coef.step} onChange={set} format={(x) => fmt(x, 1)} />
          ))}
          <RangeField name="α" label="α (rod angle)" value={alpha} min={L.alpha.min} max={L.alpha.max} step={L.alpha.step} unit="°" onChange={setAlpha} format={(x) => fmt(x, 0)} />
        </ControlGrid>
      </div>
      <ButtonRow label="Actions">
        <ActionButton onClick={() => setC(b)}>Make curl zero</ActionButton>
        <ActionButton
          onClick={() => {
            setA(0)
            setD(0)
            setB(-1)
            setC(1)
          }}
        >
          Pure rotation
        </ActionButton>
        <ResetButton onClick={reset} />
      </ButtonRow>
      <Lines mono>
        <p>curl = c − b = {f3(t.curl)}</p>
        <p>disc: angular acceleration (c − b)/2 = {f3(t.discAccel)}</p>
        <p>dumbbell: torque τ = {f4(t.tau)}</p>
        <p>dumbbell: angular acceleration τ / 0.5 = {f3(t.dumbAccel)}</p>
        <p>dumbbell minus disc = {f3(t.difference)}</p>
        <p className="mt-2 rounded-sm border border-line px-3 py-2 font-sans font-semibold" role="status">
          {status.kind === 'none' ? 'no rotation of either body' : null}
          {status.kind === 'dumbbell-turned' ? 'curl = 0.000: disc does not spin' : null}
          {status.kind === 'dumbbell-turned' ? <><br />but the dumbbell is turned: it is not round</> : null}
          {status.kind === 'curl' ? status.text : null}
          {status.kind === 'none' && Math.abs(t.curl) < BODY.zeroTol ? <><br />(curl = 0.000, dumbbell torque 0.0000)</> : null}
        </p>
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">the force field per unit mass, 9 × 9 arrows (longest 0.2; grey dots where it is zero)</LegendItem>
        <LegendItem series="lib-c2">the disc (radius 0.5, I = 0.25) and its curved arrow: sign and length show the angular acceleration (counterclockwise positive)</LegendItem>
        <LegendItem series="lib-c3">the dumbbell (two masses 1, L = 1, I = 0.5) and its curved arrow</LegendItem>
        <LegendItem series="lib-c4">the forces on the dumbbell's ends (drawn 1.6 × longer than the field arrows)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── i20-2 ───────── */

const B_LOOP: Box3 = [[-1.4, 1.4], [-1.4, 1.4], [-1.4, 1.4]]

function I202Fig() {
  const D = I202_DEFAULT
  const L = I202_LIMITS
  const [R, setR] = useState(D.R)
  const [B0, setB0] = useState(D.B0)
  const [f, setF] = useState(D.f)
  const [theta, setTheta] = useState(D.theta)
  const [tMs, setT] = useState(D.tMs)
  const tMax = timeMaxMs(f)
  const player = usePlayer(tMs, tMax, tMax / 8, setT)
  const fa = useMemo(() => faraday(R, B0, f, theta), [R, B0, f, theta])
  const t = tMs / 1000
  const emfNow = fa.emf(t)
  const emfShown = Math.abs(emfNow) < 5e-4 ? 0 : emfNow
  const reset = () => {
    player.stop()
    setR(D.R)
    setB0(D.B0)
    setF(D.f)
    setTheta(D.theta)
    setT(D.tMs)
  }
  const th = (theta * PI) / 180
  const n3: P3 = [Math.sin(th), 0, Math.cos(th)]
  const e1: P3 = [Math.cos(th), 0, -Math.sin(th)]
  const e2: P3 = [0, 1, 0]
  const Rd = Math.max(0.15, R / 0.3)
  const scene = useMemo(() => {
    const at = (s: number, r = Rd): P3 => add3(scale3(e1, r * Math.cos(s)), scale3(e2, r * Math.sin(s)))
    const lines: Scene3DLine[] = [lineOf(curve((s) => at(s), 0, 2 * PI, 72), 'lib-c1', 3.5), arrow3(O3, scale3(n3, 0.9), 'lib-ink', 3)]
    const Bv = 0.6 * fa.field(t)
    if (Math.abs(Bv) > 0.03) for (const x of [-0.8, 0, 0.8]) for (const y of [-0.8, 0, 0.8]) lines.push(arrow3([x, y, 0], [x, y, Bv], 'lib-c2', 2))
    if (Math.abs(emfNow) >= 5e-4 && !fa.noFlux) {
      const sgn = emfNow > 0 ? 1 : -1
      for (let k = 0; k < 6; k++) {
        const s = (k * PI) / 3 + PI / 6
        const tan = add3(scale3(e1, -Math.sin(s)), scale3(e2, Math.cos(s)))
        const p = at(s)
        lines.push(arrow3(add3(p, scale3(tan, -0.14 * sgn)), add3(p, scale3(tan, 0.14 * sgn)), 'lib-c3', 3.5))
      }
    }
    return lines
    // e1, e2, n3 derive from theta
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [theta, Rd, fa, t, emfNow])
  const labels: Scene3DLabel[] = [{ at: scale3(n3, 0.9), text: 'n', series: 'lib-ink', anchor: 'start', offset: [8, -4] }]
  const T2 = 2000 / f
  const curves = useMemo(() => {
    const samples = 160
    const pts = (g: (x: number) => number) => Array.from({ length: samples + 1 }, (_, i) => [(T2 * i) / samples, g((T2 * i) / samples)] as Vec2)
    return {
      flux: pts((x) => (fa.noFlux ? 0 : Math.cos((2 * PI * f * x) / 1000))),
      emf: pts((x) => (fa.noFlux ? 0 : Math.sin((2 * PI * f * x) / 1000))),
    }
  }, [T2, f, fa.noFlux])
  const fluxNorm = fa.noFlux ? 0 : Math.cos(fa.omega * t)
  const emfNorm = fa.noFlux ? 0 : Math.sin(fa.omega * t)
  const label = `Left: a circular loop of radius ${fmt(R, 2)} m tilted ${fmt(theta, 0)} degrees in a vertical alternating field B = ${fmt(B0, 1)} cos(ω t) k. Right: flux through the loop and induced EMF over two periods, with the marker at t = ${fmt(tMs, 2)} ms. Flux amplitude ${fmt(cleanZero(fa.fluxAmp, 5), 5)} Wb, peak EMF ${f3(fa.emfPeak)} V, EMF now ${f3(emfShown)} V.`
  return (
    <Fig
      id="i20-2"
      number="20.2"
      kind="Interactive"
      title="Faraday's law in a loop: the EMF induced by an alternating magnetic field."
      note="The loop (blue) has area πR². The curves show the flux through the loop and the induced EMF, a quarter period out of phase; the EMF is largest when the flux is changing fastest, not when it is largest. Tilting the loop reduces the flux through it by cos θ."
    >
      <PanelGrid cols={2}>
        <Panel title="the loop in the field B(t)">
          <ScenePanel label={label} bounds={B_LOOP} lines={scene} labels={labels} max={300} pad={20} />
        </Panel>
        <Panel title="flux and EMF over two periods">
          <Plane x={[0, T2]} y={[-1.25, 1.25]} equal={false} aspect={0.8} maxHeight={300} tickStep={[T2 / 4, 0.5]} axisLabels={['t (ms)', 'relative']} label={`Flux (normalised to its peak) and EMF (normalised to its peak) against time from 0 to ${fmt(T2, 1)} milliseconds, two periods. The flux is a cosine and the EMF a sine. The marker is at t = ${fmt(tMs, 2)} ms.`}>
            <PolyLine pts={curves.flux} series="lib-c2" width={2.75} />
            <PolyLine pts={curves.emf} series="lib-c4" width={2.75} />
            <Segment a={[tMs, -1.25]} b={[tMs, 1.25]} className="stroke-ink-muted" dashed width={1.25} />
            <SeriesDot at={[tMs, fluxNorm]} series="lib-c2" r={5.5} />
            <SeriesDot at={[tMs, emfNorm]} series="lib-c4" r={5.5} />
          </Plane>
        </Panel>
      </PanelGrid>
      <div className="mt-4">
        <ControlGrid max={3}>
          <RangeField name="R" label="R (loop radius)" value={R} min={L.R.min} max={L.R.max} step={L.R.step} unit="m" onChange={setR} format={(v) => fmt(v, 2)} />
          <RangeField name="B₀" label="B₀ (field amplitude)" value={B0} min={L.B0.min} max={L.B0.max} step={L.B0.step} unit="T" onChange={setB0} format={(v) => fmt(v, 1)} />
          <RangeField
            name="f"
            label="f (frequency)"
            value={f}
            min={L.f.min}
            max={L.f.max}
            step={L.f.step}
            unit="Hz"
            onChange={(v) => {
              player.stop()
              setT(rescaleTime(tMs, f, v))
              setF(v)
            }}
            format={(v) => fmt(v, 0)}
          />
          <RangeField name="θ" label="θ (loop tilt)" value={theta} min={L.theta.min} max={L.theta.max} step={L.theta.step} unit="°" onChange={setTheta} format={(v) => fmt(v, 0)} />
          <RangeField name="t" label="t (time)" value={tMs} min={0} max={tMax} step={timeStepMs(f)} unit="ms" onChange={setT} format={(v) => fmt(v, 2)} />
        </ControlGrid>
      </div>
      <ButtonRow label="Actions">
        <PlayButton playing={player.playing} onClick={player.toggle} />
        <ResetButton onClick={reset} />
      </ButtonRow>
      <Lines mono>
        {fa.noFlux ? <p className="font-sans font-semibold">B lies in the plane of the loop: no flux, EMF = 0</p> : null}
        <p>flux amplitude π R² B₀ cos θ = {fmt(cleanZero(fa.fluxAmp, 5), 5)} Wb</p>
        <p>peak EMF π R² B₀ ω cos θ = {f3(fa.emfPeak)} V</p>
        <p>EMF at t = {fmt(tMs, 2)} ms: {f3(emfShown)} V</p>
        <p>induced field at the peak (R/2) B₀ ω cos θ = {f3(fa.eField)} V/m</p>
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">the loop, area πR² (drawn at a sketch scale), with its normal n (black)</LegendItem>
        <LegendItem series="lib-c2">B(t): vertical arrows of length proportional to B(t); flux (Wb) curve</LegendItem>
        <LegendItem series="lib-c3">induced E: counterclockwise seen from the +n side when the EMF is positive, clockwise when negative, none at zero</LegendItem>
        <LegendItem series="lib-c4">EMF (V) curve; each curve is scaled to its own peak</LegendItem>
      </LegendList>
    </Fig>
  )
}

export function Ch20Visual({ id }: { id: string }) {
  switch (id) {
    case 'i20-1':
      return <I201Fig />
    case 'i20-2':
      return <I202Fig />
    case 'f20-3':
      return <F203Fig />
    case 'f20-2':
      return <F202Fig />
    case 'f20-1':
      return <F201Fig />
    default:
      return null
  }
}
