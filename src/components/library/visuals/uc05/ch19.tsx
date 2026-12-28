import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton } from '@/components/long-form/chart-kit'
import { ActionButton, Arrow, LegendItem, Line, Plane, PlaneText, Poly, Ring, fmt } from '@/components/library/viz-kit'
import { Curve, HLine, TickGrid, VLine, sampleFn } from '@/components/library/plot-kit'
import { ClampField, Fig, LegendList, Lines, MutedItem, Panel, PanelGrid, PoleX, SelectField, SeriesDot, WideOnly, LabelPick, ticks, ToolRow } from './shared'
import { ArrowPath, Head } from './phase'
import { eigenLines, type Pt } from './lin2'
import { HeadsAt, PlaneCircle } from './nl-parts'
import { SquareMark } from './nl-parts'
import {
  F191_K,
  F191_STARTS,
  F192_HIGHLIGHT,
  F192_LEVELS,
  F192_PEAK,
  F193_LEAVE,
  F193_STARTS,
  I191_DEFAULT,
  I191_PRESETS,
  I191_W,
  I192_BASES,
  I192_D,
  I192_DEFAULT,
  I192_SHAPES,
  I192_T,
  arrowScale,
  baseOf,
  contourClosed,
  eigLine,
  eigPoints,
  f191Trajectory,
  f192Field,
  f193Spiral,
  f193Trajectory,
  f194A,
  f194B,
  f194C,
  i192Info,
  linField,
  pOf,
  presetOf,
  probe,
  saddleLines,
  shapeOf,
  sinkSpiral,
  tdTrail,
  topOfContour,
  typeOf,
  type BaseId,
  type PresetId,
  type ShapeId,
} from './math-ch19'

const alert = (text: string) => (
  <p role="status" className="mt-4 rounded-sm border border-accent/60 bg-accent-soft px-4 py-3 text-sm text-ink">
    {text}
  </p>
)

const mat = (A: number[][], d = 3) => `[[${fmt(A[0][0], d)}, ${fmt(A[0][1], d)}], [${fmt(A[1][0], d)}, ${fmt(A[1][1], d)}]]`

/* ───────────────────────── i19-1 ───────────────────────── */

/** The 9 × 9 arrows of one field; arrows inside the zoom circle are in colour, outside in light grey. */
function FieldArrows({ field, scale, centre, r, series }: { field: (p: Pt) => Pt; scale: number; centre: Pt; r: number; series: 'lib-c1' | 'lib-c2' }) {
  const pts = useMemo(() => {
    const out: Pt[] = []
    for (let i = -4; i <= 4; i++) for (let j = -4; j <= 4; j++) out.push([centre[0] + i * 0.4, centre[1] + j * 0.4])
    return out
  }, [centre])
  return (
    <g>
      {pts.map((p) => {
        const F = field(p)
        const inside = Math.hypot(p[0] - centre[0], p[1] - centre[1]) <= r + 1e-9
        const tiny = Math.hypot(F[0], F[1]) < 1e-9
        const tip: Pt = [p[0] + scale * F[0], p[1] + scale * F[1]]
        return (
          <g key={`${p[0]},${p[1]}`} opacity={inside ? 1 : 0.45}>
            {tiny ? <SeriesDot at={p} series={inside ? series : 'lib-ink'} r={2.5} /> : <Arrow from={p} to={tip} series={series} muted={!inside} width={1.75} />}
          </g>
        )
      })}
    </g>
  )
}

