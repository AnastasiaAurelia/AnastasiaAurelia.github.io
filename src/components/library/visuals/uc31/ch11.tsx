import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid } from '@/components/long-form/chart-kit'
import { Plane, PlaneText } from '@/components/library/viz-kit'
import { Curve, HLine, VLine, sampleFn } from '@/components/library/plot-kit'
import { Axes, Check, Clipped, Fig, Key, Marks, NumFld, Panel, PanelGrid, T, fix, linTicks, sig, type AxisTick, type Pt } from './shared'
import { Shade, mn } from './bode'
import { Block555, RampCircuit } from './ch11-schematics'
import { VccsCircuit } from './ch12-schematics'
import { DoubleArrow, PlaneArrow, niceStepFor, stepTicks } from './plot-extras'
import {
  ASTABLE_DEFAULT,
  ASTABLE_F_MAX,
  F115 as F115_CFG,
  LOG_IS1,
  LOG_IS2,
  LOG_SHIFT,
  LOG_SLOPE_PER_DECADE,
  NOISE_DEFAULT,
  RECT_VP,
  RELAX,
  SAW,
  V_SAT,
  astableFromPowerUp,
  astablePowerUp,
  astableResult,
  astableState,
  comparatorRef,
  deadAngleDeg,
  deadTime,
  logAmp,
  noiseSimulate,
  plainRectifier,
  precisionRectifier,
  rectInput,
  relaxHalf,
  relaxState,
  relaxTau,
  sawPeriod,
  sawRampTime,
  sawResetTime,
  sawVoltage,
  schmittThreshold,
  vcoFrequency,
  type Astable,
  type NoiseState,
} from './math-ch11'

/** UC31 chapter 11 — nonlinear circuits, comparators and oscillators (f11-1 … f11-7, i11-1, i11-2). Maths in ./math-ch11. */

const L = Math.log10
const vTick = (v: number, d = 2): AxisTick => ({ v, label: mn(Number(v.toFixed(d))) })

/* ───────────────────────── f11-1 ───────────────────────── */

function F111() {
  const pts = (is: number): Pt[] => [-2, -1, 0].map((x) => [x, logAmp(10 ** x, is)] as Pt)
  const c1 = useMemo(() => sampleFn((x) => logAmp(10 ** x, LOG_IS1), -2, 0, 40), [])
  const c2 = useMemo(() => sampleFn((x) => logAmp(10 ** x, LOG_IS2), -2, 0, 40), [])
  const y1 = logAmp(0.1, LOG_IS1)
  const y2 = logAmp(0.1, LOG_IS2)
  const yTop = logAmp(0.01, LOG_IS1)
  return (
    <Fig
      id="f11-1"
      number="11.1"
      title="On a logarithmic input axis the log amplifier output is a straight line of slope −59.9 mV per decade, and a different diode only shifts the line."
      note="Each point is the output of the circuit of Figure 1 in Laboratory No. 2 for a DC input. Moving one decade to the right lowers the output by V_T ln 10 = 59.9 mV; a diode with twice the saturation current shifts the line by V_T ln 2 = 18.0 mV at every input."
    >
      <Plane
        bare
        clip={false}
        equal={false}
        x={[-2.12, 1.0]}
        y={[-0.65, -0.4]}
        aspect={0.8}
        maxHeight={420}
        label={`Log amplifier output in volts against input voltage from 0.01 to 1 volt on a logarithmic axis. Both diodes give straight lines. Diode 1, saturation current 5e-14 amperes: ${fix(logAmp(0.01, LOG_IS1), 4)} at 0.01 volt, ${fix(y1, 4)} at 0.1 volt and ${fix(logAmp(1, LOG_IS1), 4)} at 1 volt. Diode 2, twice the saturation current: ${fix(logAmp(0.01, LOG_IS2), 4)}, ${fix(y2, 4)} and ${fix(logAmp(1, LOG_IS2), 4)}. The lines are ${fix(LOG_SHIFT * 1e3, 1)} millivolts apart, and each falls ${fix(LOG_SLOPE_PER_DECADE * 1e3, 1)} millivolts per decade.`}
      >
        <Axes
          x={[-2, 0]}
          y={[-0.65, -0.4]}
          xTicks={[{ v: -2, label: '0.01' }, { v: -1, label: '0.1' }, { v: 0, label: '1' }]}
          yTicks={[-0.65, -0.6, -0.55, -0.5, -0.45, -0.4].map((v) => vTick(v))}
          xGrid={[-1.7, -1.52, -1.4, -1.3, -1.22, -1.15, -1.1, -1.05, -0.7, -0.52, -0.4, -0.3, -0.22, -0.15, -0.1, -0.05]}
          xLabel="v_in (V)"
          yLabel="v_out (V)"
        />
        <Clipped>
          <Curve pts={c2} series="lib-c2" width={2.8} />
          <Curve pts={c1} series="lib-c1" width={2.8} />
        </Clipped>
        <Marks pts={pts(LOG_IS1)} series="lib-c1" r={4.5} titles={[-2, -1, 0].map((x) => `diode 1, v_in ${10 ** x} V: ${fix(logAmp(10 ** x, LOG_IS1), 4)} V`)} />
        <Marks pts={pts(LOG_IS2)} series="lib-c2" r={4.5} titles={[-2, -1, 0].map((x) => `diode 2, v_in ${10 ** x} V: ${fix(logAmp(10 ** x, LOG_IS2), 4)} V`)} />
        <DoubleArrow a={[-1, y1]} b={[-1, y2]} />
        <HLine y={(y1 + y2) / 2} series="lib-ink" dotted from={-1} to={0.05} />
        <PlaneText at={[0.05, (y1 + y2) / 2]} anchor="start" offset={[4, -4]}>18.0 mV</PlaneText>
        <PlaneText at={[0.05, (y1 + y2) / 2]} anchor="start" offset={[4, 11]}>= V_T ln 2</PlaneText>
        <HLine y={yTop} series="lib-ink" dotted from={-2} to={-1} />
        <HLine y={y1} series="lib-ink" dotted from={-2} to={-1} />
        <DoubleArrow a={[-1.96, yTop]} b={[-1.96, y1]} />
        <PlaneText at={[-1.96, y1]} anchor="start" offset={[8, 32]}>−59.9 mV per decade</PlaneText>
        <PlaneText at={[-2, logAmp(0.01, LOG_IS2)]} anchor="start" offset={[8, -8]} series="lib-c2">diode 2</PlaneText>
        <PlaneText at={[-1.5, logAmp(10 ** -1.5, LOG_IS1)]} anchor="start" offset={[0, 24]} series="lib-c1">diode 1</PlaneText>
      </Plane>
      <Key items={[{ role: 'c1', text: 'diode 1, I_S = 5e-14 A' }, { role: 'c2', text: 'diode 2, I_S = 1e-13 A' }]} />
      <p className="mt-2 text-sm text-ink-muted">R = 1.5 kΩ, V_T = 26 mV, v_out = −V_T ln(v_in / (R I_S)).</p>
    </Fig>
  )
}

