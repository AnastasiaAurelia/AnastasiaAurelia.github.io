import { useId, useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid } from '@/components/long-form/chart-kit'
import { ActionButton, LegendItem, Plane, PlaneText, Ring, fmt, usePlane } from '@/components/library/viz-kit'
import { Curve, HLine, VLine, sampleFn, type Pt } from '@/components/library/plot-kit'
import { ClampField, Fig, LabelPick, LegendList, Lines, MutedItem, OnOff, Panel, PanelGrid, SeriesDot, ToolRow, WideOnly } from './shared'
import { ScaledSvg } from '@/components/library/visuals/uc02/shared'
import {
  autoHalf,
  caseOf,
  cnum,
  F72_B,
  F73,
  F73_AMP,
  F73_PEAKS,
  F73_TOUCH_T,
  F73_ZEROS,
  f73Env,
  f73X,
  F74,
  F74_RUNS,
  F74_THRESHOLD_SLOPE,
  f74Sol,
  I71_DEFAULT,
  I71_T,
  i71Info,
  lambdaCurve,
  lambdaPieces,
  locusCurves,
  locusRoots,
  num,
  realExtremum,
  solution,
  sweepInfo,
  zerosOf,
  type I71State,
} from './math-ch07'

const SER = ['lib-c1', 'lib-c2', 'lib-c3'] as const

/** Zero-line, time axis ticks every `dt`, vertical ticks every `dy`: the common time-series plane. */
const timePlane = { axisLabels: ['t', 'x'] as [string, string], equal: false }

/* ───────────────────────── f7-1 ───────────────────────── */

