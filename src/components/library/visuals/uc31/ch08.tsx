import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, Toggle } from '@/components/long-form/chart-kit'
import { Plane, PlaneText, Poly } from '@/components/library/viz-kit'
import { Curve, HLine, VLine, sampleFn } from '@/components/library/plot-kit'
import { Axes, Clipped, Dt, Fig, Frame, Key, Marks, NumFld, Panel, PanelGrid, T, decadeTicks, fix, linTicks, sig, type AxisTick, type Pt } from './shared'
import { LogPlot, Shade, hzLabel, mn } from './bode'
import { AdderCircuit, DiffAmpCircuit, InAmpCircuit, LoopDiagram, LoopThumb, NonInvCircuit, OpAmpModel, SingleSupplyCircuit } from './ch08-schematics'
import {
  A_OL,
  F_IN,
  F_OUT,
  LOOP_DEFAULT,
  TANH_DEFAULT,
  VS_TANH,
  cascadedCorner,
  chainPoints,
  closedLoopCorner,
  closedLoopDb,
  closedLoopPoint,
  gainAt,
  loopMagAt,
  loopResult,
  openLoopDb,
  openLoopOut,
  prefixed,
  singleSupplyDb,
  tanhAmp,
  tanhResult,
  vdRange,
  type LoopState,
  type TanhState,
} from './math-ch08'

/** UC31 chapter 8 — feedback and the ideal op-amp (f8-1 … f8-6, i8-1, i8-2). Maths in ./math-ch08. */

const dbTicks = (lo: number, hi: number, step: number): AxisTick[] => {
  const out: AxisTick[] = []
  for (let v = Math.ceil(lo / step) * step; v <= hi + 1e-9; v += step) out.push({ v, label: v === 0 ? '0' : mn(v) })
  return out
}

/* ───────────────────────── f8-1 ───────────────────────── */

function F81() {
  const lin: Pt[] = useMemo(() => sampleFn((v) => openLoopOut(v * 1e-6), -150, 150, 300), [])
  return (
    <Fig
      id="f8-1"
      number="8.1"
      title="The op-amp as a block: a huge differential gain and a linear region only microvolts wide."
      note="Left, the op-amp symbol and its simplest model: a differential input resistance and a voltage source A·v_d behind an output resistance. Right, output against differential input for A = 200,000: the output is linear only between −65 µV and +65 µV and is pinned at a rail everywhere else."
    >
      <PanelGrid>
        <Panel title="Symbol and model">
          <OpAmpModel />
        </Panel>
        <Panel title="Transfer characteristic (A = 200 000)">
          <Plane
            bare
            clip={false}
            equal={false}
            x={[-150, 150]}
            y={[-15, 15]}
            aspect={1}
            maxHeight={360}
            label="Output voltage from minus 15 to plus 15 volts against differential input from minus 150 to plus 150 microvolts for a gain of 200,000. The output is linear from minus 13 volts at minus 65 microvolts to plus 13 volts at plus 65 microvolts, a region 130 microvolts wide, and pinned at plus or minus 13 volts outside it. A 1 millivolt offset would demand 200 volts and leave the output pinned at plus 13 volts."
          >
            <Axes x={[-150, 150]} y={[-15, 15]} xTicks={[-150, -100, -50, 0, 50, 100, 150].map((v) => ({ v, label: mn(v) }))} yTicks={[-15, -10, -5, 0, 5, 10, 15].map((v) => ({ v, label: mn(v) }))} xLabel="v_d (µV)" yLabel="v_out (V)" zeroAxes />
            <Clipped>
              <Shade x={[-65, 65]} y={[-15, 15]} color="var(--lib-c2)" opacity={0.16} />
              <HLine y={13} series="lib-ink" dashed width={1.3} />
              <HLine y={-13} series="lib-ink" dashed width={1.3} />
              <Curve pts={lin} series="lib-c1" width={3.4} />
            </Clipped>
            <Marks pts={[[-65, -13], [65, 13]]} series="lib-c1" r={4} titles={['−65 µV, −13 V', '+65 µV, +13 V']} />
            <PlaneText at={[-150, 13]} anchor="start" offset={[3, -5]}>+13 V</PlaneText>
            <PlaneText at={[150, -13]} anchor="end" offset={[-3, 16]}>−13 V</PlaneText>
            <PlaneText at={[65, 13]} anchor="start" offset={[5, 16]}>+65 µV</PlaneText>
            <PlaneText at={[-65, -13]} anchor="end" offset={[-5, -6]}>−65 µV</PlaneText>
            <PlaneText at={[0, -8]} anchor="middle" series="lib-c2">linear region,</PlaneText>
            <PlaneText at={[0, -8]} anchor="middle" offset={[0, 15]} series="lib-c2">130 µV wide</PlaneText>
            <PlaneText at={[150, 6]} anchor="end" offset={[-2, -4]}>1 mV offset: 200 V demanded,</PlaneText>
            <PlaneText at={[150, 6]} anchor="end" offset={[-2, 12]}>output pinned at +13 V →</PlaneText>
          </Plane>
        </Panel>
      </PanelGrid>
      <p className="mt-2 text-sm text-ink-muted">Supply rails ±15 V (dotted frame edges); saturation levels ±13 V dashed.</p>
    </Fig>
  )
}

