import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Toggle } from '@/components/long-form/chart-kit'
import { InlineMath } from '@/components/portable-text/math'
import { BarChart, grey, diverging, CurveArrow, Raster } from '@/components/library/raster-kit'
import {
  ActionButton,
  Arrow,
  ButtonRow,
  CircleHandle,
  Dot,
  LegendItem,
  ParamPlot,
  Plane,
  PlaneText,
  Poly,
  RightAngle,
  Segment,
  SeriesLine,
  StrictSliderField,
  WidthBox,
  usePlane,
  fmt,
  type Vec2,
} from '@/components/library/viz-kit'
import { Fig, LegendList, Lines, Panel, PanelGrid } from './shared'
import {
  eigenvaluesOf,
  f162Panels,
  f163Samples,
  frobenius,
  imageMatrix,
  imagePoint,
  imageStatus,
  IMG_K_DEFAULT,
  IMG_N,
  probeAt,
  probeInBounds,
  relError,
  storage,
  svd2Closed,
  svdJacobi,
  svdStatus,
  SVD_DEFAULT,
  SVD_PRESETS,
  truncate,
} from './math-ch16'

const onOff = [
  { value: 'on', label: 'On' },
  { value: 'off', label: 'Off' },
]
const TAU = 2 * Math.PI
const pair = (v: number[], d = 3): string => `(${v.map((x) => fmt(x, d)).join(', ')})`

/** u₂ on the output plane; the "never reached" wording is dropped in a very narrow plane, where it would hit the "left nullspace" label (the legend below says it). */
function U2Arrow() {
  const { width } = usePlane()
  return <Arrow to={[0.447, -0.894]} series="lib-c4" width={1.25} label={width < 360 ? 'u₂' : 'u₂: never reached'} labelOffset={[6, 14]} />
}

/* ───────────────────────── f16-1 ───────────────────────── */

