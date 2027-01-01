import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid } from '@/components/long-form/chart-kit'
import { InlineMath } from '@/components/portable-text/math'
import { Plane, PlaneText, Poly } from '@/components/library/viz-kit'
import { Curve, HLine, VLine, sampleFn, type Pt as XY } from '@/components/library/plot-kit'
import { LogField } from '@/components/library/visuals/uc05/fields'
import { Arr, Dt, Fig, Frame, Key, PDot, Panel, Reading, Res, T, Table, VSrc, Wire } from './shared'
import { Axes, type AxisTick } from './axes'
import { Fld } from './controls'
import { sig } from './fmt'
import { decadeTicks, fix, linTicks, minorDecades, piTicks } from './plotutil'
import {
  BOOST,
  KNEE_FACTOR,
  LINE_N,
  boostAt,
  boostCycles,
  boostEstimate,
  boostW0,
  conductionIntervals,
  crosstalkPeak,
  crosstalkSlow,
  diodeExp,
  farSteps,
  halfWave,
  inSteps,
  leadV,
  line,
  pulseCurrent,
  rectOut,
  rectifier,
} from './math-ch14'

const lg = Math.log10
const rect = (a: number, b: number, lo: number, hi: number): [number, number][] => [[a, lo], [b, lo], [b, hi], [a, hi]]

/* ───────────────────────── f14-1 : three descriptions of one diode ───────────────────────── */

function DiodeIcon({ battery }: { battery?: boolean }) {
  const s = { stroke: 'var(--color-ink)' }
  return (
    <svg width={battery ? 62 : 40} height="18" viewBox={battery ? '0 0 62 18' : '0 0 40 18'} aria-hidden="true" className="shrink-0">
      <g fill="none" strokeWidth="1.6" style={s}>
        {battery ? (
          <>
            <line x1="1" x2="9" y1="9" y2="9" />
            <circle cx="16" cy="9" r="6.5" />
            <line x1="22.5" x2="28" y1="9" y2="9" />
            <polygon points="28,3 28,15 40,9" />
            <line x1="40" x2="40" y1="3" y2="15" />
            <line x1="40" x2="61" y1="9" y2="9" />
          </>
        ) : (
          <>
            <line x1="1" x2="12" y1="9" y2="9" />
            <polygon points="12,3 12,15 24,9" />
            <line x1="24" x2="24" y1="3" y2="15" />
            <line x1="24" x2="39" y1="9" y2="9" />
          </>
        )}
      </g>
    </svg>
  )
}

function ModelKey({ items }: { items: { color: string; dashed?: boolean; icon: ReactNode; text: string }[] }) {
  return (
    <ul className="mt-2 space-y-1.5 text-sm text-ink-muted" aria-label="Legend">
      {items.map((it) => (
        <li key={it.text} className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <svg width="22" height="10" aria-hidden="true" className="shrink-0">
            <line x1="1" x2="21" y1="5" y2="5" strokeWidth="3" strokeDasharray={it.dashed ? '5 3' : undefined} style={{ stroke: it.color }} />
          </svg>
          <span>{it.text}</span>
          {it.icon}
        </li>
      ))}
    </ul>
  )
}

function F141Fig() {
  const X: [number, number] = [-1, 1]
  const Y: [number, number] = [-2, 30]
  const pts: { id: string; v: number; off: [number, number]; anchor: 'start' | 'middle' | 'end' }[] = [
    { id: 'A', v: 0.4, off: [0, 17], anchor: 'middle' },
    { id: 'B', v: 0.5, off: [-8, -6], anchor: 'end' },
    { id: 'C', v: 0.5181, off: [9, 4], anchor: 'start' },
    { id: 'D', v: 0.6, off: [-9, 5], anchor: 'end' },
  ]
  return (
    <Fig
      id="f14-1"
      number="14.1"
      title="Three descriptions of one diode: the exponential law, the offset model and the ideal model."
      note="The horizontal axis is the voltage across the diode and the vertical axis is the current through it, positive in the forward direction. The three curves are three descriptions of the same device, and the piecewise-linear models replace the exponential's knee by a corner."
    >
      <Plane bare clip={false} x={X} y={Y} equal={false} aspect={0.85} maxHeight={420} label="Diode current in milliamperes against diode voltage from −1 to 1 volt. Exponential law with I_S = 1 picoampere and V_T = 25 millivolts (orange): 0.00889 mA at 0.4 V, 0.485 mA at 0.5 V, 1.000 mA at 0.5181 V and 26.49 mA at 0.6 V. Offset model (blue, dashed): zero current below 0.6 V, then a vertical line. Ideal model (green, dashed): zero current below 0 V, then a vertical line. The shaded band from 0.5 V to 0.6 V is the knee, where the current multiplies by 54.6 for every 0.1 V.">
        <Axes x={X} y={Y} xTicks={[-1, -0.75, -0.5, -0.25, 0, 0.25, 0.5, 0.75, 1].map((v) => ({ v, label: v === 0 ? '0' : fix(v, 2) }))} yTicks={[0, 5, 10, 15, 20, 25, 30].map((v) => ({ v, label: String(v) }))} xLabel="v_D (V)" yLabel="i_D (mA)" />
        <Poly pts={rect(0.5, 0.6, -2, 30)} series="lib-c4" opacity={0.12} width={0} />
        <PlaneText at={[0.55, 30]} anchor="middle" offset={[0, 13]} series="lib-c4">knee</PlaneText>
        <Curve pts={[[-1, 0], [0.6, 0], [0.6, 30]]} series="lib-c1" dashed width={2.5} />
        <Curve pts={[[-1, 0], [0, 0], [0, 30]]} series="lib-c3" dashed width={2.5} />
        <Curve pts={sampleFn((v) => diodeExp(v) * 1e3, -1, 0.6, 320)} series="lib-c2" width={3} />
        <PlaneText at={[-1, 0]} anchor="start" offset={[6, -8]}>about −1 pA, invisible here</PlaneText>
        {pts.map((p) => (
          <PDot key={p.id} at={[p.v, diodeExp(p.v) * 1e3]} series="lib-c2" r={4} label={p.id} offset={p.off} anchor={p.anchor} />
        ))}
      </Plane>
      <ModelKey
        items={[
          { color: 'var(--lib-c2)', icon: <DiodeIcon />, text: 'exponential' },
          { color: 'var(--lib-c1)', dashed: true, icon: <DiodeIcon battery />, text: 'offset 0.6 V' },
          { color: 'var(--lib-c3)', dashed: true, icon: <DiodeIcon />, text: 'ideal' },
        ]}
      />
      <Reading items={[`The knee (shaded band, 0.5 V to 0.6 V): the exponential current multiplies by ${fix(KNEE_FACTOR, 1)} for every 0.1 V.`]} />
      <div className="mt-3">
        <Table
          caption="Marked points on the exponential"
          head={['point', 'v_D (V)', 'i_D (mA)']}
          rows={[
            ['A', '0.4', '0.00889'],
            ['B', '0.5', '0.485'],
            ['C', '0.5181', '1.000'],
            ['D', '0.6', '26.49'],
          ]}
        />
      </div>
    </Fig>
  )
}