/* ───────────────────────── f8-2 ───────────────────────── */

function F82() {
  return (
    <Fig
      id="f8-2"
      number="8.2"
      title="The non-inverting amplifier drawn as a circuit and as a feedback loop."
      note="The same amplifier twice. The divider samples the output and feeds back β·v_out, which is subtracted from the input at the op-amp's input terminals. With β = 0.02 and A = 200,000 the gain is 49.9875, within 0.025 per cent of 1/β = 50."
    >
      <PanelGrid>
        <Panel title="Circuit (Worked example 8.2)">
          <NonInvCircuit />
        </Panel>
        <Panel title="Feedback loop">
          <LoopDiagram />
        </Panel>
      </PanelGrid>
      <div className="mt-3 space-y-0.5 text-sm text-ink">
        <p>v_out = A v_d, v_fb = β v_out, v_in = v_d + v_fb</p>
        <p className="font-semibold">A_v = A / (1 + Aβ)</p>
        <p className="text-ink-muted">β = R1/(R1 + R2) = 0.02, A = 200 000, loop gain Aβ = 4000, A_v = 49.9875</p>
      </div>
    </Fig>
  )
}

/* ───────────────────────── i8-1 ───────────────────────── */

const gainTicks = (): AxisTick[] => [-1, 0, 1, 2, 3, 4].map((n) => ({ v: n, label: n === -1 ? '0.1' : hzLabel(n) }))

