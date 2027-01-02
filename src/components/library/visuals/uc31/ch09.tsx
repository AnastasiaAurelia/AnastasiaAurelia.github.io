import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid } from '@/components/long-form/chart-kit'
import { Plane, PlaneText, Poly } from '@/components/library/viz-kit'
import { Curve, HLine, VLine, joinPieces, sampleFn } from '@/components/library/plot-kit'
import { Axes, Clipped, Fig, Frame, Key, Marks, NumFld, Panel, PanelGrid, T, Arr, fix, linTicks, sig, type AxisTick, type Pt } from './shared'
import { LogPlot, Shade, mn } from './bode'
import { CurrentSourceCircuit, RcOpAmp } from './ch09-schematics'
import {
  DIFF,
  IDEAL_PRODUCT,
  HPF,
  LOSSY,
  LP,
  ODD_HARMONICS,
  OMEGA1_RIN_C,
  SOURCE_DEFAULT,
  VEC_MIN,
  cascadeMag,
  cascadePeak,
  diffAsyDb,
  diffLead,
  diffMag,
  fHI,
  fLO,
  hpMag,
  icAgainstRl,
  icFromVin,
  idealIntegratorMag,
  idealTriangle,
  idealTrianglePeak,
  ieIdeal,
  integratorErrorPct,
  integratorStatus,
  lossyAsyDb,
  lossyLag,
  lossyMag,
  lossySquare,
  lossySquarePeak,
  lpMag,
  sourceResult,
  squareAmp,
  squareRelDb,
  triangleAmp,
  triangleRelDb,
  type SourceState,
} from './math-ch09'

/** UC31 chapter 9 — linear op-amp circuits and active filters (f9-1 … f9-5, i9-1, i9-2). Maths in ./math-ch09. */

const db = (x: number) => 20 * Math.log10(x)
const L = Math.log10

const dbTicks = (lo: number, hi: number, step: number): AxisTick[] => {
  const out: AxisTick[] = []
  for (let v = Math.ceil(lo / step) * step; v <= hi + 1e-9; v += step) out.push({ v, label: v === 0 ? '0' : mn(v) })
  return out
}

/* ───────────────────────── f9-1 ───────────────────────── */

function Spectrum({ kind }: { kind: 'square' | 'triangle' }) {
  const sq = kind === 'square'
  const rel = sq ? squareRelDb : triangleRelDb
  const role = sq ? 'lib-c1' : 'lib-c2'
  const wave: Pt[] = sq
    ? [[0, 1], [0.5, 1], [0.5, -1], [1, -1]]
    : [[0, 2.5], [0.5, -2.5], [1, 2.5]]
  const amp = (n: number) => (sq ? squareAmp(n) : triangleAmp(n, OMEGA1_RIN_C))
  const top = sq ? 1.4 : 3.2
  return (
    <div className="space-y-3">
      <Plane
        bare
        clip={false}
        equal={false}
        x={[0, 1]}
        y={[-top, top]}
        aspect={0.5}
        maxHeight={170}
        label={sq ? 'One period of the square wave of amplitude 1 volt.' : 'One period of the inverted triangle wave of peak 2.5 volts (Rin C equals 100 microseconds, T equals 1 millisecond).'}
      >
        <Axes x={[0, 1]} y={[-top, top]} xTicks={[0, 0.5, 1].map((v) => ({ v, label: String(v) }))} yTicks={[-top, 0, top].map((v) => ({ v, label: v === 0 ? '0' : mn(Number(v.toFixed(1))) }))} xLabel="t / T" yLabel="V" />
        <Clipped>
          <Curve pts={wave} series={role} width={2.6} />
        </Clipped>
      </Plane>
      <Plane
        bare
        clip={false}
        equal={false}
        x={[0, 20]}
        y={[-60, 0]}
        aspect={0.75}
        maxHeight={260}
        label={`Bar chart of the odd harmonics n equals 1, 3 to 19 of the ${kind} wave, amplitude relative to its own fundamental in decibels from minus 60 to 0: ${ODD_HARMONICS.map((n) => `n ${n}: ${fix(rel(n), 2)} dB`).join(', ')}.`}
      >
        <Axes x={[0, 20]} y={[-60, 0]} xTicks={ODD_HARMONICS.filter((n) => n === 1 || n % 4 === 3).map((n) => ({ v: n, label: String(n) }))} yTicks={dbTicks(-60, 0, 20)} xGrid={[]} xLabel="harmonic n" yLabel="dB" />
        {ODD_HARMONICS.map((n) => (
          <Poly key={n} pts={[[n - 0.7, -60], [n + 0.7, -60], [n + 0.7, rel(n)], [n - 0.7, rel(n)]]} series={role} opacity={0.85} width={1} />
        ))}
        <PlaneText at={[3, rel(3)]} anchor="start" offset={[10, -4]} series={role}>{`${fix(rel(3), 1)} dB`}</PlaneText>
      </Plane>
      <p className="text-sm text-ink-muted">
        {sq
          ? `Series: 4/(πn): ${fix(amp(1), 3)}, ${fix(amp(3), 4)}, ${fix(amp(5), 4)} … V.`
          : `Series: (4/(πn)) / (nω₁R_inC): fundamental ${fix(amp(1), 3)} V, third harmonic ${fix(amp(3), 4)} V.`}
      </p>
    </div>
  )
}

