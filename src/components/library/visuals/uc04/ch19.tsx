import { useEffect, useMemo, useRef, useState } from 'react'
import { ControlGrid, ResetButton } from '@/components/long-form/chart-kit'
import type { Scene3DDot, Scene3DLabel, Scene3DLine } from '@/components/library/surface-kit'
import { makeView, paramQuads } from '@/components/library/view3d'
import { ActionButton, ButtonRow, LegendItem, fmt } from '@/components/library/viz-kit'
import { RadioMenu } from './field-kit'
import { Fig, LegendList, Lines, Panel, PanelGrid, RangeField } from './shared'
import { ScenePanel, heads3, normalArrow, stickFigure, type Box3 } from './scene3'
import { TEXT_VIEW, arrow3, curve, cyl, cylinderPatch, discPatch, lineOf, revolvedGraph, sph, spherePatch, tint, type P3 } from './solid3'
import { add3, axes3, scale3 } from './vec3'
import {
  F193,
  F194,
  FIELDS19,
  I191_DEFAULT,
  I191_LIMITS,
  I192_DEFAULT,
  I192_LIMITS,
  I192_TURNS,
  MOBIUS_U,
  TORUS,
  anglesOf,
  capZ,
  cleanZero,
  hemisphereTiles,
  intoSurface,
  loopPoint,
  mobius,
  mobiusNormal,
  rimPoint,
  shrinkRange,
  tileBoundary,
  vortexCirculation,
  wavyZ,
  wheel,
  type FieldId,
} from './math-ch19'

const PI = Math.PI
const O3: P3 = [0, 0, 0]
const f1 = (v: number) => fmt(v, 1)
const f3 = (v: number) => fmt(cleanZero(v, 3), 3)
const f4 = (v: number) => fmt(cleanZero(v, 4), 4)
const ANGLES4 = [0, PI / 2, PI, (3 * PI) / 2]

/* ───────── f19-1 ───────── */