function I81() {
  const [s, setS] = useState<LoopState>(LOOP_DEFAULT)
  const set = <K extends keyof LoopState>(k: K) => (v: LoopState[K]) => setS((o) => ({ ...o, [k]: v }))
  const r = loopResult(s)
  const curve = useMemo(() => sampleFn((x) => Math.log10(gainAt(s, 10 ** x)), 1, 6, 200), [s.r1, s.r2, s.config]) // eslint-disable-line react-hooks/exhaustive-deps
  const gAbs = Math.abs(r.gain)
  const idealAbs = Math.abs(r.gIdeal)
  const shadeTo = Math.min(6, Math.log10(10 / r.beta))
  const nonInv = s.config === 'noninv'
  return (
    <Fig
      id="i8-1"
      number="8.3"
      kind="Interactive"
      title="Loop-gain explorer: how much open-loop gain does a closed-loop gain need?"
      note="Set the open-loop gain and the two resistors. The closed-loop gain stays near its ideal value as long as the loop gain Aβ is large; the error is about 1/(Aβ). Compare a gain of 2 with a gain of 1000 as you slide A downwards."
    >
      <ControlGrid>
        <NumFld label="Open-loop gain A" value={s.a} min={10} max={1e6} log logStep={0.01} sigFigs={4} onChange={set('a')} />
        <NumFld label="R1" unit="kΩ" value={s.r1} min={0.1} max={100} step={0.1} onChange={set('r1')} />
        <NumFld label="R2" unit="kΩ" value={s.r2} min={0} max={1000} step={1} onChange={set('r2')} />
        <Toggle label="Configuration" value={s.config} onChange={(v) => set('config')(v as LoopState['config'])} options={[{ value: 'noninv', label: 'Non-inverting' }, { value: 'inv', label: 'Inverting' }]} />
      </ControlGrid>
      <div className="mt-3">
        <ResetButton onClick={() => setS(LOOP_DEFAULT)} />
      </div>
      <PanelGrid>
        <Panel title="|G| against open-loop gain A">
          <Plane
            bare
            clip={false}
            equal={false}
            x={[1, 6]}
            y={[-1, 4.2]}
            aspect={0.85}
            maxHeight={340}
            label={`Closed-loop gain magnitude against open-loop gain A on logarithmic axes, A from 10 to 1,000,000. The ideal gain is ${sig(idealAbs, 4)}; at A ${s.a} the gain is ${r.zeroGain ? '0' : sig(gAbs, 6)}. The region where the loop gain is below 10 is shaded.`}
          >
            <Axes x={[1, 6]} y={[-1, 4.2]} xTicks={decadeTicks(1, 6, (n) => hzLabel(n))} yTicks={gainTicks()} xGrid={[]} xLabel="A" yLabel="|G|" />
            <Clipped>
              {shadeTo > 1 ? <Shade x={[1, shadeTo]} y={[-1, 4.2]} /> : null}
              {idealAbs > 0 ? <HLine y={Math.log10(idealAbs)} series="lib-c2" dashed width={1.8} /> : null}
              <Curve pts={curve} series="lib-c1" width={2.8} />
            </Clipped>
            {gAbs > 0 ? <Marks pts={[[Math.log10(s.a), Math.log10(gAbs)]]} series="lib-c3" r={5.5} titles={[`A = ${s.a}, |G| = ${sig(gAbs, 6)}`]} /> : null}
            {shadeTo > 1.6 ? <PlaneText at={[1, 4.2]} anchor="start" offset={[5, 16]}>loop gain &lt; 10</PlaneText> : null}
          </Plane>
        </Panel>
        <Panel title="Selected circuit">
          <LoopThumb config={s.config} r1={`${s.r1} kΩ`} r2={`${s.r2} kΩ`} />
        </Panel>
      </PanelGrid>
      <Key items={[{ role: 'c1', text: '|G| (A)' }, { role: 'c2', text: 'ideal |G|', dashed: true }, { role: 'c3', text: 'current A' }]} />
      <StatGrid cols={3} className="mt-4">
        <Stat label="β" value={sig(r.beta, 4)} />
        <Stat label="Loop gain Aβ" value={sig(r.loop, 4)} sub={`${fix(r.loopDb, 1)} dB`} />
        <Stat label="Feedback factor 1 + Aβ" value={sig(r.feedbackFactor, 4)} />
        <Stat label="Ideal gain G_id" value={sig(r.gIdeal, 4)} />
        <Stat label="Actual gain G" value={r.zeroGain ? '0' : sig(r.gain, 6)} />
        <Stat label="Error" value={r.errorPct === null ? 'n/a' : `${sig(r.errorPct, 3)} %`} />
        <Stat label="v_d for 1 V out" value={`${sig(r.vdMicro, 3)} µV`} />
        <Stat label="Sensitivity S" value={sig(r.sens, 3)} />
        <Stat label="R_in,cl" value={prefixed(r.rinCl, 'Ω')} sub={nonInv ? 'r_id (1 + Aβ), r_id = 2 MΩ' : 'R1'} />
        <Stat label="R_out,cl" value={prefixed(r.routCl, 'Ω')} sub="r_o / (1 + Aβ), r_o = 75 Ω" />
      </StatGrid>
      <div className="mt-2 space-y-1 text-sm" aria-live="polite">
        {r.follower ? <p className="text-ink">follower: β = 1, G_id = 1</p> : null}
        {r.zeroGain ? <p className="text-accent">gain 0: output held at 0 V; β = 1 (unity-gain stability required)</p> : null}
        {r.loop < 1 ? <p className="text-accent">loop gain below 1: feedback no longer dominates; golden rules do not apply</p> : null}
        {!r.zeroGain && gAbs * 0.1 > 13 ? <p className="text-accent">a 0.1 V input would saturate the output</p> : null}
        <p className="text-ink-muted">Fixed op-amp model: r_id = 2 MΩ, r_o = 75 Ω. The inverting gain uses the same β = R1/(R1 + R2).</p>
      </div>
    </Fig>
  )
}

/* ───────────────────────── f8-3 ───────────────────────── */