function F91() {
  return (
    <Fig
      id="f9-1"
      number="9.1"
      title="An integrator turns harmonic amplitudes that fall as 1/n into amplitudes that fall as 1/n squared."
      note="Harmonic amplitudes are relative to each wave's own fundamental. The integrator multiplies harmonic n by 1/(n ω₁ R_in C), which is the extra factor 1/n that turns a square wave into a triangle."
    >
      <PanelGrid>
        <Panel title="Square wave: 1/n">
          <Spectrum kind="square" />
        </Panel>
        <Panel title="Triangle wave (integrator output): 1/n²">
          <Spectrum kind="triangle" />
        </Panel>
      </PanelGrid>
      <div className="mt-4">
        <Frame w={250} h={86} maxWidth={360} label="Two arrows between the charts: from the square wave to the triangle wave, divide the n-th harmonic by n (integrator); from the triangle wave back to the square wave, multiply by n (differentiator).">
          <Arr from={[14, 24]} to={[236, 24]} role="c1" head={8} w={2.4} />
          <T x={125} y={16} size={12}>divide n-th harmonic by n (integrator)</T>
          <Arr from={[236, 62]} to={[14, 62]} role="c2" head={8} w={2.4} />
          <T x={125} y={80} size={12}>multiply by n (differentiator)</T>
        </Frame>
      </div>
      <Key items={[{ role: 'c1', text: 'square wave, relative amplitude 1/n' }, { role: 'c2', text: 'triangle wave, relative amplitude 1/n²' }]} />
    </Fig>
  )
}

/* ───────────────────────── f9-2 ───────────────────────── */

function IntegratorPanel() {
  const { rin, rf, c } = LOSSY
  const fh = fHI(rf, c)
  const lo = 1
  const hi = 5
  const mag = useMemo(() => sampleFn((x) => db(lossyMag(10 ** x, rin, rf, c)), lo, hi, 300), [rin, rf, c])
  const asy = useMemo(() => sampleFn((x) => lossyAsyDb(10 ** x, rin, rf, c), lo, hi, 300), [rin, rf, c])
  const ph = useMemo(() => sampleFn((x) => -lossyLag(10 ** x, rf, c), lo, hi, 300), [rf, c])
  const pts = [fh, 10 * fh, 1e4]
  return (
    <div className="space-y-4">
      <RcOpAmp kind="integrator" />
      <LogPlot
        x={[lo, hi]}
        y={[-40, 30]}
        yTicks={dbTicks(-40, 30, 10)}
        yLabel="dB"
        label={`Lossy integrator magnitude in decibels against frequency from 10 hertz to 100 kilohertz, with dashed asymptotes: flat at 20 dB up to f HI equal to ${fix(fh, 1)} hertz, then falling 20 decibels per decade. Marked points: ${fix(db(lossyMag(fh, rin, rf, c)), 2)} dB at f HI, ${fix(db(lossyMag(10 * fh, rin, rf, c)), 2)} dB at 10 f HI and ${fix(db(lossyMag(1e4, rin, rf, c)), 2)} dB at 10 kilohertz. The band from 10 f HI upward is where the circuit integrates.`}
      >
        <Clipped>
          <Shade x={[L(10 * fh), hi]} y={[-40, 30]} color="var(--lib-c3)" opacity={0.2} />
          <VLine x={L(fh)} series="lib-ink" dotted />
          <Curve pts={asy} muted dashed width={1.6} />
          <Curve pts={mag} series="lib-c1" width={2.8} />
        </Clipped>
        <Marks pts={pts.map((f) => [L(f), db(lossyMag(f, rin, rf, c))] as Pt)} series="lib-c1" r={3.8} titles={pts.map((f) => `${fix(f, 1)} Hz: ${fix(db(lossyMag(f, rin, rf, c)), 2)} dB`)} />
        <PlaneText at={[L(fh), 30]} anchor="start" offset={[5, 16]}>f_HI = 482 Hz</PlaneText>
        <PlaneText at={[hi, -10]} anchor="end" offset={[-4, -6]} series="lib-c3">integrates</PlaneText>
        <PlaneText at={[hi, -24]} anchor="end" offset={[-4, 0]}>−20 dB/decade</PlaneText>
      </LogPlot>
      <LogPlot
        x={[lo, hi]}
        y={[-100, 0]}
        yTicks={[-100, -80, -60, -40, -20, 0].map((v) => ({ v, label: v === 0 ? '0' : mn(v) }))}
        yLabel="degrees"
        label={`Lossy integrator phase lag in degrees against frequency, 0 to minus 90 degrees (inversion ignored): minus 45.00 at f HI, ${fix(-lossyLag(10 * fh, rf, c), 2)} at 10 f HI and ${fix(-lossyLag(1e4, rf, c), 2)} at 10 kilohertz.`}
      >
        <Clipped>
          <Shade x={[L(10 * fh), hi]} y={[-100, 0]} color="var(--lib-c3)" opacity={0.2} />
          <VLine x={L(fh)} series="lib-ink" dotted />
          <Curve pts={ph} series="lib-c2" width={2.8} />
        </Clipped>
        <Marks pts={pts.map((f) => [L(f), -lossyLag(f, rf, c)] as Pt)} series="lib-c2" r={3.8} titles={pts.map((f) => `${fix(f, 1)} Hz: ${fix(-lossyLag(f, rf, c), 2)}°`)} />
      </LogPlot>
    </div>
  )
}

