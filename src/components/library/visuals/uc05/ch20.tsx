import { useCallback, useMemo, useState } from 'react'
import { ControlGrid, ResetButton, niceTicks } from '@/components/long-form/chart-kit'
import { ActionButton, Arrow, ButtonRow, DragPoint, LegendItem, Plane, PlaneText, Ring, fmt } from '@/components/library/viz-kit'
import { Curve, HLine, TickGrid, VLine, sampleFn } from '@/components/library/plot-kit'
import { ClampField, Fig, LabelPick, LegendList, Lines, MutedItem, OnOff, Panel, PanelGrid, PlayButton, SeriesDot, ToolRow, WideOnly, ticks, usePlayer } from './shared'
import { type Pt } from './lin2'
import { FadePath, HalfDot, HeadsAt, PlaneCanvas, PlaneCircle, PlaneFill, Under } from './nl-parts'
import { circlePts, headIndices } from './nl'
import {
  F201_NAME,
  F201_ORBITS,
  F201_WIN,
  F202_R_MAX,
  F202_R_MIN,
  F202_ELLIPSE,
  I201_DEFAULT,
  I201_PLAY_SECONDS,
  I202_DEFAULT,
  I202_PRESETS,
  I202_SKIP,
  LORENZ_CRIT,
  R2,
  R3,
  RINF,
  R_P3,
  bifurcationBins,
  cobInfo,
  cobwebPts,
  cycleR,
  cyclePts,
  divIntegral,
  ellipseFrame,
  energyRate,
  f201Orbit,
  f202Field,
  fixedPt,
  lorenzXZ,
  ovalPts,
  phaseLineSigns,
  pointKind,
  ringOrbit,
  ringVector,
  twoCycle,
  vdpCycle,
  vdpEigen,
  vdpPointAt,
  vdpRun,
  type CycleKind,
  type VdpState,
} from './math-ch20'

const alert = (text: string) => (
  <p role="status" className="mt-4 rounded-sm border border-accent/60 bg-accent-soft px-4 py-3 text-sm text-ink">
    {text}
  </p>
)

const KINDS: CycleKind[] = ['stable', 'unstable', 'semi']
const HFORM: Record<CycleKind, string> = { stable: 'h(r) = 1 − r²', unstable: 'h(r) = r² − 1', semi: 'h(r) = (1 − r)²' }

/* ───────────────────────── f20-1 ───────────────────────── */

function PhaseLine({ kind }: { kind: CycleKind }) {
  const signs = phaseLineSigns(kind)
  const dot = (r: number) => {
    const k = pointKind(kind, r)
    if (k === 'attracting') return <SeriesDot key={r} at={[r, 0]} series="lib-ink" r={6} />
    if (k === 'repelling') return <Ring key={r} at={[r, 0]} series="lib-ink" r={6} width={2} />
    return <HalfDot key={r} at={[r, 0]} series="lib-ink" r={6} />
  }
  const word = (r: number) => ({ attracting: 'attracting', repelling: 'repelling', semi: 'semi-stable' })[pointKind(kind, r)]
  return (
    <Plane x={[-0.15, 2.35]} y={[-1, 1]} equal={false} bare aspect={0.2} maxHeight={150} label={`Phase line of the radius for r from 0 to ${F201_WIN}, ${HFORM[kind]}: r = 0 is ${word(0)}, r = 1 is ${word(1)}; r increases on (0, 1) ${signs[0].sign > 0 ? 'rightwards' : 'leftwards'} and on (1, ${F201_WIN}) ${signs[1].sign > 0 ? 'rightwards' : 'leftwards'}.`}>
      <Curve pts={[[0, 0], [F201_WIN, 0]]} muted width={2} />
      {signs.map((s) => {
        const [a, b] = s.interval
        const mid = (a + b) / 2
        const half = (b - a) * 0.22
        const from: Pt = [mid - s.sign * half, 0]
        const to: Pt = [mid + s.sign * half, 0]
        return <Arrow key={a} from={from} to={to} muted width={2.5} />
      })}
      {dot(0)}
      {dot(1)}
      {[0, 1, 2].map((v) => (
        <PlaneText key={v} at={[v, 0]} anchor="middle" offset={[0, 26]} className="fill-ink-muted text-[11px]">
          {v}
        </PlaneText>
      ))}
      <PlaneText at={[2.35, 0]} anchor="end" offset={[-2, -12]} className="fill-ink-muted text-[12px]">r</PlaneText>
    </Plane>
  )
}

