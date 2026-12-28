import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, Toggle } from '@/components/long-form/chart-kit'
import { AngleArc, Arrow, Line, LegendItem, ParamPlot, Plane, PlaneText, Poly, RightAngle, Segment, fmt, usePlane } from '@/components/library/viz-kit'
import { Curve, HLine, TickGrid, VLine, sampleFn, type Pt } from '@/components/library/plot-kit'
import { ClampField, Fig, LegendList, Lines, LogField, MutedItem, OnOff, Panel, PanelGrid, SeriesDot, TintItem, ToolRow } from './shared'
import {
  bodeInfo,
  BODE_LOG_RANGE,
  complexGain,
  F51_AMPLITUDE,
  F51_X0,
  f51Input,
  f51Steady,
  f51X,
  F52,
  f52Input,
  f52Response,
  F53,
  F54_CORNER_GAIN,
  F54_K,
  gain,
  gainAsymptote,
  gainDb,
  i51Info,
  i51Input,
  i51Output,
  i51Steady,
  I51_DEFAULT,
  I51_T_END,
  I52_DEFAULT,
  phaseAsymptoteDeg,
  phaseDeg,
  phaseLag,
  phaseShiftPi,
} from './math-ch05'

const sgn = (v: number): string => (v < 0 ? '−' : '+')
const cxText = (re: number, im: number, d = 4): string => `${fmt(re, d)} ${sgn(im)} ${fmt(Math.abs(im), d)}i`
const ticks = (from: number, to: number, step: number, labelEvery = 1, digits = 2) => {
  const out: { v: number; label: string }[] = []
  const n = Math.round((to - from) / step)
  for (let i = 0; i <= n; i++) {
    const v = Number((from + i * step).toFixed(10))
    out.push({ v, label: i % labelEvery === 0 ? fmt(v, digits).replace(/\.?0+$/, (m) => (m.startsWith('.') ? '' : m)) : '' })
  }
  return out
}

/* ───────────────────────── f5-1 ───────────────────────── */