function F83() {
  const l1 = chainPoints(1.5, 0, invertingAt(1.5))
  const l2 = chainPoints(0.75, 0, invertingAt(0.75))
  const l3 = chainPoints(3, 3 + (-13 - 3) * (10 / 78), -13)
  return (
    <Fig
      id="f8-3"
      number="8.4"
      title="The inverting amplifier as a lever: node voltage along the resistor chain pivots about the virtual ground."
      note="Voltage at each point of the R_in–R_f chain, plotted against its distance from the input measured in kilohms. The junction is held at 0 V, so each line pivots there and the output swings 6.8 times as far as the input. When the output saturates (dashed), the junction is no longer held and rises above ground."
    >
      <Frame w={250} h={78} maxWidth={420} label="Resistor chain drawn to scale: input v in, R in 10 kilohms, the inverting node at pin 2, R f 68 kilohms, and the output v out; the lengths are proportional to the resistances (10 and 68 kilohms).">
        <ChainStrip />
        <T x={40} y={22} size={12} role="c1">R_in 10 kΩ</T>
        <T x={140} y={22} size={12} role="c2">R_f 68 kΩ</T>
        <T x={2} y={72} anchor="start" size={12}>v_in</T>
        <T x={44} y={72} anchor="start" size={12}>pin 2 (−), 0 V</T>
        <T x={244} y={72} anchor="end" size={12}>v_out</T>
      </Frame>
      <Plane
        bare
        clip={false}
        equal={false}
        x={[0, 78]}
        y={[-14, 4]}
        aspect={0.62}
        maxHeight={400}
        label="Voltage along the resistor chain against resistance from the input end in kilohms, 0 to 78, voltage from minus 14 to plus 4 volts. Line 1, v in 1.5 volts, runs from 1.5 volts through 0 volts at the 10 kilohm junction to minus 10.2 volts at the output, carrying 150 microamperes. Line 2, v in 0.75 volts, runs from 0.75 through 0 to minus 5.1 volts. Line 3, dashed, v in 3 volts with the output stuck at minus 13 volts, runs from 3 volts through 0.949 volts at the junction to minus 13 volts: the pivot has lifted."
      >
        <Axes x={[0, 78]} y={[-14, 4]} xTicks={[0, 10, 20, 30, 40, 50, 60, 70, 78].map((v) => ({ v, label: String(v) }))} yTicks={[-14, -10, -6, -2, 2].map((v) => ({ v, label: mn(v) }))} xLabel="kΩ from the input end" yLabel="V" />
        <Clipped>
          <HLine y={0} series="lib-ink" width={2} dashed={false} />
          <VLine x={10} series="lib-ink" dotted />
          <Curve pts={l3} series="lib-ink" dashed width={2} muted />
          <Curve pts={l2} series="lib-c2" width={2.8} />
          <Curve pts={l1} series="lib-c1" width={2.8} />
        </Clipped>
        <Poly pts={[[10, 0], [8.2, -1.3], [11.8, -1.3]]} series="lib-ink" opacity={1} width={1} />
        <PlaneText at={[10, -1.3]} anchor="start" offset={[8, 16]}>virtual ground</PlaneText>
        <PlaneText at={[0, 1.5]} anchor="start" offset={[4, -4]} series="lib-c1">1.5 V</PlaneText>
        <PlaneText at={[0, 0.75]} anchor="start" offset={[4, 14]} series="lib-c2">0.75 V</PlaneText>
        <PlaneText at={[78, -10.2]} anchor="end" offset={[-4, -6]} series="lib-c1">−10.2 V</PlaneText>
        <PlaneText at={[78, -5.1]} anchor="end" offset={[-4, -6]} series="lib-c2">−5.1 V</PlaneText>
        <PlaneText at={[78, -13]} anchor="end" offset={[-4, 16]}>−13 V (saturated)</PlaneText>
        <PlaneText at={[1, -5]} anchor="start" offset={[0, 0]}>line 1: 150 µA through</PlaneText>
        <PlaneText at={[1, -5]} anchor="start" offset={[0, 14]}>both resistors</PlaneText>
        <PlaneText at={[1, 3]} anchor="start" offset={[4, 4]}>dashed: saturated, golden rules</PlaneText>
        <PlaneText at={[1, 3]} anchor="start" offset={[4, 18]}>fail, pivot lifts to 0.95 V</PlaneText>
      </Plane>
      <Key items={[{ role: 'c1', text: 'v_in = 1.5 V' }, { role: 'c2', text: 'v_in = 0.75 V' }, { role: 'ink', text: 'v_in = 3 V, output stuck at −13 V', dashed: true }]} />
    </Fig>
  )
}

const invertingAt = (vin: number) => (-68 / 10) * vin

/** The to-scale chain strip: 10 kΩ and 68 kΩ drawn with lengths proportional to the resistances. */
function ChainStrip() {
  const x0 = 12
  const xj = 12 + (10 / 78) * 220
  const x1 = 12 + 220
  const zig = (a: number, b: number, n: number) => {
    const pts: string[] = [`${a},40`, `${a + 4},40`]
    const span = b - a - 8
    for (let k = 0; k < n; k++) pts.push(`${(a + 4 + (span * (k + 0.5)) / n).toFixed(1)},${k % 2 === 0 ? 32 : 48}`)
    pts.push(`${b - 4},40`, `${b},40`)
    return pts.join(' ')
  }
  return (
    <g fill="none" strokeWidth={2} strokeLinejoin="round">
      <polyline points={zig(x0, xj, 4)} style={{ stroke: 'var(--lib-c1)' }} />
      <polyline points={zig(xj, x1, 14)} style={{ stroke: 'var(--lib-c2)' }} />
      <Dt at={[xj, 40]} r={3.2} />
    </g>
  )
}

