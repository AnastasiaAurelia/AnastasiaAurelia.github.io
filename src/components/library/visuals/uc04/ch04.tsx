import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, SliderField } from '@/components/long-form/chart-kit'
import { Scene3D, type Scene3DLine } from '@/components/library/surface-kit'
import { surfaceQuads } from '@/components/library/view3d'
import { ActionButton, AngleArc, Arrow, ButtonRow, LegendItem, ParamPlot, Plane, PlaneText, Poly, PolyLine, fmt, FnPlot, type Vec2 } from '@/components/library/viz-kit'
import { Fig, LegendList, Lines, OnOff, Panel, PanelGrid, PlayButton, SeriesDot, ToolRow, usePlayer } from './shared'
import { axes3, type P3 } from './vec3'
import {
  bugFacts,
  bugPosition,
  bugSpeed,
  circlePoint,
  CYCLOID_ARCH,
  cycloidChordLength,
  cycloidFacts,
  cycloidPoint,
  cycloidPolygon,
  ellipsePoint,
  ellipseSpeed,
  ellipseVelocity,
  F41_DIR_A,
  F41_DIR_B,
  F41_OFFSET,
  F41_P0,
  F41_SHARED,
  F41_T_A,
  F41_T_B,
  F42_D,
  F42_N,
  F42_R0,
  F42_V,
  F43_P1,
  F43_P2,
  F43_P3,
  F43_T1,
  F43_T3,
  F44_LIMIT,
  F44_N,
  I41_DEFAULT,
  I41_MAX,
  I42_C_DEFAULT,
  I42_T_DEFAULT,
  I42_T_MAX,
  lineAt,
  lineAt3,
  linePlane,
  wedgeArea,
  wedgePolygon,
  wedgeRange,
} from './math-ch04'

const PI = Math.PI
const tick = (v: number) => (Number.isInteger(v) ? String(v) : String(Number(v.toFixed(2))))

/* ───────────────────────── f4-1 ───────────────────────── */

