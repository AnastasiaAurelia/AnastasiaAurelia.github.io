import { useEffect, useRef, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, Toggle } from '@/components/long-form/chart-kit'
import { ActionButton, ButtonRow, Plane, PlaneText, Poly, PolyLine, fmt } from '@/components/library/viz-kit'
import { Curve, HLine, VLine, sampleFn, type Pt as XY } from '@/components/library/plot-kit'
import { Dt, Fig, Frame, Gnd, Key, PDot, Panel, PanelGrid, Reading, Res, T, WARN, Wire, wrapText, type Pt } from './shared'
import { Cap, Sw } from './rlc-symbols'
import { Axes, type AxisTick } from './axes'
import { Fld } from './controls'
import {
  F81,
  LC_DEFAULT,
  MEM_DEFAULT,
  f81Full,
  f81Zir,
  f81Zsr,
  f83I,
  f83Us,
  f83V,
  lcAt,
  lcInfo,
  memMinNode,
  memRetention,
  memSim,
  memStart,
  memTau,
  memWriteNs,
  sci,
  type Lc,
  type Mem,
} from './math-ch08'

/* ───────────────────────── f8-1 : ZSR + ZIR = full response ───────────────────────── */

function F81Fig() {
  const t1 = F81.tau
  const full = f81Full(t1)
  const zsr = f81Zsr(t1)
  const zir = f81Zir(t1)
  return (
    <Fig
      id="f8-1"
      number="8.1"
      title="One RC step response split into its zero-state and zero-input parts."
      note="Horizontal axis is time after the step; vertical axis is capacitor voltage. The blue curve is the green curve plus the orange curve at every instant. The only thing the blue curve remembers from the past is its starting point, 2 V."
    >
      <Key
        items={[
          { role: 'c1', text: 'full response 6 − 4e^(−t/τ)' },
          { role: 'c3', text: 'zero-state part (ZSR) 6 − 6e^(−t/τ)' },
          { role: 'c2', text: 'zero-input part (ZIR) 2e^(−t/τ)' },
        ]}
      />
      <Plane x={[0, 50]} y={[0, 6.5]} equal={false} aspect={0.7} maxHeight={420} tickStep={[10, 1]} axisLabels={['t (ms)', 'v_C (V)']} label="Capacitor voltage after a 6 V step with τ = 10 ms and initial state 2 V, over 0 to 50 milliseconds. Full response starts at 2 V and ends at 6 V; the zero-state part starts at 0 V and ends at 6 V; the zero-input part starts at 2 V and decays to 0. At t = τ the values are 4.528 V (full), 3.793 V (zero-state) and 0.736 V (zero-input), which add up exactly.">
        <HLine y={F81.VI} series="lib-c3" />
        <VLine x={t1} series="lib-ink" dotted />
        <Curve pts={sampleFn(f81Zsr, 0, 50, 200)} series="lib-c3" width={2.25} />
        <Curve pts={sampleFn(f81Zir, 0, 50, 200)} series="lib-c2" width={2.25} />
        <Curve pts={sampleFn(f81Full, 0, 50, 200)} series="lib-c1" width={3.5} />
        <PolyLine pts={[[t1 + 1.2, zsr], [t1 + 1.8, zsr], [t1 + 1.8, zir], [t1 + 1.2, zir]]} series="lib-ink" width={1.25} />
        <PDot at={[t1, full]} series="lib-c1" r={5} label={`${fmt(full, 3)} V`} offset={[8, -8]} />
        <PDot at={[t1, zsr]} series="lib-c3" r={5} label={`${fmt(zsr, 3)} V`} offset={[8, 16]} />
        <PDot at={[t1, zir]} series="lib-c2" r={5} label={`${fmt(zir, 3)} V`} offset={[8, -8]} />
        <PDot at={[0, F81.v0]} series="lib-c1" r={5} label="state v_C(0) = 2 V" offset={[8, -8]} />
        <PlaneText at={[F81.tau * 5, F81.VI]} anchor="end" series="lib-c3" offset={[0, -6]}>V_I = 6 V</PlaneText>
        <PlaneText at={[t1 + 2, (zsr + zir) / 2]} offset={[4, 4]}>{`${fmt(zsr, 3)} + ${fmt(zir, 3)} = ${fmt(full, 3)}`}</PlaneText>
        <PlaneText at={[t1, 0]} anchor="middle" offset={[0, -8]}>τ = 10 ms</PlaneText>
      </Plane>
      <Reading items={['τ = RC = 2 kΩ × 5 μF = 10 ms, step V_I = 6 V, starting state v_C(0) = 2 V.']} />
    </Fig>
  )
}