/* ───────────────────────── f11-2 ───────────────────────── */

function F112() {
  const tMs = 33.333
  const n = 600
  const toS = (ms: number) => ms * 1e-3
  const vin = useMemo(() => sampleFn((ms) => rectInput(toS(ms)), 0, tMs, n), [])
  const plain = useMemo(() => sampleFn((ms) => plainRectifier(toS(ms)), 0, tMs, n), [])
  const prec = useMemo(() => sampleFn((ms) => precisionRectifier(toS(ms)), 0, tMs, n), [])
  const dead = deadTime() * 1e3
  const half = 1000 / (2 * 60)
  return (
    <Fig
      id="f11-2"
      number="11.2"
      title="The plain diode rectifier loses 0.6 V and a slice of every half-cycle; the precision rectifier loses neither."
      note="The input is a 5 V peak-to-peak, 60 Hz sine as in Experiment 5 of Laboratory No. 4. The plain diode needs 0.6 V before it conducts; the op-amp in the loop supplies it, so the precision circuit starts conducting a few microvolts above zero."
    >
      <Plane
        bare
        clip={false}
        equal={false}
        x={[0, tMs]}
        y={[-3, 3]}
        aspect={0.7}
        maxHeight={400}
        label={`Two periods of a 60 hertz, 2.5 volt peak sine (thin) and the outputs of a plain diode rectifier (peak ${fix(RECT_VP - 0.6, 1)} volts) and a precision rectifier (peak ${fix(RECT_VP, 1)} volts) against time from 0 to 33.3 milliseconds. In each positive half-cycle the plain rectifier starts ${fix(dead, 3)} milliseconds after the zero crossing and stops ${fix(dead, 3)} milliseconds before the next, ${fix(deadAngleDeg(), 1)} degrees at each end.`}
      >
        <Axes x={[0, tMs]} y={[-3, 3]} xTicks={stepTicks(30, 5)} yTicks={[-3, -2, -1, 0, 1, 2, 3].map((v) => vTick(v, 0))} xLabel="t (ms)" yLabel="V" />
        <Clipped>
          <Shade x={[0, dead]} y={[-3, 3]} color="var(--lib-c3)" opacity={0.3} />
          <Shade x={[half - dead, half]} y={[-3, 3]} color="var(--lib-c3)" opacity={0.3} />
          <HLine y={RECT_VP} series="lib-ink" dashed />
          <HLine y={RECT_VP - 0.6} series="lib-ink" dashed />
          <Curve pts={vin} series="lib-c3" width={1.4} />
          <Curve pts={plain} series="lib-c2" width={2.4} />
          <Curve pts={prec} series="lib-c1" width={3.4} opacity={0.9} />
        </Clipped>
        <PlaneText at={[12.5, RECT_VP]} anchor="middle" offset={[0, -6]}>peak 2.5 V (precision)</PlaneText>
        <PlaneText at={[12.5, RECT_VP - 0.6]} anchor="middle" offset={[0, 17]}>peak 1.9 V (plain)</PlaneText>
        <PlaneText at={[dead, -0.6]} anchor="start" offset={[8, 0]}>0.643 ms</PlaneText>
        <PlaneText at={[dead, -0.6]} anchor="start" offset={[8, 14]}>dead zone</PlaneText>
        <PlaneText at={[half - dead, -1.8]} anchor="end" offset={[-6, 0]}>0.643 ms</PlaneText>
        <PlaneText at={[half - dead, -1.8]} anchor="end" offset={[-6, 14]}>dead zone</PlaneText>
      </Plane>
      <Key items={[{ role: 'c3', text: 'input 2.5 sin(2π·60 t)' }, { role: 'c2', text: 'plain rectifier' }, { role: 'c1', text: 'precision rectifier' }, { role: 'c3', text: 'shaded: dead zone', dashed: true }]} />
    </Fig>
  )
}

/* ───────────────────────── f11-3 ───────────────────────── */

/** Deterministic noisy crossing of a fixed threshold, and the chattering output of a bare comparator. */
function ChatterInset() {
  const n = 400
  const v = Array.from({ length: n + 1 }, (_, k) => {
    const t = k / n
    return 0.5 + 0.6 * (t - 0.5) + 0.07 * Math.sin(2 * Math.PI * 9 * t) + 0.05 * Math.sin(2 * Math.PI * 23 * t + 1)
  })
  const out = v.map((x) => (x > 0.5 ? 1 : 0))
  const X = (k: number) => 10 + (k / n) * 200
  const inPts = v.map((x, k) => `${X(k)},${60 - (x - 0.2) * 100}`).join(' ')
  const outPts: string[] = []
  out.forEach((o, k) => {
    const y = 104 - o * 22
    if (k > 0 && out[k - 1] !== o) outPts.push(`${X(k)},${104 - out[k - 1] * 22}`)
    outPts.push(`${X(k)},${y}`)
  })
  return (
    <svg viewBox="0 0 220 128" role="img" aria-label="Inset: a slow noisy input crossing the comparator threshold several times (thin line with a dashed threshold) and the comparator output chattering between high and low each time." className="mx-auto mt-3 block h-auto w-full select-none" style={{ maxWidth: 300, fontSize: 12 }}>
      <line x1={10} x2={210} y1={60 - (0.5 - 0.2) * 100} y2={60 - (0.5 - 0.2) * 100} strokeWidth={1.2} strokeDasharray="4 3" style={{ stroke: 'var(--color-ink-muted)' }} />
      <polyline points={inPts} fill="none" strokeWidth={1.6} style={{ stroke: 'var(--lib-c3)' }} />
      <polyline points={outPts.join(' ')} fill="none" strokeWidth={1.8} style={{ stroke: 'var(--lib-c1)' }} />
      <T x={10} y={14} anchor="start" size={12}>input and threshold</T>
      <T x={10} y={100} anchor="start" size={12}>output</T>
      <T x={110} y={124} size={12} bold>chatter</T>
    </svg>
  )
}

