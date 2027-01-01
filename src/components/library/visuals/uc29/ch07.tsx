import { useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, Toggle } from '@/components/long-form/chart-kit'
import { Plane, PlaneText, PolyLine, Ring, fmt, fmtTrim } from '@/components/library/viz-kit'
import { Curve, HLine, VLine, joinPieces, sampleFn, type Pt as XY } from '@/components/library/plot-kit'
import { Dt, Fig, Frame, Gnd, Key, PDot, Panel, PanelGrid, Reading, Res, T, VSrc, WARN, Wire, Mos, mosPorts } from './shared'
import { Cap, Sw } from './rlc-symbols'
import { Axes } from './axes'
import { Fld } from './controls'
import { sig } from './fmt'
import {
  F71,
  F71_EVENTS,
  F74,
  INV_DEFAULT,
  PULSE,
  RC_DEFAULT,
  SCOPE,
  crossing,
  energyUJ,
  f71BObs,
  f74Fall,
  f74Rise,
  fracDone,
  impulseModel,
  invFall,
  invRise,
  inverter,
  pulseExact,
  rampAsym,
  rampIn,
  rampOut,
  rcStep,
  scopeCtotalPf,
  scopeFinal,
  scopeRth,
  scopeSlope,
  scopeV,
  tauMs,
  type Inv,
  type RcExplorer,
} from './math-ch07'

const cat = (...parts: XY[][]): XY[] => parts.flat()

/* ───────────────────────── f7-1 : two inverters, resistive models versus the scope ───────────────────────── */

function InverterPair() {
  const m1 = mosPorts(90, 112)
  const m2 = mosPorts(210, 112)
  return (
    <Frame w={280} h={196} maxWidth={400} label="Schematic: two cascaded inverters. Inverter X has a pull-up R_L from V_S = 5 V and a MOSFET to ground whose gate is node A and whose drain is node B. Node B is wired to the gate of a second identical inverter whose drain is node C. A dashed capacitor C_GS, the gate capacitance of the second MOSFET, runs from node B to ground.">
      <Wire pts={[[20, 20], [260, 20]]} />
      <T x={22} y={14} anchor="start" size={12}>V_S = 5 V</T>
      {/* inverter 1 */}
      <Res a={[102, 20]} b={[102, 66]} />
      <T x={116} y={46} anchor="start" role="c1" bold>R_L</T>
      <Wire pts={[[102, 66], m1.d]} />
      <Mos at={[90, 112]} />
      <Wire pts={[[20, 112], m1.g]} />
      <T x={20} y={104} anchor="start" bold>A</T>
      <Wire pts={[m1.s, [m1.s[0], 146]]} />
      <Gnd at={[m1.s[0], 146]} />
      <Dt at={[102, 66]} />
      <T x={110} y={74} anchor="start" bold>B</T>
      {/* wire B → gate of the second MOSFET */}
      <Wire pts={[[102, 66], [150, 66], [150, 112], m2.g]} />
      <Dt at={[150, 112]} />
      {/* C_GS dashed from the wire to ground */}
      <Cap a={[150, 112]} b={[150, 140]} role="c3" dashed />
      <Wire pts={[[150, 140], [150, 146]]} role="c3" dashed />
      <Gnd at={[150, 146]} />
      <T x={150} y={174} role="c3" bold>C_GS of the</T>
      <T x={150} y={192} role="c3" bold>second MOSFET</T>
      {/* inverter 2 */}
      <Res a={[222, 20]} b={[222, 66]} />
      <T x={236} y={46} anchor="start" role="c1" bold>R_L</T>
      <Wire pts={[[222, 66], m2.d]} />
      <Mos at={[210, 112]} />
      <Wire pts={[m2.s, [m2.s[0], 146]]} />
      <Gnd at={[m2.s[0], 146]} />
      <Dt at={[222, 66]} />
      <Wire pts={[[222, 66], [262, 66]]} />
      <T x={262} y={60} anchor="end" bold>C</T>
    </Frame>
  )
}

function CrossSection() {
  return (
    <Frame w={290} h={176} maxWidth={420} label="MOSFET cross-section, not to scale: a p-type substrate with two n-type wells labelled source and drain, a thin oxide layer and a metal gate above the channel. Plus signs on the gate, minus signs in the channel beneath; a bracket marks the gate, the oxide and the channel as a capacitor C_GS.">
      <rect x={15} y={86} width={255} height={74} style={{ fill: 'var(--color-ink)', fillOpacity: 0.12, stroke: 'var(--color-ink-muted)' }} strokeWidth={1} />
      <rect x={40} y={86} width={56} height={28} style={{ fill: 'var(--lib-c2)', fillOpacity: 0.35, stroke: 'var(--lib-c2)' }} strokeWidth={1.2} />
      <rect x={164} y={86} width={56} height={28} style={{ fill: 'var(--lib-c2)', fillOpacity: 0.35, stroke: 'var(--lib-c2)' }} strokeWidth={1.2} />
      <rect x={78} y={77} width={104} height={8} style={{ fill: 'var(--lib-c3)', fillOpacity: 0.45, stroke: 'var(--lib-c3)' }} strokeWidth={1} />
      <rect x={78} y={54} width={104} height={23} style={{ fill: 'var(--color-ink)', fillOpacity: 0.7 }} />
      <T x={130} y={70} role="muted" bold><tspan style={{ fill: 'var(--color-paper)' }}>+ + +</tspan></T>
      <T x={130} y={104}>− − −</T>
      <T x={68} y={103}>source</T>
      <T x={192} y={103}>drain</T>
      <T x={142} y={153} role="muted">p-type substrate</T>
      <T x={74} y={66} anchor="end">metal gate</T>
      <T x={74} y={84} anchor="end">thin oxide</T>
      <T x={74} y={133} anchor="end" role="muted" size={12}>n-type wells</T>
      <Wire pts={[[190, 54], [195, 54], [195, 102], [190, 102]]} role="c3" w={1.8} />
      <T x={202} y={22} anchor="start" role="c3" bold>{['plates + insulator', '= capacitor C_GS']}</T>
      <Wire pts={[[199, 78], [199, 40]]} role="c3" w={1.2} dashed />
    </Frame>
  )
}

