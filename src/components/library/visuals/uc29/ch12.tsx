import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid } from '@/components/long-form/chart-kit'
import { Arrow, Plane, PlaneText, PolyLine, Poly, usePlane } from '@/components/library/viz-kit'
import { Curve, HLine, VLine, sampleFn, type Pt as XY } from '@/components/library/plot-kit'
import { LogField } from '@/components/library/visuals/uc05/fields'
import { Arr, Fig, Frame, Key, PDot, Panel, PanelGrid, Reading, T, Table, Wire } from './shared'
import { Axes, type AxisTick } from './axes'
import { Fld } from './controls'
import { sig } from './fmt'
import { decadeTicks, fix, grouped, linTicks, minorDecades, piTicks, timeScale } from './plotutil'
import {
  DAC_STEP,
  F121,
  F_AMP,
  F_LPF,
  NEUTRAL_GAMMA,
  SCHMITT,
  ampMag,
  ampPhase,
  arcContinuation,
  bitVolts,
  comparatorOut,
  countTransitions,
  dB,
  dacVoltage,
  f121Curve,
  f121RailTime,
  flipTime,
  invT,
  levelAt,
  lpfMag,
  lpfPhase,
  relax,
  relaxVc,
  schmittInput,
  type Relax,
} from './math-ch12'

const lg = Math.log10

/* ───────────────────────── f12-1 : stable, unstable, neutral ───────────────────────── */

function BallIcon({ kind }: { kind: 'well' | 'hill' | 'table' }) {
  const stroke = { stroke: 'var(--color-ink)' }
  return (
    <svg width="34" height="22" viewBox="0 0 34 22" aria-hidden="true" className="shrink-0">
      {kind === 'well' ? (
        <>
          <path d="M2,6 Q17,26 32,6" fill="none" strokeWidth="1.8" style={stroke} />
          <circle cx="17" cy="14" r="3.2" style={{ fill: 'var(--color-ink)' }} />
        </>
      ) : kind === 'hill' ? (
        <>
          <path d="M2,18 Q17,-6 32,18" fill="none" strokeWidth="1.8" style={stroke} />
          <circle cx="17" cy="5.5" r="3.2" style={{ fill: 'var(--color-ink)' }} />
        </>
      ) : (
        <>
          <line x1="2" x2="32" y1="14" y2="14" strokeWidth="1.8" style={stroke} />
          <circle cx="17" cy="10.5" r="3.2" style={{ fill: 'var(--color-ink)' }} />
        </>
      )}
    </svg>
  )
}

function CaseKey({ items }: { items: { icon: 'well' | 'hill' | 'table'; series: string; text: ReactNode }[] }) {
  return (
    <ul className="mt-3 space-y-1.5 text-sm text-ink-muted" aria-label="Legend">
      {items.map((it, k) => (
        <li key={k} className="flex items-center gap-2">
          <BallIcon kind={it.icon} />
          <svg width="22" height="10" aria-hidden="true" className="shrink-0">
            <line x1="1" x2="21" y1="5" y2="5" strokeWidth="3" style={{ stroke: `var(--${it.series})` }} />
          </svg>
          <span>{it.text}</span>
        </li>
      ))}
    </ul>
  )
}

function F121Fig() {
  const tr = f121RailTime(0.6)
  const X: [number, number] = [0, 12]
  const xT: AxisTick[] = [0, 2, 4, 6, 8, 10, 12].map((v) => ({ v, label: String(v) }))
  const unstable: XY[] = [...sampleFn((t) => Math.min(f121Curve(0.6, t), 12000), 0, tr, 120), [tr, 12000], [12, 12000]]
  const Tstable = 1e6 / invT(F121.A, F121.RC, F121.gm, 0.4)
  const Tuns = 1e6 / invT(F121.A, F121.RC, F121.gm, 0.6)
  return (
    <Fig
      id="f12-1"
      number="12.1"
      title="A disturbance of the same size decays, grows or stays put depending on the sign of γ⁻ − γ⁺."
      note="The output disturbance v_O(t) after a 1 mV kick, for three values of the positive-feedback fraction with γ⁻ = 0.5. The stable case fades in about a microsecond; the unstable case is limited only by the supply rail. The ball icons are the lecture's picture of the same three cases."
    >
      <PanelGrid>
        <Panel title="Stable and neutral (mV)">
          <Plane bare clip={false} x={X} y={[-1, 14]} equal={false} aspect={0.8} maxHeight={340} label="Output disturbance in millivolts against time from 0 to 12 microseconds. The stable curve (γ⁺ = 0.4, T = +0.9999 μs, blue) decays from 1 mV to nearly zero in about 3 μs. The neutral curve (γ⁺ = γ⁻ + 1/A, 1/T = 0, green) stays at 1 mV.">
            <Axes x={X} y={[-1, 14]} xTicks={xT} yTicks={[0, 2, 4, 6, 8, 10, 12, 14].map((v) => ({ v, label: String(v) }))} xLabel="t (μs)" yLabel="v_O (mV)" />
            <Curve pts={sampleFn((t) => f121Curve(0.4, t), 0, 12, 240)} series="lib-c1" width={3} />
            <Curve pts={sampleFn((t) => f121Curve(NEUTRAL_GAMMA, t), 0, 12, 4)} series="lib-c3" width={3} />
            <PlaneText at={[12, 1]} anchor="end" series="lib-c3" offset={[-4, -8]}>1/T = 0</PlaneText>
          </Plane>
        </Panel>
        <Panel title="Unstable (V, rail-limited)">
          <Plane bare clip={false} x={X} y={[0, 14]} equal={false} aspect={0.8} maxHeight={340} label="Output disturbance in volts against time from 0 to 12 microseconds for γ⁺ = 0.6 (T = −1.0001 μs, orange): 1 mV grows exponentially and reaches the +12 V rail at 9.39 μs, then stays at the rail (dashed red line).">
            <Axes x={X} y={[0, 14]} xTicks={xT} yTicks={[0, 4, 8, 12].map((v) => ({ v, label: String(v) }))} xLabel="t (μs)" yLabel="v_O (V)" />
            <HLine y={12} series="lib-c4" from={0} to={12} />
            <PlaneText at={[0, 12]} anchor="start" series="lib-c4" offset={[4, -6]}>+12 V rail</PlaneText>
            <Curve pts={unstable.map(([t, v]) => [t, v / 1000] as XY)} series="lib-c2" width={3} />
            <PDot at={[tr, 12]} series="lib-c4" r={5.5} label="9.39 μs" offset={[-8, 20]} anchor="end" />
          </Plane>
        </Panel>
      </PanelGrid>
      <CaseKey
        items={[
          { icon: 'well', series: 'lib-c1', text: `γ⁺ = 0.4: T = +${fix(Tstable, 2)} μs, stable` },
          { icon: 'hill', series: 'lib-c2', text: `γ⁺ = 0.6: T = ${fix(Tuns, 2)} μs, unstable` },
          { icon: 'table', series: 'lib-c3', text: 'γ⁺ = γ⁻ + 1/A: T → ∞, neutral' },
        ]}
      />
      <Reading items={['Here 1/T = (1 + A(γ⁻ − γ⁺))/RC with A = 10⁵, RC = 10 ms. The exactly neutral value is γ⁺ = γ⁻ + 1/A = 0.50001.']} />
    </Fig>
  )
}