function F113() {
  const ref = comparatorRef()
  const th = schmittThreshold(20e3)
  const hyst = 2 * th
  const loop: Pt[][] = [
    [[-8, 13], [th, 13]],
    [[th, 13], [th, -13]],
    [[th, -13], [10, -13]],
    [[10, -13], [-th, -13]],
    [[-th, -13], [-th, 13]],
    [[-th, 13], [-8, 13]],
  ]
  const xt: AxisTick[] = [-8, -4, 0, 4, 8].map((v) => ({ v, label: mn(v) }))
  return (
    <Fig
      id="f11-3"
      number="11.3"
      title="A comparator switches at one threshold and a Schmitt trigger at two, so small noise cannot toggle it."
      note="Left: one threshold at 5.000 V, set by the resistor divider. Right: the threshold depends on the present output, +4.333 V for a rising input and −4.333 V for a falling input, so noise smaller than 8.667 V peak to peak cannot reverse a transition."
    >
      <PanelGrid>
        <Panel title="Comparator, threshold 5.000 V">
          <Plane bare clip={false} equal={false} x={[-8, 10]} y={[-1.5, 17]} aspect={0.85} maxHeight={340} label={`Comparator with open-collector output and pull-up: the output is 0 volts for input below ${fix(ref, 3)} volts and 15 volts above it, with a vertical jump at ${fix(ref, 3)} volts.`}>
            <Axes x={[-8, 10]} y={[-1.5, 17]} xTicks={xt} yTicks={[0, 5, 10, 15].map((v) => ({ v, label: String(v) }))} xLabel="v_in (V)" yLabel="v_out (V)" />
            <Clipped>
              <VLine x={ref} series="lib-ink" dotted />
              <Curve pts={[[-8, 0], [ref, 0], [ref, 15], [10, 15]]} series="lib-c1" width={3} />
            </Clipped>
            <PlaneText at={[ref, 8]} anchor="end" offset={[-6, 0]}>{`${fix(ref, 3)} V`}</PlaneText>
          </Plane>
          <ChatterInset />
        </Panel>
        <Panel title="Inverting Schmitt trigger, V_sat = 13 V">
          <Plane bare clip={false} equal={false} x={[-8, 10]} y={[-16, 16]} aspect={0.85} maxHeight={340} label={`Inverting Schmitt trigger, R1 20 kilohms, R2 10 kilohms, saturation 13 volts: a hysteresis loop. On a rising input the output is plus 13 volts until the input reaches plus ${fix(th, 3)} volts, where it drops to minus 13 volts. On a falling input the output stays at minus 13 volts until the input reaches minus ${fix(th, 3)} volts, where it rises to plus 13 volts. The hysteresis width is ${fix(hyst, 3)} volts.`}>
            <Axes x={[-8, 10]} y={[-16, 16]} xTicks={xt} yTicks={[-13, 0, 13].map((v) => ({ v, label: mn(v) }))} xLabel="v_in (V)" yLabel="v_out (V)" />
            <Clipped>
              <VLine x={th} series="lib-ink" dotted />
              <VLine x={-th} series="lib-ink" dotted />
              {loop.map((seg, k) => (
                <Curve key={k} pts={seg} series="lib-c2" width={3} />
              ))}
            </Clipped>
            <PlaneArrow a={[-1.5, 13]} b={[1.5, 13]} role="c2" />
            <PlaneArrow a={[1.5, -13]} b={[-1.5, -13]} role="c2" />
            <PlaneArrow a={[th, 3]} b={[th, -3]} role="c2" />
            <PlaneArrow a={[-th, -3]} b={[-th, 3]} role="c2" />
            <DoubleArrow a={[-th, 0]} b={[th, 0]} />
            <PlaneText at={[0, 0]} anchor="middle" offset={[0, -8]}>hysteresis 8.667 V</PlaneText>
            <PlaneText at={[th, 13]} anchor="start" offset={[6, 18]}>+4.333 V</PlaneText>
            <PlaneText at={[-th, -13]} anchor="end" offset={[-6, -8]}>−4.333 V</PlaneText>
          </Plane>
          <p className="mt-2 text-sm text-ink-muted">Top branch runs right (rising input), bottom branch runs left (falling input). R1 = 20 kΩ, R2 = 10 kΩ.</p>
        </Panel>
      </PanelGrid>
    </Fig>
  )
}

/* ───────────────────────── i11-1 ───────────────────────── */