/* ───────────────────────── i8-1 : leaky one-bit memory ───────────────────────── */

const T_END = 6

function I81Fig() {
  const [m, setM] = useState<Mem>(MEM_DEFAULT)
  const [reveal, setReveal] = useState(T_END)
  const raf = useRef<number | null>(null)
  const set = (patch: Partial<Mem>) => setM((q) => ({ ...q, ...patch }))
  useEffect(
    () => () => {
      if (raf.current !== null) cancelAnimationFrame(raf.current)
    },
    [],
  )
  const store = () => {
    if (raf.current !== null) cancelAnimationFrame(raf.current)
    const t0 = performance.now()
    setReveal(0)
    const step = (now: number) => {
      const r = Math.min(T_END, ((now - t0) / 2500) * T_END)
      setReveal(r)
      raf.current = r < T_END ? requestAnimationFrame(step) : null
    }
    raf.current = requestAnimationFrame(step)
  }
  const reset = () => {
    if (raf.current !== null) cancelAnimationFrame(raf.current)
    raf.current = null
    setM(MEM_DEFAULT)
    setReveal(T_END)
  }
  const tau = memTau(m)
  const T = memRetention(m)
  const wns = memWriteNs(m)
  const start = memStart(m)
  const sim = memSim(m, T_END)
  const shown = sim.pts.filter((p) => p[0] <= reveal)
  const lost = sim.lostAt !== null
  const short = T * 1e6 < wns
  const slowRefresh = m.refresh && lost && !sim.writeShort
  const badge = sim.writeShort
    ? `bit lost at t = ${fmt(0, 3)} ms: the 50 ns write only reaches ${fmt(start, 3)} V, below V_OH`
    : lost
      ? `bit lost at t = ${fmt(sim.lostAt as number, 3)} ms`
      : 'bit valid'
  const ticksOk = m.refresh && !sim.writeShort
  const label = `Storage node voltage over six milliseconds. A 50 nanosecond write takes it from 0 to ${fmt(start, 3)} V, then it decays with τ = ${fmt(tau, 3)} ms. ${badge}.${ticksOk ? ` Refresh every ${fmt(m.Tref, 1)} ms.` : ''}`
  return (
    <Fig
      id="i8-1"
      number="8.2"
      kind="Interactive"
      title="A capacitor as a leaky one-bit memory, with optional refresh."
      note="The curve is the voltage on the storage node. The write is nearly instant compared with the leak; the leak follows an exponential whose time constant is R_IN·C. Refreshing more often than T keeps the bit above the red line."
    >
      <ControlGrid max={3}>
        <Fld name="C" label="Storage capacitance C" value={m.C_pF} min={0.1} max={10} step={0.1} unit="pF" dec={1} onChange={(C_pF) => set({ C_pF })} />
        <Fld name="R_IN" label="Buffer input resistance R_IN" value={m.RIN_G} min={0.5} max={20} step={0.5} unit="GΩ" dec={1} onChange={(RIN_G) => set({ RIN_G })} />
        <Fld name="V_OH" label="Valid-high level V_OH" value={m.VOH} min={2.5} max={4.5} step={0.1} unit="V" dec={1} onChange={(VOH) => set({ VOH })} />
        <Fld name="T_ref" label="Refresh interval T_ref" value={m.Tref} min={0.1} max={6} step={0.1} unit="ms" dec={1} onChange={(Tref) => set({ Tref })} />
      </ControlGrid>
      <div className="mt-4 flex flex-wrap items-end gap-4">
        <Toggle label="Refresh" value={m.refresh ? 'on' : 'off'} onChange={(v) => set({ refresh: v === 'on' })} options={[{ value: 'off', label: 'Refresh off' }, { value: 'on', label: 'Refresh on' }]} />
        <ButtonRow label="Memory actions">
          <ActionButton onClick={store}>Store 1</ActionButton>
        </ButtonRow>
      </div>
      <div className="mt-4">
        <Plane x={[0, T_END]} y={[0, 5.5]} equal={false} aspect={0.6} maxHeight={360} tickStep={[1, 1]} axisLabels={['t (ms)', 'v_C (V)']} label={label}>
          <Poly pts={[[0, 0], [T_END, 0], [T_END, m.VOH], [0, m.VOH]]} series="lib-c4" opacity={0.1} width={0.5} />
          <HLine y={m.VOH} series="lib-c4" />
          {T <= T_END ? <VLine x={T} series="lib-c4" /> : null}
          <Curve pts={shown} series="lib-c1" width={2.75} />
          {ticksOk ? sim.refreshes.map((t) => <PolyLine key={t} pts={[[t, 0], [t, 0.3]]} series="lib-c3" width={2.5} />) : null}
          {sim.lostAt !== null && !sim.writeShort && sim.lostAt <= reveal ? <PDot at={[sim.lostAt, m.VOH]} series="lib-c4" r={6} /> : null}
          <PlaneText at={[T_END, m.VOH]} anchor="end" series="lib-c4" offset={[-2, -6]}>V_OH</PlaneText>
          <PlaneText at={[T_END, m.VOH / 2]} anchor="end" offset={[-4, 4]} className="fill-ink-muted text-[12px]">read as invalid</PlaneText>
          {T <= T_END ? <PlaneText at={[T, 5.5]} series="lib-c4" offset={[6, 14]}>T</PlaneText> : null}
        </Plane>
      </div>
      <Key items={[{ role: 'c1', text: 'storage-node voltage' }, { role: 'c4', text: 'V_OH, retention time T (dashed) and the red band read as invalid', dashed: true }, { role: 'c3', text: 'refresh instants (ticks on the time axis)' }]} />
      <div role="status" aria-live="polite" className="mt-3 space-y-1 text-sm">
        <p className={lost ? `${WARN} font-semibold` : 'font-semibold text-ink'}>{badge}</p>
        {slowRefresh ? <p className={WARN}>Refresh too slow: bit lost at t = {fmt(sim.lostAt as number, 3)} ms; no further refresh restores it.</p> : null}
        {short ? <p className={WARN}>Retention shorter than write time.</p> : null}
        {!sim.writeShort && lost && !m.refresh ? <p className="text-ink-muted">T = τ ln(5/V_OH) assumes a full 5 V start; the 50 ns write reaches {fmt(start, 3)} V, so the curve crosses V_OH slightly before T.</p> : null}
      </div>
      <div className="mt-3">
        <StatGrid cols={3}>
          <Stat label="τ = R_IN·C" value={`${fmt(tau, 3)} ms`} />
          <Stat label="Retention T = τ ln(5/V_OH)" value={`${fmt(T, 3)} ms`} />
          <Stat label="Write time to V_OH from 0" value={`${fmt(wns, 1)} ns`} />
          <Stat label={m.refresh ? 'Lowest node voltage 5e^(−T_ref/τ)' : 'Lowest node voltage 5e^(−T_ref/τ) if refreshed'} value={`${fmt(memMinNode(m), 3)} V`} />
          <Stat label={m.refresh ? 'Ratio T / T_ref' : 'Ratio T / T_ref if refreshed'} value={fmt(T / m.Tref, 2)} />
        </StatGrid>
      </div>
      <div className="mt-4">
        <ResetButton onClick={reset} />
      </div>
    </Fig>
  )
}