/* ───────────────────────── f12-2 : comparator ───────────────────────── */

function F122Fig() {
  const VS = 12
  const A = 1e5
  const W: [number, number] = [0, 4 * Math.PI]
  const zeros = [0, 1, 2, 3, 4].map((k) => k * Math.PI)
  const sq: XY[] = [[0, -VS], [Math.PI, -VS], [Math.PI, VS], [2 * Math.PI, VS], [2 * Math.PI, -VS], [3 * Math.PI, -VS], [3 * Math.PI, VS], [4 * Math.PI, VS]]
  const yT: AxisTick[] = [-15, -10, -5, 0, 5, 10, 15].map((v) => ({ v, label: v === 0 ? '0' : fix(v, 0) }))
  const inset: XY[] = [[-0.15, comparatorOut(-0.15e-3, VS, A)], [-0.12, VS], [0.12, -VS], [0.15, comparatorOut(0.15e-3, VS, A)]]
  return (
    <Fig
      id="f12-2"
      number="12.2"
      title="The comparator: a step-shaped transfer curve and the square wave it makes from a sinusoid."
      note="Left: the comparator's output against its input; the step happens within ±0.12 mV of zero. Right: a sinusoid in, a square wave out, switching exactly when the input crosses zero. This is a one-bit analog-to-digital conversion."
    >
      <PanelGrid>
        <Panel title="Transfer curve">
          <Plane bare clip={false} x={[-3, 3]} y={[-15, 15]} equal={false} aspect={1} maxHeight={400} label="Comparator transfer curve: output +12 V for negative input, −12 V for positive input, with a vertical step at v_IN = 0 (the sloped part is only ±0.12 millivolts wide). Axes: input from −3 to 3 volts, output from −15 to 15 volts.">
            <Axes x={[-3, 3]} y={[-15, 15]} xTicks={[-3, -2, -1, 0, 1, 2, 3].map((v) => ({ v, label: v === 0 ? '0' : fix(v, 0) }))} yTicks={yT} xLabel="v_IN (V)" yLabel="v_O (V)" />
            <HLine y={VS} series="lib-c4" from={-3} to={3} />
            <HLine y={-VS} series="lib-c4" from={-3} to={3} />
            <Curve pts={[[-3, VS], [0, VS], [0, -VS], [3, -VS]]} series="lib-c1" width={3} />
          </Plane>
        </Panel>
        <Panel title="Inset: the step magnified ×10⁵ (v_IN in mV)">
          <Plane bare clip={false} x={[-0.15, 0.15]} y={[-15, 15]} equal={false} aspect={1} maxHeight={400} label="Inset magnified by 10⁵: the transition from +12 V to −12 V is a sloped segment from v_IN = −0.12 millivolts to +0.12 millivolts, half-width V_S/A = 0.12 millivolts.">
            <Axes x={[-0.15, 0.15]} y={[-15, 15]} xTicks={[-0.12, 0, 0.12].map((v) => ({ v, label: v === 0 ? '0' : fix(v, 2) }))} yTicks={yT} xLabel="v_IN (mV)" yLabel="v_O (V)" />
            <HLine y={VS} series="lib-c4" from={-0.15} to={0.15} />
            <HLine y={-VS} series="lib-c4" from={-0.15} to={0.15} />
            <Curve pts={inset} series="lib-c1" width={3} />
          </Plane>
        </Panel>
      </PanelGrid>
      <div className="mt-4">
        <Panel title="Sinusoid in, square wave out">
          <Plane bare clip={false} x={W} y={[-15, 15]} equal={false} aspect={0.55} maxHeight={320} label="Input 2 sin ωt volts (blue) and comparator output −12·sgn(sin ωt) volts (orange) against ωt from 0 to 4π. The output is −12 V while the input is positive and +12 V while it is negative, switching at every zero crossing of the input (dotted vertical lines). Digital 1 when v_IN < 0 and digital 0 when v_IN > 0.">
            <Axes x={W} y={[-15, 15]} xTicks={piTicks(8).filter((_, k) => k % 2 === 0)} yTicks={yT} xLabel="ωt (rad)" yLabel="v (V)" />
            {zeros.map((x) => (
              <VLine key={x} x={x} series="lib-ink" dotted from={-15} to={15} />
            ))}
            <HLine y={VS} series="lib-c4" from={0} to={4 * Math.PI} />
            <HLine y={-VS} series="lib-c4" from={0} to={4 * Math.PI} />
            <Curve pts={sampleFn((x) => 2 * Math.sin(x), 0, 4 * Math.PI, 300)} series="lib-c1" width={2.5} />
            <Curve pts={sq} series="lib-c2" width={3} />
            <PlaneText at={[1.5 * Math.PI, VS]} anchor="middle" offset={[0, -6]}>digital 1 when v_IN &lt; 0</PlaneText>
            <PlaneText at={[2.5 * Math.PI, -VS]} anchor="middle" offset={[0, 18]}>digital 0 when v_IN &gt; 0</PlaneText>
          </Plane>
        </Panel>
      </div>
      <Key items={[{ role: 'c1', text: 'transfer curve; input 2 sin ωt' }, { role: 'c2', text: 'comparator output' }, { role: 'c4', text: 'rails ±12 V', dashed: true }]} />
    </Fig>
  )
}

/* ───────────────────────── f12-3 : hysteresis loop ───────────────────────── */

function Mark({ at, n }: { at: XY; n: number }) {
  const { sx, sy } = usePlane()
  return (
    <g>
      <circle cx={sx(at[0])} cy={sy(at[1])} r={8} strokeWidth={1.6} style={{ fill: 'var(--color-paper)', stroke: 'var(--color-ink)' }} />
      <text x={sx(at[0])} y={sy(at[1]) + 4} textAnchor="middle" fontSize={11} fontWeight={600} style={{ fill: 'var(--color-ink)' }}>
        {n}
      </text>
    </g>
  )
}