function I111() {
  const [s, setS] = useState<NoiseState>(NOISE_DEFAULT)
  const set = <K extends keyof NoiseState>(k: K) => (v: NoiseState[K]) => setS((o) => ({ ...o, [k]: v }))
  const r = useMemo(() => noiseSimulate(s), [s])
  const step = 5
  const v: Pt[] = useMemo(() => r.t.filter((_, k) => k % step === 0).map((t, j) => [t, r.v[j * step]] as Pt), [r])
  const stepPts = (o: number[]): Pt[] => {
    const out: Pt[] = [[r.t[0], o[0]]]
    for (let k = 1; k < o.length; k++) if (o[k] !== o[k - 1]) out.push([r.t[k], o[k - 1]], [r.t[k], o[k]])
    out.push([1, o[o.length - 1]])
    return out
  }
  const yT = Math.max(6, Math.ceil(s.a + s.b) + 1)
  const xTicks = [0, 0.25, 0.5, 0.75, 1].map((x) => ({ v: x, label: String(x) }))
  const never = r.schTransitions === 0
  return (
    <Fig
      id="i11-1"
      number="11.4"
      kind="Interactive"
      title="Add noise to a slow signal and count how many times a comparator and a Schmitt trigger switch."
      note="The same noisy input drives both circuits for one second. The comparator's single threshold sits at 0 V; the Schmitt trigger's two thresholds are set by R1 and R2. Transitions are counted on the sampled output."
    >
      <ControlGrid>
        <NumFld label="Signal amplitude A" unit="V" value={s.a} min={0} max={10} step={0.1} onChange={set('a')} />
        <NumFld label="Noise amplitude B" unit="V" value={s.b} min={0} max={3} step={0.1} onChange={set('b')} />
        <NumFld label="Resistor R1" unit="kΩ" value={s.r1k} min={5} max={100} step={1} onChange={set('r1k')} />
      </ControlGrid>
      <div className="mt-3">
        <ResetButton onClick={() => setS(NOISE_DEFAULT)} />
      </div>
      <div className="mt-4 space-y-3">
        <Plane bare clip={false} equal={false} x={[0, 1]} y={[-yT, yT]} aspect={0.5} maxHeight={260} label={`Input v(t) for one second: a ${sig(s.a, 3)} volt, 1 hertz sine plus noise of amplitude ${sig(s.b, 3)} volts, with the comparator threshold at 0 volts and the Schmitt thresholds at plus and minus ${fix(r.threshold, 2)} volts.`}>
          <Axes x={[0, 1]} y={[-yT, yT]} xTicks={xTicks} yTicks={linTicks(-yT, yT, 4)} xLabel="t (s)" yLabel="v (V)" />
          <Clipped>
            <HLine y={0} series="lib-ink" dashed />
            <HLine y={r.threshold} series="lib-c2" dashed />
            <HLine y={-r.threshold} series="lib-c2" dashed />
            <Curve pts={v} series="lib-c3" width={1.4} />
          </Clipped>
        </Plane>
        <Plane bare clip={false} equal={false} x={[0, 1]} y={[-1.6, 1.6]} aspect={0.22} maxHeight={130} label={`Comparator output against time: ${r.compTransitions} transitions.`}>
          <Axes x={[0, 1]} y={[-1.6, 1.6]} xTicks={xTicks} yTicks={[{ v: -1, label: '−13' }, { v: 1, label: '+13' }]} yLabel="V" />
          <Clipped>
            <Curve pts={stepPts(r.comparator)} series="lib-c4" width={1.6} />
          </Clipped>
        </Plane>
        <Plane bare clip={false} equal={false} x={[0, 1]} y={[-1.6, 1.6]} aspect={0.22} maxHeight={130} label={`Schmitt trigger output against time: ${r.schTransitions} transitions.`}>
          <Axes x={[0, 1]} y={[-1.6, 1.6]} xTicks={xTicks} yTicks={[{ v: -1, label: '−13' }, { v: 1, label: '+13' }]} xLabel="t (s)" yLabel="V" />
          <Clipped>
            <Curve pts={stepPts(r.schmitt)} series="lib-c1" width={2} />
          </Clipped>
        </Plane>
      </div>
      <Key items={[{ role: 'c3', text: 'input v(t)' }, { role: 'muted', text: 'comparator threshold 0 V', dashed: true }, { role: 'c2', text: 'Schmitt thresholds', dashed: true }, { role: 'c4', text: 'comparator output' }, { role: 'c1', text: 'Schmitt output' }]} />
      <StatGrid cols={3} className="mt-4">
        <Stat label="Feedback fraction β" value={fix(r.beta, 3)} />
        <Stat label="Schmitt thresholds ±β V_sat" value={`±${fix(r.threshold, 2)} V`} />
        <Stat label="Hysteresis width 2β V_sat" value={`${fix(r.width, 2)} V`} />
        <Stat label="Comparator transitions" value={String(r.compTransitions)} />
        <Stat label="Schmitt transitions" value={String(r.schTransitions)} />
      </StatGrid>
      {never ? (
        <p className="mt-2 text-sm text-accent" role="status" aria-live="polite">
          signal never reaches the threshold: the Schmitt trigger does not switch
        </p>
      ) : null}
    </Fig>
  )
}

/* ───────────────────────── f11-4 ───────────────────────── */