function I191Panel({ id, right, s }: { id: PresetId; right: boolean; s: { r: number; phi: number } }) {
  const P = presetOf(id)
  const scale = useMemo(() => arrowScale(P), [P])
  const pr = probe(P, s.r, s.phi)
  const W = I191_W
  const field = (p: Pt): Pt => (right ? linField(P, p) : P.F(p[0], p[1]))
  const tipOf = (v: Pt): Pt => [pr.Q[0] + scale * v[0], pr.Q[1] + scale * v[1]]
  const tTrue = tipOf(pr.trueV)
  const tLin = tipOf(pr.linV)
  const lines = right ? eigenLines(P.A) : []
  return (
    <Plane
      x={[P.P0[0] - W, P.P0[0] + W]}
      y={[P.P0[1] - W, P.P0[1] + W]}
      tickStep={0.5}
      axisLabels={['x', 'y']}
      maxHeight={420}
      label={`${right ? 'Right' : 'Left'} panel: ${right ? 'the velocity field of the linearization A(p − P0)' : `the true velocity field of ${P.system}`} on the window P0 ± ${W} with P0 = (${fmt(P.P0[0], 0)}, ${fmt(P.P0[1], 0)}). A circle of radius ${fmt(s.r, 2)} around P0 separates the coloured arrows inside from the grey ones outside; the probe point Q at ${fmt(s.phi, 0)} degrees carries both arrows F(Q) and A(Q − P0) and their difference.`}
    >
      {lines.map((l) => (
        <Line key={l.lambda} p={P.P0} d={l.v} dashed width={1.25} />
      ))}
      <FieldArrows field={field} scale={scale} centre={P.P0} r={s.r} series={right ? 'lib-c2' : 'lib-c1'} />
      <PlaneCircle c={P.P0} r={s.r} muted width={1.5} />
      <Arrow from={pr.Q} to={tTrue} series="lib-c1" width={3.5} />
      <Arrow from={pr.Q} to={tLin} series="lib-c2" width={3.5} />
      <Arrow from={tLin} to={tTrue} series="lib-c3" width={2.5} />
      <SeriesDot at={pr.Q} series="lib-ink" r={4} />
      <SeriesDot at={P.P0} series="lib-c4" r={5.5} />
    </Plane>
  )
}