const piece = (f: (t: number) => number, a: number, b: number, n: number): XY[] => sampleFn(f, a, b, n)

function Strip({ name, children }: { name: string; children: React.ReactNode }) {
  return (
    <Plane x={[-2, 14]} y={[-0.5, 5.5]} equal={false} aspect={0.3} maxHeight={170} tickStep={[2, 5]} axisLabels={['t / τ', name]} label={`Waveform strip ${name} against time in units of τ from −2 to 14.`}>
      {children}
    </Plane>
  )
}

function F71Fig() {
  const A: XY[] = [[-2, 5], [0, 5], [0, 0], [6, 0], [6, 5], [12, 5], [12, 0], [14, 0]]
  const Bi: XY[] = [[-2, 0], [0, 0], [0, 5], [6, 5], [6, 0], [12, 0], [12, 5], [14, 5]]
  const Bo = cat([[-2, 0]], piece(f71BObs, 0, 6, 120), piece(f71BObs, 6, 6.1, 60), piece(f71BObs, 6.1, 12, 60), piece(f71BObs, 12, 14, 80))
  const e = F71_EVENTS
  const Co: XY[] = [[-2, 5], [e.fall1, 5], [e.fall1, 0], [e.rise, 0], [e.rise, 5], [e.fall2, 5], [e.fall2, 0], [14, 0]]
  return (
    <Fig
      id="f7-1"
      number="7.1"
      title="The inverter pair of Lecture 12: what the resistive models predict and what the oscilloscope shows."
      evidence={['SYNTHESIS']}
      note="Left: the two cascaded inverters, with the gate capacitance of the second MOSFET drawn explicitly at node B, and where that capacitance lives inside the device. Right: dashed lines are the instantaneous switching our resistive models predict; solid lines are the observed shapes. B rises along an exponential, crosses the second MOSFET's threshold late, and C falls late: the gate delay."
    >
      <PanelGrid>
        <Panel title="(a) Schematic">
          <InverterPair />
        </Panel>
        <Panel title="(b) MOSFET cross-section">
          <CrossSection />
        </Panel>
      </PanelGrid>
      <div className="mt-6 space-y-4">
        <p className="label-mono text-ink-muted">(c) Waveforms, time in units of τ = R_L C_GS</p>
        <Strip name="A">
          <Curve pts={A} series="lib-c1" width={2.5} />
        </Strip>
        <Strip name="B">
          <Curve pts={Bi} series="lib-c2" dashed width={2} />
          <Curve pts={Bo} series="lib-c1" width={2.5} />
          <HLine y={F71.VT} series="lib-c3" />
          <PlaneText at={[6.4, F71.VT]} series="lib-c3" offset={[0, 15]}>V_T of second MOSFET,</PlaneText>
          <PlaneText at={[6.4, F71.VT]} series="lib-c3" offset={[0, 29]}>illustrative</PlaneText>
          <PDot at={[e.fall1, F71.VT]} series="lib-c3" r={4} />
        </Strip>
        <Strip name="C">
          <Curve pts={A} series="lib-c2" dashed width={2} />
          <Curve pts={Co} series="lib-c1" width={2.5} />
          <VLine x={0} series="lib-ink" dotted />
          <Curve pts={[[0, 2.7], [e.fall1, 2.7]]} series="lib-c4" width={2} />
          <PolyLine pts={[[e.fall1 - 0.12, 2.9], [e.fall1, 2.7], [e.fall1 - 0.12, 2.5]]} series="lib-c4" width={2} />
          <PlaneText at={[e.fall1, 2.7]} series="lib-c4" offset={[8, -6]}>delay</PlaneText>
        </Strip>
      </div>
      <Key
        items={[
          { role: 'c1', text: 'observed' },
          { role: 'c2', text: 'resistive-model prediction (instantaneous)', dashed: true },
          { role: 'c3', text: 'threshold V_T = 2.5 V' },
          { role: 'c4', text: 'delay: A falls at t = 0, C falls at t = 0.693 τ' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f7-2 : the two basic step responses ───────────────────────── */

function F72Fig() {
  const rise = (t: number) => rcStep(0, 5, 1, t)
  const fall = (t: number) => rcStep(5, 0, 1, t)
  const pct = ['63%', '86%', '95%']
  const pctDrop = ['63% of the drop', '86%', '95%']
  return (
    <Fig
      id="f7-2"
      number="7.2"
      title="The two basic RC step responses, with the time constant marked three ways."
      note="Horizontal axis: time in units of τ = RC. Left, an empty capacitor charging towards 5 V; right, a 5 V capacitor discharging towards 0 V. In both, the tangent at t = 0 reaches the final value at t = τ, and the dots mark 63%, 86% and 95% of the change at τ, 2τ and 3τ."
    >
      <PanelGrid>
        <Panel title="Charging: V₀ = 0, V_I = 5 V">
          <Plane x={[0, 5]} y={[0, 5.5]} equal={false} aspect={0.8} maxHeight={340} tickStep={[1, 1]} axisLabels={['t / τ', 'v_C (V)']} label="Charging step response v_C = 5(1 − e^(−t/τ)) against t in units of τ from 0 to 5. The tangent at 0 runs from (0, 0) to (1, 5). The final value 5 V is a dashed line. Dots at t = 1, 2, 3 are at 3.161 V (63%), 4.323 V (86%) and 4.751 V (95%).">
            <HLine y={5} series="lib-ink" />
            <HLine y={3.161} series="lib-ink" dotted />
            <VLine x={1} series="lib-ink" dotted />
            <PolyLine pts={[[0, 0], [1, 5]]} series="lib-c3" dashed width={2} />
            <Curve pts={sampleFn(rise, 0, 5, 200)} series="lib-c1" width={2.5} />
            {[1, 2, 3].map((t, k) => (
              <PDot key={t} at={[t, rise(t)]} series="lib-c3" r={5} label={pct[k]} offset={[8, 16]} />
            ))}
            <PlaneText at={[1, 5.5]} anchor="start" offset={[5, 14]}>τ = RC</PlaneText>
            <PlaneText at={[0, 0]} offset={[8, -8]}>V₀ = 0</PlaneText>
            <PlaneText at={[5, 5]} anchor="end" offset={[-2, -6]}>V_I = 5 V</PlaneText>
          </Plane>
        </Panel>
        <Panel title="Discharging: V₀ = 5 V, V_I = 0">
          <Plane x={[0, 5]} y={[0, 5.5]} equal={false} aspect={0.8} maxHeight={340} tickStep={[1, 1]} axisLabels={['t / τ', 'v_C (V)']} label="Discharging step response v_C = 5e^(−t/τ) against t in units of τ from 0 to 5. The tangent at 0 runs from (0, 5) to (1, 0). The final value is 0 V. Dots at t = 1, 2, 3 are at 1.839 V (63% of the drop), 0.677 V (86%) and 0.249 V (95%).">
            <HLine y={0} series="lib-ink" />
            <VLine x={1} series="lib-ink" dotted />
            <PolyLine pts={[[0, 5], [1, 0]]} series="lib-c3" dashed width={2} />
            <Curve pts={sampleFn(fall, 0, 5, 200)} series="lib-c1" width={2.5} />
            {[1, 2, 3].map((t, k) => (
              <PDot key={t} at={[t, fall(t)]} series="lib-c3" r={5} label={pctDrop[k]} offset={[8, -8]} />
            ))}
            <PlaneText at={[1, 5.5]} anchor="start" offset={[5, 14]}>τ = RC</PlaneText>
            <PlaneText at={[0, 5]} offset={[8, 18]}>V₀ = 5 V</PlaneText>
            <PlaneText at={[5, 0]} anchor="end" offset={[-2, -8]}>V_I = 0</PlaneText>
          </Plane>
        </Panel>
      </PanelGrid>
      <Key
        items={[
          { role: 'c1', text: 'capacitor voltage' },
          { role: 'c3', text: 'tangent at t = 0 (dashed) and the dots at τ, 2τ, 3τ' },
          { role: 'muted', text: 'final value (dashed), 63% level (dotted)' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i7-1 : RC step-response explorer ───────────────────────── */

function crossText(c: ReturnType<typeof crossing>): { note: string | null; tStar: string; warn: boolean } {
  switch (c.status) {
    case 'ok':
    case 'now':
      return { note: null, tStar: '', warn: false }
    case 'flat-now':
      return { note: 'No transient: the capacitor already sits at the final value. t* = 0 because V* equals the start.', tStar: '', warn: false }
    case 'flat-never':
      return { note: 'No transient: the capacitor already sits at the final value. V* is never reached.', tStar: 'never reached', warn: true }
    case 'asymptote':
      return { note: 'V* = V_I: approached but never reached (asymptote); within 1% after 4.61 τ.', tStar: 'asymptote', warn: true }
    case 'beyond':
      return { note: 'Never reached: V* lies beyond the final value.', tStar: 'never reached', warn: true }
    case 'passed':
      return { note: 'Already passed: V* lies before the starting value.', tStar: 'already passed', warn: true }
  }
}

function I71Fig() {
  const [s, setS] = useState<RcExplorer>(RC_DEFAULT)
  const [fc, setFc] = useState(1) // cursor time in units of τ
  const tau = tauMs(s.R_k, s.C_uF)
  const tc = fc * tau
  const i0 = (s.VI - s.V0) / s.R_k
  const c = crossing(s.V0, s.VI, s.Vstar, tau)
  const ct = crossText(c)
  const set = (patch: Partial<RcExplorer>) => setS((q) => ({ ...q, ...patch }))
  const lo = Math.min(s.V0, s.VI, s.Vstar) - 0.5
  const hi = Math.max(s.V0, s.VI, s.Vstar) + 0.5
  const iPad = Math.abs(i0) > 0 ? Math.abs(i0) * 0.25 : 0.5
  const iLo = Math.min(0, i0) - iPad
  const iHi = Math.max(0, i0) + iPad
  const v = (t: number) => rcStep(s.V0, s.VI, tau, t)
  const flat = Math.abs(s.V0 - s.VI) < 1e-9
  const marker = c.t !== null && (c.status === 'ok' || c.status === 'now' || c.status === 'flat-now')
  const tStarText = marker ? `${sig(c.t as number, 4)} ms` : ct.tStar
  const ratioText = marker ? sig((c.t as number) / tau, 4) : '—'
  const ariaV = `Capacitor voltage from ${fmt(s.V0, 1)} V towards ${fmt(s.VI, 1)} V with τ = ${sig(tau, 4)} ms over six time constants. Threshold ${fmt(s.Vstar, 1)} V. ${ct.note ?? (marker ? `Crossing at ${sig(c.t as number, 4)} ms.` : '')}`
  return (
    <Fig
      id="i7-1"
      number="7.3"
      kind="Interactive"
      title="RC step-response explorer."
      note="The blue curve is the capacitor voltage after the source steps to VI, starting from V0; the green dashed tangent reaches the final value one time constant later. Change R or C and only the time scale changes; change V0 and VI and the curve flips between a rise and a decay."
    >
      <ControlGrid max={3}>
        <Fld name="R" label="Resistance R" value={s.R_k} min={0.1} max={100} step={0.1} unit="kΩ" dec={1} onChange={(R_k) => set({ R_k })} />
        <Fld name="C" label="Capacitance C" value={s.C_uF} min={0.01} max={10} step={0.01} unit="μF" dec={2} onChange={(C_uF) => set({ C_uF })} />
        <Fld name="V0" label="Initial capacitor voltage V0" value={s.V0} min={-10} max={10} step={0.1} unit="V" dec={1} onChange={(V0) => set({ V0 })} />
        <Fld name="VI" label="Source after the step VI" value={s.VI} min={-10} max={10} step={0.1} unit="V" dec={1} onChange={(VI) => set({ VI })} />
        <Fld name="Vstar" label="Threshold Vstar" value={s.Vstar} min={-10} max={10} step={0.1} unit="V" dec={1} onChange={(Vstar) => set({ Vstar })} />
        <Fld name="t_c" label="Cursor time t_c" value={tc} min={0} max={6 * tau} step={tau / 100} unit="ms" dec={4} onChange={(t) => setFc(t / tau)} />
      </ControlGrid>
      <div className="mt-4">
        <Panel title="Capacitor voltage v_C(t)">
          <Plane x={[0, 6 * tau]} y={[lo, hi]} equal={false} aspect={0.55} maxHeight={320} axisLabels={['t (ms)', 'v_C (V)']} label={ariaV}>
            <HLine y={s.VI} series="lib-c2" />
            <HLine y={s.Vstar} series="lib-c4" />
            {!flat ? <PolyLine pts={[[0, s.V0], [tau, s.VI]]} series="lib-c3" dashed width={2} /> : null}
            <Curve pts={sampleFn(v, 0, 6 * tau, 240)} series="lib-c1" width={2.5} />
            {marker ? <VLine x={c.t as number} from={lo} to={s.Vstar} series="lib-c3" dotted /> : null}
            {marker ? <PDot at={[c.t as number, s.Vstar]} series="lib-c3" r={5.5} /> : null}
            <VLine x={tc} series="lib-ink" dotted />
            <PDot at={[tc, v(tc)]} series="lib-c1" r={5} />
            <PlaneText at={[6 * tau, s.VI]} anchor="end" series="lib-c2" offset={[-2, -6]}>V_I</PlaneText>
            <PlaneText at={[0, s.Vstar]} series="lib-c4" offset={[6, -6]}>V*</PlaneText>
          </Plane>
        </Panel>
        <div className="mt-4">
          <Panel title="Capacitor current i_C(t)">
            <Plane x={[0, 6 * tau]} y={[iLo, iHi]} equal={false} aspect={0.32} maxHeight={200} axisLabels={['t (ms)', 'i_C (mA)']} label={`Capacitor current from ${sig(i0, 4)} milliamps decaying to zero with the same time constant.`}>
              <HLine y={0} series="lib-ink" dashed={false} />
              <Curve pts={sampleFn((t) => i0 * Math.exp(-t / tau), 0, 6 * tau, 240)} series="lib-c1" width={2.5} />
              <VLine x={tc} series="lib-ink" dotted />
            </Plane>
          </Panel>
        </div>
      </div>
      <Key
        items={[
          { role: 'c1', text: 'capacitor voltage and current' },
          { role: 'c2', text: 'source level V_I', dashed: true },
          { role: 'c4', text: 'threshold V*', dashed: true },
          { role: 'c3', text: 'tangent at t = 0, crossing marker', dashed: true },
        ]}
      />
      <div role="status" aria-live="polite" className="mt-3 text-sm">
        {ct.note ? <p className={ct.warn ? WARN : 'text-ink-muted'}>{ct.note}</p> : <p className="text-ink-muted">The curve crosses V* once, at t*.</p>}
      </div>
      <div className="mt-3">
        <StatGrid cols={4}>
          <Stat label="Time constant τ = R·C" value={`${sig(tau, 4)} ms`} />
          <Stat label="v_C(t_c)" value={`${sig(v(tc), 4)} V`} />
          <Stat label="i_C(0+) = (VI − V0)/R" value={`${sig(i0, 4)} mA`} />
          <Stat label="Time to reach V*, t*" value={tStarText} />
          <Stat label="t*/τ" value={ratioText} />
          <Stat label="Energy at start ½·C·V0²" value={`${sig(energyUJ(s.C_uF, s.V0), 4)} μJ`} />
          <Stat label="Energy at the end ½·C·VI²" value={`${sig(energyUJ(s.C_uF, s.VI), 4)} μJ`} />
          <Stat label="Change completed at the cursor" value={`${fmt(fracDone(tc, tau) * 100, 1)}%`} />
        </StatGrid>
      </div>
      <div className="mt-4">
        <ResetButton
          onClick={() => {
            setS(RC_DEFAULT)
            setFc(1)
          }}
        />
      </div>
    </Fig>
  )
}

/* ───────────────────────── f7-3 : ramp and impulse responses ───────────────────────── */

function F73Fig() {
  const pulseL = sampleFn(pulseExact, 0, PULSE.width, 24)
  const pulseR = sampleFn(pulseExact, PULSE.width, 3, 300)
  const pulse = joinPieces([[[0, 0], ...pulseL, ...pulseR.slice(1)]])
  const impulse: XY[] = [[0, 0], [0, 0.05], ...sampleFn(impulseModel, 0, 3, 300).slice(1)]
  const insetPulse = [...sampleFn(pulseExact, 0, PULSE.width, 30), ...sampleFn(pulseExact, PULSE.width, 0.03, 40).slice(1)]
  const insetImp: XY[] = [[0, 0], [0, 0.05], ...sampleFn(impulseModel, 0, 0.03, 40).slice(1)]
  return (
    <Fig
      id="f7-3"
      number="7.4"
      title="Ramp response and impulse response of an RC circuit."
      note="Left: a ramp input (orange) and the capacitor voltage (blue), which settles to a parallel ramp lagging by τ in time and ατ in voltage. Right: the response to a short pulse (blue) and the impulse model with the same area (orange dashed) are indistinguishable after the pulse; the inset shows the 10 μs in which they differ."
    >
      <PanelGrid>
        <Panel title="Ramp: α = 1 V/μs, τ = 0.2 μs">
          <Plane x={[0, 1.5]} y={[0, 1.6]} equal={false} aspect={0.95} maxHeight={380} tickStep={[0.5, 0.4]} axisLabels={['t (μs)', 'v (V)']} label="Ramp response of an RC circuit with α = 1 volt per microsecond and τ = 0.2 microseconds. The input is the line v = t; the output v_C = (t − 0.2) + 0.2e^(−t/0.2) lags it and approaches the parallel asymptote v = t − 0.2. At t = 1 μs the input is 1.000 V and the output 0.80135 V; the vertical gap is ατ = 0.2 V and the horizontal gap at 0.8 V is τ = 0.2 μs.">
            <Curve pts={sampleFn(rampIn, 0, 1.5, 2)} series="lib-c2" width={2.5} />
            <Curve pts={sampleFn(rampAsym, 0.2, 1.5, 2)} series="lib-ink" dashed width={1.5} />
            <Curve pts={sampleFn(rampOut, 0, 1.5, 200)} series="lib-c1" width={2.5} />
            <PolyLine pts={[[1, 0.80135], [1, 1]]} series="lib-c3" width={3} />
            <PolyLine pts={[[0.8, 0.8], [1, 0.8]]} series="lib-c3" width={3} />
            <PDot at={[1, 1]} series="lib-c2" r={4.5} />
            <PDot at={[1, 0.80135]} series="lib-c1" r={4.5} />
            <PlaneText at={[1, 0.9]} series="lib-c3" offset={[8, 4]}>α τ = 0.2 V</PlaneText>
            <PlaneText at={[0.9, 0.8]} anchor="middle" series="lib-c3" offset={[-12, 20]}>τ = 0.2 μs</PlaneText>
            <PlaneText at={[1, 1]} anchor="end" offset={[-8, -6]}>1.000 V</PlaneText>
            <PlaneText at={[1, 0.80135]} anchor="start" offset={[8, 17]}>0.80135 V</PlaneText>
          </Plane>
        </Panel>
        <Panel title="Short pulse: τ = 1 ms">
          <Plane x={[0, 3]} y={[0, 0.055]} equal={false} aspect={0.95} maxHeight={380} tickStep={[0.5, 0.01]} axisLabels={['t (ms)', 'v (V)']} label="Response of a 1 millisecond RC circuit to a 5 volt, 10 microsecond pulse (blue, exact) and the impulse model 0.05 e^(−t/1 ms) with the same area (orange dashed). After the pulse the two coincide to within half a percent: exact end of pulse 0.04975 V, impulse model 0.05 V.">
            <Curve pts={impulse} series="lib-c2" dashed width={2.5} />
            <Curve pts={pulse} series="lib-c1" width={2.5} />
            <PlaneText at={[0.2, 0.0525]} offset={[6, 0]}>pulse: 5 V for 10 μs,</PlaneText>
            <PlaneText at={[0.2, 0.0525]} offset={[6, 14]}>area 5×10⁻⁵ V·s</PlaneText>
            <PlaneText at={[1.6, 0.03]} series="lib-c1" offset={[0, 0]}>exact: 0.04975 V</PlaneText>
            <PlaneText at={[1.6, 0.03]} series="lib-c2" offset={[0, 15]}>impulse model: 0.05 V</PlaneText>
          </Plane>
        </Panel>
      </PanelGrid>
      <div className="mx-auto mt-6 max-w-[26rem]">
        <Panel title="Inset: the first 30 μs of the pulse response">
          <div className="rounded-sm border border-line-strong p-1">
            <Plane x={[0, 0.03]} y={[0, 0.055]} equal={false} aspect={0.8} maxHeight={260} tickStep={[0.01, 0.01]} axisLabels={['t (ms)', 'v (V)']} label="Inset, 0 to 30 microseconds: the exact response rises almost linearly to 0.04975 V at the end of the 10 microsecond pulse and then decays; the impulse model jumps to 0.05 V at t = 0 and decays.">
              <Curve pts={insetImp} series="lib-c2" dashed width={2.5} />
              <Curve pts={insetPulse} series="lib-c1" width={2.5} />
              <VLine x={PULSE.width} series="lib-ink" dotted />
              <PDot at={[PULSE.width, pulseExact(PULSE.width)]} series="lib-c1" r={4.5} label="0.04975 V" offset={[8, 18]} />
              <PDot at={[0, 0.05]} series="lib-c2" r={4.5} label="0.05 V" offset={[8, -6]} />
            </Plane>
          </div>
        </Panel>
      </div>
      <Key items={[{ role: 'c2', text: 'input ramp and impulse model' }, { role: 'c1', text: 'exact response' }, { role: 'c3', text: 'brackets: lag in voltage ατ and in time τ' }]} />
    </Fig>
  )
}

/* ───────────────────────── f7-4 : rising and falling delays ───────────────────────── */

function RcMini({ rLabel, vLabel, bLabel, node, label }: { rLabel: string; vLabel: string; bLabel: string; node: string; label: string }) {
  return (
    <Frame w={190} h={150} maxWidth={330} label={label}>
      <VSrc at={[26, 70]} plus="up" r={13} />
      <Wire pts={[[26, 57], [26, 30], [58, 30]]} />
      <Res a={[58, 30]} b={[116, 30]} />
      <Wire pts={[[116, 30], [136, 30]]} />
      <Dt at={[136, 30]} />
      <Cap a={[136, 30]} b={[136, 100]} role="c1" />
      <Wire pts={[[136, 100], [136, 108]]} />
      <Gnd at={[136, 108]} />
      <Wire pts={[[26, 83], [26, 108], [136, 108]]} />
      <T x={26} y={16} anchor="middle" role="c2" bold>{vLabel}</T>
      <T x={87} y={20} role="c1" bold>{rLabel}</T>
      <T x={143} y={66} anchor="start" role="c1" bold>C_GS</T>
      <T x={136} y={22} anchor="middle" bold>{node}</T>
      <T x={85} y={138} role="muted">{bLabel}</T>
    </Frame>
  )
}

function F74Fig() {
  const tr = F74.tRiseNs
  const tf = F74.tFallPs
  return (
    <Fig
      id="f7-4"
      number="7.5"
      title="Rising and falling delays of an inverter driving a gate capacitance."
      note="Top: the circuits seen by node B during a rising and a falling transition. Bottom: the resulting waveforms, on time axes that differ by a factor of 100. Each delay is the time to cross the valid output level and is about 1.6 time constants here."
    >
      <PanelGrid>
        <Panel title="A falls: switch open">
          <RcMini vLabel="V_S" rLabel="R_L" bLabel="v_B(0) ≈ 0" node="v_B" label="Equivalent circuit for the rising transition: the supply V_S, series R_L and the gate capacitance C_GS to ground; node voltage v_B starts near 0 because the switch is open." />
          <p className="mt-1 text-center text-sm text-ink-muted">A falls: switch open, v_B(0) ≈ 0</p>
        </Panel>
        <Panel title="A rises: switch closed">
          <RcMini vLabel="V_TH" rLabel="R_TH" bLabel="v_B(0) = V_S" node="v_B" label="Equivalent circuit for the falling transition: a Thévenin source V_TH = 0.0495 V with series R_TH = R_L ∥ R_ON = 9.901 ohms and the gate capacitance; v_B starts at V_S." />
          <p className="mt-1 text-center text-sm text-ink-muted">A rises: switch closed, v_B(0) = V_S</p>
          <p className="mt-1 text-center text-sm text-ink-muted">V_TH = 0.0495 V, R_TH = R_L ∥ R_ON = 9.901 Ω</p>
        </Panel>
        <Panel title="Rise: t in ns">
          <Plane x={[0, 0.5]} y={[0, 5.5]} equal={false} aspect={0.8} maxHeight={320} tickStep={[0.1, 1]} axisLabels={['t (ns)', 'v_B (V)']} label="Rising waveform v_B = 5(1 − e^(−t/0.1 ns)) for 0 to 0.5 nanoseconds. The line V_OH = 4 V is crossed at t_r = 0.1609 ns; the time constant τ = 0.1 ns is marked by a vertical guide.">
            <HLine y={F74.VOH} series="lib-c4" />
            <VLine x={F74.tauRiseNs} series="lib-ink" dotted />
            <Curve pts={sampleFn(f74Rise, 0, 0.5, 200)} series="lib-c1" width={2.5} />
            <VLine x={tr} from={0} to={F74.VOH} series="lib-c3" dotted />
            <PDot at={[tr, F74.VOH]} series="lib-c3" r={5} label="t_r = 0.16 ns" offset={[8, 18]} />
            <PlaneText at={[F74.tauRiseNs, 0]} offset={[-6, -8]} anchor="end">τ = 0.1 ns</PlaneText>
            <PlaneText at={[0, F74.VOH]} series="lib-c4" offset={[6, -6]}>V_OH = 4 V</PlaneText>
          </Plane>
        </Panel>
        <Panel title="Fall: t in ps">
          <Plane x={[0, 5]} y={[0, 5.5]} equal={false} aspect={0.8} maxHeight={320} tickStep={[1, 1]} axisLabels={['t (ps)', 'v_B (V)']} label="Falling waveform v_B = 0.0495 + 4.9505 e^(−t/0.9901 ps) for 0 to 5 picoseconds. The line V_OL = 1 V is crossed at t_f = 1.634 ps; the time constant τ = 0.99 ps is marked by a vertical guide.">
            <HLine y={F74.VOL} series="lib-c4" />
            <VLine x={F74.tauFallPs} series="lib-ink" dotted />
            <Curve pts={sampleFn(f74Fall, 0, 5, 200)} series="lib-c1" width={2.5} />
            <VLine x={tf} from={0} to={F74.VOL} series="lib-c3" dotted />
            <PDot at={[tf, F74.VOL]} series="lib-c3" r={5} label="t_f = 1.6 ps" offset={[8, -8]} />
            <PlaneText at={[F74.tauFallPs, 0]} offset={[-6, -8]} anchor="end">τ = 0.99 ps</PlaneText>
            <PlaneText at={[5, F74.VOL]} series="lib-c4" anchor="end" offset={[-4, 16]}>V_OL = 1 V</PlaneText>
          </Plane>
        </Panel>
      </PanelGrid>
      <Key items={[{ role: 'c1', text: 'node voltage v_B' }, { role: 'c4', text: 'valid levels V_OH and V_OL', dashed: true }, { role: 'c3', text: 'threshold crossing' }]} />
      <Reading items={['t_f = 0.9901 ln(4.9505/0.9505) = 1.634 ps; the lecture\'s approximation V_TH ≈ 0, R_TH ≈ 10 Ω gives 1.6 ps.']} />
    </Fig>
  )
}

/* ───────────────────────── i7-2 : inverter delay explorer ───────────────────────── */

function InvSchematic({ n }: { n: number }) {
  return (
    <Frame w={280} h={150} maxWidth={420} label={`Schematic: supply V_S, pull-up R_L to the output node, the switch-resistor model of the MOSFET (a switch in series with R_ON) to ground, and ${n} gate loads on the output node.`}>
      <Wire pts={[[30, 16], [150, 16]]} />
      <T x={30} y={12} anchor="start" bold>V_S</T>
      <Res a={[70, 16]} b={[70, 62]} />
      <T x={84} y={42} anchor="start" role="c1" bold>R_L</T>
      <Dt at={[70, 62]} />
      <T x={78} y={72} anchor="start" bold>out</T>
      <Sw a={[70, 62]} b={[70, 96]} closed={false} />
      <Res a={[70, 96]} b={[70, 128]} amp={4} zigs={4} />
      <T x={84} y={112} anchor="start" role="c1" bold>R_ON</T>
      <Gnd at={[70, 128]} />
      <Wire pts={[[70, 62], [150, 62]]} />
      <Cap a={[150, 62]} b={[150, 112]} role="c3" />
      <Wire pts={[[150, 112], [150, 118]]} />
      <Gnd at={[150, 118]} />
      <Cap a={[190, 62]} b={[190, 112]} role="c3" />
      <Wire pts={[[150, 62], [190, 62]]} />
      <Wire pts={[[190, 112], [190, 118]]} />
      <Gnd at={[190, 118]} />
      <T x={226} y={92} anchor="start" role="c3" bold>×N gates</T>
      <T x={226} y={108} anchor="start" role="c3">N = {n}</T>
    </Frame>
  )
}

function I72Fig() {
  const [s, setS] = useState<Inv>(INV_DEFAULT)
  const set = (patch: Partial<Inv>) => setS((q) => ({ ...q, ...patch }))
  const r = inverter(s)
  const raw = (v: number) => Math.min(v, s.VS)
  const tauR = r.taur
  const tauF = r.tauf
  const yTop = s.VS + 0.3
  const half = s.VS / 2
  const msgs: string[] = []
  if (!r.valid) msgs.push('Invalid discipline: need V_OL < V_OH. No delays shown.')
  else {
    if (r.trNote === 'never') msgs.push('t_r: output never reaches V_OH (final value is V_S).')
    if (r.trNote === 'already') msgs.push('t_r = 0: output already above V_OH.')
    if (r.tfNote === 'never') msgs.push(`t_f: output never falls to V_OL; the static low level V_low = ${sig(r.Vlow, 4)} V is not a valid 0 (static discipline violated).`)
    if (r.tfNote === 'zero') msgs.push('t_f = 0: V_OL is at or above V_S.')
  }
  if (r.limited) msgs.push('Threshold limited to V_S.')
  const dash = '—'
  const tr = r.valid && r.tr !== null ? `${sig(r.tr, 4)} ps` : dash
  const tf = r.valid && r.tf !== null ? `${sig(r.tf, 4)} ps` : dash
  const lab = `Inverter output node: rise (left) with τ_r = ${sig(tauR, 4)} ps and fall (right) with τ_f = ${sig(tauF, 4)} ps. ${msgs.join(' ')}`
  return (
    <Fig
      id="i7-2"
      number="7.6"
      kind="Interactive"
      title="Inverter delay explorer: drive resistance, load capacitance, fan-out and the discipline."
      note="The inverter's output node during a rise (left) and a fall (right), with the valid levels in red. Load capacitance is the fan-out times the gate capacitance plus the wire; the rising delay scales with R_L, the falling delay with R_L ∥ R_ON. Watch the power-delay product stay almost fixed as R_L changes."
    >
      <InvSchematic n={s.N} />
      <ControlGrid max={3}>
        <Fld name="VS" label="Supply VS" value={s.VS} min={1} max={5} step={0.1} unit="V" dec={1} onChange={(VS) => set({ VS })} />
        <Fld name="RL" label="Pull-up RL" value={s.RL} min={0.1} max={100} step={0.1} unit="kΩ" dec={1} onChange={(RL) => set({ RL })} />
        <Fld name="RON" label="On-resistance RON" value={s.RON} min={1} max={1000} step={1} unit="Ω" dec={0} onChange={(RON) => set({ RON })} />
        <Fld name="CGS" label="Gate capacitance CGS" value={s.CGS} min={1} max={200} step={1} unit="fF" dec={0} onChange={(CGS) => set({ CGS })} />
        <Fld name="N" label="Fan-out N" value={s.N} min={1} max={20} step={1} unit="gates" dec={0} onChange={(N) => set({ N })} />
        <Fld name="Cwire" label="Wire capacitance Cwire" value={s.Cwire} min={0} max={500} step={1} unit="fF" dec={0} onChange={(Cwire) => set({ Cwire })} />
        <Fld name="VOH" label="Valid high VOH" value={raw(s.VOH)} min={0} max={5} step={0.05} unit="V" dec={2} onChange={(VOH) => set({ VOH })} />
        <Fld name="VOL" label="Valid low VOL" value={raw(s.VOL)} min={0} max={5} step={0.05} unit="V" dec={2} onChange={(VOL) => set({ VOL })} />
      </ControlGrid>
      <div className="mt-4">
        <Toggle label="Rise start" value={s.approx ? 'approx' : 'exact'} onChange={(v) => set({ approx: v === 'approx' })} options={[{ value: 'exact', label: 'exact v_B(0) = V_low' }, { value: 'approx', label: 'approximate v_B(0) = 0 for the rise' }]} />
      </div>
      <div className="mt-4">
        <PanelGrid>
          <Panel title="Rise (t in ps)">
            <Plane x={[0, 5 * tauR]} y={[0, yTop]} equal={false} aspect={0.8} maxHeight={320} axisLabels={['t (ps)', 'v_B (V)']} label={`Rising waveform of the output node over five time constants τ_r = ${sig(tauR, 4)} ps. ${r.tr !== null && r.valid ? `It crosses V_OH at ${sig(r.tr, 4)} ps.` : 'No valid crossing.'}`}>
              <HLine y={r.VOH} series="lib-c4" />
              <HLine y={r.VOL} series="lib-c4" />
              <HLine y={half} series="lib-ink" dotted />
              <Curve pts={sampleFn((t) => invRise(r, s.VS, t), 0, 5 * tauR, 200)} series="lib-c1" width={2.5} />
              {r.valid && r.tr !== null && r.trNote === null ? <PDot at={[r.tr, r.VOH]} series="lib-c3" r={5} /> : null}
              {r.valid && r.t50 !== null && r.t50 > 0 ? <Ring at={[r.t50, half]} series="lib-c3" r={5} /> : null}
              <PlaneText at={[5 * tauR, r.VOH]} anchor="end" series="lib-c4" offset={[-2, -6]}>V_OH</PlaneText>
              <PlaneText at={[5 * tauR, r.VOL]} anchor="end" series="lib-c4" offset={[-2, 15]}>V_OL</PlaneText>
            </Plane>
          </Panel>
          <Panel title="Fall (t in ps)">
            <Plane x={[0, 5 * tauF]} y={[0, yTop]} equal={false} aspect={0.8} maxHeight={320} axisLabels={['t (ps)', 'v_B (V)']} label={`Falling waveform of the output node over five time constants τ_f = ${sig(tauF, 4)} ps. ${r.tf !== null && r.valid ? `It crosses V_OL at ${sig(r.tf, 4)} ps.` : 'No valid crossing.'}`}>
              <HLine y={r.VOH} series="lib-c4" />
              <HLine y={r.VOL} series="lib-c4" />
              <HLine y={half} series="lib-ink" dotted />
              <Curve pts={sampleFn((t) => invFall(r, s.VS, t), 0, 5 * tauF, 200)} series="lib-c1" width={2.5} />
              {r.valid && r.tf !== null && r.tfNote === null ? <PDot at={[r.tf, r.VOL]} series="lib-c3" r={5} /> : null}
              <PlaneText at={[5 * tauF, r.VOH]} anchor="end" series="lib-c4" offset={[-2, -6]}>V_OH</PlaneText>
              <PlaneText at={[5 * tauF, r.VOL]} anchor="end" series="lib-c4" offset={[-2, -6]}>V_OL</PlaneText>
            </Plane>
          </Panel>
        </PanelGrid>
      </div>
      <Key items={[{ role: 'c1', text: 'output node voltage v_B' }, { role: 'c4', text: 'V_OH and V_OL', dashed: true }, { role: 'c3', text: 'crossings (filled: valid level, ring: V_S/2)' }, { role: 'muted', text: 'V_S/2 (dotted)' }]} />
      <div role="status" aria-live="polite" className="mt-3 space-y-1 text-sm">
        {msgs.length ? msgs.map((m) => <p key={m} className={WARN}>{m}</p>) : <p className="text-ink-muted">Both delays are defined: the output reaches V_OH on the way up and V_OL on the way down.</p>}
      </div>
      <p className="sr-only">{lab}</p>
      <div className="mt-3">
        <StatGrid cols={4}>
          <Stat label="Load C = N·C_GS + C_wire" value={`${sig(r.C, 4)} fF`} />
          <Stat label="Static low V_low" value={`${sig(r.Vlow, 4)} V`} />
          <Stat label="R_TH = R_L ∥ R_ON" value={`${sig(r.RTH, 4)} Ω`} />
          <Stat label="τ_r = R_L·C" value={`${sig(r.taur, 4)} ps`} />
          <Stat label="τ_f = R_TH·C" value={`${sig(r.tauf, 4)} ps`} />
          <Stat label="Rise delay t_r" value={tr} />
          <Stat label="Fall delay t_f" value={tf} />
          <Stat label="50% rise t_50" value={r.valid && r.t50 !== null ? `${sig(r.t50, 4)} ps` : dash} />
          <Stat label="Ratio t_r / t_f" value={r.valid && r.ratio !== null ? sig(r.ratio, 4) : dash} />
          <Stat label="Static power P = V_S²/(R_L + R_ON)" value={`${sig(r.P, 4)} mW`} />
          <Stat label="Power-delay product P·t_r" value={r.valid && r.Ptr !== null ? `${sig(r.Ptr, 4)} pJ` : dash} />
        </StatGrid>
      </div>
      <div className="mt-4">
        <ResetButton onClick={() => setS(INV_DEFAULT)} />
      </div>
    </Fig>
  )
}

/* ───────────────────────── f7-5 : scope measurement of τ ───────────────────────── */

function F75Fig() {
  const fin = scopeFinal()
  const slope = scopeSlope()
  const tau = SCOPE.tauUs
  const lvl63 = (1 - Math.exp(-1)) * fin
  const xT = Array.from({ length: 11 }, (_, k) => ({ v: 2 * k, label: String(2 * k) }))
  const yT = [0, 1, 2, 3, 4, 5].map((v) => ({ v, label: String(v) }))
  const ctot = scopeCtotalPf()
  return (
    <Fig
      id="f7-5"
      number="7.7"
      title="Measuring a node's time constant on the oscilloscope (Lab 2)."
      evidence={['SYNTHESIS']}
      note="A simulated oscilloscope trace of node P charging through 100 kΩ while loaded by a 10 MΩ, 15 pF probe. The tangent at the start and the 63% crossing both give τ = 4.2 μs; the probe pulls the final level 1% below the 5 V supply."
    >
      <Plane bare clip={false} x={[0, 20]} y={[0, 5.5]} equal={false} aspect={0.62} maxHeight={420} label="Simulated oscilloscope trace of node P: v_P = 4.950(1 − e^(−t/4.2 μs)) over 0 to 20 microseconds on a graticule of 2 microseconds and 1 volt per division. The tangent at the start (initial slope 1.18 volts per microsecond) reaches the final level 4.950 volts at t = 4.2 microseconds, where the trace itself crosses 63 percent of its change, 3.129 volts. The 5 volt supply level is 1 percent above the final level.">
        <Axes x={[0, 20]} y={[0, 5.5]} xTicks={xT} yTicks={yT} xLabel="t (μs), 2 μs/div" yLabel="v_P (V), 1 V/div" />
        <HLine y={5} series="lib-ink" dotted />
        <HLine y={fin} series="lib-ink" />
        <HLine y={lvl63} series="lib-ink" dotted />
        <VLine x={tau} from={0} to={lvl63} series="lib-c3" dotted />
        <PolyLine pts={[[0, 0], [tau, fin]]} series="lib-c3" width={2.25} />
        <PolyLine pts={[[tau, fin], [(5.5 / fin) * tau, 5.5]]} series="lib-c3" dashed width={2} />
        <Curve pts={sampleFn(scopeV, 0, 20, 240)} series="lib-c1" width={3} />
        <PDot at={[tau, lvl63]} series="lib-c3" r={5.5} />
        <PlaneText at={[20, 5]} anchor="end" offset={[-2, -6]}>V_S = 5 V</PlaneText>
        <PlaneText at={[20, fin]} anchor="end" offset={[-2, 16]}>final level 4.950 V</PlaneText>
        <PlaneText at={[20, lvl63]} anchor="end" offset={[-2, 16]}>63%: 3.129 V</PlaneText>
        <PlaneText at={[tau, 0]} anchor="start" series="lib-c3" offset={[6, -8]}>t = 4.2 μs</PlaneText>
      </Plane>
      <Key items={[{ role: 'c1', text: 'trace v_P(t)' }, { role: 'c3', text: 'tangent at t = 0 (solid) and its continuation (dashed); 63% crossing' }, { role: 'muted', text: 'final level, 63% level and supply level (dotted)' }]} />
      <div className="mt-3 rounded-sm border border-line-strong p-3 text-sm leading-relaxed text-ink" role="note" aria-label="Scope readout">
        <p>initial slope {fmt(slope, 2)} V/μs → τ = {fmt(tau, 1)} μs</p>
        <p>R_TH = {fmt(scopeRth(), 2)} kΩ → C_P = {fmt(ctot, 2)} pF</p>
        <p>minus 15 pF probe → {fmt(ctot - SCOPE.Cprobe, 2)} pF</p>
      </div>
      <Reading items={[`Final level = 5 V × 10 MΩ / (100 kΩ + 10 MΩ) = ${fmtTrim(fin, 3)} V.`]} />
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
    case 'i7-1':
      return <I71Fig />
    case 'f7-3':
      return <F73Fig />
    case 'f7-4':
      return <F74Fig />
    case 'i7-2':
      return <I72Fig />
    case 'f7-5':
      return <F75Fig />
    default:
      return null
  }
}