/* ───────────────────────── f8-4 ───────────────────────── */

function F84() {
  return (
    <Fig
      id="f8-4"
      number="8.5"
      title="Three circuits built from the golden rules: the inverting adder, the difference amplifier and the three-op-amp instrumentation amplifier."
      note="Left, an inverting adder: each input current v_k/R_k arrives at the virtual ground and all leave through R_f. Centre, a difference amplifier: with R_3/R_2 = R_f/R_1 only v_2 − v_1 is amplified. Right, an instrumentation amplifier: the current (v_2 − v_1)/R_G flows through both resistors R, so the first stage amplifies the difference by 1 + 2R/R_G and passes the common mode at unity gain."
    >
      <div className="@container">
        <div className="grid grid-cols-1 gap-x-6 gap-y-8 @min-[48rem]:grid-cols-3">
          <Panel title="Inverting adder (Worked example 8.7)">
            <AdderCircuit />
          </Panel>
          <Panel title="Difference amplifier (Worked example 8.8)">
            <DiffAmpCircuit />
          </Panel>
          <Panel title="Instrumentation amplifier (Exercise 12)">
            <InAmpCircuit />
          </Panel>
        </div>
      </div>
    </Fig>
  )
}

/* ───────────────────────── f8-5 ───────────────────────── */

function F85() {
  const lo = 0
  const hi = 5
  const curve = useMemo(() => sampleFn((x) => singleSupplyDb(10 ** x), lo, hi, 300), [])
  const f3 = cascadedCorner(F_IN, F_OUT)
  const pts: [number, number][] = [[1, -15.01], [3.39, 3.37], [10, 14.05], [15.9, 16.79], [16.6, 16.99], [100, 19.89], [1000, 20]]
  return (
    <Fig
      id="f8-5"
      number="8.6"
      title="A single-supply AC-coupled inverting amplifier: DC levels and frequency response."
      note="Top: the amplifier on one 12 V supply, with the resting DC voltage of each node. Bottom: gain against frequency; the input capacitor with R_in and the output capacitor with the load each form a high-pass filter, and together they put the −3 dB point at 16.6 Hz. Above about 100 Hz the gain is the ordinary −R_f/R_in = −10 (20 dB)."
    >
      <SingleSupplyCircuit />
      <div className="mt-4">
        <LogPlot
          x={[lo, hi]}
          y={[-20, 25]}
          yTicks={dbTicks(-20, 25, 10)}
          yLabel="gain (dB)"
          aspect={0.7}
          maxHeight={340}
          label={`Gain magnitude in decibels against frequency from 1 hertz to 100 kilohertz. It rises from ${fix(singleSupplyDb(1), 2)} dB at 1 hertz through ${fix(singleSupplyDb(3.39), 2)} at 3.39 hertz, ${fix(singleSupplyDb(10), 2)} at 10 hertz and ${fix(singleSupplyDb(f3), 2)} at the minus 3 decibel point, ${fix(f3, 1)} hertz, to the 20 decibel midband. The input corner is 15.9 hertz and the output corner 3.39 hertz.`}
        >
          <Clipped>
            <HLine y={20} series="lib-ink" dashed width={1.4} />
            <VLine x={Math.log10(F_OUT)} series="lib-c3" dotted />
            <VLine x={Math.log10(F_IN)} series="lib-c2" dotted />
            <Curve pts={curve} series="lib-c1" width={3} />
          </Clipped>
          <Marks pts={pts.map(([f, d]) => [Math.log10(f), d] as Pt)} series="lib-c1" r={3} titles={pts.map(([f, d]) => `${f} Hz: ${d.toFixed(2)} dB`)} />
          <Marks pts={[[Math.log10(f3), singleSupplyDb(f3)]]} series="lib-c4" r={5} titles={[`−3 dB at ${fix(f3, 1)} Hz`]} />
          <PlaneText at={[Math.log10(F_OUT), -20]} anchor="end" offset={[-4, -6]} series="lib-c3">3.39 Hz</PlaneText>
          <PlaneText at={[Math.log10(F_IN), -20]} anchor="start" offset={[4, -6]} series="lib-c2">15.9 Hz</PlaneText>
          <PlaneText at={[Math.log10(f3), singleSupplyDb(f3)]} anchor="start" offset={[10, 22]}>−3 dB: 16.6 Hz</PlaneText>
          <PlaneText at={[hi, 20]} anchor="end" offset={[-4, -6]}>midband 20 dB</PlaneText>
        </LogPlot>
      </div>
      <Key items={[{ role: 'c1', text: 'gain |H(f)|' }, { role: 'c3', text: 'output corner 3.39 Hz', dashed: true }, { role: 'c2', text: 'input corner 15.9 Hz', dashed: true }, { role: 'ink', text: 'midband 20 dB', dashed: true }]} />
    </Fig>
  )
}

