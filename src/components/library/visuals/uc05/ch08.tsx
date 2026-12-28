import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid } from '@/components/long-form/chart-kit'
import { AngleArc, Arrow, LegendItem, Plane, PlaneText, Poly, Segment, fmt } from '@/components/library/viz-kit'
import { Curve, HLine, TickGrid, VLine, sampleFn, type Pt } from '@/components/library/plot-kit'
import { ClampField, Fig, LabelPick, LegendList, Lines, MutedItem, OnOff, Panel, PanelGrid, SeriesDot, ToolRow, WideOnly } from './shared'
import { num, type Roots } from './math-ch07'
import {

  F81_MARKS,
  f81P,
  F82_B,
  f82Gain,
  f82Phase,
  F83_OMEGAS,
  f83Resonant,
  f83Xp,
  F84_B,
  f84EnvFactor,
  f84OmegaD,
  f84Sol,
  f85In,
  f85Xa,
  f85Xb,
  f85Xp,
  F85_AMP,
  I81_DEFAULT,
  I82_CAP,
  I82_DEFAULT,
  I82_T,
  i81Info,
  i81Window,
  i82Model,
  pOf,
  sigText,
  type I81State,
  type I82State,
} from './math-ch08'

const SER = ['lib-c1', 'lib-c2', 'lib-c3', 'lib-c4'] as const

const ticks = (from: number, to: number, step: number, digits = 0) => {
  const out: { v: number; label: string }[] = []
  const n = Math.round((to - from) / step)
  for (let i = 0; i <= n; i++) {
    const v = Number((from + i * step).toFixed(10))
    out.push({ v, label: fmt(v, digits) })
  }
  return out
}
const PHASE_TICKS = [
  { v: 0, label: '0' },
  { v: Math.PI / 2, label: 'π/2' },
  { v: Math.PI, label: 'π' },
]

/* ───────────────────────── f8-1 ───────────────────────── */

