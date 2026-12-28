import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton } from '@/components/long-form/chart-kit'
import { Scene3D, type Scene3DLabel, type Scene3DLine } from '@/components/library/surface-kit'
import { paramQuads } from '@/components/library/view3d'
import { ActionButton, Arrow, ButtonRow, LegendItem, ParamPlot, Plane, Poly, Segment, fmt, fmtTrim, type Vec2 } from '@/components/library/viz-kit'
import { Tag } from './field-kit'
import { Fig, LabelPick, LegendList, Lines, Panel, PanelGrid, RangeField, SeriesDot } from './shared'
import { arc3, axes3, rightAngle3 } from './vec3'
import { TEXT_VIEW, arrow3, curve, cyl, discPatch, lineOf, revolvedGraph, sph, sphereGrid, spherePatch, steps, tint, type P3, type Quad3 } from './solid3'
import {
  F161,
  F162,
  F163,
  F164,
  F165,
  I161_DEFAULT,
  I161_LIMITS,
  I162_DEFAULT,
  I162_LIMITS,
  SQRT_HALF,
  bowlHeight,
  capFacts,
  cellFacts,
  hemisphereTop,
  lowerBowl,
  pullFacts,
  rz,
  shrinkIncrements,
  sphericalPointFacts,
  upperBowl,
  type CellInput,
} from './math-ch16'

const PI = Math.PI
const O3: P3 = [0, 0, 0]
type Box = [[number, number], [number, number], [number, number]]
const DEG = PI / 180
const f1 = (v: number) => fmt(v, 1)
const f2 = (v: number) => fmt(v, 2)
const f3 = (v: number) => fmt(v, 3)
const f4 = (v: number) => fmt(v, 4)
const f5 = (v: number) => fmt(v, 5)

/** Dashed muted wireframe lines used for the faint coordinate surfaces. */
const faint = (pts: P3[]): Scene3DLine => lineOf(pts, 'muted', 1, { opacity: 0.45, dashed: true })

/* ───────── f16-1 ───────── */

const B161: Box = [[-2, 2], [-2, 2], [0, 4.5]]