/* ───────────────────────── f14-2 : the half-wave rectifier ───────────────────────── */

function F142Fig() {
  const A = 5
  const Vd = 0.6
  const h = useMemo(() => halfWave(A, Vd), [])
  const W: [number, number] = [0, 4 * Math.PI]
  const Y: [number, number] = [-5.5, 5.5]
  const th = h.theta0
  const ons: [number, number][] = [[th, Math.PI - th], [2 * Math.PI + th, 3 * Math.PI - th]]
  const deg = (r: number) => fix((r * 180) / Math.PI, 1)
  return (
    <Fig
      id="f14-2"
      number="14.2"
      title="A half-wave rectifier with an offset diode: input, output and the intervals in which the diode conducts."
      note="The input is a 5 V peak sinusoid and the diode is the offset model. Notice that the output is zero for slightly more than half of the cycle (the two 6.9° slivers lie at either end of each positive half-cycle) and that its peak is 0.6 V below the input's peak."
    >
      <Plane bare clip={false} x={W} y={Y} equal={false} aspect={0.8} maxHeight={400} label={`Input 5 sin ωt (blue) and output max(5 sin ωt − 0.6, 0) (orange) against ωt from 0 to 4π. The diode conducts (green background) from θ₀ = ${fix(th, 4)} rad (${deg(th)} degrees) to π − θ₀, and again one cycle later: ${deg(h.angle)} degrees, a fraction ${fix(h.fraction, 4)} of the cycle. The output peaks at ${fix(h.peak, 1)} volts; its average is ${fix(h.mean, 3)} volts (dotted red line). A dashed line at 0.6 volts marks the turn-on level.`}>
        <Axes x={W} y={Y} xTicks={piTicks(8)} yTicks={[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((v) => ({ v, label: v === 0 ? '0' : fix(v, 0) }))} xLabel="ωt (rad)" yLabel="v (V)" />
        {ons.map(([a, b]) => (
          <Poly key={a} pts={rect(a, b, -5.5, 5.5)} series="lib-c3" opacity={0.14} width={0} />
        ))}
        <HLine y={Vd} series="lib-ink" from={0} to={4 * Math.PI} />
        <HLine y={h.mean} series="lib-c4" dotted width={2} from={0} to={4 * Math.PI} />
        <PlaneText at={[4 * Math.PI, h.mean]} anchor="end" series="lib-c4" offset={[-4, -6]}>average {fix(h.mean, 3)} V</PlaneText>
        <VLine x={th} series="lib-ink" dotted from={-5.5} to={-4.2} />
        <VLine x={Math.PI - th} series="lib-ink" dotted from={-5.5} to={-4.2} />
        <PlaneText at={[th, -5.5]} anchor="start" offset={[3, -4]}>on</PlaneText>
        <PlaneText at={[Math.PI - th, -5.5]} anchor="end" offset={[-3, -4]}>off</PlaneText>
        <PlaneText at={[1.5 * Math.PI, 2.6]} anchor="middle">diode off</PlaneText>
        <PlaneText at={[Math.PI / 2, -2.6]} anchor="middle">diode on</PlaneText>
        <PlaneText at={[2.5 * Math.PI, -2.6]} anchor="middle">diode on</PlaneText>
        <Curve pts={sampleFn((x) => 5 * Math.sin(x), 0, 4 * Math.PI, 400)} series="lib-c1" width={2.5} />
        <Curve pts={sampleFn((x) => Math.max(5 * Math.sin(x) - Vd, 0), 0, 4 * Math.PI, 800)} series="lib-c2" width={3} />
      </Plane>
      <Key items={[{ role: 'c1', text: 'input' }, { role: 'c2', text: 'output' }, { role: 'c3', text: 'diode conducts (shaded)' }, { role: 'c4', text: 'average output', dashed: true }]} />
      <Reading
        items={[
          `θ₀ = asin(0.6/5) = ${fix(th, 4)} rad (${deg(th)}°). Conduction angle π − 2θ₀ = ${deg(h.angle)}°, a fraction ${fix(h.fraction, 4)} of the cycle.`,
          `Peak of v_O: ${fix(h.peak, 1)} V. Average over a cycle: ${fix(h.mean, 3)} V. Dashed line: the 0.6 V turn-on level.`,
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i14-1 : smoothing capacitor ───────────────────────── */

const RC_DEFAULT = { A: 5, Vd: 0.6, f: 100, R: 1e4, C: 10 } // C in µF

function I141Fig() {
  const [s, setS] = useState(RC_DEFAULT)
  const set = (p: Partial<typeof RC_DEFAULT>) => setS((q) => ({ ...q, ...p }))
  const prm = useMemo(() => ({ A: s.A, Vd: s.Vd, f: s.f, R: s.R, C: s.C * 1e-6 }), [s])
  const r = useMemo(() => rectifier(prm), [prm])
  const na = !r.conducts
  const k = 1e3
  const X: [number, number] = [0, 2 * r.T * k]
  const xT = linTicks(0, 2 * r.T * k, 5, (v) => fix(v, v < 10 && v !== Math.round(v) ? 1 : 0))
  const vT = linTicks(0, s.A, 5, (v) => fix(v, v === Math.round(v) ? 0 : 1))
  const data = useMemo(() => {
    if (na) return null
    const vi = sampleFn((t) => (s.A * Math.cos(r.w * t) >= 0 ? s.A * Math.cos(r.w * t) : NaN), 0, 2 * r.T, 400).map(([t, v]) => [t * k, v] as XY)
    const vo = sampleFn((t) => rectOut(r, prm, t), 0, 2 * r.T, 800).map(([t, v]) => [t * k, v] as XY)
    const iv = conductionIntervals(r)
    const times = new Set<number>(sampleFn((t) => t, 0, 2 * r.T, 300).map(([t]) => t))
    for (const [a, b] of iv) for (let j = 0; j <= 80; j++) times.add(a + ((b - a) * j) / 80)
    const cur = [...times].sort((p, q) => p - q).map((t) => [t * k, pulseCurrent(r, t)] as XY)
    return { vi, vo, iv, cur }
  }, [na, r, prm, s.A])
  const peak = na ? 1 : (2 * r.T) / ((r.T - r.t1) + r.tOff)
  const iMax = Math.max(1.2, peak * 1.1)
  const iT = linTicks(0, iMax, 4, (v) => fix(v, v === Math.round(v) ? 0 : 1))
  const deg = (v: number) => fix((v * 180) / Math.PI, 1)
  return (
    <Fig
      id="i14-1"
      number="14.3"
      kind="Interactive"
      title="Smooth a rectified sinusoid with a capacitor and see the ripple and the diode's current pulses."
      note="The orange curve is the voltage across the load. Increase C and the ripple shrinks in proportion, but the diode now conducts for a shorter part of the cycle and the current pulses become taller."
    >
      <ControlGrid max={2}>
        <Fld name="A" label="Input amplitude A" value={s.A} min={2} max={20} step={0.1} unit="V" dec={1} onChange={(A) => set({ A })} />
        <Fld name="V_D" label="Diode offset V_D" value={s.Vd} min={0} max={1} step={0.05} unit="V" dec={2} onChange={(Vd) => set({ Vd })} />
        <LogField label="Frequency f" value={s.f} min={50} max={1000} unit="Hz" onChange={(f) => set({ f })} />
        <LogField label="Load resistance R" value={s.R} min={1e3} max={1e5} unit="Ω" onChange={(R) => set({ R })} />
        <LogField label="Capacitance C" value={s.C} min={0.1} max={2000} unit="µF" onChange={(C) => set({ C })} />
      </ControlGrid>
      <div className="mt-3">
        <ResetButton onClick={() => setS(RC_DEFAULT)} />
      </div>
      {na ? <p role="status" className="mt-2 text-sm text-accent">the diode never conducts: output is zero</p> : null}
      {data ? (
        <div className="mt-4 space-y-4">
          <Panel title="Input and output voltage">
            <Plane bare clip={false} x={X} y={[0, s.A]} equal={false} aspect={0.55} maxHeight={320} label={`Input A cos ωt (blue, dashed, positive part) and output voltage (orange) against time over two periods, 0 to ${fix(2 * r.T * k, 2)} milliseconds. The diode conducts in the shaded intervals; the output then follows the input minus ${fix(s.Vd, 2)} volts and otherwise decays through the load. Exact ripple ${fix(r.ripple, 3)} volts, output peak ${fix(r.Vp, 3)} volts.`}>
              <Axes x={X} y={[0, s.A]} xTicks={xT} yTicks={vT} xLabel="t (ms)" yLabel="v (V)" />
              {data.iv.map(([a, b]) => (
                <Poly key={a} pts={rect(a * k, b * k, 0, s.A)} series="lib-c3" opacity={0.16} width={0} />
              ))}
              <Curve pts={data.vi} series="lib-c1" dashed width={2} />
              <Curve pts={data.vo} series="lib-c2" width={3} />
            </Plane>
          </Panel>
          <Panel title="Diode current, in units of the average load current">
            <Plane bare clip={false} x={X} y={[0, iMax]} equal={false} aspect={0.4} maxHeight={240} label={`Diode current in units of the average load current against time: raised-cosine pulses over each conduction interval, each with the same area as one cycle of average current (dashed red line at 1). The mean current during conduction is ${fix(r.ratio, 1)} times the average.`}>
              <Axes x={X} y={[0, iMax]} xTicks={xT} yTicks={iT} xLabel="t (ms)" yLabel="i_D / I_avg" />
              <HLine y={1} series="lib-c4" from={0} to={X[1]} />
              {data.iv.map(([a, b]) => (
                <Poly key={a} pts={rect(a * k, b * k, 0, iMax)} series="lib-c3" opacity={0.1} width={0} />
              ))}
              <Curve pts={data.cur} series="lib-c3" width={3} />
            </Plane>
          </Panel>
        </div>
      ) : null}
      <Key items={[{ role: 'c1', text: 'input (positive part)', dashed: true }, { role: 'c2', text: 'output across the load' }, { role: 'c3', text: 'diode conducts / diode current' }, { role: 'c4', text: 'average load current', dashed: true }]} />
      <div className="mt-3">
        <StatGrid cols={3}>
          <Stat label="Output peak V_p = A − V_D" value={na ? 'n/a' : `${fix(r.Vp, 3)} V`} />
          <Stat label="Exact ripple" value={na ? 'n/a' : `${fix(r.ripple, 3)} V`} />
          <Stat
            label="Formula ripple V_p/(fRC)"
            value={na ? 'n/a' : `${fix(r.rippleFormula, 3)} V`}
            sub={!na && r.formulaInvalid ? 'formula invalid: RC is not much longer than T' : undefined}
          />
          <Stat label="Minimum output voltage" value={na ? 'n/a' : `${fix(r.vMin, 3)} V`} />
          <Stat label="Conduction angle" value={na ? 'n/a' : `${fix(r.angle, 4)} rad, ${deg(r.angle)}°`} />
          <Stat label="Mean diode current / average load current 2π/angle" value={na ? 'n/a' : fix(r.ratio, 1)} />
        </StatGrid>
      </div>
      {!na && r.formulaInvalid ? <p role="status" className="mt-2 text-sm text-accent">formula invalid: RC is not much longer than T (RC = {sig(r.RC * 1e3, 3)} ms, 3T = {sig(3 * r.T * 1e3, 3)} ms); the exact value is still shown.</p> : null}
    </Fig>
  )
}

/* ───────────────────────── f14-3 : the unloaded boost converter ───────────────────────── */

function F143Fig() {
  const b = BOOST
  const k = 1e3
  const cyc = useMemo(() => boostCycles(10), [])
  const tEnd = 3.2e-3
  const X: [number, number] = [0, 3.2]
  const dom: [number, number] = [0, 3.95]
  const xT: AxisTick[] = [0, 0.4, 0.8, 1.2, 1.6, 2, 2.4, 2.8, 3.2].map((v) => ({ v, label: v === 0 ? '0' : fix(v, 1) }))
  const samples = useMemo(() => sampleFn((t) => t, 0, tEnd, 960).map(([t]) => ({ t, ...boostAt(cyc, t) })), [cyc])
  const iPts: XY[] = samples.map((p) => [p.t * k, p.i * 1e3])
  const vPts: XY[] = samples.map((p) => [p.t * k, p.v])
  const ends = [0, 1, 2].map((n) => ({ t: (n * b.TP + b.T + cyc[n].tII) * k, v1: cyc[n].v1, est: boostEstimate(n + 1) }))
  const w0 = boostW0()
  const bands = [
    { a: 0, b: b.T * k, role: 'lib-c1' as const, lab: 'I' },
    { a: b.T * k, b: (b.T + cyc[0].tII) * k, role: 'lib-c2' as const, lab: 'II' },
    { a: (b.T + cyc[0].tII) * k, b: b.TP * k, role: 'lib-c3' as const, lab: 'III' },
  ]
  return (
    <Fig
      id="f14-3"
      number="14.4"
      title="Three cycles of the unloaded boost converter: inductor current, output voltage and the three states."
      note="In state I the source charges the inductor; in state II the inductor current flows through the diode into the capacitor; in state III nothing moves. The orange steps get smaller because the output grows only as the square root of the number of pulses."
    >
      <div className="space-y-4">
        <Panel title="Inductor current i (mA)">
          <Plane bare clip={false} x={dom} y={[0, 6]} equal={false} aspect={0.42} maxHeight={240} label="Inductor current in milliamperes against time from 0 to 3.2 milliseconds. In each 1 millisecond cycle the current ramps up to 5.00 milliamperes in the first 0.1 milliseconds (state I), then rings back to zero in about a third of a millisecond (state II), then stays at zero (state III). The shaded bands mark the three states in the first cycle.">
            <Axes x={X} y={[0, 6]} xTicks={xT} yTicks={[0, 1, 2, 3, 4, 5, 6].map((v) => ({ v, label: String(v) }))} yLabel="i (mA)" />
            {bands.map((s) => (
              <Poly key={s.lab} pts={rect(s.a, s.b, 0, 6)} series={s.role} opacity={0.16} width={0} />
            ))}
            {bands.map((s) => (
              <PlaneText key={s.lab} at={[(s.a + s.b) / 2, 6]} anchor="middle" offset={[0, 13]}>{s.lab}</PlaneText>
            ))}
            <Curve pts={iPts} series="lib-c3" width={3} />
          </Plane>
        </Panel>
        <Panel title="Output voltage v_O (V)">
          <Plane bare clip={false} x={dom} y={[0, 14]} equal={false} aspect={0.55} maxHeight={320} label={`Output voltage against time from 0 to 3.2 milliseconds, starting at 5 volts. It is flat in state I, arcs upward in state II and is flat in state III, ending the three cycles at ${fix(cyc[0].v1, 3)}, ${fix(cyc[1].v1, 3)} and ${fix(cyc[2].v1, 3)} volts. Dashed red markers: the energy-only estimate, which is lower by exactly 5 volts. Margin marks: cycle 4 ends at ${fix(cyc[3].v1, 3)} volts and cycle 10 at ${fix(cyc[9].v1, 3)} volts.`}>
            <Axes x={X} y={[0, 14]} xTicks={xT} yTicks={[0, 2, 4, 6, 8, 10, 12, 14].map((v) => ({ v, label: String(v) }))} xLabel="t (ms)" yLabel="v_O (V)" />
            {bands.map((s) => (
              <Poly key={s.lab} pts={rect(s.a, s.b, 0, 14)} series={s.role} opacity={0.16} width={0} />
            ))}
            {[cyc[3].v1, cyc[9].v1].map((v, j) => (
              <g key={v}>
                <HLine y={v} series="lib-c4" from={3.2} to={3.55} />
                <PlaneText at={[3.58, v]} anchor="start" offset={[0, 4]}>{j === 0 ? 'n=4' : 'n=10'}</PlaneText>
              </g>
            ))}
            <Curve pts={ends.map((e) => [e.t, e.est] as XY)} series="lib-c4" dashed width={1.5} />
            {ends.map((e, j) => (
              <PDot key={j} at={[e.t, e.est]} series="lib-c4" r={3.5} />
            ))}
            <Curve pts={vPts} series="lib-c2" width={3} />
            {ends.map((e, j) => (
              <PDot key={j} at={[e.t, e.v1]} series="lib-c2" r={4} label={fix(e.v1, 3)} offset={[0, -9]} anchor="middle" />
            ))}
          </Plane>
        </Panel>
      </div>
      <Key
        items={[
          { role: 'c3', text: 'inductor current' },
          { role: 'c2', text: 'output voltage' },
          { role: 'c4', text: 'energy-only estimate V_I ω₀T √n (differs by exactly V_I)', dashed: true },
          { role: 'c1', text: 'state I (shaded blue)' },
        ]}
      />
      <Reading
        items={[
          `V_I = 5 V, L = 100 mH, C = 0.47 µF, T = 0.1 ms; period 1.0 ms (compressed from the demo's 20 ms). ω₀ = ${fix(w0, 1)} rad/s, ω₀T = ${fix(w0 * b.T, 4)}.`,
          `End-of-cycle output: ${fix(cyc[0].v1, 3)}, ${fix(cyc[1].v1, 3)}, ${fix(cyc[2].v1, 3)} V (cycles 1–3). Margin marks: n = 4: ${fix(cyc[3].v1, 3)} V; n = 10: ${fix(cyc[9].v1, 3)} V.`,
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i14-2 : a step down a transmission line ───────────────────────── */

type End = 'open' | 'short' | 'R'
const LN_DEFAULT = { V: 5, RS: 25, Z0: 50, RLv: 50, end: 'open' as End }
const btn = 'label-mono rounded-sm border border-line-strong px-3 py-1.5 text-ink-muted transition-colors hover:text-ink'

function LineSketch({ V, RS, Z0, end, RL }: { V: number; RS: number; Z0: number; end: End; RL: number }) {
  return (
    <Frame w={270} h={118} label={`Schematic: a ${fix(V, 1)} volt step source behind R_S = ${fix(RS, 0)} ohms drives a lossless line of characteristic impedance Z₀ = ${fix(Z0, 0)} ohms, ending in ${end === 'open' ? 'an open circuit' : end === 'short' ? 'a short circuit' : `R_L = ${sig(RL, 3)} ohms`}.`} maxWidth={330}>
      <VSrc at={[24, 62]} plus="up" role="c1" r={11} />
      <Wire pts={[[24, 51], [24, 28], [44, 28]]} />
      <Res a={[44, 28]} b={[96, 28]} role="c1" />
      <T x={70} y={14}>R_S</T>
      <Wire pts={[[96, 28], [196, 28]]} />
      <Wire pts={[[24, 73], [24, 100], [196, 100]]} />
      <rect x={110} y={40} width={72} height={48} rx={4} strokeWidth={1.6} strokeDasharray="5 4" style={{ fill: 'none', stroke: 'var(--color-ink-muted)' }} />
      <T x={146} y={60}>Z₀, delay T</T>
      <T x={146} y={76} role="muted">line</T>
      {end === 'short' ? (
        <Wire pts={[[196, 28], [196, 100]]} role="c4" w={2.4} />
      ) : end === 'open' ? (
        <g>
          <Dt at={[196, 28]} open />
          <Dt at={[196, 100]} open />
          <T x={216} y={68} anchor="start" role="muted">open</T>
        </g>
      ) : (
        <g>
          <Wire pts={[[196, 28], [210, 28]]} />
          <Res a={[210, 28]} b={[210, 100]} role="c2" />
          <Wire pts={[[196, 100], [210, 100]]} />
          <T x={222} y={68} anchor="start">R_L</T>
        </g>
      )}
    </Frame>
  )
}

function I142Fig() {
  const [s, setS] = useState(LN_DEFAULT)
  const set = (p: Partial<typeof LN_DEFAULT>) => setS((q) => ({ ...q, ...p }))
  const RL = s.end === 'open' ? Infinity : s.end === 'short' ? 0 : s.RLv
  const L = useMemo(() => line({ V: s.V, RS: s.RS, Z0: s.Z0, RL }), [s.V, s.RS, s.Z0, RL])
  const TM = 12
  const farPts = farSteps(L.far, TM) as XY[]
  const inPts = inSteps(L.inn, TM) as XY[]
  const all = [...farPts, ...inPts].map((p) => p[1])
  const lo = Math.min(-1, Math.min(...all) - 0.1 * s.V)
  const hi = Math.max(1.6 * s.V, Math.max(...all) + 0.1 * s.V)
  const Y: [number, number] = [lo, hi]
  const yT = linTicks(lo, hi, 5, (v) => fix(v, v === Math.round(v) ? 0 : 1))
  const xT: AxisTick[] = [0, 2, 4, 6, 8, 10, 12].map((v) => ({ v, label: String(v) }))
  const bandLo = 0.3 * s.V
  const bandHi = 0.7 * s.V
  const inv = s.RS === s.Z0 && s.end === 'open'
  const rows = Array.from({ length: LINE_N }, (_, k) => [String(k), `${2 * k + 1}T`, fix(L.far[k], 3), `${2 * k}T`, fix(L.inn[k], 3)])
  const plot = (title: string, pts: XY[], series: 'lib-c1' | 'lib-c2', what: string) => (
    <Panel title={title}>
      <Plane bare clip={false} x={[0, TM]} y={Y} equal={false} aspect={0.5} maxHeight={280} label={`${what} against time in units of the one-way delay T, 0 to 12. The dashed red line is the DC lumped answer ${fix(L.dc, 3)} volts; the light red band between 0.3 V and 0.7 V (illustrative thresholds) is the forbidden region of the static discipline.`}>
        <Axes x={[0, TM]} y={Y} xTicks={xT} yTicks={yT} xLabel="t/T" yLabel="v (V)" />
        <Poly pts={rect(0, TM, bandLo, bandHi)} series="lib-c4" opacity={0.1} width={0} />
        <HLine y={L.dc} series="lib-c4" from={0} to={TM} />
        <HLine y={0} series="lib-ink" dotted from={0} to={TM} />
        <Curve pts={pts} series={series} width={3} />
      </Plane>
    </Panel>
  )
  return (
    <Fig
      id="i14-2"
      number="14.5"
      kind="Interactive"
      title="Send a step down a line and watch the voltage at both ends bounce."
      note="Times are in units of the one-way delay T and voltages in volts. Choose R_S = Z₀ with an open end to see the lecture's double take at the input; choose R_L = Z₀ to make the second step disappear."
    >
      <ControlGrid max={2}>
        <Fld name="V" label="Source voltage V" value={s.V} min={1} max={10} step={0.5} unit="V" dec={1} onChange={(V) => set({ V })} />
        <LogField label="Source resistance R_S" value={s.RS} min={5} max={200} unit="Ω" onChange={(RS) => set({ RS })} />
        <Fld name="Z₀" label="Line impedance Z₀" value={s.Z0} min={25} max={150} step={5} unit="Ω" dec={0} onChange={(Z0) => set({ Z0 })} />
        <LogField label={`Load resistance R_L${s.end === 'R' ? '' : s.end === 'open' ? ' (now: open)' : ' (now: short)'}`} value={s.RLv} min={5} max={1000} unit="Ω" onChange={(RLv) => set({ RLv, end: 'R' })} />
      </ControlGrid>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" className={btn} aria-pressed={s.end === 'open'} onClick={() => set({ end: 'open' })}>open</button>
        <button type="button" className={btn} aria-pressed={s.end === 'short'} onClick={() => set({ end: 'short' })}>short</button>
        <button type="button" className={btn} onClick={() => set({ end: 'R', RLv: s.Z0 })}>match Z₀</button>
        <ResetButton onClick={() => setS(LN_DEFAULT)} />
      </div>
      <div className="mt-3 space-y-1" aria-live="polite">
        {s.end === 'short' ? <p role="status" className="text-sm text-accent">far end is held at 0 V; reflections are inverted</p> : null}
        {L.lossless ? <p role="status" className="text-sm text-accent">lossless bouncing: no steady state is reached</p> : null}
        {inv ? <p role="status" className="text-sm text-accent">source-terminated line: no reflection returns after 2T</p> : null}
      </div>
      <div className="mt-3">
        <LineSketch V={s.V} RS={s.RS} Z0={s.Z0} end={s.end} RL={s.RLv} />
      </div>
      <div className="mt-4 space-y-4">
        {plot('Far end v_far', farPts, 'lib-c2', 'Far-end voltage')}
        {plot('Input node v_in', inPts, 'lib-c1', 'Input-node voltage')}
      </div>
      <Key items={[{ role: 'c1', text: 'input node' }, { role: 'c2', text: 'far end' }, { role: 'c4', text: `DC lumped answer ${fix(L.dc, 3)} V`, dashed: true }]} />
      <Reading items={['Shaded band: 0.3 V to 0.7 V, the forbidden region between V_IL and V_IH. The thresholds are illustrative.']} />
      <div className="mt-3">
        <StatGrid cols={3}>
          <Stat label="Launched wave a₀" value={`${fix(L.a0, 3)} V`} />
          <Stat label="Γ_S, Γ_L" value={`${fix(L.gS, 3)}, ${L.gL >= 0 ? '+' : ''}${fix(L.gL, 3)}`} />
          <Stat label="DC lumped value" value={`${fix(L.dc, 3)} V`} />
          <Stat label="Far end at T, 3T, 5T, 7T" value={L.far.slice(0, 4).map((v) => fix(v, 3)).join(', ') + ' V'} />
          <Stat label="Input node at 0, 2T, 4T" value={L.inn.slice(0, 3).map((v) => fix(v, 3)).join(', ') + ' V'} />
          <Stat label="Largest far-end overshoot above V" value={`${fix(L.overshoot * 100, 1)}%`} />
        </StatGrid>
      </div>
      <div className="mt-3">
        <Table caption="First six values" head={['k', 'far-end time', 'far end (V)', 'input time', 'input (V)']} rows={rows} />
      </div>
    </Fig>
  )
}

/* ───────────────────────── f14-4 : supply dip from a lead's inductance ───────────────────────── */

function F144Fig() {
  const X: [number, number] = [0, 100]
  const xT: AxisTick[] = [0, 20, 40, 60, 80, 100].map((v) => ({ v, label: String(v) }))
  const xG = [10, 30, 50, 70, 90]
  const main = { L: 200e-9, tr: 10e-9, dI: 0.1 }
  const iPts: XY[] = [[0, 0], [20, 0], [30, 100], [60, 100], [70, 0], [100, 0]]
  const vlPts: XY[] = [[0, 0], [20, 0], [20, 2], [30, 2], [30, 0], [60, 0], [60, -2], [70, -2], [70, 0], [100, 0]]
  const vcPts: XY[] = vlPts.map(([t, v]) => [t, 5 - v] as XY)
  const lead: XY[] = [[0, 0], [20, 0], [20, 0.2], [30, 0.2], [30, 0], [60, 0], [60, -0.2], [70, -0.2], [70, 0], [100, 0]]
  const slow: XY[] = [[0, 0], [20, 0], [20, 0.2], [100, 0.2]]
  const mainV = leadV(25e-9, main)
  return (
    <Fig
      id="f14-4"
      number="14.6"
      title="Why a quiet gate's supply dips when its neighbour switches: current step, lead voltage and chip supply."
      evidence={['SYNTHESIS']}
      note="The supply itself stays at 5 V; the voltage changes between the supply and the chip because of the lead's inductance. Dips and spikes last as long as the edges."
    >
      <div className="space-y-4">
        <Panel title="Load current i (mA)">
          <Plane bare clip={false} x={X} y={[0, 120]} equal={false} aspect={0.4} maxHeight={220} label="Load current in milliamperes against time from 0 to 100 nanoseconds: 0 until 20 ns, a linear rise to 100 mA at 30 ns (10 ns edge), flat until 60 ns, a linear fall to 0 at 70 ns.">
            <Axes x={X} y={[0, 120]} xTicks={xT} xGrid={xG} yTicks={[0, 50, 100].map((v) => ({ v, label: String(v) }))} yLabel="i (mA)" />
            <Curve pts={iPts} series="lib-c3" width={3} />
          </Plane>
        </Panel>
        <Panel title={<>Voltage across the lead, <InlineMath latex="v_L = L\,di/dt" /> (V)</>}>
          <Plane bare clip={false} x={X} y={[-3.2, 3.2]} equal={false} aspect={0.5} maxHeight={260} label={`Voltage across a 200 nanohenry lead, L di/dt: +${fix(mainV, 1)} volts during the rising edge, 0 on the plateau, −2.0 volts during the falling edge (red). Fainter overlays: with the edge slowed to 100 ns the voltage is 0.2 volts, and with a 2 cm lead (20 nH) it is ±0.2 volts.`}>
            <Axes x={X} y={[-3.2, 3.2]} xTicks={xT} xGrid={xG} yTicks={[-2, -1, 0, 1, 2].map((v) => ({ v, label: v === 0 ? '0' : fix(v, 0) }))} yLabel="v_L (V)" />
            <Curve pts={slow} series="lib-c4" dashed width={1.5} opacity={0.6} />
            <Curve pts={lead} series="lib-c4" dotted width={2} opacity={0.7} />
            <Curve pts={vlPts} series="lib-c4" width={3} />
            <PlaneText at={[100, 0.2]} anchor="end" offset={[-3, -6]}>edge 100 ns</PlaneText>
            <PlaneText at={[45, 0]} anchor="middle" offset={[0, -14]}>lead 20 nH</PlaneText>
          </Plane>
        </Panel>
        <Panel title="Chip supply voltage, 5 V − v_L (V)">
          <Plane bare clip={false} x={X} y={[2, 8]} equal={false} aspect={0.55} maxHeight={300} label="Chip supply voltage against time: 5.0 volts on the plateau (nominal 5 V dashed blue), a dip to 3.0 volts during the rising edge of the load current (dip −2.0 volts, 40 percent of 5 volts) and a spike to 7.0 volts during the falling edge. Fainter overlays show the same plot with the edge slowed to 100 ns and with a 20 nanohenry lead; the dips are then only 0.2 volts.">
            <Axes x={X} y={[2, 8]} xTicks={xT} xGrid={xG} yTicks={[2, 3, 4, 5, 6, 7, 8].map((v) => ({ v, label: String(v) }))} xLabel="t (ns)" yLabel="v (V)" />
            <HLine y={5} series="lib-c1" from={0} to={100} />
            <Curve pts={slow.map(([t, v]) => [t, 5 - v] as XY)} series="lib-c2" dashed width={1.5} opacity={0.6} />
            <Curve pts={lead.map(([t, v]) => [t, 5 - v] as XY)} series="lib-c2" dotted width={2} opacity={0.7} />
            <Curve pts={vcPts} series="lib-c2" width={3} />
            <PlaneText at={[25, 3]} anchor="start" offset={[8, 4]}>dip: −2.0 V</PlaneText>
            <PlaneText at={[65, 7]} anchor="start" offset={[8, 4]}>spike: +2.0 V</PlaneText>
            <PlaneText at={[100, 4.8]} anchor="end" offset={[-3, 14]}>edge 100 ns</PlaneText>
            <PlaneText at={[45, 5.2]} anchor="middle" offset={[0, -8]}>lead 20 nH</PlaneText>
          </Plane>
        </Panel>
      </div>
      <Key
        items={[
          { role: 'c3', text: 'load current' },
          { role: 'c4', text: 'lead voltage v_L = L di/dt (L = 200 nH)' },
          { role: 'c2', text: 'chip supply' },
          { role: 'c1', text: 'nominal 5 V', dashed: true },
        ]}
      />
      <Reading
        items={[
          'Overlays: dashed, the edge slowed to 100 ns (dip 0.2 V; only the rising edge is drawn, the 100 ns falling edge would overlap it); dotted, a 2 cm lead of 20 nH (dip 0.2 V).',
          'The main-case dip is 2.0 V, 40% of 5 V. The inductance value is a beyond-the-course rule of thumb.',
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f14-5 : crosstalk spike against rise time ───────────────────────── */

const XT_PTS: [number, string][] = [[0.1, '4.758'], [0.5, '3.935'], [1, '3.161'], [2, '2.162'], [5, '0.9933'], [10, '0.4999'], [100, '0.05']]

function XtSketch() {
  return (
    <Frame w={270} h={96} label="Sketch: an aggressor signal drives a coupling capacitor C_c into the victim node, which is tied to ground through the resistor R_v." maxWidth={330}>
      <T x={8} y={20} anchor="start">aggressor</T>
      <Arr from={[8, 34]} to={[52, 34]} role="c1" />
      <Wire pts={[[52, 34], [96, 34]]} />
      <Wire pts={[[96, 20], [96, 48]]} w={2.4} />
      <Wire pts={[[108, 20], [108, 48]]} w={2.4} />
      <Wire pts={[[108, 34], [160, 34]]} />
      <T x={102} y={64}>C_c</T>
      <Dt at={[160, 34]} />
      <T x={178} y={22} anchor="start">victim</T>
      <Res a={[160, 34]} b={[160, 84]} role="c2" />
      <Wire pts={[[160, 84], [160, 90]]} />
      <T x={178} y={64} anchor="start">R_v</T>
    </Frame>
  )
}

function F145Fig() {
  const X: [number, number] = [-1, 2]
  const Y: [number, number] = [-2, 1]
  const xT = decadeTicks(-1, 2, (n) => ['0.1', '1', '10', '100'][n + 1])
  const yT = decadeTicks(-2, 1, (n) => ['0.01', '0.1', '1', '10'][n + 2])
  const xs = sampleFn((x) => x, -1, 2, 200).map(([x]) => x)
  const exact: XY[] = xs.map((x) => [x, lg(crosstalkPeak(10 ** x * 1e-9))] as XY)
  const slow: XY[] = xs.filter((x) => x >= lg(0.5)).map((x) => [x, lg(crosstalkSlow(10 ** x * 1e-9))] as XY)
  return (
    <Fig
      id="f14-5"
      number="14.7"
      title="How big is the crosstalk spike? Peak victim voltage against the aggressor's rise time."
      note="Both axes are logarithmic. The victim is a resistor R_v to ground coupled to the aggressor through C_c; the aggressor swings by 5 V in the time on the horizontal axis. Slowing the edge ten-fold cuts the spike ten-fold once the edge is slower than τ."
    >
      <Plane bare clip={false} x={X} y={Y} equal={false} aspect={0.85} maxHeight={420} label="Peak victim voltage in volts against aggressor rise time in nanoseconds, both axes logarithmic, 0.1 to 100 ns and 0.01 to 10 V. The exact curve (V τ/t_r)(1 − e^(−t_r/τ)) with V = 5 V and τ = 1 ns passes through 4.758 V at 0.1 ns, 3.935 V at 0.5 ns, 3.161 V at 1 ns, 2.162 V at 2 ns, 0.9933 V at 5 ns, 0.4999 V at 10 ns and 0.05 V at 100 ns. The slow-edge approximation V τ/t_r (green, dashed) has slope −1 and agrees beyond about 5 ns. A red dashed line marks the full 5 V swing; a vertical line marks t_r = τ = 1 ns.">
        <Axes x={X} y={Y} xTicks={xT} yTicks={yT} xGrid={minorDecades(-1, 2)} yGrid={minorDecades(-2, 1)} xLabel="t_r (ns)" yLabel="v_peak (V)" />
        <HLine y={lg(5)} series="lib-c4" from={-1} to={2} />
        <PlaneText at={[2, lg(5)]} anchor="end" series="lib-c4" offset={[-4, -6]}>full swing</PlaneText>
        <VLine x={0} series="lib-ink" dotted from={-2} to={1} />
        <PlaneText at={[0, -2]} anchor="start" offset={[5, -6]}>t_r = τ</PlaneText>
        <Curve pts={slow} series="lib-c3" dashed width={2.5} />
        <Curve pts={exact} series="lib-c2" width={3} />
        {XT_PTS.map(([ns, v], j) => (
          <PDot key={ns} at={[lg(ns), lg(Number(v.replace('−', '-')))]} series="lib-c2" r={4} label={String(j + 1)} offset={[0, -9]} anchor="middle" />
        ))}
      </Plane>
      <Key items={[{ role: 'c2', text: 'exact' }, { role: 'c3', text: 'slow-edge approximation V τ/t_r', dashed: true }, { role: 'c4', text: 'full swing, 5 V', dashed: true }]} />
      <Reading items={['Vertical dotted line at t_r = τ = 1 ns: the edge as fast as the victim\'s time constant. Here V = 5 V and τ = R_vC_c = 1 kΩ × 1 pF = 1 ns.']} />
      <div className="mt-3">
        <XtSketch />
      </div>
      <div className="mt-3">
        <Table caption="Marked points" head={['point', 't_r (ns)', 'v_peak (V)']} rows={XT_PTS.map(([ns, v], j) => [String(j + 1), String(ns), v])} />
      </div>
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch14Visual({ id }: { id: string }) {
  switch (id) {
    case 'f14-1':
      return <F141Fig />
    case 'f14-2':
      return <F142Fig />
    case 'i14-1':
      return <I141Fig />
    case 'f14-3':
      return <F143Fig />
    case 'i14-2':
      return <I142Fig />
    case 'f14-4':
      return <F144Fig />
    case 'f14-5':
      return <F145Fig />
    default:
      return null
  }
}