function F161() {
  return (
    <Fig
      id="f16-1"
      number="16.1"
      title="The SVD chooses orthonormal bases so that A sends each row-space basis vector to a multiple of a column-space basis vector."
      note="Left: the input space Rⁿ split into the row space and the nullspace; right: the output space Rᵐ split into the column space and the left nullspace. The SVD picks perpendicular unit vectors vᵢ in the row space whose images Avᵢ = σᵢuᵢ are again perpendicular; nullspace vectors go to zero, so they contribute zeros on the diagonal of Σ."
    >
      <WidthBox>
        {(w) => {
          const tiny = w < 300 // very narrow: long captions go to the legend below, the plane gets taller
          return (
      <Plane
        bare
        equal={!tiny}
        aspect={1.5}
        x={[-10, 10]}
        y={[-5, 5]}
        maxHeight={400}
        label="Schematic of the four subspaces. Left panel Rⁿ: a horizontal row-space band of dimension r containing perpendicular unit vectors v1 and v2, and a vertical nullspace band of dimension n minus r containing v(r+1). Right panel Rᵐ: a horizontal column-space band of dimension r containing perpendicular vectors σ1u1 and σ2u2, and a vertical left-nullspace band of dimension m minus r containing u(r+1). Curved arrows show A v1 = σ1 u1, A v2 = σ2 u2 and A v(r+1) = 0."
      >
        {[-5, 5].map((cx, side) => (
          <g key={cx}>
            <Poly pts={[[cx - 4.2, -1.3], [cx + 4.2, -1.3], [cx + 4.2, 1.3], [cx - 4.2, 1.3]]} series="lib-c1" opacity={0.12} width={0} />
            <Poly pts={[[cx - 1, -4.5], [cx + 1, -4.5], [cx + 1, 4.5], [cx - 1, 4.5]]} series="lib-c4" opacity={0.12} width={0} />
            <PlaneText at={[cx, 4.5]} anchor="middle" offset={[0, -8]} className="fill-ink text-[12px] font-semibold">{side === 0 ? 'Rⁿ (inputs)' : 'Rᵐ (outputs)'}</PlaneText>
            {tiny ? null : <PlaneText at={[cx - 4.1, -1.3]} anchor="start" offset={[2, 14]} className="fill-ink-muted text-[11px]">{side === 0 ? 'C(Aᵀ), dim r' : 'C(A), dim r'}</PlaneText>}
            {tiny ? null : <PlaneText at={[cx + 1, -4.5]} anchor="start" offset={[4, -4]} className="fill-ink-muted text-[11px]">{side === 0 ? 'N(A), n − r' : 'N(Aᵀ), m − r'}</PlaneText>}
            <Dot at={[cx, 0]} r={3} className="fill-ink" />
          </g>
        ))}
        <Arrow from={[-5, 0]} to={[-2, 0]} series="lib-c1" label="v₁" labelOffset={[2, -9]} />
        <Arrow from={[-5, 0]} to={[-3.6, 1]} series="lib-c2" label="v₂" labelOffset={[2, -6]} width={2} />
        <Arrow from={[-5, 0]} to={[-5, -3.2]} series="lib-c4" label="v(r+1)" labelOffset={[-52, 4]} />
        <Arrow from={[5, 0]} to={[8.2, 0]} series="lib-c1" label="σ₁u₁" labelOffset={[-4, 20]} />
        <Arrow from={[5, 0]} to={[6.9, 1.05]} series="lib-c2" label="σ₂u₂" labelOffset={[4, -8]} width={2} />
        <Arrow from={[5, 0]} to={[5, 3.2]} series="lib-c4" label="u(r+1)" labelOffset={[6, 4]} />
        <RightAngle at={[-5, 0]} a={[1, 0]} b={[1.4, 1]} size={0.45} />
        <RightAngle at={[5, 0]} a={[1, 0]} b={[1.9, 1.05]} size={0.45} />
        <CurveArrow from={[-2, 0.05]} to={[8.2, 0.05]} bend={3.1} label={tiny ? undefined : 'Av₁ = σ₁u₁'} labelOffset={[0, -6]} />
        <CurveArrow from={[-3.6, 1]} to={[6.9, 1.05]} bend={1.7} label={tiny ? undefined : 'Av₂ = σ₂u₂'} labelOffset={[0, 16]} />
        <CurveArrow from={[-5, -3.2]} to={[5, -0.1]} bend={-1.4} series="lib-c4" label={tiny ? undefined : 'Av = 0'} labelOffset={[0, 18]} />
      </Plane>
          )
        }}
      </WidthBox>
      <LegendList>
        <LegendItem series="lib-c1">row space C(Aᵀ) (dimension r) and column space C(A) (dimension r): v₁ ↦ σ₁u₁</LegendItem>
        <LegendItem series="lib-c2">second singular pair: v₂ ↦ σ₂u₂ (v₂ drawn obliquely: it lies in the same plane as v₁, perpendicular to it)</LegendItem>
        <LegendItem series="lib-c4">nullspace N(A) (dimension n − r) goes to 0; the left nullspace N(Aᵀ) (dimension m − r) is never reached</LegendItem>
      </LegendList>
      <p className="mt-3 rounded-sm border border-line-strong px-3 py-2 text-center text-ink">
        <InlineMath latex="AV = U\Sigma, \quad\text{so}\quad A = U\Sigma V^{\mathsf T}" />
      </p>
    </Fig>
  )
}

/* ───────────────────────── f16-2 ───────────────────────── */

const F162_STEPS = ['Vᵀ: rotate +26.57°', 'Σ: stretch ×10, ×5', 'U: rotate −63.43°']