function F201Fig() {
  const orbits = useMemo(
    () =>
      Object.fromEntries(
        KINDS.map((k) => [k, F201_ORBITS[k].map((o) => ({ o, ...f201Orbit(o) }))]),
      ) as Record<CycleKind, (ReturnType<typeof f201Orbit> & { o: (typeof F201_ORBITS)[CycleKind][number] })[]>,
    [],
  )
  return (
    <Fig
      id="f20-1"
      number="20.1"
      title="Stable, unstable and semi-stable limit cycles, each with the radius phase line that classifies it."
      note="Each panel shows a closed trajectory (the unit circle) of a system with polar form r′ = r h(r), θ′ = 1, and the phase line of the radius below it. Nearby trajectories spiral towards the cycle on both sides (stable), away on both sides (unstable), or towards it on one side and away on the other (semi-stable)."
    >
      <PanelGrid cols={3}>
        {KINDS.map((k) => (
          <Panel key={k} title={F201_NAME[k]} footer={<>x′ = −y + x h(r), y′ = x + y h(r), {HFORM[k]}</>}>
            <Plane x={[-F201_WIN, F201_WIN]} y={[-F201_WIN, F201_WIN]} tickStep={1} axisLabels={['x', 'y']} maxHeight={330} label={`Phase plane of the ${F201_NAME[k]} limit cycle, ${HFORM[k]}, both axes from −2.2 to 2.2. The unit circle is the closed trajectory; ${k === 'stable' ? 'trajectories from inside and outside spiral onto it' : k === 'unstable' ? 'trajectories from inside spiral into the origin and one from outside leaves the window in finite time' : 'a trajectory from inside approaches it while one from outside leaves the window'}.`}>
              {orbits[k].map(({ o, pts, times }, i) => (
                <g key={i}>
                  <Curve pts={pts} series={o.inner ? 'lib-c2' : 'lib-c3'} width={2} />
                  <HeadsAt pts={pts} at={headIndices(times, Math.PI / 2, Math.PI / 4, k === 'semi' && o.inner ? 8 : 10)} series={o.inner ? 'lib-c2' : 'lib-c3'} size={7} />
                </g>
              ))}
              <PlaneCircle r={1} series="lib-c1" width={4} />
              <SeriesDot at={[0, 0]} series="lib-ink" r={3.5} />
            </Plane>
            <div className="mt-2">
              <PhaseLine kind={k} />
            </div>
            <Under>
              r = 1 is {({ attracting: 'attracting (filled dot)', repelling: 'repelling (open dot)', semi: 'semi-stable (half-filled dot)' })[pointKind(k, 1)]}; r = 0 is {({ attracting: 'attracting', repelling: 'repelling', semi: 'semi-stable' })[pointKind(k, 0)]}.
            </Under>
          </Panel>
        ))}
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">the unit circle r = 1, the closed trajectory (thick)</LegendItem>
        <LegendItem series="lib-c2">trajectories started inside the circle, arrowheads every quarter turn</LegendItem>
        <LegendItem series="lib-c3">trajectories started outside the circle; outer trajectories of B and C leave the window in finite time and are cut at the frame</LegendItem>
        <MutedItem>phase line below each panel: arrows give the sign of r h(r) on (0, 1) and (1, 2.2)</MutedItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f20-2 ───────────────────────── */

const K12 = Array.from({ length: 12 }, (_, k) => k)

function F202Fig() {
  const cycle = useMemo(() => cyclePts(), [])
  const oval = useMemo(() => ovalPts(), [])
  const ell = useMemo(() => Array.from({ length: 121 }, (_, i) => ellipseFrame((2 * Math.PI * i) / 120).p), [])
  const integral = useMemo(() => divIntegral(), [])
  const onC = K12.map((k) => {
    const th = (k * Math.PI) / 6
    const R = cycleR(th)
    const p: Pt = [R * Math.cos(th), R * Math.sin(th)]
    const F = f202Field(p[0], p[1])
    return { p, tip: [p[0] + 0.25 * F[0], p[1] + 0.25 * F[1]] as Pt }
  })
  return (
    <Fig
      id="f20-2"
      number="20.2"
      title="Why Bendixson's criterion works: zero flux across a trajectory, and a divergence that must change sign inside it."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note="Left: on a closed trajectory the field F is tangent and the normal n is perpendicular to it, so no flux crosses C; if the divergence had one sign inside, Green's theorem would make the flux non-zero. Right: around the actual limit cycle of Worked example 20.7 the divergence is positive near the centre and negative near the cycle, and its integral over the inside is exactly zero."
    >
      <PanelGrid cols={2}>
        <Panel title="A: the argument (schematic)">
          <Plane x={[-1.6, 1.6]} y={[-1.6, 1.6]} bare maxHeight={380} label="Schematic of a closed trajectory C, an ellipse traversed counterclockwise, with the tangent field F (arrows along the curve) and the outward unit normal n at twelve points. The inside is shaded and labelled: does div F have one sign everywhere inside? Zero flux across C contradicts Green's theorem if it does.">
            <PlaneFill rings={[ell]} series="lib-c4" opacity={0.2} />
            <Curve pts={ell} series="lib-c1" width={3} />
            {K12.map((k) => {
              const f = ellipseFrame((k * Math.PI) / 6)
              return (
                <g key={k}>
                  <Arrow from={f.p} to={[f.p[0] + 0.3 * f.tangent[0], f.p[1] + 0.3 * f.tangent[1]]} series="lib-c2" width={2.25} label={k === 1 || k === 4 ? 'F' : undefined} labelOffset={[2, -8]} />
                  <Arrow from={f.p} to={[f.p[0] + 0.3 * f.normal[0], f.p[1] + 0.3 * f.normal[1]]} series="lib-c3" width={2.25} label={k === 1 || k === 4 ? 'n' : undefined} labelOffset={[6, -4]} />
                </g>
              )
            })}
            <LabelPick at={[0, 0]} long="div F > 0 everywhere?" short="div F > 0?" min={360} anchor="middle" offset={[0, 4]} />
          </Plane>
          <Under>
            <p>flux = sum of F · n ds = 0</p>
            <p>Green: flux = double integral of div F &gt; 0</p>
            <p className="font-semibold text-accent">✕ contradiction</p>
          </Under>
        </Panel>
        <Panel title="B: the actual system of Worked example 20.7">
          <Plane x={[-1.2, 1.2]} y={[-1.2, 1.2]} tickStep={0.5} axisLabels={['x', 'y']} maxHeight={380} label={`The limit cycle C of x′ = −y + x(1 − x² − 2y²), y′ = x + y(1 − x² − 2y²), both axes from −1.2 to 1.2. Its radius runs from ${F202_R_MIN} to ${F202_R_MAX}. Inside the dashed oval x²/0.5 + y²/0.25 = 1 (semi-axes 0.7071 and 0.5) the divergence 2 − 4x² − 8y² is positive, between the oval and C it is negative. The velocity vectors at twelve points of C are tangent to C.`}>
            <PlaneFill rings={[cycle, oval]} series="lib-c3" opacity={0.2} />
            <PlaneFill rings={[oval]} series="lib-c4" opacity={0.3} />
            <Curve pts={oval} muted dashed width={1.75} />
            <Curve pts={cycle} series="lib-c1" width={3.5} />
            {onC.map((v, k) => (
              <Arrow key={k} from={v.p} to={v.tip} series="lib-c2" width={2} />
            ))}
            <WideOnly min={400}>
              <PlaneText at={[0, 0]} anchor="middle" offset={[0, 4]} className="fill-ink text-[12px]">div F &gt; 0</PlaneText>
              <PlaneText at={[0, 0.63]} anchor="middle" offset={[0, 4]} className="fill-ink text-[12px]">div F &lt; 0</PlaneText>
            </WideOnly>
          </Plane>
          <Under>
            <p>∬ div F over the inside of C = {fmt(integral, 6)} (numerically; exactly 0)</p>
            <p className="text-ink-muted">r ranges from {fmt(F202_R_MIN, 4)} to {fmt(F202_R_MAX, 4)}; div F = 2 − 4x² − 8y² = 0 on the oval with semi-axes {fmt(Math.SQRT1_2, 4)} and 0.5</p>
          </Under>
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">the closed trajectory C (left: a schematic ellipse, ax = {F202_ELLIPSE.a}, b = {F202_ELLIPSE.b}; right: the real cycle)</LegendItem>
        <LegendItem series="lib-c2">the field F, tangent to C (right: scaled by 0.25)</LegendItem>
        <LegendItem series="lib-c3">left: outward unit normal n; right: region where div F &lt; 0 (between the oval and C)</LegendItem>
        <LegendItem series="lib-c4">left: inside of C; right: region where div F &gt; 0 (inside the dashed oval)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f20-3 ───────────────────────── */

function F203Fig() {
  const outer = useMemo(() => Array.from({ length: 16 }, (_, k) => ringVector(2, (k * Math.PI) / 8, 0.3)), [])
  const inner = useMemo(() => Array.from({ length: 16 }, (_, k) => ringVector(0.5, (k * Math.PI) / 8, 0.2)), [])
  const o1 = useMemo(() => ringOrbit(0.5), [])
  const o2 = useMemo(() => ringOrbit(2), [])
  const c2 = useMemo(() => circlePts([0, 0], 2, 160), [])
  const c1 = useMemo(() => circlePts([0, 0], 0.5, 120), [])
  return (
    <Fig
      id="f20-3"
      number="20.3"
      title="The Poincaré–Bendixson theorem on the course's Example 1: a ring that traps a limit cycle."
      note="On the circle of radius 2 the field points inwards; on the circle of radius 1/2 it points outwards; the ring between them contains no critical point. Trajectories entering the ring can never leave it, and both spiral onto the unit circle, the closed trajectory the theorem guarantees."
    >
      <Plane x={[-2.4, 2.4]} y={[-2.4, 2.4]} tickStep={0.5} axisLabels={['x', 'y']} maxHeight={600} label="The ring 1/2 ≤ r ≤ 2, lightly shaded, for x′ = −y + x(1 − x² − y²), y′ = x + y(1 − x² − y²), axes from −2.4 to 2.4. Sixteen field vectors on each boundary circle point into the ring: inwards on r = 2, outwards from the disc on r = 1/2. The unit circle is the closed trajectory; two trajectories, from (0.5, 0) and from (2, 0), spiral onto it. The origin, the only critical point, is in the hole.">
        <PlaneFill rings={[c2, c1]} series="lib-c4" opacity={0.15} />
        <PlaneCircle r={2} muted dashed width={1.75} />
        <PlaneCircle r={0.5} muted dashed width={1.75} />
        {outer.map((v, i) => (
          <Arrow key={`o${i}`} from={v.at} to={v.to} series="lib-c2" width={2} />
        ))}
        {inner.map((v, i) => (
          <Arrow key={`i${i}`} from={v.at} to={v.to} series="lib-c2" width={2} />
        ))}
        <PlaneCircle r={1} series="lib-c1" width={4} />
        <Curve pts={o1} series="lib-c3" width={2.25} />
        <Curve pts={o2} series="lib-c3" width={2.25} />
        <HeadsAt pts={o1} at={[40, 90, 150, 260]} series="lib-c3" size={9} />
        <HeadsAt pts={o2} at={[40, 90, 150, 260]} series="lib-c3" size={9} />
        <SeriesDot at={[0, 0]} series="lib-ink" r={4.5} />
        <WideOnly min={520}>
          <PlaneText at={[0, 2]} anchor="middle" offset={[0, -8]} className="fill-ink text-[12px]">D2: r = 2, field points in</PlaneText>
          <PlaneText at={[0, 1]} anchor="middle" offset={[0, -8]} className="fill-ink text-[12px]">closed trajectory r = 1</PlaneText>
          <PlaneText at={[0, -0.5]} anchor="middle" offset={[0, 34]} className="fill-ink text-[12px]">D1: r = 1/2, field points out of the disc</PlaneText>
        </WideOnly>
        <LabelPick at={[0, 2]} long="" short="D2" min={520} anchor="middle" offset={[0, -8]} />
        <LabelPick at={[0, 0]} long="" short="O" min={520} offset={[7, -7]} />
      </Plane>
      <LegendList>
        <LegendItem series="lib-c4">ring R: 1/2 ≤ r ≤ 2, shaded; dashed circles: D2 (r = 2, field points in) and D1 (r = 1/2, field points out of the disc)</LegendItem>
        <LegendItem series="lib-c2">field vectors at 16 points of each boundary circle, normalised to length 0.3 (outer) and 0.2 (inner); radial factor 1 − r² is −3 on r = 2 and 0.75 on r = 1/2</LegendItem>
        <LegendItem series="lib-c1">closed trajectory r = 1 (thick)</LegendItem>
        <LegendItem series="lib-c3">trajectories from (0.5, 0) and (2, 0), t from 0 to 12; at t = 1 the radii are 0.8433 and 1.0550</LegendItem>
        <MutedItem>black dot O at the origin: the critical point (in the hole)</MutedItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f20-4 ───────────────────────── */

const BW = 1200
const BH = 600
const REF: { r: number; long: string; short: string; row: number; anchor: 'start' | 'end' }[] = [
  { r: 3, long: 'r1 = 3', short: 'r1', row: 0.36, anchor: 'end' },
  { r: R2, long: 'r2 = 3.4495', short: 'r2', row: 0.28, anchor: 'end' },
  { r: R3, long: 'r3 = 3.5441', short: 'r3', row: 0.2, anchor: 'end' },
  { r: RINF, long: 'r_inf = 3.5699', short: 'r∞', row: 0.12, anchor: 'start' },
  { r: R_P3, long: 'period 3: 3.8284', short: 'p3', row: 0.04, anchor: 'end' },
]

function F204Fig() {
  const bins = useMemo(() => bifurcationBins(BW, BH), [])
  const fixed = useMemo(() => sampleFn(fixedPt, 2.8, 3, 40), [])
  const lower = useMemo(() => sampleFn((r) => twoCycle(r)[0], 3, R2, 240), [])
  const upper = useMemo(() => sampleFn((r) => twoCycle(r)[1], 3, R2, 240), [])
  const draw = useCallback(
    (ctx: CanvasRenderingContext2D, w: number, h: number, css: (n: string) => string) => {
      ctx.fillStyle = css('--lib-c1')
      for (let col = 0; col < w; col++) {
        for (let row = 0; row < h; row++) {
          const c = bins.counts[col * h + row]
          if (c === 0) continue
          // 0.3 px points at opacity 0.25: frequently visited values accumulate and appear darker
          ctx.globalAlpha = Math.min(1, 1 - 0.75 ** c) * 0.9 + 0.1
          ctx.fillRect(col, h - 1 - row, 1, 1)
        }
      }
      ctx.globalAlpha = 1
    },
    [bins],
  )
  return (
    <Fig
      id="f20-4"
      number="20.6"
      title={'The bifurcation diagram ("pitchfork") of the discrete logistic equation, with the period-doubling points marked.'}
      note="Each vertical slice shows the values x_n visited in the long run for one value of r (iterations 501 to 1500 from x0 = 0.5). The single branch splits at r = 3, again at 3.4495 and 3.5441, the doublings accumulate at 3.5699, and chaos follows, with a clear period-3 window starting at 3.8284."
    >
      <Plane x={[2.8, 4]} y={[0, 1]} equal={false} bare aspect={0.62} maxHeight={560} label="Bifurcation diagram of x_{n+1} = r x_n (1 − x_n) for r from 2.8 to 4.0 and x from 0 to 1. For each of 2401 values of r, the points x_501 to x_1500 are plotted. A single branch follows the fixed point up to r = 3, then splits into a 2-cycle, a 4-cycle at 3.4495 and an 8-cycle at 3.5441; the doublings accumulate at 3.5699, followed by chaos with periodic windows, the clearest being period 3 from 3.8284. Dashed vertical lines mark these values.">
        <TickGrid xTicks={ticks(2.8, 4, 0.1, 1)} yTicks={ticks(0, 1, 0.2, 1)} xLabel="r" yLabel="x" />
        <PlaneCanvas x={[2.8, 4]} y={[0, 1]} pixels={[BW, BH]} draw={draw} />
        {REF.map((l) => (
          <VLine key={l.r} x={l.r} series="lib-ink" width={1} />
        ))}
        <Curve pts={fixed} series="lib-c2" width={1.5} />
        <Curve pts={lower} series="lib-c2" width={1.5} />
        <Curve pts={upper} series="lib-c2" width={1.5} />
        {REF.map((l) => (
          <LabelPick key={l.r} at={[l.r, l.row]} long={l.long} short={l.short} min={500} anchor={l.anchor} offset={[l.anchor === 'end' ? -4 : 4, 0]} />
        ))}
        <SeriesDot at={[3.1, 0.558]} series="lib-c3" r={4} />
        <SeriesDot at={[3.1, 0.7646]} series="lib-c3" r={4} />
        <WideOnly min={500}>
          <PlaneText at={[3.1, 0.558]} anchor="end" offset={[-8, 18]} className="fill-ink text-[12px]">notes: 0.5580, 0.7646</PlaneText>
        </WideOnly>
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">points (r, x_n), n = 501 … 1500, for r = 2.8, 2.8005, …, 4.0 (2401 values); frequently visited values appear darker</LegendItem>
        <LegendItem series="lib-c2">exact fixed point x = 1 − 1/r for r ≤ 3 and exact 2-cycle x = ((r + 1) ± √((r + 1)(r − 3)))/(2r) for 3 ≤ r ≤ 3.4495</LegendItem>
        <LegendItem series="lib-c3">the notes&apos; values 0.5580 and 0.7646 at r = 3.1</LegendItem>
        <MutedItem dashed>dashed lines: r1 = 3, r2 = 1 + √6 = 3.4495, r3 = 3.5441, r_inf = 3.5699 (accumulation point) and r = 1 + √8 = 3.8284 (period-3 window opens)</MutedItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f20-5 ───────────────────────── */

function F205Fig() {
  const pts = useMemo(() => lorenzXZ(), [])
  const chunks = useMemo(() => {
    const K = 24
    const out: { d: string; p: number }[] = []
    const n = pts.length
    for (let c = 0; c < K; c++) {
      const a = Math.floor((c * (n - 1)) / K)
      const b = Math.floor(((c + 1) * (n - 1)) / K)
      out.push({ d: `${a}-${b}`, p: (100 * c) / (K - 1) })
    }
    return out.map((o) => ({ ...o, a: Number(o.d.split('-')[0]), b: Number(o.d.split('-')[1]) }))
  }, [pts])
  const C = LORENZ_CRIT
  return (
    <Fig
      id="f20-5"
      number="20.7"
      title={'The Lorenz strange attractor ("butterfly"), plotted as z against x.'}
      note="The trajectory of the Lorenz system (s = 10, r = 28, b = 8/3) projected onto the xz-plane, as in the course notes. It spirals around one of the two unstable critical points C+ and C−, then switches unpredictably to the other, forever, never repeating."
    >
      <Plane x={[-22, 22]} y={[0, 52]} equal={false} bare aspect={0.75} maxHeight={600} label="The Lorenz attractor projected onto the xz-plane, x from −22 to 22 and z from 0 to 52: a trajectory from (1, 1, 1), shown for t from 5 to 60, winds around the two critical points C+ = (8.485, 27) and C− = (−8.485, 27) in a butterfly shape, switching between them unpredictably. The origin is also marked.">
        <TickGrid xTicks={ticks(-20, 20, 5)} yTicks={ticks(0, 50, 10)} xLabel="x" yLabel="z" />
        {chunks.map((c, i) => (
          <FadePath key={i} pts={pts.slice(c.a, c.b + 1)} pct={c.p} width={0.75} />
        ))}
        <Ring at={[0, 0]} series="lib-c3" r={6} width={2} />
        <Ring at={[C, 27]} series="lib-c3" r={6} width={2} />
        <Ring at={[-C, 27]} series="lib-c3" r={6} width={2} />
        <PlaneText at={[C, 27]} anchor="start" offset={[10, 20]} className="fill-ink text-[12px]">C+ ({fmt(C, 3)}, 27)</PlaneText>
        <PlaneText at={[-C, 27]} anchor="end" offset={[-10, 20]} className="fill-ink text-[12px]">C− (−{fmt(C, 3)}, 27)</PlaneText>
        <PlaneText at={[0, 0]} anchor="start" offset={[10, -6]} className="fill-ink text-[12px]">origin</PlaneText>
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">trajectory, colour fading from series 1 (t = 5) to series 2 (t = 60); adaptive Runge–Kutta, rtol 1e-9, atol 1e-12</LegendItem>
        <LegendItem series="lib-c3">critical points: origin and C± = (±6√2, 27) = (±8.485, 27); eigenvalues at C±: −13.85 and 0.094 ± 10.19 i (unstable); at the origin: −22.83, 11.83, −2.67; divergence −41/3 = −13.67</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i20-1 ───────────────────────── */

const snap = (v: number) => Math.max(-3, Math.min(3, Number((Math.round(v / 0.05) * 0.05).toFixed(2))))

function I201Fig() {
  const [s, setS] = useState<VdpState>(I201_DEFAULT)
  const cyc = useMemo(() => vdpCycle(s.a), [s.a])
  const run = useMemo(() => vdpRun(s.a, s.x0, s.y0, s.tmax, cyc.pts), [s.a, s.x0, s.y0, s.tmax, cyc])
  const player = usePlayer(s.frac, 1, 1 / I201_PLAY_SECONDS, (v) => setS((o) => ({ ...o, frac: v })))
  const Y = Math.max(3, 1.15 * cyc.maxY)
  const cur = run.atOrigin ? ([0, 0] as Pt) : vdpPointAt(run, s.frac)
  const E = energyRate(s.a, cur[0], cur[1])
  const eig = vdpEigen(s.a)
  const xt = useMemo(() => run.pts.map((p, i) => [run.t[i], p[0]] as Pt), [run])
  const tt = niceTicks(0, s.tmax, 6).map((v) => ({ v, label: fmt(v, 0) }))
  const yt = niceTicks(-Y, Y, 6).map((v) => ({ v, label: fmt(v, 0) }))
  const closed = useMemo(() => (cyc.pts.length ? [...cyc.pts, cyc.pts[0]] : []), [cyc])
  const tCur = (run.t[run.t.length - 1] ?? 0) * s.frac
  const set = (k: 'a' | 'x0' | 'y0' | 'tmax') => (v: number) => {
    player.stop()
    setS((o) => ({ ...o, [k]: v }))
  }
  return (
    <Fig
      id="i20-1"
      number="20.4"
      kind="Interactive"
      title="The Van der Pol oscillator: every starting point ends on the same limit cycle."
      note="Left: phase plane of x″ − a(1 − x²)x′ + x = 0 with the strip |x| < 1 where negative damping feeds in energy; right: x(t). Whatever the starting point, the solution settles onto the same closed curve, the unique stable limit cycle guaranteed by the Levinson–Smith theorem."
    >
      <ControlGrid>
        <ClampField label="a" value={s.a} min={0.05} max={10} step={0.05} onChange={set('a')} format={(v) => fmt(v, 2)} />
        <ClampField label="Initial x0" value={s.x0} min={-3} max={3} step={0.05} onChange={set('x0')} format={(v) => fmt(v, 2)} />
        <ClampField label="Initial y0" value={s.y0} min={-3} max={3} step={0.05} onChange={set('y0')} format={(v) => fmt(v, 2)} />
        <ClampField label="t_max" unit="time units" value={s.tmax} min={10} max={100} step={5} onChange={set('tmax')} format={(v) => fmt(v, 0)} />
      </ControlGrid>
      <ToolRow>
        <PlayButton playing={player.playing} onClick={() => { if (run.atOrigin) return; player.toggle() }} />
        <OnOff label="show limit cycle" value={s.cycle} onChange={(v) => setS((o) => ({ ...o, cycle: v }))} />
        <ResetButton onClick={() => { player.stop(); setS(I201_DEFAULT) }} />
      </ToolRow>
      <div className="mt-4">
        <PanelGrid cols={2}>
          <Panel title="Phase plane (x, y = x′)">
            <Plane x={[-3, 3]} y={[-Y, Y]} equal={false} bare aspect={0.85} maxHeight={460} label={`Phase plane of the Van der Pol equation with a = ${fmt(s.a, 2)}: x from −3 to 3, y from ${fmt(-Y, 1)} to ${fmt(Y, 1)}. The strip |x| < 1 is shaded (energy gained). The solution from (${fmt(s.x0, 2)}, ${fmt(s.y0, 2)}) settles onto the limit cycle, whose amplitude is ${fmt(cyc.amplitude, 3)}.`}>
              <TickGrid xTicks={ticks(-3, 3, 1)} yTicks={yt} xLabel="x" yLabel="y" />
              <Strip Y={Y} />
              <LabelPick at={[0, Y]} long="E′ > 0 (energy gained)" short="E′ > 0" min={380} anchor="middle" offset={[0, 30]} />
              <LabelPick at={[-2, Y]} long="E′ < 0" short="E′ < 0" min={380} anchor="middle" offset={[0, 30]} />
              <LabelPick at={[2, Y]} long="E′ < 0" short="E′ < 0" min={380} anchor="middle" offset={[0, 30]} />
              {s.cycle ? <Curve pts={closed} series="lib-c1" width={4.5} opacity={0.6} /> : null}
              {run.atOrigin ? null : <Curve pts={run.pts} series="lib-c2" width={1.75} />}
              <Ring at={[0, 0]} series="lib-ink" r={5} width={2} />
              {run.atOrigin ? null : <SeriesDot at={cur} series="lib-c2" r={6} />}
              <DragPoint at={[s.x0, s.y0]} onChange={(q) => { player.stop(); setS((o) => ({ ...o, x0: snap(q[0]), y0: snap(q[1]) })) }} label="Initial point (x0, y0)" series="lib-c2" snap={0.05} step={0.05} shiftFactor={10} />
            </Plane>
          </Panel>
          <Panel title="x(t)">
            <Plane x={[0, s.tmax]} y={[-3, 3]} equal={false} bare aspect={0.85} maxHeight={460} label={`x(t) for t from 0 to ${fmt(s.tmax, 0)}, vertical range −3 to 3, with dashed lines at plus and minus the amplitude ${fmt(cyc.amplitude, 3)} of the limit cycle.`}>
              <TickGrid xTicks={tt} yTicks={ticks(-3, 3, 1)} xLabel="t" yLabel="x" />
              <HLine y={cyc.amplitude} series="lib-c1" />
              <HLine y={-cyc.amplitude} series="lib-c1" />
              {run.atOrigin ? null : <Curve pts={xt} series="lib-c2" width={1.75} />}
              {run.atOrigin ? null : <VLine x={tCur} series="lib-ink" dotted />}
              {run.atOrigin ? null : <SeriesDot at={[tCur, cur[0]]} series="lib-c2" r={5} />}
            </Plane>
          </Panel>
        </PanelGrid>
      </div>
      <LegendList>
        <LegendItem series="lib-c2">trajectory from the draggable initial point (arrow keys move it by 0.05; Shift by 0.5), with the animated point</LegendItem>
        <LegendItem series="lib-c1">the limit cycle (thick, 60 % opacity) and, on the right, the amplitude levels ±max x (dashed)</LegendItem>
        <LegendItem series="lib-c4">strip |x| &lt; 1: E′ = a(1 − x²)y² &gt; 0, energy gained; outside it E′ &lt; 0</LegendItem>
      </LegendList>
      {run.atOrigin ? alert('the origin is a critical point: the solution stays there') : null}
      {run.nearOrigin && !run.onCycle ? alert('near the unstable origin: the solution needs longer to leave; increase t_max') : null}
      <Lines>
        <p>a = {fmt(s.a, 2)}</p>
        <p>eigenvalues at the origin: {eig.text}; type: {eig.type}</p>
        <p>{cyc.T === null ? 'period: measuring...' : `period T = ${fmt(cyc.T, 3)}`}</p>
        <p>amplitude (max x on the cycle) = {fmt(cyc.amplitude, 3)}</p>
        <p>max |y| on the cycle = {fmt(cyc.maxY, 3)}</p>
        <p>
          current E′ = a(1 − x²)y² = {fmt(E, 3)} ({E > 0 ? 'gaining' : E < 0 ? 'losing' : 'neither gaining nor losing'}) at ({fmt(cur[0], 3)}, {fmt(cur[1], 3)})
        </p>
      </Lines>
    </Fig>
  )
}

function Strip({ Y }: { Y: number }) {
  // shaded vertical strip |x| < 1 (series 4 at 12 %)
  return <PlaneFill rings={[[[-1, -Y], [1, -Y], [1, Y], [-1, Y]]]} series="lib-c4" opacity={0.12} />
}

/* ───────────────────────── i20-2 ───────────────────────── */

const I202_FMT = (v: number) => fmt(v, 3)

function I202Fig() {
  const [s, setS] = useState(I202_DEFAULT)
  const info = useMemo(() => cobInfo(s), [s])
  const F = useMemo(() => sampleFn((x) => s.r * x * (1 - x), 0, 1, 200), [s.r])
  const web = useMemo(() => cobwebPts(info.xs, info.from), [info])
  const nSteps = s.N - info.from
  const split = Math.max(1, web.length - 40)
  const early = web.slice(0, nSteps > 20 ? split + 1 : 1)
  const late = web.slice(nSteps > 20 ? split : 0)
  const series = useMemo(() => info.xs.map((x, n) => [n, x] as Pt).slice(info.from), [info])
  const tt = niceTicks(info.from, s.N, 6).map((v) => ({ v, label: fmt(v, 0) }))
  const set = (k: 'r' | 'x0' | 'N') => (v: number) => setS((o) => ({ ...o, [k]: v }))
  const f = (v: number) => fmt(v, 4)
  return (
    <Fig
      id="i20-2"
      number="20.5"
      kind="Interactive"
      title="Cobweb laboratory for the logistic map: fixed point, 2-cycle, period doubling and chaos."
      note="Left: the cobweb, alternating between the graph of F and the diagonal; right: the sequence x_n. A staircase that closes into a rectangle is a 2-cycle; one that never closes is chaotic. Changes of behaviour happen when the multiplier readout crosses −1."
    >
      <ControlGrid>
        <ClampField label="r" value={s.r} min={2.5} max={4} step={0.001} onChange={set('r')} format={I202_FMT} />
        <ClampField label="x0" value={s.x0} min={0.01} max={0.99} step={0.01} onChange={set('x0')} format={(v) => fmt(v, 2)} />
        <ClampField label="N (iterations)" value={s.N} min={10} max={500} step={10} onChange={set('N')} format={(v) => fmt(v, 0)} />
      </ControlGrid>
      <ButtonRow label="Presets for r">
        {I202_PRESETS.map((r) => (
          <ActionButton key={r} pressed={s.r === r} onClick={() => setS((o) => ({ ...o, r }))}>
            r = {r}
          </ActionButton>
        ))}
      </ButtonRow>
      <ToolRow>
        <OnOff label={`hide the first ${I202_SKIP} steps (transient)`} value={s.hide} onChange={(v) => setS((o) => ({ ...o, hide: v }))} />
        <ResetButton onClick={() => setS(I202_DEFAULT)} />
      </ToolRow>
      <div className="mt-4">
        <PanelGrid cols={2}>
          <Panel title="Cobweb">
            <Plane x={[0, 1]} y={[0, 1]} tickStep={0.2} axisLabels={['x', 'y']} maxHeight={440} label={`Cobweb of x_{n+1} = ${fmt(s.r, 3)} x_n (1 − x_n) from x0 = ${fmt(s.x0, 2)}, both axes 0 to 1: the parabola, the diagonal and the staircase between them for ${s.N} steps. The fixed point is ${f(info.xStar)}${info.twoCycle ? `; the 2-cycle points are ${f(info.twoCycle[0])} and ${f(info.twoCycle[1])}` : ''}.`}>
              <Curve pts={[[0, 0], [1, 1]]} muted width={1.5} />
              <Curve pts={F} series="lib-c1" width={2.5} />
              <Curve pts={early} series="lib-c2" width={1.25} opacity={0.4} />
              <Curve pts={late} series="lib-c2" width={1.75} />
              <SeriesDot at={[info.xStar, info.xStar]} series="lib-c3" r={5} />
              {info.twoCycle ? (
                <>
                  <SeriesDot at={[info.twoCycle[0], info.twoCycle[1]]} series="lib-c4" r={5} />
                  <SeriesDot at={[info.twoCycle[1], info.twoCycle[0]]} series="lib-c4" r={5} />
                </>
              ) : null}
            </Plane>
          </Panel>
          <Panel title="x_n against n">
            <Plane x={[info.from, s.N]} y={[0, 1]} equal={false} bare aspect={0.95} maxHeight={440} label={`The sequence x_n for n from ${info.from} to ${s.N}, vertical range 0 to 1, last value x_${s.N} = ${f(info.xs[s.N])}.`}>
              <TickGrid xTicks={tt} yTicks={ticks(0, 1, 0.2, 1)} xLabel="n" yLabel="x" />
              <HLine y={info.xStar} series="lib-c3" dotted />
              <Curve pts={series} series="lib-c2" width={1.25} />
              {series.length <= 70 ? series.map((p) => <SeriesDot key={p[0]} at={p} series="lib-c2" r={2.5} />) : null}
            </Plane>
          </Panel>
        </PanelGrid>
      </div>
      <LegendList>
        <LegendItem series="lib-c1">parabola y = F(x) = r x (1 − x)</LegendItem>
        <MutedItem>diagonal y = x</MutedItem>
        <LegendItem series="lib-c2">staircase (x0, 0) → (x0, x1) → (x1, x1) → …; earlier steps lighter, the last 20 steps darker</LegendItem>
        <LegendItem series="lib-c3">fixed point x* = 1 − 1/r, on the diagonal (dotted line on the right)</LegendItem>
        <LegendItem series="lib-c4">2-cycle points (p, q) and (q, p) on the parabola, shown for r &gt; 3</LegendItem>
      </LegendList>
      {info.hideIgnored ? alert(`N = ${s.N} does not exceed ${I202_SKIP}: nothing would be left, so all steps are shown`) : null}
      <Lines>
        <p>
          x* = {f(info.xStar)}; multiplier 2 − r = {fmt(info.muFixed, 3)}{' '}
          {info.fixedLabel === 'borderline' ? '(fixed point multiplier = −1: borderline)' : `(${info.fixedLabel})`}
        </p>
        {info.twoCycle && info.muTwo !== null ? (
          <p>
            2-cycle: p = {f(info.twoCycle[0])}, q = {f(info.twoCycle[1])}; multiplier −r² + 2r + 4 = {fmt(info.muTwo, 3)} ({info.twoLabel})
          </p>
        ) : (
          <p>2-cycle: none (requires r &gt; 3)</p>
        )}
        <p>last values: {info.last8.map((v) => `x_${v.n} = ${f(v.x)}`).join(', ')}</p>
        {info.onFixed ? <p>starting on the fixed point</p> : null}
        {info.note ? <p>{info.note}</p> : null}
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch20Visual({ id }: { id: string }) {
  switch (id) {
    case 'f20-1':
      return <F201Fig />
    case 'f20-2':
      return <F202Fig />
    case 'f20-3':
      return <F203Fig />
    case 'i20-1':
      return <I201Fig />
    case 'i20-2':
      return <I202Fig />
    case 'f20-4':
      return <F204Fig />
    case 'f20-5':
      return <F205Fig />
    default:
      return null
  }
}