function F114() {
  const tau = relaxTau()
  const t1 = relaxHalf() * 1e3
  const T = 2 * t1
  const th = RELAX.beta * V_SAT
  const vc = useMemo(() => sampleFn((ms) => relaxState(ms * 1e-3).vc, 0, 3, 600), [])
  const out = useMemo<Pt[]>(() => {
    const pts: Pt[] = [[0, V_SAT]]
    for (let k = 1; k * t1 < 3; k++) {
      const hi = k % 2 === 0
      pts.push([k * t1, hi ? -V_SAT : V_SAT], [k * t1, hi ? V_SAT : -V_SAT])
    }
    const last = Math.floor(3 / t1)
    pts.push([3, last % 2 === 0 ? V_SAT : -V_SAT])
    return pts
  }, [t1])
  const edges = [1, 2, 3, 4, 5].map((k) => k * t1).filter((t) => t < 3)
  const xt = stepTicks(3, 0.5)
  return (
    <Fig
      id="f11-4"
      number="11.5"
      title="In the relaxation oscillator the capacitor ramps exponentially between the two thresholds while the output flips at each threshold crossing."
      note="The capacitor is always heading toward the present output level (+13 V or −13 V) but is turned around at ±4.333 V, a third of the way, so it uses only the central part of each exponential."
    >
      <div className="space-y-3">
        <Plane bare clip={false} equal={false} x={[0, 3]} y={[-14, 14]} aspect={0.6} maxHeight={320} label={`Capacitor voltage against time from 0 to 3 milliseconds for beta one third, V sat 13 volts, R3 7.5 kilohms, C 0.1 microfarads (time constant ${fix(tau * 1e6, 0)} microseconds): exponential ramps between minus and plus ${fix(th, 3)} volts. The first turnaround is at t1 equal to ${fix(t1 * 1e3, 1)} microseconds and the period is ${fix(T * 1e3, 1)} microseconds.`}>
          <Axes x={[0, 3]} y={[-14, 14]} xTicks={xt} yTicks={[-13, -4.333, 0, 4.333, 13].map((v) => ({ v, label: v === 0 ? '0' : mn(Number(v.toFixed(3))) }))} xLabel="t (ms)" yLabel="v_C (V)" />
          <Clipped>
            <HLine y={V_SAT} series="lib-c3" dashed />
            <HLine y={-V_SAT} series="lib-c3" dashed />
            <HLine y={th} series="lib-c2" dashed />
            <HLine y={-th} series="lib-c2" dashed />
            {edges.map((t) => (
              <VLine key={t} x={t} series="lib-ink" dotted />
            ))}
            <Curve pts={vc} series="lib-c1" width={2.8} />
          </Clipped>
          <DoubleArrow a={[0, -10.5]} b={[t1, -10.5]} />
          <PlaneText at={[t1, -10.5]} anchor="start" offset={[8, 16]}>{`t1 = ${fix(t1 * 1e3, 1)} µs`}</PlaneText>
        </Plane>
        <Plane bare clip={false} equal={false} x={[0, 3]} y={[-16, 16]} aspect={0.35} maxHeight={200} label="Output against time: a square wave switching between plus and minus 13 volts at the turnaround times 519.9, 1039.7 and 1559.6 microseconds, and so on.">
          <Axes x={[0, 3]} y={[-16, 16]} xTicks={xt} yTicks={[-13, 0, 13].map((v) => ({ v, label: v === 0 ? '0' : mn(v) }))} xLabel="t (ms)" yLabel="v_out (V)" />
          <Clipped>
            <HLine y={V_SAT} series="lib-c3" dashed />
            <HLine y={-V_SAT} series="lib-c3" dashed />
            {edges.map((t) => (
              <VLine key={t} x={t} series="lib-ink" dotted />
            ))}
            <Curve pts={out} series="lib-c4" width={2.8} />
          </Clipped>
          <DoubleArrow a={[t1, 0]} b={[3 * t1, 0]} />
          <PlaneText at={[2 * t1, 0]} anchor="middle" offset={[0, -8]}>{`T = ${fix(T * 1e3, 1)} µs`}</PlaneText>
        </Plane>
      </div>
      <Key items={[{ role: 'c1', text: 'capacitor voltage v_C' }, { role: 'c2', text: '±β V_sat = ±4.333 V', dashed: true }, { role: 'c3', text: '±V_sat = ±13 V', dashed: true }, { role: 'c4', text: 'output' }]} />
      <p className="mt-2 text-sm text-ink-muted">f = {fix(1e3 / (T * 1e3) * 1e3, 1)} Hz, τ = R3 C = 750 µs, β = 1/3.</p>
    </Fig>
  )
}

/* ───────────────────────── f11-5 ───────────────────────── */

function F115() {
  const p = F115_P
  const r = astableResult(p)
  const { t5, t10 } = astablePowerUp(p)
  const us = 1e6
  const tEnd = t10 + 2 * r.t
  const vc = useMemo(() => sampleFn((u) => astableFromPowerUp(u * 1e-6, p).vc, 0, tEnd * us, 700), [tEnd]) // eslint-disable-line react-hooks/exhaustive-deps
  const tick = 1.5
  // event times (µs)
  const dischargeStarts: number[] = [t10 * us]
  const chargeStarts: number[] = []
  for (let k = 0; k < 2; k++) {
    chargeStarts.push(dischargeStarts[k] + r.tL * us)
    dischargeStarts.push(chargeStarts[k] + r.tH * us)
  }
  const S: Pt[] = [[0, 1], [t5 * us, 1], [t5 * us, 0]]
  chargeStarts.forEach((t) => S.push([t - tick, 0], [t - tick, 1], [t, 1], [t, 0]))
  S.push([tEnd * us, 0])
  const R: Pt[] = [[0, 0]]
  dischargeStarts.forEach((t) => {
    if (t < tEnd * us) R.push([t - tick, 0], [t - tick, 1], [t, 1], [t, 0])
  })
  R.push([tEnd * us, 0])
  const O: Pt[] = [[0, 1]]
  const edgesO = [...dischargeStarts, ...chargeStarts].filter((t) => t < tEnd * us).sort((a, b) => a - b)
  let hi = true
  edgesO.forEach((t) => {
    O.push([t, hi ? 1 : 0])
    hi = !hi
    O.push([t, hi ? 1 : 0])
  })
  O.push([tEnd * us, hi ? 1 : 0])
  const strip = (pts: Pt[], row: number): Pt[] => pts.map(([x, y]) => [x, y * 0.7 + row] as Pt)
  const tmax = tEnd * us
  const step = niceStepFor(tmax, 6)
  return (
    <Fig
      id="f11-5"
      number="11.6"
      title="Inside the 555: a three-resistor divider, two comparators and a flip-flop, shown beside one full cycle of the capacitor voltage."
      note="The states S, R, Q are those of the course's 555 state sheet. Between the two thresholds both S and R are low and the flip-flop keeps its previous state."
    >
      <PanelGrid>
        <Panel title="Block diagram">
          <Block555 />
          <ul className="mt-2 list-none space-y-0.5 text-sm text-ink-muted" aria-label="Pin names">
            <li>1 ground · 2 trigger · 3 output (inverse of Q) · 4 reset</li>
            <li>5 control voltage (the 2/3 tap) · 6 threshold · 7 discharge · 8 V_CC</li>
            <li>A resets the flip-flop (R), B sets it (S).</li>
          </ul>
        </Panel>
        <Panel title="Capacitor voltage, V_CC = 15 V, R_A = 5.1 kΩ, R_B = 4.7 kΩ, C = 10 nF">
          <Plane bare clip={false} equal={false} x={[0, tmax]} y={[0, 16]} aspect={0.75} maxHeight={320} label={`Capacitor voltage against time in microseconds from power-up, then two full periods: charge from 5 volts to 10 volts in ${fix(r.tH * us, 1)} microseconds and discharge from 10 volts to 5 volts in ${fix(r.tL * us, 1)} microseconds, with the thresholds 5 and 10 volts dashed.`}>
            <Axes x={[0, tmax]} y={[0, 16]} xTicks={stepTicks(tmax, step)} yTicks={[0, 5, 10, 15].map((v) => ({ v, label: String(v) }))} xLabel="t (µs)" yLabel="v_C (V)" />
            <Clipped>
              <HLine y={5} series="lib-c2" dashed />
              <HLine y={10} series="lib-c2" dashed />
              <Curve pts={vc} series="lib-c1" width={2.8} />
            </Clipped>
            <PlaneText at={[t5 * us / 2, 15.6]} anchor="middle" offset={[0, 0]}>a</PlaneText>
            <PlaneText at={[(t10 * us + dischargeStarts[1]) / 2 - 0, 15.6]} anchor="middle" offset={[0, 0]}>d</PlaneText>
            <PlaneText at={[(dischargeStarts[1] + r.tL * us + chargeStarts[1]) / 2 + 0, 15.6]} anchor="middle" offset={[0, 0]}>b</PlaneText>
          </Plane>
          <Plane bare clip={false} equal={false} x={[0, tmax]} y={[-0.2, 3.9]} aspect={0.5} maxHeight={200} label="Three aligned strips under the capacitor voltage: S is high only at power-up and as a brief tick when the capacitor reaches 5 volts; R is a brief tick each time the capacitor reaches 10 volts; the output at pin 3 is high during charging and low during discharge.">
            <Axes x={[0, tmax]} y={[-0.2, 3.9]} xTicks={stepTicks(tmax, step)} yTicks={[{ v: 0.35, label: 'out' }, { v: 1.55, label: 'R' }, { v: 2.75, label: 'S' }]} xLabel="t (µs)" />
            <Clipped>
              <Curve pts={strip(S, 2.4)} series="lib-c3" width={2.2} />
              <Curve pts={strip(R, 1.2)} series="lib-c4" width={2.2} />
              <Curve pts={strip(O, 0)} series="lib-c1" width={2.2} />
            </Clipped>
          </Plane>
          <ul className="mt-2 list-none space-y-1 text-sm text-ink-muted" aria-label="States of the course table">
            <li><span className="font-semibold text-ink">a</span> power-up, v_C below 5 V: S HI, R LO, Q LO, discharge off, output high</li>
            <li><span className="font-semibold text-ink">b</span> rising, 5 V to 10 V: S LO, R LO, Q previous (LO), output high</li>
            <li><span className="font-semibold text-ink">c</span> at 10 V: R HI (a brief tick), Q HI, discharge on, output low</li>
            <li><span className="font-semibold text-ink">d</span> falling, 10 V to 5 V: S LO, R LO, Q previous (HI), output low</li>
            <li><span className="font-semibold text-ink">e</span> at 5 V: S HI (a brief tick), Q LO, discharge off, output high</li>
          </ul>
        </Panel>
      </PanelGrid>
      <Key items={[{ role: 'c1', text: 'v_C and output pin 3' }, { role: 'c2', text: '1/3 and 2/3 V_CC', dashed: true }, { role: 'c3', text: 'S' }, { role: 'c4', text: 'R' }]} />
      <p className="mt-2 text-sm text-ink-muted">The S and R ticks are drawn 1.5 µs wide so that they can be seen; in the ideal model they last an instant.</p>
    </Fig>
  )
}
const F115_P: Astable = F115_CFG