/* ───────────────────────── f8-2 : four attempts at a memory cell ───────────────────────── */

type Variant = 'A' | 'B' | 'C' | 'D'

function Tri({ at, bubble, role = 'ink' }: { at: Pt; bubble?: boolean; role?: 'ink' | 'c1' }) {
  const [x, y] = at
  const c = role === 'ink' ? 'var(--color-ink)' : 'var(--lib-c1)'
  return (
    <g>
      <polygon points={`${x},${y - 11} ${x + 20},${y} ${x},${y + 11}`} fill="none" strokeWidth={1.8} strokeLinejoin="round" style={{ stroke: c }} />
      {bubble ? <circle cx={x + 23} cy={y} r={3} strokeWidth={1.6} style={{ fill: 'var(--color-paper)', stroke: c }} /> : null}
    </g>
  )
}

const CELL: Record<Variant, { note: string; verdict: string; good: boolean; label: string }> = {
  A: { note: 'T = R_L C ln(5/V_OH), leaks', verdict: 'leaks', good: false, label: 'Attempt A: the store switch connects d_IN to the storage node with capacitor C to ground; d_OUT is taken directly from the node with a load R_L.' },
  B: { note: 'T = R_IN C ln(5/V_OH), R_IN much larger than R_L; better, still leaks', verdict: 'better', good: false, label: 'Attempt B: as A, but the node feeds two inverters in series (a buffer) with input resistance R_IN, and d_OUT comes from the buffer.' },
  C: { note: 'external value can influence storage node: does not work', verdict: 'fails', good: false, label: 'Attempt C: as B plus a second switch driven by not store that returns the buffer output to the node; d_OUT is taken from that same wire, where an outside disturbance (red cross) can reach the capacitor.' },
  D: { note: 'works: decoupled refresh', verdict: 'works', good: true, label: 'Attempt D: as C, but d_OUT is taken from a further buffer after the feedback wire, so an outside disturbance cannot reach the storage node.' },
}