function DifferentiatorPanel() {
  const { rin, rf, c } = DIFF
  const fl = fLO(rin, c)
  const lo = 2
  const hi = 6
  const mag = useMemo(() => sampleFn((x) => db(diffMag(10 ** x, rin, rf, c)), lo, hi, 300), [rin, rf, c])
  const asy = useMemo(() => sampleFn((x) => diffAsyDb(10 ** x, rin, rf, c), lo, hi, 300), [rin, rf, c])
  const ph = useMemo(() => sampleFn((x) => diffLead(10 ** x, rin, c), lo, hi, 300), [rin, c])
  const pts = [fl / 10, fl]
  return (
    <div className="space-y-4">
      <RcOpAmp kind="differentiator" />
      <LogPlot
        x={[lo, hi]}
        y={[-40, 30]}
        yTicks={dbTicks(-40, 30, 10)}
        yLabel="dB"
        label={`Practical differentiator magnitude in decibels against frequency from 100 hertz to 1 megahertz, with dashed asymptotes rising 20 decibels per decade up to f LO equal to ${fix(fl, 0)} hertz and then flat at 21.58 dB. Marked points: ${fix(db(diffMag(fl / 10, rin, rf, c)), 2)} dB at f LO over 10 and ${fix(db(diffMag(fl, rin, rf, c)), 2)} dB at f LO. The band below f LO over 10 is where the circuit differentiates.`}
      >
        <Clipped>
          <Shade x={[lo, L(fl / 10)]} y={[-40, 30]} color="var(--lib-c3)" opacity={0.2} />
          <VLine x={L(fl)} series="lib-ink" dotted />
          <Curve pts={asy} muted dashed width={1.6} />
          <Curve pts={mag} series="lib-c1" width={2.8} />
        </Clipped>
        <Marks pts={pts.map((f) => [L(f), db(diffMag(f, rin, rf, c))] as Pt)} series="lib-c1" r={3.8} titles={pts.map((f) => `${fix(f, 1)} Hz: ${fix(db(diffMag(f, rin, rf, c)), 2)} dB`)} />
        <PlaneText at={[L(fl), -40]} anchor="start" offset={[5, -6]}>f_LO = 15.9 kHz</PlaneText>
        <PlaneText at={[lo, 20]} anchor="start" offset={[4, 0]} series="lib-c3">differentiates</PlaneText>
        <PlaneText at={[lo, -10]} anchor="start" offset={[4, 0]}>+20 dB/decade</PlaneText>
      </LogPlot>
      <LogPlot
        x={[lo, hi]}
        y={[0, 100]}
        yTicks={[0, 20, 40, 60, 80, 100].map((v) => ({ v, label: String(v) }))}
        yLabel="degrees"
        label={`Practical differentiator phase lead in degrees against frequency, from plus 90 degrees down to 0: ${fix(diffLead(fl / 10, rin, c), 2)} at f LO over 10 and plus 45.00 at f LO.`}
      >
        <Clipped>
          <Shade x={[lo, L(fl / 10)]} y={[0, 100]} color="var(--lib-c3)" opacity={0.2} />
          <VLine x={L(fl)} series="lib-ink" dotted />
          <Curve pts={ph} series="lib-c2" width={2.8} />
        </Clipped>
        <Marks pts={pts.map((f) => [L(f), diffLead(f, rin, c)] as Pt)} series="lib-c2" r={3.8} titles={pts.map((f) => `${fix(f, 1)} Hz: +${fix(diffLead(f, rin, c), 2)}°`)} />
      </LogPlot>
    </div>
  )
}

function F92() {
  return (
    <Fig
      id="f9-2"
      number="9.2"
      title="The lossy integrator and the practical differentiator are mirror-image first-order filters, and each does calculus only a decade beyond its corner."
      note="Each panel shows magnitude and phase against log frequency. The shaded band is where the circuit is within 0.5 percent of an ideal integrator or differentiator. The corner frequencies are fixed by Rf C and Rin C respectively."
    >
      <PanelGrid>
        <Panel title="Lossy integrator (R_in 330 Ω, R_f 3300 Ω, C 100 nF, R3 300 Ω)">
          <IntegratorPanel />
        </Panel>
        <Panel title="Practical differentiator (R_in 1 kΩ, C 10 nF, R_f 12 kΩ, R3 12 kΩ)">
          <DifferentiatorPanel />
        </Panel>
      </PanelGrid>
      <Key items={[{ role: 'c1', text: 'magnitude, exact' }, { role: 'muted', text: 'straight-line asymptotes', dashed: true }, { role: 'c2', text: 'phase (lag for the integrator, lead for the differentiator)' }, { role: 'c3', text: 'shaded: integrates / differentiates' }]} />
    </Fig>
  )
}

