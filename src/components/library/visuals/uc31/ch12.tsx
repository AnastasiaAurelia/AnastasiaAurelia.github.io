import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid } from '@/components/long-form/chart-kit'
import { Plane, PlaneText } from '@/components/library/viz-kit'
import { Curve, HLine, VLine, sampleFn } from '@/components/library/plot-kit'
import { Axes, Clipped, Fig, Key, Marks, NumFld, Panel, PanelGrid, Table, fix, linTicks, sig, type AxisTick, type Pt } from './shared'
import { Shade, mn } from './bode'
import { FollowerA, FollowerB, FollowerC, SeriesPassCircuit, VccsCircuit } from './ch12-schematics'
import { DoubleArrow, flagRuns, stepTicks } from './plot-extras'
import {
  BASE_CURRENT_MA,
  F121_PARAMS,
  F121_ROUT,
  F121_SOURCE,
  F121_VL,
  F123_TABLE,
  REG_DEFAULT,
  RIPPLE,
  SERIES,
  VCCS_DEFAULT,
  capacitorVoltage,
  r1ForZener,
  r1MinHandout,
  rectified,
  regulator,
  regulatorIz,
  regulatorVl,
  rippleDeltaT,
  rippleFactor,
  rippleHeight,
  rippleVmax,
  seriesCurrentLimit,
  seriesVout,
  vccs,
  vccsIcAtVin,
  vccsIoutAtRl,
  zenerCurrentMa,
  type RegState,
  type VccsState,
} from './math-ch12'

/** UC31 chapter 12 — power supplies, regulators and current sources (f12-1 … f12-5, i12-1, i12-2). Maths in ./math-ch12. */

const L = Math.log10
const num = (v: number, d: number) => fix(v, d)

/* ───────────────────────── f12-2 ───────────────────────── */

function F122() {
  const vmax = rippleVmax()
  const vr = rippleHeight()
  const vmin = vmax - vr
  const mean = (vmax + vmin) / 2
  const rect = useMemo(() => sampleFn((ms) => rectified(ms * 1e-3), 0, 25, 1500), [])
  const cap = useMemo(() => sampleFn((ms) => capacitorVoltage(ms * 1e-3), 0, 25, 1500), [])
  return (
    <Fig
      id="f12-2"
      number="12.1"
      title="Ripple of a reservoir-capacitor supply: the capacitor ramps down between the charging peaks."
      note="The dashed curve is the rectified secondary; the solid curve is the capacitor voltage, which falls at the rate I_L / C between peaks. Its drop over one period is the ripple."
    >
      <Plane
        bare
        clip={false}
        equal={false}
        x={[0, 25]}
        y={[0, 13]}
        aspect={0.7}
        maxHeight={400}
        label={`Voltage against time from 0 to 25 milliseconds. Dashed: the full-wave rectified secondary minus two diode drops, peaking at ${num(vmax, 2)} volts. Solid: the capacitor voltage, falling linearly from ${num(vmax, 2)} volts at each peak to ${num(vmin, 2)} volts after ${num(rippleDeltaT() * 1e3, 2)} milliseconds and then rising again with the next peak; the ripple v r is ${num(vr, 3)} volts and the mean is ${num(mean, 2)} volts.`}
      >
        <Axes x={[0, 25]} y={[0, 13]} xTicks={stepTicks(25, 5)} yTicks={[0, 2, 4, 6, 8, 10, 12].map((v) => ({ v, label: String(v) }))} xLabel="t (ms)" yLabel="V" />
        <Clipped>
          <HLine y={vmax} series="lib-ink" dotted />
          <HLine y={vmin} series="lib-ink" dotted />
          <HLine y={mean} series="lib-ink" dashed={false} width={0.9} />
          <Curve pts={rect} series="lib-c2" dashed width={1.8} />
          <Curve pts={cap} series="lib-c1" width={2.8} />
        </Clipped>
        <DoubleArrow a={[24.4, vmin]} b={[24.4, vmax]} role="c3" />
        <PlaneText at={[24.4, 12.3]} anchor="end" offset={[-2, 0]} series="lib-c3">{`v_r = ${num(vr, 3)} V`}</PlaneText>
      </Plane>
      <Key items={[{ role: 'c2', text: 'rectified secondary − 2 diode drops', dashed: true }, { role: 'c1', text: 'capacitor voltage' }, { role: 'ink', text: `dotted: V_max = ${num(vmax, 2)} V and V_min = ${num(vmin, 2)} V; thin line: mean ${num(mean, 2)} V`, dashed: true }]} />
      <p className="mt-2 text-sm text-ink-muted">I_L = 200 mA, C = 2200 µF, f_r = 120 Hz, Δt = {num(rippleDeltaT() * 1e3, 2)} ms, v_r = I_L / (f_r C) = {num(vr, 3)} V. Peak of the rectified curve: {RIPPLE.vpk} V − {RIPPLE.drop} V.</p>
    </Fig>
  )
}