/* ───────────────────────── i11-2 ───────────────────────── */

const timeText = (s: number, n = 3): string => (s < 1e-3 ? `${sig(s * 1e6, n)} µs` : s < 1 ? `${sig(s * 1e3, n)} ms` : `${sig(s, n)} s`)
const freqText = (f: number): string => (f >= ASTABLE_F_MAX ? 'above the range of the model' : f >= 1e3 ? `${sig(f / 1e3, 3)} kHz` : `${sig(f, 3)} Hz`)
const R_NOTE = 'value limited to 1 kΩ–100 kΩ (timing resistors below 1 kΩ are not used with a real 555)'

function I112() {
  const [s, setS] = useState<Astable>(ASTABLE_DEFAULT)
  const set = <K extends keyof Astable>(k: K) => (v: Astable[K]) => setS((o) => ({ ...o, [k]: v }))
  const r = astableResult(s)
  const periods = 5
  const tmax = r.t * periods
  const ts = tmax < 1e-3 ? { k: 1e6, unit: 'µs' } : { k: 1e3, unit: 'ms' }
  const { vc, out } = useMemo(() => {
    const vcPts: Pt[] = []
    const outPts: Pt[] = []
    const n = 90
    for (let k = 0; k < periods; k++) {
      const t0 = k * r.t
      for (let j = 0; j <= n; j++) {
        const t = t0 + (j / n) * r.tH * 0.99999
        vcPts.push([t * ts.k, astableState(t, s).vc])
      }
      for (let j = 0; j <= n; j++) {
        const t = t0 + r.tH + (j / n) * r.tL * 0.99999
        vcPts.push([t * ts.k, astableState(t, s).vc])
      }
      outPts.push([t0 * ts.k, s.vcc], [(t0 + r.tH) * ts.k, s.vcc], [(t0 + r.tH) * ts.k, 0], [(t0 + r.t) * ts.k, 0])
      if (k < periods - 1) outPts.push([(t0 + r.t) * ts.k, s.vcc])
    }
    return { vc: vcPts, out: outPts }
  }, [s, r.t, r.tH, r.tL, ts.k])
  const tdisp = tmax * ts.k
  const step = niceStepFor(tdisp, 5)
  const yTop = Math.ceil(s.vcc * 1.08)
  return (
    <Fig
      id="i11-2"
      number="11.7"
      kind="Interactive"
      title="Change the resistors, capacitor and supply of a 555 astable and watch the waveform, frequency and duty cycle."
      note="The model is ideal: thresholds at exactly one third and two thirds of the supply, a perfect discharge transistor and an instantaneous output. Real chips differ slightly, which is why the laboratory frequency moves a little with the supply."
    >
      <ControlGrid>
        <NumFld label="R_A" unit="kΩ" value={s.ra / 1e3} min={1} max={100} log logStep={0.02} outsideMessage={R_NOTE} invalidMessage="enter a resistance from 1 kΩ to 100 kΩ" onChange={(v) => set('ra')(v * 1e3)} />
        <NumFld label="R_B" unit="kΩ" value={s.rb / 1e3} min={1} max={100} log logStep={0.02} outsideMessage={R_NOTE} invalidMessage="enter a resistance from 1 kΩ to 100 kΩ" onChange={(v) => set('rb')(v * 1e3)} />
        <NumFld label="C" unit="nF" value={s.c * 1e9} min={1} max={1000} log logStep={0.02} outsideMessage="value limited to 1 nF–1 µF" onChange={(v) => set('c')(v * 1e-9)} />
        <NumFld label="Supply V_CC" unit="V" value={s.vcc} min={5} max={15} step={0.5} outsideMessage="value limited to 5 V–15 V" onChange={set('vcc')} />
      </ControlGrid>
      <div className="mt-3 flex flex-wrap items-center gap-4">
        <Check label="Diode across R_B" checked={s.diode} onChange={set('diode')} />
        <ResetButton onClick={() => setS(ASTABLE_DEFAULT)} />
      </div>
      <div className="mt-4 space-y-3">
        <Plane bare clip={false} equal={false} x={[0, tdisp]} y={[0, yTop]} aspect={0.55} maxHeight={280} label={`Capacitor voltage over five periods: it charges from ${fix(r.vLow, 2)} volts to ${fix(r.vHigh, 2)} volts in ${timeText(r.tH)} and discharges back in ${timeText(r.tL)}, period ${timeText(r.t)}.`}>
          <Axes x={[0, tdisp]} y={[0, yTop]} xTicks={stepTicks(tdisp, step)} yTicks={linTicks(0, yTop, 4)} xLabel={`t (${ts.unit})`} yLabel="v_C (V)" />
          <Clipped>
            <HLine y={r.vLow} series="lib-c2" dashed />
            <HLine y={r.vHigh} series="lib-c2" dashed />
            <Curve pts={vc} series="lib-c1" width={2.6} />
          </Clipped>
        </Plane>
        <Plane bare clip={false} equal={false} x={[0, tdisp]} y={[-0.15 * yTop, yTop * 1.1]} aspect={0.3} maxHeight={170} label={`Output pin 3 over the same five periods: ${fix(s.vcc, 1)} volts while charging and 0 volts while discharging; duty cycle ${fix(r.duty, 3)}.`}>
          <Axes x={[0, tdisp]} y={[-0.15 * yTop, yTop * 1.1]} xTicks={stepTicks(tdisp, step)} yTicks={[{ v: 0, label: '0' }, { v: s.vcc, label: String(s.vcc) }]} xLabel={`t (${ts.unit})`} yLabel="v_out (V)" />
          <Clipped>
            <Curve pts={out} series="lib-c4" width={2.4} />
          </Clipped>
        </Plane>
      </div>
      <Key items={[{ role: 'c1', text: 'capacitor voltage' }, { role: 'c2', text: 'thresholds V_CC/3 and 2V_CC/3', dashed: true }, { role: 'c4', text: 'output' }]} />
      <StatGrid cols={3} className="mt-4">
        <Stat label="t_H (output high)" value={timeText(r.tH)} />
        <Stat label="t_L (output low)" value={timeText(r.tL)} />
        <Stat label="Period T" value={timeText(r.t, 4)} />
        <Stat label="Frequency f" value={freqText(r.f)} />
        <Stat label="Duty cycle D = t_H / T" value={fix(r.duty, 3)} />
        <Stat label="Thresholds V_low, V_high" value={`${fix(r.vLow, 2)} V, ${fix(r.vHigh, 2)} V`} />
      </StatGrid>
      {r.duty <= 0.5 + 1e-9 && s.diode ? <p className="mt-2 text-sm text-ink-muted">With the diode the high time is ln 2 R_A C (diode drop ignored; beyond the course), so D can fall below 0.5 only if R_A is smaller than R_B.</p> : null}
      {!s.diode ? <p className="mt-2 text-sm text-ink-muted">Without the diode the duty cycle of the basic circuit cannot go below 0.5.</p> : null}
      {r.beyondRange ? (
        <p className="mt-2 text-sm text-accent" role="status" aria-live="polite">
          above the range of the model
        </p>
      ) : null}
    </Fig>
  )
}

