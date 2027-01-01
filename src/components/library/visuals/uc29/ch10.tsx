import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, Toggle } from '@/components/long-form/chart-kit'
import { Arrow, Dot, ParamPlot, Plane, PlaneText, PolyLine, Poly } from '@/components/library/viz-kit'
import { Curve, HLine, VLine, sampleFn } from '@/components/library/plot-kit'
import { LogField } from '@/components/library/visuals/uc05/fields'
import { Dt, Fig, Frame, Key, PDot, Panel, PanelGrid, Reading, Res, T, VSrc, Wire } from './shared'
import { Cap, Ind } from './rlc-symbols'
import { Axes, type AxisTick } from './axes'
import { Fld } from './controls'
import { sig } from './fmt'
import { decadeTicks, fix, grouped, linTicks, minorDecades, piTicks, pow10Label, timeScale } from './plotutil'
import {
  RC_DEFAULT,
  RES_DEFAULT,
  RLC4,
  TUNER,
  bandEdges,
  hpMag,
  hpPhase,
  lpMag,
  lpPhase,
  rcDrive,
  rcFreqRange,
  rcInput,
  rcRegime,
  rcSteady,
  rcTmax,
  rcTotal,
  rcTransient,
  resEnvelopePeak,
  resFreqRange,
  resInfo,
  resMag,
  resPhase,
  resStep,
  resStepWindow,
  resonance,
  rlcOutputs,
  tunerMag,
  zC,
  zL,
  zR,
  type Resonator,
  type Topology,
} from './math-ch10'

const lg = Math.log10
const DEG = Math.PI / 180

/* ───────────────────────── f10-1 : rotating arrows ───────────────────────── */

function F101Fig() {
  const Vp = { re: 0.6, im: -1.2 }
  const amp = Math.hypot(Vp.re, Vp.im)
  const ph = Math.atan2(Vp.im, Vp.re) // −63.43°
  const lag = -ph // 1.107 rad
  const out = (x: number) => amp * Math.cos(x + ph)
  const arcR = 0.9
  return (
    <Fig
      id="f10-1"
      number="10.1"
      title="A sinusoid is the shadow of a rotating arrow; the complex amplitude is the arrow frozen at t = 0."
      note="Left: the complex amplitudes of the input and of the RC circuit's steady-state output in Worked example 10.2. Right: their real parts as the arrows rotate. The output arrow trails the input arrow by a fixed angle, so the output cosine reaches each peak a fixed time later."
    >
      <PanelGrid>
        <Panel title="Complex amplitudes (V)">
          <Plane x={[-3.5, 3.5]} y={[-3.5, 3.5]} equal aspect={1} maxHeight={380} tickStep={1} axisLabels={['Re (V)', 'Im (V)']} label="Complex plane from −3.5 to 3.5 volts on both axes. The input arrow runs from the origin to 3 + 0j (3 volts at 0 degrees, blue). The output arrow runs to 0.6 − 1.2j (1.342 volts at −63.43 degrees, orange). Dashed circles of radius 3 and 1.342 show that both arrows keep their length while rotating counterclockwise at ω. The angle between the arrows is 63.43 degrees. Dotted projection lines drop from each arrow tip to the real axis at Re = 3 and Re = 0.6.">
            <ParamPlot p={(th) => [3 * Math.cos(th), 3 * Math.sin(th)]} t={[0, 2 * Math.PI]} series="lib-c1" dashed samples={180} width={1.25} />
            <ParamPlot p={(th) => [amp * Math.cos(th), amp * Math.sin(th)]} t={[0, 2 * Math.PI]} series="lib-c2" dashed samples={180} width={1.25} />
            <PolyLine pts={[[0.6, -1.2], [0.6, 0]]} series="lib-ink" dashed width={1.25} />
            <Arrow from={[0, 0]} to={[3, 0]} series="lib-c1" width={3} />
            <Arrow from={[0, 0]} to={[Vp.re, Vp.im]} series="lib-c2" width={3} />
            <ParamPlot p={(th) => [arcR * Math.cos(th), arcR * Math.sin(th)]} t={[ph, 0]} series="lib-ink" width={1.75} samples={40} />
            <PlaneText at={[arcR * 1.0, -0.38]} anchor="start" offset={[6, 4]}>63.43°</PlaneText>
            {/* counter-clockwise rotation arrow outside the larger circle */}
            <ParamPlot p={(th) => [3.3 * Math.cos(th), 3.3 * Math.sin(th)]} t={[100 * DEG, 150 * DEG]} series="lib-ink" width={1.75} samples={30} />
            <Arrow from={[3.3 * Math.cos(147 * DEG), 3.3 * Math.sin(147 * DEG)]} to={[3.3 * Math.cos(155 * DEG), 3.3 * Math.sin(155 * DEG)]} series="lib-ink" width={1.75} />
            <PlaneText at={[-3.4, 2.1]} anchor="start" offset={[0, 0]}>↺ both rotate at ω</PlaneText>
            <PDot at={[3, 0]} series="lib-c1" r={4.5} label="Re = 3" offset={[-4, 18]} anchor="end" />
            <PDot at={[0.6, 0]} series="lib-c2" r={4.5} label="Re = 0.6" offset={[0, -10]} anchor="middle" />
            <PDot at={[Vp.re, Vp.im]} series="lib-c2" r={4.5} />
          </Plane>
        </Panel>
        <Panel title="Real parts against ωt">
          <Plane bare clip={false} x={[0, 4 * Math.PI]} y={[-3.5, 3.5]} equal={false} aspect={0.8} maxHeight={380} label="Time plot over two periods, ωt from 0 to 4π radians, volts from −3.5 to 3.5. The input 3 cos ωt (blue) starts at 3 volts. The output 1.342 cos(ωt − 63.43°) (orange) starts at 0.6 volts and peaks at ωt = 1.107 and 1.107 + 2π radians, a lag of 1.107 radians, which is 63.43 degrees.">
            <Axes x={[0, 4 * Math.PI]} y={[-3.5, 3.5]} xTicks={piTicks(8)} yTicks={[-3, -2, -1, 0, 1, 2, 3].map((v) => ({ v, label: v === 0 ? '0' : String(v).replace('-', '−') }))} xLabel="ωt (rad)" yLabel="v (V)" />
            <HLine y={0} series="lib-ink" dashed={false} width={1} />
            <Curve pts={sampleFn((x) => 3 * Math.cos(x), 0, 4 * Math.PI, 300)} series="lib-c1" width={2.75} />
            <Curve pts={sampleFn(out, 0, 4 * Math.PI, 300)} series="lib-c2" width={2.75} />
            <VLine x={lag} series="lib-ink" dotted from={0} to={amp} />
            <PDot at={[0, 3]} series="lib-c1" r={4.5} label="3" offset={[8, 4]} />
            <PDot at={[0, 0.6]} series="lib-c2" r={4.5} label="0.6" offset={[8, 14]} />
            <PDot at={[lag, amp]} series="lib-c2" r={4.5} />
            <PolyLine pts={[[0, 3.25], [lag, 3.25]]} series="lib-ink" width={1.5} />
            <PolyLine pts={[[0, 3.1], [0, 3.4]]} series="lib-ink" width={1.5} />
            <PolyLine pts={[[lag, 3.1], [lag, 3.4]]} series="lib-ink" width={1.5} />
            <PlaneText at={[lag + 0.15, 3.25]} anchor="start" offset={[0, 4]}>lag</PlaneText>
            <PlaneText at={[lag + 0.15, 3.25]} anchor="start" offset={[0, 18]}>1.107 rad</PlaneText>
            <PlaneText at={[lag + 0.15, 3.25]} anchor="start" offset={[0, 32]}>= 63.43°</PlaneText>
          </Plane>
        </Panel>
      </PanelGrid>
      <Key items={[{ role: 'c1', text: 'input 3∠0° V' }, { role: 'c2', text: 'output 1.342∠−63.43° V' }]} />
      <Reading items={['The output peaks at ωt = 1.107 rad and again at 1.107 + 2π rad: the lag in time is the angle divided by ω.']} />
    </Fig>
  )
}