function Cell({ v }: { v: Variant }) {
  const c = CELL[v]
  const node: Pt = [88, 76]
  const notes = wrapText(c.note, 38)
  return (
    <Frame w={280} h={206} maxWidth={420} label={c.label}>
      <T x={4} y={64} anchor="start" bold>d_IN</T>
      <Wire pts={[[4, 76], [30, 76]]} />
      <Sw a={[30, 76]} b={[72, 76]} closed />
      <T x={51} y={58} bold>store</T>
      <Wire pts={[[72, 76], node]} />
      <Dt at={node} role="c1" r={4.5} />
      <Cap a={node} b={[88, 124]} role="c1" />
      <Gnd at={[88, 124]} />
      <T x={98} y={102} anchor="start" role="c1" bold>C</T>
      <T x={80} y={142} anchor="end" role="c1">storage node</T>
      {v === 'A' ? (
        <g>
          <Wire pts={[[88, 76], [236, 76]]} />
          <Res a={[196, 76]} b={[196, 124]} />
          <Dt at={[196, 76]} />
          <Gnd at={[196, 124]} />
          <T x={208} y={104} anchor="start" role="c1" bold>R_L</T>
        </g>
      ) : (
        <g>
          <Wire pts={[[88, 76], [110, 76]]} />
          <Tri at={[110, 76]} bubble />
          <Wire pts={[[133, 76], [142, 76]]} />
          <Tri at={[142, 76]} bubble />
          <Wire pts={[[165, 76], [236, 76]]} />
          <T x={134} y={58} bold role="c1">R_IN</T>
          {v === 'B' ? null : (
            <g>
              <Wire pts={[[182, 76], [182, 34], [160, 34]]} role="c3" w={2.2} />
              <Sw a={[160, 34]} b={[120, 34]} closed role="c3" />
              <Wire pts={[[120, 34], [88, 34], [88, 76]]} role="c3" w={2.2} />
              <Dt at={[182, 76]} role="c3" />
              <T x={140} y={22} role="c3" bold>not store</T>
            </g>
          )}
          {v === 'C' ? (
            <g>
              <g strokeWidth={2.4} strokeLinecap="round" style={{ stroke: 'var(--lib-c4)' }}>
                <line x1={204} y1={69} x2={216} y2={83} />
                <line x1={216} y1={69} x2={204} y2={83} />
              </g>
              <T x={236} y={60} anchor="end" role="c4" bold>disturbance</T>
            </g>
          ) : null}
          {v === 'D' ? (
            <g>
              <Wire pts={[[182, 76], [200, 76]]} />
              <Tri at={[200, 76]} />
              <g strokeWidth={2.4} strokeLinecap="round" style={{ stroke: 'var(--lib-c3)' }}>
                <line x1={230} y1={68} x2={230} y2={84} />
              </g>
              <T x={236} y={60} anchor="end" role="c3" bold>safe tap</T>
            </g>
          ) : null}
        </g>
      )}
      <T x={266} y={v === 'C' ? 100 : 98} anchor="end" bold>d_OUT</T>
      <T x={4} y={162} anchor="start" role="muted">{notes}</T>
      <T x={4} y={196} anchor="start" role={c.good ? 'c3' : 'c4'} bold size={14}>{c.verdict}</T>
    </Frame>
  )
}