/* ───────────────────────── f11-6 ───────────────────────── */

function F116() {
  const Tp = sawPeriod() * 1e6
  const tr = sawRampTime() * 1e6
  const ts = sawResetTime() * 1e6
  const wave = useMemo(() => {
    const pts: Pt[] = []
    for (let k = 0; k < 3; k++) {
      const t0 = k * Tp
      pts.push([t0, 5], [t0 + tr, 10])
      for (let j = 1; j <= 24; j++) {
        const u = (j / 24) * ts
        pts.push([t0 + tr + u, 10 * Math.exp(-u / (SAW.rd * SAW.c * 1e6))])
      }
    }
    return pts
  }, [Tp, tr, ts])
  const inset = useMemo(() => sampleFn((u) => sawVoltage(u * 1e-6), 99, 101, 400), [])
  return (
    <Fig
      id="f11-6"
      number="11.8"
      title="A constant current charges the capacitor in a straight line; the 555 discharges it quickly whenever it reaches two thirds of the supply."
      note="The ramp rises by V_CC/3 = 5 V at I/C = 50.35 V per millisecond. The resistor R_d is in the discharge path only, so the charging current flows entirely into the capacitor."
    >
      <PanelGrid>
        <Panel title="Capacitor voltage, three periods">
          <Plane bare clip={false} equal={false} x={[0, 300]} y={[0, 16]} aspect={0.7} maxHeight={320} label={`Capacitor voltage against time from 0 to 300 microseconds: three sawtooth periods of 100 microseconds, each a linear ramp from 5 volts to 10 volts in ${fix(tr, 3)} microseconds followed by an exponential reset in ${fix(ts, 3)} microseconds; the frequency is 10 kilohertz.`}>
            <Axes x={[0, 300]} y={[0, 16]} xTicks={stepTicks(300, 50)} yTicks={[0, 5, 10, 15].map((v) => ({ v, label: String(v) }))} xLabel="t (µs)" yLabel="v_C (V)" />
            <Clipped>
              <HLine y={5} series="lib-c2" dashed />
              <HLine y={10} series="lib-c2" dashed />
              <Curve pts={wave} series="lib-c1" width={2.8} />
            </Clipped>
          </Plane>
          <p className="mt-2 text-sm text-ink-muted">V_CC = 15 V, C = 1 nF, I = 50.35 µA, R_d = 1 kΩ. Period 100 µs, f = 10 kHz.</p>
        </Panel>
        <Panel title="Circuit, and the reset enlarged (99 to 101 µs)">
          <RampCircuit />
          <div className="mt-3">
            <Plane bare clip={false} equal={false} x={[99, 101]} y={[4, 11]} aspect={0.6} maxHeight={240} label={`The reset enlarged between 99 and 101 microseconds: the capacitor voltage reaches 10 volts at ${fix(tr, 3)} microseconds and falls exponentially to 5 volts in ${fix(ts, 3)} microseconds, which is 0.69 per cent of the period, then the ramp starts again.`}>
              <Axes x={[99, 101]} y={[4, 11]} xTicks={[99, 99.5, 100, 100.5, 101].map((v) => ({ v, label: String(v) }))} yTicks={[5, 7.5, 10].map((v) => ({ v, label: String(v) }))} xLabel="t (µs)" yLabel="v_C (V)" />
              <Clipped>
                <HLine y={5} series="lib-c2" dashed />
                <HLine y={10} series="lib-c2" dashed />
                <Curve pts={inset} series="lib-c1" width={2.8} />
              </Clipped>
              <PlaneText at={[100, 7.5]} anchor="start" offset={[10, 0]}>reset 0.693 µs</PlaneText>
              <PlaneText at={[100, 7.5]} anchor="start" offset={[10, 15]}>= 0.69 % of T</PlaneText>
            </Plane>
          </div>
        </Panel>
      </PanelGrid>
    </Fig>
  )
}