/* ───────────────────────── i10-1 : RC driven by a sinusoid ───────────────────────── */

type RcUi = { R: number; Cn: number; w: number; Vi: number; tr: boolean }
const RC_UI: RcUi = { R: RC_DEFAULT.R, Cn: RC_DEFAULT.C, w: RC_DEFAULT.w, Vi: RC_DEFAULT.Vi, tr: false }

function TimePlot({ p, scale, yMax, tMaxDisp, k, unit, dense, showTr, titleLabel }: { p: ReturnType<typeof toSi>; scale: number; yMax: number; tMaxDisp: number; k: number; unit: string; dense: boolean; showTr: boolean; titleLabel: string }) {
  const r = rcDrive(p)
  const rcDisp = r.rc * k
  const periods = (tMaxDisp / k) * p.w / (2 * Math.PI)
  const n = dense ? 400 : Math.min(2400, Math.max(500, Math.ceil(periods * 28)))
  const f = (g: (t: number) => number) => sampleFn((t) => scale * g(t / k), 0, tMaxDisp, n)
  const env = (s: number) => sampleFn((t) => scale * (s * r.amp + rcTransient(p, t / k)), 0, tMaxDisp, 200)
  const envI = (s: number) => sampleFn(() => scale * (s * r.amp), 0, tMaxDisp, 2)
  const ticks = linTicks(0, tMaxDisp, 5, (v) => fix(v, v < 10 && v !== Math.round(v) ? 1 : 0))
  const yT = linTicks(-yMax, yMax, 4, (v) => fix(v, Math.abs(v) < 1 ? 2 : 1))
  return (
    <Plane bare clip={false} x={[0, tMaxDisp]} y={[-yMax, yMax]} equal={false} aspect={0.5} maxHeight={320} label={titleLabel}>
      <Axes x={[0, tMaxDisp]} y={[-yMax, yMax]} xTicks={ticks} yTicks={yT} xLabel={`t (${unit})`} yLabel="v (V)" />
      <HLine y={0} series="lib-ink" dashed={false} width={1} />
      <VLine x={5 * rcDisp} series="lib-c4" dotted from={-yMax} to={yMax} />
      <PlaneText at={[5 * rcDisp, yMax]} series="lib-c4" anchor="start" offset={[4, 14]}>5RC</PlaneText>
      {dense ? (
        <>
          <Curve pts={envI(1).map(([x]) => [x, scale * p.Vi] as [number, number])} series="lib-c1" width={1.5} opacity={0.5} />
          <Curve pts={envI(1).map(([x]) => [x, -scale * p.Vi] as [number, number])} series="lib-c1" width={1.5} opacity={0.5} />
          <Curve pts={envI(1)} series="lib-c2" dashed width={1.75} />
          <Curve pts={envI(-1)} series="lib-c2" dashed width={1.75} />
          <Curve pts={env(1)} series="lib-c2" width={3} />
          <Curve pts={env(-1)} series="lib-c2" width={3} />
        </>
      ) : (
        <>
          <Curve pts={f((t) => rcInput(p, t))} series="lib-c1" width={1.75} />
          <Curve pts={f((t) => rcSteady(p, t))} series="lib-c2" dashed width={1.75} />
          {showTr ? <Curve pts={f((t) => rcTransient(p, t))} series="lib-c3" width={2} /> : null}
          <Curve pts={f((t) => rcTotal(p, t))} series="lib-c2" width={3} />
        </>
      )}
    </Plane>
  )
}

const toSi = (s: RcUi) => ({ R: s.R, C: s.Cn * 1e-9, Vi: s.Vi, w: s.w })