/* ───────────────────────── f9-3 ───────────────────────── */

const F93_CASES = [
  { k: 0.25, title: 'k = 0.25: amplifier', range: 12 },
  { k: 1, title: 'k = 1: neither', range: 12 },
  { k: 10, title: 'k = 10: integrator', range: 2 },
] as const

function F93() {
  const K = 10
  const input: Pt[] = [[0, 1], [0.5, 1], [0.5, -1], [1, -1]]
  return (
    <Fig
      id="f9-3"
      number="9.3"
      title="A lossy integrator gives a flat-topped wave, a rounded wave or a true triangle depending on how many corner frequencies fit in the signal frequency."
      note="k is the signal frequency divided by f_HI. The output is always the steady-state cycle. The ideal triangle has peak Kπ/(2k), and the real wave approaches it as k grows."
    >
      <div className="space-y-5">
        {F93_CASES.map((cs) => {
          const out = sampleFn((u) => lossySquare(u, cs.k, K), 0, 1, 400)
          const peak = lossySquarePeak(cs.k, K)
          const ideal: Pt[] = [[0, idealTriangle(0, cs.k, K)], [0.5, idealTriangle(0.5, cs.k, K)], [1, idealTriangle(1, cs.k, K)]]
          const third = cs.k === 10
          return (
            <Panel key={cs.k} title={`${cs.title}${third ? ' (different scale)' : ''}`}>
              <Plane
                bare
                clip={false}
                equal={false}
                x={[0, 1]}
                y={[-cs.range, cs.range]}
                aspect={0.42}
                maxHeight={220}
                label={`Steady-state output of the lossy integrator with DC gain 10 for a plus and minus 1 volt square wave, k equal to ${cs.k}: peak ${fix(peak, peak < 2 ? 3 : 2)} volts.${third ? ` The ideal integrator triangle of peak ${fix(idealTrianglePeak(cs.k, K), 3)} volts is dashed. Note the different vertical scale, plus and minus 2 volts.` : ''}`}
              >
                <Axes x={[0, 1]} y={[-cs.range, cs.range]} xTicks={[0, 0.25, 0.5, 0.75, 1].map((v) => ({ v, label: String(v) }))} yTicks={linTicks(-cs.range, cs.range, 4)} xLabel="t / T" yLabel="V" />
                <Clipped>
                  <HLine y={0} series="lib-ink" dotted />
                  <Curve pts={input} muted width={1.4} opacity={0.7} />
                  {third ? <Curve pts={ideal} series="lib-c2" dashed width={2} /> : null}
                  <Curve pts={out} series="lib-c1" width={2.8} />
                </Clipped>
                <PlaneText at={[0, peak]} anchor="start" offset={[6, cs.k === 10 ? -6 : 14]} series="lib-c1">{`peak ${fix(peak, peak < 2 ? 3 : 2)} V`}</PlaneText>
                {third ? <PlaneText at={[1, 0]} anchor="end" offset={[-4, -6]} series="lib-c2">{`ideal peak ${fix(idealTrianglePeak(cs.k, K), 3)} V`}</PlaneText> : null}
              </Plane>
            </Panel>
          )
        })}
      </div>
      <Key items={[{ role: 'c1', text: 'output of the lossy integrator' }, { role: 'muted', text: 'input ±1 V square wave (thin)' }, { role: 'c2', text: 'ideal integrator triangle (last panel)', dashed: true }]} />
    </Fig>
  )
}

/* ───────────────────────── i9-1 ───────────────────────── */

interface IntState {
  rin: number
  rf: number
  /** nF */
  cNf: number
  f: number
}
const INT_DEFAULT: IntState = { rin: 330, rf: 3300, cNf: 100, f: 1e4 }