function F51Fig() {
  const sols = useMemo(() => F51_X0.map((x0) => sampleFn((t) => f51X(x0, t), 0, 6, 300)), [])
  const steady = useMemo(() => sampleFn(f51Steady, 0, 6, 300), [])
  const input = useMemo(() => sampleFn(f51Input, 0, 6, 300), [])
  const series = ['lib-c1', 'lib-c2', 'lib-c3'] as const
  return (
    <Fig
      id="f5-1"
      number="5.2"
      title="Whatever the starting value, the solution of x′ + 2x = 2 cos 2t settles onto the same sinusoid."
      note="Each coloured curve is a solution with a different initial value; the black curve is the steady-state sinusoid with amplitude 1/√2 and phase lag π/4. Different starting values change only the decaying term, not the long-term behaviour."
    >
      <Plane x={[0, 6]} y={[-2.5, 2.5]} equal={false} bare aspect={0.6} maxHeight={420} label="Solutions of x′ + 2x = 2 cos 2t for t from 0 to 6. Three thin curves start at x(0) = 2, 0 and −1.5 and merge by about t = 2.5 with the thick black steady-state curve (1/√2) cos(2t − π/4), amplitude 0.7071. A thin dashed curve is the input 2 cos 2t. A dotted vertical line marks t = 1/k = 0.5.">
        <TickGrid xTicks={ticks(0, 6, 1, 1, 0)} yTicks={ticks(-2.5, 2.5, 0.5, 1, 1)} xLabel="t" yLabel="x" />
        <Curve pts={input} muted dashed width={1.25} />
        <VLine x={0.5} dotted />
        <PlaneText at={[0.5, 2.5]} anchor="start" offset={[6, 14]} className="fill-ink-muted text-[12px]">t = 1/k = 0.5</PlaneText>
        {sols.map((pts, i) => (
          <Curve key={F51_X0[i]} pts={pts} series={series[i]} width={1.75} />
        ))}
        <Curve pts={steady} series="lib-ink" width={3.5} />
        {F51_X0.map((x0, i) => (
          <SeriesDot key={`d${x0}`} at={[0, x0]} series={series[i]} r={5} />
        ))}
      </Plane>
      <LegendList>
        {F51_X0.map((x0, i) => (
          <LegendItem key={x0} series={series[i]}>
            x(0) = {fmt(x0, 1)}: x = x_p + C e^(−2t) with C = {fmt(x0 - 0.5, 1)}
          </LegendItem>
        ))}
        <LegendItem series="lib-ink">steady state x_p = (1/√2) cos(2t − π/4), amplitude {fmt(F51_AMPLITUDE, 4)}</LegendItem>
        <MutedItem dashed>input 2 cos 2t</MutedItem>
      </LegendList>
      <Lines>
        <p>At t = 3 every curve is within 2e^(−6) = 0.005 of x_p.</p>
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f5-2 ───────────────────────── */

function F52Fig() {
  const resp = useMemo(() => sampleFn(f52Response, 0, 14, 700), [])
  // f52Input is the box q(t); the polyline below draws it with its vertical edges.
  const box: Pt[] = [[0, f52Input(0)], [F52.a, 0], [F52.a, f52Input(F52.a)], [F52.b, f52Input(F52.b)], [F52.b, 0], [14, f52Input(14)]]
  const xT = ticks(0, 14, 2, 1, 0)
  return (
    <Fig
      id="f5-2"
      number="5.1"
      title="A box of heat is applied from t = 2 to t = 5; the response climbs, peaks at the moment the box ends and then decays."
      note="Top: the input switches on at t = 2 and off at t = 5. Bottom: the system output has time constant 1/k = 2 hours; it is continuous at the switching times and has its largest value at t = 5."
    >
      <p className="label-mono mb-1 text-ink-muted">Input q(t)</p>
      <Plane x={[0, 14]} y={[0, 25]} equal={false} bare aspect={0.3} maxHeight={200} label="Input q(t): a box of height 20 on the interval from t = 2 to t = 5 and zero elsewhere, for t from 0 to 14.">
        <TickGrid xTicks={xT} yTicks={ticks(0, 25, 5, 1, 0)} yLabel="q" />
        <Poly pts={[[2, 0], [2, 20], [5, 20], [5, 0]]} series="lib-c1" opacity={0.18} width={1} />
        <Curve pts={box} series="lib-c1" width={2.5} />
        <VLine x={2} dotted />
        <VLine x={5} dotted />
      </Plane>
      <p className="label-mono mb-1 mt-4 text-ink-muted">Response y(t) of y′ + 0.5 y = 0.5 q(t), y(0) = 0</p>
      <Plane x={[0, 14]} y={[0, 22]} equal={false} bare aspect={0.5} maxHeight={320} label="Response y(t) for t from 0 to 14: zero until t = 2, then rising to y(4) = 12.64 and a maximum y(5) = 15.54 at t = 5, then decaying, y(8) = 3.467. A dashed horizontal line at y = 20 is the level the response would approach if the box lasted forever. Dotted vertical lines mark t = 2 and t = 5.">
        <TickGrid xTicks={xT} yTicks={ticks(0, 22, 2, 1, 0)} xLabel="t" yLabel="y" />
        <HLine y={F52.level} />
        <PlaneText at={[14, 20]} anchor="end" offset={[-4, -6]} className="fill-ink-muted text-[12px]">y = 20</PlaneText>
        <VLine x={2} dotted />
        <VLine x={5} dotted />
        <Curve pts={resp} series="lib-c2" width={3} />
        <SeriesDot at={[4, f52Response(4)]} series="lib-c2" r={5} />
        <PlaneText at={[4, f52Response(4)]} anchor="end" offset={[-10, -4]}>(4, 12.64)</PlaneText>
        <SeriesDot at={[5, f52Response(5)]} series="lib-c2" r={5.5} />
        <PlaneText at={[5, f52Response(5)]} anchor="start" offset={[10, -6]}>y(5) = 15.54, the maximum</PlaneText>
        <SeriesDot at={[8, f52Response(8)]} series="lib-c2" r={5} />
        <PlaneText at={[8, f52Response(8)]} anchor="start" offset={[10, -8]}>(8, 3.467)</PlaneText>
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">input: 20 on [2, 5], 0 otherwise</LegendItem>
        <LegendItem series="lib-c2">response: 0 for t &lt; 2; 20 − 20e^(−0.5(t − 2)) on [2, 5]; 20e^(−0.5(t − 5)) − 20e^(−0.5(t − 2)) for t ≥ 5</LegendItem>
        <MutedItem dashed>y = 20, the level reached if the box lasted forever</MutedItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f5-3 ───────────────────────── */

function F53Fig() {
  const { k, w } = F53
  const phi = phaseLag(k, w)
  const [hr, hi] = complexGain(k, w)
  return (
    <Fig
      id="f5-3"
      number="5.3"
      title="The complex number k + iω carries the gain (its length) and the phase lag (its angle); the complex gain is its reciprocal."
      note="Left: for k = 3 and ω = 4 the number k + iω is a 3-4-5 triangle. Right: dividing by it inverts the length and reverses the angle, so the system multiplies an input e^(iωt) by a number of modulus 0.2 and argument −0.9273, which means a delay in the peak."
    >
      <PanelGrid>
        <Panel title="k + iω">
          <Plane x={[-1, 5]} y={[-1, 6]} maxHeight={460} axisLabels={['Re', 'Im']} tickStep={1} label="Complex plane, real axis from −1 to 5 and imaginary axis from −1 to 6. The arrow from the origin to k + iω = 3 + 4i has modulus 5. A right triangle has legs k = 3 along the real axis and ω = 4 up to the point, and the angle φ = 0.9273 rad = 53.13° at the origin is marked by an arc of radius 0.8. A dashed line extends the arrow.">
            <Line p={[0, 0]} d={[k, w]} dashed />
            <Segment a={[0, 0]} b={[k, 0]} className="stroke-[var(--lib-c3)]" dashed width={2.25} />
            <Segment a={[k, 0]} b={[k, w]} className="stroke-[var(--lib-c3)]" dashed width={2.25} />
            <RightAngle at={[k, 0]} a={[-1, 0]} b={[0, 1]} size={0.3} />
            <AngleArc from={0} sweep={phi} r={0.8} series="lib-ink" width={1.75} />
            <PlaneText at={[0.95 * Math.cos(phi / 2), 0.95 * Math.sin(phi / 2)]} anchor="start" offset={[6, 0]}>φ</PlaneText>
            <Arrow to={[k, w]} series="lib-c1" label="k + iω" labelOffset={[-62, -8]} />
            <PlaneText at={[k / 2, 0]} anchor="middle" series="lib-c3" offset={[0, 18]}>k = 3</PlaneText>
            <PlaneText at={[k, w / 2]} anchor="start" series="lib-c3" offset={[8, 4]}>ω = 4</PlaneText>
            <PlaneText at={[k / 2, w / 2]} anchor="end" series="lib-c1" offset={[-8, -4]}>modulus 5</PlaneText>
          </Plane>
        </Panel>
        <Panel title="H = 1/(k + iω)">
          <Plane x={[-0.1, 0.3]} y={[-0.25, 0.1]} maxHeight={460} axisLabels={['Re', 'Im']} tickStep={0.05} label="Complex plane, real axis from −0.1 to 0.3 and imaginary axis from −0.25 to 0.1. The arrow from the origin to H = 1/(3 + 4i) = 0.12 − 0.16i, modulus 0.2, points into the fourth quadrant, below the real axis. A clockwise arc marks the angle arg H = −0.9273 rad. A dashed line extends the arrow.">
            <Line p={[0, 0]} d={[hr, hi]} dashed />
            <AngleArc from={0} sweep={-phi} r={0.06} series="lib-ink" width={1.75} />
            <Arrow to={[hr, hi]} series="lib-c2" label="H" labelOffset={[8, 14]} />
            <PlaneText at={[hr / 2, hi / 2]} anchor="start" series="lib-c2" offset={[10, 0]}>modulus 0.2</PlaneText>
            <PlaneText at={[0.075 * Math.cos(phi / 2), -0.075 * Math.sin(phi / 2)]} anchor="start" offset={[6, 12]}>arg H</PlaneText>
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">k + iω = 3 + 4i: modulus 5, angle φ = 0.9273 rad = 53.13° (arc of radius 0.8)</LegendItem>
        <LegendItem series="lib-c3">the legs of the triangle: k = 3 and ω = 4</LegendItem>
        <LegendItem series="lib-c2">H = 1/(3 + 4i) = (3 − 4i)/25 = 0.12 − 0.16i: modulus 0.2, arg H = −0.9273 rad</LegendItem>
      </LegendList>
      <Lines>
        <p>gain = |H| = 1/√(k² + ω²); phase lag = −arg H = tan⁻¹(ω/k)</p>
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── Bode panels (f5-4 style helpers, i5-1, i5-2) ───────────────────────── */

const LOG_TICKS = [-2, -1, 0, 1, 2].map((v) => ({ v, label: String(10 ** v) }))

/**
 * Two stacked Bode panels (gain on top, phase lag below) sharing the horizontal axis log10 ω ∈ [−2, 2], with the
 * exact curves of the first-order system of rate k, a marker at ω = wm, and optionally the straight-line asymptotes
 * and the corner frequency ω = k.
 */
function BodePanels({ k, wm, db, asym, corner, compact }: { k: number; wm: number; db: boolean; asym: boolean; corner: boolean; compact?: boolean }) {
  const lk = Math.log10(k)
  const lm = Math.log10(wm)
  const [lo, hi] = BODE_LOG_RANGE
  const gy = (w: number) => (db ? gainDb(k, w) : Math.log10(gain(k, w)))
  const curveG = useMemo(() => sampleFn((l) => (db ? gainDb(k, 10 ** l) : Math.log10(gain(k, 10 ** l))), lo, hi, 400), [k, db, lo, hi])
  const curveP = useMemo(() => sampleFn((l) => phaseDeg(k, 10 ** l), lo, hi, 400), [k, lo, hi])
  const scale = db ? 20 : 1
  const asymG: Pt[] = [[lo, 0], [lk, 0], [hi, -(hi - lk) * scale]]
  const asymP: Pt[] = [[lo, 0], [lk - 1, 0], [lk + 1, 90], [hi, 90]]
  const gTicks = db ? ticks(-40, 0, 10, 1, 0) : [{ v: -2, label: '0.01' }, { v: -1, label: '0.1' }, { v: 0, label: '1' }]
  const gRange: [number, number] = db ? [-40, 0] : [-2, 0]
  const h = compact ? 0.4 : 0.5
  return (
    <div className="grid gap-3">
      <div>
        <p className="label-mono mb-1 text-ink-muted">{db ? 'Gain in decibels, 20 log₁₀ g' : 'Gain g (log axis)'}</p>
        <Plane x={[lo, hi]} y={gRange} equal={false} bare aspect={h} maxHeight={compact ? 220 : 300} label={`Gain of x′ + ${fmt(k, 2)} x = ${fmt(k, 2)} q against frequency on a logarithmic axis from 0.01 to 100${db ? ', in decibels' : ''}: flat near ${db ? '0 dB' : '1'} below the corner frequency ${fmt(k, 2)} and falling with slope −1 above it. The marker at ω = ${fmt(wm, 3)} has gain ${fmt(gain(k, wm), 4)}.`}>
          <TickGrid xTicks={LOG_TICKS} yTicks={gTicks} yLabel={db ? 'dB' : 'g'} />
          {corner ? <VLine x={lk} dotted /> : null}
          {corner ? <PlaneText at={[lk, gRange[1]]} anchor="middle" offset={[0, 28]} className="fill-ink-muted text-[12px]">corner</PlaneText> : null}
          {asym ? <Curve pts={asymG} series="lib-c2" dashed width={2} /> : null}
          <Curve pts={curveG} series="lib-c1" width={3} />
          <VLine x={lm} series="lib-c3" dashed={false} width={1.5} />
          <SeriesDot at={[lm, Math.max(gRange[0], gy(wm))]} series="lib-c3" r={5.5} />
        </Plane>
      </div>
      <div>
        <p className="label-mono mb-1 text-ink-muted">Phase lag φ, degrees</p>
        <Plane x={[lo, hi]} y={[0, 90]} equal={false} bare aspect={h} maxHeight={compact ? 220 : 300} label={`Phase lag atan(ω/k) in degrees against frequency on a logarithmic axis from 0.01 to 100: rising from 0 to 90 through 45 degrees at the corner frequency ${fmt(k, 2)}. The marker at ω = ${fmt(wm, 3)} has phase lag ${fmt(phaseDeg(k, wm), 2)} degrees.`}>
          <TickGrid xTicks={LOG_TICKS} yTicks={ticks(0, 90, 15, 1, 0)} xLabel="ω" yLabel="φ°" />
          {corner ? <VLine x={lk} dotted /> : null}
          {asym ? <Curve pts={asymP} series="lib-c2" dashed width={2} /> : null}
          <Curve pts={curveP} series="lib-c1" width={3} />
          <VLine x={lm} series="lib-c3" dashed={false} width={1.5} />
          <SeriesDot at={[lm, phaseDeg(k, wm)]} series="lib-c3" r={5.5} />
        </Plane>
      </div>
    </div>
  )
}

/* ───────────────────────── f5-4 ───────────────────────── */

function F54Fig() {
  const opac = F54_K.map((_, i) => 0.3 + (0.7 * i) / (F54_K.length - 1))
  const curves = useMemo(
    () => F54_K.map((k) => ({ g: sampleFn((w) => gain(k, w), 0, 3, 240), p: sampleFn((w) => phaseShiftPi(k, w), 0, 3, 240) })),
    [],
  )
  const xT = ticks(0, 3, 0.5, 1, 1)
  return (
    <Fig
      id="f5-4"
      number="5.4"
      title="The amplitude response and phase response curves of x′ + kx = kB cos(ωt) for six coupling constants."
      note="Horizontal axis: circular frequency of the input. Top: gain, the factor by which the input amplitude is scaled. Bottom: phase lag in multiples of π, plotted downward (negative) as in the course's notes. Each curve has its corner at ω = k, where the gain is 0.7071 and the lag is a quarter of π."
    >
      <p className="label-mono mb-1 text-ink-muted">Gain g(ω) = k/√(k² + ω²)</p>
      <Plane x={[0, 3]} y={[0, 1]} equal={false} bare aspect={0.45} maxHeight={300} label="Gain against ω from 0 to 3 for k = 0.25, 0.5, 0.75, 1, 1.25 and 1.5. Every curve starts at 1 at ω = 0 and falls toward 0; larger k falls later. Each curve passes through the dotted level 0.7071 at ω = k.">
        <TickGrid xTicks={xT} yTicks={ticks(0, 1, 0.1, 1, 1)} yLabel="g" />
        <HLine y={F54_CORNER_GAIN} dotted />
        {curves.map((c, i) => (
          <Curve key={F54_K[i]} pts={c.g} series="lib-c2" opacity={opac[i]} width={2.5} />
        ))}
        {F54_K.map((k, i) => (
          <g key={k} opacity={opac[i]}>
            <SeriesDot at={[k, F54_CORNER_GAIN]} series="lib-c2" r={3.5} />
          </g>
        ))}
      </Plane>
      <p className="label-mono mb-1 mt-4 text-ink-muted">Phase shift −φ(ω)/π, φ = arctan(ω/k)</p>
      <Plane x={[0, 3]} y={[-0.5, 0]} equal={false} bare aspect={0.45} maxHeight={300} label="Phase shift −φ/π against ω from 0 to 3 for the same six values of k. Every curve starts at 0 and falls toward −0.5; each passes through the dotted level −0.25 at ω = k.">
        <TickGrid xTicks={xT} yTicks={ticks(-0.5, 0, 0.05, 2, 1)} xLabel="ω" yLabel="−φ/π" />
        <HLine y={-0.25} dotted />
        {curves.map((c, i) => (
          <Curve key={F54_K[i]} pts={c.p} series="lib-c2" opacity={opac[i]} width={2.5} />
        ))}
        {F54_K.map((k, i) => (
          <g key={k} opacity={opac[i]}>
            <SeriesDot at={[k, -0.25]} series="lib-c2" r={3.5} />
          </g>
        ))}
      </Plane>
      <LegendList>
        {F54_K.map((k, i) => (
          <TintItem key={k} series="lib-c2" opacity={opac[i]}>
            k = {fmt(k, 2)}: corner at ω = {fmt(k, 2)}
          </TintItem>
        ))}
        <MutedItem dashed>g = 0.7071 and −φ/π = −0.25 at the corners (dots)</MutedItem>
      </LegendList>
      <Lines>
        <p>Check: k = 1, ω = 3 gives g = {fmt(gain(1, 3), 4)} and φ/π = {fmt(-phaseShiftPi(1, 3), 4)}; k = 0.25, ω = 3 gives g = {fmt(gain(0.25, 3), 4)}.</p>
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── i5-1 ───────────────────────── */

/** Transparent layer that reports the plane x-coordinate under the pointer (null when it leaves). */
function HoverLayer({ onT }: { onT: (t: number | null) => void }) {
  const { sx, sy, inv, domain } = usePlane()
  return (
    <rect
      x={sx(domain.x[0])}
      y={sy(domain.y[1])}
      width={sx(domain.x[1]) - sx(domain.x[0])}
      height={sy(domain.y[0]) - sy(domain.y[1])}
      fill="transparent"
      onPointerMove={(e) => {
        const svg = (e.currentTarget as SVGElement).ownerSVGElement!
        const r = svg.getBoundingClientRect()
        onT(Math.min(domain.x[1], Math.max(domain.x[0], inv(e.clientX - r.left, e.clientY - r.top)[0])))
      }}
      onPointerLeave={() => onT(null)}
    />
  )
}

function Split({ children }: { children: ReactNode }) {
  return (
    <div className="@container">
      <div className="grid grid-cols-1 gap-6 @min-[44rem]:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">{children}</div>
    </div>
  )
}

function I51Fig() {
  const [k, setK] = useState(I51_DEFAULT.k)
  const [w, setW] = useState(I51_DEFAULT.w)
  const [x0, setX0] = useState(I51_DEFAULT.x0)
  const [steady, setSteady] = useState(true)
  const [bode, setBode] = useState(false)
  const [hover, setHover] = useState<number | null>(null)
  const info = useMemo(() => i51Info(k, w), [k, w])
  const n = Math.min(3000, Math.max(400, Math.ceil(I51_T_END * w * 12)))
  const curves = useMemo(
    () => ({
      input: sampleFn((t) => i51Input(w, t), 0, I51_T_END, n),
      out: sampleFn((t) => i51Output(k, w, x0, t), 0, I51_T_END, n),
      steady: sampleFn((t) => i51Steady(k, w, t), 0, I51_T_END, n),
    }),
    [k, w, x0, n],
  )
  const reset = () => {
    setK(I51_DEFAULT.k)
    setW(I51_DEFAULT.w)
    setX0(I51_DEFAULT.x0)
    setSteady(true)
    setBode(false)
    setHover(null)
  }
  return (
    <Fig
      id="i5-1"
      number="5.6"
      kind="Interactive"
      title="Drive a first-order system with a cosine and watch its output settle into a lagging, scaled cosine."
      note="The solid curves are the input cos(ωt) and the output of x′ + kx = k cos(ωt) starting from x₀ (see the legend). The dashed curve is the steady-state response, with amplitude g and lag φ/ω; the initial value changes only the transient."
    >
      <ControlGrid>
        <ClampField label="k (coupling)" value={k} min={0.1} max={3} step={0.05} unit="1/time" onChange={setK} format={(v) => fmt(v, 2)} />
        <ClampField label="ω (input frequency)" value={w} min={0.1} max={6} step={0.05} unit="rad/time" onChange={setW} format={(v) => fmt(v, 2)} />
        <ClampField label="x₀ (initial value)" value={x0} min={-2} max={2} step={0.1} onChange={setX0} format={(v) => fmt(v, 1)} />
      </ControlGrid>
      <ToolRow>
        <OnOff label="Show steady state" value={steady} onChange={setSteady} />
        <OnOff label="Show Bode curves" value={bode} onChange={setBode} />
        <ResetButton onClick={reset} />
      </ToolRow>
      <div className="mt-5">
        <Split>
          <div className="min-w-0">
            <Plane x={[0, I51_T_END]} y={[-1.5, 1.5]} equal={false} aspect={0.5} maxHeight={340} axisLabels={['t', 'x']} tickStep={[2, 0.5]} label={`Input cos(${fmt(w, 2)} t) and output of x′ + ${fmt(k, 2)} x = ${fmt(k, 2)} cos(${fmt(w, 2)} t) with x(0) = ${fmt(x0, 1)}, for t from 0 to 20. The steady-state output has amplitude ${fmt(info.g, 4)} and lags the input by ${fmt(info.lag, 4)} time units.`}>
              {steady ? <Curve pts={curves.steady} series="lib-c2" dashed width={2} /> : null}
              <Curve pts={curves.input} series="lib-c1" width={2} />
              <Curve pts={curves.out} series="lib-c2" width={2.75} />
              {info.lagVisible ? (
                <>
                  <Segment a={[0, info.g]} b={[info.lag, info.g]} className="stroke-[var(--lib-c4)]" width={3.5} />
                  <SeriesDot at={[0, info.g]} series="lib-c4" r={4} />
                  <SeriesDot at={[info.lag, info.g]} series="lib-c4" r={4} />
                </>
              ) : null}
              {hover !== null ? <VLine x={hover} dotted /> : null}
              <HoverLayer onT={setHover} />
            </Plane>
            <p className="mt-1 text-xs leading-snug text-ink-muted" aria-live="polite">
              {hover !== null ? `t = ${fmt(hover, 2)}: input ${fmt(i51Input(w, hover), 4)}, output x = ${fmt(i51Output(k, w, x0, hover), 4)}` : 'Hover over the plot to read t and x.'}
              {info.lagVisible ? '' : ' Lag beyond window.'}
            </p>
          </div>
          <div className="min-w-0">
            <p className="label-mono mb-1 text-ink-muted">Complex gain kH = k/(k + iω)</p>
            <Plane x={[-1, 1]} y={[-1, 1]} maxHeight={260} axisLabels={['Re', 'Im']} tickStep={0.5} label={`Complex plane from −1 to 1. The arrow for the normalised complex gain ${cxText(info.gainRe, info.gainIm)} has modulus g = ${fmt(info.g, 4)} and angle −φ = ${fmt(-info.phi, 4)} radians.`}>
              <ParamPlot p={(u) => [Math.cos(u), Math.sin(u)]} t={[0, 2 * Math.PI]} muted dashed width={1} samples={120} />
              <AngleArc from={0} sweep={-info.phi} r={0.25} series="lib-ink" width={1.5} arrow={false} />
              <Arrow to={[info.gainRe, info.gainIm]} series="lib-c3" />
            </Plane>
          </div>
        </Split>
      </div>
      <LegendList>
        <LegendItem series="lib-c1">input cos(ωt)</LegendItem>
        <LegendItem series="lib-c2">output x(t) starting from x₀{steady ? '; dashed: the steady state g cos(ωt − φ)' : ''}</LegendItem>
        <LegendItem series="lib-c4">time lag φ/ω: from the input peak at t = 0 to the first steady-state peak, drawn at height g</LegendItem>
        <LegendItem series="lib-c3">complex gain kH (inset), modulus g and angle −φ</LegendItem>
      </LegendList>
      {bode ? (
        <div className="mt-5">
          <BodePanels k={k} wm={w} db={false} asym={false} corner compact />
        </div>
      ) : null}
      <StatGrid cols={3}>
        <Stat label="Gain g = k/√(k² + ω²)" value={fmt(info.g, 4)} sub="output amplitude = g (B = 1)" emphasis />
        <Stat label="Phase lag φ = atan2(ω, k)" value={`${fmt(info.phi, 4)} rad`} sub={`${fmt(info.phiDeg, 2)}°`} />
        <Stat label="Time lag φ/ω" value={fmt(info.lag, 4)} />
        <Stat label="Period 2π/ω" value={fmt(info.period, 3)} />
        <Stat label="Transient time constant 1/k" value={fmt(info.tau, 3)} />
        <Stat label="Complex gain kH" value={cxText(info.gainRe, info.gainIm)} />
      </StatGrid>
    </Fig>
  )
}

/* ───────────────────────── i5-2 ───────────────────────── */

function I52Fig() {
  const [k, setK] = useState(I52_DEFAULT.k)
  const [wm, setWm] = useState(I52_DEFAULT.wm)
  const [db, setDb] = useState(I52_DEFAULT.db)
  const [asym, setAsym] = useState(I52_DEFAULT.asym)
  const info = useMemo(() => bodeInfo(k, wm), [k, wm])
  const reset = () => {
    setK(I52_DEFAULT.k)
    setWm(I52_DEFAULT.wm)
    setDb(I52_DEFAULT.db)
    setAsym(I52_DEFAULT.asym)
  }
  return (
    <Fig
      id="i5-2"
      number="5.5"
      kind="Interactive"
      title="Bode plots of the first-order system: gain and phase lag against frequency on logarithmic axes."
      note="Top: how much the system scales a sinusoid of frequency ω (gain, or the same in decibels). Bottom: how far the output lags behind, in degrees. Both curves depend only on ω/k, so changing k slides them left or right without changing their shape."
    >
      <ControlGrid>
        <LogField label="k (coupling)" value={k} min={0.1} max={10} unit="1/time" onChange={setK} />
        <LogField label="ωₘ (marker frequency)" value={wm} min={0.01} max={100} unit="rad/time" onChange={setWm} />
      </ControlGrid>
      <ToolRow>
        <span className="flex items-center gap-2 text-sm text-ink-muted">
          Gain scale
          <Toggle
            label="Gain scale"
            options={[
              { value: 'g', label: 'g (log axis)' },
              { value: 'db', label: 'dB' },
            ]}
            value={db ? 'db' : 'g'}
            onChange={(v) => setDb(v === 'db')}
          />
        </span>
        <OnOff label="Show asymptotes" value={asym} onChange={setAsym} />
        <ResetButton onClick={reset} />
      </ToolRow>
      <div className="mt-5">
        <BodePanels k={k} wm={wm} db={db} asym={asym} corner />
      </div>
      <LegendList>
        <LegendItem series="lib-c1">exact curves</LegendItem>
        {asym ? <LegendItem series="lib-c2">asymptotes (dashed): g = 1 then k/ω; phase 0, a straight line through (k, 45°), then 90°</LegendItem> : null}
        <LegendItem series="lib-c3">marker at ω = ωₘ</LegendItem>
        <MutedItem dashed>dotted vertical line: the corner frequency ω = k</MutedItem>
      </LegendList>
      <StatGrid cols={3}>
        <Stat label="ωₘ / k" value={fmt(info.ratio, 3)} />
        <Stat label="Gain g at the marker" value={fmt(info.g, 4)} emphasis />
        <Stat label="Gain in decibels" value={`${fmt(info.db, 2)} dB`} sub={info.db < -40 ? 'below the plotted −40 dB; the curve is clipped' : undefined} />
        <Stat label="Phase lag φ" value={`${fmt(info.phiDeg, 2)}°`} sub={`${fmt(info.phiRad, 4)} rad`} />
        <Stat label="Asymptote value of the gain" value={fmt(info.asym, 4)} />
        <Stat label="Asymptote error vs exact" value={`${fmt(info.relErrPct, 1)}%`} sub="(asymptote − exact)/exact" />
      </StatGrid>
      <Lines>
        {info.atCorner ? <p>corner: asymptotes meet</p> : null}
        <p>Phase asymptote at the marker: {fmt(phaseAsymptoteDeg(k, wm), 2)}°; gain asymptote {fmt(gainAsymptote(k, wm), 4)}.</p>
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch05Visual({ id }: { id: string }) {
  switch (id) {
    case 'f5-1':
      return <F51Fig />
    case 'f5-2':
      return <F52Fig />
    case 'f5-3':
      return <F53Fig />
    case 'f5-4':
      return <F54Fig />
    case 'i5-1':
      return <I51Fig />
    case 'i5-2':
      return <I52Fig />
    default:
      return null
  }
}