function I101Fig() {
  const [s, setS] = useState<RcUi>(RC_UI)
  const set = (patch: Partial<RcUi>) => setS((q) => ({ ...q, ...patch }))
  const p = useMemo(() => toSi(s), [s])
  const r = rcDrive(p)
  const tmax = rcTmax(p)
  const ts = timeScale(tmax)
  const periods = (tmax * p.w) / (2 * Math.PI)
  const dense = periods > 30
  const regime = rcRegime(r.x)
  const small = r.amp < 0.001 * p.Vi
  const yMax = useMemo(() => {
    if (dense) return 1.1 * p.Vi
    let m = p.Vi
    for (let i = 0; i <= 400; i++) m = Math.max(m, Math.abs(rcTotal(p, (tmax * i) / 400)))
    return 1.1 * m
  }, [p, tmax, dense])
  const insetMax = useMemo(() => {
    if (!small) return 1
    let m = 1e-12
    for (let i = 0; i <= 400; i++) m = Math.max(m, Math.abs(rcTotal(p, (tmax * i) / 400)))
    return 1.1 * 100 * m
  }, [p, tmax, small])
  const [flo, fhi] = rcFreqRange(p)
  const lw = lg(p.w)
  const magAt = (xl: number) => lg(1 / Math.sqrt(1 + (10 ** xl * r.rc) ** 2))
  const yLo = Math.min(-2, Math.floor(magAt(fhi)))
  const lb = lg(1 / r.rc)
  const xT = decadeTicks(flo, fhi)
  const yT = decadeTicks(yLo, 0)
  const phT: AxisTick[] = [0, -30, -60, -90].map((v) => ({ v, label: v === 0 ? '0' : String(v).replace('-', '−') }))
  const tLabel = `Voltage against time in ${ts.unit}: input v_I (blue), capacitor voltage v_C (thick orange) from switch-on, and the steady-state part (dashed orange). With ωRC = ${sig(r.x, 4)} the steady amplitude is ${fix(r.amp, 3)} volts and the transient has amplitude ${fix(r.A, 3)} volts and dies in about 5RC = ${sig(5 * r.rc * ts.k, 4)} ${ts.unit}.`
  return (
    <Fig
      id="i10-1"
      number="10.2"
      kind="Interactive"
      title="Drive an RC circuit with a sinusoid and watch the transient die into the steady state."
      note="Top: the input (blue) and the capacitor voltage (orange) from switch-on; the dashed orange curve is the steady state alone. Bottom: where the current frequency sits on the circuit's magnitude and phase plots. The steady state depends on ω; the transient's decay rate depends only on RC."
    >
      <ControlGrid max={2}>
        <LogField label="Resistance R" value={s.R} min={100} max={1e5} unit="Ω" onChange={(R) => set({ R })} />
        <LogField label="Capacitance C" value={s.Cn} min={1} max={1000} unit="nF" onChange={(Cn) => set({ Cn })} />
        <LogField label="Angular frequency ω" value={s.w} min={100} max={1e7} unit="rad/s" onChange={(w) => set({ w })} />
        <Fld name="V_i" label="Source amplitude V_i" value={s.Vi} min={0.1} max={10} step={0.1} unit="V" dec={1} onChange={(Vi) => set({ Vi })} />
      </ControlGrid>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <Toggle label="Transient" value={s.tr ? 'on' : 'off'} onChange={(v) => set({ tr: v === 'on' })} options={[{ value: 'off', label: 'Hide transient alone' }, { value: 'on', label: 'Show transient alone' }]} />
        <ResetButton onClick={() => setS(RC_UI)} />
      </div>
      <div className="mt-4">
        <TimePlot p={p} scale={1} yMax={yMax} tMaxDisp={tmax * ts.k} k={ts.k} unit={ts.unit} dense={dense} showTr={s.tr} titleLabel={tLabel} />
        <Key items={[{ role: 'c1', text: 'input v_I' }, { role: 'c2', text: 'capacitor voltage v_C' }, { role: 'c2', text: 'steady-state part', dashed: true }, ...(s.tr ? [{ role: 'c3' as const, text: 'transient alone' }] : []), { role: 'c4', text: '5RC', dashed: true }]} />
        {dense ? <p role="status" className="mt-1 text-sm text-accent">The oscillation is too fast to resolve over this window ({sig(periods, 3)} periods): the plot shows the amplitude envelopes instead of the cosine.</p> : null}
      </div>
      {small ? (
        <div className="mt-3">
          <Panel title="Inset, magnified ×100">
            <TimePlot p={p} scale={100} yMax={insetMax} tMaxDisp={tmax * ts.k} k={ts.k} unit={ts.unit} dense={dense} showTr={s.tr} titleLabel="Inset: the same curves magnified 100 times, because the steady-state amplitude is below 0.1 percent of V_i." />
          </Panel>
          <p role="status" className="mt-1 text-sm text-accent">The steady-state amplitude is below 0.1% of V_i, so it is drawn magnified ×100 in the inset.</p>
        </div>
      ) : null}
      <div className="mt-4">
        <PanelGrid>
          <Panel title="|H| against ω (log–log)">
            <Plane bare clip={false} x={[flo, fhi]} y={[yLo, 0.1]} equal={false} aspect={0.8} maxHeight={300} label={`Magnitude |H| = 1/√(1 + (ωRC)²) on log–log axes. The break frequency 1/RC = ${sig(1 / r.rc, 4)} rad/s is marked. The dot at ω = ${sig(p.w, 4)} rad/s has |H| = ${fix(r.mag, 4)}.`}>
              <Axes x={[flo, fhi]} y={[yLo, 0.1]} xTicks={xT} yTicks={yT} xGrid={minorDecades(flo, fhi)} xLabel="ω (rad/s)" yLabel="|H|" />
              <VLine x={lb} series="lib-ink" dotted from={yLo} to={0.1} />
              <PlaneText at={[lb, yLo]} anchor="start" offset={[4, -8]}>1/RC</PlaneText>
              <Curve pts={sampleFn((x) => magAt(x), flo, fhi, 300)} series="lib-c2" width={2.75} />
              <PDot at={[lw, lg(r.mag)]} series="lib-c4" r={5.5} />
            </Plane>
          </Panel>
          <Panel title="∠H against ω">
            <Plane bare clip={false} x={[flo, fhi]} y={[-90, 0]} equal={false} aspect={0.8} maxHeight={300} label={`Phase of H in degrees from −90 to 0 on a log frequency axis. At ω = ${sig(p.w, 4)} rad/s the phase is ${fix(r.phaseDeg, 2)} degrees; it passes −45 degrees at the break frequency 1/RC.`}>
              <Axes x={[flo, fhi]} y={[-90, 0]} xTicks={xT} yTicks={phT} xGrid={minorDecades(flo, fhi)} xLabel="ω (rad/s)" yLabel="∠H (°)" />
              <VLine x={lb} series="lib-ink" dotted from={-90} to={0} />
              <PlaneText at={[lb, 0]} anchor="start" offset={[4, 28]}>1/RC</PlaneText>
              <Curve pts={sampleFn((x) => -Math.atan(10 ** x * r.rc) / DEG, flo, fhi, 300)} series="lib-c2" width={2.75} />
              <PDot at={[lw, r.phaseDeg]} series="lib-c4" r={5.5} />
            </Plane>
          </Panel>
        </PanelGrid>
      </div>
      <div className="mt-3 space-y-1" aria-live="polite">
        {regime === 'low' ? <p role="status" className="text-sm text-accent">ω ≪ 1/RC: output ≈ input</p> : null}
        {regime === 'high' ? <p role="status" className="text-sm text-accent">ω ≫ 1/RC: output ≈ input/(jωRC), very small</p> : null}
      </div>
      <div className="mt-3">
        <StatGrid cols={4}>
          <Stat label="RC" value={`${sig(r.rc * 1e6, 4)} μs`} />
          <Stat label="ωRC" value={sig(r.x, 4)} />
          <Stat label="|H|" value={fix(r.mag, 4)} />
          <Stat label="|V_p| = V_i|H|" value={`${fix(r.amp, 3)} V`} />
          <Stat label="∠H" value={`${fix(r.phaseDeg, 2)}°`} />
          <Stat label="Time delay −∠H/ω" value={`${fix(r.delay * 1e6, 2)} μs`} />
          <Stat label="Transient amplitude A" value={`${fix(r.A, 3)} V`} />
          <Stat label="Break 1/(2πRC)" value={`${sig(r.fBreak, 4)} Hz`} />
        </StatGrid>
      </div>
    </Fig>
  )
}

/* ───────────────────────── f10-2 : impedance magnitudes ───────────────────────── */