/* ───────────────────────── f11-7 ───────────────────────── */

const VCO_PTS: number[] = [0, 5, 7.5, 10, 13.48, 14.85]

function F117() {
  const lg = (f: number) => L(f)
  const curve = useMemo(() => sampleFn((v) => lg(vcoFrequency(v)), 0, 14.99, 400), [])
  const pts: Pt[] = VCO_PTS.map((v) => [v, lg(vcoFrequency(v))])
  const ticks: AxisTick[] = [
    { v: L(100), label: '100' },
    { v: 3, label: '1k' },
    { v: 4, label: '10k' },
  ]
  const ylo = L(50)
  const yhi = L(20000)
  const minor = [2, 3, 4, 5, 6, 7, 8, 9].flatMap((m) => [2, 3, 4].map((d) => L(m * 10 ** d))).filter((v) => v > ylo && v < yhi && !ticks.some((t) => Math.abs(t.v - v) < 1e-9))
  return (
    <Fig
      id="f11-7"
      number="11.9"
      title="The frequency of the voltage-controlled sawtooth falls linearly from about 9.8 kHz to 100 Hz as the control voltage rises toward 15 V."
      note="The dots are computed from the model of Worked example 11.12, including the small correction for the reset time and the base-current factor 100/101."
    >
      <PanelGrid>
        <Panel title="Frequency against control voltage">
          <Plane bare clip={false} equal={false} x={[0, 15]} y={[ylo, yhi]} aspect={0.9} maxHeight={420} label={`Frequency of the voltage-controlled sawtooth in hertz on a logarithmic axis from 50 hertz to 20 kilohertz against V in from 0 to 15 volts: ${VCO_PTS.map((v) => `${fix(v, 2)} volts, ${fix(vcoFrequency(v), 1)} hertz`).join('; ')}. The curve bends sharply downward near 15 volts, where the model gives exactly zero frequency.`}>
            <Axes x={[0, 15]} y={[ylo, yhi]} xTicks={[0, 3, 6, 9, 12, 15].map((v) => ({ v, label: String(v) }))} yTicks={ticks} yGrid={minor} xLabel="V_IN (V)" yLabel="f (Hz)" />
            <Clipped>
              <HLine y={3} series="lib-c2" dashed />
              <VLine x={15} series="lib-ink" dotted />
              <Curve pts={curve} series="lib-c1" width={2.8} />
            </Clipped>
            <Marks pts={pts} series="lib-c1" r={4.5} titles={VCO_PTS.map((v) => `${v} V: ${fix(vcoFrequency(v), 1)} Hz`)} />
            {VCO_PTS.map((v, k) => (
              <PlaneText key={v} at={[v, lg(vcoFrequency(v))]} anchor={k === VCO_PTS.length - 1 ? 'end' : 'start'} offset={k === VCO_PTS.length - 1 ? [-8, -8] : [6, -9]}>{fix(vcoFrequency(v), v === 14.85 ? 1 : 0)}</PlaneText>
            ))}
            <PlaneText at={[0, 3]} anchor="start" offset={[6, 16]} series="lib-c2">1 kHz at 13.48 V</PlaneText>
            <PlaneText at={[15, yhi]} anchor="end" offset={[-6, 16]}>I_C = 0, f = 0 at 15 V</PlaneText>
          </Plane>
          <p className="mt-2 text-sm text-ink-muted">f(V) = 1 / (C ΔV / I_C + R_d C ln 2) with I_C = (100/101)(15 − V)/300 kΩ, so the model gives f = 0 exactly at V_IN = 15 V.</p>
        </Panel>
        <Panel title="Voltage-controlled current source">
          <VccsCircuit reLabel="300 kΩ" load="capacitor" />
          <p className="mt-2 text-sm text-ink-muted">C = 1 nF, ΔV = 5 V, R_d = 1 kΩ in the reset path.</p>
        </Panel>
      </PanelGrid>
    </Fig>
  )
}

export function Ch11Visual({ id }: { id: string }) {
  switch (id) {
    case 'f11-1':
      return <F111 />
    case 'f11-2':
      return <F112 />
    case 'f11-3':
      return <F113 />
    case 'i11-1':
      return <I111 />
    case 'f11-4':
      return <F114 />
    case 'f11-5':
      return <F115 />
    case 'i11-2':
      return <I112 />
    case 'f11-6':
      return <F116 />
    case 'f11-7':
      return <F117 />
    default:
      return null
  }
}