function I91() {
  const [s, setS] = useState<IntState>(INT_DEFAULT)
  const set = <K extends keyof IntState>(k: K) => (v: IntState[K]) => setS((o) => ({ ...o, [k]: v }))
  const c = s.cNf * 1e-9
  const fh = fHI(s.rf, c)
  const k = s.f / fh
  const K = s.rf / s.rin
  const mag = lossyMag(s.f, s.rin, s.rf, c)
  const lag = lossyLag(s.f, s.rf, c)
  const ideal = idealIntegratorMag(s.f, s.rin, c)
  const err = integratorErrorPct(k)
  const status = integratorStatus(k)
  const lo = 0
  const hi = 6
  const magC = useMemo(() => sampleFn((x) => db(lossyMag(10 ** x, s.rin, s.rf, c)), lo, hi, 300), [s.rin, s.rf, c])
  const asy = useMemo(() => sampleFn((x) => lossyAsyDb(10 ** x, s.rin, s.rf, c), lo, hi, 300), [s.rin, s.rf, c])
  const idealC = useMemo(() => sampleFn((x) => db(idealIntegratorMag(10 ** x, s.rin, c)), lo, hi, 2), [s.rin, c])
  const lagC = useMemo(() => sampleFn((x) => lossyLag(10 ** x, s.rf, c), lo, hi, 300), [s.rf, c])
  const peak = lossySquarePeak(k, K)
  const yT = Math.max(peak, 1) * 1.15
  const showIn = peak >= 0.1
  const yR = showIn ? yT : peak * 1.2
  const wave = useMemo(() => sampleFn((u) => lossySquare(u, k, K), 0, 2, 600), [k, K])
  const input: Pt[] = [[0, 1], [0.5, 1], [0.5, -1], [1, -1], [1, 1], [1.5, 1], [1.5, -1], [2, -1]]
  const statusText =
    status === 'integrating'
      ? 'Integrating: lag at least 85 degrees'
      : status === 'amplifier'
        ? 'Amplifier region: gain is about Rf/Rin'
        : 'Not integrating: move the test frequency above 10 f_HI or reduce Rf C'
  return (
    <Fig
      id="i9-1"
      number="9.4"
      kind="Interactive"
      title="Design a lossy integrator and see whether it really integrates at your test frequency."
      note="The dashed lines are the straight-line asymptotes. The test frequency is shown with a vertical marker. Changing Rf C moves the corner, and changing Rin C moves the ideal-integrator line."
    >
      <ControlGrid>
        <NumFld label="R_in" unit="Ω" value={s.rin} min={10} max={1e5} log logStep={0.02} invalidMessage="enter a positive value" onChange={set('rin')} />
        <NumFld label="R_f" unit="Ω" value={s.rf} min={100} max={1e7} log logStep={0.02} invalidMessage="enter a positive value" onChange={set('rf')} />
        <NumFld label="C" unit="nF" value={s.cNf} min={1} max={1e4} log logStep={0.02} invalidMessage="enter a positive value" onChange={set('cNf')} />
        <NumFld label="Test frequency" unit="Hz" value={s.f} min={1} max={1e6} log logStep={0.02} invalidMessage="enter a positive value" onChange={set('f')} />
      </ControlGrid>
      <div className="mt-3">
        <ResetButton onClick={() => setS(INT_DEFAULT)} />
      </div>
      <PanelGrid>
        <Panel title="Magnitude">
          <LogPlot
            x={[lo, hi]}
            y={[-60, 40]}
            yTicks={dbTicks(-60, 40, 20)}
            yLabel="dB"
            aspect={0.8}
            label={`Magnitude in decibels against frequency from 1 hertz to 1 megahertz. The corner f HI is ${fix(fh, 1)} hertz and the DC gain is ${fix(db(K), 2)} dB. At the test frequency ${fix(s.f, 1)} hertz the magnitude is ${fix(db(mag), 2)} dB; the ideal integrator there is ${fix(db(ideal), 2)} dB.`}
          >
            <Clipped>
              <VLine x={L(10 * fh)} series="lib-ink" dotted />
              <VLine x={L(s.f)} series="lib-c3" width={1.8} dashed={false} />
              <Curve pts={asy} muted dashed width={1.6} />
              <Curve pts={idealC} series="lib-c4" dashed width={1.4} />
              <Curve pts={magC} series="lib-c1" width={2.8} />
            </Clipped>
            <Marks pts={[[L(s.f), db(mag)]]} series="lib-c3" r={5} titles={[`${fix(s.f, 1)} Hz: ${fix(db(mag), 2)} dB`]} />
          </LogPlot>
        </Panel>
        <Panel title="Phase lag">
          <LogPlot
            x={[lo, hi]}
            y={[0, 90]}
            yTicks={[0, 30, 60, 90].map((v) => ({ v, label: String(v) }))}
            yLabel="degrees"
            aspect={0.8}
            label={`Phase lag arctan k in degrees against frequency, 0 to 90. At the test frequency the lag is ${fix(lag, 2)} degrees.`}
          >
            <Clipped>
              <HLine y={85} series="lib-ink" dotted />
              <VLine x={L(10 * fh)} series="lib-ink" dotted />
              <VLine x={L(s.f)} series="lib-c3" width={1.8} dashed={false} />
              <Curve pts={lagC} series="lib-c2" width={2.8} />
            </Clipped>
            <Marks pts={[[L(s.f), lag]]} series="lib-c3" r={5} titles={[`lag ${fix(lag, 2)}°`]} />
          </LogPlot>
        </Panel>
      </PanelGrid>
      <div className="mt-3">
        <Panel title="Output for a ±1 V square wave at the test frequency (two periods)">
          <Plane
            bare
            clip={false}
            equal={false}
            x={[0, 2]}
            y={[-yR, yR]}
            aspect={0.4}
            maxHeight={240}
            label={`Two periods of the steady-state output for a plus and minus 1 volt square wave at ${fix(s.f, 1)} hertz, k equal to ${sig(k, 4)}: peak ${sig(peak, 4)} volts.${showIn ? '' : ' The input is off scale at this amplitude.'}`}
          >
            <Axes x={[0, 2]} y={[-yR, yR]} xTicks={[0, 0.5, 1, 1.5, 2].map((v) => ({ v, label: String(v) }))} yTicks={linTicks(-yR, yR, 4, (v) => sig(v, 2))} xLabel="t / T" yLabel="V" />
            <Clipped>
              <HLine y={0} series="lib-ink" dotted />
              {showIn ? <Curve pts={input} muted width={1.2} opacity={0.7} /> : null}
              <Curve pts={wave} series="lib-c1" width={2.6} />
            </Clipped>
          </Plane>
        </Panel>
      </div>
      <Key items={[{ role: 'c1', text: '|H| and output waveform' }, { role: 'muted', text: 'asymptotes', dashed: true }, { role: 'c4', text: 'ideal integrator 1/(2π f R_in C)', dashed: true }, { role: 'c3', text: 'test frequency' }, { role: 'c2', text: 'phase lag' }]} />
      <StatGrid cols={3} className="mt-4">
        <Stat label="f_HI = 1/(2π R_f C)" value={`${sig(fh, 4)} Hz`} />
        <Stat label="DC gain R_f/R_in" value={sig(K, 4)} sub={`${fix(db(K), 2)} dB`} />
        <Stat label="k = f / f_HI" value={sig(k, 4)} />
        <Stat label="|H| at the test frequency" value={sig(mag, 4)} sub={`${fix(db(mag), 2)} dB`} />
        <Stat label="Lag arctan k" value={`${fix(lag, 2)}°`} />
        <Stat label="Ideal integrator" value={sig(ideal, 4)} sub={`error ${fix(err, 2)} %`} />
      </StatGrid>
      <p className={status === 'integrating' ? 'mt-2 text-sm text-ink' : 'mt-2 text-sm text-accent'} role="status" aria-live="polite">
        {statusText}
      </p>
    </Fig>
  )
}