/* ───────────────────────── f12-1 ───────────────────────── */

function F121() {
  const ib = (F121_VL / F121_PARAMS.rl / (F121_PARAMS.beta + 1)) * 1e3
  return (
    <Fig
      id="f12-1"
      number="12.2"
      title="The emitter-follower regulator in three stages: circuit, Zener replaced by its model, and the final source-and-resistance equivalent."
      note="Left, the circuit of the lecture; middle, the Zener replaced by V_Z and r_Z; right, the equivalent seen by the load. The numbers are those of Worked example 12.2 (V_CC = 12 V, V_Z = 6.2 V, r_Z = 10 Ω, R1 = 1 kΩ, β_F = 50)."
    >
      <PanelGrid>
        <Panel title="(a) The circuit">
          <FollowerA />
        </Panel>
        <Panel title="(b) Model the Zener">
          <FollowerB />
        </Panel>
        <Panel title="(c) Thevenin at the base, then emitter-follower">
          <FollowerC />
        </Panel>
      </PanelGrid>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-relaxed text-ink-muted">
        <li>Panel (a) at R_L = 100 Ω: I1 = 5.8 mA, I_B = {num(ib, 2)} mA, I_Z = 4.7 mA; V_CC = 12 V, R1 = 1 kΩ, V_Z = 6.2 V.</li>
        <li>Panel (c): source V_Z − 0.6 V = {num(F121_SOURCE, 1)} V in series with r_Z/(β_F + 1) = 10/51 = {num(F121_ROUT, 3)} Ω, so v_L = {num(F121_VL, 3)} V for R_L = 100 Ω.</li>
        <li>The equivalent is valid for R_L above R_L,min = 18.9 Ω, where the load current is about 296 mA.</li>
      </ul>
    </Fig>
  )
}

/* ───────────────────────── i12-1 ───────────────────────── */