function F102Fig() {
  const R = 1000
  const L = 0.01
  const C = 1e-7
  const w0 = resonance(L, C)
  const X: [number, number] = [3, 7]
  const Y: [number, number] = [0, 6]
  const z = (g: (w: number) => number) => (x: number) => lg(g(10 ** x))
  return (
    <Fig
      id="f10-2"
      number="10.3"
      title="How the impedance magnitudes of a resistor, inductor and capacitor depend on frequency."
      note="Each line is the magnitude of one element's impedance. Resistance does not depend on frequency; an inductor's impedance grows in proportion to ω and a capacitor's shrinks in proportion to 1/ω. Where the inductor and capacitor lines cross, their reactances cancel in series: that is resonance."
    >
      <Plane bare clip={false} x={X} y={Y} equal={false} aspect={0.8} maxHeight={460} label="Log–log plot of impedance magnitude in ohms (1 to 10⁶) against ω (10³ to 10⁷ rad/s) for R = 1 kΩ, L = 10 mH and C = 0.1 μF. The resistor line is flat at 1000 Ω. The inductor line rises with slope +1 from 10 Ω to 10⁵ Ω. The capacitor line falls with slope −1 from 10⁴ Ω to 1 Ω. The capacitor and resistor lines cross at ω = 10⁴, the inductor and resistor lines at 10⁵, and the inductor and capacitor lines at ω₀ = 31 623 rad/s where |Z| = 316 Ω.">
        <Axes x={X} y={Y} xTicks={decadeTicks(X[0], X[1])} yTicks={decadeTicks(Y[0], Y[1])} xGrid={minorDecades(X[0], X[1])} xLabel="ω (rad/s)" yLabel="|Z| (Ω)" />
        <Curve pts={sampleFn(z(() => zR(R)), X[0], X[1], 2)} series="lib-c3" width={2.75} />
        <Curve pts={sampleFn(z((w) => zL(w, L)), X[0], X[1], 2)} series="lib-c2" width={2.75} />
        <Curve pts={sampleFn(z((w) => zC(w, C)), X[0], X[1], 2)} series="lib-c1" width={2.75} />
        {/* slope triangles */}
        <PolyLine pts={[[5.6, 3.6], [6.1, 3.6], [6.1, 4.1]]} series="lib-c2" width={1.5} />
        <PlaneText at={[6.1, 3.85]} anchor="start" offset={[4, 4]} series="lib-c2">+1</PlaneText>
        <PolyLine pts={[[3.2, 3.8], [3.7, 3.8], [3.7, 3.3]]} series="lib-c1" width={1.5} />
        <PlaneText at={[3.7, 3.55]} anchor="start" offset={[4, 4]} series="lib-c1">−1</PlaneText>
        <Dot at={[4, 3]} r={4.5} className="fill-ink" />
        <PlaneText at={[4, 3]} anchor="end" offset={[-4, -10]}>1/RC = 10⁴</PlaneText>
        <Dot at={[5, 3]} r={4.5} className="fill-ink" />
        <PlaneText at={[5, 3]} anchor="start" offset={[6, 18]}>R/L = 10⁵</PlaneText>
        <Dot at={[lg(w0), lg(zL(w0, L))]} r={4.5} className="fill-ink" />
        <PlaneText at={[lg(w0), lg(zL(w0, L))]} anchor="middle" offset={[0, 30]}>ω₀ = 31 623,</PlaneText>
        <PlaneText at={[lg(w0), lg(zL(w0, L))]} anchor="middle" offset={[0, 44]}>|Z| = 316 Ω</PlaneText>
        <PlaneText at={[3, 5.7]} anchor="start" offset={[6, 0]} series="lib-ink">C ≈ open,</PlaneText>
        <PlaneText at={[3, 5.7]} anchor="start" offset={[6, 14]} series="lib-ink">L ≈ short</PlaneText>
        <PlaneText at={[7, 5.7]} anchor="end" offset={[-6, 0]} series="lib-ink">C ≈ short,</PlaneText>
        <PlaneText at={[7, 5.7]} anchor="end" offset={[-6, 14]} series="lib-ink">L ≈ open</PlaneText>
      </Plane>
      <Key items={[{ role: 'c3', text: '|Z_R| = R = 1 kΩ' }, { role: 'c2', text: '|Z_L| = ωL, L = 10 mH' }, { role: 'c1', text: '|Z_C| = 1/ωC, C = 0.1 μF' }]} />
    </Fig>
  )
}

/* ───────────────────────── f10-3 : first-order filters ───────────────────────── */

function LpSchem() {
  return (
    <Frame w={200} h={96} maxWidth={260} label="Low-pass RC filter: the source drives a resistor in series, and the output is taken across the capacitor to ground.">
      <VSrc at={[24, 52]} plus="up" r={12} role="c2" />
      <Wire pts={[[24, 40], [24, 22], [50, 22]]} />
      <Res a={[50, 22]} b={[110, 22]} role="c3" />
      <Wire pts={[[110, 22], [150, 22]]} />
      <Dt at={[150, 22]} role="c1" />
      <Cap a={[150, 22]} b={[150, 70]} role="c1" />
      <Wire pts={[[150, 70], [150, 80], [24, 80], [24, 64]]} />
      <Dt at={[150, 70]} role="c1" open />
      <T x={80} y={12} role="c3" bold>R</T>
      <T x={166} y={50} anchor="start" role="c1" bold>C</T>
      <T x={166} y={26} anchor="start" role="c1">out</T>
    </Frame>
  )
}

function HpSchem() {
  return (
    <Frame w={200} h={96} maxWidth={260} label="High-pass CR filter: the source drives a capacitor in series, and the output is taken across the resistor to ground.">
      <VSrc at={[24, 52]} plus="up" r={12} role="c2" />
      <Wire pts={[[24, 40], [24, 22], [44, 22]]} />
      <Cap a={[44, 22]} b={[100, 22]} role="c1" />
      <Wire pts={[[100, 22], [150, 22]]} />
      <Dt at={[150, 22]} role="c2" />
      <Res a={[150, 22]} b={[150, 70]} role="c3" />
      <Wire pts={[[150, 70], [150, 80], [24, 80], [24, 64]]} />
      <Dt at={[150, 70]} role="c2" open />
      <T x={72} y={12} role="c1" bold>C</T>
      <T x={166} y={50} anchor="start" role="c3" bold>R</T>
      <T x={166} y={26} anchor="start" role="c2">out</T>
    </Frame>
  )
}