/* ───────────────────────── f9-4 ───────────────────────── */

function F94() {
  const lo = 1
  const hi = 5
  const lp = useMemo(() => sampleFn((x) => db(lpMag(10 ** x)), lo, hi, 300), [])
  const hp = useMemo(() => sampleFn((x) => db(hpMag(10 ** x)), lo, hi, 300), [])
  const both = useMemo(() => sampleFn((x) => db(cascadeMag(10 ** x)), lo, hi, 300), [])
  const pk = cascadePeak()
  return (
    <Fig
      id="f9-4"
      number="9.5"
      title="A high-pass stage followed by a low-pass stage makes a band-pass filter, but first-order skirts overlap."
      note="Each stage is first order, rolling off at 20 dB per decade. The cascade never reaches the dashed line because each skirt is still bending near the other's corner."
    >
      <LogPlot
        x={[lo, hi]}
        y={[-20, 35]}
        yTicks={dbTicks(-20, 35, 10)}
        yLabel="gain (dB)"
        aspect={0.78}
        maxHeight={400}
        label={`Gain in decibels against frequency from 10 hertz to 100 kilohertz. Active low-pass, gain ${fix(LP.k, 3)}, corner ${fix(LP.fc, 1)} hertz; active high-pass, gain ${fix(HPF.k, 3)}, corner ${fix(HPF.fc, 2)} hertz; and their product, which peaks at ${fix(db(pk.mag), 2)} decibels near ${fix(pk.f, 0)} hertz, below the ideal product ${fix(db(IDEAL_PRODUCT), 2)} decibels shown dashed.`}
      >
        <Clipped>
          <HLine y={db(IDEAL_PRODUCT)} series="lib-ink" dashed width={1.5} />
          <VLine x={L(LP.fc)} series="lib-c1" dotted />
          <VLine x={L(HPF.fc)} series="lib-c2" dotted />
          <Curve pts={lp} series="lib-c1" width={2.2} />
          <Curve pts={hp} series="lib-c2" width={2.2} />
          <Curve pts={both} series="lib-c3" width={3.6} />
        </Clipped>
        <Marks pts={[[L(LP.fc), db(LP.k / Math.SQRT2)]]} series="lib-c1" r={4.5} titles={['low-pass corner: 3.624 (11.18 dB)']} />
        <Marks pts={[[L(HPF.fc), db(HPF.k / Math.SQRT2)]]} series="lib-c2" r={4.5} titles={['high-pass corner: 3.744 (11.46 dB)']} />
        <Marks pts={[[L(pk.f), db(pk.mag)]]} series="lib-c3" r={5} titles={[`cascade maximum ${fix(db(pk.mag), 2)} dB at ${fix(pk.f, 0)} Hz`]} />
        <PlaneText at={[hi, db(IDEAL_PRODUCT)]} anchor="end" offset={[-4, -6]}>ideal passband gain if corners were far apart</PlaneText>
        <PlaneText at={[L(pk.f), db(pk.mag)]} anchor="middle" offset={[0, 22]} series="lib-c3">{`cascade maximum ${fix(db(pk.mag), 1)} dB`}</PlaneText>
        <PlaneText at={[L(HPF.fc), -20]} anchor="end" offset={[-4, -6]} series="lib-c2">312 Hz</PlaneText>
        <PlaneText at={[L(LP.fc), -20]} anchor="start" offset={[4, -6]} series="lib-c1">1.94 kHz</PlaneText>
      </LogPlot>
      <Key items={[{ role: 'c1', text: 'active low-pass (K = 5.125, f_c = 1940.9 Hz)' }, { role: 'c2', text: 'active high-pass (K = 5.294, f_c = 312.07 Hz)' }, { role: 'c3', text: 'cascade (sum in dB)' }, { role: 'ink', text: 'ideal product 28.67 dB', dashed: true }]} />
    </Fig>
  )
}