function F191Fig() {
  const s2 = Math.SQRT1_2
  const circ = (t: number): P3 => cyl(1, t, 0)
  const a = useMemo(() => {
    const T: P3 = [0, 1, 0]
    const d = intoSurface([0, 0, 1], T)
    const man = stickFigure([0, -1, 0], [0, 0, 1], [1, 0, 0], 0.45)
    return {
      quads: tint(discPatch(1, 0, 3, 24), 'lib-c1', 0.35),
      lines: [lineOf(curve(circ, 0, 2 * PI, 60), 'lib-c4', 4.5), ...heads3(circ, ANGLES4, 'lib-c4'), normalArrow(O3, [0, 0, 1], 'lib-ink', 0.5), normalArrow([0.5, 0, 0], [0, 0, 1], 'lib-ink', 0.5), normalArrow([1, 0, 0], d, 'lib-c2', 0.45, 2.5, { dashed: true }), ...man.lines],
      dots: [man.head],
    }
  }, [])
  const b = useMemo(() => {
    const d = intoSurface([1, 0, 0], [0, 1, 0])
    return {
      quads: tint(spherePatch(1, [0, PI / 2], [0, 2 * PI], 6, 24), 'lib-c1', 0.35),
      lines: [lineOf(curve(circ, 0, 2 * PI, 60), 'lib-c4', 4.5), ...heads3(circ, ANGLES4, 'lib-c4'), normalArrow([0, 0, 1], [0, 0, 1]), normalArrow([0.707, 0, 0.707], [1, 0, 1]), normalArrow([1, 0, 0], d, 'lib-c2', 0.4, 2.5, { dashed: true })],
    }
  }, [])
  const c = useMemo(() => {
    const rim = (t: number): P3 => cyl(1, t, 1)
    const d = intoSurface([-s2, 0, s2], [0, 1, 0])
    return {
      quads: tint(revolvedGraph((r) => r, 1, 6, 24), 'lib-c1', 0.35),
      lines: [lineOf(curve(rim, 0, 2 * PI, 60), 'lib-c4', 4.5), ...heads3(rim, ANGLES4, 'lib-c4'), normalArrow([0.5, 0, 0.5], [-1, 0, 1], 'lib-ink', 0.45), normalArrow([1, 0, 1], d, 'lib-c2', 0.45, 2.5, { dashed: true })],
    }
  }, [s2])
  const d = useMemo(() => {
    const bottom = (t: number): P3 => cyl(1, t, 0)
    const top = (t: number): P3 => cyl(1, -t, 1)
    return {
      quads: tint(cylinderPatch(1, [0, 2 * PI], [0, 1], 24, 3), 'lib-c1', 0.35),
      lines: [lineOf(curve(bottom, 0, 2 * PI, 60), 'lib-c4', 4.5), ...heads3(bottom, ANGLES4, 'lib-c4'), lineOf(curve(top, 0, 2 * PI, 60), 'lib-c4', 4.5), ...heads3(top, ANGLES4, 'lib-c4'), normalArrow([1, 0, 0.5], [1, 0, 0], 'lib-ink', 0.5), normalArrow([-1, 0, 0.5], [-1, 0, 0], 'lib-ink', 0.5)],
    }
  }, [])
  const e = useMemo(() => {
    const centre = (u: number) => mobius(u, 0)
    const lines: Scene3DLine[] = [lineOf(curve(centre, 0, 2 * PI, 72), 'muted', 1.25, { opacity: 0.7 })]
    MOBIUS_U.forEach((u, i) => {
      const edge = i === 0 || i === MOBIUS_U.length - 1
      lines.push(normalArrow(centre(u), mobiusNormal(u), 'lib-c3', 0.5, edge ? 4.5 : 2.5))
    })
    return { quads: tint(paramQuads((u, s) => mobius(u, s), [0, 2 * PI], [-0.3, 0.3], 48, 3), 'lib-c1', 0.35), lines }
  }, [])
  const box = (hi: number): Box3 => [[-1.3, 1.3], [-1.3, 1.3], [-0.2, hi]]
  return (
    <Fig
      id="f19-1"
      number="19.1"
      title="Compatible orientation: walk along the boundary with your head along n and the surface on your left."
      note="Thick curves are boundaries with their compatible directions; black arrows are the normals n. The dashed arrow n × T points from the curve into the surface in every orientable case. On the Möbius strip a normal carried once around comes back pointing the other way, so flux and Stokes' theorem cannot be formulated there."
    >
      <PanelGrid cols={3}>
        <Panel title="disk">
          <ScenePanel label="Panel (a), the unit disk in the plane z = 0 with normal k at the origin and at (0.5, 0, 0). Its boundary circle runs counterclockwise seen from above, with arrows at 0, 90, 180 and 270 degrees. At the boundary point (1, 0, 0), T = (0, 1, 0) and the dashed arrow n × T = (−1, 0, 0) points into the disk. A small stick figure stands on the boundary with its head along n." bounds={box(0.9)} quads={a.quads} lines={a.lines} dots={a.dots} max={260} />
        </Panel>
        <Panel title="hemisphere">
          <ScenePanel label="Panel (b), the upper unit hemisphere with outward normals of length 0.4 at (0, 0, 1) and (0.707, 0, 0.707). Its boundary circle runs counterclockwise seen from above. At (1, 0, 0), T = (0, 1, 0) and the dashed arrow n × T = (0, 0, 1) points up into the surface." bounds={box(1.4)} quads={b.quads} lines={b.lines} max={260} />
        </Panel>
        <Panel title="cone: n up and in">
          <ScenePanel label="Panel (c), the cone z = √(x² + y²), 0 ≤ z ≤ 1, with its vertex at the origin. The normal at (0.5, 0, 0.5) is (−1, 0, 1)/√2, up and toward the axis. The rim circle at z = 1 runs counterclockwise seen from above; at (1, 0, 1), T = (0, 1, 0) and the dashed arrow n × T, proportional to (−1, 0, −1), points down the cone into the surface." bounds={box(1.4)} quads={c.quads} lines={c.lines} max={260} />
        </Panel>
        <Panel title="cylinder: two curves">
          <ScenePanel label="Panel (d), the cylinder wall x² + y² = 1, 0 ≤ z ≤ 1 with outward normals i at (1, 0, 0.5) and −i at (−1, 0, 0.5). The bottom circle runs counterclockwise and the top circle clockwise, both seen from above." bounds={box(1.3)} quads={d.quads} lines={d.lines} max={260} />
        </Panel>
        <Panel title="Möbius strip: no orientation">
          <ScenePanel label="Panel (e), the Möbius strip with a normal arrow carried along its centre line at u = 0, π/2, π, 3π/2 and 2π. The last arrow, back at the starting point, points opposite to the first: the normal returns reversed, so the strip has no orientation." bounds={[[-1.6, 1.6], [-1.6, 1.6], [-0.8, 0.9]]} quads={e.quads} lines={e.lines} labels={[{ at: [1, 0, 0], text: 'returns reversed', series: 'lib-c3', anchor: 'start', offset: [12, 20] }]} max={260} />
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">the surface</LegendItem>
        <LegendItem series="lib-c4">its boundary with the compatible direction</LegendItem>
        <LegendItem series="lib-ink">the normal n (and, in (a), a walker with the head along n)</LegendItem>
        <LegendItem series="lib-c2">dashed: n × T, from the curve into the surface</LegendItem>
        <LegendItem series="lib-c3">(e) the normal transported along the centre line; the first and the last are thick</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── f19-2 ───────── */

function F192Fig() {
  const cam = useMemo(() => makeView(TEXT_VIEW[0], TEXT_VIEW[1]), [])
  const data = useMemo(() => {
    const lines: Scene3DLine[] = []
    const rad = PI / 180
    const hi = (t: { sector: number; band: number }) => t.band === 1 && (t.sector === 0 || t.sector === 1)
    for (const t of hemisphereTiles()) {
      const th = shrinkRange(t.theta)
      const ph = shrinkRange(t.phi)
      const n = sph(1, (t.phi[0] + t.phi[1]) / 2, (t.theta[0] + t.theta[1]) / 2)
      if (n[0] * cam.toCamera[0] + n[1] * cam.toCamera[1] + n[2] * cam.toCamera[2] < 0) continue
      const highlighted = hi(t)
      for (const e of tileBoundary(th, ph, 6)) {
        const pts = e.pts.map(([theta, phi]) => sph(1.004, phi, theta))
        const shared = highlighted && ((t.sector === 0 && e.name === 'theta1') || (t.sector === 1 && e.name === 'theta0'))
        const series = shared ? 'lib-c2' : highlighted ? 'lib-c3' : 'muted'
        lines.push(lineOf(pts, series, shared ? 3 : 1, { opacity: shared || highlighted ? 1 : 0.75 }))
        if (e.name === 'theta0' || e.name === 'theta1' || shared) lines.push(arrow3(pts[2], pts[4], series, shared ? 3 : 1.25))
      }
    }
    const eq = (t: number): P3 => cyl(1.004, t, 0)
    lines.push(lineOf(curve(eq, 0, 2 * PI, 72), 'lib-c4', 4.5), ...heads3(eq, Array.from({ length: 8 }, (_, k) => (k * PI) / 4 + PI / 8), 'lib-c4', 0.12, 4.5))
    for (const p of [[0, 0, 1], sph(1, PI / 4, PI / 4), sph(1, PI / 4, (7 * PI) / 4)] as P3[]) lines.push(normalArrow(p, p, 'lib-ink', 0.35, 2.5))
    const quads = [
      ...tint(spherePatch(1, [0, PI / 2], [0, 2 * PI], 6, 32), 'lib-c1', 0.25),
      ...tint(spherePatch(1, [PI / 6, PI / 3], [0, 45 * rad], 3, 4), 'lib-c3', 0.4),
      ...tint(spherePatch(1, [PI / 6, PI / 3], [45 * rad, 90 * rad], 3, 4), 'lib-c3', 0.4),
    ]
    return { lines, quads }
  }, [cam])
  const labels: Scene3DLabel[] = [
    { at: sph(1.05, PI / 4, PI / 4), text: 'cancel', series: 'lib-c2', anchor: 'middle', offset: [0, -10] },
    { at: [1, 0, 0], text: 'survives: C', series: 'lib-c4', anchor: 'start', offset: [14, 18] },
  ]
  return (
    <Fig
      id="f19-2"
      number="19.2"
      title="Adding Stokes' theorem over small tiles: shared edges cancel, only the outer boundary survives."
      evidence={['SYNTHESIS']}
      note="The hemisphere is cut into 24 tiles, each traversed so that it lies on its own left as seen from outside. Every inner edge carries two opposite arrows, whose line integrals cancel; the equator is traversed once, counterclockwise seen from above. Summing the flat-piece version of Stokes' theorem over the tiles gives the theorem for the whole surface."
    >
      <ScenePanel
        label="The upper unit hemisphere cut into 24 tiles: 8 sectors in θ times 3 bands in φ. Each tile's boundary, drawn slightly shrunk toward its centre, has arrows counterclockwise seen from outside. Two neighbouring tiles, θ in 0 to 45 and 45 to 90 degrees with φ in 30 to 60 degrees, are filled; their arrows along the shared edge θ = 45 degrees point in opposite directions and cancel. The equator is traversed once, counterclockwise seen from above, and survives as the boundary curve C."
        bounds={[[-1.3, 1.3], [-1.3, 1.3], [-0.1, 1.4]]}
        quads={data.quads}
        lines={data.lines}
        labels={labels}
        max={480}
        pad={60}
      />
      <LegendList>
        <LegendItem series="lib-c1">the hemisphere, 24 tiles (only the tiles facing you are outlined)</LegendItem>
        <LegendItem series="lib-c3">two neighbouring tiles, θ in [0°, 45°] and [45°, 90°], φ in [30°, 60°]</LegendItem>
        <LegendItem series="lib-c2">their arrows along the shared edge θ = 45°: opposite directions, they cancel</LegendItem>
        <LegendItem series="lib-c4">the equator, traversed once: the circulation around C survives</LegendItem>
        <LegendItem series="lib-ink">outward normals</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── i19-1 ───────── */

const B191: Box3 = [[-4, 4], [-4, 4], [-4, 4]]
const PADDLES = 6
const ang360 = (v: number) => ((v % 360) + 360) % 360

function I191Fig() {
  const D = I191_DEFAULT
  const L = I191_LIMITS
  const [fid, setFid] = useState<FieldId>(D.field)
  const [x0, setX0] = useState(D.x0)
  const [y0, setY0] = useState(D.y0)
  const [z0, setZ0] = useState(D.z0)
  const [phi, setPhi] = useState(D.phi)
  const [theta, setTheta] = useState(D.theta)
  const [a, setA] = useState(D.a)
  const [spin, setSpin] = useState(0)
  const [playing, setPlaying] = useState(() => !(typeof window !== 'undefined' && typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches))
  const field = FIELDS19.find((f) => f.id === fid)!
  const P0 = useMemo<P3>(() => [x0, y0, z0], [x0, y0, z0])
  const w = useMemo(() => wheel(field, P0, phi, theta, a), [field, P0, phi, theta, a])
  const rate = useRef(w.measured)
  rate.current = w.measured
  useEffect(() => {
    if (!playing) return
    let last = performance.now()
    let raf = 0
    const tick = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000)
      if (now - last >= 30) {
        last = now
        setSpin((s) => (s + rate.current * dt) % (2 * PI))
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [playing])
  const reset = () => {
    setFid(D.field)
    setX0(D.x0)
    setY0(D.y0)
    setZ0(D.z0)
    setPhi(D.phi)
    setTheta(D.theta)
    setA(D.a)
  }
  const pointAlong = () => {
    const ang = anglesOf(w.curl)
    if (!ang) return
    setPhi(ang.phi)
    setTheta(ang.theta)
  }
  const staticLines = useMemo<Scene3DLine[]>(() => {
    const out: Scene3DLine[] = [...axes3([[-3, 3], [-3, 3], [-3, 3]]).lines]
    const offs = [-1, -0.5, 0, 0.5, 1]
    const grid: { p: P3; F: P3 }[] = []
    for (const dx of offs) for (const dy of offs) for (const dz of [-0.5, 0, 0.5]) {
      const p: P3 = [x0 + dx, y0 + dy, z0 + dz]
      grid.push({ p, F: field.F(p[0], p[1], p[2]) })
    }
    const mx = Math.max(...grid.map((g) => Math.hypot(...g.F)))
    if (mx > 1e-9) for (const g of grid) if (Math.hypot(...g.F) > 1e-9) out.push(arrow3(g.p, add3(g.p, scale3(g.F, 0.4 / mx)), 'lib-c1', 1.25))
    return out
  }, [field, x0, y0, z0])
  const u = w.u
  const lines = useMemo<Scene3DLine[]>(() => {
    const out = [...staticLines]
    const rim = (s: number) => rimPoint(P0, u, a, s)
    out.push(lineOf(curve(rim, 0, 2 * PI, 72), 'lib-c3', 3))
    for (let k = 0; k < PADDLES; k++) out.push(lineOf([P0, rim(spin + (k * 2 * PI) / PADDLES)], 'lib-c3', 3))
    out.push(arrow3(P0, add3(P0, scale3(u, 1.2)), 'lib-ink', 3.5))
    const len = Math.min(0.3 * w.curlMag, 2.5)
    if (!w.zeroCurl && w.curlDir) out.push(arrow3(P0, add3(P0, scale3(w.curlDir, len)), 'lib-c2', 3.5))
    return out
  }, [staticLines, P0, u, a, spin, w])
  const dots: Scene3DDot[] = [{ at: P0, series: 'lib-ink', r: 3.5 }]
  const labels: Scene3DLabel[] = [
    { at: [3, 0, 0], text: 'x', series: 'muted', offset: [6, 14] },
    { at: [0, 3, 0], text: 'y', series: 'muted', offset: [6, 4] },
    { at: [0, 0, 3], text: 'z', series: 'muted', offset: [8, 4] },
  ]
  const dir = w.curlDir
  const label = `The paddle wheel of radius ${fmt(a, 2)} centred at (${f1(x0)}, ${f1(y0)}, ${f1(z0)}) in the field ${field.text}, with the axle u = (${f3(u[0])}, ${f3(u[1])}, ${f3(u[2])}). The curl at the centre is (${f3(w.curl[0])}, ${f3(w.curl[1])}, ${f3(w.curl[2])}). Measured angular velocity ${f4(w.measured)}, predicted ${f4(w.predicted)}.`
  return (
    <Fig
      id="i19-1"
      number="19.3"
      kind="Interactive"
      title="A paddle wheel measures the curl: angular velocity equals half the component of the curl along the axle."
      note="The circle is the wheel's rim, the black arrow its axle, the red arrow the curl at the centre. The measured value is the rim circulation divided by 2πa²; the predicted value is half the curl's component along the axle. For linear flows (A, B, C) they agree at every radius; for the cubic swirl they agree only in the limit a → 0."
    >
      <RadioMenu<FieldId> legend="Field" name="uc04-i19-1-field" options={FIELDS19.map((f) => ({ value: f.id, text: `${f.id}: ${f.text}` }))} value={fid} onChange={setFid} />
      <div className="mt-3">
        <ScenePanel label={label} bounds={B191} lines={lines} dots={dots} labels={labels} max={440} pad={20} />
      </div>
      <div className="mt-4">
        <ControlGrid max={3}>
          <RangeField name="x₀" label="x₀" value={x0} min={L.centre.min} max={L.centre.max} step={L.centre.step} onChange={setX0} format={f1} />
          <RangeField name="y₀" label="y₀" value={y0} min={L.centre.min} max={L.centre.max} step={L.centre.step} onChange={setY0} format={f1} />
          <RangeField name="z₀" label="z₀" value={z0} min={L.centre.min} max={L.centre.max} step={L.centre.step} onChange={setZ0} format={f1} />
          <RangeField name="φᵤ" label="φᵤ (tilt of the axle from k)" value={phi} min={L.phi.min} max={L.phi.max} step={L.phi.step} unit="°" onChange={setPhi} format={(v) => fmt(v, 0)} />
          <RangeField name="θᵤ" label="θᵤ (azimuth of the axle)" value={theta} min={L.theta.min} max={L.theta.max} step={L.theta.step} unit="°" wrap={ang360} wrapNote="Angles beyond 360° were mapped into [0°, 360°]." onChange={setTheta} format={(v) => fmt(v, 0)} />
          <RangeField name="a" label="a (wheel radius)" value={a} min={L.a.min} max={L.a.max} step={L.a.step} onChange={setA} format={(v) => fmt(v, 2)} />
        </ControlGrid>
      </div>
      <ButtonRow label="Actions">
        <ActionButton onClick={pointAlong} disabled={w.zeroCurl}>point axle along curl</ActionButton>
        <ActionButton onClick={() => setPlaying((p) => !p)} pressed={playing}>{playing ? 'Pause wheel' : 'Spin wheel'}</ActionButton>
        <ResetButton onClick={reset} />
      </ButtonRow>
      <Lines mono>
        <p>curl F(P₀) = ({f3(w.curl[0])}, {f3(w.curl[1])}, {f3(w.curl[2])})</p>
        <p>axle u = ({f3(u[0])}, {f3(u[1])}, {f3(u[2])})</p>
        <p>predicted w₀ = ½ curl F(P₀) · u = {f4(w.predicted)}</p>
        <p className="font-semibold">measured wₐ = {f4(w.measured)}</p>
        <p>difference wₐ − w₀ = {f4(w.difference)}</p>
        {w.zeroCurl || !dir ? <p>curl is zero here: no preferred axle, the wheel does not spin</p> : <p>maximum angular velocity |curl F|/2 = {f4(w.maxRate)} along ({f3(dir[0])}, {f3(dir[1])}, {f3(dir[2])})</p>}
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">the field F on a 5 × 5 × 3 grid around P₀ (longest arrow 0.4)</LegendItem>
        <LegendItem series="lib-c3">the wheel: rim C_a and {PADDLES} paddles, spinning at wₐ (right-hand rule about u)</LegendItem>
        <LegendItem series="lib-ink">the axle u</LegendItem>
        <LegendItem series="lib-c2">curl F(P₀), drawn at 0.3 × its length (capped at 2.5)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── f19-3 ───────── */

function F193Fig() {
  const s2 = Math.SQRT2
  const bowlZ = (r: number) => (r * r) / 2 - 2
  const base = useMemo(() => {
    const C = (t: number): P3 => cyl(2, t, 0)
    return {
      quads: [...tint(spherePatch(2, [0, PI / 2], [0, 2 * PI], 6, 24), 'lib-c1', 0.35), ...tint(revolvedGraph(bowlZ, 2, 8, 24), 'lib-c3', 0.35)],
      lines: [lineOf(curve(C, 0, 2 * PI, 72), 'lib-c4', 4.5), ...heads3(C, ANGLES4, 'lib-c4', 0.12, 4.5), normalArrow([0, 0, 2], [0, 0, 1], 'lib-ink', 0.8, 3), normalArrow([s2, 0, s2], [1, 0, 1], 'lib-ink', 0.8, 3)],
    }
  }, [s2])
  const left = useMemo<Scene3DLine[]>(() => [...base.lines, normalArrow([0, 0, -2], [0, 0, 1], 'lib-ink', 0.8, 3), normalArrow([s2, 0, bowlZ(s2)], [-s2, 0, 1], 'lib-ink', 0.8, 3)], [base, s2])
  const right = useMemo<Scene3DLine[]>(() => [...base.lines, normalArrow([0, 0, -2], [0, 0, -1], 'lib-c2', 0.8, 3.5), normalArrow([s2, 0, bowlZ(s2)], [s2, 0, -1], 'lib-c2', 0.8, 3.5)], [base, s2])
  const bounds: Box3 = [[-2.5, 2.5], [-2.5, 2.5], [-2.6, 2.7]]
  const flux = `${fmt(F193.flux / PI, 0)}π`
  return (
    <Fig
      id="f19-3"
      number="19.4"
      title="Two surfaces with the same boundary carry the same flux of the curl, because together they bound a solid."
      note="Left, both caps are oriented compatibly with the counterclockwise circle, so both normals point up. Right, reversing the bowl's normal makes all normals point out of the solid between the caps; the divergence theorem and div(curl F) = 0 force the two fluxes to be equal."
    >
      <PanelGrid cols={2}>
        <Panel title="both caps, compatible normals" footer={<span>S₁: flux {flux}. S₂: flux {flux} (compatible normal).</span>}>
          <ScenePanel label="Left panel: the circle C of radius 2 in the plane z = 0 traversed counterclockwise, the upper hemisphere S1 of radius 2 and the bowl S2, z = (x² + y²)/2 − 2. The normals on both surfaces point up: on S1 at (0, 0, 2) and (1.414, 0, 1.414), on S2 at (0, 0, −2) and (1.414, 0, −1). The flux of the curl (1, 1, 2) is 8π through S1 and 8π through S2." bounds={bounds} quads={base.quads} lines={left} labels={[{ at: [0, 0, 2], text: 'S₁: flux 8π', series: 'lib-c1', anchor: 'middle', offset: [0, -34] }, { at: [0, 0, -2], text: 'S₂: flux 8π', series: 'lib-c3', anchor: 'middle', offset: [0, 28] }]} max={340} />
        </Panel>
        <Panel title="the closed surface, outward normals" footer={<span>closed surface: net flux = ∭ div(curl F) dV = 0, i.e. {flux} − {flux}</span>}>
          <ScenePanel label="Right panel: the same surfaces. The normals of S1 point outward as before; the normals of S2 are reversed to (x, y, −1)/√(x² + y² + 1), pointing down and out. Together they form a closed surface with outward normals, and the net outward flux of the curl is 8π − 8π = 0, the triple integral of div(curl F)." bounds={bounds} quads={base.quads} lines={right} labels={[{ at: [0, 0, 2], text: 'net flux = 0', series: 'lib-ink', anchor: 'middle', offset: [0, -34] }]} max={340} />
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">S₁: the upper hemisphere of radius 2</LegendItem>
        <LegendItem series="lib-c3">S₂: the bowl z = (x² + y²)/2 − 2</LegendItem>
        <LegendItem series="lib-c4">C, the common boundary, counterclockwise</LegendItem>
        <LegendItem series="lib-ink">normals compatible with C</LegendItem>
        <LegendItem series="lib-c2">S₂'s normals reversed (right panel)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── f19-4 ───────── */

function F194Fig() {
  const data = useMemo(() => {
    const C1 = (t: number): P3 => cyl(2, t, 0)
    const C = (t: number): P3 => cyl(2, t, wavyZ(t))
    const Cdown = (t: number): P3 => cyl(2, t, wavyZ(t) - 0.12)
    const lines: Scene3DLine[] = [lineOf(curve(C1, 0, 2 * PI, 72), 'lib-c4', 4.5), ...heads3(C1, ANGLES4, 'lib-c4', 0.12, 4.5), lineOf(curve(C, 0, 2 * PI, 96), 'lib-c2', 4.5), ...heads3(C, [PI / 4, (3 * PI) / 4, (5 * PI) / 4, (7 * PI) / 4], 'lib-c2', 0.12, 4.5)]
    lines.push(...heads3(Cdown, [0.15, PI / 2 + 0.2, PI + 0.15, (3 * PI) / 2 + 0.2], 'lib-ink', 0.14, 2, -1))
    for (const t of [0, PI / 2, PI]) lines.push(normalArrow(cyl(2, t, 1), [Math.cos(t), Math.sin(t), 0], 'lib-ink', 0.8, 3))
    for (const t of [PI / 4, (3 * PI) / 4, (5 * PI) / 4]) lines.push(arrow3(cyl(2, t, 1.4), cyl(2, t, 2.2), 'lib-c3', 3))
    return { quads: tint(paramQuads((t, s) => cyl(2, t, s * wavyZ(t)), [0, 2 * PI], [0, 1], 48, 4), 'lib-c1', 0.3), lines }
  }, [])
  const labels: Scene3DLabel[] = [
    { at: cyl(2, (5 * PI) / 4, wavyZ((5 * PI) / 4)), text: '−C', series: 'lib-ink', anchor: 'end', offset: [-12, 18] },
    { at: cyl(2, PI / 2, 1), text: 'n', series: 'lib-ink', anchor: 'start', offset: [10, 4] },
    { at: cyl(2, (3 * PI) / 4, 1.8), text: '6k', series: 'lib-c3', anchor: 'end', offset: [-8, 0] },
    { at: cyl(2, 0, 0), text: 'C₁', series: 'lib-c4', anchor: 'start', offset: [10, 18] },
    { at: cyl(2, 0, wavyZ(0)), text: 'C', series: 'lib-c2', anchor: 'start', offset: [10, -6] },
  ]
  return (
    <Fig
      id="f19-4"
      number="19.5"
      title="Extended Stokes on a cylinder band: a wavy curve can be traded for the base circle."
      note="The band of the cylinder between the base circle and the wavy curve has outward horizontal normals, and the curl 6k is vertical, so the flux of the curl through the band is zero. With the band's compatible orientation (base counterclockwise, top clockwise), the extended Stokes theorem makes the two circulations equal."
    >
      <ScenePanel
        label="The band of the cylinder x² + y² = 4 between the base circle C1 (z = 0) and the wavy curve C: (2 cos θ, 2 sin θ, 3 + sin 2θ). Outward horizontal normals are drawn at θ = 0, π/2 and π at height 1, and vertical curl arrows 6k at three points of the band. The base circle runs counterclockwise; C has its own counterclockwise arrows, and the boundary orientation of the band along C is clockwise, marked −C. Flux of the curl through the band is zero, so the integral over C equals the integral over C1, 24π."
        bounds={[[-2.6, 2.6], [-2.6, 2.6], [-0.3, 4.6]]}
        quads={data.quads}
        lines={data.lines}
        labels={labels}
        max={460}
        pad={40}
      />
      <Lines>
        <p className="font-semibold">flux of curl = 0, so ∮_C F · dr = ∮_C₁ F · dr = {fmt(F194.value / PI, 0)}π</p>
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">the band 0 ≤ z ≤ 3 + sin 2θ</LegendItem>
        <LegendItem series="lib-c4">C₁: base circle, counterclockwise</LegendItem>
        <LegendItem series="lib-c2">C: wavy curve, with its own counterclockwise arrows (thick)</LegendItem>
        <LegendItem series="lib-ink">thin arrows just below C: the band's boundary orientation, −C (clockwise); long arrows: outward normals n</LegendItem>
        <LegendItem series="lib-c3">curl F = 6k</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── f19-5 ───────── */

function F195Fig() {
  const unit = (t: number): P3 => cyl(1, t, 0)
  const a = useMemo(() => ({ quads: tint(revolvedGraph(capZ, 1, 6, 24), 'lib-c1', 0.35), lines: [lineOf(curve(unit, 0, 2 * PI, 60), 'lib-c4', 4.5), ...heads3(unit, ANGLES4, 'lib-c4')] }), [])
  const b = useMemo(
    () => ({
      quads: [...tint(discPatch(1, 0, 3, 24), 'lib-c1', 0.3), ...tint(spherePatch(1, [0, PI / 2], [0, 2 * PI], 5, 24), 'lib-c1', 0.3)],
      lines: [lineOf([[0, 0, -2], [0, 0, 2]], 'lib-ink', 5), lineOf(curve(unit, 0, 2 * PI, 60), 'lib-c4', 4.5), ...heads3(unit, ANGLES4, 'lib-c4')],
    }),
    [],
  )
  const c = useMemo(() => {
    const core = (t: number): P3 => cyl(TORUS.R, t, 0)
    const small = (t: number): P3 => [TORUS.R + TORUS.L2 * Math.cos(t), 0, TORUS.L2 * Math.sin(t)]
    return {
      quads: tint(paramQuads((t, s) => [(TORUS.R + TORUS.r * Math.cos(s)) * Math.cos(t), (TORUS.R + TORUS.r * Math.cos(s)) * Math.sin(t), TORUS.r * Math.sin(s)], [0, 2 * PI], [0, 2 * PI], 36, 12), 'lib-c3', 0.2),
      lines: [lineOf(curve(core, 0, 2 * PI, 72), 'lib-c4', 4.5), ...heads3(core, ANGLES4, 'lib-c4', 0.12), lineOf(curve(small, 0, 2 * PI, 36), 'lib-c2', 3.5)],
    }
  }, [])
  return (
    <Fig
      id="f19-5"
      number="19.6"
      title="Removing a point leaves space simply connected; removing a line or living in a solid torus does not."
      evidence={['SYNTHESIS']}
      note="In (a) the spanning disk is pushed up into a bowl that misses the removed point. In (b) every surface bounded by the circle meets the removed axis. In (c) the loop around the hole of the doughnut cannot be shrunk without leaving the solid torus, while a small loop can."
    >
      <PanelGrid cols={3}>
        <Panel title="(a) space minus the origin: simply connected">
          <ScenePanel label="Panel (a): space with the origin removed (hollow dot). The loop is the unit circle in the plane z = 0; the spanning surface is the cap z = 0.5 (1 − x² − y²), which passes through (0, 0, 0.5) and misses the origin. Every loop can be spanned by a surface that avoids a single point: simply connected." bounds={[[-1.3, 1.3], [-1.3, 1.3], [-0.4, 0.9]]} quads={a.quads} lines={a.lines} dots={[{ at: O3, series: 'lib-ink', r: 5, open: true }]} labels={[{ at: [0, 0, 0.5], text: 'simply connected', series: 'lib-c1', anchor: 'middle', offset: [0, -14] }]} max={260} />
        </Panel>
        <Panel title="(b) space minus the z-axis: not simply connected">
          <ScenePanel label="Panel (b): space with the z-axis removed (thick black line from z = −2 to z = 2). The loop is the unit circle in z = 0. Two spanning surfaces are drawn, the flat disk, pierced by the axis at (0, 0, 0), and the upper hemisphere, pierced at (0, 0, 1); the piercing points are marked with crosses. Every surface bounded by the circle meets the axis: not simply connected." bounds={[[-1.3, 1.3], [-1.3, 1.3], [-2.1, 2.1]]} quads={b.quads} lines={b.lines} labels={[{ at: O3, text: '✕', series: 'lib-c2', anchor: 'middle', offset: [0, 5] }, { at: [0, 0, 1], text: '✕', series: 'lib-c2', anchor: 'middle', offset: [0, 5] }, { at: [0, 0, 2], text: 'not simply connected', series: 'lib-ink', anchor: 'middle', offset: [0, -12] }]} max={260} />
        </Panel>
        <Panel title="(c) a solid torus: not simply connected">
          <ScenePanel label="Panel (c): a solid torus with core circle of radius 2 in the plane z = 0 and tube radius 0.6. Loop L1 is the core circle itself, stuck: it cannot be shrunk inside the solid. Loop L2 is a small circle of radius 0.3 about (2, 0, 0) in the plane y = 0, which shrinks to a point inside." bounds={[[-2.7, 2.7], [-2.7, 2.7], [-0.8, 0.9]]} quads={c.quads} lines={c.lines} labels={[{ at: [-2, 0, 0], text: 'L1: stuck', series: 'lib-c4', anchor: 'middle', offset: [0, 28] }, { at: [2.3, 0, 0], text: 'L2: shrinks', series: 'lib-c2', anchor: 'start', offset: [6, 26] }]} max={260} />
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">spanning surfaces</LegendItem>
        <LegendItem series="lib-c4">the loop (in (c): L1, the core circle)</LegendItem>
        <LegendItem series="lib-ink">removed set: the hollow dot (a) and the thick axis (b)</LegendItem>
        <LegendItem series="lib-c2">✕ piercing points (b); in (c) the small loop L2</LegendItem>
        <LegendItem series="lib-c3">the solid torus (c)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── i19-2 ───────── */

const B192: Box3 = [[-4, 4], [-4, 4], [-3, 3]]

function I192Fig() {
  const D = I192_DEFAULT
  const L = I192_LIMITS
  const [x0, setX0] = useState(D.x0)
  const [a, setA] = useState(D.a)
  const [alpha, setAlpha] = useState(D.alpha)
  const [n, setN] = useState<number>(D.n)
  const r = useMemo(() => vortexCirculation(x0, a, alpha, n), [x0, a, alpha, n])
  const reset = () => {
    setX0(D.x0)
    setA(D.a)
    setAlpha(D.alpha)
    setN(D.n)
  }
  const base = useMemo<Scene3DLine[]>(() => {
    const out: Scene3DLine[] = [...axes3([[-4, 4], [-4, 4], [-3, 3]]).lines.slice(0, 2), lineOf([[0, 0, -3], [0, 0, 3]], 'lib-ink', 5)]
    for (const R of [1, 2]) for (let k = 0; k < 8; k++) {
      const t = (k * PI) / 4
      const p = cyl(R, t, 0)
      const F: P3 = [-p[1] / (R * R), p[0] / (R * R), 0]
      out.push(arrow3(p, add3(p, scale3(F, 0.6)), 'lib-c1', 1.5))
    }
    return out
  }, [])
  const loop = useMemo(() => {
    const al = (alpha * PI) / 180
    const p = (s: number) => loopPoint(x0, a, alpha, s)
    const lines: Scene3DLine[] = [lineOf(curve(p, 0, 2 * PI, 72), 'lib-c4', 4), lineOf(curve((s) => [p(s)[0], p(s)[1], 0], 0, 2 * PI, 72), 'lib-c3', 1.75, { dashed: true })]
    const sgn = n > 0 ? 1 : -1
    lines.push(...heads3(p, [0.5, PI / 2 + 0.5, PI + 0.5, (3 * PI) / 2 + 0.5].map((s) => (sgn > 0 ? s : 2 * PI - s)), 'lib-c4', 0.2, 4.5, sgn as 1 | -1))
    const disc = tint(paramQuads((rho, t) => [x0 + rho * a * Math.cos(t), rho * a * Math.cos(al) * Math.sin(t), rho * a * Math.sin(al) * Math.sin(t)], [0, 1], [0, 2 * PI], 3, 24), 'lib-c2', 0.25)
    return { lines, disc }
  }, [x0, a, alpha, n])
  const dots: Scene3DDot[] = r.links && !r.singular ? [{ at: O3, series: 'lib-c2', r: 5.5 }] : []
  const sign = n < 0 ? 'clockwise' : 'counterclockwise'
  const status = r.singular ? 'the loop passes through (or within 0.02 of) the z-axis, where F is not defined: no value' : r.links ? 'links the z-axis' : 'does not link the z-axis'
  const exactText = r.singular ? '—' : r.links ? `2π n = ${f4(r.exact)}` : '0'
  const label = `The z-axis (thick black line, field not defined) and a circle of radius ${fmt(a, 2)} centred at (${fmt(x0, 2)}, 0, 0), tilted ${fmt(alpha, 0)} degrees about the x-axis, traversed ${Math.abs(n)} time${Math.abs(n) === 1 ? '' : 's'} ${sign} seen from above. ${status}.${r.numeric !== null ? ` Numerical circulation ${f4(r.numeric)}.` : ''}`
  return (
    <Fig
      id="i19-2"
      number="19.7"
      kind="Interactive"
      title="Circulation of the vortex field around a tilted circle: 2π per turn if the circle links the z-axis, 0 otherwise."
      note="The thick black line is the z-axis, where the field is not defined; the coloured loop is a circle of radius a centred at (x₀, 0, 0), tilted by α. Moving, resizing or tilting the loop does not change the circulation while it encircles the axis; it jumps between 0 and 2πn only when the loop is dragged across the axis."
    >
      <ScenePanel
        label={label}
        bounds={B192}
        quads={loop.disc}
        lines={[...base, ...loop.lines]}
        dots={dots}
        labels={[{ at: [0, 0, 3], text: 'z-axis (removed)', series: 'lib-ink', anchor: 'start', offset: [10, 4] }]}
        max={440}
        pad={50}
      />
      <div className="mt-4">
        <ControlGrid max={3}>
          <RangeField name="x₀" label="x₀ (centre)" value={x0} min={L.x0.min} max={L.x0.max} step={L.x0.step} onChange={setX0} format={(v) => fmt(v, 2)} />
          <RangeField name="a" label="a (radius)" value={a} min={L.a.min} max={L.a.max} step={L.a.step} onChange={setA} format={(v) => fmt(v, 2)} />
          <RangeField name="α" label="α (tilt about the x-axis)" value={alpha} min={L.alpha.min} max={L.alpha.max} step={L.alpha.step} unit="°" onChange={setAlpha} format={(v) => fmt(v, 0)} />
        </ControlGrid>
      </div>
      <RadioMenu<number> legend="Number of turns n (negative: clockwise)" name="uc04-i19-2-n" options={I192_TURNS.map((t) => ({ value: t, text: String(t) }))} value={n} onChange={setN} />
      <ButtonRow label="Actions">
        <ResetButton onClick={reset} />
      </ButtonRow>
      <Lines mono>
        {r.numeric === null ? <p>{status}</p> : <p className="font-semibold">numerical circulation = {f4(r.numeric)}</p>}
        <p>exact prediction: {exactText}</p>
        {r.singular ? null : <p>status: {status}</p>}
      </Lines>
      <LegendList>
        <LegendItem series="lib-c4">the loop, with the direction of travel</LegendItem>
        <LegendItem series="lib-c3">its projection on the plane z = 0 (dashed)</LegendItem>
        <LegendItem series="lib-c1">the field on the circles r = 1 and r = 2 at z = 0</LegendItem>
        <LegendItem series="lib-c2">a disk spanning the loop; the dot marks where the axis pierces it</LegendItem>
        <LegendItem series="lib-ink">the z-axis, removed from the domain</LegendItem>
      </LegendList>
    </Fig>
  )
}

export function Ch19Visual({ id }: { id: string }) {
  switch (id) {
    case 'f19-1':
      return <F191Fig />
    case 'f19-2':
      return <F192Fig />
    case 'i19-1':
      return <I191Fig />
    case 'f19-3':
      return <F193Fig />
    case 'f19-4':
      return <F194Fig />
    case 'f19-5':
      return <F195Fig />
    case 'i19-2':
      return <I192Fig />
    default:
      return null
  }
}