function F162() {
  const panels = useMemo(() => f162Panels(), [])
  return (
    <Fig
      id="f16-2"
      number="16.2"
      title="A = UΣVᵀ in three steps: rotate by Vᵀ, stretch by Σ, rotate by U."
      note="The same points are shown after each factor of A = UΣVᵀ. Vᵀ turns the circle so that v₁ and v₂ lie on the axes, Σ stretches the axes by σ₁ = 10 and σ₂ = 5, and U turns the resulting ellipse into place. The final ellipse is exactly the set of all Ax with ‖x‖ = 1; its semi-axes are σ₁u₁ and σ₂u₂, and its area 50π is |det A| times the area of the circle."
    >
      <PanelGrid cols={2}>
        {panels.map((p, i) => {
          const zoom = i < 2
          const R = zoom ? 1.5 : 11
          return (
            <Panel key={p.title} title={p.title} footer={i > 0 ? <span>step {i}: {F162_STEPS[i - 1]}</span> : <span>the unit circle, v₁ = (0.894, −0.447), v₂ = (0.447, 0.894), marker x = e₁</span>}>
              <Plane
                x={[-R, R]}
                y={[-R, R]}
                tickStep={zoom ? 0.5 : 5}
                maxHeight={320}
                label={`Panel ${p.title}: ${zoom ? 'unit circle (zoomed to ±1.5)' : 'ellipse'} with the images of v1 (c1) at ${pair(p.v1)}, v2 (c2) at ${pair(p.v2)} and the marker point at ${pair(p.marker)}.`}
              >
                <ParamPlot p={p.curve} t={[0, TAU]} series="lib-ink" width={1.5} samples={240} />
                <Arrow from={[0, 0]} to={p.v1} series="lib-c1" width={2.5} />
                <Arrow from={[0, 0]} to={p.v2} series="lib-c2" width={2.5} />
                <Dot at={p.marker} className="fill-[var(--lib-c3)]" r={5} />
              </Plane>
            </Panel>
          )
        })}
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">image of v₁ in every panel: (0.894, −0.447) → (1, 0) → (10, 0) → 10u₁ = (4.472, −8.944)</LegendItem>
        <LegendItem series="lib-c2">image of v₂: (0.447, 0.894) → (0, 1) → (0, 5) → 5u₂ = (4.472, 2.236)</LegendItem>
        <LegendItem series="lib-c3">marker x = e₁ followed across panels: (1, 0) → (0.894, 0.447) → (8.944, 2.236) → Ae₁ = (6, −7)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i16-1 ───────────────────────── */

type Entries = [number, number, number, number]
const ENTRY_NAMES = ['a', 'b', 'c', 'd'] as const

function I161() {
  const [m, setM] = useState<Entries>([...SVD_DEFAULT.m] as Entries)
  const [theta, setTheta] = useState<number>(SVD_DEFAULT.theta)
  const [stages, setStages] = useState(false)
  const [a, b, c, d] = m
  const r = useMemo(() => svd2Closed(a, b, c, d), [a, b, c, d])
  const eig = useMemo(() => eigenvaluesOf(a, b, c, d), [a, b, c, d])
  const probe = probeAt(a, b, c, d, theta, r.sigma[0])
  const status = svdStatus(r)
  const reset = () => {
    setM([...SVD_DEFAULT.m] as Entries)
    setTheta(SVD_DEFAULT.theta)
    setStages(false)
  }
  const set = (i: number) => (v: number) => setM((prev) => prev.map((x, j) => (j === i ? v : x)) as Entries)
  const S1: Vec2 = [r.sigma[0] * r.u[0][0], r.sigma[0] * r.u[0][1]]
  const S2: Vec2 = [r.sigma[1] * r.u[1][0], r.sigma[1] * r.u[1][1]]
  const zero = r.kind === 'zero'
  const rank1 = r.kind === 'rank1'
  const ellipse = (t: number): Vec2 => imagePoint(a, b, c, d, t)
  const vtx: Vec2 = [r.v[0][0] * probe.x[0] + r.v[0][1] * probe.x[1], r.v[1][0] * probe.x[0] + r.v[1][1] * probe.x[1]]
  const stageEllipse = (t: number): Vec2 => [r.sigma[0] * Math.cos(t), r.sigma[1] * Math.sin(t)]
  const inBounds = probeInBounds(probe.norm, r.sigma)
  const aria = `Image of the unit circle under A = [[${fmt(a, 1)}, ${fmt(b, 1)}], [${fmt(c, 1)}, ${fmt(d, 1)}]]: ${zero ? 'every vector goes to the origin' : rank1 ? `a segment of half-length ${fmt(r.sigma[0], 3)}` : `an ellipse with semi-axes ${fmt(r.sigma[0], 3)} and ${fmt(r.sigma[1], 3)}`}. Probe x at ${fmt(theta, 0)} degrees maps to ${pair(probe.Ax)}.`
  return (
    <Fig
      id="i16-1"
      number="16.3"
      kind="Interactive"
      title="Change a 2 by 2 matrix and watch its singular vectors and singular values."
      note="Grey is the unit circle and its singular input directions v₁, v₂; black is its image under A, an ellipse with semi-axes σ₁u₁ and σ₂u₂. Drag the probe around the circle: ‖Ax‖ peaks at σ₁ when x = ±v₁ and bottoms out at σ₂ when x = ±v₂. The singular values are not the eigenvalues, but every |λ| lies between σ₂ and σ₁."
    >
      <ButtonRow label="Presets">
        {SVD_PRESETS.map((p) => (
          <ActionButton key={p.id} onClick={() => setM([...p.m] as Entries)}>
            {p.label}
          </ActionButton>
        ))}
      </ButtonRow>
      <div className="mt-4">
        <ControlGrid max={2}>
          {ENTRY_NAMES.map((n, i) => (
            <StrictSliderField key={n} name={`Entry ${n}`} message={`Entry ${n} must be between −10 and 10`} label={`Matrix entry ${n}`} value={m[i]} min={-10} max={10} step={0.5} onChange={set(i)} format={(v) => fmt(v, 1)} />
          ))}
          <StrictSliderField name="Probe angle" message="Probe angle must be between 0 and 360" label="Probe angle θ" value={theta} min={0} max={360} step={1} unit="°" onChange={setTheta} format={(v) => fmt(v, 0)} />
        </ControlGrid>
      </div>
      <div className="mt-4">
        <PanelGrid cols={2}>
          <Panel title="image of the unit circle (plane ±15)">
            <Plane x={[-15, 15]} y={[-15, 15]} tickStep={5} maxHeight={420} label={aria}>
              {!zero ? (
                <>
                  {rank1 ? <Segment a={[-S1[0], -S1[1]]} b={S1} className="stroke-ink" width={2} /> : <ParamPlot p={ellipse} t={[0, TAU]} series="lib-ink" width={1.5} samples={240} />}
                  {stages ? <ParamPlot p={(t) => stageEllipse(t)} t={[0, TAU]} series="lib-ink" width={1} dashed muted samples={160} /> : null}
                  <Arrow to={S1} series="lib-c1" label={`σ₁ = ${fmt(r.sigma[0], 2)}`} labelOffset={[6, -8]} />
                  {!rank1 ? <Arrow to={S2} series="lib-c2" label={`σ₂ = ${fmt(r.sigma[1], 2)}`} labelOffset={[6, 14]} /> : null}
                  <Segment a={probe.x} b={probe.Ax} className="stroke-ink-muted" dashed width={1} />
                  <Dot at={probe.Ax} className="fill-[var(--lib-c3)]" r={5} />
                  {stages ? <Dot at={[r.sigma[0] * vtx[0], r.sigma[1] * vtx[1]]} className="fill-ink-muted" r={3.5} /> : null}
                </>
              ) : (
                <Dot at={[0, 0]} className="fill-[var(--lib-c3)]" r={5} />
              )}
              <ParamPlot p={(t) => [Math.cos(t), Math.sin(t)]} t={[0, TAU]} muted width={1.5} />
              <Dot at={probe.x} className="fill-[var(--lib-c3)]" r={3} />
            </Plane>
          </Panel>
          <Panel title="unit circle, magnified ×5 (drag the probe)">
            <Plane x={[-1.5, 1.5]} y={[-1.5, 1.5]} tickStep={0.5} maxHeight={420} label={`Unit circle with right singular vectors v1 = ${pair(r.v[0])} and v2 = ${pair(r.v[1])} and the probe x at ${fmt(theta, 0)} degrees.`}>
              <ParamPlot p={(t) => [Math.cos(t), Math.sin(t)]} t={[0, TAU]} muted width={1.5} />
              {!zero ? (
                <>
                  <Arrow to={r.v[0]} series="lib-c1" label="v₁" labelOffset={[6, -6]} />
                  <Arrow to={r.v[1]} series="lib-c2" label="v₂" labelOffset={[6, 14]} />
                </>
              ) : null}
              {stages && !zero ? <Dot at={vtx} className="fill-ink-muted" r={3.5} /> : null}
              <CircleHandle angle={theta} onChange={setTheta} label="Probe x on the unit circle" series="lib-c3" />
            </Plane>
          </Panel>
        </PanelGrid>
      </div>
      <LegendList>
        <LegendItem series="lib-c1">v₁ on the circle and σ₁u₁ on the ellipse</LegendItem>
        <LegendItem series="lib-c2">v₂ on the circle and σ₂u₂ on the ellipse</LegendItem>
        <LegendItem series="lib-c3">probe x (circle) and its image Ax (ellipse), joined by a dotted line</LegendItem>
      </LegendList>
      <ButtonRow label="Display">
        <span className="flex items-center gap-2 text-sm text-ink-muted">
          Show stages
          <Toggle label="Show stages" options={onOff} value={stages ? 'on' : 'off'} onChange={(x) => setStages(x === 'on')} />
        </span>
        <ResetButton onClick={reset} />
      </ButtonRow>
      <Lines mono>
        <p>σ1 = {fmt(r.sigma[0], 3)}, σ2 = {fmt(r.sigma[1], 3)}</p>
        {zero ? (
          <p>v and u: not determined</p>
        ) : (
          <>
            <p>v1 = {pair(r.v[0])}, v2 = {pair(r.v[1])}</p>
            <p>u1 = {pair(r.u[0])}, u2 = {pair(r.u[1])}</p>
          </>
        )}
        <p>det A = {fmt(r.det, 3)}; σ1σ2 = {fmt(r.sigma[0] * r.sigma[1], 3)}; |det A| = σ1σ2 {Math.abs(Math.abs(r.det) - r.sigma[0] * r.sigma[1]) < 1e-6 ? '✓' : ''}</p>
        <p>
          eigenvalues of A: {eig.real ? `${fmt(eig.values[0], 3)}, ${fmt(eig.values[1], 3)}` : `${fmt(eig.values[0], 3)} ± ${fmt(eig.im, 3)}i`}; |λ| = {eig.real ? `${fmt(eig.abs[0], 3)}, ${fmt(eig.abs[1], 3)}` : fmt(eig.abs[0], 3)}
        </p>
        <p>probe x = {pair(probe.x)}, Ax = {pair(probe.Ax)}, ‖Ax‖ = {fmt(probe.norm, 3)}</p>
        <p>‖Ax‖/σ1 = {probe.ratio === null ? 'not defined (σ1 = 0)' : fmt(probe.ratio, 3)}</p>
        <p>‖A⁻¹‖ = {r.sigma[1] > 0 ? fmt(1 / r.sigma[1], 3) : 'not invertible'}</p>
        <p className={inBounds ? '' : 'text-accent'}>σ2 ≤ ‖Ax‖ ≤ σ1 {inBounds ? '✓' : '✗'}</p>
        <p className="font-sans font-semibold">{status.text}</p>
        {status.detNote ? <p className="font-sans">{status.detNote}</p> : null}
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f16-3 ───────────────────────── */

function F163() {
  const samples = useMemo(() => f163Samples(), [])
  const checks = useMemo(() => [0, 45, 135].map((t) => ({ t, ...probeAt(2, 2, 1, 1, t, Math.sqrt(10)) })), [])
  const s10 = Math.sqrt(10)
  const u1: Vec2 = [2 / Math.sqrt(5), 1 / Math.sqrt(5)]
  return (
    <Fig
      id="f16-3"
      number="16.4"
      title="A rank-one matrix squashes the unit circle onto a segment."
      note="Left, the unit circle with the row-space direction v₁ and the nullspace direction v₂; right, its image under A = [[2, 2], [1, 1]]. Every point keeps only its component along v₁, which is stretched by √10 and laid along u₁, so the circle collapses onto a segment of half-length σ₁ = √10. The second singular value is 0."
    >
      <PanelGrid cols={2}>
        <Panel title="inputs">
          <Plane x={[-1.6, 1.6]} y={[-1.6, 1.6]} tickStep={0.5} maxHeight={340} label="Input plane with the unit circle, the row-space line y = x with v1 = (0.707, 0.707), the nullspace line y = −x with v2 = (0.707, −0.707) and twelve sample points every 30 degrees.">
            <ParamPlot p={(t) => [Math.cos(t), Math.sin(t)]} t={[0, TAU]} muted width={1.5} />
            <SeriesLine p={[0, 0]} d={[1, 1]} series="lib-c1" dashed width={1.5} label="row space" labelAt={0.12} labelOffset={[-4, -8]} labelAnchor="end" />
            <SeriesLine p={[0, 0]} d={[1, -1]} series="lib-c4" dashed width={1.5} label="nullspace" labelAt={0.12} labelOffset={[6, 14]} />
            <Arrow to={[Math.SQRT1_2, Math.SQRT1_2]} series="lib-c1" label="v₁" labelOffset={[-18, -6]} />
            <Arrow to={[Math.SQRT1_2, -Math.SQRT1_2]} series="lib-c4" label="v₂" labelOffset={[6, 12]} />
            {samples.map((s) => (
              <Dot key={s.t} at={s.x} className="fill-[var(--lib-c3)]" r={3} />
            ))}
            {checks.map((q) => (
              <Dot key={`c${q.t}`} at={q.x} className="fill-[var(--lib-c3)]" r={4.5} />
            ))}
          </Plane>
        </Panel>
        <Panel title="outputs">
          <Plane x={[-3.5, 3.5]} y={[-3.5, 3.5]} tickStep={1} maxHeight={340} label="Output plane: the image of the circle is the segment from (−2.828, −1.414) to (2.828, 1.414) along the column-space line y = x/2. The left-nullspace line y = −2x is never reached; v2 maps to the origin.">
            <SeriesLine p={[0, 0]} d={[2, 1]} series="lib-c1" dashed width={1.5} label="column space" labelAt={0.1} labelOffset={[6, 16]} />
            <SeriesLine p={[0, 0]} d={[1, -2]} series="lib-c4" dashed width={1.5} label="left nullspace" labelAt={0.12} labelOffset={[8, 4]} />
            <Segment a={[-2 * Math.SQRT2, -Math.SQRT2]} b={[2 * Math.SQRT2, Math.SQRT2]} className="stroke-ink" width={2} />
            <Arrow to={[s10 * u1[0], s10 * u1[1]]} series="lib-c1" label="√10 u₁" labelOffset={[-8, -10]} />
            <U2Arrow />
            {samples.map((s) => (
              <Dot key={s.t} at={s.Ax} className="fill-[var(--lib-c3)]" r={3} />
            ))}
            {checks.map((q) => (
              <Dot key={`d${q.t}`} at={q.Ax} className="fill-[var(--lib-c3)]" r={4.5} />
            ))}
            <Dot at={[0, 0]} className="fill-[var(--lib-c4)]" r={4.5} label="Av₂ = 0" labelOffset={[8, 16]} />
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        {checks.map((q) => (
          <li key={q.t} className="font-mono text-xs">t = {q.t}°: x = {pair(q.x)} → Ax = {pair(q.Ax)}</li>
        ))}
        <LegendItem series="lib-c3">twelve sample points t = m·30° (small dots) plus the check angles 0°, 45°, 135° (larger dots), and their images (cos t + sin t)(2, 1): all on the segment</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i16-2 ───────────────────────── */

const ERR_RANGE = 0.5

function I162() {
  const A = useMemo(() => imageMatrix(), [])
  const svd = useMemo(() => svdJacobi(A), [A])
  const normF = useMemo(() => frobenius(A), [A])
  const rank = useMemo(() => svd.s.filter((s) => s > 0).length, [svd])
  const [k, setK] = useState(IMG_K_DEFAULT)
  const [log, setLog] = useState(false)
  const Ak = useMemo(() => truncate(svd, k, IMG_N, IMG_N), [svd, k])
  const err = relError(svd.s, k, normF)
  const flat = Ak.flat()
  const mn = Math.min(...flat)
  const mx = Math.max(...flat)
  const st = storage(k)
  const statuses = imageStatus(k, rank)
  const cellsOrig = useMemo(() => A.map((row) => row.map((v) => ({ fill: grey(v) }))), [A])
  const cellsK = useMemo(() => Ak.map((row) => row.map((v) => ({ fill: grey(v) }))), [Ak])
  const cellsE = useMemo(() => A.map((row, i) => row.map((v, j) => ({ fill: diverging(v - Ak[i][j], ERR_RANGE) }))), [A, Ak])
  const bars = svd.s.map((s, i) => ({ value: s, series: i < k ? ('lib-c1' as const) : ('muted' as const), opacity: i < k ? 0.9 : 0.5 }))
  return (
    <Fig
      id="i16-2"
      number="16.5"
      kind="Interactive"
      title="Rebuild an image from its largest singular layers."
      note="Left to right: the original 32 by 32 image, its rank-k approximation from the k largest singular layers, the error, and the singular values with the kept ones highlighted. Each layer is a column times a row, so small k gives a blurry, plaid-like image. Because this synthetic image has rank 8, eight layers rebuild it exactly; real photographs have full rank but rapidly decaying singular values."
    >
      <ControlGrid max={2}>
        <StrictSliderField name="k" message="k must be between 1 and 32" label="Layers kept k" value={k} min={1} max={32} step={1} unit="layers" onChange={setK} format={(v) => fmt(v, 0)} />
        <div className="flex flex-wrap items-center gap-3 text-sm text-ink-muted">
          Log scale for σ bars
          <Toggle label="Log scale for σ bars" options={onOff} value={log ? 'on' : 'off'} onChange={(x) => setLog(x === 'on')} />
        </div>
      </ControlGrid>
      <div className="mt-4">
        <PanelGrid cols={2}>
          <Panel title="original A (0 black, 1 white)">
            <Raster cells={cellsOrig} maxWidth={260} label="Original 32 by 32 image: a bright disc in the upper part and a grey bar below it on a black background." />
          </Panel>
          <Panel title={`A_k with k = ${k} (clipped to [0, 1] for display)`}>
            <Raster cells={cellsK} maxWidth={260} label={`Rank-${k} approximation of the image from its ${k} largest singular layers.`} />
          </Panel>
          <Panel title="error A − A_k (grey = 0, range ±0.5)">
            <Raster cells={cellsE} maxWidth={260} label={`Error image A minus A_k for k = ${k}; relative error ${fmt(err * 100, 1)} percent.`} />
          </Panel>
          <Panel title={log ? 'singular values σ₁ … σ₃₂ (log axis; zeros omitted)' : 'singular values σ₁ … σ₃₂'}>
            <BarChart
              bars={bars}
              yDomain={log ? [1, 20] : [0, 17]}
              yTicks={log ? [1, 10] : [0, 5, 10, 15]}
              log={log}
              height={190}
              xTickEvery={8}
              label={`Bar chart of the 32 singular values; the first ${k} are highlighted. σ1 = ${fmt(svd.s[0], 4)}; ${rank} are nonzero.`}
            />
          </Panel>
        </PanelGrid>
      </div>
      <LegendList>
        <LegendItem series="lib-c1">kept singular values σ₁ … σ_k (highlighted bars)</LegendItem>
        <LegendItem series="lib-c2">error panel: positive error (original brighter than A_k); the opposite colour shows A_k brighter</LegendItem>
      </LegendList>
      <ButtonRow>
        <ResetButton
          onClick={() => {
            setK(IMG_K_DEFAULT)
            setLog(false)
          }}
        />
      </ButtonRow>
      <Lines mono>
        <p>k = {k}; σ_k = {fmt(svd.s[k - 1], 4)}</p>
        <p>relative error e(k) = {fmt(err * 100, 1)}%; energy captured 1 − e(k)² = {fmt((1 - err * err) * 100, 1)}%</p>
        <p>storage 65k = {st} numbers of {IMG_N * IMG_N} ({fmt((st / (IMG_N * IMG_N)) * 100, 1)}%)</p>
        <p>A_k: min {fmt(mn, 3)}, max {fmt(mx, 3)} {mn < -1e-3 || mx > 1 + 1e-3 ? '(outside [0, 1]: A_k is not exactly a valid image)' : ''}</p>
        {statuses.map((s) => (
          <p key={s} className="font-sans font-semibold">{s}</p>
        ))}
      </Lines>
    </Fig>
  )
}

export function Ch16Visual({ id }: { id: string }) {
  switch (id) {
    case 'f16-1':
      return <F161 />
    case 'f16-2':
      return <F162 />
    case 'i16-1':
      return <I161 />
    case 'f16-3':
      return <F163 />
    case 'i16-2':
      return <I162 />
    default:
      return null
  }
}