function F123Fig() {
  const X: [number, number] = [-12, 12]
  const marks: [XY, number][] = [[[0, 12], 1], [[6, 12], 2], [[10, -12], 3], [[6, -12], 4], [[-6, -12], 5], [[-10, 12], 6], [[-6, 12], 7]]
  return (
    <Fig
      id="f12-3"
      number="12.3"
      title="The Schmitt trigger's hysteresis loop: two thresholds, and an output that depends on which way the input is moving."
      note="Output against input for the Schmitt trigger with R₁ = R₂ and supplies of ±12 V. Follow the numbered points: the output keeps its value while the input moves through the band between the thresholds, and changes only when the input leaves it on the far side. That memory is hysteresis."
    >
      <Plane bare clip={false} x={X} y={[-15, 15]} equal={false} aspect={0.9} maxHeight={460} label="Hysteresis loop of a Schmitt trigger with γ = 1/2 and V_S = 12 V. The upper track v_O = +12 V exists for v_IN < +6 V and the lower track v_O = −12 V for v_IN > −6 V. Rising input: the output stays at +12 until v_IN reaches +6 V, then jumps down to −12 V. Falling input: the output stays at −12 until v_IN reaches −6 V, then jumps up to +12 V. Seven numbered points follow the cycle: 1 at (0, +12), 2 at (6, +12), 3 at (10, −12), 4 at (6, −12), 5 at (−6, −12), 6 at (−10, +12), 7 at (−6, +12). The loop is 12 V wide.">
        <Axes x={X} y={[-15, 15]} xTicks={[-12, -9, -6, -3, 0, 3, 6, 9, 12].map((v) => ({ v, label: v === 0 ? '0' : fix(v, 0) }))} yTicks={[-15, -10, -5, 0, 5, 10, 15].map((v) => ({ v, label: v === 0 ? '0' : fix(v, 0) }))} xLabel="v_IN (V)" yLabel="v_O (V)" zeroAxes />
        <HLine y={12} series="lib-c4" from={-12} to={12} />
        <HLine y={-12} series="lib-c4" from={-12} to={12} />
        <VLine x={6} series="lib-c3" dotted from={-15} to={15} />
        <VLine x={-6} series="lib-c3" dotted from={-15} to={15} />
        <PlaneText at={[6, 4]} anchor="start" series="lib-c3" offset={[6, 0]}>V_TH =</PlaneText>
        <PlaneText at={[6, 4]} anchor="start" series="lib-c3" offset={[6, 14]}>+γV_S</PlaneText>
        <PlaneText at={[-6, -4]} anchor="end" series="lib-c3" offset={[-6, 0]}>V_TL =</PlaneText>
        <PlaneText at={[-6, -4]} anchor="end" series="lib-c3" offset={[-6, 14]}>−γV_S</PlaneText>
        <Curve pts={[[-12, 12], [6, 12]]} series="lib-c1" width={3} />
        <Curve pts={[[-6, -12], [12, -12]]} series="lib-c1" width={3} />
        <Arrow from={[6, 10]} to={[6, -9.8]} series="lib-c1" width={3} />
        <Arrow from={[-6, -10]} to={[-6, 9.8]} series="lib-c1" width={3} />
        <Arrow from={[1.5, 12]} to={[3.7, 12]} series="lib-c1" width={3} />
        <Arrow from={[-7.2, 12]} to={[-9, 12]} series="lib-c1" width={3} />
        <Arrow from={[7.2, -12]} to={[9, -12]} series="lib-c1" width={3} />
        <Arrow from={[2.5, -12]} to={[0.3, -12]} series="lib-c1" width={3} />
        <Arrow from={[-0.01, 0]} to={[-6, 0]} series="lib-ink" width={1.75} />
        <Arrow from={[0.01, 0]} to={[6, 0]} series="lib-ink" width={1.75} />
        <PlaneText at={[0, 0]} anchor="middle" offset={[0, -8]}>2γV_S = 12 V</PlaneText>
        {marks.map(([at, n]) => (
          <Mark key={n} at={at} n={n} />
        ))}
      </Plane>
      <Reading
        items={[
          '① start at v_IN = 0, v_O = +12 V; ② v_IN rises to the upper threshold +6 V and the output jumps down; ③ v_IN keeps rising: the output stays at −12 V; ④ v_IN falls back to +6 V: nothing happens; ⑤ at −6 V the output jumps up; ⑥ v_IN keeps falling: the output stays at +12 V; ⑦ v_IN rises back to −6 V: nothing happens.',
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i12-1 : counting transitions ───────────────────────── */

const SCH_DEFAULT = { a: 0.05, h: 0.1, fine: false }

function I121Fig() {
  const [s, setS] = useState(SCH_DEFAULT)
  const set = (patch: Partial<typeof SCH_DEFAULT>) => setS((q) => ({ ...q, ...patch }))
  const N = 4000
  const coarse = useMemo(() => countTransitions(s.a, s.h, N), [s.a, s.h])
  const fine = useMemo(() => (s.fine ? countTransitions(s.a, s.h, 4_000_000) : null), [s.a, s.h, s.fine])
  const tr = fine ?? coarse
  const VS = SCHMITT.VS
  const data = useMemo(() => {
    const vin: XY[] = []
    const loop: XY[] = []
    let p = 0
    let lv: 1 | -1 = 1
    for (let k = 0; k <= N; k++) {
      const tUs = ((k * SCHMITT.window) / N) * 1e6 - 2000
      const t = (k * SCHMITT.window) / N
      while (p < tr.times.length && tr.times[p] <= t + 1e-15) {
        lv = tr.levels[p]
        p++
      }
      const v = schmittInput(k, N, s.a)
      vin.push([tUs, v])
      loop.push([v, lv * VS])
    }
    const steps: XY[] = [[-2000, VS]]
    tr.times.forEach((t, i) => {
      const tUs = t * 1e6 - 2000
      steps.push([tUs, tr.levels[i] === -1 ? VS : -VS], [tUs, tr.levels[i] * VS])
    })
    steps.push([2000, (tr.levels.length ? tr.levels[tr.levels.length - 1] : 1) * VS])
    return { vin, loop, steps }
  }, [tr, s.a, VS])
  const yR = Math.max(0.2 + s.a, s.h) * 1.12 + 0.01
  const yRn = Math.ceil(yR * 100) / 100
  const first = tr.times.length ? tr.times[0] * 1e6 - 2000 : null
  const margin = s.h - s.a
  const ideal = s.a === 0 && s.h === 0
  const timeT: AxisTick[] = [-2000, -1000, 0, 1000, 2000].map((v) => ({ v, label: v === 0 ? '0' : fix(v, 0) }))
  void levelAt
  const showMarks = tr.times.slice(0, 400)
  return (
    <Fig
      id="i12-1"
      number="12.4"
      kind="Interactive"
      title="Count the output transitions of a comparator and a Schmitt trigger driven by a noisy ramp."
      note="A slowly rising ramp with 5 kHz noise is fed to a comparator (threshold 0) or a Schmitt trigger (thresholds ±h). The count of output transitions falls to one when the hysteresis half-width exceeds the noise peak. The price is that the switching moment is later on the rising input."
    >
      <ControlGrid max={2}>
        <Fld name="a" label="Noise amplitude a" value={s.a} min={0} max={0.5} step={0.005} unit="V" dec={3} onChange={(a) => set({ a })} />
        <Fld name="h" label="Threshold half-width h = γV_S" value={s.h} min={0} max={1} step={0.01} unit="V" dec={2} onChange={(h) => set({ h })} />
      </ControlGrid>
      <div className="mt-3 flex flex-wrap items-center gap-4">
        <label className="flex items-center gap-2 text-sm text-ink">
          <input type="checkbox" checked={s.fine} onChange={(e) => set({ fine: e.target.checked })} className="h-4 w-4 accent-[var(--lib-c1)]" />
          fine sampling (1 ns)
        </label>
        <ResetButton onClick={() => setS(SCH_DEFAULT)} />
      </div>
      <div className="mt-4 space-y-3">
        <Panel title="Input v_IN with thresholds ±h">
          <Plane bare clip={false} x={[-2000, 2000]} y={[-yRn, yRn]} equal={false} aspect={0.4} maxHeight={220} label={`Input ramp of 100 volts per second with ${fix(s.a, 3)} volt, 5 kilohertz noise over −2 to 2 milliseconds, with the threshold lines at ±${fix(s.h, 2)} volts.`}>
            <Axes x={[-2000, 2000]} y={[-yRn, yRn]} xTicks={timeT} yTicks={linTicks(-yRn, yRn, 4, (v) => fix(v, 2))} yLabel="v_IN (V)" />
            <Poly pts={[[-2000, -0.2 - s.a], [2000, 0.2 - s.a], [2000, 0.2 + s.a], [-2000, -0.2 + s.a]]} series="lib-c1" opacity={0.15} width={0} />
            <HLine y={s.h} series="lib-c3" from={-2000} to={2000} />
            <HLine y={-s.h} series="lib-c3" from={-2000} to={2000} />
            <Curve pts={data.vin} series="lib-c1" width={1.75} />
          </Plane>
        </Panel>
        <Panel title="Output v_O">
          <Plane bare clip={false} x={[-2000, 2000]} y={[-15, 15]} equal={false} aspect={0.34} maxHeight={190} label={`Output against time: starts at +12 volts and makes ${tr.count} transition${tr.count === 1 ? '' : 's'}. Red ticks mark the transitions.`}>
            <Axes x={[-2000, 2000]} y={[-15, 15]} xTicks={timeT} yTicks={[-12, 0, 12].map((v) => ({ v, label: v === 0 ? '0' : fix(v, 0) }))} xLabel="t (μs)" yLabel="v_O (V)" />
            {showMarks.map((t, i) => (
              <PolyLine key={i} pts={[[t * 1e6 - 2000, -14], [t * 1e6 - 2000, 14]]} series="lib-c4" width={1.25} opacity={0.55} />
            ))}
            <Curve pts={data.steps} series="lib-c2" width={2.5} />
          </Plane>
        </Panel>
        <Panel title="Trace v_O against v_IN">
          <Plane bare clip={false} x={[-yRn, yRn]} y={[-15, 15]} equal={false} aspect={0.55} maxHeight={260} label="The output plotted against the input: a hysteresis loop of width 2h when the noise is smaller than h, and a smear of repeated jumps near zero when it is not.">
            <Axes x={[-yRn, yRn]} y={[-15, 15]} xTicks={linTicks(-yRn, yRn, 4, (v) => fix(v, 2))} yTicks={[-12, 0, 12].map((v) => ({ v, label: v === 0 ? '0' : fix(v, 0) }))} xLabel="v_IN (V)" yLabel="v_O (V)" />
            <Curve pts={data.loop} series="lib-c2" width={1.5} />
          </Plane>
        </Panel>
      </div>
      <Key items={[{ role: 'c1', text: 'input (band ±a around the ramp)' }, { role: 'c3', text: 'thresholds ±h', dashed: true }, { role: 'c2', text: 'output' }, { role: 'c4', text: 'transitions' }]} />
      <div className="mt-2 space-y-1" aria-live="polite">
        {ideal ? <p role="status" className="text-sm text-ink-muted">ideal comparator: 1 transition</p> : null}
        {s.h > 0.2 + s.a ? <p role="status" className="text-sm text-accent">The threshold is above the whole ramp (±0.2 V plus noise): the output never switches.</p> : null}
        {s.fine ? <p className="text-sm text-ink-muted">Count computed at 1 ns sampling (4 000 001 samples).</p> : null}
      </div>
      <div className="mt-3">
        <StatGrid cols={4}>
          <Stat label="Output transitions" value={String(tr.count)} />
          <Stat label="Loop width 2h" value={`${fix(2 * s.h, 2)} V`} />
          <Stat label="Margin h − a" value={`${fix(margin, 3)} V`} sub={margin > 0 ? 'margin positive: noise tolerated' : 'margin negative: chatter possible'} />
          <Stat label="First transition" value={first !== null ? `${fix(first, 0)} μs` : 'none'} />
        </StatGrid>
      </div>
    </Fig>
  )
}

/* ───────────────────────── relaxation oscillator plots (f12-4, i12-2) ───────────────────────── */

function relaxData(r: Relax, tmax: number) {
  const nFlip = Math.ceil((tmax - r.t1) / r.th) + 1
  const flips = Array.from({ length: Math.max(0, nFlip) }, (_, k) => flipTime(r, k)).filter((t) => t < tmax)
  const edges = [0, ...flips, tmax]
  const vc: XY[] = []
  for (let i = 0; i < edges.length - 1; i++) {
    const a = edges[i]
    const b = edges[i + 1]
    const n = 80
    for (let j = 0; j <= n; j++) {
      const t = a + ((b - a) * j) / n - (j === n ? 1e-12 * (b - a) : 0)
      vc.push([t, relaxVc(r, Math.max(a, t))])
    }
  }
  const vo: XY[] = [[0, r.VS]]
  let level = r.VS
  for (const f of flips) {
    vo.push([f, level])
    level = -level
    vo.push([f, level])
  }
  vo.push([tmax, level])
  const arcs: XY[][] = []
  const ks = [-1, ...flips.map((_, k) => k)]
  for (const k of ks) {
    const start = k < 0 ? 0 : flipTime(r, k)
    const end = Math.min(tmax, (k < 0 ? r.t1 : flipTime(r, k + 1)) + 1.1 * r.th)
    if (end > start) arcs.push(sampleFn((t) => arcContinuation(r, k, t), start, end, 60))
  }
  return { flips, vc, vo, arcs }
}

function RelaxPlots({ r, tmax, k, unit, tickList, labels }: { r: Relax; tmax: number; k: number; unit: string; tickList: AxisTick[]; labels?: boolean }) {
  const d = useMemo(() => relaxData(r, tmax), [r, tmax])
  const scale = (pts: XY[]): XY[] => pts.map(([t, v]) => [t * k, v] as XY)
  const VS = r.VS
  const X: [number, number] = [0, tmax * k]
  const thr = r.g * VS
  const yT = (lim: number): AxisTick[] => linTicks(-lim, lim, 4, (v) => fix(v, Math.abs(v) < 1 ? 1 : 0)).filter((t) => Math.abs(t.v) <= lim + 1e-9)
  const yTop = 1.1 * VS
  return (
    <div className="space-y-3">
      <Panel title="Capacitor voltage v_C and thresholds">
        <Plane bare clip={false} x={X} y={[-yTop, yTop]} equal={false} aspect={0.45} maxHeight={260} label={`Capacitor voltage against time: exponential arcs between the thresholds ±${fix(thr, 2)} volts (γ = ${fix(r.g, 2)}, V_S = ${fix(VS, 1)} volts). First rise to ${fix(thr, 2)} volts at ${fix(r.t1 * k, 3)} ${unit}, then a flip every ${fix(r.th * k, 3)} ${unit}. Dashed arcs show where each exponential was heading.`}>
          <Axes x={X} y={[-yTop, yTop]} xTicks={tickList} yTicks={yT(Math.floor(VS / (VS > 6 ? 6 : 3)) * (VS > 6 ? 6 : 3) || VS)} yLabel="v_C (V)" />
          <HLine y={thr} series="lib-c3" from={0} to={tmax * k} />
          <HLine y={-thr} series="lib-c3" from={0} to={tmax * k} />
          {labels ? (
            <>
              <PlaneText at={[tmax * k, thr]} anchor="end" series="lib-c3" offset={[-4, -6]}>+γV_S = {fix(thr, 0)} V</PlaneText>
              <PlaneText at={[tmax * k, -thr]} anchor="end" series="lib-c3" offset={[-4, 16]}>−γV_S = −{fix(thr, 0)} V</PlaneText>
            </>
          ) : null}
          {d.arcs.map((a, i) => (
            <Curve key={i} pts={scale(a)} series="lib-c1" dashed width={1.5} opacity={0.6} />
          ))}
          {d.flips.map((f, i) => (
            <VLine key={i} x={f * k} series="lib-ink" dotted from={-yTop} to={yTop} />
          ))}
          <Curve pts={scale(d.vc)} series="lib-c1" width={3} />
        </Plane>
      </Panel>
      <Panel title="Output v_O">
        <Plane bare clip={false} x={X} y={[-1.4 * VS, 1.4 * VS]} equal={false} aspect={0.34} maxHeight={200} label={`Output square wave between ±${fix(VS, 1)} volts, flipping at the moments v_C reaches a threshold; period T = ${fix(r.T * k, 3)} ${unit}.`}>
          <Axes x={X} y={[-1.4 * VS, 1.4 * VS]} xTicks={tickList} yTicks={[-VS, 0, VS].map((v) => ({ v, label: v === 0 ? '0' : fix(v, v === Math.round(v) ? 0 : 1) }))} xLabel={`t (${unit})`} yLabel="v_O (V)" />
          <HLine y={VS} series="lib-c4" from={0} to={tmax * k} />
          <HLine y={-VS} series="lib-c4" from={0} to={tmax * k} />
          {d.flips.map((f, i) => (
            <VLine key={i} x={f * k} series="lib-ink" dotted from={-1.4 * VS} to={1.4 * VS} />
          ))}
          <Curve pts={scale(d.vo)} series="lib-c2" width={3} />
          {labels && d.flips.length >= 3 ? (
            <>
              <PolyLine pts={[[d.flips[0] * k, 1.18 * VS], [d.flips[2] * k, 1.18 * VS]]} series="lib-ink" width={1.5} />
              <PolyLine pts={[[d.flips[0] * k, 1.1 * VS], [d.flips[0] * k, 1.26 * VS]]} series="lib-ink" width={1.5} />
              <PolyLine pts={[[d.flips[2] * k, 1.1 * VS], [d.flips[2] * k, 1.26 * VS]]} series="lib-ink" width={1.5} />
              <PlaneText at={[((d.flips[0] + d.flips[2]) / 2) * k, 1.18 * VS]} anchor="middle" offset={[0, 16]}>T = {fix(r.T * k, 3)} {unit}</PlaneText>
            </>
          ) : null}
        </Plane>
      </Panel>
    </div>
  )
}

function F124Fig() {
  const r = useMemo(() => relax(1e-3, 0.5, 12), [])
  const tick: AxisTick[] = [0, 1, 2, 3, 4, 5, 6].map((v) => ({ v, label: String(v) }))
  return (
    <Fig
      id="f12-4"
      number="12.5"
      title="The relaxation oscillator: the capacitor voltage as exponential arcs between the two thresholds, and the square wave they produce."
      note="Top: the capacitor voltage, charging toward whichever rail the output currently supplies and cut short when it reaches a threshold. Bottom: the output, flipping at exactly those moments. After the first, shorter, rise, every half-period is RC ln 3 = 1.099 ms."
    >
      <RelaxPlots r={r} tmax={6e-3} k={1e3} unit="ms" tickList={tick} labels />
      <Key items={[{ role: 'c1', text: 'capacitor voltage v_C (dashed: uninterrupted exponential)' }, { role: 'c3', text: 'thresholds ±γV_S', dashed: true }, { role: 'c2', text: 'output v_O' }, { role: 'c4', text: 'rails ±V_S', dashed: true }]} />
      <Reading items={['R = 10 kΩ, C = 0.1 μF (RC = 1 ms), γ = 1/2, V_S = 12 V. Flips at 0.693, 1.792, 2.890, 3.989 and 5.088 ms.']} />
    </Fig>
  )
}

/* ───────────────────────── i12-2 : relaxation oscillator explorer ───────────────────────── */

const OSC_DEFAULT = { R: 1e4, C: 0.1, g: 0.5, VS: 12 } // R Ω, C μF

function ms3(v: number): string {
  return v >= 1e-4 ? `${fix(v * 1e3, 3)} ms` : `${fix(v * 1e6, 1)} μs`
}

function I122Fig() {
  const [o, setO] = useState(OSC_DEFAULT)
  const set = (patch: Partial<typeof OSC_DEFAULT>) => setO((q) => ({ ...q, ...patch }))
  const RC = o.R * o.C * 1e-6
  const r = useMemo(() => relax(RC, o.g, o.VS), [RC, o.g, o.VS])
  const tmax = r.t1 + 3 * r.T
  const ts = timeScale(tmax)
  const tickList = linTicks(0, tmax * ts.k, 5, (v) => fix(v, v < 10 && v !== Math.round(v) ? 2 : 0))
  const f = 1 / r.T
  const freqText = f > 20000 ? `${sig(f / 1000, 4)} kHz` : f < 1 ? `period ${sig(r.T, 4)} s` : `${sig(f, 4)} Hz`
  return (
    <Fig
      id="i12-2"
      number="12.6"
      kind="Interactive"
      title="Change R, C and the divider fraction and watch the relaxation oscillator's period respond."
      note="The capacitor voltage (blue) swings between the two thresholds (green) while the output (orange) flips between the rails. Doubling R or C doubles the period; changing V_S rescales the vertical axis but leaves the time axis unchanged."
    >
      <ControlGrid max={2}>
        <LogField label="Resistance R" value={o.R} min={1e3} max={1e5} unit="Ω" onChange={(R) => set({ R })} />
        <LogField label="Capacitance C" value={o.C} min={0.01} max={10} unit="μF" onChange={(C) => set({ C })} />
        <Fld name="γ" label="Divider fraction γ" value={o.g} min={0.05} max={0.95} step={0.01} unit="" dec={2} onChange={(g) => set({ g })} />
        <Fld name="V_S" label="Supply V_S" value={o.VS} min={3} max={15} step={0.5} unit="V" dec={1} onChange={(VS) => set({ VS })} />
      </ControlGrid>
      <div className="mt-3">
        <ResetButton onClick={() => setO(OSC_DEFAULT)} />
      </div>
      <div className="mt-4">
        <RelaxPlots r={r} tmax={tmax} k={ts.k} unit={ts.unit} tickList={tickList} />
      </div>
      <Key items={[{ role: 'c1', text: 'capacitor voltage (dashed: uninterrupted exponential)' }, { role: 'c3', text: 'thresholds ±γV_S', dashed: true }, { role: 'c2', text: 'output' }, { role: 'c4', text: 'rails ±V_S', dashed: true }]} />
      {o.g >= 0.95 ? <p role="status" className="mt-2 text-sm text-accent">γ near 1: the capacitor must nearly reach the rail, so the period is very long</p> : null}
      <div className="mt-3">
        <StatGrid cols={3}>
          <Stat label="RC" value={`${sig(RC * 1e3, 4)} ms`} />
          <Stat label="Period T = 2RC ln((1+γ)/(1−γ))" value={`${sig(r.T * 1e3, 4)} ms`} />
          <Stat label="Frequency f = 1/T" value={freqText} />
          <Stat label="Thresholds ±γV_S" value={`±${fix(o.g * o.VS, 2)} V`} />
          <Stat label="First rise t₁" value={ms3(r.t1)} />
          <Stat label="Half-period" value={ms3(r.th)} />
        </StatGrid>
      </div>
      <Reading items={['The period does not depend on V_S: every voltage in the charging ratio carries one factor V_S, which cancels.']} />
    </Fig>
  )
}

/* ───────────────────────── f12-5 : audio playback block diagram ───────────────────────── */

function Block({ x, y, w, h, role, lines }: { x: number; y: number; w: number; h: number; role: 'c1' | 'c3'; lines: string[] }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={4} strokeWidth={1.8} style={{ fill: 'var(--color-paper)', stroke: `var(--lib-${role})` }} />
      <T x={x + w / 2} y={y + h / 2 + 4 - ((lines.length - 1) * 7)} bold lh={14}>
        {lines}
      </T>
    </g>
  )
}

function F125Fig() {
  const cx = 100
  const bw = 150
  const bx = cx - bw / 2
  const bus = (y1: number, y2: number, n: string) => (
    <g>
      <Wire pts={[[cx, y1], [cx, y2]]} w={3} />
      <line x1={cx - 5} x2={cx + 5} y1={(y1 + y2) / 2 + 4} y2={(y1 + y2) / 2 - 4} strokeWidth={1.6} style={{ stroke: 'var(--color-ink)' }} />
      <T x={cx + 10} y={(y1 + y2) / 2 + 4} anchor="start" size={12}>{n}</T>
    </g>
  )
  return (
    <Fig
      id="f12-5"
      number="12.7"
      title="The audio playback system: a digital half and an analog half joined at the D/A converter."
      note="The left half moves one numbered sample per clock pulse; the right half turns the sequence of numbers into a smooth voltage. The three small sketches show how the signal changes shape along the chain."
      evidence={['SYNTHESIS']}
    >
      <Frame w={280} h={620} maxWidth={420} label="Block diagram, top to bottom. Digital region: an 8 kHz clock feeds a 17-bit counter (17 wires, addresses 0 to 131 071), which addresses a memory of 131 072 words of 8 bits (8 data wires DB0 to DB7); 2¹⁷ addresses at 8 kHz is 16.384 seconds. A dashed boundary labelled D/A converter equals the interface separates the regions. Analog region: the D/A converter (output v_DAC from +1.25 V to −1.25 V, 256 levels in steps of 9.80 millivolts) feeds a low-pass filter (v_LPF, corner about 4 kHz), then a volume control (v_OUT), then the headphone. Small sketches show a square wave after the clock, a staircase after the converter and a smooth curve after the filter.">
        <rect x={4} y={4} width={272} height={262} rx={6} strokeWidth={1.2} style={{ fill: 'var(--lib-c3)', fillOpacity: 0.09, stroke: 'var(--lib-c3)' }} />
        <rect x={4} y={296} width={272} height={320} rx={6} strokeWidth={1.2} style={{ fill: 'var(--lib-c1)', fillOpacity: 0.09, stroke: 'var(--lib-c1)' }} />
        <T x={12} y={20} anchor="start" role="c3" bold>DIGITAL</T>
        <T x={12} y={312} anchor="start" role="c1" bold>ANALOG</T>
        <Block x={bx} y={28} w={bw} h={34} role="c3" lines={['clock 8 kHz']} />
        <Arr from={[cx, 62]} to={[cx, 88]} />
        <Block x={bx} y={88} w={bw} h={34} role="c3" lines={['17-bit counter']} />
        {bus(122, 150, '17')}
        <Arr from={[cx, 142]} to={[cx, 150]} head={6} />
        <T x={cx + 28} y={134} anchor="start" role="muted">0 … 131 071</T>
        <Block x={bx} y={150} w={bw} h={44} role="c3" lines={['memory', '131 072 × 8 bits']} />
        {bus(194, 330, '8')}
        <T x={cx + 28} y={246} anchor="start" role="muted">DB₀ … DB₇</T>
        <T x={12} y={216} anchor="start" role="muted">2¹⁷ addresses at 8 kHz</T>
        <T x={12} y={230} anchor="start" role="muted">= 16.384 s</T>
        <line x1={4} x2={276} y1={280} y2={280} strokeWidth={1.6} strokeDasharray="6 4" style={{ stroke: 'var(--color-ink)' }} />
        <T x={140} y={274} bold>D/A converter = the interface</T>
        <Block x={bx} y={330} w={bw} h={34} role="c1" lines={['D/A converter']} />
        <T x={bx + bw + 6} y={344} anchor="start" role="c1">v_DAC</T>
        <T x={bx + bw + 6} y={358} anchor="start" role="muted">+1.25 to −1.25 V</T>
        <T x={12} y={386} anchor="start" role="muted">256 levels, step 9.80 mV</T>
        <Arr from={[cx, 364]} to={[cx, 410]} />
        <Block x={bx} y={410} w={bw} h={34} role="c1" lines={['low-pass filter']} />
        <T x={bx + bw + 6} y={424} anchor="start" role="c1">v_LPF</T>
        <T x={bx + bw + 6} y={438} anchor="start" role="muted">corner ≈ 4 kHz</T>
        <Arr from={[cx, 444]} to={[cx, 486]} />
        <Block x={bx} y={486} w={bw} h={34} role="c1" lines={['volume control']} />
        <T x={bx + bw + 6} y={500} anchor="start" role="c1">v_OUT</T>
        <Arr from={[cx, 520]} to={[cx, 556]} />
        <Block x={bx} y={556} w={bw} h={34} role="c1" lines={['headphone']} />
        {/* signal sketches */}
        <g fill="none" strokeWidth={1.8} strokeLinejoin="round">
          <polyline points="196,56 196,40 208,40 208,56 220,56 220,40 232,40 232,56 244,56 244,40" style={{ stroke: 'var(--lib-c3)' }} />
          <polyline points="196,392 196,380 208,380 208,372 220,372 220,382 232,382 232,368 244,368" transform="translate(30 6)" style={{ stroke: 'var(--lib-c1)' }} />
          <path d="M200,468 C212,456 218,456 226,466 S242,478 256,462" style={{ stroke: 'var(--lib-c1)' }} />
        </g>
        <T x={220} y={74} role="muted">clock</T>
        <T x={240} y={398} role="muted">staircase</T>
        <T x={228} y={484} role="muted">smooth</T>
      </Frame>
      <Reading items={['One 8 kHz clock pulse advances the counter by one address; the memory returns one 8-bit sample; the converter makes one voltage step; the low-pass filter smooths the staircase.']} />
    </Fig>
  )
}

/* ───────────────────────── f12-6 : D/A converter levels ───────────────────────── */

function Dots({ pts, r = 1.8 }: { pts: XY[]; r?: number }) {
  const { sx, sy } = usePlane()
  return (
    <g style={{ fill: 'var(--lib-c1)' }}>
      {pts.map(([x, y], i) => (
        <circle key={i} cx={sx(x)} cy={sy(y)} r={r} />
      ))}
    </g>
  )
}

function F126Fig() {
  const codes = Array.from({ length: 256 }, (_, n) => n)
  const stair: XY[] = codes.flatMap((n) => (n < 255 ? [[n, dacVoltage(n)], [n + 1, dacVoltage(n)]] : [[n, dacVoltage(n)]]) as XY[])
  const marked: { n: number; off: [number, number]; anchor: 'start' | 'end' }[] = [
    { n: 0, off: [8, -8], anchor: 'start' },
    { n: 128, off: [8, -8], anchor: 'start' },
    { n: 200, off: [-8, 20], anchor: 'end' },
    { n: 255, off: [-8, 20], anchor: 'end' },
  ]
  const zn = Array.from({ length: 9 }, (_, i) => 100 + i)
  const zStair: XY[] = zn.flatMap((n) => (n < 108 ? [[n, dacVoltage(n)], [n + 1, dacVoltage(n)]] : [[n, dacVoltage(n)]]) as XY[])
  const BX: [number, number] = [-2.05, 0.35]
  const bars = Array.from({ length: 8 }, (_, i) => i)
  const lit = new Set([7, 6, 3])
  const bxT: AxisTick[] = [{ v: -2, label: '10⁻²' }, { v: -1, label: '10⁻¹' }, { v: 0, label: '1' }, { v: lg(2), label: '2' }]
  const three = (v: number): string => {
    const s = v.toPrecision(3)
    return s.includes('e') ? String(v) : s
  }
  return (
    <Fig
      id="f12-6"
      number="12.8"
      title="The D/A converter's 256 output levels and what each bit contributes."
      note="Left: the output voltage for every 8-bit code after the offset has been set so that code 0 gives +1.25 V and code 255 gives −1.25 V. Right: the contribution of each bit alone; adding bits adds the corresponding voltages."
    >
      <PanelGrid>
        <Panel title="v_DAC against code N">
          <Plane bare clip={false} x={[0, 255]} y={[-1.5, 1.5]} equal={false} aspect={0.9} maxHeight={380} label="Output voltage of the D/A converter for codes N = 0 to 255: v_DAC = 1.25 − 2.5N/255 volts, a staircase of 256 equal steps of 9.80 millivolts falling from +1.25 V at N = 0 through −0.005 V at N = 128 and −0.711 V at N = 200 to −1.250 V at N = 255.">
            <Axes x={[0, 255]} y={[-1.5, 1.5]} xTicks={[0, 32, 64, 96, 128, 160, 192, 224].map((v) => ({ v, label: String(v) }))} yTicks={[-1.5, -1, -0.5, 0, 0.5, 1, 1.5].map((v) => ({ v, label: v === 0 ? '0' : fix(v, 1) }))} xLabel="code N" yLabel="v_DAC (V)" />
            <Curve pts={stair} series="lib-c1" width={1.5} />
            <Dots pts={codes.map((n) => [n, dacVoltage(n)] as XY)} />
            <PolyLine pts={[[100, -1.5], [108, -1.5], [108, -1.35], [100, -1.35]]} series="lib-c3" width={1.5} />
            {marked.map((m) => (
              <PDot key={m.n} at={[m.n, dacVoltage(m.n)]} series="lib-c2" r={5} label={`(${m.n}, ${m.n === 0 ? '+' : ''}${fix(dacVoltage(m.n), 3)})`} offset={m.off} anchor={m.anchor} />
            ))}
          </Plane>
        </Panel>
        <Panel title="Inset: codes 100 to 108 (nine steps of 9.80 mV)">
          <Plane bare clip={false} x={[100, 108]} y={[0.18, 0.28]} equal={false} aspect={0.9} maxHeight={380} label="Zoom on codes 100 to 108: nine steps, each 9.80 millivolts lower than the one before, from 0.270 volts at N = 100 to 0.191 volts at N = 108.">
            <Axes x={[100, 108]} y={[0.18, 0.28]} xTicks={[100, 102, 104, 106, 108].map((v) => ({ v, label: String(v) }))} yTicks={[0.2, 0.22, 0.24, 0.26, 0.28].map((v) => ({ v, label: fix(v, 2) }))} xLabel="code N" yLabel="v_DAC (V)" />
            <rect x={0} y={0} width={0} height={0} />
            <Curve pts={zStair} series="lib-c3" width={2} />
            <Dots pts={zn.map((n) => [n, dacVoltage(n)] as XY)} r={3.5} />
            <PlaneText at={[104, dacVoltage(104)]} anchor="start" offset={[10, -10]}>{fix(DAC_STEP * 1e3, 2)} mV per step</PlaneText>
          </Plane>
        </Panel>
      </PanelGrid>
      <div className="mt-4">
        <Panel title="Contribution of each bit alone (log scale, V)">
          <Plane bare clip={false} x={BX} y={[-0.8, 8.9]} equal={false} aspect={1.05} maxHeight={420} label="Horizontal bar chart on a logarithmic voltage axis from 10⁻² to 2 volts: each bit alone contributes 2.5·2^i/255 volts, doubling from bit 0 to bit 7: 0.00980, 0.0196, 0.0392, 0.0784, 0.157, 0.314, 0.627 and 1.25 volts. The code 200 is 128 + 64 + 8, so bits 7, 6 and 3 are highlighted.">
            <Axes x={BX} y={[-0.8, 8.9]} xTicks={bxT} yTicks={[]} xLabel="V" />
            {bars.map((i) => {
              const v = lg(bitVolts(i))
              const inside = v > -0.7
              return (
                <g key={i}>
                  <Poly pts={[[BX[0], i - 0.34], [v, i - 0.34], [v, i + 0.34], [BX[0], i + 0.34]]} series={lit.has(i) ? 'lib-c4' : 'lib-c2'} opacity={lit.has(i) ? 0.55 : 0.4} width={1.5} />
                  <PlaneText at={[BX[0], i]} anchor="start" offset={[4, 4]}>bit {i} · {2 ** i}</PlaneText>
                  <PlaneText at={[v, i]} anchor={inside ? 'end' : 'start'} offset={[inside ? -4 : 5, 4]}>{three(bitVolts(i))}</PlaneText>
                </g>
              )
            })}
            <PlaneText at={[0.35, 8.4]} anchor="end" offset={[0, 0]}>sum of all = 2.5 V</PlaneText>
          </Plane>
        </Panel>
      </div>
      <Key items={[{ role: 'c2', text: 'bit contribution 2.5·2ⁱ/255 V' }, { role: 'c4', text: 'bits used by code 200' }, { role: 'c1', text: 'staircase' }]} />
      <Reading items={['200 = 128 + 64 + 8: bits 7, 6 and 3 are set. Their contributions add to (2.5/255)·200 = 1.961 V below the +1.25 V starting level, giving v_DAC(200) = −0.711 V.']} />
    </Fig>
  )
}

/* ───────────────────────── f12-7 : playback filters, magnitude and phase ───────────────────────── */

const LP_PTS = [4000, 8000, 16000]
const AMP_PTS = [10, 100, 1000]

function F127Fig() {
  const X: [number, number] = [1, 5]
  const xT = decadeTicks(X[0], X[1], (n) => String(10 ** n).replace(/(\d)(?=(\d{3})+$)/g, '$1\u2009'))
  const lpA = lg(F_LPF)
  const amA = lg(F_AMP)
  const magT: AxisTick[] = [-80, -60, -40, -20, 0].map((v) => ({ v, label: v === 0 ? '0' : fix(v, 0) }))
  const phT: AxisTick[] = [-180, -135, -90, -45, 0].map((v) => ({ v, label: v === 0 ? '0' : fix(v, 0) }))
  const rows = [...LP_PTS.map((f) => ['low-pass', f, lpfMag(f), lpfPhase(f)] as const), ...AMP_PTS.map((f) => ['volume', f, ampMag(f), ampPhase(f)] as const)]
  const three = (v: number): string => v.toPrecision(3)
  return (
    <Fig
      id="f12-7"
      number="12.9"
      title="Magnitude and phase of the low-pass filter and of the volume control on a common frequency axis."
      note="Magnitude (top) and phase (bottom) of the two analog stages of the playback system. The product of the two curves, the combined pass band, lies between 72 Hz and about 3 kHz. The low-pass corner is where the asymptotes meet, not the −3 dB point (which is at 0.644 of it)."
    >
      <Panel title="Magnitude (dB)">
        <Plane bare clip={false} x={X} y={[-80, 6]} equal={false} aspect={0.65} maxHeight={380} label="Magnitude in decibels against frequency from 10 to 100 000 hertz on a log axis. The double-pole low-pass filter (blue) is flat at 0 dB to about 4081 Hz, then falls 40 dB per decade. The volume control (orange) rises at 20 dB per decade below 72.3 Hz and is flat at 0 dB above. Marked values: low-pass 0.510 (−5.85 dB) at 4 kHz, 0.2065 (−13.70 dB) at 8 kHz, 0.0611 at 16 kHz; volume 0.1369 at 10 Hz, 0.8102 at 100 Hz and 0.9974 at 1 kHz.">
          <Axes x={X} y={[-80, 6]} xTicks={xT} yTicks={magT} xGrid={minorDecades(X[0], X[1])} xLabel="f (Hz)" yLabel="|H| (dB)" />
          <HLine y={-3.01} series="lib-ink" dotted from={X[0]} to={X[1]} />
          <PlaneText at={[X[0], -3.01]} anchor="start" offset={[4, 14]}>−3 dB</PlaneText>
          <VLine x={lpA} series="lib-c3" dotted from={-80} to={6} />
          <VLine x={amA} series="lib-c3" dotted from={-80} to={6} />
          <PlaneText at={[lpA, -80]} anchor="start" series="lib-c3" offset={[4, -8]}>4081 Hz</PlaneText>
          <PlaneText at={[amA, -80]} anchor="start" series="lib-c3" offset={[4, -8]}>72.3 Hz</PlaneText>
          <Curve pts={[[X[0], 0], [lpA, 0], [X[1], -40 * (X[1] - lpA)]]} series="lib-c1" dashed width={1.5} />
          <Curve pts={[[X[0], 20 * (X[0] - amA)], [amA, 0], [X[1], 0]]} series="lib-c2" dashed width={1.5} />
          <Curve pts={sampleFn((x) => dB(lpfMag(10 ** x)), X[0], X[1], 300)} series="lib-c1" width={3} />
          <Curve pts={sampleFn((x) => dB(ampMag(10 ** x)), X[0], X[1], 300)} series="lib-c2" width={3} />
          {LP_PTS.map((f) => (
            <PDot key={f} at={[lg(f), dB(lpfMag(f))]} series="lib-c1" r={4.5} label={three(lpfMag(f))} offset={[8, -8]} />
          ))}
          {AMP_PTS.map((f) => (
            <PDot key={f} at={[lg(f), dB(ampMag(f))]} series="lib-c2" r={4.5} label={three(ampMag(f))} offset={[8, 18]} />
          ))}
        </Plane>
      </Panel>
      <div className="mt-4">
        <Panel title="Phase (degrees)">
          <Plane bare clip={false} x={X} y={[-180, 0]} equal={false} aspect={0.55} maxHeight={320} label="Phase in degrees against the same frequency axis. The low-pass phase −2 tan⁻¹(f/4081) falls from 0 toward −180 degrees (−88.9 at 4 kHz, −125.9 at 8 kHz, −151.4 at 16 kHz). The volume control phase −90 − tan⁻¹(f/72.3) lies between −90 and −180 degrees (−97.9 at 10 Hz, −144.1 at 100 Hz, −175.9 at 1 kHz).">
            <Axes x={X} y={[-180, 0]} xTicks={xT} yTicks={phT} xGrid={minorDecades(X[0], X[1])} xLabel="f (Hz)" yLabel="∠H (°)" />
            <VLine x={lpA} series="lib-c3" dotted from={-180} to={0} />
            <VLine x={amA} series="lib-c3" dotted from={-180} to={0} />
            <Curve pts={sampleFn((x) => lpfPhase(10 ** x), X[0], X[1], 300)} series="lib-c1" width={3} />
            <Curve pts={sampleFn((x) => ampPhase(10 ** x), X[0], X[1], 300)} series="lib-c2" width={3} />
            {LP_PTS.map((f) => (
              <PDot key={f} at={[lg(f), lpfPhase(f)]} series="lib-c1" r={4.5} label={`${fix(lpfPhase(f), 1)}°`} offset={[8, -8]} />
            ))}
            {AMP_PTS.map((f) => (
              <PDot key={f} at={[lg(f), ampPhase(f)]} series="lib-c2" r={4.5} label={`${fix(ampPhase(f), 1)}°`} offset={[8, 18]} />
            ))}
          </Plane>
        </Panel>
      </div>
      <Key items={[{ role: 'c1', text: 'low-pass: 1/(1 + (f/4081)²), R = 3.9 kΩ, C₁ = C₂ = 10 nF' }, { role: 'c2', text: 'volume control: (f/72.3)/√(1 + (f/72.3)²)' }, { role: 'c3', text: 'corner lines 4081 Hz and 72.3 Hz', dashed: true }]} />
      <div className="mt-3">
        <Table
          caption="Marked points"
          head={['stage', 'f (Hz)', '|H|', 'dB', '∠H']}
          rows={rows.map(([stage, f, m, p]) => [stage, grouped(f, 5), three(m), fix(dB(m), 2), `${fix(p, 1)}°`])}
        />
      </div>
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch12Visual({ id }: { id: string }) {
  switch (id) {
    case 'f12-1':
      return <F121Fig />
    case 'f12-2':
      return <F122Fig />
    case 'f12-3':
      return <F123Fig />
    case 'i12-1':
      return <I121Fig />
    case 'f12-4':
      return <F124Fig />
    case 'i12-2':
      return <I122Fig />
    case 'f12-5':
      return <F125Fig />
    case 'f12-6':
      return <F126Fig />
    case 'f12-7':
      return <F127Fig />
    default:
      return null
  }
}