function I121() {
  const [s, setS] = useState<RegState>(REG_DEFAULT)
  const set = <K extends keyof RegState>(k: K) => (v: RegState[K]) => setS((o) => ({ ...o, [k]: v }))
  const r = regulator(s)
  const ok = r.valid
  const lo = L(5)
  const hi = 3
  const curve = useMemo(() => (ok ? sampleFn((x) => regulatorVl(s, 10 ** x), lo, hi, 240) : []), [s, ok, lo])
  const izCurve = useMemo(() => (ok ? sampleFn((x) => regulatorIz(s, 10 ** x), lo, hi, 240) : []), [s, ok, lo])
  const yTop = Math.ceil(Math.max(s.vz, 1)) + 1
  const izTop = Math.max(1, Math.ceil(Math.max(...izCurve.map((p) => p[1]), 1) * 1.1))
  const xt: AxisTick[] = [5, 10, 20, 50, 100, 200, 500, 1000].map((v) => ({ v: L(v), label: v >= 1000 ? '1k' : String(v) }))
  const izShown = r.iz < 0.005 ? 0 : r.iz
  const rlMinIn = r.rlMin >= 5 && r.rlMin <= 1000
  const mA = (v: number) => num(v < 0.005 ? 0 : v, 2)
  return (
    <Fig
      id="i12-1"
      number="12.3"
      kind="Interactive"
      title="Emitter-follower regulator explorer: output voltage, Zener current and the limit of regulation."
      note="The dot is the present operating point; the dashed line is R_L,min. Below it the Zener has no current and the output falls away from V_Z − 0.6 V."
    >
      <ControlGrid>
        <NumFld label="Supply V_CC" unit="V" value={s.vcc} min={8} max={24} step={0.1} onChange={set('vcc')} />
        <NumFld label="Zener voltage V_Z" unit="V" value={s.vz} min={3.3} max={12} step={0.1} onChange={set('vz')} />
        <NumFld label="Zener resistance r_Z" unit="Ω" value={s.rz} min={1} max={50} step={1} onChange={set('rz')} />
        <NumFld label="R1" unit="Ω" value={s.r1} min={100} max={20000} log logStep={0.02} onChange={set('r1')} />
        <NumFld label="Current gain β_F" value={s.beta} min={20} max={300} step={5} onChange={set('beta')} />
        <NumFld label="Load R_L" unit="Ω" value={s.rl} min={5} max={1000} log logStep={0.02} onChange={set('rl')} />
      </ControlGrid>
      <div className="mt-3">
        <ResetButton onClick={() => setS(REG_DEFAULT)} />
      </div>
      <PanelGrid>
        <Panel title="Circuit with live branch currents (mA)">
          <FollowerA live={{ i1: ok ? mA(r.i1) : '—', ib: ok ? mA(r.ib) : '—', iz: ok ? mA(r.iz) : '—', vz: `${num(s.vz, 1)} V` }} />
        </Panel>
        <Panel title="Output against load">
          {ok ? (
            <div className="space-y-3">
              <Plane bare clip={false} equal={false} x={[lo, hi]} y={[0, yTop]} aspect={0.75} maxHeight={300} label={`Output voltage v L in volts against load resistance from 5 ohms to 1 kilohm on a logarithmic axis. At the present load ${sig(s.rl, 3)} ohms the output is ${num(r.vl, 3)} volts. ${rlMinIn ? `R L min is ${num(r.rlMin, 1)} ohms, shown dashed.` : ''} ${r.regulating ? 'The Zener is regulating.' : 'The Zener is off: not regulating.'}`}>
                <Axes x={[lo, hi]} y={[0, yTop]} xTicks={xt} yTicks={linTicks(0, yTop, 5)} xLabel="R_L (Ω)" yLabel="v_L (V)" />
                <Clipped>
                  {rlMinIn ? <VLine x={L(r.rlMin)} series="lib-c2" dashed width={1.8} /> : null}
                  <Curve pts={curve} series="lib-c1" width={2.8} />
                </Clipped>
                <Marks pts={[[L(s.rl), r.vl]]} series="lib-c3" r={5.5} titles={[`v_L = ${num(r.vl, 3)} V`]} />
              </Plane>
              <Plane bare clip={false} equal={false} x={[lo, hi]} y={[-0.05 * izTop, izTop]} aspect={0.4} maxHeight={200} label={`Zener current in milliamperes against load resistance, with the zero line: ${mA(r.iz)} milliamperes at the present load.`}>
                <Axes x={[lo, hi]} y={[-0.05 * izTop, izTop]} xTicks={xt} yTicks={linTicks(0, izTop, 3)} xLabel="R_L (Ω)" yLabel="I_Z (mA)" />
                <Clipped>
                  <HLine y={0} series="lib-ink" dashed={false} width={1} />
                  {rlMinIn ? <VLine x={L(r.rlMin)} series="lib-c2" dashed width={1.8} /> : null}
                  <Curve pts={izCurve} series="lib-c1" width={2.6} />
                </Clipped>
                <Marks pts={[[L(s.rl), izShown]]} series="lib-c3" r={5} />
              </Plane>
            </div>
          ) : (
            <p className="text-sm text-accent" role="status">
              V_CC must exceed V_Z
            </p>
          )}
        </Panel>
      </PanelGrid>
      <Key items={[{ role: 'c1', text: 'v_L and I_Z' }, { role: 'c3', text: 'operating point' }, { role: 'c2', text: 'R_L,min', dashed: true }]} />
      <StatGrid cols={3} className="mt-4">
        <Stat label="Output v_L" value={ok ? `${num(r.vl, 3)} V` : '—'} />
        <Stat label="Zener current I_Z" value={ok ? `${mA(r.iz)} mA` : '—'} />
        <Stat label="Load current v_L / R_L" value={ok ? `${num(r.load, 2)} mA` : '—'} />
        <Stat label="R_L,min" value={ok ? `${num(r.rlMin, 2)} Ω` : '—'} />
        <Stat label="Ripple factor k" value={sig(r.k, 3)} />
        <Stat label="Output resistance R_out" value={`${num(r.rout, 3)} Ω`} />
        <Stat label="Pass-transistor dissipation" value={ok ? `${num(r.power, 2)} W` : '—'} />
      </StatGrid>
      <p className={ok && r.regulating ? 'mt-2 text-sm text-ink' : 'mt-2 text-sm text-accent'} role="status" aria-live="polite">
        {!ok ? 'V_CC must exceed V_Z' : r.regulating ? 'regulating' : 'Zener off: not regulating'}
      </p>
    </Fig>
  )
}

