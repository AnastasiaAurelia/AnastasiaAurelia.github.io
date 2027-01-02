import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, Toggle } from '@/components/long-form/chart-kit'
import { Plane, PlaneText } from '@/components/library/viz-kit'
import { Curve, HLine, VLine, sampleFn } from '@/components/library/plot-kit'
import { Axes, Check, Clipped, Fig, Key, Marks, NumFld, Panel, PanelGrid, fix, linTicks, sig, type AxisTick, type Pt } from './shared'
import { LogPlot, mn } from './bode'
import { DcErrorModel } from './ch10-schematics'
import { DoubleArrow, TriMark, flagRuns, niceStepFor, stepTicks } from './plot-extras'
import { grouped, timeScale } from '../uc29/plotutil'
import {
  F101_BETA,
  F101_DOTS,
  F105_DECOMP,
  F105_STABLE,
  GB_DEFAULT,
  I_LIM,
  RAIL,
  SLEW_DEFAULT,
  SLEW_PRESETS,
  V_SAT_CONV,
  V_SAT_RTR,
  cabs,
  cdeg,
  closedLoop,
  crossover,
  f101ClosedDb,
  f101OpenDb,
  gbResult,
  openLoop,
  overshootPct,
  slewResult,
  slewSimulate,
  swing,
  swingCrossover,
  toDb,
  twoPoleQ,
  twoPoleStep,
  type GbState,
  type SlewState,
} from './math-ch10'

/** UC31 chapter 10 — op-amp limitations (f10-1 … f10-5, i10-1, i10-2). Maths in ./math-ch10. */

const L = Math.log10
const dbTicks = (lo: number, hi: number, step: number): AxisTick[] => {
  const out: AxisTick[] = []
  for (let v = Math.ceil(lo / step) * step; v <= hi + 1e-9; v += step) out.push({ v, label: v === 0 ? '0' : mn(v) })
  return out
}
const hzText = (v: number): string => `${grouped(v, 4)} Hz`

/* ───────────────────────── f10-1 ───────────────────────── */