/* ───────────────────────── f9-5 ───────────────────────── */

function F95() {
  const line = useMemo(() => sampleFn((v) => icFromVin(v, 100, 100) * 1e3, 0, 15, 60), [])
  const ie = useMemo(() => sampleFn((v) => ieIdeal(v, 100) * 1e3, 0, 15, 60), [])
  const marks = [5, 10, 14]
  return (
    <Fig
      id="f9-5"
      number="9.6"
      title="Feedback forces the supply minus the control voltage across the emitter resistor, so the load current follows a straight line in the control voltage."
      note="The gap between the two lines is the base current, 1/(β+1) of the emitter current (0.99 percent for β = 100). The plot assumes the load stays inside the compliance range."
    >
      <PanelGrid>
        <Panel title="Circuit">
          <CurrentSourceCircuit />
        </Panel>
        <Panel title="I_C against V_IN (R_E = 100 Ω, β = 100)">
          <Plane
            bare
            clip={false}
            equal={false}
            x={[0, 15]}
            y={[0, 165]}
            aspect={1}
            maxHeight={380}
            label="Load current I C in milliamperes against V in from 0 to 15 volts for R E 100 ohms and beta 100: a straight line from 148.51 milliamperes at 0 volts to 0 at 15 volts, just below the dashed emitter current line. Marked points: 5 volts, 99.01 milliamperes, ideal emitter current 100; 10 volts, 49.50, ideal 50; 14 volts, 9.90, ideal 10."
          >
            <Axes x={[0, 15]} y={[0, 165]} xTicks={[0, 3, 6, 9, 12, 15].map((v) => ({ v, label: String(v) }))} yTicks={[0, 40, 80, 120, 160].map((v) => ({ v, label: String(v) }))} xLabel="V_IN (V)" yLabel="I_C (mA)" />
            <Clipped>
              <Curve pts={ie} series="lib-ink" dashed width={1.6} muted />
              <Curve pts={line} series="lib-c1" width={2.8} />
            </Clipped>
            <Marks pts={marks.map((v) => [v, icFromVin(v, 100, 100) * 1e3] as Pt)} series="lib-c1" r={4.5} titles={marks.map((v) => `V_IN ${v} V: I_C = ${fix(icFromVin(v, 100, 100) * 1e3, 2)} mA`)} />
            {marks.map((v) => (
              <g key={v}>
                <PlaneText at={[v, ieIdeal(v, 100) * 1e3]} anchor="middle" offset={[0, -10]}>{`I_E ${fix(ieIdeal(v, 100) * 1e3, 0)}`}</PlaneText>
                <PlaneText at={[v, icFromVin(v, 100, 100) * 1e3]} anchor="start" offset={[10, 18]} series="lib-c1">{fix(icFromVin(v, 100, 100) * 1e3, 2)}</PlaneText>
              </g>
            ))}
          </Plane>
        </Panel>
      </PanelGrid>
      <Key items={[{ role: 'c1', text: 'I_C = β/(β+1) · (15 − V_IN)/R_E' }, { role: 'muted', text: 'I_E = (15 − V_IN)/R_E', dashed: true }]} />
    </Fig>
  )
}

/* ───────────────────────── i9-2 ───────────────────────── */