function F82Fig() {
  return (
    <Fig
      id="f8-2"
      number="8.3"
      title="Four attempts at a memory cell, and where each one fails."
      evidence={['SYNTHESIS']}
      note="Each panel is one design. Follow the wire from the storage node to d_OUT: in panel C an outside disturbance on that wire reaches the capacitor, in panel D it does not."
    >
      <PanelGrid>
        {(['A', 'B', 'C', 'D'] as Variant[]).map((v) => (
          <Panel key={v} title={`Attempt ${v}`}>
            <Cell v={v} />
          </Panel>
        ))}
      </PanelGrid>
    </Fig>
  )
}

/* ───────────────────────── f8-3 : undamped LC step response ───────────────────────── */

const PI = Math.PI
const X_END = 4 * PI
const piTick = (k: number): string => (k === 0 ? '0' : k === 1 ? 'π/2' : k === 2 ? 'π' : k % 2 === 0 ? `${k / 2}π` : `${k}π/2`)
/** Right-axis mapping: current ∈ [−60, 60] mA onto the voltage axis [−1, 11]. */
const iToV = (i: number): number => 5 + i / 10

function F83Fig() {
  const xT: AxisTick[] = Array.from({ length: 9 }, (_, k) => ({ v: (k * PI) / 2, label: piTick(k) }))
  const xT2: AxisTick[] = Array.from({ length: 8 }, (_, k) => ({ v: ((k + 1) * PI) / 2, label: fmt(f83Us(((k + 1) * PI) / 2), 1) }))
  const yT: AxisTick[] = [0, 2, 4, 6, 8, 10].map((v) => ({ v, label: String(v) }))
  const yR: AxisTick[] = [-60, -40, -20, 0, 20, 40, 60].map((i) => ({ v: iToV(i), label: String(i) }))
  const marks = [PI / 2, PI, (3 * PI) / 2, 2 * PI]
  return (
    <Fig
      id="f8-3"
      number="8.4"
      title="The step response of an undamped LC circuit: voltage and current against ω₀t."
      note="The blue curve is the capacitor voltage (left axis) and the orange curve is the loop current (right axis). Both repeat forever because no resistor removes energy. The frequency depends on L and C only."
    >
      <Key items={[{ role: 'c1', text: 'capacitor voltage v = 5(1 − cos ω₀t), left axis (V)' }, { role: 'c2', text: 'loop current i = 50 sin ω₀t, right axis (mA)' }, { role: 'c3', text: 'V_I = 5 V', dashed: true }]} />
      <Plane bare clip={false} x={[0, X_END + 2.3]} y={[-1, 11]} equal={false} aspect={0.62} maxHeight={440} label="Undamped LC step response with L = 10 mH, C = 1 μF, V_I = 5 V against ω₀t from 0 to 4π. Voltage v = 5(1 − cos ω₀t) on the left axis from −1 to 11 V, and current i = 50 sin ω₀t on the right axis from −60 to 60 mA. At π/2: v = 5 V, i = 50 mA; at π: v = 10 V, i = 0; at 3π/2: v = 5 V, i = −50 mA; at 2π: v = 0, i = 0.">
        <Axes x={[0, X_END]} y={[-1, 11]} xTicks={xT} xTicks2={xT2} yTicks={yT} yTicksR={yR} xLabel="ω₀t (rad); μs below" yLabel="v (V)" />
        <HLine y={5} from={0} to={X_END} series="lib-c3" />
        {marks.slice(0, 3).map((x) => (
          <VLine key={x} x={x} from={-1} to={11} series="lib-ink" dotted />
        ))}
        <Curve pts={sampleFn(f83V, 0, X_END, 400)} series="lib-c1" width={2.75} />
        <Curve pts={sampleFn((x) => iToV(f83I(x)), 0, X_END, 400)} series="lib-c2" width={2.75} />
        {marks.map((x) => (
          <g key={x}>
            <PDot at={[x, f83V(x)]} series="lib-c1" r={4.5} />
            <PDot at={[x, iToV(f83I(x))]} series="lib-c2" r={4.5} />
          </g>
        ))}
        <PlaneText at={[PI / 2, 5]} anchor="end" series="lib-c1" offset={[-6, 18]}>5 V</PlaneText>
        <PlaneText at={[PI / 2, iToV(50)]} anchor="end" series="lib-c2" offset={[-6, -6]}>50 mA</PlaneText>
        <PlaneText at={[PI, 10]} anchor="start" series="lib-c1" offset={[6, 4]}>10 V</PlaneText>
        <PlaneText at={[PI, 5]} anchor="start" series="lib-c2" offset={[6, 18]}>0 mA</PlaneText>
        <PlaneText at={[(3 * PI) / 2, 5]} anchor="start" series="lib-c1" offset={[6, 18]}>5 V</PlaneText>
        <PlaneText at={[(3 * PI) / 2, iToV(-50)]} anchor="start" series="lib-c2" offset={[6, 14]}>−50 mA</PlaneText>
        <PlaneText at={[2 * PI, 0]} anchor="start" series="lib-c1" offset={[6, -6]}>0 V, 0 mA</PlaneText>
        <PlaneText at={[X_END + 2.3, 11]} anchor="end" series="lib-c2" offset={[0, 12]}>i (mA)</PlaneText>
      </Plane>
      <Reading
        items={[
          'At π/2 (dotted line): inductor voltage is zero and the current is at its maximum.',
          'At π (dotted line): the current is zero and the capacitor voltage is at its maximum.',
          'Time in μs below the axis: ω₀ = 10⁴ rad/s, so π/2 ↔ 157.1 μs, π ↔ 314.2 μs, 2π ↔ 628.3 μs.',
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i8-2 : undamped LC explorer ───────────────────────── */

const N_PER = 3

function EnergyBar({ label, value, max, role }: { label: string; value: number; max: number; role: 'lib-c1' | 'lib-c2' }) {
  const pct = max > 0 ? Math.min(100, (value / max) * 100) : 0
  return (
    <div className="flex items-center gap-2 text-sm">
      <span className="w-10 shrink-0 text-ink-muted">{label}</span>
      <div className="h-3 min-w-0 flex-1 rounded-sm border border-line" role="img" aria-label={`${label} ${fmt(value, 3)} microjoules`}>
        <div className="h-full" style={{ width: `${pct}%`, background: `var(--${role})` }} />
      </div>
      <span className="w-24 shrink-0 text-right tabular-nums text-ink">{fmt(value, 3)} μJ</span>
    </div>
  )
}

function I82Fig() {
  const [p, setP] = useState<Lc>(LC_DEFAULT)
  const [ph, setPh] = useState(0) // cursor, in periods
  const [playing, setPlaying] = useState(false)
  const set = (patch: Partial<Lc>) => setP((q) => ({ ...q, ...patch }))
  const raf = useRef<number | null>(null)
  useEffect(() => {
    if (!playing) return
    let last = performance.now()
    const step = (now: number) => {
      const dt = (now - last) / 1000
      last = now
      setPh((x) => (x + dt * 0.25) % N_PER)
      raf.current = requestAnimationFrame(step)
    }
    raf.current = requestAnimationFrame(step)
    return () => {
      if (raf.current !== null) cancelAnimationFrame(raf.current)
    }
  }, [playing])
  const info = lcInfo(p)
  const T0 = (2 * PI) / info.w0 // s
  const tEndUs = N_PER * info.T0_us
  const N = 360
  const S: { t: number; v: number; i: number; ec: number; el: number; dev: number }[] = []
  for (let k = 0; k <= N; k++) {
    const t = (N_PER * T0 * k) / N
    const a = lcAt(p, t)
    S.push({ t: t * 1e6, v: a.v, i: a.iMa, ec: a.EC, el: a.EL, dev: a.dev })
  }
  const rng = (vals: number[], pad = 0.1): [number, number] => {
    const lo = Math.min(...vals)
    const hi = Math.max(...vals)
    const d = Math.max(hi - lo, 1e-9) * pad
    return hi - lo < 1e-9 ? [lo - 1, hi + 1] : [lo - d, hi + d]
  }
  const vR = rng([...S.map((s) => s.v), p.VI])
  const iR = rng(S.map((s) => s.i))
  const eMax = Math.max(...S.map((s) => Math.max(s.ec, s.el, s.dev)), 1e-9)
  const eR: [number, number] = [0, eMax * 1.1]
  const cur = lcAt(p, ph * T0)
  const tc = ph * info.T0_us
  const area = (key: 'ec' | 'el'): XY[] => [[0, 0], ...S.map((s) => [s.t, s[key]] as XY), [tEndUs, 0]]
  const lab = (what: string) => `${what} of the LC circuit over three periods (${fmt(tEndUs, 1)} microseconds), L = ${p.L_mH} mH, C = ${p.C_uF} μF.`
  return (
    <Fig
      id="i8-2"
      number="8.5"
      kind="Interactive"
      title="Explore an undamped LC circuit: waveforms and the exchange of energy."
      note="Top: capacitor voltage. Middle: loop current. Bottom: energy stored in the capacitor and the inductor. Changing L or C stretches time only; changing the source or initial state changes size only. No resistor, so nothing decays."
    >
      <ControlGrid max={3}>
        <Fld name="L" label="Inductance L" value={p.L_mH} min={1} max={100} step={1} unit="mH" dec={0} onChange={(L_mH) => set({ L_mH })} />
        <Fld name="C" label="Capacitance C" value={p.C_uF} min={0.1} max={10} step={0.1} unit="μF" dec={1} onChange={(C_uF) => set({ C_uF })} />
        <Fld name="V_I" label="Source step V_I" value={p.VI} min={0} max={10} step={0.5} unit="V" dec={1} onChange={(VI) => set({ VI })} />
        <Fld name="v_0" label="Initial capacitor voltage v_0" value={p.v0} min={-10} max={10} step={0.5} unit="V" dec={1} onChange={(v0) => set({ v0 })} />
        <Fld name="i_0" label="Initial current i_0" value={p.i0_mA} min={-100} max={100} step={5} unit="mA" dec={0} onChange={(i0_mA) => set({ i0_mA })} />
        <Fld name="cursor" label="Cursor position" value={Math.round(ph * 100) / 100} min={0} max={N_PER} step={0.01} unit="periods" dec={2} onChange={setPh} />
      </ControlGrid>
      <ButtonRow label="Animation">
        <ActionButton onClick={() => setPlaying((v) => !v)} pressed={playing}>{playing ? 'Pause' : 'Play'}</ActionButton>
        <ResetButton
          onClick={() => {
            setP(LC_DEFAULT)
            setPh(0)
            setPlaying(false)
          }}
        />
      </ButtonRow>
      {info.equilibrium ? <p role="status" aria-live="polite" className={`mt-3 text-sm ${WARN}`}>At equilibrium: nothing oscillates.</p> : <p role="status" aria-live="polite" className="sr-only">Oscillating.</p>}
      <div className="mt-4 space-y-5">
        <Panel title="Capacitor voltage v(t)">
          <Plane x={[0, tEndUs]} y={vR} equal={false} aspect={0.34} maxHeight={220} axisLabels={['t (μs)', 'v (V)']} label={lab('Capacitor voltage')}>
            <HLine y={p.VI} series="lib-c3" />
            <Curve pts={S.map((s) => [s.t, s.v] as XY)} series="lib-c1" width={2.5} />
            <VLine x={tc} series="lib-ink" dotted />
            <PDot at={[tc, cur.v]} series="lib-c1" r={4.5} />
            <PlaneText at={[tEndUs, p.VI]} anchor="end" series="lib-c3" offset={[-2, -6]}>V_I</PlaneText>
          </Plane>
        </Panel>
        <Panel title="Loop current i(t)">
          <Plane x={[0, tEndUs]} y={iR} equal={false} aspect={0.34} maxHeight={220} axisLabels={['t (μs)', 'i (mA)']} label={lab('Loop current')}>
            <HLine y={0} series="lib-ink" dashed={false} />
            <Curve pts={S.map((s) => [s.t, s.i] as XY)} series="lib-c2" width={2.5} />
            <VLine x={tc} series="lib-ink" dotted />
            <PDot at={[tc, cur.iMa]} series="lib-c2" r={4.5} />
          </Plane>
        </Panel>
        <Panel title="Stored energies">
          <Plane x={[0, tEndUs]} y={eR} equal={false} aspect={0.34} maxHeight={220} axisLabels={['t (μs)', 'E (μJ)']} label={lab('Energy in the capacitor and in the inductor')}>
            <Poly pts={area('ec')} series="lib-c1" opacity={0.28} width={0.5} />
            <Poly pts={area('el')} series="lib-c2" opacity={0.28} width={0.5} />
            <Curve pts={S.map((s) => [s.t, s.ec] as XY)} series="lib-c1" width={2} />
            <Curve pts={S.map((s) => [s.t, s.el] as XY)} series="lib-c2" width={2} />
            {p.VI === 0 ? <HLine y={info.dev_uJ} series="lib-c4" /> : null}
            <VLine x={tc} series="lib-ink" dotted />
          </Plane>
        </Panel>
      </div>
      <Key items={[{ role: 'c1', text: 'capacitor: v(t), E_C = ½ C v²' }, { role: 'c2', text: 'inductor: i(t), E_L = ½ L i²' }, { role: 'c3', text: 'V_I', dashed: true }, { role: 'c4', text: p.VI === 0 ? 'deviation energy ℰ = E_C + E_L (constant)' : 'ℰ drawn only when V_I = 0' }]} />
      <div className="mt-3 space-y-1" role="group" aria-label="Energies at the cursor">
        <EnergyBar label="E_C" value={cur.EC} max={eMax} role="lib-c1" />
        <EnergyBar label="E_L" value={cur.EL} max={eMax} role="lib-c2" />
      </div>
      <div className="mt-3">
        <StatGrid cols={4}>
          <Stat label="ω₀ = 1/√(LC)" value={`${sci(info.w0, 4)} rad/s`} />
          <Stat label="f₀ = ω₀/2π" value={`${fmt(info.f0, 1)} Hz`} />
          <Stat label="T₀ = 2π/ω₀" value={`${fmt(info.T0_us, 1)} μs`} />
          <Stat label="√(L/C)" value={`${fmt(info.Z0, 1)} Ω`} />
          <Stat label="Peak capacitor voltage" value={`${fmt(info.vPeak, 3)} V`} />
          <Stat label="Peak current" value={`${fmt(info.iPeakMa, 3)} mA`} />
          <Stat label="Deviation energy ℰ" value={`${fmt(info.dev_uJ, 3)} μJ`} />
        </StatGrid>
      </div>
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch08Visual({ id }: { id: string }) {
  switch (id) {
    case 'f8-1':
      return <F81Fig />
    case 'i8-1':
      return <I81Fig />
    case 'f8-2':
      return <F82Fig />
    case 'f8-3':
      return <F83Fig />
    case 'i8-2':
      return <I82Fig />
    default:
      return null
  }
}