function F101() {
  const open = useMemo(() => sampleFn((x) => f101OpenDb(10 ** x), 0, 7, 300), [])
  const closed = useMemo(() => sampleFn((x) => f101ClosedDb(10 ** x), 0, 7, 300), [])
  const dots: Pt[] = F101_DOTS.map(([f, d]) => [L(f), d])
  const idealDb = toDb(1 / F101_BETA)
  return (
    <Fig
      id="f10-1"
      number="10.1"
      title="Reading the 741's open-loop gain curve: loop gain is the gap between the open-loop line and the closed-loop gain."
      note="Open-loop gain of a single-pole 741 model (100 dB DC gain, pole at 10 Hz) with the three values read from the data-sheet curve in the course handout. The dashed line is the ideal gain of 100 (40 dB); the gap between it and the open-loop curve is the loop gain, and where the gap closes the actual closed-loop gain (solid) rolls off."
    >
      <LogPlot
        x={[-0.4, 7]}
        y={[-10, 110]}
        yTicks={dbTicks(0, 100, 20)}
        yLabel="gain (dB)"
        aspect={0.85}
        maxHeight={420}
        label={`Gain in decibels against frequency from 1 hertz to 10 megahertz. The open-loop curve of a single-pole 741 model starts at 100 dB and falls 20 dB per decade from its 10 hertz pole; handout readings are 100 dB at 1 hertz, 60 dB at 1 kilohertz and 42 dB at 10 kilohertz. The ideal closed-loop gain is a dashed line at 40 dB. The exact closed-loop curve is 40.0 dB at 1 hertz, ${fix(f101ClosedDb(1e3), 2)} dB at 1 kilohertz and ${fix(f101ClosedDb(1e4), 2)} dB at 10 kilohertz, with its minus 3 dB point at 10,010 hertz. The loop gain is 60 dB at 1 hertz and 20 dB at 1 kilohertz.`}
      >
        <Clipped>
          <HLine y={idealDb} series="lib-c2" dashed width={1.8} />
          <Curve pts={open} series="lib-c1" width={3.2} />
          <Curve pts={closed} series="lib-c2" width={2.4} />
        </Clipped>
        <DoubleArrow a={[0.12, idealDb]} b={[0.12, 100]} />
        <PlaneText at={[0.12, 70]} anchor="start" offset={[8, 4]}>loop gain 60 dB</PlaneText>
        <DoubleArrow a={[3, idealDb]} b={[3, 60]} />
        <PlaneText at={[3, 50]} anchor="start" offset={[8, 4]}>loop gain 20 dB</PlaneText>
        <Marks pts={dots} series="lib-c3" r={5} titles={F101_DOTS.map(([f, d]) => `${grouped(f, 3)} Hz: ${d} dB`)} />
        <PlaneText at={[0, 100]} anchor="start" offset={[10, -8]} series="lib-c3">100 dB</PlaneText>
        <PlaneText at={[3, 60]} anchor="end" offset={[-8, -8]} series="lib-c3">60 dB</PlaneText>
        <PlaneText at={[4, 42]} anchor="end" offset={[-8, -8]} series="lib-c3">42 dB</PlaneText>
        <PlaneText at={[4, 20]} anchor="start" offset={[6, 18]}>handout real arithmetic 34.9 dB;</PlaneText>
        <PlaneText at={[4, 20]} anchor="start" offset={[6, 34]}>with phase 37.9 dB</PlaneText>
      </LogPlot>
      <Key
        items={[
          { role: 'c1', text: 'open-loop |A|' },
          { role: 'c2', text: 'exact closed loop |Av|' },
          { role: 'c2', text: 'ideal gain 40 dB (β = 0.01)', dashed: true },
          { role: 'c3', text: 'handout readings' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i10-1 ───────────────────────── */

function I101() {
  const [s, setS] = useState<GbState>(GB_DEFAULT)
  const set = <K extends keyof GbState>(k: K) => (v: GbState[K]) => setS((o) => ({ ...o, [k]: v }))
  const r = useMemo(() => gbResult(s), [s])
  const gnDb = toDb(s.gn)
  const lo = 0
  const hi = 8
  const aDb = useMemo(() => sampleFn((x) => toDb(cabs(openLoop(10 ** x, r.model))), lo, hi, 320), [r.model])
  const avDb = useMemo(() => sampleFn((x) => toDb(cabs(closedLoop(10 ** x, r.model, r.beta))), lo, hi, 320), [r.model, r.beta])
  const phA = useMemo(() => sampleFn((x) => cdeg(openLoop(10 ** x, r.model)), lo, hi, 320), [r.model])
  const phAv = useMemo(() => sampleFn((x) => cdeg(closedLoop(10 ** x, r.model, r.beta)), lo, hi, 320), [r.model, r.beta])
  const xt = L(s.fTest)
  const warn: string[] = []
  if (r.noFeedback) warn.push('noise gain exceeds the open-loop gain: feedback cannot set the gain')
  if (r.pm !== null && r.pm < 20) warn.push('phase margin below 20 degrees: strong peaking; a real op-amp with further poles may oscillate')
  const fTMHz = s.ft / 1e6
  return (
    <Fig
      id="i10-1"
      number="10.2"
      kind="Interactive"
      title="Gain-bandwidth explorer: open-loop gain, noise gain and the closed-loop response."
      note="Choose the op-amp's DC gain and gain-bandwidth product, the circuit's noise gain and a test frequency. The closed-loop curve follows the ideal gain until it meets the open-loop line near fT/Gn. Turn on the second pole and lower the noise gain to see the phase margin fall and the response peak."
    >
      <ControlGrid>
        <NumFld label="Open-loop DC gain A₀" unit="dB" value={s.a0Db} min={80} max={140} step={1} onChange={set('a0Db')} />
        <NumFld label="Gain-bandwidth product f_T" unit="MHz" value={fTMHz} min={0.1} max={100} log logStep={0.02} onChange={(v) => set('ft')(v * 1e6)} />
        <NumFld label="Noise gain G_n" value={s.gn} min={1} max={1000} step={1} onChange={set('gn')} />
        <NumFld label="Test frequency f_t" unit="Hz" value={s.fTest} min={1} max={1e8} log logStep={0.02} onChange={set('fTest')} />
        <NumFld label="Second pole f₂" unit="MHz" value={s.f2 / 1e6} min={0.5} max={200} log logStep={0.02} inactive={!s.second} onActivate={() => set('second')(true)} onChange={(v) => set('f2')(v * 1e6)} />
      </ControlGrid>
      <div className="mt-3 flex flex-wrap items-center gap-4">
        <Check label="Second pole on" checked={s.second} onChange={set('second')} />
        <ResetButton onClick={() => setS(GB_DEFAULT)} />
      </div>
      <div className="mt-4 space-y-4">
        <LogPlot
          x={[lo, hi]}
          y={[-20, 140]}
          yTicks={dbTicks(-20, 140, 20)}
          yLabel="gain (dB)"
          aspect={0.85}
          maxHeight={420}
          label={`Open-loop gain, noise gain and closed-loop gain in decibels against frequency from 1 hertz to 100 megahertz. At the test frequency ${sig(s.fTest, 4)} hertz the open-loop gain is ${fix(r.aTestDb, 1)} dB, the loop gain ${fix(r.loopGainDb, 1)} dB and the exact closed-loop gain ${sig(r.avTest, 4)}. ${r.bw ? `The closed-loop minus 3 dB frequency is ${sig(r.bw, 4)} hertz.` : 'There is no minus 3 dB point below 100 megahertz.'}`}
        >
          <Clipped>
            {r.bw ? <VLine x={L(r.bw)} series="lib-c4" width={1.6} /> : null}
            <VLine x={xt} series="lib-c3" width={1.8} dashed={false} />
            <HLine y={gnDb} series="lib-c2" dashed width={1.8} />
            <Curve pts={aDb} series="lib-c1" width={2.8} />
            <Curve pts={avDb} series="lib-c2" width={2.4} />
          </Clipped>
          <Marks pts={[[xt, r.aTestDb], [xt, toDb(r.avTest)]]} series="lib-c3" r={5} titles={[`|A| ${fix(r.aTestDb, 1)} dB`, `|Av| ${fix(toDb(r.avTest), 1)} dB`]} />
          {r.bw ? <PlaneText at={[L(r.bw), 140]} anchor="start" offset={[5, 16]} series="lib-c4">f_H</PlaneText> : null}
        </LogPlot>
        <LogPlot x={[lo, hi]} y={[-190, 10]} yTicks={[0, -45, -90, -135, -180].map((v) => ({ v, label: mn(v) }))} yLabel="phase (°)" aspect={0.5} maxHeight={240} label={`Phase of the open-loop gain (${fix(cdeg(openLoop(s.fTest, r.model)), 1)} degrees at the test frequency) and of the closed-loop gain (${fix(r.avPhase, 1)} degrees).`}>
          <Clipped>
            <VLine x={xt} series="lib-c3" width={1.8} dashed={false} />
            <Curve pts={phA} series="lib-c1" width={2.4} />
            <Curve pts={phAv} series="lib-c2" width={2.2} />
          </Clipped>
        </LogPlot>
      </div>
      <Key items={[{ role: 'c1', text: '|A| and phase of A' }, { role: 'c2', text: '20 log G_n (dashed) and |Av|, phase of Av' }, { role: 'c3', text: 'test frequency' }, { role: 'c4', text: 'f_H (closed-loop −3 dB)' }]} />
      <StatGrid cols={3} className="mt-4">
        <Stat label="Dominant pole f_p = f_T / A₀" value={`${sig(r.fp, 3)} Hz`} />
        <Stat label="|A(f_t)|" value={sig(r.aTest, 5)} sub={`${fix(r.aTestDb, 1)} dB`} />
        <Stat label="Loop gain |A| β" value={sig(r.loopGain, 4)} sub={`${fix(r.loopGainDb, 1)} dB`} />
        <Stat label="Real-arithmetic gain" value={sig(r.real, 4)} sub="|A| / (1 + |A| β), phase ignored" />
        <Stat label="Exact |Av(f_t)|" value={sig(r.avTest, 4)} sub={`phase ${fix(r.avPhase, 1)}°`} />
        <Stat label="Ideal gain G_n" value={String(s.gn)} />
        <Stat label="Closed-loop bandwidth (numerical)" value={r.bw ? hzText(r.bw) : 'above 100 MHz'} sub={r.bw ? undefined : 'bandwidth above 100 MHz (off scale)'} />
        <Stat label="Single-pole formula f_p (1 + A₀β)" value={hzText(r.bwFormula)} />
        <Stat label="Crossover f_c and phase margin" value={r.fc ? `${sig(r.fc, 3)} Hz` : '—'} sub={r.pm !== null ? `PM ${fix(r.pm, 1)}°` : 'no crossover'} />
        <Stat label="Quality factor Q" value={r.q === null ? 'single pole: no peaking' : sig(r.q, 3)} sub={r.q === null ? undefined : `peaking ${fix(r.peakingDb, 2)} dB`} />
      </StatGrid>
      {warn.map((w) => (
        <p key={w} className="mt-2 text-sm text-accent" role="status" aria-live="polite">
          {w}
        </p>
      ))}
    </Fig>
  )
}

/* ───────────────────────── f10-2 ───────────────────────── */

function TracePanel({ wave }: { wave: 'sine' | 'square' }) {
  const sine = wave === 'sine'
  const p = sine ? { wave: 'sine' as const, f: 2e4, vp: 6, sr: 0.5, fH: 1e6 } : { wave: 'square' as const, f: 1e4, vp: 4, sr: 0.5, fH: 1e6 }
  const shown = 2
  const tr = useMemo(() => slewSimulate(p, 2000, 1, shown), [sine]) // eslint-disable-line react-hooks/exhaustive-deps
  const tmax = shown * 1e6 / p.f
  const yr = sine ? 8 : 6
  const out: Pt[] = tr.t.map((t, k) => [t, tr.out[k]])
  const tgt: Pt[] = tr.t.map((t, k) => [t, tr.target[k]])
  const ramps = flagRuns(out, tr.slewing)
  const step = niceStepFor(tmax, 5)
  return (
    <Plane
      bare
      clip={false}
      equal={false}
      x={[0, tmax]}
      y={[-yr, yr]}
      aspect={0.7}
      maxHeight={320}
      label={
        sine
          ? 'Demanded 6 volt peak, 20 kilohertz sine (dashed) and the slew-limited output of a 741 model at 0.5 volts per microsecond (solid) over 100 microseconds: the output is built from straight ramps and lags the demanded sine; the demanded peak slope is 0.754 volts per microsecond.'
          : 'Demanded plus and minus 4 volt, 10 kilohertz square wave (dashed) and the slew-limited output (solid) over 200 microseconds: a trapezoid whose sloping sides rise 8.0 volts in 16.0 microseconds, a slew rate of 0.50 volts per microsecond.'
      }
    >
      <Axes x={[0, tmax]} y={[-yr, yr]} xTicks={stepTicks(tmax, step)} yTicks={linTicks(-yr, yr, 4)} xLabel="t (µs)" yLabel="V" />
      <Clipped>
        <Curve pts={tgt} series="lib-c2" dashed width={1.6} />
        <Curve pts={out} series="lib-c1" width={2.6} />
        {ramps.map((seg, k) => (
          <Curve key={k} pts={seg} series="lib-c3" width={3.4} />
        ))}
        {!sine ? (
          <g>
            <HLine y={-4} series="lib-ink" dashed />
            <HLine y={4} series="lib-ink" dashed />
            <VLine x={0} series="lib-ink" dotted />
            <VLine x={16} series="lib-ink" dotted />
          </g>
        ) : null}
      </Clipped>
      {!sine ? (
        <g>
          <DoubleArrow a={[16, -4]} b={[16, 4]} role="muted" />
          <PlaneText at={[16, 0]} anchor="start" offset={[8, -6]}>ΔV = 8.0 V</PlaneText>
          <PlaneText at={[16, 0]} anchor="start" offset={[8, 10]}>Δt = 16.0 µs</PlaneText>
          <PlaneText at={[16, 0]} anchor="start" offset={[8, 26]}>SR = 0.50 V/µs</PlaneText>
        </g>
      ) : null}
    </Plane>
  )
}

function F102() {
  return (
    <Fig
      id="f10-2"
      number="10.3"
      title="Slew-rate limiting of a sine wave and of a square wave."
      note="A 741 model slewing at 0.5 V/µs. Left: a 6 V peak, 20 kHz sine would need 0.75 V/µs at its zero crossings, so the output is made of ramps and lags the demanded sine. Right: a square wave becomes a trapezoid whose sloping sides measure the slew rate directly."
    >
      <PanelGrid>
        <Panel title="6 V peak, 20 kHz sine">
          <TracePanel wave="sine" />
        </Panel>
        <Panel title="±4 V, 10 kHz square wave">
          <TracePanel wave="square" />
        </Panel>
      </PanelGrid>
      <Key items={[{ role: 'c2', text: 'demanded waveform', dashed: true }, { role: 'c1', text: 'output' }, { role: 'c3', text: 'ramps at ±SR' }]} />
    </Fig>
  )
}

/* ───────────────────────── i10-2 ───────────────────────── */

function I102() {
  const [s, setS] = useState<SlewState>(SLEW_DEFAULT)
  const set = <K extends keyof SlewState>(k: K) => (v: SlewState[K]) => setS((o) => ({ ...o, [k]: v }))
  const r = slewResult(s)
  const params = { wave: s.wave, f: s.f, vp: s.vp, sr: s.sr, fH: r.fH }
  const tr = useMemo(() => slewSimulate(params, 2000, 2, 3), [s.wave, s.f, s.vp, s.sr, r.fH]) // eslint-disable-line react-hooks/exhaustive-deps
  const ts = timeScale(3 / s.f)
  const tmax = (3 / s.f) * ts.k
  const conv = (tUs: number) => (tUs * 1e-6) * ts.k
  const out: Pt[] = tr.t.map((t, k) => [conv(t), tr.out[k]])
  const tgt: Pt[] = tr.t.map((t, k) => [conv(t), tr.target[k]])
  const ramps = flagRuns(out, tr.slewing)
  const peak = tr.out.reduce((m, v) => Math.max(m, Math.abs(v)), 0)
  const step = niceStepFor(tmax, 5)
  const preset = (Object.keys(SLEW_PRESETS) as (keyof typeof SLEW_PRESETS)[]).find((k) => SLEW_PRESETS[k].sr === s.sr && SLEW_PRESETS[k].ft === s.ft) ?? ''
  const sine = s.wave === 'sine'
  const status: string[] = []
  if (sine) status.push(r.slews ? 'slewing: output is made of ramps at ±SR' : 'no slewing (demanded slope below SR)')
  else status.push(r.triangle ? `output never reaches the target: triangle, peak ${sig(r.triangleHeight, 3)} V` : `square wave: ramps at ±SR, ramp time 2 Vp / SR = ${sig(r.rampTime, 3)} µs`)
  if (r.atRails) status.push('output at the rails (clipping)')
  return (
    <Fig
      id="i10-2"
      number="10.4"
      kind="Interactive"
      title="Slew-rate simulator: when does a sine become a triangle?"
      note="Set the op-amp's slew rate and the demanded sine. As soon as the demanded slope 2π f Vp exceeds SR, the output is built from straight ramps. Halve the frequency and the amplitude at which slewing begins doubles; switch to the LF356 preset to see why fast audio amplifiers need fast op-amps."
    >
      <div className="flex flex-wrap items-center gap-4">
        <Toggle label="Op-amp preset" value={preset} onChange={(v) => setS((o) => ({ ...o, ...SLEW_PRESETS[v as keyof typeof SLEW_PRESETS] }))} options={[{ value: 'LM741', label: 'LM741' }, { value: 'LF356', label: 'LF356' }]} />
        <Toggle label="Waveform" value={s.wave} onChange={(v) => set('wave')(v as 'sine' | 'square')} options={[{ value: 'sine', label: 'Sine' }, { value: 'square', label: 'Square' }]} />
      </div>
      <div className="mt-4">
        <ControlGrid>
          <NumFld label="Slew rate SR" unit="V/µs" value={s.sr} min={0.1} max={50} step={0.1} onChange={set('sr')} />
          <NumFld label="Gain-bandwidth product f_T" unit="MHz" value={s.ft / 1e6} min={0.1} max={50} log logStep={0.02} onChange={(v) => set('ft')(v * 1e6)} />
          <NumFld label="Noise gain G_n" value={s.gn} min={1} max={100} step={1} onChange={set('gn')} />
          <NumFld label="Frequency f" unit="Hz" value={s.f} min={100} max={1e6} log logStep={0.02} onChange={set('f')} />
          <NumFld label="Demanded peak V_p" unit="V" value={s.vp} min={0.1} max={13} step={0.05} onChange={set('vp')} />
        </ControlGrid>
      </div>
      <div className="mt-3">
        <ResetButton onClick={() => setS(SLEW_DEFAULT)} />
      </div>
      <div className="mt-4">
        <Plane
          bare
          clip={false}
          equal={false}
          x={[0, tmax]}
          y={[-15, 15]}
          aspect={0.55}
          maxHeight={340}
          label={`Three periods of the ${s.wave} wave at ${sig(s.f, 4)} hertz, demanded peak ${sig(s.vp, 3)} volts (dashed) and the output of an op-amp with slew rate ${sig(s.sr, 3)} volts per microsecond (solid), rails at plus and minus 13 volts. Measured output peak ${sig(peak, 3)} volts. ${status.join('. ')}.`}
        >
          <Axes x={[0, tmax]} y={[-15, 15]} xTicks={stepTicks(tmax, step)} yTicks={linTicks(-15, 15, 6)} xLabel={`t (${ts.unit})`} yLabel="V" />
          <Clipped>
            <HLine y={RAIL} series="lib-ink" dotted />
            <HLine y={-RAIL} series="lib-ink" dotted />
            <Curve pts={tgt} series="lib-c2" dashed width={1.6} />
            <Curve pts={out} series="lib-c1" width={2.6} />
            {ramps.map((seg, k) => (
              <Curve key={k} pts={seg} series="lib-c3" width={3.4} />
            ))}
          </Clipped>
        </Plane>
      </div>
      <Key items={[{ role: 'c2', text: 'demanded waveform', dashed: true }, { role: 'c1', text: 'output' }, { role: 'c3', text: '|dv/dt| = SR' }, { role: 'muted', text: '±13 V rails', dashed: true }]} />
      <StatGrid cols={3} className="mt-4">
        <Stat label="Demanded slope S = 2π f Vp" value={`${sig(r.s, 3)} V/µs`} />
        <Stat label="S / SR" value={sig(r.ratio, 3)} />
        <Stat label="Largest undistorted sine amplitude" value={r.vpMaxAboveRails ? 'above the rails' : `${sig(r.vpMax, 3)} V`} sub={r.vpMaxAboveRails ? `${sig(r.vpMax, 3)} V: above the 13 V rails: slewing cannot occur before clipping` : undefined} />
        <Stat label="Full-power bandwidth SR / (2π·13 V)" value={`${sig(r.fpbw / 1e3, 3)} kHz`} />
        <Stat label="Small-step slew threshold SR / (2π f_H)" value={`${sig(r.stepThreshold * 1e3, 3)} mV`} />
        <Stat label="f_H = f_T / G_n" value={`${sig(r.fH / 1e6, 3)} MHz`} />
        <Stat label="Measured output peak" value={`${sig(peak, 3)} V`} />
        {!sine ? <Stat label="Ramp time 2 Vp / SR" value={`${sig(r.rampTime, 3)} µs`} /> : null}
      </StatGrid>
      {status.map((t) => (
        <p key={t} className={t.startsWith('no slewing') ? 'mt-2 text-sm text-ink' : 'mt-2 text-sm text-accent'} role="status" aria-live="polite">
          {t}
        </p>
      ))}
    </Fig>
  )
}

/* ───────────────────────── f10-3 ───────────────────────── */

function F103() {
  return (
    <Fig
      id="f10-3"
      number="10.5"
      title="The DC error model of an inverting amplifier: two bias currents, an offset voltage and the null potentiometer."
      note="The ideal op-amp plus its DC imperfections. With the signal input grounded, the offset voltage reaches the output multiplied by the noise gain, 11 here; the bias current of the inverting input flows through R_f; and R3 makes the non-inverting input's bias-current drop cancel it, leaving only the mismatch I_OS·R_f. The potentiometer on pins 1 and 5 trims the remaining offset to zero."
    >
      <PanelGrid>
        <Panel title="Lab 4 inverting amplifier, gain −10">
          <DcErrorModel />
        </Panel>
        <Panel title="Output error">
          <div className="space-y-3 text-sm leading-relaxed text-ink">
            <p>
              Noise gain G<sub>n</sub> = 1 + R<sub>f</sub>/R<sub>in</sub> = 11
            </p>
            <p>v⁺ = −I<sub>B+</sub> R3</p>
            <p className="font-medium">v<sub>out</sub> = 11 V<sub>OS</sub> + I<sub>B−</sub> R<sub>f</sub> − 11 I<sub>B+</sub> R3</p>
            <ul className="list-disc space-y-2 pl-5 text-ink-muted">
              <li>V<sub>OS</sub> = 1.3 mV gives 14.3 mV at the output.</li>
              <li>With I<sub>B</sub> = 80 nA and R3 = 13.6 kΩ the bias terms cancel to within 80 nA × (150 kΩ − 11 × 13.64 kΩ) = 0.0 mV.</li>
              <li>With the standard R3 = 13 kΩ the residue is 80 nA × 7 kΩ = 0.56 mV.</li>
            </ul>
          </div>
        </Panel>
      </PanelGrid>
    </Fig>
  )
}

/* ───────────────────────── f10-4 ───────────────────────── */

function F104() {
  const lo = 1
  const hi = 5
  const conv = useMemo(() => sampleFn((x) => swing(10 ** x, V_SAT_CONV), lo, hi, 300), [])
  const rtr = useMemo(() => sampleFn((x) => swing(10 ** x, V_SAT_RTR), lo, hi, 300), [])
  const xc = L(swingCrossover(V_SAT_CONV))
  const xr = L(swingCrossover(V_SAT_RTR))
  const ticks: AxisTick[] = [1, 2, 3, 4, 5].map((n) => ({ v: n, label: ['10 Ω', '100 Ω', '1 kΩ', '10 kΩ', '100 kΩ'][n - 1] }))
  const marks: [number, number][] = [[510, swing(510, V_SAT_CONV)], [120, swing(120, V_SAT_CONV)]]
  return (
    <Fig
      id="f10-4"
      number="10.6"
      title="Output swing against load resistance: saturation for light loads, current limit for heavy ones."
      note="Largest peak output for a conventional op-amp saturating 2 V inside ±15 V rails and a rail-to-rail op-amp saturating 0.1 V inside, both current-limited at 25 mA. Above about 500 Ω the rails set the swing; below it the current limit does, and the two parts become identical."
    >
      <Plane
        bare
        clip={false}
        equal={false}
        x={[lo, hi]}
        y={[0, 16]}
        aspect={0.75}
        maxHeight={400}
        label={`Largest peak output in volts against load resistance from 10 ohms to 100 kilohms on a log axis. Conventional op-amp: the smaller of 13 volts and 25 milliamperes times R L, crossing over at 520 ohms. Rail-to-rail op-amp: the smaller of 14.9 volts and 25 milliamperes times R L, crossing over at 596 ohms. Below those loads both are on the same current-limited line. The supply rail is 15 volts. Marked: 510 ohms gives 12.75 volts and 120 ohms gives 3.0 volts.`}
      >
        <Axes x={[lo, hi]} y={[0, 16]} xTicks={ticks} yTicks={[0, 4, 8, 12, 16].map((v) => ({ v, label: String(v) }))} xGrid={[]} xLabel="load R_L" yLabel="peak output (V)" />
        <Clipped>
          <HLine y={15} series="lib-ink" dotted />
          <VLine x={xc} series="lib-ink" dashed to={V_SAT_CONV} from={0} />
          <VLine x={xr} series="lib-ink" dashed to={V_SAT_RTR} from={0} />
          <Curve pts={rtr} series="lib-c2" width={2.8} />
          <Curve pts={conv} series="lib-c1" width={2.8} />
        </Clipped>
        <Marks pts={marks.map(([rl, v]) => [L(rl), v] as Pt)} series="lib-c3" r={5} titles={marks.map(([rl, v]) => `${rl} Ω: ${v} V`)} />
        <PlaneText at={[L(510), 12.75]} anchor="start" offset={[10, 20]} series="lib-c3">510 Ω: 12.75 V</PlaneText>
        <PlaneText at={[L(120), 3]} anchor="start" offset={[10, 20]} series="lib-c3">120 Ω: 3.0 V</PlaneText>
        <PlaneText at={[xc, 0]} anchor="end" offset={[-5, -6]}>520 Ω</PlaneText>
        <PlaneText at={[xr, 0]} anchor="start" offset={[5, -6]}>596 Ω</PlaneText>
        <PlaneText at={[hi, 15]} anchor="end" offset={[-4, -6]}>supply rail 15 V</PlaneText>
        <PlaneText at={[hi, 13]} anchor="end" offset={[-4, 16]} series="lib-c1">{`conventional: ${V_SAT_CONV} V`}</PlaneText>
        <PlaneText at={[hi, 14.9]} anchor="end" offset={[-4, -26]} series="lib-c2">rail-to-rail: 14.9 V</PlaneText>
      </Plane>
      <Key items={[{ role: 'c1', text: 'conventional: min(13 V, 25 mA × R_L)' }, { role: 'c2', text: 'rail-to-rail: min(14.9 V, 25 mA × R_L)' }, { role: 'c3', text: 'Lab 4 test loads' }]} />
      <p className="mt-2 text-sm text-ink-muted">I_lim = {I_LIM * 1e3} mA. Crossover loads: 13 V / 25 mA = 520 Ω and 14.9 V / 25 mA = 596 Ω.</p>
    </Fig>
  )
}

/* ───────────────────────── f10-5 ───────────────────────── */

function F105() {
  const lo = 1
  const hi = 8
  const stable = useMemo(() => sampleFn((x) => toDb(cabs(openLoop(10 ** x, F105_STABLE))), lo, hi, 320), [])
  const decomp = useMemo(() => sampleFn((x) => toDb(cabs(openLoop(10 ** x, F105_DECOMP))), lo, hi, 320), [])
  const cases = [
    { n: '1', model: F105_STABLE, gn: 1, name: 'unity-gain-stable, G_n = 1' },
    { n: '2', model: F105_DECOMP, gn: 1, name: 'decompensated, G_n = 1' },
    { n: '3', model: F105_DECOMP, gn: 5, name: 'decompensated, G_n = 5' },
  ].map((c) => ({ ...c, x: crossover(c.model, c.gn) }))
  const step1 = useMemo(() => sampleFn((t) => twoPoleStep(t * 1e-6, F105_DECOMP, 1), 0, 0.4, 400), [])
  const step5 = useMemo(() => sampleFn((t) => twoPoleStep(t * 1e-6, F105_DECOMP, 5), 0, 0.4, 400), [])
  const q1 = twoPoleQ(F105_DECOMP, 1)
  const q5 = twoPoleQ(F105_DECOMP, 5)
  const yTop = 1.5
  return (
    <Fig
      id="f10-5"
      number="10.7"
      title="Compensation: where the loop-gain crossover falls relative to the second pole decides the step response."
      note="Top, open-loop gain of two op-amp models and the noise-gain lines; each crossover is where a line meets a curve, and the phase margin there is listed below. Bottom, the decompensated part's step response: 35 per cent overshoot as a follower, 4.3 per cent at a noise gain of 5."
      evidence={['FORMAL MODEL']}
    >
      <Panel title="Open-loop gain and noise gain">
        <LogPlot
          x={[lo, hi]}
          y={[-20, 120]}
          yTicks={dbTicks(-20, 120, 20)}
          yLabel="gain (dB)"
          aspect={0.8}
          maxHeight={400}
          label={`Open-loop gain in decibels against frequency from 10 hertz to 100 megahertz for two models: unity-gain-stable with DC gain 200,000, poles at 5 hertz and 2 megahertz; and decompensated with DC gain 100,000, poles at 200 hertz and 8 megahertz. Noise-gain lines at 0 dB (G n 1) and 13.98 dB (G n 5). Crossovers: ${cases.map((c) => `${c.name}: ${c.x ? `${sig(c.x.fc / 1e6, 3)} megahertz, phase margin ${fix(c.x.pm, 1)} degrees` : 'none'}`).join('; ')}.`}
        >
          <Clipped>
            <HLine y={0} series="lib-ink" dashed />
            <HLine y={toDb(5)} series="lib-ink" dashed />
            <Curve pts={stable} series="lib-c1" width={2.8} />
            <Curve pts={decomp} series="lib-c2" width={2.8} />
          </Clipped>
          {[F105_STABLE, F105_DECOMP].flatMap((m, i) => [m.fp, m.f2 as number].map((f, j) => <TriMark key={`${i}${j}`} at={[L(f), -20]} role={i === 0 ? 'c1' : 'c2'} />))}
          <Marks pts={cases.map((c) => [L(c.x!.fc), toDb(c.gn)] as Pt)} series="lib-c3" r={5} titles={cases.map((c) => `${c.name}: PM ${fix(c.x!.pm, 1)}°`)} />
          {cases.map((c, k) => (
            <PlaneText key={c.n} at={[L(c.x!.fc), toDb(c.gn)]} anchor="middle" offset={[0, k === 0 ? 20 : -10]} series="lib-c3">{c.n}</PlaneText>
          ))}
          <PlaneText at={[lo, 0]} anchor="start" offset={[6, -6]}>G_n = 1 (0 dB)</PlaneText>
          <PlaneText at={[lo, toDb(5)]} anchor="start" offset={[6, -6]}>G_n = 5 (13.98 dB)</PlaneText>
        </LogPlot>
        <ul className="mt-2 space-y-1 text-sm text-ink-muted" aria-label="Crossovers">
          {cases.map((c) => (
            <li key={c.n}>
              <span className="font-semibold text-ink">{c.n}</span> {c.name}: crossover {c.x ? `${sig(c.x.fc / 1e6, 3)} MHz, phase margin ${fix(c.x.pm, 1)}°` : 'none'}
            </li>
          ))}
          <li>Triangles on the frequency axis mark the poles: 5 Hz and 2 MHz (unity-gain-stable), 200 Hz and 8 MHz (decompensated).</li>
        </ul>
      </Panel>
      <div className="mt-6">
        <Panel title="Step response of the decompensated part">
          <Plane
            bare
            clip={false}
            equal={false}
            x={[0, 0.4]}
            y={[0, yTop]}
            aspect={0.6}
            maxHeight={320}
            label={`Normalised closed-loop step response of the decompensated model against time from 0 to 0.4 microseconds. Noise gain 1: Q ${sig(q1, 4)}, overshoot ${fix(overshootPct(q1), 1)} per cent. Noise gain 5: Q ${sig(q5, 3)}, overshoot ${fix(overshootPct(q5), 1)} per cent. The final value 1 is dotted.`}
          >
            <Axes x={[0, 0.4]} y={[0, yTop]} xTicks={stepTicks(0.4, 0.1)} yTicks={[0, 0.5, 1, 1.5].map((v) => ({ v, label: String(v) }))} xLabel="t (µs)" yLabel="v_out / final value" />
            <Clipped>
              <HLine y={1} series="lib-ink" dotted />
              <Curve pts={step1} series="lib-c2" width={2.6} />
              <Curve pts={step5} series="lib-c4" width={2.6} />
            </Clipped>
          </Plane>
          <Key
            items={[
              { role: 'c2', text: `G_n = 1: Q = ${sig(q1, 4)}, overshoot ${fix(overshootPct(q1), 1)} %` },
              { role: 'c4', text: `G_n = 5: Q = ${sig(q5, 3)}, overshoot ${fix(overshootPct(q5), 1)} %` },
            ]}
          />
        </Panel>
      </div>
    </Fig>
  )
}

export function Ch10Visual({ id }: { id: string }) {
  switch (id) {
    case 'f10-1':
      return <F101 />
    case 'i10-1':
      return <I101 />
    case 'f10-2':
      return <F102 />
    case 'i10-2':
      return <I102 />
    case 'f10-3':
      return <F103 />
    case 'f10-4':
      return <F104 />
    case 'f10-5':
      return <F105 />
    default:
      return null
  }
}