function F161Fig() {
  const ax = useMemo(() => axes3(B161), [])
  const quads = useMemo<Quad3[]>(
    () => [
      ...tint(revolvedGraph(lowerBowl, F161.rim, 8, 40), 'lib-c1', 0.35),
      ...tint(revolvedGraph(upperBowl, F161.rim, 8, 40), 'lib-c2', 0.35),
      ...tint(discPatch(F161.rim, 0, 4, 40), 'lib-c3', 0.25),
    ],
    [],
  )
  const { x, y, zLow, zHigh } = F161.sample
  const lines = useMemo<Scene3DLine[]>(() => {
    const L: Scene3DLine[] = [...ax.lines]
    L.push(lineOf(curve((t) => cyl(F161.rim, t, 2), 0, 2 * PI, 72), 'lib-ink', 2))
    L.push(lineOf(curve((t) => cyl(F161.rim, t, 0), 0, 2 * PI, 72), 'lib-c3', 1.5))
    for (const t of F161.dropAngles) L.push(lineOf([cyl(F161.rim, t, 2), cyl(F161.rim, t, 0)], 'muted', 1.25, { dashed: true }))
    L.push(arrow3([x, y, zLow], [x, y, zHigh], 'lib-c4', 3))
    L.push(lineOf([[x, y, 0], [x, y, zLow]], 'lib-c4', 1.25, { dashed: true, opacity: 0.7 }))
    return L
  }, [ax, x, y, zLow, zHigh])
  const labels: Scene3DLabel[] = [
    ...ax.labels,
    { at: [x, y, zLow], text: 'enters: z = x² + y²', series: 'lib-c1', anchor: 'end', offset: [-10, 12] },
    { at: [x, y, zHigh], text: 'leaves: z = 4 − x² − y²', series: 'lib-c2', anchor: 'end', offset: [-10, -6] },
    { at: cyl(F161.rim, PI / 2, 0), text: 'r = √2', series: 'lib-c3', offset: [8, 16] },
    { at: [0, 0, 4.4], text: 'V = 4π', series: 'lib-ink', anchor: 'middle', offset: [0, -4] },
  ]
  return (
    <Fig
      id="f16-1"
      number="16.1"
      title="The solid between two paraboloids, and its shadow on the xy-plane."
      note="The vertical line over each point of the shadow runs from the lower bowl to the upper bowl; the shadow disc has radius √2 because the bowls meet where x² + y² = 2. The volume is the integral of the height 4 − 2r² over that disc, which equals 4π."
    >
      <Scene3D
        view={TEXT_VIEW}
        bounds={B161}
        label="The bowls z = x² + y² (orange, lower) and z = 4 − x² − y² (blue, upper) drawn over x² + y² ≤ 2, meeting in the circle of radius √2 at height 2. Its shadow is the green disc of radius √2 in the xy-plane, joined to the circle by four dashed vertical lines. The thick vertical arrow over (0.8, 0.6) runs from z = 1 on the lower bowl to z = 3 on the upper bowl. Volume V = 4π."
        quads={quads}
        quadStroke="none"
        lines={lines}
        labels={labels}
        maxHeight={460}
        aspectPad={40}
      />
      <Lines>
        <p>Height over a point at distance r from the axis: (4 − r²) − r² = 4 − 2r². Over (0.8, 0.6), r = 1: from z = 1 to z = 3, height {fmt(bowlHeight(1), 0)}. V = ∬ (4 − 2r²) dA = 4π.</p>
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">lower bowl z = x² + y²</LegendItem>
        <LegendItem series="lib-c2">upper bowl z = 4 − x² − y²</LegendItem>
        <LegendItem series="lib-ink">the meeting circle x² + y² = 2, z = 2 (radius √2 ≈ 1.414)</LegendItem>
        <LegendItem series="lib-c3">the shadow disc in the xy-plane</LegendItem>
        <LegendItem series="lib-c4">the vertical line over (0.8, 0.6): enters at z = 1, leaves at z = 3</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── f16-2 ───────── */

const B162: Box = [[-3, 3], [-3, 3], [0, 3]]

function F162Fig() {
  const ax = useMemo(() => axes3(B162), [])
  const [px, py, pz] = F162.point
  const P = useMemo<P3>(() => [px, py, pz], [px, py, pz])
  const Q = useMemo<P3>(() => [px, py, 0], [px, py])
  const lines = useMemo<Scene3DLine[]>(() => {
    const L: Scene3DLine[] = [...ax.lines]
    // faint coordinate surfaces through P: cylinder r = 2, half-plane θ = π/3, plane z = 1.5
    for (const z of [0, 1.5, 3]) L.push(faint(curve((t) => cyl(2, t, z), 0, 2 * PI, 60)))
    for (let k = 0; k < 12; k++) L.push(faint([cyl(2, (k * PI) / 6, 0), cyl(2, (k * PI) / 6, 3)]))
    for (const z of [0, 1.5, 3]) L.push(faint([cyl(0, F162.theta, z), cyl(3, F162.theta, z)]))
    for (const r of [0, 1, 2, 3]) L.push(faint([cyl(r, F162.theta, 0), cyl(r, F162.theta, 3)]))
    L.push(faint([[-2.5, -2.5, 1.5], [2.5, -2.5, 1.5], [2.5, 2.5, 1.5], [-2.5, 2.5, 1.5], [-2.5, -2.5, 1.5]]))
    L.push(lineOf([O3, Q], 'lib-c2', 3.5))
    L.push(lineOf(curve((t) => cyl(0.8, t, 0), 0, F162.theta, 20), 'lib-c3', 2.5))
    L.push(lineOf([Q, P], 'lib-c4', 3.5))
    return L
  }, [ax, Q, P])
  const labels: Scene3DLabel[] = [
    ...ax.labels,
    { at: P, text: 'P = (r, θ, z)', series: 'lib-c1', offset: [10, -6] },
    { at: Q, text: 'Q', series: 'lib-c1', offset: [8, 14] },
    { at: [px / 2, py / 2, 0], text: 'r = 2', series: 'lib-c2', anchor: 'end', offset: [-8, 12] },
    { at: cyl(0.8, F162.theta / 2, 0), text: 'θ = 60°', series: 'lib-c3', offset: [10, 18] },
    { at: [px, py, pz / 2], text: 'z = 1.5', series: 'lib-c4', offset: [10, 4] },
  ]
  const R = F162.R
  const rr = F162.stripR
  const top = hemisphereTop(R, rr)
  const arcPts = useMemo<Vec2[]>(() => Array.from({ length: 61 }, (_, i) => [R * Math.cos((PI / 2) * (i / 60)), R * Math.sin((PI / 2) * (i / 60))] as Vec2), [R])
  return (
    <Fig
      id="f16-2"
      number="16.2"
      title="Cylindrical coordinates, and the hemisphere sliced by a strip of height √(R² − r²)."
      note="Panel (a): r is measured from the z-axis, not from the origin. Panel (b): at distance r from the axis the solid hemisphere stands on the xy-plane up to height √(R² − r²); the same strip is used in the calculation of the centre of mass."
    >
      <PanelGrid cols={2}>
        <Panel title="(a) the point (r, θ, z) = (2, π/3, 1.5)">
          <Scene3D
            view={TEXT_VIEW}
            bounds={B162}
            label="The point P with cylindrical coordinates r = 2, θ = π/3 (60 degrees) and z = 1.5, that is (x, y, z) = (1, 1.732, 1.5). The segment of length 2 runs from the z-axis to the point Q under P in the xy-plane, an arc marks the angle 60 degrees from the positive x-axis, and a vertical segment of height 1.5 joins Q to P. Faint dashed lines show the cylinder r = 2, the half-plane θ = π/3 and the plane z = 1.5 through P."
            lines={lines}
            dots={[{ at: P, series: 'lib-c1', r: 5 }, { at: Q, series: 'lib-c1', r: 4, open: true }, { at: O3, series: 'lib-ink', r: 3 }]}
            labels={labels}
            maxHeight={380}
            aspectPad={34}
          />
        </Panel>
        <Panel title="(b) the half-plane (r, z): the hemisphere r² + z² ≤ 9">
          <Plane x={[0, 3.4]} y={[0, 3.4]} tickStep={1} maxHeight={380} axisLabels={['r', 'z']} label={`The r–z half-plane with the quarter circle r² + z² = 9, the cross-section of the hemisphere of radius 3. The region under it is shaded. A vertical strip at r = 1.8 runs from z = 0 to z = √(9 − 3.24) = ${f1(top)}, so z runs from 0 to √(R² − r²) and dV = r dr dθ dz.`}>
            <Poly pts={[[0, 0], ...arcPts]} series="lib-c1" opacity={0.25} width={0} />
            <ParamPlot p={(t) => [R * Math.cos(t), R * Math.sin(t)]} t={[0, PI / 2]} series="lib-c1" width={2.5} samples={80} />
            <Poly pts={[[rr - 0.06, 0], [rr + 0.06, 0], [rr + 0.06, top], [rr - 0.06, top]]} series="lib-c2" opacity={0.7} width={1} />
            <SeriesDot at={[rr, top]} series="lib-c2" r={4} />
            <LabelPick at={[rr + 0.12, top / 2]} long="z from 0 to √(R² − r²)" short="z: 0 to √(R² − r²)" anchor="start" offset={[4, 0]} min={380} series="lib-c2" />
            <Tag at={[R, 0]} anchor="middle" offset={[0, -8]}>R = 3</Tag>
            <Tag at={[0.1, 3.15]} anchor="start" series="lib-c1">r² + z² = 9</Tag>
            <Tag at={[rr, 0]} anchor="middle" offset={[0, 28]}>r = 1.8</Tag>
            <LabelPick at={[1.7, 3.2]} long="dV = r dr dθ dz" short="dV = r dr dθ dz" anchor="start" offset={[0, 0]} min={0} />
          </Plane>
        </Panel>
      </PanelGrid>
      <Lines>
        <p>P: x = r cos θ = 1, y = r sin θ = √3 ≈ 1.732, z = 1.5. Strip at r = 1.8: height √(9 − 3.24) = {f1(top)}.</p>
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">P and its projection Q (open ring); the hemisphere cross-section in (b)</LegendItem>
        <LegendItem series="lib-c2">the segment r from the axis to Q; the strip in (b)</LegendItem>
        <LegendItem series="lib-c3">the angle θ = 60° from the positive x-axis</LegendItem>
        <LegendItem series="lib-c4">the height z = 1.5 from Q up to P</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── f16-3 ───────── */

const B163: Box = [[-2.5, 2.5], [-2.5, 2.5], [-2.5, 2.5]]

function F163Fig() {
  const ax = useMemo(() => axes3(B163), [])
  const f = sphericalPointFacts(F163.rho, F163.phi, F163.theta)
  const P = useMemo<P3>(() => [f.x, f.y, f.z], [f.x, f.y, f.z])
  const Q = useMemo<P3>(() => [f.x, f.y, 0], [f.x, f.y])
  const quads = useMemo<Quad3[]>(
    () => [
      ...tint(paramQuads((rho, t) => sph(rho, F163.phi, t), [0, 2 * Math.SQRT2], [0, 2 * PI], 4, 36), 'lib-c1', 0.15),
      ...tint(paramQuads((r, z) => cyl(r, F163.theta, z), [0, 2.5], [0, 2.5], 4, 4), 'lib-c2', 0.15),
    ],
    [],
  )
  const lines = useMemo<Scene3DLine[]>(() => {
    const L: Scene3DLine[] = [...ax.lines]
    L.push(...sphereGrid(2, [PI / 6, PI / 3, PI / 2], steps(0, (11 * PI) / 6, PI / 6), [0, PI / 2], [0, 2 * PI]))
    L.push(lineOf([O3, P], 'lib-c1', 3))
    L.push(lineOf([O3, Q], 'lib-c2', 2.5))
    L.push(lineOf([Q, P], 'lib-c3', 2.5))
    L.push(lineOf(arc3(O3, [0, 0, 1], P, 0.8), 'lib-c4', 2.5))
    L.push(lineOf(arc3(O3, [1, 0, 0], Q, 0.9), 'lib-c4', 2.5))
    L.push(lineOf(rightAngle3(Q, [0, 0, 1], [-1, -1, 0], 0.18), 'lib-ink', 1.25))
    return L
  }, [ax, P, Q])
  const labels: Scene3DLabel[] = [
    ...ax.labels,
    { at: P, text: 'P = (1, 1, √2)', series: 'lib-c1', offset: [10, -8] },
    { at: [f.x / 2, f.y / 2, f.z / 2], text: 'ρ = 2', series: 'lib-c1', anchor: 'end', offset: [-8, -2] },
    { at: [f.x / 2, f.y / 2, 0], text: 'r = ρ sin φ = 1.414', series: 'lib-c2', anchor: 'end', offset: [-8, 16] },
    { at: [f.x, f.y, f.z / 2], text: 'z = ρ cos φ = 1.414', series: 'lib-c3', offset: [10, 6] },
    { at: arc3(O3, [0, 0, 1], P, 0.8, 2)[1], text: 'φ = 45°', series: 'lib-c4', anchor: 'end', offset: [-6, -4] },
    { at: arc3(O3, [1, 0, 0], Q, 0.9, 2)[1], text: 'θ = 45°', series: 'lib-c4', offset: [10, 16] },
  ]
  return (
    <Fig
      id="f16-3"
      number="16.3"
      title="Spherical coordinates of the point (1, 1, √2) and the three coordinate surfaces through it."
      note="The same point has x = ρ sin φ cos θ = 1, y = ρ sin φ sin θ = 1, z = ρ cos φ = 1.414. Note that φ is measured from the z-axis (colatitude), not from the equator, in this course's convention."
    >
      <Scene3D
        view={TEXT_VIEW}
        bounds={B163}
        label="The point P = (1, 1, √2) with spherical coordinates ρ = 2, φ = π/4, θ = π/4. The segment OP has length 2; its projection OQ to the xy-plane has length √2 = ρ sin φ and the vertical segment QP has length √2 = ρ cos φ. Arcs mark φ = 45 degrees from the z-axis and θ = 45 degrees from the x-axis. Faint surfaces: the upper half of the sphere ρ = 2 as a wireframe, the cone φ = π/4 and the half-plane θ = π/4."
        quads={quads}
        quadStroke="none"
        lines={lines}
        dots={[{ at: P, series: 'lib-c1', r: 5 }, { at: Q, series: 'lib-c2', r: 4, open: true }, { at: O3, series: 'lib-ink', r: 3 }]}
        labels={labels}
        maxHeight={460}
        aspectPad={60}
      />
      <Lines>
        <p>(ρ, φ, θ) = (2, π/4, π/4): r = ρ sin φ = {f3(f.r)}, z = ρ cos φ = {f3(f.z)}, x = {f3(f.x)}, y = {f3(f.y)}.</p>
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">OP, and the cone φ = π/4 (faint orange)</LegendItem>
        <LegendItem series="lib-c2">OQ in the xy-plane, and the half-plane θ = π/4 (faint blue)</LegendItem>
        <LegendItem series="lib-c3">the vertical segment QP</LegendItem>
        <LegendItem series="lib-c4">the angles φ and θ; the grey wireframe is the sphere ρ = 2 (upper half)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── i16-1 ───────── */

const B1: Box = [[-4, 4], [-4, 4], [-4, 4]]
const RAD1 = DEG

function I161Fig() {
  const D = I161_DEFAULT
  const [rho0, setRho0] = useState(D.rho0)
  const [phi0, setPhi0] = useState(D.phi0Deg)
  const [dRho, setDRho] = useState(D.dRho)
  const [dPhi, setDPhi] = useState(D.dPhiDeg)
  const [dTheta, setDTheta] = useState(D.dThetaDeg)
  const inp: CellInput = { rho0, phi0Deg: phi0, dRho, dPhiDeg: dPhi, dThetaDeg: dTheta }
  const c = useMemo(() => cellFacts(inp), [rho0, phi0, dRho, dPhi, dTheta]) // eslint-disable-line react-hooks/exhaustive-deps
  const reset = () => {
    setRho0(D.rho0)
    setPhi0(D.phi0Deg)
    setDRho(D.dRho)
    setDPhi(D.dPhiDeg)
    setDTheta(D.dThetaDeg)
  }
  const shrink = () => {
    const s = shrinkIncrements(inp)
    setDRho(s.dRho)
    setDPhi(s.dPhiDeg)
    setDTheta(s.dThetaDeg)
  }
  const p0 = phi0 * RAD1
  const p1 = p0 + c.dPhiEffDeg * RAD1
  const dt = dTheta * RAD1
  const r0 = rho0
  const r1 = rho0 + dRho
  const ax = useMemo(() => axes3(B1), [])
  const quads = useMemo<Quad3[]>(
    () => [
      ...spherePatch(r0, [p0, p1], [0, dt], 4, 4),
      ...spherePatch(r1, [p0, p1], [0, dt], 4, 4),
      ...paramQuads((rho, t) => sph(rho, p0, t), [r0, r1], [0, dt], 3, 4),
      ...paramQuads((rho, t) => sph(rho, p1, t), [r0, r1], [0, dt], 3, 4),
      ...paramQuads((rho, p) => sph(rho, p, 0), [r0, r1], [p0, p1], 3, 4),
      ...paramQuads((rho, p) => sph(rho, p, dt), [r0, r1], [p0, p1], 3, 4),
    ].map((q) => ({ ...q, series: 'lib-c3' as const, opacity: 0.3 })),
    [r0, r1, p0, p1, dt],
  )
  const lines = useMemo<Scene3DLine[]>(() => {
    const L: Scene3DLine[] = [...ax.lines]
    L.push(...sphereGrid(r1, steps(PI / 6, (5 * PI) / 6, PI / 6), steps(0, (7 * PI) / 4, PI / 4), [0, PI], [0, 2 * PI], 'muted', 0.7, 0.3))
    // the twelve curved edges
    for (const rho of [r0, r1]) {
      for (const t of [0, dt]) L.push(lineOf(curve((p) => sph(rho, p, t), p0, p1, 12), 'muted', 1.25))
      for (const p of [p0, p1]) L.push(lineOf(curve((t) => sph(rho, p, t), 0, dt, 12), 'muted', 1.25))
    }
    for (const p of [p0, p1]) for (const t of [0, dt]) L.push(lineOf([sph(r0, p, t), sph(r1, p, t)], 'muted', 1.25))
    // the three edges at the corner with the smallest ρ and φ
    L.push(lineOf([sph(r0, p0, 0), sph(r1, p0, 0)], 'lib-c1', 4))
    L.push(lineOf(curve((p) => sph(r0, p, 0), p0, p1, 12), 'lib-c2', 4))
    L.push(lineOf(curve((t) => sph(r0, p0, t), 0, dt, 12), 'lib-c4', 4))
    return L
  }, [ax, r0, r1, p0, p1, dt])
  const labels: Scene3DLabel[] = [
    ...ax.labels,
    { at: sph((r0 + r1) / 2, p0, 0), text: `Δρ = ${f2(c.edges.rho)}`, series: 'lib-c1', anchor: 'end', offset: [-8, -6] },
    { at: sph(r0, (p0 + p1) / 2, 0), text: `ρ₀Δφ = ${f3(c.edges.phi)}`, series: 'lib-c2', anchor: 'end', offset: [-8, 14] },
    { at: sph(r0, p0, dt / 2), text: `ρ₀ sin φ₀ Δθ = ${f3(c.edges.theta)}`, series: 'lib-c4', offset: [10, 16] },
  ]
  const noVolume = c.state === 'no-volume'
  return (
    <Fig
      id="i16-1"
      number="16.4"
      kind="Interactive"
      title="How big is a curved box in spherical coordinates?"
      note="The box is cut from the shell between two spheres. Its edges are Δρ (radial), ρ₀Δφ along a meridian and ρ₀ sin φ₀ Δθ along a parallel. Shrink the increments and watch the ratio approach 1."
    >
      <Scene3D
        view={TEXT_VIEW}
        bounds={B1}
        label={`The curved box ρ from ${f2(r0)} to ${f2(r1)}, φ from ${f1(phi0)} to ${f1(phi0 + c.dPhiEffDeg)} degrees, θ from 0 to ${fmtTrim(dTheta, 2)} degrees, drawn with its twelve curved edges inside a thin wireframe of the sphere of radius ${f2(r1)}. Three edges at the corner with smallest ρ and φ are coloured: Δρ = ${f2(c.edges.rho)}, ρ₀Δφ = ${f3(c.edges.phi)}, ρ₀ sin φ₀ Δθ = ${f3(c.edges.theta)}.`}
        quads={quads}
        quadStroke="none"
        lines={lines}
        dots={[{ at: sph(r0, p0, 0), series: 'lib-ink', r: 3 }]}
        labels={labels}
        maxHeight={460}
        aspectPad={70}
      />
      <div className="mt-4">
        <ControlGrid max={2}>
          <RangeField name="ρ₀" label="ρ₀" value={rho0} min={I161_LIMITS.rho0.min} max={I161_LIMITS.rho0.max} step={I161_LIMITS.rho0.step} onChange={setRho0} format={f1} unit="length" />
          <RangeField name="φ₀" label="φ₀" value={phi0} min={I161_LIMITS.phi0.min} max={I161_LIMITS.phi0.max} step={I161_LIMITS.phi0.step} onChange={setPhi0} format={(v) => fmt(v, 0)} unit="°" />
          <RangeField name="Δρ" label="Δρ" value={dRho} min={I161_LIMITS.dRho.min} max={I161_LIMITS.dRho.max} step={I161_LIMITS.dRho.step} onChange={setDRho} format={f2} />
          <div>
            <RangeField name="Δφ" label="Δφ" value={dPhi} min={I161_LIMITS.dPhi.min} max={I161_LIMITS.dPhi.max} step={I161_LIMITS.dPhi.step} onChange={setDPhi} format={(v) => fmtTrim(v, 2)} unit="°" />
            {c.clamped ? (
              <p role="status" className="mt-1 text-xs text-accent">
                Δφ limited so that φ stays at most 180 degrees (using Δφ = {fmtTrim(c.dPhiEffDeg, 2)}°)
              </p>
            ) : null}
          </div>
          <RangeField name="Δθ" label="Δθ" value={dTheta} min={I161_LIMITS.dTheta.min} max={I161_LIMITS.dTheta.max} step={I161_LIMITS.dTheta.step} onChange={setDTheta} format={(v) => fmtTrim(v, 2)} unit="°" />
        </ControlGrid>
      </div>
      <ButtonRow label="Actions">
        <ActionButton onClick={shrink}>Shrink all increments by 2</ActionButton>
        <ResetButton onClick={reset} />
      </ButtonRow>
      <Lines mono>
        <p>Edge lengths: Δρ = {f2(c.edges.rho)}, ρ₀Δφ = {f3(c.edges.phi)}, ρ₀ sin φ₀ Δθ = {f3(c.edges.theta)}</p>
        <p>V_exact = ((ρ₀+Δρ)³ − ρ₀³)/3 · (cos φ₀ − cos(φ₀+Δφ)) · Δθ = {f5(c.vExact)}</p>
        <p>V_est = ρ₀² sin φ₀ Δρ Δφ Δθ = {f5(c.vEst)}</p>
        {noVolume ? (
          <p className="font-semibold">cell has no volume</p>
        ) : (
          <>
            <p>Ratio V_est / V_exact = {f4(c.ratio ?? NaN)}</p>
            <p>Relative error (V_est − V_exact)/V_exact = {f2(c.relErrPct ?? NaN)} %</p>
          </>
        )}
        {c.nearPole ? <p className="font-semibold">near a pole the estimate is sensitive to the corner chosen</p> : null}
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">Δρ, the radial edge</LegendItem>
        <LegendItem series="lib-c2">ρ₀Δφ, along the meridian θ = 0</LegendItem>
        <LegendItem series="lib-c4">ρ₀ sin φ₀ Δθ, along the parallel φ = φ₀</LegendItem>
        <LegendItem series="lib-c3">the cell, from the shell between ρ₀ and ρ₀ + Δρ; the thin grey lines are the sphere of radius ρ₀ + Δρ</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── i16-2 ───────── */

function I162Fig() {
  const D = I162_DEFAULT
  const L = I162_LIMITS
  const [c, setC] = useState<number>(D.c)
  const [phiDeg, setPhiDeg] = useState<number>(D.phiDeg)
  const f = useMemo(() => capFacts(c, phiDeg), [c, phiDeg])
  const reset = () => {
    setC(D.c)
    setPhiDeg(D.phiDeg)
  }
  const rim = f.rimDeg * DEG
  const phi = phiDeg * DEG
  const dir: Vec2 = [Math.sin(phi), Math.cos(phi)]
  const at = (rho: number): Vec2 => [rho * dir[0], rho * dir[1]]
  const capPts = useMemo<Vec2[]>(() => {
    const pts: Vec2[] = [[0, c], [Math.sqrt(1 - c * c), c]]
    const n = 48
    for (let i = 1; i <= n; i++) {
      const a = rim * (1 - i / n)
      pts.push([Math.sin(a), Math.cos(a)])
    }
    return pts
  }, [c, rim])
  const status =
    f.state === 'misses' ? 'ray misses the cap' : f.state === 'grazes' ? 'ray grazes the rim' : null
  return (
    <Fig
      id="i16-2"
      number="16.5"
      kind="Interactive"
      title="Where does a ray enter and leave the cap of a ball?"
      note="The plane z = c becomes the curve ρ = c sec φ in spherical coordinates, while the sphere is simply ρ = 1. The inner limits of the triple integral are the entry and exit values read here; the outer limit for φ is the rim angle arccos c."
    >
      <Plane x={[0, 1.2]} y={[0, 1.2]} tickStep={0.2} maxHeight={520} axisLabels={['r', 'z']} label={`Cross-section in the half-plane θ = constant: the quarter of the unit circle, the horizontal line z = ${f2(c)} and the shaded cap above it. A ray from the origin at angle φ = ${fmt(phiDeg, 0)} degrees from the vertical axis. ${f.state === 'hits' ? `It enters the cap at ρ = ${f4(f.entry ?? NaN)} and leaves at ρ = 1.` : status}`}>
        <Poly pts={capPts} series="lib-c1" opacity={0.3} width={0} />
        <ParamPlot p={(t) => [Math.sin(t), Math.cos(t)]} t={[0, PI / 2]} series="lib-c1" width={2.5} samples={90} />
        <Segment a={[0, c]} b={[1.2, c]} className="stroke-ink-muted" width={1.5} dashed />
        <Segment a={[0, 0]} b={[Math.sin(rim) * 1.12, Math.cos(rim) * 1.12]} className="stroke-ink-muted" dashed width={1.5} />
        <Segment a={[0, 0]} b={at(1.12)} className="stroke-ink-muted" width={1.25} />
        {f.state !== 'misses' && f.entry !== null ? <Segment a={at(f.entry)} b={at(1)} className="stroke-[var(--lib-c2)]" width={5} /> : null}
        {f.state !== 'misses' && f.entry !== null ? <SeriesDot at={at(f.entry)} series="lib-c4" r={5} label="entry" labelOffset={[-8, 16]} /> : null}
        {f.state !== 'misses' ? <SeriesDot at={at(1)} series="lib-c1" r={5} label="exit" labelOffset={[8, -6]} /> : null}
        <Tag at={[0.02, c]} anchor="start" offset={[6, -6]}>z = c</Tag>
        <Tag at={[Math.sin(rim * 0.45) * 0.98, Math.cos(rim * 0.45) * 0.98]} anchor="end" offset={[-4, -4]}>ρ = 1</Tag>
        <Tag at={[Math.sin(rim) * 1.12, Math.cos(rim) * 1.12]} anchor="start" offset={[6, -2]}>rim</Tag>
      </Plane>
      <div className="mt-4">
        <ControlGrid max={2}>
          <RangeField name="c" message="c must be between 0 and 0.95 (c must be less than 1)" label="Plane height c" value={c} min={L.c.min} max={L.c.max} step={L.c.step} onChange={setC} format={(v) => fmtTrim(v, 4)} />
          <RangeField name="φ" label="Ray angle φ" value={phiDeg} min={L.phi.min} max={L.phi.max} step={L.phi.step} onChange={setPhiDeg} format={(v) => fmt(v, 0)} unit="°" />
        </ControlGrid>
      </div>
      <ButtonRow label="Actions">
        <ActionButton onClick={() => setC(SQRT_HALF)}>c = 1/√2</ActionButton>
        <ResetButton onClick={reset} />
      </ButtonRow>
      <Lines mono>
        <p>Rim angle arccos c = {f1(f.rimDeg)}°</p>
        {f.state === 'misses' ? (
          <p className="font-semibold">Entry ρ = c / cos φ: ray misses the cap (φ is larger than the rim angle)</p>
        ) : (
          <>
            <p>Entry ρ = c / cos φ = {f4(f.entry ?? NaN)}</p>
            <p>Exit ρ = 1</p>
            <p>Length inside the solid = {f4(f.length ?? NaN)}</p>
          </>
        )}
        {f.state === 'grazes' ? <p className="font-semibold">ray grazes the rim</p> : null}
        <p>Cap volume V(c) = π(1 − c)²(2 + c)/3 = {f5(f.volume)}</p>
        {c === 0 ? <p>c = 0: the plane is the equator, rim angle 90°, half a ball (2π/3)</p> : null}
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">the unit sphere ρ = 1 and the shaded cap above z = c</LegendItem>
        <LegendItem series="lib-c2">the part of the ray inside the solid (grey elsewhere)</LegendItem>
        <LegendItem series="lib-c4">entry point at ρ = c sec φ</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── f16-4 ───────── */

function F164Fig() {
  const A = F164.a
  const B = F164.b
  const aEntry = rz(A.entryRho, A.rayPhi)
  const aExit = rz(A.exitRho, A.rayPhi)
  const aRim = rz(A.rimRho, A.rimPhi)
  const bEntry = rz(B.entryRho, B.rayPhi)
  const bExit = rz(B.exitRho, B.rayPhi)
  const bRim = rz(1, B.rimPhi)
  const circleA = (t: number): Vec2 => [Math.sin(t), 1 + Math.cos(t)]
  const regionA = useMemo<Vec2[]>(() => {
    const pts: Vec2[] = [[0, 1], [1, 1]]
    for (let i = 1; i <= 40; i++) pts.push(circleA((PI / 2) * (1 - i / 40)))
    return pts
  }, [])
  const regionB = useMemo<Vec2[]>(() => {
    const rim = Math.PI / 4
    const pts: Vec2[] = [[0, B.planeZ], [Math.sin(rim), B.planeZ]]
    for (let i = 1; i <= 40; i++) pts.push([Math.sin(rim * (1 - i / 40)), Math.cos(rim * (1 - i / 40))])
    return pts
  }, [B.planeZ])
  return (
    <Fig
      id="f16-4"
      number="16.6"
      title="Two cross-sections that set the limits: the sphere through the origin, ρ = 2 cos φ, cut by the plane z = 1."
      note="In each panel a ray from the origin at angle φ from the vertical axis enters the solid at the plane and leaves at the sphere. Read the lower limit of ρ from the plane, the upper limit from the sphere, and the largest φ from the rim ray."
    >
      <PanelGrid cols={2}>
        <Panel title="(a) sphere ρ = 2 cos φ and plane z = 1">
          <Plane x={[0, 1.5]} y={[0, 2.2]} tickStep={0.5} maxHeight={440} axisLabels={['r', 'z']} label="Panel (a), the (r, z) half-plane: the circle r² + (z − 1)² = 1 of radius 1 centred at (0, 1), the dashed line z = 1 and the shaded region D, the part of the disc above z = 1. A ray at φ = π/6 enters at the plane at ρ = sec(π/6) = 1.1547, the point (0.5774, 1.0), and leaves the circle at ρ = 2 cos(π/6) = 1.7321, the point (0.8660, 1.5). The rim ray at φ = π/4 hits the circle at ρ = √2, the point (1, 1).">
            <Poly pts={regionA} series="lib-c3" opacity={0.25} width={0} />
            <ParamPlot p={circleA} t={[0, PI]} series="lib-c1" width={2.5} samples={90} />
            <Segment a={[0, 1]} b={[1.5, 1]} className="stroke-[var(--lib-c2)]" dashed width={2} />
            <Segment a={[0, 0]} b={aExit} className="stroke-ink" width={1.5} />
            <Segment a={[0, 0]} b={aRim} className="stroke-ink" dashed width={1.5} />
            <SeriesDot at={aEntry} series="lib-c4" r={5} />
            <SeriesDot at={aExit} series="lib-c1" r={5} />
            <Tag at={[1.0, 1.55]} anchor="start" offset={[8, -4]} series="lib-c1">ρ = 2 cos φ</Tag>
            <Tag at={[1.5, 1]} anchor="end" offset={[-4, -8]} series="lib-c2">ρ = sec φ</Tag>
            <Tag at={aEntry} anchor="end" offset={[-8, 16]} series="lib-c4">enter</Tag>
            <Tag at={aExit} anchor="start" offset={[8, -2]} series="lib-c1">leave</Tag>
            <Tag at={[0.18, 0.34]} anchor="start" offset={[2, 0]}>φ</Tag>
            <Tag at={aRim} anchor="start" offset={[6, 16]}>rim φ = π/4</Tag>
            <Tag at={[0.2, 1.5]} anchor="start">D</Tag>
          </Plane>
        </Panel>
        <Panel title="(b) the cap of Worked example 16.8">
          <Plane x={[0, 1.5]} y={[0, 2.2]} tickStep={0.5} maxHeight={440} axisLabels={['r', 'z']} label="Panel (b), the (r, z) half-plane: the unit circle r² + z² = 1, the dashed line z = 1/√2 = 0.7071 and the shaded cap above it. A ray at φ = π/6 enters at ρ = 0.7071 / cos(π/6) = 0.8165 and leaves at ρ = 1. The rim ray at φ = π/4 passes through (0.7071, 0.7071).">
            <Poly pts={regionB} series="lib-c3" opacity={0.25} width={0} />
            <ParamPlot p={(t) => [Math.sin(t), Math.cos(t)]} t={[0, PI / 2]} series="lib-c1" width={2.5} samples={90} />
            <Segment a={[0, B.planeZ]} b={[1.5, B.planeZ]} className="stroke-[var(--lib-c2)]" dashed width={2} />
            <Segment a={[0, 0]} b={bExit} className="stroke-ink" width={1.5} />
            <Segment a={[0, 0]} b={bRim} className="stroke-ink" dashed width={1.5} />
            <SeriesDot at={bEntry} series="lib-c4" r={5} />
            <SeriesDot at={bExit} series="lib-c1" r={5} />
            <Tag at={[0.55, 0.95]} anchor="start" offset={[8, -6]} series="lib-c1">ρ = 1</Tag>
            <Tag at={[1.5, B.planeZ]} anchor="end" offset={[-4, -8]} series="lib-c2">ρ = c sec φ</Tag>
            <Tag at={bEntry} anchor="end" offset={[-8, 16]} series="lib-c4">enter</Tag>
            <Tag at={bExit} anchor="start" offset={[8, -6]} series="lib-c1">leave</Tag>
            <Tag at={[0.1, 0.2]} anchor="start" offset={[2, 0]}>φ</Tag>
            <Tag at={bRim} anchor="start" offset={[8, 18]}>rim φ = π/4</Tag>
          </Plane>
        </Panel>
      </PanelGrid>
      <Lines>
        <p>(a) entry ρ = sec(π/6) = {f4(A.entryRho)}, exit ρ = 2 cos(π/6) = {f4(A.exitRho)}; rim: sec φ = 2 cos φ at φ = π/4, ρ = √2 ≈ {f4(A.rimRho)}.</p>
        <p>(b) entry ρ = 0.7071 / cos(π/6) = {f4(B.entryRho)}, exit ρ = 1; rim φ = π/4.</p>
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">the sphere (solid curve)</LegendItem>
        <LegendItem series="lib-c2">the plane (dashed)</LegendItem>
        <LegendItem series="lib-c3">the region of the solid in this half-plane</LegendItem>
        <LegendItem series="lib-c4">entry point on the plane (exit point on the sphere is orange); the black dashed ray is the rim ray</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── f16-5 ───────── */

function F165Fig() {
  const G = F165
  const [pr, pz] = G.piece
  const k = pullFacts(pr, pz)
  const capPts = useMemo<Vec2[]>(() => {
    const pts: Vec2[] = [[-1, 1], [1, 1]]
    const n = 48
    for (let i = 1; i <= n; i++) {
      const a = PI / 4 + (PI / 2) * (i / n)
      pts.push([G.ballRadius * Math.cos(a), G.ballRadius * Math.sin(a)])
    }
    return pts
  }, [G.ballRadius])
  const L = G.pullLength
  const side = (s: 1 | -1) => {
    const u: Vec2 = [(s * pr) / k.rho, pz / k.rho]
    const tip: Vec2 = [L * u[0], L * u[1]]
    const vert: Vec2 = [0, L * u[1]]
    return { tip, vert }
  }
  const s1 = side(1)
  const s2 = side(-1)
  const ringP1: Vec2 = [G.ringR * Math.cos(G.ringTheta), G.ringR * Math.sin(G.ringTheta)]
  const ringP2: Vec2 = [-ringP1[0], -ringP1[1]]
  const horiz = k.horizontal
  const scale = 3
  const hv: Vec2 = [scale * horiz * Math.cos(G.ringTheta), scale * horiz * Math.sin(G.ringTheta)]
  return (
    <Fig
      id="f16-5"
      number="16.7"
      title="Gravitational pull of a small piece of a solid, and why only the vertical part survives."
      note="The pull of a piece of mass dM at distance ρ is G dM / ρ² along the line to it. Adding the pieces around the axis cancels all horizontal parts, leaving the vertical sum, in which ρ² in the denominator cancels against the ρ² in the volume element."
    >
      <PanelGrid cols={2}>
        <Panel title="Side view: the (r, z) half-plane">
          <Plane x={[-2.5, 2.5]} y={[-0.5, 3.5]} tickStep={1} maxHeight={420} axisLabels={['r', 'z']} label="Left panel, the (r, z) plane: the unit mass at the origin and the solid, the part of the ball of radius √2 above z = 1, with its rim at r = 1. Two pieces at (0.5, 1.5) and (−0.5, 1.5) each pull the mass along the line to them, with pull length 1/ρ² = 0.4. The vertical components, drawn solid, are equal; the horizontal components, drawn dashed, are equal and opposite. The resultant points along +z.">
            <Poly pts={capPts} series="lib-c1" opacity={0.3} width={1.5} />
            <Arrow from={[0, 0]} to={[0, 2 * s1.vert[1]]} series="lib-c4" width={6} />
            {[s1, s2].map((s, i) => (
              <g key={i}>
                <Arrow from={[0, 0]} to={s.tip} muted width={1.5} />
                <Arrow from={[0, 0]} to={s.vert} series="lib-c2" width={3} />
                <Arrow from={s.vert} to={s.tip} series="lib-c3" width={2.5} dashed />
              </g>
            ))}
            <SeriesDot at={[pr, pz]} series="lib-c1" r={5} />
            <SeriesDot at={[-pr, pz]} series="lib-c1" r={5} />
            <SeriesDot at={[0, 0]} series="lib-ink" r={5} />
            <Tag at={[0, 0]} anchor="start" offset={[10, 18]}>unit mass</Tag>
            <Tag at={[pr, pz]} anchor="start" offset={[8, -8]} series="lib-c1">P₁</Tag>
            <Tag at={[-pr, pz]} anchor="end" offset={[-8, -8]} series="lib-c1">P₂</Tag>
            <Tag at={[0, 2 * s1.vert[1]]} anchor="start" offset={[8, 0]} series="lib-c4">F_z only</Tag>
            <Tag at={[1, 1]} anchor="start" offset={[8, 14]}>rim r = 1</Tag>
          </Plane>
        </Panel>
        <Panel
          title="Top view of the ring r = 0.5"
          footer={
            <table className="mt-1 w-full max-w-xs border-collapse text-sm">
              <thead>
                <tr className="border-b border-line text-left text-ink-muted">
                  <th className="py-1 pr-3 font-normal">piece</th>
                  <th className="py-1 pr-3 font-normal">ρ</th>
                  <th className="py-1 pr-3 font-normal">φ</th>
                  <th className="py-1 font-normal">cos φ</th>
                </tr>
              </thead>
              <tbody className="font-mono text-ink">
                <tr>
                  <td className="py-1 pr-3">P₁</td>
                  <td className="py-1 pr-3">{f4(k.rho)}</td>
                  <td className="py-1 pr-3">{f2(k.phiDeg)}°</td>
                  <td className="py-1">{f4(k.cosPhi)}</td>
                </tr>
              </tbody>
            </table>
          }
        >
          <Plane x={[-1, 1]} y={[-1, 1]} tickStep={0.5} maxHeight={320} axisLabels={['x', 'y']} label="Right panel, top view of the ring of radius 0.5 around the axis: pieces at angle θ and θ + π. Their horizontal parts (drawn 3 times larger than in the side view) are equal and opposite and cancel, so the sum is zero.">
            <ParamPlot p={(t) => [G.ringR * Math.cos(t), G.ringR * Math.sin(t)]} t={[0, 2 * PI]} muted samples={90} width={1.5} />
            <Arrow from={[0, 0]} to={hv} series="lib-c3" width={3} />
            <Arrow from={[0, 0]} to={[-hv[0], -hv[1]]} series="lib-c3" width={3} />
            <SeriesDot at={ringP1} series="lib-c1" r={5} label="θ" labelOffset={[8, -6]} />
            <SeriesDot at={ringP2} series="lib-c1" r={5} label="θ + π" labelOffset={[-8, 16]} />
            <SeriesDot at={[0, 0]} series="lib-ink" r={4} />
            <Tag at={[0, -0.85]} anchor="middle" series="lib-c3">horizontal parts cancel: sum = 0</Tag>
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">the solid and the two pieces P₁ = (0.5, 1.5), P₂ = (−0.5, 1.5); ρ = {f4(k.rho)}, pull length 1/ρ² = {f2(k.len)} drawn at 0.4</LegendItem>
        <LegendItem series="lib-c2">vertical part of each pull: cos φ times the pull (equal for P₁ and P₂)</LegendItem>
        <LegendItem series="lib-c3">horizontal parts, equal and opposite (dashed)</LegendItem>
        <LegendItem series="lib-c4">the resultant: along +z only</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── dispatcher ───────── */

export function Ch16Visual({ id }: { id: string }) {
  switch (id) {
    case 'f16-1':
      return <F161Fig />
    case 'f16-2':
      return <F162Fig />
    case 'f16-3':
      return <F163Fig />
    case 'i16-1':
      return <I161Fig />
    case 'i16-2':
      return <I162Fig />
    case 'f16-4':
      return <F164Fig />
    case 'f16-5':
      return <F165Fig />
    default:
      return null
  }
}