function F103Fig() {
  const X: [number, number] = [2, 6]
  const xr = 6.7
  const Y: [number, number] = [-2, lg(2)]
  const lp = (x: number) => lg(lpMag(10 ** (x - 4)))
  const hp = (x: number) => lg(hpMag(10 ** (x - 4)))
  const dbT: AxisTick[] = [-40, -30, -20, -10, 0, 6].map((d) => ({ v: d / 20, label: d === 0 ? '0' : fix(d, 0) }))
  const yT: AxisTick[] = [-2, -1, 0].map((v) => ({ v, label: pow10Label(v) })).concat([{ v: lg(2), label: '2' }])
  const phT: AxisTick[] = [-90, -45, 0, 45, 90].map((v) => ({ v, label: v === 0 ? '0' : fix(v, 0) }))
  const xT = decadeTicks(X[0], X[1])
  const half = lg(Math.SQRT1_2)
  return (
    <Fig
      id="f10-3"
      number="10.4"
      title="Magnitude and phase of the RC low-pass and high-pass filters, with their asymptotes."
      note="Top: the amplitude ratio of output to input for the same series RC circuit with the output across C (blue) or across R (orange). Bottom: the phase of the output relative to the input. The two magnitudes cross at 0.707 at the break frequency, where the two phases are ±45°."
    >
      <PanelGrid>
        <Panel title="Low-pass: output across C">
          <LpSchem />
        </Panel>
        <Panel title="High-pass: output across R">
          <HpSchem />
        </Panel>
      </PanelGrid>
      <div className="mt-4">
        <Panel title="Magnitude |H| (left axis) and dB (right axis)">
          <Plane bare clip={false} x={[X[0], xr]} y={Y} equal={false} aspect={0.75} maxHeight={420} label="Log–log magnitude of the two RC filters with break frequency 10⁴ rad/s (RC = 10⁻⁴ s). The low-pass (blue) is flat at 1 up to the break and then falls with slope −1, one decade per decade (−20 dB per decade). The high-pass (orange) rises with slope +1 and is flat at 1 above the break. Both are 0.707 (−3 dB) at the break. Marked: low-pass 0.995 at 10³ rad/s and 0.0995 at 10⁵ rad/s. A second right-hand axis shows decibels from −40 to +6.">
            <Axes x={X} y={Y} xTicks={xT} yTicks={yT} yTicksR={dbT} xGrid={minorDecades(X[0], X[1])} xLabel="ω (rad/s)" yLabel="|H|" />
            <PlaneText at={[xr, Y[1]]} anchor="end" offset={[0, 12]}>dB</PlaneText>
            <VLine x={4} series="lib-ink" dotted from={Y[0]} to={Y[1]} />
            <PlaneText at={[4, Y[0]]} anchor="start" offset={[4, -26]}>break frequency</PlaneText>
            <PlaneText at={[4, Y[0]]} anchor="start" offset={[4, -12]}>1/RC</PlaneText>
            <HLine y={half} series="lib-ink" dotted from={X[0]} to={X[1]} />
            <PlaneText at={[X[0], half]} anchor="start" offset={[6, -6]}>−3 dB</PlaneText>
            <Curve pts={[[2, 0], [4, 0], [6, -2]]} series="lib-c1" dashed width={1.5} />
            <Curve pts={[[2, -2], [4, 0], [6, 0]]} series="lib-c2" dashed width={1.5} />
            <Curve pts={sampleFn(lp, X[0], X[1], 240)} series="lib-c1" width={3} />
            <Curve pts={sampleFn(hp, X[0], X[1], 240)} series="lib-c2" width={3} />
            <PlaneText at={[5.05, -0.45]} anchor="start" series="lib-c1" offset={[0, 0]}>slope −1</PlaneText>
            <PlaneText at={[3.3, -1.5]} anchor="start" series="lib-c2" offset={[0, 0]}>slope +1</PlaneText>
            <PDot at={[4, half]} series="lib-c4" r={5} label="0.707" offset={[8, 18]} />
            <PDot at={[3, lg(lpMag(0.1))]} series="lib-c1" r={4.5} label="0.995" offset={[-4, 18]} anchor="start" />
            <PDot at={[5, lg(lpMag(10))]} series="lib-c1" r={4.5} label="0.0995" offset={[8, -8]} />
          </Plane>
        </Panel>
      </div>
      <div className="mt-4">
        <Panel title="Phase ∠H (degrees)">
          <Plane bare clip={false} x={[X[0], xr]} y={[-90, 90]} equal={false} aspect={0.6} maxHeight={340} label="Phase of the two RC filters on the same log frequency axis, from −90 to +90 degrees. The low-pass phase (blue) is −tan⁻¹(ω/10⁴): −5.71 degrees at 10³, −45 at the break, −84.29 at 10⁵. The high-pass phase (orange) is 90° − tan⁻¹(ω/10⁴), equal to +45 degrees at the break.">
            <Axes x={X} y={[-90, 90]} xTicks={xT} yTicks={phT} xGrid={minorDecades(X[0], X[1])} xLabel="ω (rad/s)" yLabel="∠H (°)" />
            <VLine x={4} series="lib-ink" dotted from={-90} to={90} />
            <Curve pts={sampleFn((x) => lpPhase(10 ** (x - 4)), X[0], X[1], 240)} series="lib-c1" width={3} />
            <Curve pts={sampleFn((x) => hpPhase(10 ** (x - 4)), X[0], X[1], 240)} series="lib-c2" width={3} />
            <PDot at={[4, -45]} series="lib-c1" r={5} label="−45°" offset={[8, 16]} />
            <PDot at={[4, 45]} series="lib-c2" r={5} label="+45°" offset={[8, -8]} />
            <PDot at={[3, lpPhase(0.1)]} series="lib-c1" r={4.5} label="−5.71°" offset={[-4, 18]} anchor="start" />
            <PDot at={[5, lpPhase(10)]} series="lib-c1" r={4.5} label="−84.29°" offset={[-8, -10]} anchor="end" />
          </Plane>
        </Panel>
      </div>
      <Key items={[{ role: 'c1', text: 'low-pass |H| = 1/√(1 + (ω/10⁴)²)' }, { role: 'c2', text: 'high-pass |H| = (ω/10⁴)/√(1 + (ω/10⁴)²)' }, { role: 'ink', text: 'asymptotes dashed, in the curve colour' }]} />
      <Reading items={['The low-pass asymptote falls one decade per decade: slope −1, which is −20 dB per decade. The high-pass asymptote has slope +1.']} />
    </Fig>
  )
}

/* ───────────────────────── f10-4 : one loop, four filters ───────────────────────── */

function LoopSchem() {
  return (
    <Frame w={250} h={150} maxWidth={300} label="Series RLC loop driven by the input source. Four output taps are colour-coded: across C (blue, low-pass), across L (orange, high-pass), across R (green, band-pass) and across L and C together (red, band-stop).">
      <VSrc at={[28, 80]} plus="up" r={13} role="c2" />
      <Wire pts={[[28, 67], [28, 44], [56, 44]]} />
      <Ind a={[56, 44]} b={[110, 44]} role="c2" />
      <Cap a={[116, 44]} b={[164, 44]} role="c1" />
      <Wire pts={[[110, 44], [116, 44]]} />
      <Wire pts={[[164, 44], [200, 44], [200, 58]]} />
      <Res a={[200, 58]} b={[200, 108]} role="c3" />
      <Wire pts={[[200, 108], [200, 124], [28, 124], [28, 93]]} />
      <Wire pts={[[56, 36], [56, 30], [108, 30], [108, 36]]} role="c2" w={2.5} />
      <Wire pts={[[118, 36], [118, 30], [164, 30], [164, 36]]} role="c1" w={2.5} />
      <Wire pts={[[56, 28], [56, 16], [164, 16], [164, 28]]} role="c4" w={2.5} />
      <Wire pts={[[212, 58], [222, 58], [222, 108], [212, 108]]} role="c3" w={2.5} />
      <T x={83} y={66} role="c2" bold>L</T>
      <T x={140} y={66} role="c1" bold>C</T>
      <T x={186} y={88} anchor="end" role="c3" bold>R</T>
      <T x={40} y={86} anchor="start" role="c2">v_i</T>
    </Frame>
  )
}

