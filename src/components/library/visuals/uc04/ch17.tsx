import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton } from '@/components/long-form/chart-kit'
import { Scene3D, type Scene3DLabel, type Scene3DLine } from '@/components/library/surface-kit'
import { surfaceQuads } from '@/components/library/view3d'
import { AngleArc, Arrow, ButtonRow, FnPlot, LegendItem, Plane, Segment, fmt, type Vec2 } from '@/components/library/viz-kit'
import { Tag } from './field-kit'
import { Fig, LegendList, Lines, Panel, PanelGrid, RangeField, SeriesDot } from './shared'
import { axes3, faceQuad, rightAngle3, add3, scale3, sub3, unit3 } from './vec3'
import { TEXT_VIEW, arrow3, curve, cyl, cylinderPatch, lineOf, sph, sphereGrid, spherePatch, steps, tint, type P3, type Quad3 } from './solid3'
import {
  F171_LATTICE,
  F171_SCALE,
  F172,
  F173,
  F174,
  F175,
  I171_A,
  I171_DEFAULT,
  I171_LIMITS,
  I172_DEFAULT,
  I172_LIMITS,
  capFluxFacts,
  capFlux,
  capSamples,
  cylinderPatchFacts,
  f174Surface,
  lattice,
  liftFacts,
  pointSource,
  prismFacts,
  rotationY,
  rotationZ,
  slantFacts,
  sphereFlux,
  spherePatchFacts,
  tiltFacts,
} from './math-ch17'

const PI = Math.PI
const O3: P3 = [0, 0, 0]
type Box = [[number, number], [number, number], [number, number]]
const f1 = (v: number) => fmt(v, 1)
const f2 = (v: number) => fmt(v, 2)
const f3 = (v: number) => fmt(v, 3)

/* ───────── f17-1 ───────── */

type FieldKind = 'source' | 'rotz' | 'roty'
const B171: Box = [[-3.3, 3.3], [-3.3, 3.3], [-3.3, 3.3]]

function FieldPanel({ kind, label }: { kind: FieldKind; label: string }) {
  const ax = useMemo(() => axes3([[-2.6, 2.6], [-2.6, 2.6], [-2.6, 2.6]]), [])
  const series = kind === 'source' ? 'lib-c1' : kind === 'rotz' ? 'lib-c2' : 'lib-c3'
  const { lines, dots } = useMemo(() => {
    const L: Scene3DLine[] = [...ax.lines]
    const D: { at: P3; series: 'lib-ink' }[] = []
    for (const p of lattice()) {
      const F = kind === 'source' ? pointSource(p) : kind === 'rotz' ? rotationZ(p) : rotationY(p)
      if (!F) continue // the field is undefined at the origin
      const k = kind === 'source' ? F171_SCALE.source : F171_SCALE.rotation
      if (Math.hypot(F[0], F[1], F[2]) < 1e-12) {
        D.push({ at: p, series: 'lib-ink' })
        continue
      }
      L.push(arrow3(p, add3(p, scale3(F, k)), series, 1.6))
    }
    if (kind === 'rotz') {
      L.push(lineOf([[0, 0, -2.4], [0, 0, 2.6]], 'lib-ink', 1.25, { dashed: true }))
      L.push(lineOf(curve((t) => [0.9 * Math.cos(t), 0.9 * Math.sin(t), 2.9], 0.3, 4.7, 30), 'lib-ink', 1.75, { arrow: 'end' }))
    }
    if (kind === 'roty') {
      L.push(lineOf([[0, -2.4, 0], [0, 2.6, 0]], 'lib-ink', 1.25, { dashed: true }))
      L.push(lineOf(curve((t) => [0.9 * Math.cos(t), 2.9, -0.9 * Math.sin(t)], 0.3, 4.7, 30), 'lib-ink', 1.75, { arrow: 'end' }))
    }
    return { lines: L, dots: D }
  }, [ax, kind, series])
  return <Scene3D view={TEXT_VIEW} bounds={B171} label={label} lines={lines} dots={dots} labels={ax.labels} maxHeight={300} aspectPad={6} />
}