function F81Fig() {
  const curve = useMemo(() => sampleFn((w) => w, 0, 3, 300).map(([w]) => f81P(w)), [])
  const w1 = f81P(1)
  const w2 = f81P(2)
  return (
    <Fig
      id="f8-1"
      number="8.1"
      title="As the driving frequency ω grows, the complex number p(iω) = (k − mω²) + ibω traces a parabola, and its length and angle are the reciprocal gain and the phase lag."
      note="Each point is p(iω) for one driving frequency. Its distance from the origin is 1/g (gain g) and its angle from the positive real axis is the phase lag. The system m = 1, b = 1, k = 2 is held fixed; only ω changes."
    >
      <Plane x={[-8, 3]} y={[-0.5, 4]} axisLabels={['Re', 'Im']} tickStep={1} maxHeight={420} label="Complex plane with real axis from −8 to 3 and imaginary axis from −0.5 to 4, equal scaling. The curve p(iω) = (2 − ω²) + iω for ω from 0 to 3 is a parabola opening to the left through the marked points ω = 0 at (2, 0), ω = 1 at (1, 1), ω = √2 at (0, 1.4142) on the imaginary axis, ω = 2 at (−2, 2) and ω = 3 at (−7, 3). An arrow from the origin to ω = 1 has length √2 and angle π/4 (the phase lag, an arc); a dashed right triangle has legs 1 and 1. A thinner grey arrow to ω = 2 has length 2√2 = 2.8284 and angle 3π/4.">
        <Segment a={[0, -0.5]} b={[0, 4]} className="stroke-ink" width={2.25} />
        <Segment a={[0, 0]} b={[1, 0]} dashed />
        <Segment a={[1, 0]} b={[1, 1]} dashed />
        <Arrow from={[0, 0]} to={w2} muted width={1.5} />
        <AngleArc from={0} sweep={(3 * Math.PI) / 4} r={0.95} series="lib-ink" width={1.25} arrow={false} />
        <Curve pts={curve} series="lib-c1" width={3} />
        <Arrow from={[0, 0]} to={w1} series="lib-c2" width={2.75} />
        <AngleArc from={0} sweep={Math.PI / 4} r={0.6} series="lib-c2" width={2.25} />
        <Arrow from={f81P(1.6)} to={f81P(2.2)} series="lib-c1" width={2} />
        {F81_MARKS.map((m) => (
          <SeriesDot key={m.label} at={f81P(m.w)} series="lib-c1" r={5} />
        ))}
        <WideOnly min={520}>
          <PlaneText at={[2, 0]} anchor="middle" offset={[0, -12]} className="fill-ink text-[12px]">ω = 0 (k = 2)</PlaneText>
          <PlaneText at={[1, 1]} anchor="start" offset={[8, -8]} className="fill-ink text-[12px]">ω = 1</PlaneText>
          <PlaneText at={[0, Math.SQRT2]} anchor="start" offset={[10, -8]} className="fill-ink text-[12px]">ω₀ = √2: angle π/2</PlaneText>
          <PlaneText at={w2} anchor="end" offset={[-8, -8]} className="fill-ink text-[12px]">ω = 2</PlaneText>
          <PlaneText at={[-7, 3]} anchor="start" offset={[8, 16]} className="fill-ink text-[12px]">ω = 3</PlaneText>
          <PlaneText at={[0.5, 0.5]} anchor="end" offset={[-10, 14]} series="lib-c2">|p(i)| = √2 = 1/g</PlaneText>
          <PlaneText at={[3, 0]} anchor="end" offset={[0, 18]} series="lib-c2">phase lag φ = π/4 (45°)</PlaneText>
          <PlaneText at={[-1, 1]} anchor="end" offset={[-6, 18]} className="fill-ink-muted text-[12px]">φ = 3π/4, |p| = 2√2</PlaneText>
          <PlaneText at={f81P(1.9)} anchor="start" offset={[10, 30]} className="fill-ink text-[12px]">ω increases</PlaneText>
        </WideOnly>
        <PlaneText at={[1, 0.5]} anchor="start" offset={[4, 4]} className="fill-ink-muted text-[11px]">1</PlaneText>
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">p(iω) = (2 − ω²) + iω for ω from 0 to 3 (the curve Re = 2 − Im²); dots at ω = 0, 1, √2, 2, 3 are (2, 0), (1, 1), (0, 1.4142), (−2, 2), (−7, 3)</LegendItem>
        <LegendItem series="lib-c2">ω = 1: |p(i)| = √2 = 1/g, phase lag φ = π/4 (45 degrees); the dashed triangle has real part 1 and imaginary part 1</LegendItem>
        <MutedItem>grey: ω = 2, |p| = 2√2 = 2.8284 and φ = 3π/4; the imaginary axis is drawn heavier; the arrow on the curve shows ω increasing</MutedItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f8-2 ───────────────────────── */

function F82Fig() {
  const curves = useMemo(
    () =>
      F82_B.map((b) => ({
        b,
        g: sampleFn((w) => f82Gain(b, w), 0, 4, 400),
        p: sampleFn((w) => f82Phase(b, w), 0, 4, 400),
      })),
    [],
  )
  const xT = ticks(0, 4, 0.5, 1)
  return (
    <Fig
      id="f8-2"
      number="8.2"
      title="With m = 1 and k = 4, more damping always lowers the gain, and all phase-lag curves cross π/2 at the natural frequency ω₀ = 2."
      note="Gain (top) and phase lag (bottom) of m x″ + b x′ + 4 x = cos(ω t) as functions of the driving frequency ω, for four dampings. Mass and spring are held fixed; only b changes."
    >
      <Panel title="gain g(ω) = 1/√((4 − ω²)² + b²ω²)">
        <Plane x={[0, 4]} y={[0, 1.4]} equal={false} bare aspect={0.42} maxHeight={280} label="Gain against driving frequency ω from 0 to 4 for b = 0.4, 1, 2 and 4. Every curve starts at 0.25. At ω = 2 the gain is 1/(2b): 1.25, 0.5, 0.25 and 0.125. The b = 0.4 curve peaks near 1.256 at ω = 1.980. A dotted vertical line marks ω₀ = 2.">
          <TickGrid xTicks={xT} yTicks={ticks(0, 1.4, 0.2, 1)} xLabel="ω" yLabel="g" />
          <VLine x={2} dotted series="lib-ink" />
          {curves.map((c, i) => (
            <Curve key={c.b} pts={c.g} series={SER[i]} width={2.75} />
          ))}
          {F82_B.map((b, i) => (
            <SeriesDot key={b} at={[2, 1 / (2 * b)]} series={SER[i]} r={5} />
          ))}
          <PlaneText at={[2, 1.4]} anchor="start" offset={[8, 26]} className="fill-ink text-[12px]">ω₀ = 2</PlaneText>
        </Plane>
      </Panel>
      <div className="mt-6">
        <Panel title="phase lag φ(ω) = Arg((4 − ω²) + i b ω)">
          <Plane x={[0, 4]} y={[0, Math.PI]} equal={false} bare aspect={0.42} maxHeight={280} label="Phase lag against driving frequency ω from 0 to 4 for b = 0.4, 1, 2 and 4, rising from 0 to π. All four curves pass through π/2 at ω = 2 (dots). Below ω₀ a larger b gives a larger phase lag; above ω₀ a larger b gives a smaller one. Dotted guides at ω = 2 and at φ = π/2.">
            <TickGrid xTicks={xT} yTicks={PHASE_TICKS} xLabel="ω" yLabel="φ" />
            <VLine x={2} dotted series="lib-ink" />
            <HLine y={Math.PI / 2} dotted series="lib-ink" />
            {curves.map((c, i) => (
              <Curve key={c.b} pts={c.p} series={SER[i]} width={2.75} />
            ))}
            {F82_B.map((b, i) => (
              <SeriesDot key={b} at={[2, Math.PI / 2]} series={SER[i]} r={5 - i * 0.6} />
            ))}
            <WideOnly min={480}>
              <PlaneText at={[1, 0.45]} anchor="middle" className="fill-ink-muted text-[12px]">phase lag rises with b</PlaneText>
              <PlaneText at={[3, 2.7]} anchor="middle" className="fill-ink-muted text-[12px]">phase lag falls with b</PlaneText>
            </WideOnly>
          </Plane>
        </Panel>
      </div>
      <LegendList>
        {F82_B.map((b, i) => (
          <LegendItem key={b} series={SER[i]}>
            b = {b}: g(2) = 1/(2b) = {fmt(1 / (2 * b), 3)}, φ(2) = π/2
          </LegendItem>
        ))}
        <MutedItem dashed>dotted guides: ω₀ = 2 (both panels) and φ = π/2; for b = 0.4 the gain peak is about 1.256 at ω = 1.980, just left of ω₀</MutedItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f8-3 ───────────────────────── */

function F83Fig() {
  const left = useMemo(() => F83_OMEGAS.map((w) => ({ w, pts: sampleFn((t) => f83Xp(w, t), 0, 10, 700) })), [])
  const right = useMemo(() => sampleFn(f83Resonant, 0, 10, 800), [])
  const envUp = useMemo(() => sampleFn((t) => t / 4, 0, 10, 20), [])
  const envDn = useMemo(() => envUp.map(([t, v]) => [t, -v] as Pt), [envUp])
  const amp = (w: number) => 1 / Math.abs(4 - w * w)
  return (
    <Fig
      id="f8-3"
      number="8.4"
      title="Driving an undamped oscillator with natural frequency 2 at ω = 3, 2.5 and 2.1 gives ever larger, sign-reversed responses; at ω = 2 the amplitude grows like t."
      note="Left: the steady oscillation cos(ω t)/(4 − ω²) at three driving frequencies; the amplitude grows as ω approaches 2 and the sign is negative above ω₀ (antiphase). Right: at ω = 2 the amplitude grows without bound."
    >
      <PanelGrid>
        <Panel title="x_p = cos(ωt)/(4 − ω²)">
          <Plane x={[0, 10]} y={[-2.6, 2.6]} axisLabels={['t', 'x']} equal={false} aspect={0.9} maxHeight={380} tickStep={[2, 1]} label="Particular solutions of x″ + 4x = cos(ωt) for t from 0 to 10, vertical range −2.6 to 2.6. ω = 3: amplitude 0.2, x_p = −0.2 cos 3t. ω = 2.5: amplitude 0.4444, x_p = −0.4444 cos 2.5t. ω = 2.1: amplitude 2.4390, x_p = −2.4390 cos 2.1t. All start negative (sign-reversed).">
            <HLine y={0} dashed={false} />
            {left.map((c, i) => (
              <Curve key={c.w} pts={c.pts} series={SER[i]} width={2.25} />
            ))}
            <WideOnly min={420}>
              {left.map((c, i) => (
                <PlaneText key={c.w} at={[10, f83Xp(c.w, 10)]} anchor="end" offset={[-4, i === 2 ? -10 : 18]} series={SER[i]}>{`ω = ${c.w}`}</PlaneText>
              ))}
            </WideOnly>
          </Plane>
        </Panel>
        <Panel title="resonance: ω = ω₀ = 2">
          <Plane x={[0, 10]} y={[-2.6, 2.6]} axisLabels={['t', 'x']} equal={false} aspect={0.9} maxHeight={380} tickStep={[2, 1]} label="Resonant response x_p = (t/4) sin 2t of x″ + 4x = cos 2t for t from 0 to 10. The oscillation fits between the dashed lines ±t/4 and reaches 2.5 at t = 10.">
            <HLine y={0} dashed={false} />
            <Curve pts={envUp} muted dashed width={1.5} />
            <Curve pts={envDn} muted dashed width={1.5} />
            <Curve pts={right} series="lib-c1" width={2.25} />
            <LabelPick at={[0.2, 2.3]} long="ω = ω₀ = 2: x_p = t sin(2t)/4" short="x_p = t sin(2t)/4" anchor="start" offset={[0, 0]} min={420} />
            <WideOnly min={420}>
              <PlaneText at={[7.5, 1.875]} anchor="end" offset={[-4, -8]} className="fill-ink-muted text-[12px]">±t/4</PlaneText>
            </WideOnly>
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        {left.map((c, i) => (
          <LegendItem key={c.w} series={SER[i]}>
            ω = {c.w}: x_p = −{fmt(amp(c.w), 4)} cos({c.w}t) (amplitude {fmt(amp(c.w), 4)})
          </LegendItem>
        ))}
        <MutedItem dashed>right: envelope x = ±t/4, reaching 2.5 at t = 10; x_p = t sin(2t)/(2 m ω₀) with m = 1, ω₀ = 2</MutedItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f8-4 ───────────────────────── */

function F84Fig() {
  const names = ['b = −1: roots 0.5 ± 1.94 i, grows', 'b = 0: roots ±2 i, does not decay', 'b = 1: roots −0.5 ± 1.94 i, decays']
  const series = ['lib-c3', 'lib-c2', 'lib-c1'] as const
  const sols = useMemo(() => F84_B.map((b) => ({ b, pts: sampleFn(f84Sol(b).x, 0, 6, 500) })), [])
  const env = (b: number) => {
    const up = sampleFn((t) => Math.exp((-b * t) / 2) * f84EnvFactor(b), 0, 6, 200)
    return { up, dn: up.map(([t, v]) => [t, -v] as Pt) }
  }
  const ranges: [number, number][] = [[-25, 25], [-1.5, 1.5], [-1.5, 1.5]]
  return (
    <Fig
      id="f8-4"
      number="8.5"
      title="For x″ + b x′ + 4 x = 0 the solution grows, oscillates steadily or decays according to whether the roots lie to the right of, on, or to the left of the imaginary axis."
      note="Left: roots of s² + b s + 4 for three dampings. Right: the free motion starting from x(0) = 1 at rest. Mass and spring are fixed; only the damping changes."
    >
      <PanelGrid>
        <Panel title="roots of s² + b s + 4">
          <Plane x={[-2, 2]} y={[-3, 3]} axisLabels={['Re s', 'Im s']} tickStep={1} maxHeight={420} label="Complex s-plane, real axis −2 to 2 and imaginary axis −3 to 3. The left half-plane (Re s < 0) is shaded and called stable; the right half-plane is unstable. Root pairs: b = −1 gives 0.5 ± 1.9365i in the right half-plane; b = 0 gives ±2i exactly on the imaginary axis; b = 1 gives −0.5 ± 1.9365i in the left half-plane.">
            <Poly pts={[[-2, -3], [0, -3], [0, 3], [-2, 3]]} series="lib-c1" opacity={0.1} width={0} />
            <Segment a={[0, -3]} b={[0, 3]} className="stroke-ink" width={2.25} />
            {F84_B.flatMap((b, i) => {
              const re = -b / 2
              const im = f84OmegaD(b)
              return [<SeriesDot key={`${b}u`} at={[re, im]} series={series[i]} r={6} />, <SeriesDot key={`${b}l`} at={[re, -im]} series={series[i]} r={6} />]
            })}
            <WideOnly min={300}>
              <PlaneText at={[-1, 2.7]} anchor="middle" className="fill-ink text-[12px]">stable</PlaneText>
              <PlaneText at={[1, 2.7]} anchor="middle" className="fill-ink text-[12px]">unstable</PlaneText>
            </WideOnly>
          </Plane>
        </Panel>
        <div className="space-y-3">
          {F84_B.map((b, i) => {
            const e = b === 0 ? null : env(b)
            return (
              <Panel key={b} title={names[i]}>
                <Plane x={[0, 6]} y={ranges[i]} axisLabels={['t', 'x']} equal={false} aspect={0.34} maxHeight={170} tickStep={[1, i === 0 ? 25 : 1]} label={`Solution of x″ + (${b})x′ + 4x = 0 from x(0) = 1 at rest for t from 0 to 6, vertical range ${ranges[i][0]} to ${ranges[i][1]}. ${i === 0 ? 'The oscillation grows, reaching about 20 at t = 6.' : i === 1 ? 'The oscillation x = cos 2t keeps its size.' : 'The oscillation decays inside the dashed envelope.'}`}>
                  {e ? (
                    <>
                      <Curve pts={e.up} muted dashed width={1.5} />
                      <Curve pts={e.dn} muted dashed width={1.5} />
                    </>
                  ) : null}
                  <HLine y={0} dashed={false} />
                  <Curve pts={sols[i].pts} series={series[i]} width={2.5} />
                </Plane>
              </Panel>
            )
          })}
        </div>
      </PanelGrid>
      <LegendList>
        {F84_B.map((b, i) => (
          <LegendItem key={b} series={series[i]}>
            {names[i]}
          </LegendItem>
        ))}
        <MutedItem dashed>dashed grey: envelope ±e^(−bt/2)·√(1 + b²/(4ω_d²)) on the b = −1 and b = 1 panels; the left half-plane is shaded</MutedItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f8-5 ───────────────────────── */

function F85Fig() {
  const xp = useMemo(() => sampleFn(f85Xp, 0, 10, 700), [])
  const a = useMemo(() => sampleFn(f85Xa, 0, 10, 700), [])
  const b = useMemo(() => sampleFn(f85Xb, 0, 10, 700), [])
  const inp = useMemo(() => sampleFn(f85In, 0, 10, 700), [])
  return (
    <Fig
      id="f8-5"
      number="8.6"
      title="Two different starts of x″ + 2x′ + 5x = 5 cos 2t merge into the same sinusoid, the steady state, within a few time units."
      note="Dashed: the steady-state solution. Solid: two solutions with different initial conditions. They differ from the steady state by the transient, which decays like e^(−t)."
    >
      <Plane x={[0, 10]} y={[-3, 3.2]} axisLabels={['t', 'x']} equal={false} aspect={0.55} maxHeight={420} tickStep={[1, 1]} label="Two solutions of x″ + 2x′ + 5x = 5 cos 2t for t from 0 to 10. Start A, x(0) = 0 and x′(0) = 0, and start B, x(0) = 3 and x′(0) = −2, both merge within a few time units into the dashed steady state x_p = (5/√17) cos(2t − 1.3258), amplitude 1.2127. The thin input 5 cos 2t is drawn for reference. A dotted vertical line at t = 5 marks e^(−5) = 0.0067.">
        <HLine y={0} dashed={false} />
        <VLine x={5} dotted series="lib-ink" />
        <Curve pts={inp} series="lib-c4" width={1.25} opacity={0.8} />
        <Curve pts={xp} muted dashed width={2.25} />
        <Curve pts={a} series="lib-c1" width={2.75} />
        <Curve pts={b} series="lib-c2" width={2.75} />
        <SeriesDot at={[0, 0]} series="lib-c1" r={5.5} />
        <SeriesDot at={[0, 3]} series="lib-c2" r={5.5} />
        <WideOnly min={420}>
          <PlaneText at={[5, -3]} anchor="start" offset={[6, -8]} className="fill-ink-muted text-[12px]">e^(−5) = 0.0067</PlaneText>
        </WideOnly>
      </Plane>
      <LegendList>
        <MutedItem dashed>steady state x_p = (5/17)(cos 2t + 4 sin 2t) = (5/√17) cos(2t − 1.3258), amplitude {fmt(F85_AMP, 4)}</MutedItem>
        <LegendItem series="lib-c1">start A: x(0) = 0, x′(0) = 0</LegendItem>
        <LegendItem series="lib-c2">start B: x(0) = 3, x′(0) = −2</LegendItem>
        <LegendItem series="lib-c4">input 5 cos 2t (thin, for reference)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i8-1 ───────────────────────── */

function I81Fig() {
  const [s, setS] = useState<I81State>(I81_DEFAULT)
  const set = (k: keyof I81State) => (v: number) => setS((o) => ({ ...o, [k]: v }))
  const info = useMemo(() => i81Info(s), [s])
  const win = i81Window(s)
  const parabola = useMemo(() => sampleFn((w) => w, 0, 6, 400).map(([w]) => pOf(s.m, s.b, s.k, w)), [s.m, s.b, s.k])
  const gainCurve = useMemo(() => sampleFn((w) => { const [r, i] = pOf(s.m, s.b, s.k, w); const mag = Math.hypot(r, i); return mag < 1e-9 ? NaN : 1 / mag }, 0, 6, 600), [s.m, s.b, s.k])
  const phaseCurve = useMemo(() => sampleFn((w) => { const [r, i] = pOf(s.m, s.b, s.k, w); return Math.hypot(r, i) < 1e-9 ? NaN : Math.atan2(i, r) }, 0, 6, 600), [s.m, s.b, s.k])
  const gTop = useMemo(() => {
    const finite = gainCurve.map((p) => p[1]).filter((v) => Number.isFinite(v))
    return Math.max(0.1, Math.min(Math.max(...finite, 0), 10) * 1.1)
  }, [gainCurve])
  const out = useMemo(() => {
    if (info.gain === null || info.phi === null) return null
    const g = info.gain
    const phi = info.phi
    return {
      inp: sampleFn((t) => Math.cos(s.w * t), 0, 10, 600),
      outp: sampleFn((t) => g * Math.cos(s.w * t - phi), 0, 10, 600),
    }
  }, [info, s.w])
  const reset = () => setS(I81_DEFAULT)
  const na = 'not applicable'
  const pText = `${sigText(info.re)} ${info.im < 0 ? '−' : '+'} ${sigText(Math.abs(info.im))} i`
  const bigY = Math.max(1, gTop)
  const omega0 = info.omega0
  return (
    <Fig
      id="i8-1"
      number="8.3"
      kind="Interactive"
      title="Move the damper and the driving frequency and watch p(iω), the gain and the phase lag respond together."
      note="The dot is p(iω) for the current settings; its distance from the origin is 1/g and its angle is the phase lag. Increase b with ω below ω₀ and above it to see the angle move in opposite directions while the gain always falls."
    >
      <ControlGrid>
        <ClampField label="Mass m" unit="kg" value={s.m} min={0.1} max={5} step={0.1} onChange={set('m')} format={(v) => fmt(v, 1)} />
        <ClampField label="Damping b" unit="kg/s" value={s.b} min={0} max={6} step={0.05} onChange={set('b')} format={(v) => fmt(v, 2)} />
        <ClampField label="Spring constant k" unit="N/m" value={s.k} min={0.5} max={20} step={0.5} onChange={set('k')} format={(v) => fmt(v, 1)} />
        <ClampField label="Driving frequency ω" unit="rad/s" value={s.w} min={0} max={6} step={0.05} onChange={set('w')} format={(v) => fmt(v, 2)} />
      </ControlGrid>
      <ToolRow>
        <ResetButton onClick={reset} />
      </ToolRow>
      <div className="mt-5">
        <PanelGrid cols={3}>
          <Panel title="p(iω) in the complex plane">
            <Plane x={win.x} y={win.y} axisLabels={['Re', 'Im']} maxHeight={300} label={`Complex plane showing the parabola p(iω) = (k − mω²) + ibω for ω from 0 to 6 and the current point p = ${pText}. ${info.resonance ? 'The point is at the origin: resonance.' : `Its distance from the origin is ${fmt(info.mag, 4)} and its angle is the phase lag ${fmt(info.phi ?? 0, 4)} radians.`}`}>
              <Curve pts={parabola} series="lib-c1" width={2.5} />
              {info.resonance ? null : (
                <>
                  <Arrow from={[0, 0]} to={[info.re, info.im]} series="lib-c2" width={2.5} />
                  <AngleArc from={0} sweep={info.phi ?? 0} r={0.08 * (win.x[1] - win.x[0]) * 0.5} series="lib-c2" width={2} />
                </>
              )}
              <SeriesDot at={[info.re, info.im]} series="lib-c2" r={7} />
            </Plane>
          </Panel>
          <Panel title="gain g(ω)">
            <Plane x={[0, 6]} y={[0, bigY]} axisLabels={['ω', 'g']} equal={false} aspect={0.8} maxHeight={300} label={`Gain curve for ω from 0 to 6 with the current ω = ${fmt(s.w, 2)} marked${info.gain === null ? ' (no value: resonance)' : ` at g = ${fmt(info.gain, 4)}`}. Natural frequency ω₀ = ${fmt(omega0, 3)}.`}>
              {omega0 <= 6 ? <VLine x={omega0} dotted series="lib-ink" /> : null}
              <Curve pts={gainCurve} series="lib-c3" width={2.5} />
              {info.gain === null ? null : <SeriesDot at={[s.w, info.gain]} series="lib-c2" r={6} />}
            </Plane>
          </Panel>
          <Panel title="phase lag φ(ω)">
            <Plane x={[0, 6]} y={[0, Math.PI]} equal={false} bare aspect={0.8} maxHeight={300} label={`Phase-lag curve for ω from 0 to 6, from 0 to π, with the current ω = ${fmt(s.w, 2)} marked${info.phi === null ? ' (no value: resonance)' : ` at φ = ${fmt(info.phi, 4)} radians`}.`}>
              <TickGrid xTicks={ticks(0, 6, 1)} yTicks={PHASE_TICKS} xLabel="ω" yLabel="φ" />
              {omega0 <= 6 ? <VLine x={omega0} dotted series="lib-ink" /> : null}
              <Curve pts={phaseCurve} series="lib-c4" width={2.5} />
              {info.phi === null ? null : <SeriesDot at={[s.w, info.phi]} series="lib-c2" r={6} />}
            </Plane>
          </Panel>
        </PanelGrid>
      </div>
      {out ? (
        <div className="mt-5">
          <Panel title="input cos(ωt) and steady-state output g cos(ωt − φ)">
            <Plane x={[0, 10]} y={[-1.1, 1.1]} axisLabels={['t', '']} equal={false} aspect={0.28} maxHeight={200} tickStep={[1, 1]} label={`Input cos(${fmt(s.w, 2)}t) and the steady-state output ${fmt(info.gain ?? 0, 4)} cos(${fmt(s.w, 2)}t − ${fmt(info.phi ?? 0, 4)}) for t from 0 to 10.`}>
              <HLine y={0} dashed={false} />
              <Curve pts={out.inp} series="lib-c1" width={2} />
              <Curve pts={out.outp} series="lib-c2" width={2.5} />
            </Plane>
          </Panel>
        </div>
      ) : null}
      <LegendList>
        <LegendItem series="lib-c1">p(iω) curve for ω from 0 to 6; the input cos(ωt) in the strip</LegendItem>
        <LegendItem series="lib-c2">current point and arrow p(iω); the steady-state output g cos(ωt − φ)</LegendItem>
        <LegendItem series="lib-c3">gain curve g(ω)</LegendItem>
        <LegendItem series="lib-c4">phase-lag curve φ(ω)</LegendItem>
        <MutedItem dashed>dotted vertical line: the natural frequency ω₀ = √(k/m)</MutedItem>
      </LegendList>
      {info.resonance ? (
        <p role="status" className="mt-4 rounded-sm border border-accent/60 bg-accent-soft px-4 py-3 text-sm text-ink">
          Resonance: p(iω) = 0, the formula divides by zero. With no damping the response grows like t sin(ω₀ t); no steady state.
        </p>
      ) : null}
      <StatGrid cols={3}>
        <Stat label="p(iω) = (k − mω²) + i bω" value={pText.replace(' i', ' i')} />
        <Stat label="|p|" value={info.resonance ? '0 (resonance)' : fmt(info.mag, 4)} />
        <Stat label="gain g = 1/|p|" value={info.gain === null ? na : fmt(info.gain, 4)} emphasis />
        <Stat label="phase lag φ = atan2(bω, k − mω²)" value={info.phi === null ? na : `${fmt(info.phi, 4)} rad (${fmt(info.deg ?? 0, 1)} degrees)`} />
        <Stat label="time lag φ/ω" value={info.timeLag === null ? na : fmt(info.timeLag, 4)} />
        <Stat label="natural frequency ω₀ = √(k/m)" value={fmt(info.omega0, 3)} />
        <Stat label="stable (b > 0)" value={info.stable ? 'yes' : 'no'} />
      </StatGrid>
      <Lines>
        {s.b === 0 && !info.resonance ? <p>undamped: signed gain (φ = {info.phi === 0 ? '0' : 'π'}, p is real)</p> : null}
        {s.w === 0 ? <p>time lag: not defined for ω = 0 (static push)</p> : null}
        {s.b === 0 ? <p>stable: no (undamped, free motion does not decay)</p> : null}
        <p className="text-ink-muted">Formulas: p = (k − mω²) + ibω, g = 1/|p|, φ = atan2(bω, k − mω²), time lag = φ/ω, ω₀ = √(k/m), stable iff b &gt; 0.</p>
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── i8-2 ───────────────────────── */

function rootsText(r: Roots): string {
  if (r.kind === 'complex') return `${num(r.re, 3)} ± ${num(r.im, 3)} i`
  if (r.kind === 'double') return `${num(r.r, 3)} (repeated)`
  return `${num(r.r1, 3)}, ${num(r.r2, 3)}`
}

function I82Fig() {
  const [s, setS] = useState<I82State>(I82_DEFAULT)
  const [show, setShow] = useState({ xp: true, xh: true, x: true, input: true })
  const set = (k: keyof I82State) => (v: number) => setS((o) => ({ ...o, [k]: v }))
  const mod = useMemo(() => i82Model(s), [s])
  const series = useMemo(() => {
    const ts = sampleFn((t) => t, 0, I82_T, 800).map(([t]) => t)
    const mk = (f: (t: number) => number) => ts.map((t) => [t, f(t)] as Pt)
    return { xp: mk(mod.xp), xh: mk(mod.xh), x: mk(mod.x), input: mk(mod.input) }
  }, [mod])
  const peak = useMemo(() => {
    let m = 0
    for (const k of ['xp', 'xh', 'x', 'input'] as const) for (const [, v] of series[k]) if (Number.isFinite(v)) m = Math.max(m, Math.abs(v))
    return m
  }, [series])
  const off = !Number.isFinite(peak) || peak > I82_CAP
  const half = off ? I82_CAP : Math.max(2, Math.ceil(peak * 1.1 * 2) / 2)
  const na = 'not applicable'
  const t1 = mod.t1pct
  const status = mod.resonance
    ? 'Resonance: p(iω) = 0, x_p = B t sin(ωt)/(2mω), growing amplitude; no steady state'
    : mod.undamped
      ? 'not stable: the free oscillation does not decay, so the response never settles to the steady state alone'
      : mod.unstable
        ? 'unstable: the free solutions grow, no steady state'
        : null
  const reset = () => {
    setS(I82_DEFAULT)
    setShow({ xp: true, xh: true, x: true, input: true })
  }
  const tog = (k: keyof typeof show, label: string) => <OnOff label={label} value={show[k]} onChange={(v) => setShow((o) => ({ ...o, [k]: v }))} />
  return (
    <Fig
      id="i8-2"
      number="8.7"
      kind="Interactive"
      title="Build the solution of a forced second-order system from its steady state and its transient, and change the system and the start."
      note="Dashed: the steady-state solution, which depends only on the equation and the input. Coloured (series c3): the transient, which depends on the start and decays when b > 0. Their sum is the actual motion."
    >
      <ControlGrid>
        <ClampField label="Mass m" unit="kg" value={s.m} min={0.2} max={5} step={0.1} onChange={set('m')} format={(v) => fmt(v, 1)} />
        <ClampField label="Damping b" unit="kg/s" value={s.b} min={-1} max={6} step={0.1} onChange={set('b')} format={(v) => fmt(v, 1)} />
        <ClampField label="Spring constant k" unit="N/m" value={s.k} min={0.5} max={20} step={0.5} onChange={set('k')} format={(v) => fmt(v, 1)} />
        <ClampField label="Forcing amplitude B" value={s.B} min={0} max={10} step={0.5} onChange={set('B')} format={(v) => fmt(v, 1)} />
        <ClampField label="Driving frequency ω" unit="rad/s" value={s.w} min={0.1} max={6} step={0.1} onChange={set('w')} format={(v) => fmt(v, 1)} />
        <ClampField label="Initial position x0" value={s.x0} min={-5} max={5} step={0.5} onChange={set('x0')} format={(v) => fmt(v, 1)} />
        <ClampField label="Initial velocity v0" value={s.v0} min={-5} max={5} step={0.5} onChange={set('v0')} format={(v) => fmt(v, 1)} />
      </ControlGrid>
      <ToolRow>
        {tog('x', 'Total x')}
        {tog('xp', 'Steady state x_p')}
        {tog('xh', 'Transient x_h')}
        {tog('input', 'Input')}
        <ResetButton onClick={reset} />
      </ToolRow>
      <div className="mt-5">
        <Plane x={[0, I82_T]} y={[-half, half]} axisLabels={['t', 'x']} equal={false} aspect={0.5} maxHeight={420} tickStep={[2, half > 10 ? 10 : 1]} label={`Total solution, steady state, transient and input for t from 0 to 20, vertical range ±${half}.${off ? ' Off scale: the solution grows beyond ±50.' : ''}${t1 !== null && t1 <= I82_T ? ` The transient falls below 1% of its initial size at t = ${fmt(t1, 3)}.` : ''}`}>
          <HLine y={0} dashed={false} />
          {show.input ? <Curve pts={series.input} series="lib-c4" width={1.25} opacity={0.85} /> : null}
          {show.xp ? <Curve pts={series.xp} muted dashed width={2.25} /> : null}
          {show.xh ? <Curve pts={series.xh} series="lib-c3" width={2.25} /> : null}
          {show.x ? <Curve pts={series.x} series="lib-c1" width={3} /> : null}
          {t1 !== null && t1 <= I82_T ? <VLine x={t1} dotted series="lib-ink" /> : null}
          <SeriesDot at={[0, s.x0]} series="lib-c1" r={5} />
        </Plane>
      </div>
      <LegendList>
        <LegendItem series="lib-c1">total x = x_p + x_h</LegendItem>
        <MutedItem dashed>steady state x_p (dashed grey)</MutedItem>
        <LegendItem series="lib-c3">transient x_h (the homogeneous solution that fits the start)</LegendItem>
        <LegendItem series="lib-c4">input B cos(ωt), thin</LegendItem>
        <MutedItem>dotted vertical line: the time ln 100/p when the transient envelope has fallen to 1 % (b &gt; 0)</MutedItem>
      </LegendList>
      {off ? (
        <p role="status" className="mt-4 rounded-sm border border-accent/60 bg-accent-soft px-4 py-3 text-sm text-ink">
          off scale: unstable, the solution grows
        </p>
      ) : null}
      {status ? (
        <p role="status" className="mt-4 rounded-sm border border-accent/60 bg-accent-soft px-4 py-3 text-sm text-ink">
          {status}
        </p>
      ) : null}
      <StatGrid cols={3}>
        <Stat label="Characteristic roots" value={rootsText(mod.roots)} />
        <Stat label="Stable" value={mod.stable ? 'yes' : 'no'} emphasis />
        <Stat label="Gain 1/|p(iω)|" value={mod.gain === null ? na : fmt(mod.gain, 4)} />
        <Stat label="Steady-state amplitude B g" value={mod.amp === null ? na : fmt(mod.amp, 4)} />
        <Stat label="Phase lag" value={mod.phi === null ? na : `${fmt(mod.phi, 4)} rad`} />
        <Stat label="x_p(0)" value={mod.xp0 === null ? na : fmt(mod.xp0, 4)} />
        <Stat label="Transient decay rate b/(2m)" value={fmt(mod.p, 3)} />
        <Stat label="Time for the transient to fall below 1 %" value={t1 === null ? na : fmt(t1, 3)} />
      </StatGrid>
      <Lines>
        <p className="text-ink-muted">Formulas: roots of m s² + b s + k; gain = 1/√((k − mω²)² + b²ω²); phase lag = atan2(bω, k − mω²); amplitude = B × gain.</p>
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch08Visual({ id }: { id: string }) {
  switch (id) {
    case 'f8-1':
      return <F81Fig />
    case 'f8-2':
      return <F82Fig />
    case 'i8-1':
      return <I81Fig />
    case 'f8-3':
      return <F83Fig />
    case 'f8-4':
      return <F84Fig />
    case 'f8-5':
      return <F85Fig />
    case 'i8-2':
      return <I82Fig />
    default:
      return null
  }
}