function F104Fig() {
  const { L, C, R } = RLC4
  const w0 = resonance(L, C)
  const [w2, w1] = bandEdges(w0, R / L)
  const X: [number, number] = [lg(3e3), lg(3e5)]
  const Y: [number, number] = [-2, 1]
  const sl = (k: 'R' | 'C' | 'L' | 'LC') => (x: number) => Math.max(-2, lg(Math.max(rlcOutputs(10 ** x, L, C, R)[k], 1e-12)))
  const samples = (k: 'R' | 'C' | 'L' | 'LC') => {
    const xs = sampleFn((x) => x, X[0], X[1], 400).map(([x]) => x)
    xs.push(lg(w0))
    xs.sort((a, b) => a - b)
    return xs.map((x) => [x, sl(k)(x)] as [number, number])
  }
  const xT: AxisTick[] = [{ v: lg(3e3), label: '3×10³' }, { v: 4, label: '10⁴' }, { v: lg(3e4), label: '3×10⁴' }, { v: 5, label: '10⁵' }, { v: lg(3e5), label: '3×10⁵' }]
  const yT = decadeTicks(Y[0], Y[1])
  const half = lg(Math.SQRT1_2)
  return (
    <Fig
      id="f10-4"
      number="10.5"
      title="One series RLC loop, four filters: the output across R, C, L, or L and C together."
      note="Magnitudes of four different output voltages of the same loop, relative to the input. Green and red always satisfy (green)² + (red)² = 1. Near resonance the capacitor and inductor voltages are each about Q = 6.3 times the input, yet they cancel in the loop."
    >
      <LoopSchem />
      <div className="mt-4">
        <Plane bare clip={false} x={X} y={Y} equal={false} aspect={0.8} maxHeight={440} label="Log–log magnitude of the four outputs of the series RLC loop with L = 10 mH, C = 0.1 μF and R = 50 Ω, ω₀ = 31 623 rad/s and Q = 6.325. The capacitor voltage (blue, low-pass) and inductor voltage (orange, high-pass) each peak at 6.325 near ω₀. The resistor voltage (green, band-pass) peaks at 1 at ω₀. The L-plus-C voltage (red, band-stop) dips to zero at ω₀. Half-power frequencies 29 221 and 34 221 rad/s are marked at 0.707 on the green and red curves.">
          <Axes x={X} y={Y} xTicks={xT} yTicks={yT} xGrid={minorDecades(X[0], X[1])} xLabel="ω (rad/s)" yLabel="|H|" />
          <VLine x={lg(w0)} series="lib-ink" dotted from={Y[0]} to={Y[1]} />
          <HLine y={half} series="lib-ink" dotted from={X[0]} to={X[1]} />
          <HLine y={0} series="lib-ink" dotted from={X[0]} to={X[1]} />
          <PlaneText at={[X[0], half]} anchor="start" offset={[4, 14]}>0.707</PlaneText>
          <PlaneText at={[X[0], 0]} anchor="start" offset={[4, -5]}>1</PlaneText>
          <Curve pts={samples('C')} series="lib-c1" width={2.75} />
          <Curve pts={samples('L')} series="lib-c2" width={2.75} />
          <Curve pts={samples('LC')} series="lib-c4" width={2.75} />
          <Curve pts={samples('R')} series="lib-c3" width={2.75} />
          <PDot at={[lg(w0), lg(1)]} series="lib-c3" r={4.5} />
          <PDot at={[lg(w0), lg(6.325)]} series="lib-c1" r={4.5} label="6.325" offset={[8, -8]} />
          <PDot at={[lg(w2), half]} series="lib-c3" r={4.5} label="ω₂" offset={[-8, 20]} anchor="end" />
          <PDot at={[lg(w1), half]} series="lib-c3" r={4.5} label="ω₁" offset={[8, 20]} />
          <Arrow from={[lg(w0), -1.5]} to={[lg(w0), -1.97]} series="lib-c4" width={2} />
          <PlaneText at={[lg(w0), -1.5]} anchor="start" offset={[6, -2]} series="lib-c4">→ 0 at ω₀</PlaneText>
        </Plane>
      </div>
      <Key items={[{ role: 'c1', text: 'across C (low-pass)' }, { role: 'c2', text: 'across L (high-pass)' }, { role: 'c3', text: 'across R (band-pass)' }, { role: 'c4', text: 'across L+C (band-stop)' }]} />
      <Reading items={[`ω₀ = ${grouped(w0, 5)} rad/s, Q = 6.325. Half-power frequencies of the band-pass: ω₂ = ${grouped(w2, 5)} and ω₁ = ${grouped(w1, 5)} rad/s.`]} />
    </Fig>
  )
}

/* ───────────────────────── i10-2 : resonance explorer ───────────────────────── */

type ResUi = { top: Topology; R: number; L: number; C: number }
const resDefault = (top: Topology, keep?: { L: number; C: number }): ResUi => ({ top, R: RES_DEFAULT[top].R, L: keep?.L ?? RES_DEFAULT.L, C: keep?.C ?? RES_DEFAULT.C })

function TopoSchem({ top }: { top: Topology }) {
  if (top === 'series')
    return (
      <Frame w={210} h={116} maxWidth={280} label="Series band-pass: the source drives L, C and R in series and the output is taken across R.">
        <VSrc at={[24, 62]} plus="up" r={12} role="c2" />
        <Wire pts={[[24, 50], [24, 24], [44, 24]]} />
        <Ind a={[44, 24]} b={[88, 24]} role="c1" />
        <Cap a={[88, 24]} b={[132, 24]} role="c1" />
        <Wire pts={[[132, 24], [172, 24], [172, 36]]} />
        <Res a={[172, 36]} b={[172, 84]} role="c3" />
        <Wire pts={[[172, 84], [172, 100], [24, 100], [24, 74]]} />
        <T x={66} y={14} role="c1" bold>L</T>
        <T x={110} y={14} role="c1" bold>C</T>
        <T x={158} y={64} anchor="end" role="c3" bold>R</T>
        <T x={186} y={64} anchor="start" role="c3">out</T>
      </Frame>
    )
  return (
    <Frame w={210} h={116} maxWidth={280} label="Parallel band-pass: the source drives a series resistor R and the output is taken across the inductor L in parallel with the capacitor C.">
      <VSrc at={[24, 62]} plus="up" r={12} role="c2" />
      <Wire pts={[[24, 50], [24, 22], [44, 22]]} />
      <Res a={[44, 22]} b={[96, 22]} role="c3" />
      <Wire pts={[[96, 22], [176, 22]]} />
      <Wire pts={[[24, 74], [24, 96], [176, 96]]} />
      <Ind a={[128, 22]} b={[128, 96]} role="c1" />
      <Cap a={[168, 22]} b={[168, 96]} role="c1" />
      <Dt at={[128, 22]} />
      <Dt at={[128, 96]} />
      <T x={70} y={12} role="c3" bold>R</T>
      <T x={116} y={64} anchor="end" role="c1" bold>L</T>
      <T x={156} y={64} anchor="end" role="c1" bold>C</T>
      <T x={184} y={66} anchor="start" role="c2">out</T>
    </Frame>
  )
}