function F41Fig() {
  const off = (p: Vec2, dy: number): Vec2 => [p[0], p[1] + dy]
  const row = (ts: readonly number[], d: Vec2, dy: number, series: 'lib-c2' | 'lib-c3', labelDy: number) => {
    const pts = ts.map((t) => off(lineAt(F41_P0, d, t), dy))
    return (
      <g>
        {pts.slice(0, -1).map((p, k) => {
          const q = pts[k + 1]
          const a: Vec2 = [p[0] + 0.25 * (q[0] - p[0]), p[1] + 0.25 * (q[1] - p[1])]
          const b: Vec2 = [p[0] + 0.78 * (q[0] - p[0]), p[1] + 0.78 * (q[1] - p[1])]
          return <Arrow key={k} from={a} to={b} series={series} width={1.75} />
        })}
        {pts.map((p, k) => (
          <SeriesDot key={k} at={p} series={series} r={4} label={`${ts[k]}`} labelOffset={[-4, labelDy]} />
        ))}
      </g>
    )
  }
  const a = off(lineAt(F41_P0, F41_DIR_A, 4), F41_OFFSET)
  const b = off(lineAt(F41_P0, F41_DIR_B, 2), -F41_OFFSET)
  return (
    <Fig
      id="f4-1"
      number="4.1"
      title="Two schedules on the same line: the points are the same, the arrival times are not."
      note="Each dot marks the position at a whole number of seconds. Both schedules trace the same line; the second has twice the direction vector, so it passes every point in half the time."
    >
      <Plane x={[0, 14]} y={[0, 9]} tickStep={1} maxHeight={380} axisLabels={['x', 'y']} label="The line x − 1 = 2(y − 2) through (1, 2). Row A, r(t) = (1 + 2t, 2 + t), has dots at t = 0 to 4 ending at (9, 6); row B, r(t) = (1 + 4t, 2 + 2t), has dots at t = 0 to 3 ending at (13, 8). Both rows pass (9, 6): row A at t = 4, row B at t = 2.">
        <PolyLine pts={[[0, 1.5], [14, 8.5]]} series="lib-c1" width={2.5} />
        {row(F41_T_A, F41_DIR_A, F41_OFFSET, 'lib-c2', -10)}
        {row(F41_T_B, F41_DIR_B, -F41_OFFSET, 'lib-c3', 18)}
        <PolyLine pts={[a, b]} series="lib-c4" width={1.75} dashed />
        <PlaneText at={[F41_SHARED[0] + 1.6, 4.3]} anchor="middle" series="lib-c4">
          same point,
        </PlaneText>
        <PlaneText at={[F41_SHARED[0] + 1.6, 4.3]} anchor="middle" series="lib-c4" offset={[0, 15]}>
          t = 4 versus t = 2
        </PlaneText>
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">the line L: x − 1 = 2(y − 2), through P₀ = (1, 2)</LegendItem>
        <LegendItem series="lib-c2">row A, direction (2, 1): r(t) = (1 + 2t, 2 + t), shown 0.35 above the line</LegendItem>
        <LegendItem series="lib-c3">row B, direction (4, 2): r(t) = (1 + 4t, 2 + 2t), shown 0.35 below the line</LegendItem>
        <LegendItem series="lib-c4">dashed: the same point (9, 6), reached at t = 4 in row A and at t = 2 in row B</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f4-2 ───────────────────────── */

const F42_BOUNDS: [[number, number], [number, number], [number, number]] = [[-1, 5], [-1, 5], [-4.5, 4]]
const F42_VIEW: [number, number] = [-52, 24]
const F42_PLANE = (x: number, y: number) => (F42_N[0] * x + F42_N[1] * y - F42_D) / -F42_N[2]

function F42Fig() {
  const cross = linePlane(F42_R0, F42_V, F42_N, F42_D)
  const ax = useMemo(() => axes3(F42_BOUNDS), [])
  const quads = useMemo(() => surfaceQuads(F42_PLANE, [-1, 5], [-1, 5], 24, [-4, 4]), [])
  const centre: P3 = [2, 2, F42_PLANE(2, 2)]
  const tip: P3 = [centre[0] + 0.8 * F42_N[0], centre[1] + 0.8 * F42_N[1], centre[2] + 0.8 * F42_N[2]]
  const X = cross.point!
  const ticks = [-1, 0, 1].map((t) => ({ t, p: lineAt3(F42_R0, F42_V, t) }))
  const lines: Scene3DLine[] = [
    ...ax.lines,
    { pts: [lineAt3(F42_R0, F42_V, -1.5), lineAt3(F42_R0, F42_V, 1)], series: 'lib-c1', width: 3, arrow: 'end' },
    { pts: [centre, tip], series: 'lib-c3', width: 2.5, arrow: 'end' },
  ]
  return (
    <Fig
      id="f4-2"
      number="4.2"
      title="Substituting a line into a plane equation gives one linear equation for the crossing parameter."
      note="The tick marks are positions of the moving point at t = −1, 0, 1. The crossing falls between t = −1 and t = 0, so the point crosses the plane before it reaches its base point."
    >
      <Scene3D
        view={F42_VIEW}
        bounds={F42_BOUNDS}
        label="The line r(t) = (2 + t, 1 − 2t, 3t), drawn for t from −1.5 to 1 with ticks at t = −1, 0, 1, crossing the translucent plane 2x + y − z = 7 at the point (4/3, 7/3, −2) where t = −2/3, with the plane's normal N = (2, 1, −1)"
        quads={quads}
        quadSeries="lib-c3"
        quadOpacity={0.22}
        quadStroke="none"
        lines={lines}
        dots={[...ticks.map(({ p }) => ({ at: p, series: 'lib-c4' as const, r: 3.5 })), { at: X, series: 'lib-c2', r: 6.5 }]}
        labels={[
          ...ax.labels,
          ...ticks.map(({ t, p }) => ({ at: p, text: `t = ${t < 0 ? '−' : ''}${Math.abs(t)}`, series: 'lib-c4' as const, offset: [8, 14] as [number, number] })),
          { at: X, text: 't = −2/3, (4/3, 7/3, −2)', series: 'lib-c2', offset: [-10, -10], anchor: 'end' },
          { at: tip, text: 'N', series: 'lib-c3', offset: [8, -4] },
        ]}
        maxHeight={420}
        aspectPad={30}
      />
      <Lines>
        <p>
          r(t) = (2 + t, 1 − 2t, 3t). Plane 2x + y − z = 7: 2(2 + t) + (1 − 2t) − 3t = 5 − 3t = 7, so t = −2/3 and the crossing is (4/3, 7/3, −2).
        </p>
        <p className="text-ink-muted">
          N·v = {cross.nDotV}, d − N·r₀ = {cross.rhs}. Ticks: t = −1 at (1, 3, −3), t = 0 at (2, 1, 0), t = 1 at (3, −1, 3).
        </p>
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">the line, with an arrowhead in the direction of motion</LegendItem>
        <LegendItem series="lib-c4">ticks at t = −1, 0, 1</LegendItem>
        <LegendItem series="lib-c3">the plane (translucent sheet clipped to the box) and its normal N = (2, 1, −1)</LegendItem>
        <LegendItem series="lib-c2">the crossing point</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f4-3 ───────────────────────── */

function CirclePanel({ title, p, ts, sweep, label }: { title: string; p: (t: number) => Vec2; ts: readonly number[]; sweep: number; label: string }) {
  return (
    <Panel title={title}>
      <Plane x={[-1.6, 1.6]} y={[-1.6, 1.6]} tickStep={1} maxHeight={300} label={label}>
        <ParamPlot p={circlePoint} t={[0, 2 * PI]} series="lib-c1" width={2.5} />
        <AngleArc from={0} sweep={sweep} r={0.32} series="lib-c4" width={2} />
        {ts.map((t) => {
          const q = p(t)
          return <SeriesDot key={t} at={q} series="lib-c2" r={4} label={tick(t)} labelOffset={[q[0] * 14 - 6, -q[1] * 14 + 4]} />
        })}
      </Plane>
    </Panel>
  )
}

function F43Fig() {
  // Panel 3: forward and backward arrows run parallel to the segment, offset to either side so they do not hide it.
  const seg = (s: number, d: number): Vec2 => [3 - 3 * s + d, 3 * s + d]
  return (
    <Fig
      id="f4-3"
      number="4.3"
      title="The same path with different schedules, and a path that retraces itself."
      note="Panels 1 and 2 share one path; the dots in panel 2 are three times as far apart. Panel 3 shows that the equation x + y = 3 describes an infinite line while the moving point only covers the segment in the first quadrant."
    >
      <PanelGrid cols={3}>
        <CirclePanel title="r(t) = (cos t, sin t)" p={F43_P1} ts={F43_T1} sweep={2} label="The unit circle with dots at t = 0, 0.5, 1, 1.5, 2 (angles 0 to 2 radians); an arc shows the 2 radians swept" />
        <CirclePanel title="r(t) = (cos 3t, sin 3t)" p={F43_P2} ts={F43_T1} sweep={6} label="The unit circle with dots at the same t values, now at angles 0, 1.5, 3, 4.5 and 6 radians; an arc shows the 6 radians swept" />
        <Panel title="r(t) = (3cos²t, 3sin²t)">
          <Plane x={[-0.5, 3.5]} y={[-0.5, 3.5]} tickStep={1} maxHeight={300} label="The line x + y = 3 drawn faintly; the segment from (3, 0) to (0, 3) is the whole path. Dots at t = 0 and π at (3, 0), t = π/4 and 3π/4 at (1.5, 1.5), t = π/2 at (0, 3), with arrows showing the point moving back and forth along the segment">
            <PolyLine pts={[[-0.5, 3.5], [3.5, -0.5]]} series="lib-c4" width={1.25} dashed opacity={0.7} />
            <PolyLine pts={[[3, 0], [0, 3]]} series="lib-c1" width={3.5} />
            <Arrow from={seg(0.12, 0.17)} to={seg(0.42, 0.17)} series="lib-c2" width={2} />
            <Arrow from={seg(0.88, -0.17)} to={seg(0.58, -0.17)} series="lib-c4" width={2} />
            {F43_T3.map((t, k) => (
              <SeriesDot key={k} at={F43_P3(t)} series="lib-c2" r={4} />
            ))}
            <PlaneText at={[3, 0]} anchor="end" offset={[-8, -10]} series="lib-c2">
              t = 0, π
            </PlaneText>
            <PlaneText at={[1.5, 1.5]} anchor="start" offset={[10, 18]} series="lib-c2">
              π/4, 3π/4
            </PlaneText>
            <PlaneText at={[0, 3]} anchor="start" offset={[10, 4]} series="lib-c2">
              π/2
            </PlaneText>
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">the path: a circle (panels 1, 2), the segment from (3, 0) to (0, 3) (panel 3)</LegendItem>
        <LegendItem series="lib-c2">positions at the labelled times t (seconds)</LegendItem>
        <LegendItem series="lib-c4">arc: angle swept in panels 1 and 2; dashed: the rest of the line x + y = 3 that is never visited, and the return trip in panel 3</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i4-1 ───────────────────────── */

function I41Fig() {
  const [theta, setTheta] = useState(I41_DEFAULT)
  const [acc, setAcc] = useState(false)
  const [trace, setTrace] = useState(true)
  const player = usePlayer(theta, I41_MAX, 1, setTheta)
  const f = useMemo(() => cycloidFacts(theta), [theta])
  const tip = (v: Vec2): Vec2 => [f.pos[0] + v[0], f.pos[1] + v[1]]
  const reset = () => {
    player.stop()
    setTheta(I41_DEFAULT)
    setAcc(false)
    setTrace(true)
  }
  return (
    <Fig
      id="i4-1"
      number="4.4"
      kind="Interactive"
      title="Roll the wheel and watch the velocity of the rim point shrink to zero at the cusp."
      note="The arrow at the rim point is the velocity; its length is the speed. At the top of the arch it is longest (speed 2), and on the ground it vanishes."
    >
      <Plane x={[-1, 13.6]} y={[-0.5, 2.5]} tickStep={1} maxHeight={300} label={`A wheel of radius 1 rolling along the x-axis, turned through θ = ${fmt(theta, 3)} radians. The rim point is at (${fmt(f.pos[0], 3)}, ${fmt(f.pos[1], 3)}) with velocity (${fmt(f.vel[0], 3)}, ${fmt(f.vel[1], 3)}) and speed ${fmt(f.speed, 3)}`}>
        <PolyLine pts={[[-1, 0], [13.6, 0]]} series="lib-ink" width={2} />
        {trace ? <ParamPlot p={cycloidPoint} t={[0, theta]} series="lib-c1" width={3} samples={400} /> : null}
        <ParamPlot p={(s) => [f.centre[0] + Math.cos(s), 1 + Math.sin(s)]} t={[0, 2 * PI]} series="lib-c3" width={2} />
        <PolyLine pts={[f.centre, f.pos]} series="lib-c3" width={1.5} />
        <SeriesDot at={f.centre} series="lib-c3" r={3} />
        {acc ? <Arrow from={f.pos} to={tip(f.acc)} series="lib-c4" width={2} dashed /> : null}
        {f.atRest ? null : <Arrow from={f.pos} to={tip(f.vel)} series="lib-c2" width={3} />}
        <SeriesDot at={f.pos} series="lib-c2" r={5.5} />
      </Plane>
      <div className="mt-4">
        <ControlGrid max={1}>
          <SliderField label="θ" value={theta} min={0} max={I41_MAX} step={0.01} unit="radians" onChange={(v) => { player.stop(); setTheta(v) }} format={(v) => fmt(v, 3)} />
        </ControlGrid>
      </div>
      <ToolRow>
        <OnOff label="Show acceleration" value={acc} onChange={setAcc} />
        <OnOff label="Show trace" value={trace} onChange={setTrace} />
      </ToolRow>
      <ButtonRow label="Actions">
        <PlayButton playing={player.playing} onClick={player.toggle} />
        <ActionButton onClick={() => { player.stop(); setTheta(PI) }}>Top of the arch (θ = π)</ActionButton>
        <ActionButton onClick={() => { player.stop(); setTheta(2 * PI) }}>Cusp (θ = 2π)</ActionButton>
        <ResetButton onClick={reset} />
      </ButtonRow>
      <Lines>
        <p>θ = {fmt(theta, 3)} rad</p>
        <p>
          position (x, y) = (θ − sin θ, 1 − cos θ) = ({fmt(f.pos[0], 3)}, {fmt(f.pos[1], 3)})
        </p>
        <p>
          velocity (1 − cos θ, sin θ) = ({fmt(f.vel[0], 3)}, {fmt(f.vel[1], 3)})
        </p>
        <p>{f.atRest ? 'speed = 0: the point is at rest on the ground (cusp)' : `speed 2|sin(θ/2)| = ${fmt(f.speed, 3)}`}</p>
        <p>slope dy/dx = cot(θ/2) = {f.slope === null ? 'vertical (cusp)' : fmt(f.slope, 3)}</p>
        {acc ? (
          <p>
            acceleration (sin θ, cos θ) = ({fmt(f.acc[0], 3)}, {fmt(f.acc[1], 3)})
          </p>
        ) : null}
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">the cycloid traced so far</LegendItem>
        <LegendItem series="lib-c3">the wheel (radius 1) and its radius to the rim point</LegendItem>
        <LegendItem series="lib-c2">the rim point and its velocity arrow (1 unit of velocity = 1 unit of length)</LegendItem>
        <LegendItem series="lib-c4">acceleration, dashed, same scale (when shown)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f4-4 ───────────────────────── */

function F44Fig() {
  return (
    <Fig
      id="f4-4"
      number="4.5"
      title="Inscribed polygons approach the length 8a of one cycloid arch."
      note="Each polygon joins points of the arch by straight chords. Doubling the number of chords increases the total length towards, but never beyond, 8."
    >
      <PanelGrid cols={2}>
        {F44_N.map((n) => {
          const len = cycloidChordLength(n)
          const poly = cycloidPolygon(n)
          return (
            <Panel key={n} title={`n = ${n}, length = ${fmt(len, 4)}`} footer={`limit 8a = ${F44_LIMIT}`}>
              <Plane x={[-0.3, 6.6]} y={[-0.3, 2.3]} tickStep={1} maxHeight={240} label={`The cycloid arch r(θ) = (θ − sin θ, 1 − cos θ) for a = 1 with the inscribed polygon of ${n} equal steps in θ; its length is ${fmt(len, 4)}, below the limit 8`}>
                <ParamPlot p={cycloidPoint} t={[0, CYCLOID_ARCH]} series="lib-c1" width={2.5} samples={300} />
                <PolyLine pts={poly} series="lib-c3" width={2} />
                {poly.map((p, i) => (
                  <SeriesDot key={i} at={p} series="lib-c2" r={n >= 16 ? 2.75 : 3.5} />
                ))}
              </Plane>
            </Panel>
          )
        })}
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">the arch r(θ) = (θ − sin θ, 1 − cos θ), 0 ≤ θ ≤ 2π</LegendItem>
        <LegendItem series="lib-c3">the inscribed polygon: straight chords between points of the arch</LegendItem>
        <LegendItem series="lib-c2">its vertices, equally spaced in θ</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i4-2 ───────────────────────── */

function I42Fig() {
  const [c, setC] = useState(I42_C_DEFAULT)
  const [t, setT] = useState(I42_T_DEFAULT)
  const player = usePlayer(t, I42_T_MAX, 1, setT)
  const f = useMemo(() => bugFacts(c, t), [c, t])
  const xMax = Math.max(3 * c + 3, (PI + 1) * c + 1.5)
  const yMaxSpeed = Math.ceil(f.max * 2) / 2 + 0.5
  const car = (s: number): Vec2 => [c * t + Math.cos(s), Math.sin(s)]
  const afterCar: Vec2 = [f.pos[0] + c, f.pos[1]]
  const tipV: Vec2 = [f.pos[0] + f.vel[0], f.pos[1] + f.vel[1]]
  const reset = () => {
    player.stop()
    setC(I42_C_DEFAULT)
    setT(I42_T_DEFAULT)
  }
  return (
    <Fig
      id="i4-2"
      number="4.6"
      kind="Interactive"
      title="A ladybug on a moving car: how the car's speed changes the bug's speed."
      note="Arrows are drawn tip to tail: car velocity (horizontal) plus walking velocity (tangent to the semicircle) gives the velocity relative to the road. Speeds add only when the arrows are parallel."
    >
      <Plane x={[-1.5, xMax]} y={[-0.5, 1.5]} tickStep={1} maxHeight={260} label={`A semicircular car moving right at speed ${fmt(c, 1)} with a bug walking round it. At t = ${fmt(t, 2)} the bug is at (${fmt(f.pos[0], 3)}, ${fmt(f.pos[1], 3)}) with velocity (${fmt(f.vel[0], 3)}, ${fmt(f.vel[1], 3)}) and speed ${fmt(f.speed, 3)}`}>
        <PolyLine pts={[[-1.5, 0], [xMax, 0]]} series="lib-ink" width={2} />
        <ParamPlot p={car} t={[0, PI]} series="lib-c3" width={2.5} />
        <PolyLine pts={[[c * t - 1, 0], [c * t + 1, 0]]} series="lib-c3" width={2.5} />
        <ParamPlot p={(s) => bugPosition(c, s)} t={[0, t]} series="lib-c1" width={3} />
        {c > 1e-9 ? <Arrow from={f.pos} to={afterCar} series="lib-c4" width={2.5} /> : null}
        {Math.hypot(...f.walk) > 0 ? <Arrow from={afterCar} to={tipV} series="lib-c3" width={2.5} /> : null}
        {f.speed > 0.0005 ? <Arrow from={f.pos} to={tipV} series="lib-c2" width={3.25} /> : null}
        <SeriesDot at={f.pos} series="lib-c2" r={5.5} />
      </Plane>
      <div className="mt-4">
        <p className="label-mono mb-1 text-ink-muted">Speed of the bug against t</p>
        <Plane x={[0, I42_T_MAX]} y={[0, yMaxSpeed]} equal={false} maxHeight={220} aspect={0.4} tickStep={[0.5, 1]} axisLabels={['t', 'speed']} label={`The speed sqrt(c² + 1 − 2c sin t) of the bug for t from 0 to π with c = ${fmt(c, 1)}: smallest ${fmt(f.min, 3)} at t = π/2 and largest ${fmt(f.max, 3)} at the ends; the marker is at t = ${fmt(t, 2)}`}>
          <FnPlot f={(s) => bugSpeed(c, s)} series="lib-c1" samples={200} />
          <SeriesDot at={[Math.min(t, I42_T_MAX), f.speed]} series="lib-c3" r={5} />
        </Plane>
      </div>
      <div className="mt-4">
        <ControlGrid max={2}>
          <SliderField label="Car speed c" value={c} min={0} max={6} step={0.1} unit="length/s" onChange={setC} format={(v) => fmt(v, 1)} />
          <SliderField label="Time t" value={t} min={0} max={I42_T_MAX} step={0.01} unit="s" onChange={(v) => { player.stop(); setT(v) }} format={(v) => fmt(v, 3)} />
        </ControlGrid>
      </div>
      <ButtonRow label="Actions">
        <PlayButton playing={player.playing} onClick={player.toggle} />
        <ResetButton onClick={reset} />
      </ButtonRow>
      <Lines>
        <p>
          bug position (ct + cos t, sin t) = ({fmt(f.pos[0], 3)}, {fmt(f.pos[1], 3)})
        </p>
        <p>
          velocity (c − sin t, cos t) = ({fmt(f.vel[0], 3)}, {fmt(f.vel[1], 3)})
        </p>
        <p>speed √(c² + 1 − 2c sin t) = {fmt(f.speed, 3)}</p>
        <p>
          over the walk: minimum {fmt(f.min, 3)} (at t = π/2), maximum {fmt(f.max, 3)} (at t = 0 and t = π)
        </p>
        {f.notes.map((n) => (
          <p key={n} className="text-ink-muted">
            {n}
          </p>
        ))}
      </Lines>
      <LegendList>
        <LegendItem series="lib-c3">the car (semicircle) and the bug's walking velocity relative to the car</LegendItem>
        <LegendItem series="lib-c4">the car's velocity (c, 0)</LegendItem>
        <LegendItem series="lib-c2">the bug and its velocity relative to the road (sum of the two)</LegendItem>
        <LegendItem series="lib-c1">the path of the bug so far</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f4-5 ───────────────────────── */

function F45Fig() {
  const wedges = [0, 1, 2, 3].map((k) => {
    const [t0, t1] = wedgeRange(k)
    const mid = ellipsePoint((t0 + t1) / 2)
    return { k, poly: wedgePolygon(k), area: wedgeArea(k), label: [0.58 * mid[0], 0.58 * mid[1]] as Vec2 }
  })
  const v0 = ellipseVelocity(0)
  const v1 = ellipseVelocity(PI / 4)
  const p0 = ellipsePoint(0)
  const p1 = ellipsePoint(PI / 4)
  const k = 0.25
  return (
    <Fig
      id="f4-5"
      number="4.7"
      title="Equal areas in equal times on the ellipse r(t) = (3cos 2t, 2 sin 2t)."
      note="The origin is the centre of the ellipse, not a focus, so this is not a planetary orbit, but the force on the point is central and the area law holds. All four wedges have area 3π/4."
    >
      <Plane x={[-3.8, 3.8]} y={[-2.7, 2.7]} tickStep={1} maxHeight={420} label="The ellipse x²/9 + y²/4 = 1 with four wedges from the centre, each swept in time π/8 and each of area 3π/4 ≈ 2.356. The speed is 4 at (3, 0) and 6 at (0, 2)">
        {wedges.map((w) => (
          <Poly key={w.k} pts={w.poly} series="lib-c3" opacity={w.k % 2 === 0 ? 0.38 : 0.14} width={1} />
        ))}
        <ParamPlot p={ellipsePoint} t={[0, PI]} series="lib-c1" width={2.75} />
        <Arrow from={p0} to={[p0[0] + k * v0[0], p0[1] + k * v0[1]]} series="lib-c2" width={3} label={`speed ${ellipseSpeed(0)}`} labelOffset={[8, 4]} />
        <Arrow from={p1} to={[p1[0] + k * v1[0], p1[1] + k * v1[1]]} series="lib-c2" width={3} label={`speed ${ellipseSpeed(PI / 4)}`} labelOffset={[-4, -10]} />
        {wedges.map((w) => (
          <PlaneText key={w.k} at={w.label} anchor="middle" offset={[0, 4]} className="fill-ink text-[12px]">
            {fmt(w.area, 3)}
          </PlaneText>
        ))}
        <SeriesDot at={[0, 0]} series="lib-ink" r={4} label="force centre" labelOffset={[-8, 18]} />
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">the ellipse, traced once in time π</LegendItem>
        <LegendItem series="lib-c3">four wedges swept in time π/8 each (t from kπ/4 to kπ/4 + π/8, k = 0…3), alternately shaded, each of area 6·π/8 = 3π/4 ≈ 2.356</LegendItem>
        <LegendItem series="lib-c2">velocity at t = 0 (speed 4) and t = π/4 (speed 6), arrow length proportional to speed</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch04Visual({ id }: { id: string }) {
  switch (id) {
    case 'f4-1':
      return <F41Fig />
    case 'f4-2':
      return <F42Fig />
    case 'f4-3':
      return <F43Fig />
    case 'i4-1':
      return <I41Fig />
    case 'f4-4':
      return <F44Fig />
    case 'i4-2':
      return <I42Fig />
    case 'f4-5':
      return <F45Fig />
    default:
      return null
  }
}