function F71Fig() {
  const uid = useId().replace(/:/g, '')
  const arrow = (id: string, x1: number, x2: number, y: number, s: string) => (
    <line x1={x1} x2={x2} y1={y} y2={y} style={{ stroke: `var(--${s})` }} strokeWidth={3} markerEnd={`url(#${uid}-${id})`} />
  )
  const marker = (id: string, s: string) => (
    <marker key={id} id={`${uid}-${id}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M0,0 L10,5 L0,10 z" style={{ fill: `var(--${s})` }} />
    </marker>
  )
  // zigzag spring from x = 22 to x = 190 at y = 262
  const zig = () => {
    const n = 10
    let d = 'M22,262 L40,262'
    for (let i = 0; i < n; i++) d += ` L${40 + ((i + 0.5) * 130) / n},${i % 2 === 0 ? 254 : 270}`
    return `${d} L170,262 L190,262`
  }
  return (
    <Fig
      id="f7-1"
      number="7.1"
      title="A cart of mass m joined to a wall by a spring and a dashpot, with position x measured from the relaxed spring."
      note="x is the displacement of the cart from the spring's relaxed position; the spring force −kx and the dashpot force −bx′ both oppose the motion away from rest. In this chapter F_ext is zero."
    >
      <ScaledSvg w={400} h={390} maxWidth={520} label="Schematic of a cart of mass m on a horizontal track. A wall on the left is joined to the cart by a spring k (zigzag, lower) and a dashpot b (cylinder and piston, above it). A dashed vertical line marks x = 0, the position of the cart's left edge when the spring is relaxed. The cart is displaced to the right of it by about one cart width, and an arrow x below the track measures the displacement. Three forces act on the cart: a long left-pointing arrow −k x (spring), a shorter left-pointing arrow −b x′ (dashpot), and a right-pointing arrow F_ext(t) from the right edge. The equation m x″ + b x′ + k x = F_ext is printed below.">
        <defs>
          {marker('c2', 'lib-c2')}
          {marker('c3', 'lib-c3')}
          {marker('c4', 'lib-c4')}
          {marker('c1', 'lib-c1')}
          <pattern id={`${uid}-hatch`} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="7" className="stroke-ink-muted" strokeWidth="2" />
          </pattern>
        </defs>
        <rect x="8" y="190" width="14" height="100" fill={`url(#${uid}-hatch)`} className="stroke-ink-muted" strokeWidth="1.5" />
        <line x1="2" x2="398" y1="290" y2="290" className="stroke-ink-muted" strokeWidth="1.5" />
        {/* dashpot: cylinder + piston rod, joined to the wall and the cart */}
        <g style={{ stroke: 'var(--lib-c3)' }} strokeWidth={2.5} fill="none">
          <line x1="22" x2="40" y1="225" y2="225" />
          <rect x="40" y="213" width="80" height="24" />
          <line x1="86" x2="86" y1="213" y2="237" />
          <line x1="86" x2="190" y1="225" y2="225" />
        </g>
        <path d={zig()} fill="none" style={{ stroke: 'var(--lib-c2)' }} strokeWidth={2.5} strokeLinejoin="round" />
        <text x="62" y="205" textAnchor="middle" className="text-[16px]" style={{ fill: 'var(--lib-c3)' }}>dashpot b</text>
        <text x="96" y="287" textAnchor="middle" className="text-[16px]" style={{ fill: 'var(--lib-c2)' }}>spring k</text>
        {/* cart */}
        <rect x="190" y="210" width="80" height="80" rx="3" style={{ stroke: 'var(--lib-c1)', fill: 'var(--color-paper)' }} strokeWidth={3} />
        <text x="230" y="256" textAnchor="middle" className="fill-ink text-[16px]">mass m</text>
        {/* x = 0 and x */}
        <line x1="120" x2="120" y1="120" y2="320" className="stroke-ink-muted" strokeWidth="1.5" strokeDasharray="6 5" />
        <text x="120" y="112" textAnchor="middle" className="fill-ink text-[16px]">x = 0</text>
        {arrow('c1', 120, 190, 345, 'lib-c1')}
        <text x="155" y="336" textAnchor="middle" className="fill-ink text-[16px] italic">x</text>
        <line x1="190" x2="190" y1="295" y2="350" className="stroke-ink-muted" strokeWidth="1" strokeDasharray="2 4" />
        {/* forces on the cart (lengths differ: the spring force is the larger here) */}
        <line x1="230" x2="230" y1="156" y2="210" className="stroke-ink-muted" strokeWidth="1" strokeDasharray="2 4" />
        {arrow('c3', 230, 185, 140, 'lib-c3')}
        <text x="238" y="145" className="text-[16px]" style={{ fill: 'var(--lib-c3)' }}>{'−b x′ (dashpot)'}</text>
        {arrow('c2', 230, 140, 170, 'lib-c2')}
        <text x="238" y="175" className="text-[16px]" style={{ fill: 'var(--lib-c2)' }}>{'−k x (spring)'}</text>
        {arrow('c4', 270, 340, 250, 'lib-c4')}
        <text x="305" y="238" textAnchor="middle" className="text-[16px]" style={{ fill: 'var(--lib-c4)' }}>F_ext(t)</text>
        <text x="200" y="382" textAnchor="middle" className="fill-ink text-[16px]">{'m x″ + b x′ + k x = F_ext'}</text>
      </ScaledSvg>
      <LegendList>
        <LegendItem series="lib-c1">cart, mass m; x is its displacement from the relaxed position</LegendItem>
        <LegendItem series="lib-c2">spring: force −k x, proportional to the displacement</LegendItem>
        <LegendItem series="lib-c3">dashpot: force −b x′, proportional to the velocity</LegendItem>
        <LegendItem series="lib-c4">F_ext(t): the outside push (zero in this chapter)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f7-2 ───────────────────────── */

function TimePanel({ label, series, f, title, env }: { label: string; series: (typeof SER)[number]; f: (t: number) => number; title: string; env?: (t: number) => number }) {
  const pts = useMemo(() => sampleFn(f, 0, 6, 400), [f])
  const up = useMemo(() => (env ? sampleFn(env, 0, 6, 200) : []), [env])
  const dn = useMemo(() => up.map(([t, v]) => [t, -v] as Pt), [up])
  return (
    <Panel title={title}>
      <Plane x={[0, 6]} y={[-0.5, 1.1]} {...timePlane} aspect={0.34} maxHeight={170} tickStep={[1, 0.5]} label={label}>
        {env ? (
          <>
            <Curve pts={up} muted dashed width={1.5} />
            <Curve pts={dn} muted dashed width={1.5} />
          </>
        ) : null}
        <HLine y={0} dashed={false} />
        <Curve pts={pts} series={series} width={2.75} />
      </Plane>
    </Panel>
  )
}

function F72Fig() {
  const loc = useMemo(() => locusCurves(8), [])
  const circle = useMemo(() => sampleFn((a) => 2 * Math.cos(a), Math.PI / 2, (3 * Math.PI) / 2, 120).map(([a]) => [2 * Math.cos(a), 2 * Math.sin(a)] as Pt), [])
  const s3 = Math.sqrt(3)
  const fns = [
    (t: number) => Math.exp(-t) * (Math.cos(s3 * t) + Math.sin(s3 * t) / s3),
    (t: number) => (1 + 2 * t) * Math.exp(-2 * t),
    (t: number) => solution(1, 6, 4, 1, 0).x(t),
  ]
  const names = ['underdamped b = 2 (b² < 4mk)', 'critical b = 4 (b² = 4mk)', 'overdamped b = 6 (b² > 4mk)']
  return (
    <Fig
      id="f7-2"
      number="7.2"
      title="As the damping b grows with m = 1 and k = 4, the roots move along a circle and then along the real axis, and the solution changes from oscillating to creeping."
      note="Left: where the roots of s² + b s + 4 lie as b increases; each solution on the right is built from the two roots of the same colour. The mass and spring are held fixed; only the damping changes."
    >
      <PanelGrid>
        <Panel title="roots of s² + b s + 4 for b from 0 to 8">
          <Plane x={[-6, 0.5]} y={[-3, 3]} axisLabels={['Re s', 'Im s']} tickStep={1} maxHeight={420} label="Complex s-plane, real axis from −6 to 0.5 and imaginary axis from −3 to 3. The roots of s² + b s + 4 for b from 0 to 8 start at ±2i for b = 0, run down the circle of radius 2 (dashed) to the double root −2 at b = 4, then split along the negative real axis, one moving toward 0 and the other toward minus infinity. Marked pairs: b = 2 at −1 ± 1.7321i, b = 4 the single double root −2, and b = 6 at −0.7639 and −5.2361.">
            <Curve pts={circle} muted dashed width={1.25} />
            <Curve pts={loc.upper} series="lib-ink" width={2} />
            <Curve pts={loc.lower} series="lib-ink" width={2} />
            <Curve pts={loc.near} series="lib-ink" width={2} />
            <Curve pts={loc.far} series="lib-ink" width={2} />
            {F72_B.flatMap((b, i) => locusRoots(b).map((p, j) => <SeriesDot key={`${b}-${j}`} at={p} series={SER[i]} r={6} />))}
            <PlaneText at={[-2, 0]} anchor="middle" offset={[0, 20]} className="fill-ink text-[12px]">double root −2</PlaneText>
            <PlaneArrow from={[-1.2, 1.6]} to={[-1.7, 1.0536]} series="lib-ink" />
            <PlaneText at={[-1.7, 1.0536]} anchor="start" offset={[10, 6]} className="fill-ink text-[12px]">b increases</PlaneText>
          </Plane>
        </Panel>
        <div className="space-y-3">
          {F72_B.map((b, i) => (
            <TimePanel
              key={b}
              title={names[i]}
              series={SER[i]}
              f={fns[i]}
              env={i === 0 ? (t) => (2 / s3) * Math.exp(-t) : undefined}
              label={`Solution of x″ + ${b}x′ + 4x = 0 with x(0) = 1 and x′(0) = 0 for t from 0 to 6, x from −0.5 to 1.1. ${i === 0 ? 'It oscillates inside the dashed envelope ±(2/√3)e^(−t) and crosses zero.' : i === 1 ? 'It decays to zero without crossing it.' : 'It creeps down to zero without crossing it, more slowly.'}`}
            />
          ))}
        </div>
      </PanelGrid>
      <LegendList>
        {F72_B.map((b, i) => (
          <LegendItem key={b} series={SER[i]}>
            {names[i]}: {i === 0 ? 'roots −1 ± 1.7321 i' : i === 1 ? 'double root −2' : 'roots −0.7639 and −5.2361'}
          </LegendItem>
        ))}
        <MutedItem dashed>left: the circle |s| = 2 (the locus of complex roots); right, top: the envelope ±(2/√3)e^(−t)</MutedItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f7-3 ───────────────────────── */

function Cross({ at, size = 6 }: { at: Pt; size?: number }) {
  const { sx, sy } = usePlane()
  const x = sx(at[0])
  const y = sy(at[1])
  return (
    <path d={`M${x - size},${y - size}L${x + size},${y + size}M${x - size},${y + size}L${x + size},${y - size}`} className="stroke-ink fill-none" strokeWidth={2.25} />
  )
}

function DoubleArrow({ a, b, y, series = 'lib-ink' }: { a: number; b: number; y: number; series?: 'lib-ink' }) {
  const m = (a + b) / 2
  return (
    <g>
      <PlaneArrow from={[m, y]} to={[a, y]} series={series} />
      <PlaneArrow from={[m, y]} to={[b, y]} series={series} />
    </g>
  )
}

function PlaneArrow({ from, to, series }: { from: Pt; to: Pt; series: 'lib-ink' }) {
  const { sx, sy, markerId } = usePlane()
  return <line x1={sx(from[0])} y1={sy(from[1])} x2={sx(to[0])} y2={sy(to[1])} style={{ stroke: `var(--${series})` }} strokeWidth={1.75} markerEnd={`url(#${markerId}-${series})`} />
}

function F73Fig() {
  const curve = useMemo(() => sampleFn(f73X, 0, F73.T, 600), [])
  const up = useMemo(() => sampleFn(f73Env, 0, F73.T, 300), [])
  const dn = useMemo(() => up.map(([t, v]) => [t, -v] as Pt), [up])
  const tMin = Math.PI / 3
  return (
    <Fig
      id="f7-3"
      number="7.3"
      title="The underdamped solution of x″ + 2x′ + 10x = 0 stays inside the envelope, crosses zero at equal spacing π/3, and each maximum is 12.3 per cent of the last."
      note="The solid curve is the damped oscillation; the dashed curves are the exponential envelope e^(−t) times 1.0541. Zeros are equally spaced, maxima shrink by the same factor each period, and the highest points sit just before the curve touches the envelope."
    >
      <Plane x={[0, F73.T]} y={[-1.2, 1.2]} {...timePlane} aspect={0.62} maxHeight={440} tickStep={[1, 0.5]} label="Solution x(t) = e^(−t)(cos 3t + (1/3) sin 3t) of x″ + 2x′ + 10x = 0 for t from 0 to 5.2. It starts at 1, crosses zero at t = 0.6308, 1.6780, 2.7252, 3.7724 and 4.8196 (open circles, spaced π/3 = 1.0472), has maxima 1, 0.1231 and 0.01516 at t = 0, 2.0944 and 4.1888 (filled dots) and a minimum −0.3509 at t = 1.0472. Dashed envelope ±1.0541 e^(−t). A cross on the lower envelope at t = 1.1544 shows where the curve touches it, slightly right of the minimum.">
        <HLine y={0} dashed={false} />
        <Curve pts={up} muted dashed width={1.5} />
        <Curve pts={dn} muted dashed width={1.5} />
        <Curve pts={curve} series="lib-c1" width={3} />
        {F73_ZEROS.map((z) => (
          <Ring key={z} at={[z, 0]} series="lib-ink" r={4.5} width={2} />
        ))}
        {F73_PEAKS.map((t) => (
          <SeriesDot key={t} at={[t, f73X(t)]} series="lib-c2" r={5.5} />
        ))}
        <SeriesDot at={[tMin, f73X(tMin)]} series="lib-c2" r={5.5} />
        <Cross at={[F73_TOUCH_T, -f73Env(F73_TOUCH_T)]} />
        <DoubleArrow a={F73_ZEROS[0]} b={F73_ZEROS[1]} y={-0.75} />
        <DoubleArrow a={F73_ZEROS[1]} b={F73_ZEROS[2]} y={-0.75} />
        <LabelPick at={[(F73_ZEROS[0] + F73_ZEROS[1]) / 2, -0.75]} long="π/3 = 1.0472" short="π/3" anchor="middle" offset={[0, -8]} min={520} />
        <LabelPick at={[(F73_ZEROS[1] + F73_ZEROS[2]) / 2, -0.75]} long="π/3 = 1.0472" short="π/3" anchor="middle" offset={[0, 18]} min={520} />
        <DoubleArrow a={0} b={F73_PEAKS[1]} y={1.05} />
        <LabelPick at={[F73_PEAKS[1] / 2, 1.05]} long="T_d = 2π/3 = 2.0944" short="T_d" anchor="middle" offset={[0, -8]} min={520} />
        <WideOnly min={520}>
          <PlaneText at={[F73_PEAKS[1], f73X(F73_PEAKS[1])]} anchor="start" offset={[8, -16]} className="fill-ink text-[12px]">0.1231 = e^(−2π/3)</PlaneText>
        </WideOnly>
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">x(t) = e^(−t)(cos 3t + (1/3) sin 3t) = (√10/3) e^(−t) cos(3t − 0.3218)</LegendItem>
        <MutedItem dashed>envelope ±(√10/3) e^(−t) = ±1.0541 e^(−t); the curve does not touch it at the extrema</MutedItem>
        <li className="flex items-baseline gap-2">
          <span aria-hidden="true" className="inline-block h-3 w-3 shrink-0 rounded-full border-2 border-ink bg-paper" />
          <span>zeros at t = {F73_ZEROS.map((z) => fmt(z, 4)).join(', ')} (spacing π/3 = 1.0472)</span>
        </li>
        <LegendItem series="lib-c2">maxima 1, 0.1231, 0.01516 at t = 0, 2.0944, 4.1888 (T_d = 2π/3 = 2.0944); minimum −0.3509 at t = 1.0472</LegendItem>
        <li>× the curve touches the lower envelope at t = {fmt(F73_TOUCH_T, 4)} (3t − 0.3218 = π), value −{fmt(f73Env(F73_TOUCH_T), 4)}, a little right of the minimum</li>
      </LegendList>
      <span className="sr-only">Amplitude {fmt(F73_AMP, 4)}</span>
    </Fig>
  )
}

/* ───────────────────────── f7-4 ───────────────────────── */

function F74Fig() {
  const sols = useMemo(() => F74_RUNS.map((r) => ({ ...r, sol: f74Sol(r.v0) })), [])
  const curves = useMemo(() => sols.map((s) => sampleFn(s.sol.x, 0, 6, 400)), [sols])
  const zA = zerosOf(sols[0].sol.form, 6)[0]
  const tMinA = realExtremum(sols[0].sol.form) as number
  const tMaxC = realExtremum(sols[2].sol.form) as number
  const thr = useMemo<Pt[]>(() => [[0, F74.x0], [0.8, F74.x0 + F74_THRESHOLD_SLOPE * 0.8]], [])
  return (
    <Fig
      id="f7-4"
      number="7.4"
      title="The overdamped saloon door crosses closed position at most once, and only if pushed hard enough toward it."
      note="Three runs with the same starting displacement 0.25 and different starting velocities. Only the run that starts steeper than −0.625 (a hard shove toward the closed position) overshoots; it crosses once and then creeps back from the other side."
    >
      <Plane x={[0, 6]} y={[-0.4, 0.6]} {...timePlane} aspect={0.6} maxHeight={430} tickStep={[1, 0.2]} label="Three overdamped solutions of 0.5 x″ + 1.5 x′ + 0.625 x = 0 with x(0) = 0.25, roots −0.5 and −2.5, for t from 0 to 6. A, x′(0) = −2, crosses zero once at t = 0.1551, reaches a minimum of −0.3404 at t = 0.9598 and creeps back to zero from below. B, x′(0) = −0.5, stays positive. C, x′(0) = 1, rises to 0.4765 at t = 0.6209 and decays, never crossing. A dotted line through (0, 0.25) with slope −0.625 is the threshold slope r₂x₀.">
        <HLine y={0} dashed={false} />
        <Curve pts={thr} series="lib-ink" dotted width={2.25} />
        <WideOnly min={300}>
          <PlaneText at={[0.8, F74.x0 + F74_THRESHOLD_SLOPE * 0.8]} anchor="start" offset={[8, 4]} className="fill-ink text-[12px]">threshold</PlaneText>
        </WideOnly>
        {curves.map((pts, i) => (
          <Curve key={sols[i].name} pts={pts} series={SER[i]} width={3} />
        ))}
        <SeriesDot at={[0, F74.x0]} series="lib-ink" r={4.5} />
        <Ring at={[zA, 0]} series="lib-ink" r={5} width={2} />
        <PlaneText at={[tMinA, sols[0].sol.x(tMinA)]} anchor="start" offset={[10, 4]} series="lib-c1">A</PlaneText>
        <PlaneText at={[0.3, sols[1].sol.x(0.3)]} anchor="start" offset={[6, 22]} series="lib-c2">B</PlaneText>
        <PlaneText at={[tMaxC, sols[2].sol.x(tMaxC)]} anchor="start" offset={[8, -8]} series="lib-c3">C</PlaneText>
      </Plane>
      <LegendList>
        {sols.map((s, i) => (
          <LegendItem key={s.name} series={SER[i]}>
            {s.name}: x′(0) = {fmt(s.v0, 1)} —{' '}
            {i === 0 ? `crosses zero once at t = ${fmt(zA, 4)}, minimum ${fmt(s.sol.x(tMinA), 4)} at t = ${fmt(tMinA, 4)}` : i === 1 ? 'positive for all t, never crosses' : `maximum ${fmt(s.sol.x(tMaxC), 4)} at t = ${fmt(tMaxC, 4)}, never crosses`}
          </LegendItem>
        ))}
        <MutedItem dashed>threshold slope r₂x₀ = −2.5 × 0.25 = −0.625 (dotted line through (0, 0.25)); the open circle marks A crossing x = 0</MutedItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f7-5 ───────────────────────── */

function F75Fig() {
  const fns = [
    (t: number) => solution(1, 2, 4, 1, 0).x(t),
    (t: number) => solution(1, 4, 4, 1, 0).x(t),
    (t: number) => solution(1, 6, 4, 1, 0).x(t),
  ]
  const curves = useMemo(() => fns.map((f) => sampleFn(f, 0, 6, 400)), []) // eslint-disable-line react-hooks/exhaustive-deps
  const { left, right } = useMemo(() => lambdaPieces(10), [])
  return (
    <Fig
      id="f7-5"
      number="7.5"
      title="Critical damping has the largest decay rate: λ(b) rises to 2 at b = 4 and falls again as the system becomes overdamped."
      note="Left: three runs of the same oscillator with different damping. Right: how quickly the slowest mode dies out, as a function of b. More damping than critical is slower, not faster."
    >
      <PanelGrid>
        <Panel title="x(t) for b = 2, 4, 6 (m = 1, k = 4)">
          <Plane x={[0, 6]} y={[-0.4, 1.1]} {...timePlane} aspect={0.8} maxHeight={380} tickStep={[1, 0.2]} label="Solutions of x″ + b x′ + 4x = 0 with x(0) = 1, x′(0) = 0 for t from 0 to 6. b = 2 oscillates and dips below zero (0.1506 at t = 1, −0.1531 at t = 2); b = 4 decays without crossing (0.4060, 0.0916 at t = 1, 2); b = 6 decays more slowly (0.5445, 0.2541 at t = 1, 2).">
            <HLine y={0} dashed={false} />
            {curves.map((pts, i) => (
              <Curve key={i} pts={pts} series={SER[i]} width={3} />
            ))}
          </Plane>
        </Panel>
        <Panel title="decay rate λ(b) = −max Re(roots)">
          <Plane x={[0, 10]} y={[0, 2.5]} axisLabels={['b', 'λ']} equal={false} aspect={0.8} maxHeight={380} tickStep={[1, 0.5]} label="Decay rate λ against the damping b from 0 to 10 for m = 1, k = 4. It rises along the line b/2 to a sharp peak of 2 at the critical value b = 4, then falls: 1 at b = 5, 0.7639 at b = 6, 0.5359 at b = 8. A vertical dotted line marks b = 4. Dots at b = 2, 4, 6 repeat the colours of the left panel.">
            <VLine x={4} dotted series="lib-ink" />
            <Curve pts={left} series="lib-ink" width={2.75} />
            <Curve pts={right} series="lib-ink" width={2.75} />
            {F72_B.map((b, i) => (
              <SeriesDot key={b} at={[b, lambdaCurve(b)]} series={SER[i]} r={6} />
            ))}
            <LabelPick at={[4, 2.5]} long="critical b = 2√(mk)" short="critical" anchor="start" offset={[8, 22]} min={420} />
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        {F72_B.map((b, i) => (
          <LegendItem key={b} series={SER[i]}>
            b = {b}: λ = {fmt(lambdaCurve(b), 4)}
            {i === 0 ? ' (oscillating)' : i === 1 ? ' (critical, the maximum)' : ' (overdamped)'}
          </LegendItem>
        ))}
        <MutedItem dashed>dotted vertical line: the critical value b = 2√(mk) = 4, where the slope of λ jumps from 1/2 to vertical</MutedItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i7-1 ───────────────────────── */

function caseWord(kase: ReturnType<typeof caseOf>): string {
  switch (kase) {
    case 'undamped':
      return 'undamped (simple harmonic oscillator)'
    case 'critical':
      return 'critically damped: repeated root −b/2m'
    default:
      return kase
  }
}

function I71Fig() {
  const [s, setS] = useState<I71State>(I71_DEFAULT)
  const [showZeros, setShowZeros] = useState(true)
  const set = (k: keyof I71State) => (v: number) => setS((o) => ({ ...o, [k]: v }))
  const info = useMemo(() => i71Info(s), [s])
  const half = autoHalf(info.maxX)
  const halfV = autoHalf(info.maxV)
  const xs = useMemo(() => sampleFn(info.sol.x, 0, I71_T, 600), [info])
  const phase = useMemo(() => sampleFn((t) => t, 0, I71_T, 600).map(([t]) => [info.sol.x(t), info.sol.v(t)] as Pt), [info])
  const form = info.sol.form
  const env = useMemo(() => {
    if (form.kind !== 'complex' || info.zeroSolution) return null
    const up = sampleFn((t) => form.A * Math.exp(-form.p * t), 0, I71_T, 200)
    return { up, dn: up.map(([t, v]) => [t, -v] as Pt) }
  }, [form, info.zeroSolution])
  const rootPts: Pt[] = info.roots.kind === 'complex' ? [[info.roots.re, info.roots.im], [info.roots.re, -info.roots.im]] : info.roots.kind === 'double' ? [[info.roots.r, 0]] : [[info.roots.r1, 0], [info.roots.r2, 0]]
  const offPlane = rootPts.some(([a, b]) => a < -6 || a > 1 || Math.abs(b) > 4)
  const kaseLabel = info.zeroSolution ? 'the zero solution: nothing moves' : caseWord(info.kase)
  const na = 'not applicable'
  const rootText =
    info.roots.kind === 'complex' ? `${cnum(info.roots.re, info.roots.im)} and ${cnum(info.roots.re, -info.roots.im)}` : info.roots.kind === 'double' ? num(info.roots.r) : `${num(info.roots.r1)} and ${num(info.roots.r2)}`
  const critical = info.kase === 'critical'
  const undamped = info.kase === 'undamped'
  const formula = (() => {
    if (form.kind === 'complex') return `x = A e^(−pt) cos(ωt − φ) with A = ${num(form.A)}, φ = ${num(form.phi)}, p = ${num(form.p)}, ω = ${num(form.w)}`
    if (form.kind === 'double') return `x = (c₁ + c₂ t) e^(rt), r = ${num(form.r)}, c₁ = ${num(form.c1)}, c₂ = ${num(form.c2)}`
    return `x = c₁ e^(r₁t) + c₂ e^(r₂t), r₁ = ${num(form.r1)}, r₂ = ${num(form.r2)}, c₁ = ${num(form.c1)}, c₂ = ${num(form.c2)}`
  })()
  const reset = () => {
    setS(I71_DEFAULT)
    setShowZeros(true)
  }
  const label = `${kaseLabel}; roots ${rootText}`
  return (
    <Fig
      id="i7-1"
      number="7.6"
      kind="Interactive"
      title="The damped-vibrations workbench: change m, b, k and the starting state and watch the roots, the solution and the phase-plane path."
      note="m, b, k are the mass, damping constant and spring constant of m x″ + b x′ + k x = 0; x0 and v0 are the starting position and velocity. The roots are computed from the characteristic polynomial and the solution is the exact formula, not a numerical approximation."
    >
      <ControlGrid>
        <ClampField label="Mass m" unit="kg" value={s.m} min={0.1} max={5} step={0.05} onChange={set('m')} format={(v) => fmt(v, 2)} />
        <ClampField label="Damping b" unit="kg/s" value={s.b} min={0} max={6} step={0.01} onChange={set('b')} format={(v) => fmt(v, 2)} />
        <ClampField label="Spring constant k" unit="N/m" value={s.k} min={0.1} max={5} step={0.005} onChange={set('k')} format={(v) => fmt(v, 3)} />
        <ClampField label="Starting position x0" unit="m" value={s.x0} min={-1} max={1} step={0.05} onChange={set('x0')} format={(v) => fmt(v, 2)} />
        <ClampField label="Starting velocity v0" unit="m/s" value={s.v0} min={-3} max={3} step={0.05} onChange={set('v0')} format={(v) => fmt(v, 2)} />
      </ControlGrid>
      <ToolRow>
        <OnOff label="Show zeros" value={showZeros} onChange={setShowZeros} />
        <ResetButton onClick={reset} />
      </ToolRow>
      <div className="mt-5">
        <PanelGrid cols={3}>
          <Panel title="roots in the s-plane">
            <Plane x={[-6, 1]} y={[-4, 4]} axisLabels={['Re s', 'Im s']} tickStep={1} maxHeight={300} label={`Complex s-plane with the roots of m s² + b s + k: ${rootText}.${offPlane ? ' At least one root lies outside the plotted window.' : ''}`}>
              {rootPts.map((p, i) => (
                <SeriesDot key={i} at={p} series={i === 0 ? 'lib-c1' : 'lib-c2'} r={6} />
              ))}
            </Plane>
            {offPlane ? <p className="mt-1 text-xs text-ink-muted">A root lies outside this window (see the readout).</p> : null}
          </Panel>
          <Panel title={`solution x(t) — ${kaseLabel}`}>
            <Plane x={[0, I71_T]} y={[-half, half]} {...timePlane} aspect={0.8} maxHeight={300} label={`Solution x(t) for t from 0 to 12. Case: ${kaseLabel}. ${showZeros ? `${info.zeros.length} zero${info.zeros.length === 1 ? '' : 's'} marked.` : ''}`}>
              {env ? (
                <>
                  <Curve pts={env.up} muted dashed width={1.5} />
                  <Curve pts={env.dn} muted dashed width={1.5} />
                </>
              ) : null}
              <HLine y={0} dashed={false} />
              <Curve pts={xs} series="lib-c1" width={2.75} />
              {showZeros ? info.zeros.map((z) => <Ring key={z} at={[z, 0]} series="lib-ink" r={4} width={2} />) : null}
            </Plane>
          </Panel>
          <Panel title="phase plane (x, x′)">
            <Plane x={[-half, half]} y={[-halfV, halfV]} axisLabels={['x', 'x′']} equal={false} aspect={0.8} maxHeight={300} label="Phase-plane path (x(t), x′(t)) for t from 0 to 12 with the starting point marked by a filled dot.">
              <Curve pts={phase} series="lib-c3" width={2.5} />
              <SeriesDot at={[s.x0, s.v0]} series="lib-c3" r={5.5} />
            </Plane>
          </Panel>
        </PanelGrid>
      </div>
      <StatGrid cols={3}>
        <Stat label="Discriminant b² − 4mk" value={num(info.D)} />
        <Stat label="Case" value={kaseLabel} emphasis />
        <Stat label="Roots" value={rootText} />
        <Stat label="p = b/2m" value={num(info.p)} />
        <Stat label="ω₀ = √(k/m)" value={num(info.omega0)} />
        <Stat label={undamped ? 'ω_d (= ω₀ when undamped)' : 'ω_d = √(4mk − b²)/(2m)'} value={undamped ? num(info.omega0) : info.omegaD === null ? na : num(info.omegaD)} />
        <Stat label="Pseudo-period 2π/ω_d" value={undamped ? num((2 * Math.PI) / info.omega0) : info.period === null ? na : num(info.period)} />
        <Stat label="Spacing of zeros π/ω_d" value={undamped ? num(Math.PI / info.omega0) : info.spacing === null ? na : num(info.spacing)} />
        <Stat label="Peak ratio e^(−2πp/ω_d)" value={undamped ? '1 (no decay)' : info.ratio === null ? na : num(info.ratio)} />
      </StatGrid>
      <Lines>
        {critical ? <p>critically damped: repeated root −b/2m = {num(info.p * -1)}</p> : null}
        {info.zeroSolution ? <p>the zero solution: nothing moves</p> : <p>{formula}</p>}
        <p>
          zeros found in (0, 12]: {info.zeros.length}
          {form.kind !== 'complex' && !info.zeroSolution ? (info.zeros.length ? ` — at most one zero; the crossing is at t = ${num(info.zeros[0])}` : ' — at most one zero; no crossing for t > 0') : ''}
        </p>
        {info.zeroSolution ? <span className="sr-only">flat line</span> : null}
        <p className="text-ink-muted">{label}</p>
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">solution x(t); root 1 (positive imaginary part, or the larger real root) in the s-plane</LegendItem>
        <LegendItem series="lib-c2">root 2 in the s-plane</LegendItem>
        <LegendItem series="lib-c3">phase path (x, x′), the starting point is the filled dot</LegendItem>
        <MutedItem dashed>envelope ±A e^(−pt) (underdamped and undamped cases); open circles are the zeros of x</MutedItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i7-2 ───────────────────────── */

function I72Fig() {
  const [b, setB] = useState(2)
  const info = useMemo(() => sweepInfo(b), [b])
  const loc = useMemo(() => locusCurves(10), [])
  const sol = useMemo(() => solution(1, b, 4, 1, 0), [b])
  const xs = useMemo(() => sampleFn(sol.x, 0, 6, 400), [sol])
  const maxX = useMemo(() => Math.max(1, ...xs.map((p) => Math.abs(p[1]))), [xs])
  const half = autoHalf(maxX)
  const { left, right } = useMemo(() => lambdaPieces(10), [])
  const rts = locusRoots(b)
  const double = info.roots.kind === 'double'
  const rootText = info.roots.kind === 'complex' ? `${cnum(info.roots.re, info.roots.im)}, ${cnum(info.roots.re, -info.roots.im)}` : info.roots.kind === 'double' ? `${num(info.roots.r)} (double root)` : `${num(info.roots.r1)}, ${num(info.roots.r2)}`
  const kaseText = info.kase === 'undamped' ? 'undamped' : info.kase === 'critical' ? 'critically damped' : info.kase
  return (
    <Fig
      id="i7-2"
      number="7.7"
      kind="Interactive"
      title="Sweep the damping at fixed m = 1 and k = 4: watch the roots collide and the decay rate peak at b = 4."
      note="The mass and spring are fixed; only b changes. The decay rate is how fast the slowest part of the solution dies away. It is greatest when the two roots meet."
    >
      <ControlGrid>
        <ClampField label="Damping b" unit="kg/s" value={b} min={0} max={10} step={0.01} onChange={setB} format={(v) => fmt(v, 2)} />
      </ControlGrid>
      <ToolRow>
        <ActionButton onClick={() => setB(4)}>Jump to critical b</ActionButton>
        <ResetButton onClick={() => setB(2)} />
      </ToolRow>
      <div className="mt-5">
        <PanelGrid cols={3}>
          <Panel title="roots of s² + b s + 4">
            <Plane x={[-9, 1]} y={[-3, 3]} axisLabels={['Re s', 'Im s']} tickStep={1} maxHeight={300} label={`Complex s-plane with the faint locus of the roots for b from 0 to 10 and the current roots ${rootText} for b = ${fmt(b, 2)}.`}>
              <Curve pts={loc.upper} muted opacity={0.45} width={1.5} />
              <Curve pts={loc.lower} muted opacity={0.45} width={1.5} />
              <Curve pts={loc.near} muted opacity={0.45} width={1.5} />
              <Curve pts={loc.far} muted opacity={0.45} width={1.5} />
              {rts.map((p, i) => (
                <SeriesDot key={i} at={p} series={i === 0 ? 'lib-c1' : 'lib-c2'} r={6} />
              ))}
              {double ? <PlaneText at={[-2, 0]} anchor="middle" offset={[0, 22]} className="fill-ink text-[12px]">double root −2</PlaneText> : null}
            </Plane>
          </Panel>
          <Panel title="x(t) with x(0) = 1, x′(0) = 0">
            <Plane x={[0, 6]} y={[-half, half]} {...timePlane} aspect={0.8} maxHeight={300} label={`Solution x(t) of x″ + ${fmt(b, 2)}x′ + 4x = 0 from x(0) = 1 at rest for t from 0 to 6; ${kaseText}.`}>
              <HLine y={0} dashed={false} />
              <Curve pts={xs} series="lib-c1" width={2.75} />
            </Plane>
          </Panel>
          <Panel title="decay rate λ(b)">
            <Plane x={[0, 10]} y={[0, 2.5]} axisLabels={['b', 'λ']} equal={false} aspect={0.8} maxHeight={300} tickStep={[2, 0.5]} label={`Decay rate λ against b from 0 to 10, peaking at 2 at b = 4. The moving dot is at b = ${fmt(b, 2)}, λ = ${fmt(Math.max(0, info.lambda), 4)}.`}>
              <VLine x={4} dotted series="lib-ink" />
              <Curve pts={left} series="lib-ink" width={2.25} />
              <Curve pts={right} series="lib-ink" width={2.25} />
              <SeriesDot at={[b, lambdaCurve(b)]} series="lib-c3" r={6} />
            </Plane>
          </Panel>
        </PanelGrid>
      </div>
      <StatGrid cols={3}>
        <Stat label="Roots" value={rootText} />
        <Stat label="Case" value={kaseText} emphasis />
        <Stat label="Decay rate λ" value={num(info.lambda)} />
        <Stat label="Maximal possible rate (m = 1, k = 4)" value="2.0000 at b = 4" />
        <Stat label="Time for the envelope to fall to 1 %" value={info.t1pct === null ? 'not applicable' : num(info.t1pct, 2)} sub="ln(100)/λ — the time scale of the slowest mode, not an exact settling time" />
      </StatGrid>
      <Lines>
        {info.kase === 'undamped' ? <p>no decay (simple harmonic oscillator)</p> : null}
        {double ? <p>double root −2: the two roots have met, the rate is at its maximum</p> : null}
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">root 1 and the solution x(t)</LegendItem>
        <LegendItem series="lib-c2">root 2</LegendItem>
        <LegendItem series="lib-c3">current (b, λ) on the decay-rate curve</LegendItem>
        <MutedItem dashed>faint grey: the full locus of roots for b from 0 to 10; dotted line: b = 4</MutedItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch07Visual({ id }: { id: string }) {
  switch (id) {
    case 'f7-1':
      return <F71Fig />
    case 'f7-2':
      return <F72Fig />
    case 'f7-3':
      return <F73Fig />
    case 'f7-4':
      return <F74Fig />
    case 'f7-5':
      return <F75Fig />
    case 'i7-1':
      return <I71Fig />
    case 'i7-2':
      return <I72Fig />
    default:
      return null
  }
}