function I92() {
  const [s, setS] = useState<SourceState>(SOURCE_DEFAULT)
  const set = <K extends keyof SourceState>(k: K) => (v: SourceState[K]) => setS((o) => ({ ...o, [k]: v }))
  const r = sourceResult(s)
  const yTop = Math.max(r.ie * 1.2, 1e-3)
  const lim = Math.min(r.rlMax, 1000)
  const flat = useMemo(() => sampleFn((rl) => icAgainstRl(s, rl), 0, 1000, 100), [s])
  const below = r.ic < 1e-3
  const vecShown = Math.max(r.vec, 0)
  return (
    <Fig
      id="i9-2"
      number="9.7"
      kind="Interactive"
      title="Set the current with V_IN and find out how big a load the current source can drive."
      note="The faint line is the emitter current, and the gap to the solid line is the base current. Increase R_L and watch the current stay constant until the limit."
    >
      <ControlGrid>
        <NumFld label="V_IN" unit="V" value={s.vin} min={0} max={14.9} step={0.1} onChange={set('vin')} />
        <NumFld label="R_E" unit="Ω" value={s.re} min={10} max={1000} log logStep={0.02} onChange={set('re')} />
        <NumFld label="β" value={s.beta} min={20} max={500} step={1} onChange={set('beta')} />
        <NumFld label="R_L" unit="Ω" value={s.rl} min={0} max={1000} step={10} onChange={set('rl')} />
      </ControlGrid>
      <div className="mt-3">
        <ResetButton onClick={() => setS(SOURCE_DEFAULT)} />
      </div>
      <PanelGrid>
        <Panel title="I_C against R_L">
          <Plane
            bare
            clip={false}
            equal={false}
            x={[0, 1000]}
            y={[0, yTop]}
            aspect={0.8}
            maxHeight={320}
            label={`Load current I C in milliamperes against load resistance from 0 to 1000 ohms. The current is flat at ${below ? 'below 1 microampere' : `${fix(r.ic, 2)} milliamperes`} until R L reaches ${fix(r.rlMax, 0)} ohms and then drops to zero, out of compliance. The operating point is at R L ${s.rl} ohms and is ${r.inCompliance ? 'within compliance' : 'out of compliance'}.`}
          >
            <Axes x={[0, 1000]} y={[0, yTop]} xTicks={[0, 200, 400, 600, 800, 1000].map((v) => ({ v, label: String(v) }))} yTicks={linTicks(0, yTop, 4)} xLabel="R_L (Ω)" yLabel="I (mA)" />
            <Clipped>
              {r.rlMax < 1000 ? <Shade x={[r.rlMax, 1000]} y={[0, yTop]} /> : null}
              <Curve pts={[[0, r.ie], [lim, r.ie]]} muted width={1.6} opacity={0.7} />
              <Curve pts={flat} series="lib-c1" width={2.8} />
              {r.rlMax < 1000 ? <Curve pts={joinPieces([[[r.rlMax, r.ic], [r.rlMax, 0]]])} series="lib-c1" dashed width={1.8} /> : null}
              <VLine x={s.rl} series="lib-ink" dotted />
            </Clipped>
            <Marks pts={[[s.rl, r.inCompliance ? r.ic : 0]]} series="lib-c3" r={5.5} titles={[r.inCompliance ? `I_C = ${fix(r.ic, 2)} mA` : 'out of compliance']} />
            {r.rlMax < 1000 ? <PlaneText at={[r.rlMax, yTop / 2]} anchor="start" offset={[6, 0]}>out of compliance</PlaneText> : null}
          </Plane>
        </Panel>
        <Panel title="Emitter-collector voltage V_EC">
          <Plane
            bare
            clip={false}
            equal={false}
            x={[0, 30]}
            y={[0, 1]}
            aspect={0.3}
            maxHeight={150}
            label={`Bar of the emitter-collector voltage, ${fix(r.vec, 2)} volts, on a 0 to 30 volt axis, with a marker at the 0.2 volt saturation limit.`}
          >
            <Axes x={[0, 30]} y={[0, 1]} xTicks={[0, 5, 10, 15, 20, 25, 30].map((v) => ({ v, label: String(v) }))} yTicks={[]} xLabel="V_EC (V)" />
            <Poly pts={[[0, 0.3], [vecShown, 0.3], [vecShown, 0.7], [0, 0.7]]} series={r.inCompliance ? 'lib-c1' : 'lib-c4'} opacity={0.8} width={1} />
            <VLine x={VEC_MIN} series="lib-ink" dashed={false} width={2} />
            <PlaneText at={[VEC_MIN, 1]} anchor="start" offset={[5, 16]}>0.2 V limit</PlaneText>
          </Plane>
        </Panel>
      </PanelGrid>
      <Key items={[{ role: 'c1', text: 'I_C' }, { role: 'muted', text: 'I_E (faint)' }, { role: 'c3', text: 'operating point' }]} />
      <StatGrid cols={3} className="mt-4">
        <Stat label="V_RE = 15 − V_IN" value={`${fix(r.vre, 2)} V`} />
        <Stat label="I_E" value={`${fix(r.ie, 2)} mA`} />
        <Stat label="I_C" value={!r.inCompliance ? 'not controlled' : below ? 'I_C below 1 µA' : `${fix(r.ic, 2)} mA`} />
        <Stat label={r.inCompliance ? 'V_C' : 'V_C (if controlled)'} value={`${fix(r.vc, 2)} V`} />
        <Stat label={r.inCompliance ? 'V_EC' : 'V_EC (if controlled)'} value={`${fix(r.vec, 2)} V`} />
        <Stat label="P in the transistor" value={r.inCompliance ? `${fix(r.power, 2)} W` : '—'} />
        <Stat label="R_L,max" value={`${fix(r.rlMax, 0)} Ω`} />
      </StatGrid>
      <p className={r.inCompliance ? 'mt-2 text-sm text-ink' : 'mt-2 text-sm text-accent'} role="status" aria-live="polite">
        {r.inCompliance ? 'Within compliance' : 'Out of compliance: transistor saturates, current is no longer set by V_IN'}
      </p>
    </Fig>
  )
}

export function Ch09Visual({ id }: { id: string }) {
  switch (id) {
    case 'f9-1':
      return <F91 />
    case 'f9-2':
      return <F92 />
    case 'f9-3':
      return <F93 />
    case 'i9-1':
      return <I91 />
    case 'f9-4':
      return <F94 />
    case 'f9-5':
      return <F95 />
    case 'i9-2':
      return <I92 />
    default:
      return null
  }
}