/* ───────────────────────── f8-6 ───────────────────────── */

function F86() {
  const lo = 0
  const hi = 7
  const ol = useMemo(() => sampleFn((x) => openLoopDb(10 ** x), lo, hi, 300), [])
  const g100 = useMemo(() => sampleFn((x) => closedLoopDb(10 ** x, 0.01), lo, hi, 300), [])
  const g10 = useMemo(() => sampleFn((x) => closedLoopDb(10 ** x, 0.1), lo, hi, 300), [])
  const c100 = closedLoopCorner(0.01)
  const c10 = closedLoopCorner(0.1)
  const x50 = Math.log10(50e3)
  const x100 = Math.log10(100)
  const y100 = closedLoopDb(100, 0.01)
  const yOl100 = openLoopDb(100)
  return (
    <Fig
      id="f8-6"
      number="8.7"
      title="Gain against frequency for a single-pole op-amp, open loop and with feedback for gains of 100 and 10."
      note="The open-loop gain falls at 20 dB per decade above 5 Hz. With feedback the gain is flat at 1/β out to the frequency where it meets the open-loop line: 10 kHz for a gain of 100, 100 kHz for a gain of 10. Gain times bandwidth is 1 MHz for every curve."
    >
      <LogPlot
        x={[lo, hi]}
        y={[-10, 110]}
        yTicks={dbTicks(-10, 110, 20)}
        yLabel="gain (dB)"
        aspect={0.85}
        maxHeight={400}
        label={`Gain in decibels against frequency from 1 hertz to 10 megahertz. Open loop: ${fix(openLoopDb(1), 2)} dB at 1 hertz, minus 3 dB at 5 hertz, falling at 20 decibels per decade to 0 dB at 1 megahertz. Closed loop, gain 100: flat at ${fix(closedLoopDb(0, 0.01), 2)} dB to a corner of 10 kilohertz. Closed loop, gain 10: flat at 20 dB to a corner of 100 kilohertz. At 50 kilohertz the gain-100 curve is ${fix(closedLoopDb(50e3, 0.01), 2)} dB and the gain-10 curve ${fix(closedLoopDb(50e3, 0.1), 2)} dB.`}
      >
        <Clipped>
          <VLine x={x50} series="lib-ink" dotted />
          <Poly pts={[[x100 - 0.05, y100], [x100 + 0.05, y100], [x100 + 0.05, yOl100], [x100 - 0.05, yOl100]]} series="lib-c4" opacity={0.4} width={0} />
          <Curve pts={ol} series="lib-c1" width={2.8} />
          <Curve pts={g100} series="lib-c2" width={2.8} />
          <Curve pts={g10} series="lib-c3" width={2.8} />
        </Clipped>
        <Marks pts={[[Math.log10(c100), closedLoopDb(c100, 0.01)]]} series="lib-c2" r={4.5} titles={['gain 100: corner 10.0 kHz']} />
        <Marks pts={[[Math.log10(c10), closedLoopDb(c10, 0.1)]]} series="lib-c3" r={4.5} titles={['gain 10: corner 100 kHz']} />
        <Marks pts={[[x50, closedLoopDb(50e3, 0.01)]]} series="lib-c2" r={3.5} titles={['50 kHz: 19.6 (25.85 dB)']} />
        <Marks pts={[[x50, closedLoopDb(50e3, 0.1)]]} series="lib-c3" r={3.5} titles={['50 kHz: 8.94 (19.03 dB)']} />
        <PlaneText at={[Math.log10(c100), closedLoopDb(c100, 0.01)]} anchor="end" offset={[-8, -10]} series="lib-c2">10 kHz</PlaneText>
        <PlaneText at={[Math.log10(c10), closedLoopDb(c10, 0.1)]} anchor="start" offset={[8, -10]} series="lib-c3">100 kHz</PlaneText>
        <PlaneText at={[x50, closedLoopDb(50e3, 0.01)]} anchor="start" offset={[8, -6]}>19.6 (25.85 dB)</PlaneText>
        <PlaneText at={[x50, closedLoopDb(50e3, 0.1)]} anchor="end" offset={[-6, 18]}>8.94 (19.03 dB)</PlaneText>
        <PlaneText at={[x100, (y100 + yOl100) / 2]} anchor="start" offset={[10, 4]} series="lib-c4">loop gain</PlaneText>
        <PlaneText at={[0.1, 100]} anchor="start" offset={[0, -6]} series="lib-c1">open loop</PlaneText>
        <PlaneText at={[x50, -10]} anchor="middle" offset={[0, -6]} >50 kHz</PlaneText>
      </LogPlot>
      <Key items={[{ role: 'c1', text: 'open loop, 200 000 / √(1 + (f/5)²)' }, { role: 'c2', text: 'gain 100 (β = 0.01)' }, { role: 'c3', text: 'gain 10 (β = 0.1)' }, { role: 'c4', text: 'gap at 100 Hz = loop gain ≈ 40 dB' }]} />
      <p className="mt-1 text-sm text-ink-muted">At 100 Hz |Aβ| = {fix(loopMagAt(100, 0.01), 1)} (about 40 dB); {fix(A_OL * 0.01, 0)} at DC.</p>
    </Fig>
  )
}