/* ───────────────────────── f12-3 ───────────────────────── */

function F123() {
  const lo = 2
  const hi = L(20000)
  const yLo = -2
  const yHi = 60
  const kLo = L(0.0005)
  const kHi = L(0.1)
  const yk = (k: number) => yLo + ((yHi - yLo) * (L(k) - kLo)) / (kHi - kLo)
  const iz = useMemo(() => sampleFn((x) => zenerCurrentMa(10 ** x), lo, hi, 300), [hi])
  const kSolid = useMemo(() => sampleFn((x) => yk(rippleFactor(10 ** x)), lo, L(3000), 200), []) // eslint-disable-line react-hooks/exhaustive-deps
  const kDash = useMemo(() => sampleFn((x) => yk(rippleFactor(10 ** x)), L(3000), hi, 200), [hi]) // eslint-disable-line react-hooks/exhaustive-deps
  const r1Off = r1ForZener(0)
  const r1Min = r1MinHandout()
  const xt: AxisTick[] = [100, 200, 500, 1000, 2000, 5000, 10000, 20000].map((v) => ({ v: L(v), label: v >= 1000 ? `${v / 1000}k` : String(v) }))
  const kTicks: AxisTick[] = [0.001, 0.01, 0.1].map((k) => ({ v: yk(k), label: String(k) }))
  return (
    <Fig
      id="f12-3"
      number="12.4"
      title="Choosing R1: Zener current and ripple factor against R1 for the laboratory regulator."
      note="Zener current (left axis) and ripple transmission factor (right axis) as R1 is swept with a 100 Ω load. The dots are the values of the laboratory table."
    >
      <Plane
        bare
        clip={false}
        equal={false}
        x={[lo, hi + 0.18]}
        y={[yLo, yHi]}
        aspect={0.85}
        maxHeight={440}
        label={`Zener current in milliamperes (left axis, minus 2 to 60) and ripple factor (right axis, logarithmic, 0.0005 to 0.1) against R1 from 100 ohms to 20 kilohms on a logarithmic axis. The Zener current is (16 minus 6.8) over R1 minus ${num(BASE_CURRENT_MA, 3)} milliamperes; it falls to zero at ${num(r1Off, 0)} ohms. The 55 milliampere ceiling corresponds to R1 of ${num(r1Min, 0)} ohms by the handout estimate. The useful window is 167 ohms to 3 kilohms. Marked values: ${F123_TABLE.map(([r, i]) => `${r} ohms, ${num(i, 2)} milliamperes`).join('; ')}. The ripple factor is drawn solid up to 3 kilohms and dashed beyond, where the Zener resistance rises near the knee.`}
      >
        <Axes x={[lo, hi]} y={[yLo, yHi]} xTicks={xt} yTicks={[0, 10, 20, 30, 40, 50, 60].map((v) => ({ v, label: String(v) }))} yTicksR={kTicks} xGrid={[]} xLabel="R1 (Ω)" yLabel="I_Z (mA)" />
        <Clipped>
          <Shade x={[L(r1Min), L(3000)]} y={[yLo, yHi]} color="var(--lib-c1)" opacity={0.12} />
          <Shade x={[L(r1Off), hi]} y={[yLo, yHi]} opacity={0.12} />
          <HLine y={55} series="lib-ink" dashed />
          <HLine y={0} series="lib-ink" dashed={false} width={0.9} />
          <VLine x={L(r1Min)} series="lib-ink" dashed />
          <VLine x={L(r1Off)} series="lib-ink" dashed />
          <Curve pts={kDash} series="lib-c2" dashed width={2.2} />
          <Curve pts={kSolid} series="lib-c2" width={2.6} />
          <Curve pts={iz} series="lib-c1" width={2.8} />
        </Clipped>
        <Marks pts={F123_TABLE.map(([r, i]) => [L(r), i] as Pt)} series="lib-c3" r={4.5} titles={F123_TABLE.map(([r, i]) => `R1 = ${r} Ω: I_Z = ${num(i, 2)} mA`)} />
        <PlaneText at={[hi, 55]} anchor="end" offset={[-4, -6]}>55 mA ceiling</PlaneText>
        <PlaneText at={[L(r1Min), yHi]} anchor="start" offset={[5, 14]}>167 Ω</PlaneText>
        <PlaneText at={[L(r1Off), yHi]} anchor="end" offset={[-5, 14]}>{`${num(r1Off, 0)} Ω: I_Z = 0`}</PlaneText>
        <PlaneText at={[hi, 42]} anchor="end" offset={[-4, 0]} series="lib-c3">Zener off:</PlaneText>
        <PlaneText at={[hi, 42]} anchor="end" offset={[-4, 15]} series="lib-c3">model not valid</PlaneText>
      </Plane>
      <Key
        items={[
          { role: 'c1', text: 'Zener current I_Z (left axis)' },
          { role: 'c2', text: 'ripple factor r_Z/(R1 + r_Z) (right axis)' },
          { role: 'c2', text: 'dashed beyond 3 kΩ: r_Z rises near the knee', dashed: true },
          { role: 'c3', text: 'laboratory table values' },
          { role: 'c1', text: 'lightly shaded band: useful window, 167 Ω to 3 kΩ' },
        ]}
      />
      <div className="mt-3">
        <Table head={['R1 (Ω)', 'I_Z (mA)']} rows={F123_TABLE.map(([r, i]) => [String(r), num(i, 2)])} caption="Zener current for the laboratory table of R1" />
      </div>
      <p className="mt-2 text-sm text-ink-muted">
        V_CC = 16 V, V_Z = 6.8 V, R_L = 100 Ω, β_F = 50, load current 62 mA, base current {num(BASE_CURRENT_MA, 3)} mA. The vertical line at 167 Ω is the handout estimate (16 − 6.8)/55 mA, which ignores the base current; with it the 55 mA point is at {num(r1ForZener(55), 0)} Ω.
      </p>
    </Fig>
  )
}