function I102Fig() {
  const [u, setU] = useState<ResUi>(() => resDefault('series'))
  const set = (patch: Partial<ResUi>) => setU((q) => ({ ...q, ...patch }))
  const ser = u.top === 'series'
  const p: Resonator = useMemo(() => ({ top: u.top, R: u.R, L: u.L * 1e-3, C: u.C * 1e-6 }), [u])
  const info = useMemo(() => resInfo(p), [p])
  const { range, zoomed } = useMemo(() => resFreqRange(p), [p])
  const win = useMemo(() => resStepWindow(p), [p])
  const ts = timeScale(win)
  const peak = resEnvelopePeak(p)
  const [lo, hi] = range
  const xT: AxisTick[] = useMemo(() => {
    if (zoomed) {
      const a = 10 ** lo
      const b = 10 ** hi
      return [0, 0.25, 0.5, 0.75, 1].map((f) => ({ v: lg(a + (b - a) * f), label: grouped(a + (b - a) * f, 5) }))
    }
    const d = decadeTicks(lo, hi).filter((t) => Math.abs(t.v - lg(info.w0)) > 0.12)
    return [...d, { v: lg(info.w0), label: 'ω₀' }]
  }, [lo, hi, zoomed, info.w0])
  const grid = zoomed ? undefined : minorDecades(lo, hi)
  const stepData = useMemo(() => {
    const n = 1600
    const pts: [number, number][] = []
    let m = 1e-9
    for (let i = 0; i <= n; i++) {
      const t = (win * i) / n
      const v = resStep(p, t)
      m = Math.max(m, Math.abs(v))
      pts.push([t * ts.k, v])
    }
    return { pts, ymax: m * 1.12 }
  }, [p, win, ts.k])
  const yEnv = peak ?? 0
  const tkT = linTicks(0, win * ts.k, 5, (v) => fix(v, v < 10 && v !== Math.round(v) ? 2 : 0))
  const yS = linTicks(-stepData.ymax, stepData.ymax, 4, (v) => fix(v, Math.abs(v) < 1 ? 2 : 1))
  const wMark = (w: number) => lg(w)
  const half = Math.SQRT1_2
  const mid = (wMark(info.w1) + wMark(info.w2)) / 2
  const regimeNote =
    info.Q < 0.5 && info.regime === 'overdamped'
      ? 'Q < 0.5: overdamped — no ringing; half-power band still defined'
      : info.regime === 'critical'
        ? 'critically damped'
        : info.Q > 200
          ? 'very high Q: band narrower than the plot resolution'
          : null
  const rMin = ser ? 1 : 100
  const rMax = ser ? 1000 : 1e5
  return (
    <Fig
      id="i10-2"
      number="10.6"
      kind="Interactive"
      title="Resonance explorer: bandwidth, Q and ringing for series and parallel band-pass circuits."
      note="Top two panels: the magnitude and phase of the selected band-pass; the arrow marks the half-power bandwidth. Bottom: the output after a unit step at t = 0. A narrow peak goes with long ringing; in the series circuit lowering R narrows the peak, in the parallel circuit raising R does."
    >
      <div className="flex flex-wrap items-end gap-4">
        <Toggle label="Topology" value={u.top} onChange={(v) => setU((q) => resDefault(v as Topology, { L: q.L, C: q.C }))} options={[{ value: 'series', label: 'Series' }, { value: 'parallel', label: 'Parallel' }]} />
      </div>
      <div className="mt-4">
        <ControlGrid max={3}>
          <LogField label={ser ? 'Resistance R (across the output)' : 'Series resistance R'} value={u.R} min={rMin} max={rMax} unit="Ω" onChange={(R) => set({ R })} />
          <LogField label="Inductance L" value={u.L} min={1} max={100} unit="mH" onChange={(L) => set({ L })} />
          <LogField label="Capacitance C" value={u.C} min={0.01} max={1} unit="μF" onChange={(C) => set({ C })} />
        </ControlGrid>
        <div className="mt-3">
          <ResetButton onClick={() => setU(resDefault('series'))} />
        </div>
      </div>
      <div className="mt-4">
        <PanelGrid>
          <Panel title="Magnitude |H|">
            <Plane bare clip={false} x={[lo, hi]} y={[0, 1.05]} equal={false} aspect={0.7} maxHeight={300} label={`Magnitude of the ${u.top} band-pass against ω on a ${zoomed ? 'zoomed' : 'logarithmic'} axis. It peaks at 1 at ω₀ = ${grouped(info.w0, 5)} rad/s. The half-power frequencies are ω₂ = ${grouped(info.w2, 5)} and ω₁ = ${grouped(info.w1, 5)} rad/s, a bandwidth Δω = ${sig(info.dw, 4)} rad/s, so Q = ${sig(info.Q, 4)}.`}>
              <Axes x={[lo, hi]} y={[0, 1.05]} xTicks={xT} yTicks={[0, 0.25, 0.5, 0.75, 1].map((v) => ({ v, label: String(v) }))} xGrid={grid} xLabel="ω (rad/s)" yLabel="|H|" />
              <HLine y={half} series="lib-ink" dotted from={lo} to={hi} />
              <PlaneText at={[lo, half]} anchor="start" offset={[4, -5]}>0.707</PlaneText>
              <VLine x={wMark(info.w0)} series="lib-ink" dotted from={0} to={1.05} />
              <VLine x={wMark(info.w1)} series="lib-c3" dotted from={0} to={half} />
              <VLine x={wMark(info.w2)} series="lib-c3" dotted from={0} to={half} />
              <Curve pts={sampleFn((x) => resMag(p, 10 ** x), lo, hi, 600)} series="lib-c3" width={3} />
              <Arrow from={[mid - 1e-6, half]} to={[wMark(info.w2), half]} series="lib-c4" width={2} />
              <Arrow from={[mid + 1e-6, half]} to={[wMark(info.w1), half]} series="lib-c4" width={2} />
              <PlaneText at={[mid, half]} anchor="middle" series="lib-c4" offset={[0, 20]}>Δω</PlaneText>
              <PlaneText at={[wMark(info.w2), 0]} anchor="end" offset={[-3, -6]}>ω₂</PlaneText>
              <PlaneText at={[wMark(info.w1), 0]} anchor="start" offset={[3, -6]}>ω₁</PlaneText>
            </Plane>
          </Panel>
          <Panel title="Phase ∠H">
            <Plane bare clip={false} x={[lo, hi]} y={[-90, 90]} equal={false} aspect={0.7} maxHeight={300} label={`Phase of the ${u.top} band-pass from +90 to −90 degrees: zero at ω₀ and ±45 degrees at the half-power frequencies.`}>
              <Axes x={[lo, hi]} y={[-90, 90]} xTicks={xT} yTicks={[-90, -45, 0, 45, 90].map((v) => ({ v, label: v === 0 ? '0' : fix(v, 0) }))} xGrid={grid} xLabel="ω (rad/s)" yLabel="∠H (°)" />
              <HLine y={0} series="lib-ink" dashed={false} width={1} />
              <VLine x={wMark(info.w0)} series="lib-ink" dotted from={-90} to={90} />
              <Curve pts={sampleFn((x) => resPhase(p, 10 ** x), lo, hi, 600)} series="lib-c3" width={3} />
            </Plane>
          </Panel>
        </PanelGrid>
      </div>
      <div className="mt-4">
        <PanelGrid>
          <Panel title="Unit-step response">
            <Plane bare clip={false} x={[0, win * ts.k]} y={[-stepData.ymax, stepData.ymax]} equal={false} aspect={0.6} maxHeight={320} label={`Step response of the ${u.top} band-pass output over ${sig(win * ts.k, 3)} ${ts.unit}: ${info.wd !== null ? `a ringing sine at ω_d = ${grouped(info.wd, 5)} rad/s inside the envelope e^(−αt), α = ${sig(info.alpha, 4)} per second, about Q = ${sig(info.Q, 3)} cycles` : 'no ringing, a single hump'}.`}>
              <Axes x={[0, win * ts.k]} y={[-stepData.ymax, stepData.ymax]} xTicks={tkT} yTicks={yS} xLabel={`t (${ts.unit})`} yLabel="v_out" />
              <HLine y={0} series="lib-ink" dashed={false} width={1} />
              {peak !== null ? (
                <>
                  <Curve pts={sampleFn((t) => yEnv * Math.exp((-info.alpha * t) / ts.k), 0, win * ts.k, 120)} series="lib-c2" dashed width={1.5} />
                  <Curve pts={sampleFn((t) => -yEnv * Math.exp((-info.alpha * t) / ts.k), 0, win * ts.k, 120)} series="lib-c2" dashed width={1.5} />
                </>
              ) : null}
              <Curve pts={stepData.pts} series="lib-c2" width={2.25} />
            </Plane>
          </Panel>
          <Panel title="Circuit">
            <TopoSchem top={u.top} />
          </Panel>
        </PanelGrid>
      </div>
      <div className="mt-2 space-y-1" aria-live="polite">
        {regimeNote ? <p role="status" className="text-sm text-accent">{regimeNote}</p> : null}
        {zoomed ? <p className="text-sm text-ink-muted">Frequency axis zoomed automatically to ω₀(1 ∓ 5/Q).</p> : null}
      </div>
      <div className="mt-3">
        <StatGrid cols={4}>
          <Stat label="ω₀" value={`${grouped(info.w0, 5)} rad/s`} />
          <Stat label="f₀" value={`${sig(info.f0, 4)} Hz`} />
          <Stat label={ser ? 'Δω = R/L' : 'Δω = 1/RC'} value={`${sig(info.dw, 4)} rad/s`} />
          <Stat label={ser ? 'Q = ω₀L/R' : 'Q = ω₀RC'} value={sig(info.Q, 4)} />
          <Stat label="Q = ω₀/(ω₁ − ω₂)" value={sig(info.Qmeas, 4)} />
          <Stat label="ω₁ (upper)" value={`${grouped(info.w1, 5)} rad/s`} />
          <Stat label="ω₂ (lower)" value={`${grouped(info.w2, 5)} rad/s`} />
          <Stat label="ω₁ω₂/ω₀²" value={fix(info.prod, 4)} />
          <Stat label="Decay rate α" value={`${sig(info.alpha, 4)} s⁻¹`} />
          <Stat label="Ringing ω_d" value={info.wd !== null ? `${grouped(info.wd, 5)} rad/s` : '—'} />
          <Stat label="Cycles of ringing" value={`≈ Q = ${sig(info.Q, 3)}`} />
        </StatGrid>
      </div>
    </Fig>
  )
}