function I191Fig() {
  const [s, setS] = useState(I191_DEFAULT)
  const P = presetOf(s.preset)
  const pr = probe(P, s.r, s.phi)
  const t = typeOf(P.A)
  const eigenLabel = eigLine(P.A)
  const typeLabel = t.key === 'zero' ? 'zero eigenvalue (line of critical points)' : t.label
  return (
    <Fig
      id="i19-1"
      number="19.1"
      kind="Interactive"
      title="Zoom in on a critical point and watch the nonlinear velocity field turn into its linearization."
      note="Left: the true velocity field of the nonlinear system around its critical point P0. Right: the velocity field of the linearization u′ = J(P0) u. As the radius r shrinks, the two fields agree better and better; the printed relative error falls at least in proportion to r (like r for preset B, whose nonlinear terms are quadratic, like r² for A and C, whose first nonlinear terms are cubic). Preset C agrees to first order as well, but its linearization is a borderline case, so agreement of the fields does not decide the long-term behaviour."
    >
      <div role="group" aria-label="Preset system" className="mb-4 flex flex-wrap items-center gap-2">
        {I191_PRESETS.map((p) => (
          <ActionButton key={p.id} pressed={s.preset === p.id} onClick={() => setS((o) => ({ ...o, preset: p.id }))}>
            {p.label}
          </ActionButton>
        ))}
      </div>
      <ControlGrid>
        <ClampField label="Zoom radius r" unit="units" value={s.r} min={0.05} max={1.5} step={0.05} onChange={(v) => setS((o) => ({ ...o, r: v }))} format={(v) => fmt(v, 2)} />
        <ClampField label="Probe direction φ" unit="°" value={s.phi} min={0} max={360} step={5} onChange={(v) => setS((o) => ({ ...o, phi: v }))} format={(v) => `${fmt(v, 0)}°`} />
      </ControlGrid>
      <ToolRow>
        <ResetButton onClick={() => setS(I191_DEFAULT)} />
      </ToolRow>
      <p className="mt-3 text-sm text-ink-muted">
        System: <span className="text-ink">{P.system}</span>, critical point P0 = ({fmt(P.P0[0], 0)}, {fmt(P.P0[1], 0)})
      </p>
      <div className="mt-3">
        <PanelGrid cols={2}>
          <Panel title="True field F(p) = (f, g)">
            <I191Panel id={s.preset} right={false} s={s} />
          </Panel>
          <Panel title="Linearization A (p − P0)">
            <I191Panel id={s.preset} right s={s} />
          </Panel>
        </PanelGrid>
      </div>
      <LegendList>
        <LegendItem series="lib-c1">left: true field F; the arrows have the true direction and a length proportional to |F| (longest arrow 0.3 units)</LegendItem>
        <LegendItem series="lib-c2">right: linear field A (p − P0), same scale; dashed grey lines: the real eigenlines of A</LegendItem>
        <LegendItem series="lib-c3">difference F(Q) − A(Q − P0), drawn from the tip of the linear arrow to the tip of the true arrow</LegendItem>
        <LegendItem series="lib-c4">critical point P0; the grey circle has radius r, arrows outside it are drawn light grey; Q (black dot) is the probe point on the circle</LegendItem>
      </LegendList>
      <Lines>
        <p>A = {mat(P.A)}</p>
        <p>
          T = {fmt(t.T, 3)}, D = {fmt(t.D, 3)}, Δ = T² − 4D = {fmt(t.delta, 3)}
        </p>
        <p>eigenvalues: {eigenLabel}</p>
        <p>
          type: {typeLabel}. Structurally stable: {t.stable ? 'yes' : 'no (borderline)'}
        </p>
        {pr.err === null ? (
          <p>the linear part vanishes in this direction; the error ratio is undefined</p>
        ) : (
          <p>
            relative error e(r, φ) = |F(Q) − A(Q − P0)| / |A(Q − P0)| = {fmt(pr.err, 4)} ({fmt(pr.err * 100, 2)}%)
          </p>
        )}
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f19-1 ───────────────────────── */

const PI = Math.PI
const piTicks = F191_K.filter((k) => k >= -2).map((k) => ({ v: k * PI, label: k === 0 ? '0' : k === 1 ? 'π' : k === -1 ? '−π' : k < 0 ? `−${-k}π` : `${k}π` }))

function F191Fig() {
  const trajs = useMemo(() => F191_STARTS.map((s) => ({ id: s.id, ...f191Trajectory(s.p) })), [])
  return (
    <Fig
      id="f19-1"
      number="19.2"
      title="The damped pendulum in the phase plane: spiral sinks at the hanging positions, saddles at the upright positions."
      note="The vertical axis is the angular velocity ω, the horizontal axis the angle θ, so every spiral turns clockwise. All sinks look alike and all saddles look alike, because the Jacobian depends on θ only through cos θ. The thick trajectory leaves θ = 0 with ω = 6, passes over the saddle at θ = π and settles into the sink at 2π."
    >
      <Plane x={[-7, 14]} y={[-6, 7]} equal={false} bare aspect={0.62} maxHeight={520} label="Phase plane of the damped pendulum θ′ = ω, ω′ = −2 sin θ − ω, θ from −7 to 14 and ω from −6 to 7. Spiral sinks at θ = −2π, 0, 2π, 4π; saddles at −π, π, 3π, with their stable lines of slope −2 and unstable lines of slope 1. Five trajectories: the thick one from (0, 6) goes once over the top and ends in the sink at 2π; the one from (0, 4) falls back into the sink at 0.">
        <TickGrid xTicks={piTicks} yTicks={ticks(-6, 6, 2)} xLabel="θ" yLabel="ω" />
        <HLine y={0} dashed={false} width={1} />
        {F191_K.filter((k) => k % 2 !== 0).map((k) => {
          const L = saddleLines(k * PI)
          return (
            <g key={`s${k}`}>
              <Curve pts={L.stable} series="lib-c2" dashed width={1.75} />
              <Curve pts={L.unstable} series="lib-c2" dashed width={1.75} />
              <Head at={[k * PI - 0.45, 0.9]} dir={[1, -2]} series="lib-c2" size={9} />
              <Head at={[k * PI + 0.45, -0.9]} dir={[1, -2]} series="lib-c2" size={9} />
              <Head at={[k * PI + 0.45, 0.45]} dir={[1, 1]} series="lib-c2" size={9} />
              <Head at={[k * PI - 0.45, -0.45]} dir={[-1, -1]} series="lib-c2" size={9} />
            </g>
          )
        })}
        {F191_K.filter((k) => k % 2 === 0).map((k) => (
          <Curve key={`sp${k}`} pts={sinkSpiral(k * PI)} series="lib-c1" width={1.5} opacity={0.8} />
        ))}
        {trajs.map((t, i) => (
          <ArrowPath key={t.id} pts={t.pts} series={i === 0 ? 'lib-c3' : 'lib-c1'} width={i === 0 ? 3.5 : 2} headFrac={i === 0 ? 0.28 : 0.22} headSize={i === 0 ? 11 : 9} />
        ))}
        {F191_K.map((k) => (k % 2 === 0 ? <SeriesDot key={k} at={[k * PI, 0]} series="lib-c1" r={5.5} /> : <SquareMark key={k} at={[k * PI, 0]} series="lib-c2" size={11} />))}
        <WideOnly min={420}>
          <PlaneText at={[0, 6]} anchor="start" offset={[8, -2]} className="fill-ink text-[12px]">T1</PlaneText>
          <PlaneText at={[0, 4]} anchor="start" offset={[8, 4]} className="fill-ink text-[12px]">T2</PlaneText>
        </WideOnly>
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">spiral sink = pendulum hanging down (disc), with the clockwise spiral of its linearization; thin lines: trajectories T2 to T5</LegendItem>
        <LegendItem series="lib-c2">saddle = pendulum balanced upright (square); dashed lines: stable line (direction (1, −2), arrows in) and unstable line (direction (1, 1), arrows out), half-length 0.9 in θ</LegendItem>
        <LegendItem series="lib-c3">T1 from (0, 6): goes once over the top and ends at (2π, 0); T2 from (0, 4) falls back to (0, 0); T3 from (0.8, 0), T4 from (−3, 2), T5 from (7, −3)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f19-3 ───────────────────────── */

function F193Fig() {
  const trajs = useMemo(() => F193_STARTS.map((p) => f193Trajectory(p)), [])
  const leave = useMemo(() => f193Trajectory(F193_LEAVE), [])
  const spiral = useMemo(() => f193Spiral(), [])
  const box = (c: Pt, h = 0.28) => [[c[0] - h, c[1] - h], [c[0] + h, c[1] - h], [c[0] + h, c[1] + h], [c[0] - h, c[1] + h]] as Pt[]
  const sv = 0.3 / Math.sqrt(13)
  return (
    <Fig
      id="f19-3"
      number="19.3"
      title="Assembling the portrait of a predator-prey system from three local pictures."
      evidence={['SYNTHESIS']}
      note="The axes are invariant lines, so no trajectory can cross them. Prey grow along the x-axis away from the origin to the carrying capacity 2; predators alone decay along the y-axis; with both present the populations spiral into the balance point (1, 1). That every trajectory in the open quadrant ends at (1, 1) is what the picture suggests and the numerical runs show; it is not proved here."
    >
      <Plane x={[0, 3]} y={[0, 3]} tickStep={0.5} axisLabels={['x (prey)', 'y (predator)']} maxHeight={560} label="Phase portrait of x′ = 2x − x² − xy, y′ = −y + xy on the closed quadrant 0 to 3 in both variables. Saddles at (0, 0) and (2, 0), spiral sink at (1, 1). Along the x-axis motion runs from 0 to 2 and from beyond 2 back to 2; along the y-axis it runs toward the origin. Six trajectories, one of them leaving the saddle at (2, 0), spiral counterclockwise into (1, 1). Small dashed boxes show the local linear pictures.">
        {/* local boxes */}
        <Poly pts={box([0, 0])} series="lib-ink" opacity={0} width={1} dashed />
        <Poly pts={box([2, 0])} series="lib-ink" opacity={0} width={1} dashed />
        <Poly pts={box([1, 1], 0.32)} series="lib-ink" opacity={0} width={1} dashed />
        {/* invariant axes */}
        <Arrow from={[0, 2.6]} to={[0, 2.0]} muted width={2} />
        <Arrow from={[0, 1.7]} to={[0, 1.1]} muted width={2} />
        <Arrow from={[0, 0.8]} to={[0, 0.45]} muted width={2} />
        <Arrow from={[0.45, 0]} to={[0.95, 0]} muted width={2} />
        <Arrow from={[1.05, 0]} to={[1.6, 0]} muted width={2} />
        <Arrow from={[2.9, 0]} to={[2.45, 0]} muted width={2} />
        {/* local pictures */}
        <Arrow from={[0, 0]} to={[0.24, 0]} series="lib-c2" dashed width={1.75} />
        <Arrow from={[0, 0.25]} to={[0, 0.05]} series="lib-c2" dashed width={1.75} />
        <Arrow from={[1.75, 0]} to={[1.95, 0]} series="lib-c2" dashed width={1.75} />
        <Arrow from={[2.25, 0]} to={[2.05, 0]} series="lib-c2" dashed width={1.75} />
        <Arrow from={[2, 0]} to={[2 - 2 * sv, 3 * sv]} series="lib-c2" dashed width={1.75} />
        <Curve pts={spiral} series="lib-c1" width={1.5} />
        {trajs.map((t, i) => (
          <ArrowPath key={i} pts={t} series="lib-c1" width={2} headFrac={0.2} />
        ))}
        <ArrowPath pts={leave} series="lib-c3" width={3} headFrac={0.25} />
        <SquareMark at={[0, 0]} series="lib-c2" />
        <SquareMark at={[2, 0]} series="lib-c2" />
        <SeriesDot at={[1, 1]} series="lib-c4" r={5.5} />
        <WideOnly min={460}>
          <PlaneText at={[0, 0]} anchor="start" offset={[10, -16]} className="fill-ink text-[12px]">(0, 0) saddle</PlaneText>
          <PlaneText at={[2, 0]} anchor="middle" offset={[0, -16]} className="fill-ink text-[12px]">(2, 0) saddle</PlaneText>
          <PlaneText at={[1, 1]} anchor="start" offset={[14, 22]} className="fill-ink text-[12px]">(1, 1) spiral sink</PlaneText>
        </WideOnly>
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">trajectories from (0.1, 0.1), (0.1, 2.5), (2.8, 1.5), (0.5, 0.05) and (2.5, 2.8); all end at (1, 1)</LegendItem>
        <LegendItem series="lib-c3">the trajectory leaving the saddle (2, 0), from (1.998, 0.003)</LegendItem>
        <LegendItem series="lib-c2">saddles (squares) at (0, 0), A = [[2, 0], [0, −1]] (eigenvalues 2 along x, −1 along y), and (2, 0), A = [[−2, −2], [0, 1]] (eigenvalue −2 along x, 1 along (−2, 3) into the quadrant); dashed arrows in the boxes: the eigenlines</LegendItem>
        <LegendItem series="lib-c4">spiral sink (1, 1), A = [[−1, −1], [1, 0]], eigenvalues −0.5 ± 0.866 i, counterclockwise (the spiral in its box); grey arrows on the axes: motion along the invariant lines</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i19-2 ───────────────────────── */

const REGION_NODE_LEFT: Pt[] = (() => {
  const pts: Pt[] = []
  for (let T = -6; T <= 0.0001; T += 0.25) pts.push([T, (T * T) / 4])
  return [[-6, 0], [0, 0], ...pts.slice().reverse()]
})()

function I192Fig() {
  const [s, setS] = useState(I192_DEFAULT)
  const info = useMemo(() => i192Info(s.base, s.shape, s.eps), [s])
  const A0 = baseOf(s.base)
  const trail = useMemo(() => tdTrail(A0, shapeOf(s.shape)), [A0, s.shape])
  const para = useMemo(() => sampleFn((T) => (T * T) / 4, -6, 6, 120), [])
  const eig = eigPoints(info.A)
  const t0: Pt = [info.base.T, info.base.D]
  const t1: Pt = [info.now.T, info.now.D]
  const e = info.now
  const turn = info.turn
  const nodeL: Pt[] = REGION_NODE_LEFT
  const nodeR: Pt[] = nodeL.map((p) => [-p[0], p[1]] as Pt)
  const spiralL: Pt[] = [...para.filter((p) => p[0] <= 1e-9), [0, 12], [-6, 12]]
  const spiralR: Pt[] = [[0, 12], ...para.filter((p) => p[0] >= -1e-9), [6, 12]]
  return (
    <Fig
      id="i19-2"
      number="19.4"
      kind="Interactive"
      title="Nudge a linear system and see which types survive: structural stability in the trace-determinant plane."
      note="The dot shows (T, D) of the perturbed matrix A(eps) = A0 + eps E. Open regions are structurally stable; a point on the parabola, on the vertical axis or on the horizontal axis can be pushed into a neighbouring region by a small nudge, depending on the direction of the nudge."
    >
      <ControlGrid>
        <SelectField label="Base matrix A0" value={s.base} onChange={(v) => setS((o) => ({ ...o, base: v as BaseId }))} options={I192_BASES.map((b) => ({ value: b.id, label: b.label }))} />
        <SelectField label="Perturbation shape E" value={s.shape} onChange={(v) => setS((o) => ({ ...o, shape: v as ShapeId }))} options={I192_SHAPES.map((b) => ({ value: b.id, label: `${b.label} ${mat(b.E, 0)}` }))} />
        <ClampField label="eps" value={s.eps} min={-1} max={1} step={0.01} onChange={(v) => setS((o) => ({ ...o, eps: v }))} format={(v) => fmt(v, 2)} />
      </ControlGrid>
      <ToolRow>
        <ResetButton onClick={() => setS(I192_DEFAULT)} />
      </ToolRow>
      <div className="mt-4">
        <PanelGrid cols={2}>
          <Panel title="Trace–determinant plane">
            <Plane x={I192_T} y={I192_D} equal={false} bare aspect={0.9} maxHeight={420} label={`Trace–determinant plane, T from −6 to 6 and D from −4 to 8, with the parabola D = T²/4. The current point is (T, D) = (${fmt(e.T, 3)}, ${fmt(e.D, 3)}), type ${e.label}; the open circle is the unperturbed matrix at (${fmt(t0[0], 3)}, ${fmt(t0[1], 3)}).`}>
              <TickGrid xTicks={ticks(-6, 6, 2)} yTicks={ticks(-4, 8, 2)} xLabel="T" yLabel="D" />
              <Poly pts={[[-6, -4], [6, -4], [6, 0], [-6, 0]]} series="lib-c2" opacity={0.14} width={0} />
              <Poly pts={nodeL} series="lib-c1" opacity={0.14} width={0} />
              <Poly pts={nodeR} series="lib-c1" opacity={0.14} width={0} />
              <Poly pts={spiralL} series="lib-c3" opacity={0.14} width={0} />
              <Poly pts={spiralR} series="lib-c3" opacity={0.14} width={0} />
              <HLine y={0} dashed={false} width={1.25} />
              <VLine x={0} dashed={false} width={1.25} />
              <Curve pts={para} muted width={1.75} />
              <Curve pts={trail} muted dotted width={2} opacity={0.8} />
              <Ring at={t0} series="lib-c4" r={6.5} width={2} />
              <SeriesDot at={t1} series="lib-c4" r={5.5} />
              <WideOnly min={330}>
                <PlaneText at={[0, -2]} anchor="middle" className="fill-ink text-[12px]">saddle</PlaneText>
                <PlaneText at={[-4.2, 1.2]} anchor="middle" className="fill-ink text-[12px]">nodal sink</PlaneText>
                <PlaneText at={[4.2, 1.2]} anchor="middle" className="fill-ink text-[12px]">nodal source</PlaneText>
                <PlaneText at={[-3, 6.6]} anchor="middle" className="fill-ink text-[12px]">spiral sink</PlaneText>
                <PlaneText at={[3, 6.6]} anchor="middle" className="fill-ink text-[12px]">spiral source</PlaneText>
              </WideOnly>
            </Plane>
          </Panel>
          <Panel title="Eigenvalues of A(eps)">
            <Plane x={[-6, 6]} y={[-6, 6]} tickStep={2} axisLabels={['Re', 'Im']} maxHeight={420} label={`Eigenvalues of A(eps) in the complex plane, real part horizontal and imaginary part vertical, both from −6 to 6: ${eigLine(info.A)}.`}>
              {eig.map((p, i) => (
                <PoleX key={i} at={p} series="lib-c4" size={7} width={2.5} />
              ))}
            </Plane>
          </Panel>
        </PanelGrid>
      </div>
      <LegendList>
        <LegendItem series="lib-c2">saddle region (D &lt; 0)</LegendItem>
        <LegendItem series="lib-c1">nodal sink / source regions (0 &lt; D &lt; T²/4; sink for T &lt; 0)</LegendItem>
        <LegendItem series="lib-c3">spiral sink / source regions (D &gt; T²/4; sink for T &lt; 0)</LegendItem>
        <LegendItem series="lib-c4">filled dot: the point (T, D) of A(eps) and the two eigenvalue crosses; open circle: the unperturbed (T0, D0); dotted grey line: the path of the point as eps runs over −1 … 1</LegendItem>
        <MutedItem>grey curve: the parabola D = T²/4; the axes T = 0 and D = 0 bound the regions</MutedItem>
      </LegendList>
      {info.outside ? alert(`the point (T, D) = (${fmt(e.T, 3)}, ${fmt(e.D, 3)}) lies outside the plotted window (T from −6 to 6, D from −4 to 8)`) : null}
      {info.eigenOutside ? alert('an eigenvalue lies outside the plotted window (both axes −6 … 6)') : null}
      <Lines>
        <p>A(eps) = {mat(info.A)}</p>
        <p>
          T = {fmt(e.T, 3)}, D = {fmt(e.D, 3)}, Δ = T² − 4D = {fmt(e.delta, 3)}
        </p>
        <p>eigenvalues: {eigLine(info.A)}</p>
        <p>type of A0: {info.base.label}</p>
        <p>type of A(eps): {e.label}</p>
        {turn !== null ? (
          <p>
            per-turn factor exp(2π Re λ / Im λ) = {fmt(turn, 3)} ({turn > 1 ? 'growing' : turn < 1 ? 'decaying' : 'constant'} spiral)
          </p>
        ) : null}
        <p>Type changed: {info.changed ? 'yes' : 'no'}</p>
        <p>Structurally stable type (A0): {info.base.stable ? 'yes' : 'no'}</p>
        {info.note ? <p>{info.note}</p> : null}
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f19-2 ───────────────────────── */

function F192Fig() {
  const pu = useMemo(() => sampleFn(pOf, 0, 6, 240), [])
  const cont = useMemo(() => F192_LEVELS.map((C) => ({ C, pts: contourClosed(C) })), [])
  const hl = useMemo(() => contourClosed(F192_HIGHLIGHT), [])
  const heads = useMemo(() => [0.13, F192_HIGHLIGHT, 0.07, 0.04, 0.02].map((C) => topOfContour(C)), [])
  return (
    <Fig
      id="f19-2"
      number="19.5"
      title="Why the predator-prey cycles of Volterra's system are closed: the contours of h(x, y) = x e^(−x) y e^(−y)."
      note="Left: u e^(−u) rises to its only maximum at u = 1 and then falls. Right: the product h of the two such factors has a single peak at the critical point (1, 1), and the solutions of the system move along the contours of h, clockwise. Near the peak the loops are almost ellipses (the linearization); farther away they are distorted."
    >
      <PanelGrid cols={2}>
        <Panel title="u e^(−u)" footer="Maximum 1/e = 0.3679 at u = 1; the curve then falls back toward 0.">
          <Plane x={[0, 6]} y={[0, 0.45]} equal={false} bare aspect={0.8} maxHeight={380} label="Graph of u e^(−u) for u from 0 to 6, vertical axis 0 to 0.45. It rises from 0, has its single maximum 1/e = 0.3679 at u = 1, marked with dotted lines to both axes, and then falls toward 0.">
            <TickGrid xTicks={ticks(0, 6, 1)} yTicks={ticks(0, 0.4, 0.1, 1)} xLabel="u" yLabel="u e^(−u)" />
            <VLine x={1} dotted series="lib-ink" to={F192_PEAK} />
            <HLine y={F192_PEAK} dotted series="lib-ink" to={1} />
            <Curve pts={pu} series="lib-c1" width={3} />
            <SeriesDot at={[1, F192_PEAK]} series="lib-c4" r={5.5} />
            <LabelPick at={[1, F192_PEAK]} long="maximum at u = 1" short="max" min={300} offset={[12, -8]} />
          </Plane>
        </Panel>
        <Panel title="Contours of h(x, y)" footer="Contours h = 0.13, 0.10, 0.07, 0.04, 0.02, 0.01; thick: h = 2e⁻³ ≈ 0.0996, through (2, 1) and (0.4064, 1). Arrows show the clockwise motion.">
          <Plane x={[0, 4.5]} y={[0, 4.5]} tickStep={1} axisLabels={['x (predators)', 'y (prey)']} maxHeight={460} label="Contours of h(x, y) = x e^(−x) y e^(−y) for x and y from 0 to 4.5: nested closed curves around the single peak at the critical point (1, 1), for h = 0.13, 0.10, 0.07, 0.04, 0.02 and 0.01. The curve h = 0.0996 is highlighted and passes through (2, 1) and (0.4064, 1). Clockwise arrowheads: at the point (1, 2) the motion is to the right. The critical point (0, 0) is a saddle; along the x-axis motion is toward the origin, along the y-axis away from it.">
            <Arrow from={[3.9, 0]} to={[3.1, 0]} muted width={2} />
            <Arrow from={[2.0, 0]} to={[1.3, 0]} muted width={2} />
            <Arrow from={[0, 1.4]} to={[0, 2.1]} muted width={2} />
            <Arrow from={[0, 3.0]} to={[0, 3.8]} muted width={2} />
            {cont.map((c) => (
              <Curve key={c.C} pts={c.pts} series="lib-c1" width={1.75} />
            ))}
            <Curve pts={hl} series="lib-c3" width={3.25} />
            {heads.map((p, i) => (
              <Head key={i} at={p} dir={f192Field(p[0], p[1])} series={i === 1 ? 'lib-c3' : 'lib-c1'} size={10} />
            ))}
            <SquareMark at={[0, 0]} series="lib-c2" />
            <SeriesDot at={[1, 1]} series="lib-c4" r={5.5} />
            <SeriesDot at={[2, 1]} series="lib-c3" r={4.5} />
            <SeriesDot at={[0.4064, 1]} series="lib-c3" r={4.5} />
            <WideOnly min={400}>
              <PlaneText at={[2, 1]} anchor="start" offset={[9, 16]} className="fill-ink text-[12px]">(2, 1)</PlaneText>
              <PlaneText at={[0.4064, 1]} anchor="start" offset={[-4, 20]} className="fill-ink text-[12px]">(0.4064, 1)</PlaneText>
              <PlaneText at={[1, 1]} anchor="start" offset={[8, -10]} className="fill-ink text-[12px]">centre</PlaneText>
            </WideOnly>
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">contours of h; x is the predator, y the prey</LegendItem>
        <LegendItem series="lib-c3">h = 2e⁻³ ≈ 0.0996 through (2, 1) and (0.4064, 1); the field at (1, 2) is (1, 0), pointing right</LegendItem>
        <LegendItem series="lib-c4">peak (1, 1) = centre, h = e⁻² = 0.1353; the square at (0, 0) is the saddle</LegendItem>
        <MutedItem>grey arrows on the axes: along the x-axis (no prey) predators decay toward the origin, along the y-axis (no predators) prey grow away from it</MutedItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f19-4 ───────────────────────── */

const fractionIdx = (n: number, fr: number[]) => fr.map((f) => Math.min(n - 2, Math.round(f * (n - 1))))

function F194Fig() {
  const a = useMemo(() => f194A(), [])
  const b = useMemo(() => f194B(), [])
  const c = useMemo(() => f194C(), [])
  const panels = [
    { key: 'a', title: '(a) y′ = −x − y³', pts: a.drawn, cc: -1, kind: 'in', note: `trajectory from (0.5, 0): the first 12 turns of 100 time units are drawn; at t = 100 it is at (${fmt(a.end[0], 3)}, ${fmt(a.end[1], 3)}) and V has fallen from 0.25 to ${fmt(a.V1, 4)}` },
    { key: 'b', title: '(b) y′ = −x', pts: b, cc: 0, kind: 'cycle', note: 'the circle of radius 0.5 through (0.5, 0): V stays 0.25' },
    { key: 'c', title: '(c) y′ = −x + y³', pts: c.pts, cc: 1, kind: 'out', note: `trajectory from (0.3, 0) stopped at distance 1.5 (t = ${fmt(c.tStop, 2)}); the solution blows up in finite time` },
  ] as const
  const vp = (cc: number) => (cc < 0 ? 'V′ = 2xx′ + 2yy′ = −2y⁴' : cc === 0 ? 'V′ = 2xx′ + 2yy′ = 0' : 'V′ = 2xx′ + 2yy′ = +2y⁴')
  return (
    <Fig
      id="f19-4"
      number="19.6"
      title="One linearization, three fates: the same linearized centre can be a centre, a spiral sink or a spiral source."
      note="Near the origin the three systems are almost the same, and their linearizations are identical (x′ = y, y′ = −x). The cubic term in the second equation damps (a), is absent in (b) and anti-damps (c); the function V, the squared distance to the origin, decreases, stays constant or increases accordingly."
    >
      <PanelGrid cols={3}>
        {panels.map((p) => (
          <Panel key={p.key} title={p.title} footer={<><span className="text-ink">{vp(p.cc)}</span><br />{p.note}</>}>
            <Plane x={[-1.6, 1.6]} y={[-1.6, 1.6]} tickStep={0.5} axisLabels={['x', 'y']} maxHeight={360} label={`Panel ${p.key}: phase plane from −1.6 to 1.6 in both variables for x′ = y, ${p.title.slice(4)}. ${p.kind === 'in' ? 'A clockwise spiral winds inward from (0.5, 0).' : p.kind === 'cycle' ? 'The circle of radius 0.5, traversed clockwise.' : 'A clockwise spiral winds outward from (0.3, 0) to distance 1.5.'} The dashed circle x² + y² = 0.25 is drawn for comparison.`}>
              <PlaneCircle r={0.5} muted dashed width={1.5} />
              <Curve pts={p.pts} series="lib-c1" width={p.kind === 'in' ? 1 : 2} />
              <HeadsAt pts={p.pts} at={fractionIdx(p.pts.length, p.kind === 'cycle' ? [0.12, 0.37, 0.62, 0.87] : [0.08, 0.3, 0.55])} series="lib-c1" size={9} />
              <Ring at={p.kind === 'out' ? [0.3, 0] : [0.5, 0]} series="lib-ink" r={4.5} width={2} />
              <SeriesDot at={[0, 0]} series="lib-c4" r={4.5} />
            </Plane>
          </Panel>
        ))}
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">trajectory, clockwise; the open dot marks its start</LegendItem>
        <MutedItem dashed>dashed circle x² + y² = 0.25 for comparison</MutedItem>
        <LegendItem series="lib-c4">the origin</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch19Visual({ id }: { id: string }) {
  switch (id) {
    case 'i19-1':
      return <I191Fig />
    case 'f19-1':
      return <F191Fig />
    case 'f19-3':
      return <F193Fig />
    case 'i19-2':
      return <I192Fig />
    case 'f19-2':
      return <F192Fig />
    case 'f19-4':
      return <F194Fig />
    default:
      return null
  }
}