/* ───────────────────────── f12-4 ───────────────────────── */

function F124() {
  return (
    <Fig
      id="f12-4"
      number="12.5"
      title="The adjustable series-pass regulator with an op-amp error amplifier, with an optional current limiter."
      note="The feedback is taken from the load side of the sense resistor. The dashed box is the limiter of Section 12.8; it is not part of the course materials."
      evidence={['SYNTHESIS']}
    >
      <SeriesPassCircuit />
      <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-relaxed text-ink-muted">
        <li>Transformer secondary 12.6 V rms, bridge rectifier and C1 = 1500 µF give V_in ≈ 16 V. R1 = 1 kΩ; Zener 6.8 V.</li>
        <li>
          V_out = 6.8 (1 + R_f / R_g) with R_f a 10 kΩ potentiometer and R_g = 13 kΩ: from {num(seriesVout(0), 1)} V to {num(seriesVout(SERIES.rfPot), 2)} V.
        </li>
        <li>
          Current limit (author's supplement): R_S = {SERIES.rs} Ω, I_lim = 0.6 / 0.62 = {num(seriesCurrentLimit(), 2)} A.
        </li>
      </ul>
    </Fig>
  )
}

/* ───────────────────────── f12-5 ───────────────────────── */

function F125() {
  const s: VccsState = { ...VCCS_DEFAULT, beta: 100, re: 100 }
  const ie = useMemo(() => sampleFn((v) => vccs({ ...s, vin: v }).ie, 0, 14.999, 60), []) // eslint-disable-line react-hooks/exhaustive-deps
  const ic = useMemo(() => sampleFn((v) => vccsIcAtVin(s, v), 0, 14.999, 60), []) // eslint-disable-line react-hooks/exhaustive-deps
  const dots = [5, 10, 14]
  return (
    <Fig
      id="f12-5"
      number="12.6"
      title="The voltage-controlled current source: circuit, and output current against control voltage."
      note="Left: the circuit of the handout. Right: the output current against control voltage for R_E = 100 Ω and β_F = 100. The two lines differ by the base current."
    >
      <PanelGrid>
        <Panel title="Circuit">
          <VccsCircuit reLabel="100 Ω" load="resistor" />
        </Panel>
        <Panel title="I_out against V_IN (R_E = 100 Ω, β_F = 100)">
          <Plane
            bare
            clip={false}
            equal={false}
            x={[0, 15]}
            y={[0, 160]}
            aspect={0.95}
            maxHeight={380}
            label="Current in milliamperes against V in from 0 to 15 volts for R E 100 ohms and beta 100. Dashed: the emitter current, 150 milliamperes at 0 volts falling to 0 at 15 volts. Solid: the output current, 100 over 101 of it. Marked: V in 5 volts, emitter 100 and output 99.0; 10 volts, 50 and 49.5; 14 volts, 10 and 9.9. The error is 1 over beta plus 1, 0.99 per cent."
          >
            <Axes x={[0, 15]} y={[0, 160]} xTicks={[0, 3, 6, 9, 12, 15].map((v) => ({ v, label: String(v) }))} yTicks={[0, 40, 80, 120, 160].map((v) => ({ v, label: String(v) }))} xLabel="V_IN (V)" yLabel="current (mA)" />
            <Clipped>
              <Curve pts={ie} series="lib-c2" dashed width={1.8} />
              <Curve pts={ic} series="lib-c1" width={2.8} />
            </Clipped>
            <Marks pts={dots.map((v) => [v, vccsIcAtVin(s, v)] as Pt)} series="lib-c1" r={4.5} titles={dots.map((v) => `V_IN ${v} V: I_C = ${num(vccsIcAtVin(s, v), 2)} mA`)} />
            {dots.map((v) => (
              <PlaneText key={v} at={[v, vccs({ ...s, vin: v }).ie]} anchor={v === 14 ? 'end' : 'start'} offset={v === 14 ? [-6, -10] : [8, -10]}>{`${fix(vccs({ ...s, vin: v }).ie, 0)} / ${fix(vccsIcAtVin(s, v), 1)}`}</PlaneText>
            ))}
            <PlaneText at={[15, 150]} anchor="end" offset={[-4, 0]}>error 1/(β_F + 1)</PlaneText>
            <PlaneText at={[15, 150]} anchor="end" offset={[-4, 15]}>= 0.99 %</PlaneText>
          </Plane>
          <p className="mt-2 text-sm text-ink-muted">Labels: I_E / I_C in mA at V_IN = 5, 10 and 14 V.</p>
        </Panel>
      </PanelGrid>
      <Key items={[{ role: 'c2', text: 'I_E = (15 − V_IN)/R_E', dashed: true }, { role: 'c1', text: 'I_out = I_C = (100/101) I_E' }]} />
    </Fig>
  )
}

/* ───────────────────────── i12-2 ───────────────────────── */

const rlText = (v: number): string => (v >= 1e3 ? `${sig(v / 1e3, 3)} kΩ` : `${fix(v, 0)} Ω`)

function I122() {
  const [s, setS] = useState<VccsState>(VCCS_DEFAULT)
  const set = <K extends keyof VccsState>(k: K) => (v: VccsState[K]) => setS((o) => ({ ...o, [k]: v }))
  const r = vccs(s)
  const lo = 1
  const hi = L(5000)
  const yTop1 = Math.max(0.5, Math.ceil(r.icIdeal * 1.25))
  const pts1 = useMemo(() => sampleFn((x) => vccsIoutAtRl(s, 10 ** x), lo, hi, 300), [s, hi])
  const act1 = useMemo(() => flagRuns(pts1, pts1.map((p) => 10 ** p[0] <= r.rlMax * (1 + 1e-9))), [pts1, r.rlMax])
  const sat1 = useMemo(() => flagRuns(pts1, pts1.map((p) => 10 ** p[0] >= r.rlMax * (1 - 1e-2))), [pts1, r.rlMax])
  const pts2 = useMemo(() => sampleFn((v) => vccs({ ...s, vin: v }).iout, -10, 14, 240), [s])
  const ideal2 = useMemo(() => sampleFn((v) => vccsIcAtVin(s, v), -10, 14, 60), [s])
  const sat2 = useMemo(() => flagRuns(pts2, pts2.map((p) => vccs({ ...s, vin: p[0] }).saturated)), [pts2, s])
  const top2 = Math.max(1, Math.ceil(Math.max(...ideal2.map((p) => p[1]), 1) * 1.1))
  const xt1: AxisTick[] = [10, 20, 50, 100, 200, 500, 1000, 2000, 5000].map((v) => ({ v: L(v), label: v >= 1000 ? `${v / 1000}k` : String(v) }))
  const status = r.noCurrent ? 'no current' : r.saturated ? 'saturated: load too large' : 'active: the current is set by V_IN'
  const cm = s.vin > 12
  return (
    <Fig
      id="i12-2"
      number="12.7"
      kind="Interactive"
      title="VCCS explorer: output current against control voltage, and the compliance limit of the load."
      note="The current follows the control voltage and ignores the load until the compliance limit; beyond it the transistor saturates."
    >
      <ControlGrid>
        <NumFld label="Control voltage V_IN" unit="V" value={s.vin} min={-10} max={14} step={0.1} onChange={set('vin')} />
        <NumFld label="Emitter resistor R_E" unit="Ω" value={s.re} min={10} max={1000} log logStep={0.02} onChange={set('re')} />
        <NumFld label="Current gain β_F" value={s.beta} min={20} max={500} step={10} onChange={set('beta')} />
        <NumFld label="Load R_L" unit="Ω" value={s.rl} min={10} max={5000} log logStep={0.02} onChange={set('rl')} />
      </ControlGrid>
      <div className="mt-3">
        <ResetButton onClick={() => setS(VCCS_DEFAULT)} />
      </div>
      <PanelGrid>
        <Panel title="Circuit">
          <VccsCircuit reLabel={`${sig(s.re, 3)} Ω`} load="resistor" />
        </Panel>
        <Panel title="Output current against load">
          <Plane bare clip={false} equal={false} x={[lo, hi]} y={[0, yTop1]} aspect={0.75} maxHeight={300} label={`Output current in milliamperes against load resistance from 10 ohms to 5 kilohms on a logarithmic axis: flat at ${fix(r.icIdeal, 2)} milliamperes up to R L max ${rlText(r.rlMax)}, then falling as the transistor saturates. The present load ${sig(s.rl, 3)} ohms gives ${fix(r.iout, 2)} milliamperes.`}>
            <Axes x={[lo, hi]} y={[0, yTop1]} xTicks={xt1} yTicks={linTicks(0, yTop1, 4)} xLabel="R_L (Ω)" yLabel="I_out (mA)" />
            <Clipped>
              {!r.noCurrent ? <VLine x={L(Math.max(r.rlMax, 1))} series="lib-ink" dashed /> : null}
              {act1.map((seg, k) => (
                <Curve key={`a${k}`} pts={seg} series="lib-c1" width={2.8} />
              ))}
              {sat1.map((seg, k) => (
                <Curve key={`s${k}`} pts={seg} series="lib-c2" width={2.8} />
              ))}
            </Clipped>
            <Marks pts={[[L(s.rl), r.iout]]} series="lib-c3" r={5.5} titles={[`I_out = ${fix(r.iout, 2)} mA`]} />
          </Plane>
        </Panel>
      </PanelGrid>
      <div className="mt-4">
        <Panel title="Output current against control voltage (present R_L)">
          <Plane bare clip={false} equal={false} x={[-10, 14]} y={[0, top2]} aspect={0.5} maxHeight={260} label={`Output current in milliamperes against V in from minus 10 to 14 volts at load ${sig(s.rl, 3)} ohms. The present point is ${fix(s.vin, 1)} volts, ${fix(r.iout, 2)} milliamperes.`}>
            <Axes x={[-10, 14]} y={[0, top2]} xTicks={[-10, -5, 0, 5, 10, 14].map((v) => ({ v, label: mn(v) }))} yTicks={linTicks(0, top2, 4)} xLabel="V_IN (V)" yLabel="I_out (mA)" />
            <Clipped>
              <Curve pts={ideal2} series="lib-ink" dashed width={1.4} muted />
              <Curve pts={pts2} series="lib-c1" width={2.8} />
              {sat2.map((seg, k) => (
                <Curve key={k} pts={seg} series="lib-c2" width={2.8} />
              ))}
            </Clipped>
            <Marks pts={[[s.vin, r.iout]]} series="lib-c3" r={5.5} />
          </Plane>
        </Panel>
      </div>
      <Key items={[{ role: 'c1', text: 'I_out with the transistor active' }, { role: 'c2', text: 'saturated: I = (V_IN + 15 − 0.2)/R_L' }, { role: 'muted', text: 'linear model I_C', dashed: true }, { role: 'c3', text: 'operating point' }]} />
      <StatGrid cols={3} className="mt-4">
        <Stat label="I_E = (15 − V_IN)/R_E" value={r.noCurrent ? '—' : `${fix(r.ie, 1)} mA`} />
        <Stat label="I_out" value={r.noCurrent ? '—' : `${fix(r.iout, 2)} mA`} />
        <Stat label="Error 1/(β_F + 1)" value={`${fix(r.err * 100, 2)} %`} />
        <Stat label="V_C = −15 + I_C R_L" value={`${fix(r.vc, 2)} V`} />
        <Stat label="V_EC = V_IN − V_C" value={`${fix(r.vec, 2)} V`} />
        <Stat label="R_L,max" value={r.noCurrent ? '—' : rlText(r.rlMax)} />
      </StatGrid>
      <p className={r.saturated || r.noCurrent ? 'mt-2 text-sm text-accent' : 'mt-2 text-sm text-ink'} role="status" aria-live="polite">
        {status}
      </p>
      {cm ? <p className="mt-1 text-sm text-accent">beyond the 741 common-mode range; use a rail-to-rail op-amp</p> : null}
    </Fig>
  )
}

export function Ch12Visual({ id }: { id: string }) {
  switch (id) {
    case 'f12-2':
      return <F122 />
    case 'f12-1':
      return <F121 />
    case 'i12-1':
      return <I121 />
    case 'f12-3':
      return <F123 />
    case 'f12-4':
      return <F124 />
    case 'f12-5':
      return <F125 />
    case 'i12-2':
      return <I122 />
    default:
      return null
  }
}