/* ───────────────────────── f10-5 : AM tuner ───────────────────────── */

function TunerSchem() {
  return (
    <Frame w={250} h={120} maxWidth={300} label="Tuner front end: the antenna modelled as a source V_i in series with R = 160 kΩ, feeding an inductor L = 240 μH in parallel with a variable capacitor C = 99.5 pF; the output is the voltage across the parallel pair.">
      <VSrc at={[24, 66]} plus="up" r={12} role="c2" />
      <Wire pts={[[24, 54], [24, 26], [44, 26]]} />
      <Res a={[44, 26]} b={[108, 26]} role="c3" />
      <Wire pts={[[108, 26], [196, 26]]} />
      <Wire pts={[[24, 78], [24, 100], [196, 100]]} />
      <Ind a={[150, 26]} b={[150, 100]} role="c1" />
      <Cap a={[190, 26]} b={[190, 100]} role="c1" />
      <Arrow2 />
      <Dt at={[150, 26]} />
      <Dt at={[150, 100]} />
      <T x={76} y={16} role="c3" bold>R = 160 kΩ</T>
      <T x={138} y={66} anchor="end" role="c1" bold>L</T>
      <T x={178} y={66} anchor="end" role="c1" bold>C</T>
      <T x={40} y={70} anchor="start" role="c2">V_i</T>
    </Frame>
  )
}

function Arrow2() {
  // diagonal "variable" arrow across the capacitor
  return <line x1={178} y1={84} x2={204} y2={42} strokeWidth={1.6} style={{ stroke: 'var(--color-ink)' }} />
}

function F105Fig() {
  const { f0, Q, stations } = TUNER
  const half = Math.sqrt(25 + f0 * f0)
  const X: [number, number] = [1000, 1060]
  const Y: [number, number] = [0, 1.2]
  const xT: AxisTick[] = [1000, 1010, 1020, 1030, 1040, 1050, 1060].map((v) => ({ v, label: String(v) }))
  const yT: AxisTick[] = [0, 0.2, 0.4, 0.6, 0.8, 1].map((v) => ({ v, label: String(v) }))
  const rect = (c: number, h: number): [number, number][] => [[c - 5, 0], [c + 5, 0], [c + 5, h], [c - 5, h]]
  const level = Math.SQRT1_2
  return (
    <Fig
      id="f10-5"
      number="10.7"
      title="A tuned circuit picking one AM station out of its neighbours."
      note="Grey blocks are the 10 kHz channels of five neighbouring AM stations; the blue curve is the amplitude response of a parallel LC tuner set to 1030 kHz with Q = 103. Turning the tuning capacitor slides the curve along the axis."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
    >
      <Plane bare clip={false} x={X} y={Y} equal={false} aspect={0.75} maxHeight={420} label={`Relative amplitude against frequency from 1000 to 1060 kHz. Five 10 kHz station blocks are centred at 1010, 1020, 1030, 1040 and 1050 kHz; the 1030 block (WBZ 1030) is the tuned station. The tuner curve peaks at 1 at 1030 kHz and has half-power frequencies ${fix(half - 5, 2)} and ${fix(half + 5, 2)} kHz, a width of 10 kHz. At the neighbouring stations the response is ${fix(tunerMag(1020), 3)} (1020), ${fix(tunerMag(1040), 3)} (1040) and ${fix(tunerMag(1050), 3)} (1050).`}>
        <Axes x={X} y={Y} xTicks={xT} yTicks={yT} xLabel="f (kHz)" yLabel="relative amplitude" />
        {stations.map((c) => (
          <Poly key={c} pts={rect(c, 1)} series={c === f0 ? 'lib-c3' : 'lib-ink'} opacity={c === f0 ? 0.35 : 0.12} width={1} />
        ))}
        <PlaneText at={[f0, 1]} anchor="middle" offset={[0, -6]}>WBZ 1030</PlaneText>
        <HLine y={level} series="lib-ink" dotted from={X[0]} to={X[1]} />
        <PlaneText at={[X[0], level]} anchor="start" offset={[4, 14]}>0.707</PlaneText>
        <Curve pts={sampleFn((f) => tunerMag(f, f0, Q), X[0], X[1], 600)} series="lib-c1" width={3} />
        <Arrow from={[f0 - 1e-3, level]} to={[half - 5, level]} series="lib-c4" width={2} />
        <Arrow from={[f0 + 1e-3, level]} to={[half + 5, level]} series="lib-c4" width={2} />
        <PlaneText at={[half + 5, level]} anchor="start" series="lib-c4" offset={[8, -6]}>Δf = 10 kHz</PlaneText>
        {stations.map((c) => (
          <PDot key={c} at={[c, tunerMag(c)]} series="lib-c1" r={4.5} label={fix(tunerMag(c), c === f0 ? 0 : 3)} offset={c < f0 ? [-6, -8] : c > f0 ? [6, c > f0 + 15 ? 20 : -8] : [0, -12]} anchor={c < f0 ? 'end' : c > f0 ? 'start' : 'middle'} />
        ))}
      </Plane>
      <div className="mt-4">
        <Panel title="Front end">
          <TunerSchem />
        </Panel>
      </div>
      <Key items={[{ role: 'c1', text: 'tuner |H(f)| = 1/√(1 + Q²(f/f₀ − f₀/f)²), f₀ = 1030 kHz, Q = 103' }, { role: 'c3', text: 'tuned station' }]} />
      <Reading items={[`Half-power frequencies ${fix(half - 5, 2)} and ${fix(half + 5, 2)} kHz. Neighbours are passed at ${fix(tunerMag(1040), 3)} (1040), ${fix(tunerMag(1020), 3)} (1020) and ${fix(tunerMag(1050), 3)} (1050): selective, not perfectly so.`]} />
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch10Visual({ id }: { id: string }) {
  switch (id) {
    case 'f10-1':
      return <F101Fig />
    case 'i10-1':
      return <I101Fig />
    case 'f10-2':
      return <F102Fig />
    case 'f10-3':
      return <F103Fig />
    case 'f10-4':
      return <F104Fig />
    case 'i10-2':
      return <I102Fig />
    case 'f10-5':
      return <F105Fig />
    default:
      return null
  }
}