function F171Fig() {
  return (
    <Fig
      id="f17-1"
      number="17.1"
      title="Three vector fields in space: a point source, rotation about the z-axis, rotation about the y-axis."
      note="Each arrow is the field vector drawn at its tail point. In (a) lengths fall off with distance from the origin; in (b) and (c) lengths grow with distance from the axis and the flow circulates around it. The field of (a) is not defined at the origin."
    >
      <PanelGrid cols={3}>
        <Panel title="(a) point source" footer="F = (x, y, z)/ρ³. Arrow length = 4 × |F|; no arrow at the origin, where F is not defined.">
          <FieldPanel kind="source" label="Panel (a), point source F = (x, y, z)/ρ³ at the 26 lattice points with coordinates in −2, 0, 2 (the origin omitted). All arrows point away from the origin and shrink with distance: magnitude 1/4 at (2, 0, 0), 1/8 at (2, 2, 0), 1/12 at (2, 2, 2). Arrow length is 4 times the magnitude." />
        </Panel>
        <Panel title="(b) rotation about z" footer="F = ω(−y, x, 0), ω = 1. Arrow length = 0.4 × |F|; a dot where F = 0 on the axis.">
          <FieldPanel kind="rotz" label="Panel (b), rotation about the z-axis F = (−y, x, 0). At (2, 0, z) the arrow is (0, 2, 0) and at (0, 2, z) it is (−2, 0, 0): the flow circulates counterclockwise seen from above, constant along z and zero on the axis x = y = 0, marked with dots. A dashed line marks the axis and a curved arrow shows the right-hand sense." />
        </Panel>
        <Panel title="(c) rotation about y" footer="F = ω(z, 0, −x), ω = 1. Arrow length = 0.4 × |F|; a dot where F = 0 on the axis.">
          <FieldPanel kind="roty" label="Panel (c), rotation about the y-axis F = (z, 0, −x). At (2, y, 0) the arrow is (0, 0, −2) and at (0, y, 2) it is (2, 0, 0): the flow circulates around the y-axis, constant along y and zero on the axis x = z = 0, marked with dots. A dashed line marks the axis and a curved arrow shows the right-hand sense." />
        </Panel>
      </PanelGrid>
      <Lines>
        <p>(a) |F| = 1/ρ²: 1/4 at (2, 0, 0), 1/8 at (2, 2, 0), 1/12 at (2, 2, 2). (b) at (2, 0, z): ⟨0, 2, 0⟩; at (0, 2, z): ⟨−2, 0, 0⟩. (c) at (2, y, 0): ⟨0, 0, −2⟩; at (0, y, 2): ⟨2, 0, 0⟩.</p>
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">(a) F = (x, y, z)/ρ³, drawn at the 26 lattice points with coordinates in {F171_LATTICE.join(', ')}</LegendItem>
        <LegendItem series="lib-c2">(b) F = (−y, x, 0), rotation about z</LegendItem>
        <LegendItem series="lib-c3">(c) F = (z, 0, −x), rotation about y</LegendItem>
        <LegendItem series="lib-ink">the rotation axis (dashed) with the right-hand sense, and the points where F = 0</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── f17-2 ───────── */

const B172: Box = [[-0.5, 3.5], [-0.5, 2.5], [-1, 3.5]]

function F172Fig() {
  const { n, e1, e2, F } = F172
  const k = prismFacts()
  const c = k.centre
  const top = add3(c, F)
  const foot = sub3(top, scale3(n, k.height))
  const ax = useMemo(() => axes3(B172), [])
  const quads = useMemo<Quad3[]>(() => {
    const p00 = O3
    const p10 = e1
    const p11 = add3(e1, e2)
    const p01 = e2
    const q = (a: P3, b: P3, cc: P3, d: P3) => faceQuad(a, b, cc, d)
    const prism = [
      q(add3(p00, F), add3(p10, F), add3(p11, F), add3(p01, F)),
      q(p00, p10, add3(p10, F), add3(p00, F)),
      q(p10, p11, add3(p11, F), add3(p10, F)),
      q(p11, p01, add3(p01, F), add3(p11, F)),
      q(p01, p00, add3(p00, F), add3(p01, F)),
    ]
    return [...tint(prism, 'lib-c2', 0.1), ...tint([q(p00, p10, p11, p01)], 'lib-c1', 0.5)]
  }, [e1, e2, F])
  const lines = useMemo<Scene3DLine[]>(() => {
    const p: P3[] = [O3, e1, add3(e1, e2), e2]
    const L: Scene3DLine[] = [...ax.lines]
    for (let i = 0; i < 4; i++) {
      L.push(lineOf([p[i], p[(i + 1) % 4]], 'lib-c2', 1.25))
      L.push(lineOf([add3(p[i], F), add3(p[(i + 1) % 4], F)], 'lib-c2', 1.25))
      L.push(lineOf([p[i], add3(p[i], F)], 'lib-c2', 1.25))
    }
    L.push(arrow3(c, top, 'lib-c3', 3.25))
    L.push(arrow3(c, add3(c, n), 'lib-ink', 3))
    L.push(lineOf([top, foot], 'lib-c4', 2.5, { dashed: true }))
    const dir = unit3(sub3(c, foot))
    if (dir) L.push(lineOf(rightAngle3(foot, n, dir, 0.18), 'lib-ink', 1.25))
    return L
  }, [ax, e1, e2, F, n, c, top, foot])
  const labels: Scene3DLabel[] = [
    ...ax.labels,
    { at: c, text: 'area dS = 1', series: 'lib-c1', anchor: 'end', offset: [-10, 14] },
    { at: top, text: `F = ⟨2, 1, 3⟩`, series: 'lib-c3', offset: [10, -6] },
    { at: add3(c, n), text: 'n', series: 'lib-ink', offset: [8, 6] },
    { at: scale3(add3(top, foot), 0.5), text: `height = F · n = ${f1(k.height)}`, series: 'lib-c4', offset: [10, 4] },
    { at: scale3(add3(c, top), 0.5), text: `volume per unit time = ${f1(k.volume)}`, series: 'lib-c2', anchor: 'end', offset: [-12, -10] },
  ]
  return (
    <Fig
      id="f17-2"
      number="17.2"
      title="Fluid crossing a small patch of surface fills a slanted prism whose height is F · n."
      note="The prism is the fluid that crosses the patch in one unit of time. Its height is the component of F along the unit normal n, so its volume is (F · n) times the patch area. If F is tangent to the patch the prism is flat and nothing crosses."
    >
      <Scene3D
        view={TEXT_VIEW}
        bounds={B172}
        label="A unit-square patch through the origin with unit normal n = (0, 0.6, 0.8), spanned by (1, 0, 0) and (0, 0.8, −0.6), area dS = 1. The field F = (2, 1, 3) is attached to the centre of the patch, and the slanted prism on the patch with fourth edge F is drawn. The segment from the centre of the top face to the plane of the patch, perpendicular to it, has length F · n = 3.0 and a right-angle mark at its foot. The volume per unit time is 3.0."
        quads={quads}
        quadStroke="none"
        lines={lines}
        dots={[{ at: c, series: 'lib-ink', r: 3 }]}
        labels={labels}
        maxHeight={460}
        aspectPad={80}
      />
      <Lines>
        <p>n = ⟨0, 0.6, 0.8⟩, e₂ · n = {f2(k.e2DotN)}, |e₂| = {f2(k.e2Len)}; F · n = 0.6 + 2.4 = {f1(k.height)}; volume = area × height = {f1(k.area)} × {f1(k.height)} = {f1(k.volume)}.</p>
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">the patch, dS = 1</LegendItem>
        <LegendItem series="lib-c2">the prism: the fluid that crosses in one unit of time</LegendItem>
        <LegendItem series="lib-c3">the field F = ⟨2, 1, 3⟩ at the centre; the black arrow is the unit normal n</LegendItem>
        <LegendItem series="lib-c4">the height F · n (dashed), perpendicular to the patch</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── f17-3 ───────── */

function F173Fig() {
  const C = F173.cylinder
  const S = F173.sphere
  const cf = cylinderPatchFacts(C.a, C.dTheta, C.dz)
  const sf = spherePatchFacts(S.a, S.phi0, S.dPhi, S.dTheta)
  const bC: Box = [[0, 2.5], [0, 2.5], [0, 3.3]]
  const bS: Box = [[0, 2.5], [0, 2.5], [0, 2.5]]
  const axC = useMemo(() => axes3(bC), []) // eslint-disable-line react-hooks/exhaustive-deps
  const axS = useMemo(() => axes3(bS), []) // eslint-disable-line react-hooks/exhaustive-deps
  const cylLines = useMemo<Scene3DLine[]>(() => {
    const L: Scene3DLine[] = [...axC.lines]
    for (const t of steps(0, PI / 2, PI / 12)) L.push(lineOf([cyl(C.a, t, 0), cyl(C.a, t, C.zMax)], 'muted', 0.8, { opacity: 0.55 }))
    for (const z of steps(0, C.zMax, 0.5)) L.push(lineOf(curve((t) => cyl(C.a, t, z), 0, PI / 2, 24), 'muted', 0.8, { opacity: 0.55 }))
    const tc = C.theta0 + C.dTheta / 2
    const zc = C.z0 + C.dz / 2
    const nrm: P3 = [Math.cos(tc), Math.sin(tc), 0]
    L.push(arrow3(cyl(C.a, tc, zc), add3(cyl(C.a, tc, zc), scale3(nrm, 0.8)), 'lib-ink', 3))
    return L
  }, [axC, C])
  const cylQuads = useMemo(() => tint(cylinderPatch(C.a, [C.theta0, C.theta0 + C.dTheta], [C.z0, C.z0 + C.dz], 6, 2), 'lib-c1', 0.6), [C])
  const cylLabels: Scene3DLabel[] = [
    ...axC.labels,
    { at: cyl(C.a, C.theta0 + C.dTheta / 2, C.z0), text: `a dθ = ${f1(cf.sideTheta)}`, series: 'lib-c1', anchor: 'start', offset: [10, 18] },
    { at: cyl(C.a, C.theta0, C.z0 + C.dz / 2), text: `dz = ${f1(cf.sideZ)}`, series: 'lib-c1', anchor: 'end', offset: [-10, 4] },
    { at: cyl(C.a, C.theta0 + C.dTheta / 2, C.z0 + C.dz / 2), text: 'n', series: 'lib-ink', offset: [18, -8] },
  ]
  const sphLines = useMemo<Scene3DLine[]>(() => {
    const L: Scene3DLine[] = [...axS.lines]
    L.push(...sphereGrid(S.a, steps(0, PI / 2, PI / 12), steps(0, PI / 2, PI / 12), [0, PI / 2], [0, PI / 2], 'muted', 0.8, 0.55))
    const pc = S.phi0 + S.dPhi / 2
    const tc = S.theta0 + S.dTheta / 2
    const p = sph(S.a, pc, tc)
    L.push(arrow3(p, scale3(p, 1.4), 'lib-ink', 3))
    return L
  }, [axS, S])
  const sphQuads = useMemo(() => tint(spherePatch(S.a, [S.phi0, S.phi0 + S.dPhi], [S.theta0, S.theta0 + S.dTheta], 3, 4), 'lib-c1', 0.6), [S])
  const sphLabels: Scene3DLabel[] = [
    ...axS.labels,
    { at: sph(S.a, S.phi0 + S.dPhi / 2, S.theta0), text: `a dφ = ${f1(sf.sidePhi)}`, series: 'lib-c1', anchor: 'end', offset: [-10, 6] },
    { at: sph(S.a, S.phi0, S.theta0 + S.dTheta / 2), text: `a sin φ dθ = ${f3(sf.sideTheta)}`, series: 'lib-c1', anchor: 'start', offset: [12, -2] },
    { at: scale3(sph(S.a, S.phi0 + S.dPhi / 2, S.theta0 + S.dTheta / 2), 1.4), text: 'n', series: 'lib-ink', offset: [8, -4] },
  ]
  return (
    <Fig
      id="f17-3"
      number="17.3"
      title="Curved rectangles on a cylinder and on a sphere, with their areas."
      note="In each panel the highlighted piece is almost a rectangle; its area is the product of its two side lengths. Near the pole of the sphere the sides along the parallels shrink by the factor sin φ, so equal steps in θ cover less surface."
    >
      <PanelGrid cols={2}>
        <Panel title="(a) cylinder x² + y² = 4" footer="dS = a dθ dz; this patch: 0.8 × 0.5 = 0.4">
          <Scene3D view={TEXT_VIEW} bounds={bC} label="Panel (a): the quarter of the cylinder of radius 2 and height 3 with 0 ≤ θ ≤ π/2 drawn as a grid with lines every π/12 in θ and every 0.5 in z. The patch θ from π/6 to π/6 + 0.4, z from 1 to 1.5 is highlighted: its sides are a dθ = 0.8 and dz = 0.5, area 0.4, with the outward unit normal drawn at its centre." quads={cylQuads} quadStroke="none" lines={cylLines} labels={cylLabels} maxHeight={380} aspectPad={40} />
        </Panel>
        <Panel title="(b) sphere of radius 2, first octant" footer="dS = a² sin φ dφ dθ; this patch: 4 × 0.866 × 0.3 × 0.4 = 0.416">
          <Scene3D view={TEXT_VIEW} bounds={bS} label="Panel (b): the octant x, y, z ≥ 0 of the sphere of radius 2 drawn as a grid with lines every π/12 in φ and θ. The patch φ from π/3 to π/3 + 0.3, θ from 0.5 to 0.9 is highlighted: its sides are a dφ = 0.6 along the meridian and a sin φ dθ = 0.693 along the parallel, area 0.416, with the outward normal drawn radially at its centre." quads={sphQuads} quadStroke="none" lines={sphLines} labels={sphLabels} maxHeight={380} aspectPad={40} />
        </Panel>
      </PanelGrid>
      <Lines>
        <p>(a) area = {f1(cf.sideTheta)} × {f1(cf.sideZ)} = {f1(cf.area)}. (b) area = a² sin φ dφ dθ = {f3(sf.area)}; the side along the parallel is a sin(π/3) dθ = {f3(sf.sideTheta)} (a dθ = 0.8 at the equator).</p>
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">the highlighted patch with its two side lengths</LegendItem>
        <LegendItem series="lib-ink">the outward unit normal n at the centre of the patch</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── i17-1 ───────── */

function I171Fig() {
  const a = I171_A
  const [Phi, setPhi] = useState<number>(I171_DEFAULT.PhiDeg)
  const k = useMemo(() => capFluxFacts(Phi), [Phi])
  const total = sphereFlux()
  const ax = useMemo(() => axes3([[-2.6, 2.6], [-2.6, 2.6], [-2.6, 2.6]]), [])
  const quads = useMemo<Quad3[]>(() => {
    const whole = tint(spherePatch(a, [0, PI], [0, 2 * PI], 12, 24), 'lib-c3', 0.08)
    const cap = Phi > 0 ? tint(spherePatch(a, [0, (Phi * PI) / 180], [0, 2 * PI], Math.max(2, Math.ceil(Phi / 15)), 24), 'lib-c1', 0.5) : []
    return [...whole, ...cap]
  }, [a, Phi])
  const lines = useMemo<Scene3DLine[]>(() => {
    const L: Scene3DLine[] = [...ax.lines]
    for (const p of capSamples(Phi)) L.push(arrow3(p, [p[0], p[1], p[2] + 0.25 * p[2]], 'lib-c2', 1.75))
    return L
  }, [ax, Phi])
  const bounds: Box = [[-2.6, 2.6], [-2.6, 2.6], [-2.6, 2.6]]
  const fluxText = f3(k.flux)
  return (
    <Fig
      id="i17-1"
      number="17.4"
      kind="Interactive"
      title="Flux of the field z k through a cap of a sphere, as the cap grows."
      note="The sphere has radius 2 and the field is z k. The shaded cap runs from the north pole down to the angle Φ. The flux counts F · n over the cap; it never decreases because F · n = z² / a is never negative."
    >
      <PanelGrid cols={2}>
        <Panel title="The cap on the sphere x² + y² + z² = 4">
          <Scene3D view={TEXT_VIEW} bounds={bounds} label={`The sphere of radius 2 with the cap from the north pole down to Φ = ${Phi} degrees shaded, and the field z k drawn as vertical arrows of length 0.25 times |z| at 20 sample points of the cap. Flux ${fluxText}, cap area ${f3(k.area)}.`} quads={quads} quadStroke="none" lines={lines} labels={ax.labels} maxHeight={380} aspectPad={20} />
        </Panel>
        <Panel title="Flux(Φ) against Φ">
          <Plane x={[0, 180]} y={[0, 38]} equal={false} aspect={0.8} maxHeight={380} tickStep={[30, 10]} axisLabels={['Φ (°)', 'flux']} label={`Flux of z k through the cap against the angle Φ from 0 to 180 degrees, rising from 0 to the final value 4π a³/3 = ${f2(total)} (dashed line). The marker is at Φ = ${Phi} degrees, flux ${fluxText}. The flux is exactly half of the final value at Φ = 90 degrees.`}>
            <Segment a={[0, total]} b={[180, total]} className="stroke-[var(--lib-c4)]" dashed width={1.75} />
            <FnPlot f={(x) => capFlux(x)} series="lib-c1" samples={180} width={2.5} />
            <Segment a={[Phi, 0]} b={[Phi, k.flux]} className="stroke-ink-muted" dashed width={1.25} />
            <SeriesDot at={[Phi, k.flux]} series="lib-c1" r={6} />
            <Tag at={[2, total]} anchor="start" offset={[4, -8]} series="lib-c4">final value 4πa³/3 = {f2(total)}</Tag>
          </Plane>
        </Panel>
      </PanelGrid>
      <div className="mt-4">
        <ControlGrid max={1}>
          <RangeField name="Φ" label="Φ" value={Phi} min={I171_LIMITS.min} max={I171_LIMITS.max} step={I171_LIMITS.step} onChange={setPhi} format={(v) => fmt(v, 0)} unit="°" />
        </ControlGrid>
      </div>
      <ButtonRow label="Actions">
        <ResetButton onClick={() => setPhi(I171_DEFAULT.PhiDeg)} />
      </ButtonRow>
      <Lines mono>
        <p>Flux = (2π a³/3)(1 − cos³ Φ) = {f3(k.flux)}</p>
        <p>Cap area = 2π a² (1 − cos Φ) = {f3(k.area)}</p>
        <p>Fraction of final flux = Flux / (4π a³/3) = {f3(k.fraction)}</p>
        <p>Mean F · n over the cap = {k.mean === null ? 'n/a (empty cap)' : f3(k.mean)}</p>
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">the cap 0 ≤ φ ≤ Φ, 0 ≤ θ ≤ 2π</LegendItem>
        <LegendItem series="lib-c2">the field z k at 20 sample points (length 0.25 |z|; downward below the equator)</LegendItem>
        <LegendItem series="lib-c4">the final value 4π a³/3 = 33.51 (whole sphere)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── f17-4 ───────── */

const B174: Box = [[-0.2, 1], [-0.2, 1], [0, 2]]

function F174Fig() {
  const { x, y, dx, dy } = F174
  const k = liftFacts(x, y, dx, dy)
  const P = k.base
  const PA = add3(P, k.A)
  const PB = add3(P, k.B)
  const PAB = add3(PA, k.B)
  const ax = useMemo(() => axes3([[0, 1], [0, 1], [0, 2]]), [])
  const quads = useMemo<Quad3[]>(() => {
    const surf = tint(surfaceQuads(f174Surface, [0, 1], [0, 1], 10, [0, 2]), 'lib-c1', 0.3)
    const rect = tint([faceQuad([x, y, 0], [x + dx, y, 0], [x + dx, y + dy, 0], [x, y + dy, 0])], 'lib-c3', 0.4)
    const para = tint([faceQuad(P, PA, PAB, PB)], 'lib-c2', 0.5)
    return [...surf, ...rect, ...para]
  }, [x, y, dx, dy, P, PA, PB, PAB])
  const lines = useMemo<Scene3DLine[]>(() => {
    const L: Scene3DLine[] = [...ax.lines]
    for (const c of [P, PA, PAB, PB]) L.push(lineOf([c, [c[0], c[1], 0]], 'muted', 1.25, { dashed: true }))
    L.push(lineOf([[x, y, 0], [x + dx, y, 0], [x + dx, y + dy, 0], [x, y + dy, 0], [x, y, 0]], 'lib-c3', 1.5))
    L.push(arrow3(P, PA, 'lib-c2', 3))
    L.push(arrow3(P, PB, 'lib-c4', 3))
    L.push(arrow3(P, add3(P, k.AxB), 'lib-ink', 3.5))
    return L
  }, [ax, x, y, dx, dy, P, PA, PB, PAB, k.AxB])
  const labels: Scene3DLabel[] = [
    ...ax.labels,
    { at: PA, text: 'A = (0.4, 0, 0.4)', series: 'lib-c2', offset: [10, 6] },
    { at: PB, text: 'B = (0, 0.4, 0.4)', series: 'lib-c4', anchor: 'end', offset: [-10, 6] },
    { at: add3(P, k.AxB), text: 'A × B = (−f_x, −f_y, 1) dx dy = (−0.16, −0.16, 0.16)', series: 'lib-ink', anchor: 'end', offset: [-8, 6] },
    { at: [x + dx / 2, y + dy / 2, 0], text: 'dx dy', series: 'lib-c3', offset: [10, 16] },
  ]
  return (
    <Fig
      id="f17-4"
      number="17.5"
      title="A small rectangle in the xy-plane lifted to a parallelogram on the surface z = x² + y²."
      note="The rectangle dx by dy below is lifted onto the surface; its sides become A and B. Their cross product is perpendicular to the surface and its length is the area of the lifted piece. Its k-component is always dx dy, so it points up. Here dx and dy are drawn large for visibility, and the true piece is curved."
    >
      <Scene3D
        view={TEXT_VIEW}
        bounds={B174}
        label="The surface z = x² + y² over the unit square as a translucent mesh, with the rectangle dx = dy = 0.4 starting at (0.5, 0.5) in the xy-plane, lifted to the parallelogram with sides A = (0.4, 0, 0.4) and B = (0, 0.4, 0.4) from the lifted corner (0.5, 0.5, 0.5). Dashed vertical lines join its corners to the rectangle. The black arrow A × B = (−0.16, −0.16, 0.16) of length 0.277 is perpendicular to the parallelogram."
        quads={quads}
        quadStroke="none"
        lines={lines}
        dots={[{ at: P, series: 'lib-ink', r: 3.5 }]}
        labels={labels}
        maxHeight={460}
        aspectPad={90}
      />
      <Lines>
        <p>f_x = 2x = {fmt(k.fx, 0)}, f_y = 2y = {fmt(k.fy, 0)} at (0.5, 0.5). A × B = ({f2(k.AxB[0])}, {f2(k.AxB[1])}, {f2(k.AxB[2])}) = 0.16 (−1, −1, 1); its length 0.16 √3 = {f3(k.area)} is the area of the parallelogram.</p>
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">the surface z = x² + y²</LegendItem>
        <LegendItem series="lib-c3">the rectangle dx × dy in the xy-plane</LegendItem>
        <LegendItem series="lib-c2">the lifted parallelogram, with side A = (dx, 0, f_x dx)</LegendItem>
        <LegendItem series="lib-c4">side B = (0, dy, f_y dy)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── i17-2 ───────── */

function I172Fig() {
  const D = I172_DEFAULT
  const L = I172_LIMITS
  const [a, setA] = useState<number>(D.a)
  const [b, setB] = useState<number>(D.b)
  const [F1, setF1] = useState<number>(D.F[0])
  const [F2, setF2] = useState<number>(D.F[1])
  const [F3, setF3] = useState<number>(D.F[2])
  const F: P3 = [F1, F2, F3]
  const k = useMemo(() => tiltFacts(a, b, F), [a, b, F1, F2, F3]) // eslint-disable-line react-hooks/exhaustive-deps
  const reset = () => {
    setA(D.a)
    setB(D.b)
    setF1(D.F[0])
    setF2(D.F[1])
    setF3(D.F[2])
  }
  const centre = useMemo<P3>(() => [0.5, 0.5, 1 - (a + b) / 2], [a, b])
  const Ftip = add3(centre, scale3(F, 0.25))
  const nTip = add3(centre, scale3(k.unitNormal, 0.8))
  const zs = [0, ...k.corners.map((c) => c[2]), Ftip[2], nTip[2]]
  const bounds: Box = [[-1, 2], [-1, 2], [Math.floor(Math.min(...zs) - 0.3), Math.ceil(Math.max(...zs) + 0.3)]]
  const ax = useMemo(() => axes3([[0, 1.4], [0, 1.4], [0, 1]]), [])
  const quads = useMemo<Quad3[]>(() => {
    const [c0, c1, c2, c3] = k.corners
    return [
      ...tint([faceQuad(c0, c1, c2, c3)], 'lib-c1', 0.5),
      ...tint([faceQuad([0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0])], 'lib-c3', 0.25),
    ]
  }, [k.corners])
  const lines = useMemo<Scene3DLine[]>(() => {
    const L2: Scene3DLine[] = [...ax.lines]
    for (const c of k.corners) L2.push(lineOf([c, [c[0], c[1], 0]], 'muted', 1, { dashed: true, opacity: 0.8 }))
    L2.push(lineOf([...k.corners, k.corners[0]], 'lib-c1', 2))
    L2.push(arrow3(centre, Ftip, 'lib-c2', 3))
    L2.push(arrow3(centre, nTip, 'lib-ink', 3))
    return L2
  }, [ax, k.corners, centre, Ftip, nTip])
  const labels: Scene3DLabel[] = [
    ...ax.labels,
    { at: Ftip, text: 'F', series: 'lib-c2', offset: [8, -4] },
    { at: nTip, text: 'n', series: 'lib-ink', offset: [8, -6] },
    { at: [0.5, 0.5, 0], text: 'shadow, area 1', series: 'lib-c3', anchor: 'middle', offset: [0, 18] },
  ]
  const fluxText = k.tangent ? '0.000: F is tangent to the patch' : f3(k.flux)
  return (
    <Fig
      id="i17-2"
      number="17.6"
      kind="Interactive"
      title="Tilting a plane patch: the oriented area element and the flux of a constant field."
      note="The patch lies over the unit square. Changing a and b tilts it; the shadow area stays 1 while the true area grows. The flux of a constant field is the dot product of F with the vector (a, b, 1). A vertical plane would be the singular case; it cannot be written as z = c − a x − b y."
    >
      <Scene3D
        view={TEXT_VIEW}
        bounds={bounds}
        label={`The plane patch z = 1 − (${f1(a)}) x − (${f1(b)}) y over the unit square, its shadow in the xy-plane, the unit normal n and the constant field F = (${f1(F1)}, ${f1(F2)}, ${f1(F3)}) at the centre of the patch. True area ${f3(k.area)}, flux ${fluxText}.`}
        quads={quads}
        quadStroke="none"
        lines={lines}
        dots={[{ at: centre, series: 'lib-ink', r: 3 }]}
        labels={labels}
        maxHeight={440}
        aspectPad={30}
      />
      <div className="mt-4">
        <ControlGrid max={3}>
          <RangeField name="a" label="a" value={a} min={L.tilt.min} max={L.tilt.max} step={L.tilt.step} onChange={setA} format={f1} />
          <RangeField name="b" label="b" value={b} min={L.tilt.min} max={L.tilt.max} step={L.tilt.step} onChange={setB} format={f1} />
          <span className="hidden @min-[60rem]:block" aria-hidden="true" />
          <RangeField name="F₁" label="F₁" value={F1} min={L.field.min} max={L.field.max} step={L.field.step} onChange={setF1} format={f1} />
          <RangeField name="F₂" label="F₂" value={F2} min={L.field.min} max={L.field.max} step={L.field.step} onChange={setF2} format={f1} />
          <RangeField name="F₃" label="F₃" value={F3} min={L.field.min} max={L.field.max} step={L.field.step} onChange={setF3} format={f1} />
        </ControlGrid>
      </div>
      <ButtonRow label="Actions">
        <ResetButton onClick={reset} />
      </ButtonRow>
      <Lines mono>
        <p>n dS = (a, b, 1) dx dy = ({f2(k.nds[0])}, {f2(k.nds[1])}, {f2(k.nds[2])})</p>
        <p className="font-semibold">Flux = F₁a + F₂b + F₃ = {fluxText}</p>
        <p>True area = √(1 + a² + b²) = {f3(k.area)}</p>
        <p>cos α = 1/area = {f3(k.cosAlpha)}</p>
        <p>F · n (unit normal) = {f3(k.fDotN)}</p>
        <p>Check: (F · n) × area = {f3(k.check)}</p>
        {a === 0 && b === 0 ? <p>a = b = 0: horizontal patch, area 1, flux = F₃</p> : null}
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">the patch z = 1 − a x − b y over 0 ≤ x, y ≤ 1</LegendItem>
        <LegendItem series="lib-c3">its shadow, the unit square in the xy-plane (area 1)</LegendItem>
        <LegendItem series="lib-c2">the field F at the centre (drawn at 0.25 of its length); the black arrow is the unit normal n</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── f17-5 ───────── */

function SlantPanel({ N, patchX, c0, label, dsText }: { N: P3; patchX: [number, number]; c0: number; label: string; dsText: string }) {
  const s = slantFacts(N[0], N[2])
  const z = (x: number) => c0 + s.slope * x
  const pA: Vec2 = [patchX[0], z(patchX[0])]
  const pB: Vec2 = [patchX[1], z(patchX[1])]
  const mid: Vec2 = [(pA[0] + pB[0]) / 2, (pA[1] + pB[1]) / 2]
  const nAng = Math.atan2(N[2], N[0])
  const xEnd = -c0 / s.slope
  const nTip: Vec2 = [mid[0] + N[0], mid[1] + N[2]]
  return (
    <Plane x={[0, 3]} y={[0, 3]} tickStep={1} maxHeight={380} axisLabels={['x', 'z']} label={label}>
      <Segment a={[0, c0]} b={[xEnd, 0]} className="stroke-[var(--lib-c1)]" width={3} />
      <Segment a={pA} b={[pA[0], 0]} className="stroke-ink-muted" dashed width={1.25} />
      <Segment a={pB} b={[pB[0], 0]} className="stroke-ink-muted" dashed width={1.25} />
      <Segment a={pA} b={pB} className="stroke-[var(--lib-c2)]" width={6} />
      <Segment a={[patchX[0], 0]} b={[patchX[1], 0]} className="stroke-[var(--lib-c3)]" width={6} />
      <Segment a={mid} b={[mid[0], mid[1] + 1.1]} className="stroke-ink-muted" dashed width={1.25} />
      <Arrow from={mid} to={nTip} series="lib-ink" width={2.5} />
      <AngleArc at={mid} from={nAng} sweep={PI / 2 - nAng} r={0.5} series="lib-c4" width={2} arrow={false} />
      <Tag at={nTip} anchor="start" offset={[8, -4]}>N = ({fmt(N[0], N[0] === 1 ? 0 : 3)}, 0, 1)</Tag>
      <Tag at={[mid[0], mid[1] + 1.1]} anchor="middle" offset={[0, -6]}>k</Tag>
      <Tag at={mid} anchor="start" offset={[10, -26]} series="lib-c4">α = {fmt(s.alphaDeg, 0)}°</Tag>
      <Tag at={pA} anchor="end" offset={[-8, -6]} series="lib-c2">patch</Tag>
      <Tag at={[(patchX[0] + patchX[1]) / 2, 0]} anchor="middle" offset={[0, -10]} series="lib-c3">shadow dA</Tag>
      <Tag at={[0.1, 2.85]} anchor="start">{dsText}</Tag>
    </Plane>
  )
}

function F175Fig() {
  const A = F175.a
  const B = F175.b
  const sa = slantFacts(A.N[0], A.N[2])
  const sb = slantFacts(B.N[0], B.N[2])
  return (
    <Fig
      id="f17-5"
      number="17.7"
      title="A slanted patch has more area than its shadow: dA = dS cos α."
      note="A rectangle with one horizontal side and one slanted side keeps its horizontal side and loses the factor cos α on the slanted one. The same angle is the angle between the normal N and the vertical vector k. For α = 90° (a vertical surface) the shadow collapses to zero and the formula fails."
    >
      <PanelGrid cols={2}>
        <Panel title="(a) N = (1, 0, 1), α = 45°">
          <SlantPanel N={A.N} patchX={[0.5, 1.5]} c0={2.6} dsText="dS = √2 dA" label="Panel (a), side view in the xz-plane: the surface z = 2.6 − x with normal N = (1, 0, 1), α = 45 degrees. The patch from x = 0.5 to x = 1.5 has true length √2 = 1.414; its shadow on the x-axis from 0.5 to 1.5 has length 1, ratio cos 45° = 0.707. The third side, along y, is unchanged. The normal N and the vertical k with the angle α between them are drawn at the patch centre." />
        </Panel>
        <Panel title="(b) N = (√3, 0, 1), α = 60°">
          <SlantPanel N={B.N} patchX={[0.5, 1]} c0={Math.sqrt(3) * 1.5} dsText="dS = 2 dA" label="Panel (b), side view in the xz-plane: the surface z = 1.5√3 − √3 x with normal N = (√3, 0, 1), α = 60 degrees. The patch of true length 1 from x = 0.5 to x = 1 has a shadow of length 0.5 = cos 60°. The normal N and the vertical k with the angle α between them are drawn at the patch centre." />
        </Panel>
      </PanelGrid>
      <Lines>
        <p>(a) dS = √2 dA (|N|/(N · k) = {f3(sa.ratioDSdA)}), n dS = N/(N · k) dA = (1, 0, 1) dA; cos α = {f3(sa.cosA)}.</p>
        <p>(b) dS = 2 dA (|N|/(N · k) = {f3(sb.ratioDSdA)}); cos α = {f3(sb.cosA)}.</p>
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">the surface seen edge-on</LegendItem>
        <LegendItem series="lib-c2">the patch, true length dS-side</LegendItem>
        <LegendItem series="lib-c3">its shadow on the x-axis, length cos α times as long (dashed lines project it)</LegendItem>
        <LegendItem series="lib-c4">the angle α between the normal N (black) and the vertical k (grey dashed)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── dispatcher ───────── */

export function Ch17Visual({ id }: { id: string }) {
  switch (id) {
    case 'f17-1':
      return <F171Fig />
    case 'f17-2':
      return <F172Fig />
    case 'f17-3':
      return <F173Fig />
    case 'i17-1':
      return <I171Fig />
    case 'f17-4':
      return <F174Fig />
    case 'i17-2':
      return <I172Fig />
    case 'f17-5':
      return <F175Fig />
    default:
      return null
  }
}