/* ───────────────────────── i8-2 ───────────────────────── */

/** Unit for a voltage span: volts, millivolts or microvolts. */
function unitFor(span: number): { k: number; unit: string } {
  if (span >= 1) return { k: 1, unit: 'V' }
  if (span >= 1e-3) return { k: 1e3, unit: 'mV' }
  return { k: 1e6, unit: 'µV' }
}

function I82() {
  const [s, setS] = useState<TanhState>(TANH_DEFAULT)
  const set = <K extends keyof TanhState>(k: K) => (v: TanhState[K]) => setS((o) => ({ ...o, [k]: v }))
  const r = tanhResult(s)
  const vmax = vdRange(s.a0)
  const vinMax = 1.2 * (vmax + r.beta * 0.995 * VS_TANH)
  const uL = unitFor(vmax)
  const uR = unitFor(vinMax)
  const open = useMemo(() => sampleFn((x) => tanhAmp(x / uL.k, s.a0), -vmax * uL.k, vmax * uL.k, 240), [s.a0, vmax, uL.k])
  const closed = useMemo(() => {
    const pts: Pt[] = []
    for (let i = 0; i <= 240; i++) {
      const vd = -vmax + (2 * vmax * i) / 240
      const [vi, vo] = closedLoopPoint(vd, s.a0, r.beta)
      pts.push([vi * uR.k, vo])
    }
    return pts
  }, [s.a0, r.beta, vmax, uR.k])
  const xl = vmax * uL.k
  const xr = vinMax * uR.k
  const vdm = r.vdMarker * uL.k
  const vim = r.vin * uR.k
  const tanOpen: Pt[] = [[-xl, s.vo + r.ainc * (-xl - vdm) / uL.k], [xl, s.vo + r.ainc * (xl - vdm) / uL.k]]
  const tanClosed: Pt[] = [[-xr, s.vo + r.ginc * (-xr - vim) / uR.k], [xr, s.vo + r.ginc * (xr - vim) / uR.k]]
  const ideal: Pt[] = [[-xr, (r.g0 * -xr) / uR.k], [xr, (r.g0 * xr) / uR.k]]
  const xt = (x: number): AxisTick[] => linTicks(-x, x, 5, (v) => String(Number(v.toPrecision(3))).replace('-', '−'))
  return (
    <Fig
      id="i8-2"
      number="8.8"
      kind="Interactive"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="Feedback straightens a curved amplifier: open-loop and closed-loop transfer curves of a saturating amplifier."
      note="A smooth saturating amplifier with small-signal gain A₀, alone (left) and inside a loop with feedback fraction β (right). At the marked output level the open-loop slope has collapsed, while the closed-loop slope is still close to its small-signal value; the improvement is the feedback factor. The tanh model is an author-chosen illustration."
    >
      <ControlGrid>
        <NumFld label="Small-signal gain A₀" value={s.a0} min={10} max={1e5} log sigFigs={4} onChange={set('a0')} />
        <NumFld label="Target gain G_t = 1/β" value={s.gt} min={1} max={100} step={0.1} onChange={set('gt')} />
        <NumFld label="Output level V_o" unit="V" value={s.vo} min={0} max={12.9} step={0.1} onChange={set('vo')} />
      </ControlGrid>
      <div className="mt-3">
        <ResetButton onClick={() => setS(TANH_DEFAULT)} />
      </div>
      <PanelGrid>
        <Panel title="Open loop: v_out against v_d">
          <Plane
            bare
            clip={false}
            equal={false}
            x={[-xl, xl]}
            y={[-14, 14]}
            aspect={0.95}
            maxHeight={340}
            label={`Open-loop transfer curve of a saturating amplifier with small-signal gain ${s.a0}: output against differential input, saturating at plus and minus 13 volts. At the marked output level ${s.vo} volts the tangent slope is ${sig(r.ainc, 4)}, which is ${sig(r.openDev, 4)} per cent from the small-signal gain.`}
          >
            <Axes x={[-xl, xl]} y={[-14, 14]} xTicks={xt(xl)} yTicks={[-14, -7, 0, 7, 14].map((v) => ({ v, label: mn(v) }))} xLabel={`v_d (${uL.unit})`} yLabel="v_out (V)" zeroAxes />
            <Clipped>
              <HLine y={s.vo} series="lib-ink" dotted />
              <Curve pts={tanOpen} series="lib-c3" width={2} />
              <Curve pts={open} series="lib-c1" width={2.8} />
            </Clipped>
            <Marks pts={[[vdm, s.vo]]} series="lib-c3" r={5} titles={[`v_out = ${s.vo} V, slope ${sig(r.ainc, 4)}`]} />
          </Plane>
        </Panel>
        <Panel title="Closed loop: v_out against v_in">
          <Plane
            bare
            clip={false}
            equal={false}
            x={[-xr, xr]}
            y={[-14, 14]}
            aspect={0.95}
            maxHeight={340}
            label={`Closed-loop transfer curve with feedback fraction ${sig(r.beta, 3)}: output against input, with the ideal straight line of slope ${sig(r.g0, 6)} dashed. At the marked output level the tangent slope is ${sig(r.ginc, 5)}, ${sig(r.closedDev, 3)} per cent from the small-signal closed-loop gain.`}
          >
            <Axes x={[-xr, xr]} y={[-14, 14]} xTicks={xt(xr)} yTicks={[-14, -7, 0, 7, 14].map((v) => ({ v, label: mn(v) }))} xLabel={`v_in (${uR.unit})`} yLabel="v_out (V)" zeroAxes />
            <Clipped>
              <HLine y={s.vo} series="lib-ink" dotted />
              <Curve pts={ideal} series="lib-ink" dashed width={1.6} muted />
              <Curve pts={tanClosed} series="lib-c3" width={2} />
              <Curve pts={closed} series="lib-c2" width={2.8} />
            </Clipped>
            <Marks pts={[[vim, s.vo]]} series="lib-c3" r={5} titles={[`v_out = ${s.vo} V, slope ${sig(r.ginc, 5)}`]} />
          </Plane>
        </Panel>
      </PanelGrid>
      <Key items={[{ role: 'c1', text: 'open-loop curve' }, { role: 'c2', text: 'closed-loop curve' }, { role: 'ink', text: 'ideal line v_out = G₀ v_in', dashed: true }, { role: 'c3', text: 'tangent at the marked output level' }]} />
      <StatGrid cols={3} className="mt-4">
        <Stat label="A_inc" value={sig(r.ainc, 4)} />
        <Stat label="Open-loop slope deviation" value={`${sig(r.openDev, 4)} %`} />
        <Stat label="G₀" value={sig(r.g0, 6)} />
        <Stat label="G_inc" value={sig(r.ginc, 5)} />
        <Stat label="Closed-loop slope deviation" value={`${sig(r.closedDev, 3)} %`} />
        <Stat label="Feedback factor 1 + βA₀" value={sig(r.ff, 4)} />
        <Stat label="Input for V_o (closed loop)" value={`${sig(r.vin, 4)} V`} />
      </StatGrid>
      <div className="mt-2 space-y-1 text-sm" aria-live="polite">
        {r.exceeds ? <p className="text-accent">requested gain exceeds open-loop gain: loop gain below 1</p> : null}
        {r.nearSat ? <p className="text-accent">output near saturation</p> : null}
        {s.gt === 1 ? <p className="text-ink-muted">G_t = 1: the ideal line is the follower line v_out = v_in (slope G₀ = {sig(r.g0, 6)} for finite A₀).</p> : null}
        <p className="text-ink-muted">Model: v_out = 13 V · tanh(A₀ v_d / 13 V); A_inc = A₀ (1 − (V_o/13)²); v_in = v_d + β v_out.</p>
      </div>
    </Fig>
  )
}

export function Ch08Visual({ id }: { id: string }) {
  switch (id) {
    case 'f8-1':
      return <F81 />
    case 'f8-2':
      return <F82 />
    case 'i8-1':
      return <I81 />
    case 'f8-3':
      return <F83 />
    case 'f8-4':
      return <F84 />
    case 'f8-5':
      return <F85 />
    case 'f8-6':
      return <F86 />
    case 'i8-2':
      return <I82 />
    default:
      return null
  }
}
