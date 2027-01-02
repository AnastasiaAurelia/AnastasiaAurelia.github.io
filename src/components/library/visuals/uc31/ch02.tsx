import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, Toggle } from '@/components/long-form/chart-kit'
import { Plane, PlaneText, Poly, Segment } from '@/components/library/viz-kit'
import { Curve, HLine, VLine, sampleFn } from '@/components/library/plot-kit'
import { Axes, Check, Clipped, Fig, Key, Marks, NumFld, Panel, PanelGrid, Table, decadeTicks, engUnit, fix, ohmText, linTicks, minorDecades, type AxisTick, type Pt } from './shared'
import {
  DETECTOR_CARRIER_HZ,
  F21_POINTS,
  F24_CASES,
  PROBE2,
  admittance,
  amEnvelope,
  amWave,
  asymptoteDb,
  audioAttenuationDb,
  bandwidthOf,
  cascadeCrossing,
  cascadeDb,
  cornerFrequency,
  detectorLimit,
  effectiveR,
  firstOrderDb,
  firstOrderGain,
  firstOrderPhase,
  halfPower,
  inductanceFor,
  peakFollower,
  phaseApprox,
  probeCompensation,
  probeStepParams,
  probeStepV,
  qOf,
  rampPeakToPeak,
  rcSquarePeakToPeak,
  rcSquareSteady,
  tankResponse,
  type FilterKind,
} from './math-ch02'

const plainTick = (n: number): string => String(Number((10 ** n).toPrecision(3)))
const hzLabel = (n: number): string => {
  const v = 10 ** n
  if (v >= 1e6) return `${v / 1e6}M`
  if (v >= 1e3) return `${v / 1e3}k`
  return String(v)
}
const logTicks = (lo: number, hi: number): AxisTick[] => decadeTicks(lo, hi, plainTick)
const hzTicks = (lo: number, hi: number): AxisTick[] => decadeTicks(lo, hi, hzLabel)
const degTicks: AxisTick[] = [-100, -50, 0, 50, 100].map((v) => ({ v, label: v === 0 ? '0' : `${v > 0 ? '+' : '−'}${Math.abs(v)}` }))

/* ───────────────────────── f2-1 : first-order Bode plots ───────────────────────── */

function BodePair({ kind }: { kind: FilterKind }) {
  const lo = -2
  const hi = 2
  const xt = logTicks(lo, hi)
  const grid = minorDecades(lo, hi)
  const mag = (lx: number) => firstOrderDb(10 ** lx, kind)
  const asy = (lx: number) => asymptoteDb(10 ** lx, kind)
  const ph = (lx: number) => firstOrderPhase(10 ** lx, kind)
  const pa = (lx: number) => phaseApprox(10 ** lx, kind)
  const lx = F21_POINTS.map((x) => Math.log10(x))
  const magTitles = F21_POINTS.map((x) => `x = ${x}: ${fix(firstOrderDb(x, kind), 3)} dB`)
  const phTitles = F21_POINTS.map((x) => `x = ${x}: ${fix(firstOrderPhase(x, kind), 2)}°`)
  const low = kind === 'low'
  const name = low ? 'low-pass' : 'high-pass'
  return (
    <div className="space-y-4">
      <Panel title={`${low ? 'Low-pass' : 'High-pass'}: magnitude`}>
        <Plane
          bare
          clip={false}
          equal={false}
          x={[lo, hi]}
          y={[-40, 5]}
          aspect={0.8}
          maxHeight={280}
          label={`Magnitude in decibels of the first-order ${name} filter against f over f_c from 0.01 to 100, exact curve with dashed straight-line asymptotes. It is ${fix(firstOrderDb(1, kind), 2)} dB at the corner, 3.01 dB below the asymptote intersection, with a slope of 20 dB per decade (6 dB per octave).`}
        >
          <Axes x={[lo, hi]} y={[-40, 5]} xTicks={xt} yTicks={linTicks(-40, 5, 5)} xGrid={grid} xLabel="f / fc" yLabel="dB" />
          <Clipped>
            <VLine x={0} series="lib-ink" dotted />
            <HLine y={-3.01} series="lib-ink" dotted />
            <Curve pts={sampleFn(asy, lo, hi, 400)} muted dashed width={1.6} />
            <Curve pts={sampleFn(mag, lo, hi, 400)} series="lib-c1" width={2.6} />
            <Marks pts={lx.map((x, k) => [x, firstOrderDb(F21_POINTS[k], kind)] as Pt)} series="lib-c1" r={3.6} titles={magTitles} />
          </Clipped>
          <PlaneText at={[0, 5]} anchor={low ? 'start' : 'end'} offset={[low ? 5 : -5, 24]}>fc = 1/(2πRC)</PlaneText>
          <PlaneText at={[0, -3.01]} anchor={low ? 'start' : 'end'} offset={[low ? 6 : -6, 16]}>−3.01 dB</PlaneText>
          <PlaneText at={[low ? lo : hi, -30]} anchor={low ? 'start' : 'end'} offset={[low ? 4 : -4, 0]}>20 dB per decade</PlaneText>
          <PlaneText at={[low ? lo : hi, -30]} anchor={low ? 'start' : 'end'} offset={[low ? 4 : -4, 14]}>(6 dB per octave)</PlaneText>
        </Plane>
      </Panel>
      <Panel title={`${low ? 'Low-pass' : 'High-pass'}: phase`}>
        <Plane
          bare
          clip={false}
          equal={false}
          x={[lo, hi]}
          y={[-100, 100]}
          aspect={0.8}
          maxHeight={280}
          label={`Phase in degrees of the first-order ${name} filter: ${low ? 'a lag from 0 to minus 90' : 'a lead from plus 90 to 0'} degrees, passing ${low ? 'minus' : 'plus'} 45 degrees at f_c, with a dashed piecewise-linear approximation of 45 degrees per decade between 0.1 and 10.`}
        >
          <Axes x={[lo, hi]} y={[-100, 100]} xTicks={xt} yTicks={degTicks} xGrid={grid} xLabel="f / fc" yLabel="degrees" />
          <Clipped>
            <VLine x={0} series="lib-ink" dotted />
            <HLine y={0} series="lib-ink" dotted />
            <Curve pts={sampleFn(pa, lo, hi, 400)} muted dashed width={1.6} />
            <Curve pts={sampleFn(ph, lo, hi, 400)} series="lib-c2" width={2.6} />
            <Marks pts={lx.map((x, k) => [x, firstOrderPhase(F21_POINTS[k], kind)] as Pt)} series="lib-c2" r={3.6} titles={phTitles} />
          </Clipped>
          <PlaneText at={[low ? hi : lo, low ? -70 : 70]} anchor={low ? 'end' : 'start'} offset={[low ? -4 : 4, low ? -6 : 16]}>{low ? 'phase lag' : 'phase lead'}</PlaneText>
        </Plane>
      </Panel>
    </div>
  )
}

function F21() {
  return (
    <Fig
      id="f2-1"
      number="2.1"
      title="The same corner frequency sets both the low-pass and the high-pass filter, with a 3 dB error at the corner and a phase of minus or plus 45 degrees."
      note="Each panel shares the log-frequency axis; x = 1 is the corner f_c. The exact curves (solid) differ from the straight-line approximation (dashed) by at most 3 dB in magnitude, at the corner."
    >
      <PanelGrid>
        <BodePair kind="low" />
        <BodePair kind="high" />
      </PanelGrid>
      <Key items={[{ role: 'c1', text: 'exact magnitude, 20 log10 |Av|' }, { role: 'c2', text: 'exact phase' }, { role: 'muted', text: 'straight-line approximation', dashed: true }]} />
      <div className="mt-4">
        <Table
          caption="Exact values at the marked points"
          head={['f / fc', 'LP dB', 'LP phase', 'HP dB', 'HP phase']}
          rows={F21_POINTS.map((x) => [String(x), fix(firstOrderDb(x, 'low'), 3), `${fix(firstOrderPhase(x, 'low'), 2)}°`, fix(firstOrderDb(x, 'high'), 3), `+${fix(firstOrderPhase(x, 'high'), 2)}°`])}
        />
      </div>
    </Fig>
  )
}

/* ───────────────────────── f2-2 : square wave through an RC low-pass ───────────────────────── */

const T_SQ = 0.5e-3

function SquarePanel({ tag, rc, fcHz, integrator }: { tag: string; rc: number; fcHz: number; integrator?: boolean }) {
  const ptp = rcSquarePeakToPeak(rc, T_SQ)
  const inputPts: Pt[] = useMemo(() => {
    const out: Pt[] = []
    for (let k = 0; k < 6; k++) {
      const v = k % 2 === 0 ? 1 : -1
      out.push([((k * T_SQ) / 2) * 1e3, v], [(((k + 1) * T_SQ) / 2) * 1e3, v])
    }
    return out
  }, [])
  const outPts = useMemo(() => sampleFn((t) => rcSquareSteady(t * 1e-3, rc, T_SQ), 0, 1.5, 900), [rc])
  const ramp = rampPeakToPeak(rc, T_SQ) / 2
  const rcText = rc < 1e-4 ? `${fix(rc * 1e6, 0)} µs` : `${Number((rc * 1e3).toFixed(4))} ms`
  return (
    <div>
      <p className="label-mono mb-1 text-ink-muted">{`(${tag}) RC = ${rcText}, fc = ${fix(fcHz, 0)} Hz`}</p>
      <Plane
        bare
        clip={false}
        equal={false}
        x={[0, 1.5]}
        y={[-1.2, 1.2]}
        aspect={0.42}
        maxHeight={220}
        label={`Panel (${tag}): the 2 kHz plus and minus 1 volt square wave in grey and the steady-state output of an RC low-pass with RC = ${rcText}; the exact peak-to-peak output is ${fix(ptp, 4)} volt${integrator ? ', a small triangle, the integrator region' : ''}.`}
      >
        <Axes x={[0, 1.5]} y={[-1.2, 1.2]} xTicks={[0, 0.25, 0.5, 0.75, 1, 1.25, 1.5].map((v) => ({ v, label: String(v) }))} yTicks={[-1, 0, 1].map((v) => ({ v, label: v === 0 ? '0' : v > 0 ? '+1' : '−1' }))} xLabel="t (ms)" yLabel="V" />
        <Clipped>
          {integrator ? (
            <g>
              <HLine y={ramp} series="lib-ink" dotted />
              <HLine y={-ramp} series="lib-ink" dotted />
            </g>
          ) : null}
          <Curve pts={inputPts} muted width={1.6} />
          <Curve pts={outPts} series="lib-c1" width={2.6} />
        </Clipped>
        {integrator ? <PlaneText at={[1.5, 1.2]} anchor="end" offset={[-4, 30]}>integrator region</PlaneText> : null}
      </Plane>
      <p className="mt-1 text-sm text-ink-muted">
        peak-to-peak = 2 tanh(T/4RC) = {fix(ptp, 4)} V{integrator ? `; ramp formula ${fix(rampPeakToPeak(rc, T_SQ), 4)} V (faint lines at ±${fix(ramp, 4)} V)` : ''}
      </p>
    </div>
  )
}

function F22() {
  return (
    <Fig
      id="f2-2"
      number="2.2"
      title="Through a low-pass filter a square wave becomes a triangle only when the filter's time constant is much longer than the period."
      note="The input is the same in every panel; only RC changes. The triangle in the bottom panel is small because the integrator's gain at the fundamental is about f_c divided by f, 0.1."
    >
      <div className="space-y-6">
        <SquarePanel tag="a" rc={25e-6} fcHz={1 / (2 * Math.PI * 25e-6)} />
        <SquarePanel tag="b" rc={0.25e-3} fcHz={1 / (2 * Math.PI * 0.25e-3)} />
        <SquarePanel tag="c" rc={1 / (2 * Math.PI * 200)} fcHz={200} integrator />
      </div>
      <Key items={[{ role: 'muted', text: 'input, ±1 V at 2 kHz' }, { role: 'c1', text: 'steady-state output' }]} />
    </Fig>
  )
}

/* ───────────────────────── i2-1 : corner frequency explorer ───────────────────────── */

const I21_DEFAULT = { kind: 'low' as FilterKind, r: 15000, cNf: 10, fp: 2122 }

function I21() {
  const [s, setS] = useState(I21_DEFAULT)
  const set = <K extends keyof typeof I21_DEFAULT>(k: K) => (v: (typeof I21_DEFAULT)[K]) => setS((o) => ({ ...o, [k]: v }))
  const fc = cornerFrequency(s.r, s.cNf * 1e-9)
  const x = s.fp / fc
  const gain = firstOrderGain(x, s.kind)
  const db = firstOrderDb(x, s.kind)
  const ph = firstOrderPhase(x, s.kind)
  const asy = asymptoteDb(x, s.kind)
  const lo = 0
  const hi = 7
  const lfc = Math.log10(fc)
  const lfp = Math.log10(s.fp)
  const tol = 1e-9
  const status =
    s.kind === 'low' && x >= 10 - tol
      ? 'integrating (error < 0.5 percent)'
      : s.kind === 'high' && x <= 0.1 + tol
        ? 'differentiating (error < 0.5 percent)'
        : 'neither (this is a filter, not an integrator or differentiator)'
  const magF = (lf: number) => firstOrderDb(10 ** (lf - lfc), s.kind)
  const asyF = (lf: number) => asymptoteDb(10 ** (lf - lfc), s.kind)
  const phF = (lf: number) => firstOrderPhase(10 ** (lf - lfc), s.kind)
  const xt = hzTicks(lo, hi)
  const bandLo = Math.max(lo, lfc - 1)
  const bandHi = Math.min(hi, lfc + 1)
  const regionX = s.kind === 'low' ? lfc + 1 : lfc - 1
  const regionVisible = regionX > lo && regionX < hi
  const band = (yl: number, yh: number): Pt[] => [[bandLo, yl], [bandHi, yl], [bandHi, yh], [bandLo, yh]]
  const bandDrawn = bandHi > bandLo
  return (
    <Fig
      id="i2-1"
      number="2.3"
      kind="Interactive"
      title="Explore where the corner moves and how closely the straight-line Bode plot follows the true response."
      note="Curves are exact first-order responses; dashed lines are the straight-line approximation. Changing R or C slides both filters along the frequency axis without changing their shape."
    >
      <div className="mb-4">
        <Toggle label="Filter type" value={s.kind} onChange={(v) => set('kind')(v as FilterKind)} options={[{ value: 'low', label: 'Low-pass' }, { value: 'high', label: 'High-pass' }]} />
      </div>
      <ControlGrid>
        <NumFld label="R" unit="Ω" value={s.r} min={100} max={1e6} log onChange={set('r')} />
        <NumFld label="C" unit="nF" value={s.cNf} min={0.1} max={10000} log onChange={set('cNf')} />
        <NumFld label="Probe frequency fp" unit="Hz" value={s.fp} min={1} max={1e7} log onChange={set('fp')} />
      </ControlGrid>
      <div className="mt-4">
        <PanelGrid>
          <Panel title="Magnitude (dB)">
            <Plane bare clip={false} equal={false} x={[lo, hi]} y={[-120, 10]} aspect={0.8} maxHeight={300} label={`Magnitude of the ${s.kind === 'low' ? 'low-pass' : 'high-pass'} filter against frequency from 1 Hz to 10 MHz. Corner ${engUnit(fc, 'Hz', 4)}. At the probe frequency ${engUnit(s.fp, 'Hz', 4)} the gain is ${fix(db, 2)} dB.`}>
              <Axes x={[lo, hi]} y={[-120, 10]} xTicks={xt} yTicks={linTicks(-120, 10, 6)} xGrid={minorDecades(lo, hi)} xLabel="f (Hz)" yLabel="dB" />
              <Clipped>
                {bandDrawn ? <Poly pts={band(-120, 10)} series="lib-ink" opacity={0.08} width={0} /> : null}
                <VLine x={lfc} series="lib-c2" dotted />
                <Curve pts={sampleFn(asyF, lo, hi, 500)} muted dashed width={1.6} />
                <Curve pts={sampleFn(magF, lo, hi, 500)} series="lib-c1" width={2.6} />
                <VLine x={lfp} series="lib-c3" dotted />
                <Marks pts={[[lfp, db]]} series="lib-c3" r={5} />
              </Clipped>
              {regionVisible ? <PlaneText at={[regionX, 10]} anchor={s.kind === 'low' ? 'start' : 'end'} offset={[s.kind === 'low' ? 4 : -4, 30]}>{s.kind === 'low' ? 'integrator region' : 'differentiator region'}</PlaneText> : null}
            </Plane>
          </Panel>
          <Panel title="Phase (degrees)">
            <Plane bare clip={false} equal={false} x={[lo, hi]} y={[-100, 100]} aspect={0.8} maxHeight={300} label={`Phase of the filter against frequency. At the probe frequency the phase is ${fix(ph, 2)} degrees.`}>
              <Axes x={[lo, hi]} y={[-100, 100]} xTicks={xt} yTicks={degTicks} xGrid={minorDecades(lo, hi)} xLabel="f (Hz)" yLabel="degrees" />
              <Clipped>
                {bandDrawn ? <Poly pts={band(-100, 100)} series="lib-ink" opacity={0.08} width={0} /> : null}
                <VLine x={lfc} series="lib-c2" dotted />
                <Curve pts={sampleFn(phF, lo, hi, 500)} series="lib-c1" width={2.6} />
                <VLine x={lfp} series="lib-c3" dotted />
                <Marks pts={[[lfp, ph]]} series="lib-c3" r={5} />
              </Clipped>
            </Plane>
          </Panel>
        </PanelGrid>
      </div>
      <Key items={[{ role: 'c1', text: 'exact response' }, { role: 'muted', text: 'straight-line asymptote', dashed: true }, { role: 'c2', text: 'corner fc', dashed: true }, { role: 'c3', text: 'probe frequency fp', dashed: true }, { role: 'ink', text: 'shaded: one decade either side of the corner' }]} />
      <StatGrid cols={4} className="mt-4">
        <Stat label="fc = 1/(2πRC)" value={engUnit(fc, 'Hz', 4)} />
        <Stat label="RC" value={`${fix(s.r * s.cNf * 1e-9 * 1e3, 3)} ms`} />
        <Stat label="Gain at fp (ratio)" value={fix(gain, 4)} />
        <Stat label="Gain at fp (dB)" value={`${fix(db, 2)} dB`} />
        <Stat label="Phase at fp" value={`${fix(ph, 2)}°`} />
        <Stat label="Asymptote at fp" value={`${fix(asy, 2)} dB`} />
        <Stat label="Asymptote error (exact − asymptote)" value={`${fix(db - asy, 2)} dB`} />
        <Stat label="fp / fc" value={fix(x, 3)} />
      </StatGrid>
      <p role="status" className="mt-3 text-sm text-ink">{status}</p>
      <div className="mt-4">
        <ResetButton onClick={() => setS(I21_DEFAULT)} />
      </div>
    </Fig>
  )
}

/* ───────────────────────── f2-3 : probe divider step response ───────────────────────── */

function F23() {
  const cOk = probeCompensation()
  const cases = [
    { c1: 1e-12, series: 'lib-c1' as const, role: 'c1' as const, name: 'under-compensated', w: 2.4 },
    { c1: cOk, series: 'lib-c2' as const, role: 'c2' as const, name: 'correctly compensated', w: 4 },
    { c1: 4e-12, series: 'lib-c3' as const, role: 'c3' as const, name: 'over-compensated', w: 2.4 },
  ]
  const curve = (c1: number): Pt[] => {
    const pts: Pt[] = [[-20, 0], [0, 0], [0, probeStepV(0, c1)]]
    for (let k = 1; k <= 400; k++) {
      const t = (k / 400) * 200
      pts.push([t, probeStepV(t * 1e-6, c1)])
    }
    return pts
  }
  return (
    <Fig
      id="f2-3"
      number="2.4"
      title="A 10:1 probe is flat only when the compensating capacitor makes both halves of the divider agree."
      note="All three probes give the same final level, 0.1 of the input. Only the edge differs, which is what the probe adjustment screw tunes while you watch the scope's calibration square wave."
    >
      <Plane
        bare
        clip={false}
        equal={false}
        x={[-20, 200]}
        y={[0, 0.2]}
        aspect={0.62}
        maxHeight={340}
        label="Step response of the probe divider to a 1 volt step from minus 20 to 200 microseconds. The under-compensated trace (1 pF) starts at 0.0476 and rises with a time constant of 18.9 microseconds. The correctly compensated trace (2.222 pF) is flat at 0.1. The over-compensated trace (4 pF) starts at 0.1667 and decays to 0.1. All end at 0.1, R_IN over R_S plus R_IN."
      >
        <Axes x={[-20, 200]} y={[0, 0.2]} xTicks={[0, 50, 100, 150, 200].map((v) => ({ v, label: String(v) }))} yTicks={[0, 0.05, 0.1, 0.15, 0.2].map((v) => ({ v, label: String(v) }))} xLabel="t (µs)" yLabel="V" />
        <Clipped>
          <HLine y={0.1} series="lib-ink" dotted />
          {cases.map((c) => (
            <Curve key={c.name} pts={curve(c.c1)} series={c.series} width={c.w} />
          ))}
        </Clipped>
        <PlaneText at={[200, 0.1]} anchor="end" offset={[-4, 30]}>RIN/(RS+RIN) = 0.1</PlaneText>
        <PlaneText at={[0, probeStepParams(1e-12).v0]} anchor="start" offset={[6, 16]} series="lib-c1">0.0476</PlaneText>
        <PlaneText at={[0, 0.1]} anchor="start" offset={[6, 20]} series="lib-c2">0.1000</PlaneText>
        <PlaneText at={[0, probeStepParams(4e-12).v0]} anchor="start" offset={[6, -4]} series="lib-c3">0.1667</PlaneText>
      </Plane>
      <Key
        items={cases.map((c) => {
          const p = probeStepParams(c.c1)
          return { role: c.role, text: `C1 = ${fix(c.c1 * 1e12, c.c1 === cOk ? 3 : 0)} pF, ${c.name}: initial value ${fix(p.v0, 4)}, τ = ${fix(p.tau * 1e6, 1)} µs` }
        })}
      />
      <p className="mt-2 text-sm text-ink-muted">RS = {PROBE2.RS / 1e6} MΩ, RIN = {PROBE2.RIN / 1e6} MΩ, C = {PROBE2.C * 1e12} pF; correct C1 = C·RIN/RS = {fix(cOk * 1e12, 3)} pF.</p>
    </Fig>
  )
}

/* ───────────────────────── f2-4 : resonance curves ───────────────────────── */

const C_TANK = 190e-12
const F0 = 455e3

function F24() {
  const L = inductanceFor(F0, C_TANK)
  const cols = ['lib-c1', 'lib-c2', 'lib-c3'] as const
  const roles = ['c1', 'c2', 'c3'] as const
  const strokes = ['stroke-[var(--lib-c1)]', 'stroke-[var(--lib-c2)]', 'stroke-[var(--lib-c3)]']
  const data = F24_CASES.map((r) => {
    const q = qOf(r, C_TANK, L)
    const hp = halfPower(1 / r, C_TANK, F0)
    return { r, q, bw: bandwidthOf(r, C_TANK), ...hp }
  })
  const q10 = data[1].q
  const fx = (f: number) => f / 1e3
  const xt = [350, 400, 455, 500, 550].map((v) => ({ v, label: String(v) }))
  return (
    <Fig
      id="f2-4"
      number="2.5"
      title="The resonance curve of a parallel tuned circuit narrows as the total parallel resistance grows."
      note="All three circuits share the same L and C, so the peak sits at 455 kHz in each. Less loading resistance means a lower Q and a wider curve. The lower half-power point is farther from 455 kHz than the symmetric estimate suggests because f_0 is the geometric mean, not the midpoint."
    >
      <Panel title="Normalised voltage |V| / |Vmax|">
        <Plane bare clip={false} equal={false} x={[350, 560]} y={[0, 1.1]} aspect={0.9} maxHeight={360} label="Three resonance curves of the normalised voltage against frequency from 350 to 560 kilohertz, all peaking at 455 kilohertz. Higher resistance gives a higher Q and a narrower curve; the half-power points of each are marked at 0.7071.">
          <Axes x={[350, 560]} y={[0, 1.1]} xTicks={xt} yTicks={[0, 0.25, 0.5, 0.75, 1].map((v) => ({ v, label: String(v) }))} xLabel="f (kHz)" yLabel="|V|/|Vmax|" />
          <Clipped>
            <VLine x={455} series="lib-ink" dotted />
            <HLine y={Math.SQRT1_2} series="lib-ink" />
            {data.map((d, k) => (
              <Curve key={d.r} pts={sampleFn((f) => tankResponse(f * 1e3, F0, d.q), 350, 560, 500)} series={cols[k]} width={2.4} />
            ))}
            {data.map((d, k) => (
              <g key={`m${d.r}`}>
                <Segment a={[fx(d.fL), 0.63]} b={[fx(d.fL), 0.79]} className={strokes[k]} width={2.4} />
                <Segment a={[fx(d.fH), 0.63]} b={[fx(d.fH), 0.79]} className={strokes[k]} width={2.4} />
                <Segment a={[fx(d.fL), 0.3 - k * 0.1]} b={[fx(d.fH), 0.3 - k * 0.1]} className={strokes[k]} width={1.6} />
              </g>
            ))}
          </Clipped>
          <PlaneText at={[350, Math.SQRT1_2]} anchor="start" offset={[4, -5]}>−3 dB</PlaneText>
          <PlaneText at={[455, 1.1]} anchor="start" offset={[5, 14]}>455 kHz</PlaneText>
          {data.map((d, k) => (
            <PlaneText key={`t${d.r}`} at={[455, 0.3 - k * 0.1]} anchor="middle" offset={[0, -4]} series={cols[k]}>{`BW ${fix(d.bw / 1e3, 1)} kHz`}</PlaneText>
          ))}
        </Plane>
      </Panel>
      <Key items={data.map((d, k) => ({ role: roles[k], text: `Reff = ${Number((d.r / 1e3).toFixed(3))} kΩ: Q = ${fix(d.q, 2)}, BW = ${fix(d.bw / 1e3, 2)} kHz, fL = ${fix(d.fL / 1e3, 1)} kHz, fH = ${fix(d.fH / 1e3, 1)} kHz` }))} />
      <div className="mt-6 max-w-xl">
        <Panel title="Admittance for Reff = 10 kΩ, normalised to G">
          <Plane bare clip={false} equal={false} x={[350, 560]} y={[-4, 4]} aspect={0.7} maxHeight={300} label="Admittance of the 10 kilohm tank normalised to G: the real part is the horizontal line at 1, the imaginary part B over G equals Q times f over f0 minus f0 over f rises through zero at 455 kilohertz, and the magnitude is the square root of 1 plus B over G squared. The half-power points are where the magnitude of B equals G.">
            <Axes x={[350, 560]} y={[-4, 4]} xTicks={xt} yTicks={[-4, -2, 0, 2, 4].map((v) => ({ v, label: v === 0 ? '0' : v > 0 ? String(v) : `−${-v}` }))} xLabel="f (kHz)" yLabel="/G" />
            <Clipped>
              <VLine x={455} series="lib-ink" dotted />
              <HLine y={1} series="lib-ink" />
              <HLine y={-1} series="lib-ink" dotted />
              <Curve pts={sampleFn((f) => admittance(f * 1e3, F0, q10).yOverG, 350, 560, 300)} series="lib-c2" width={2.4} />
              <Curve pts={sampleFn((f) => admittance(f * 1e3, F0, q10).bOverG, 350, 560, 300)} series="lib-c4" width={2.4} />
            </Clipped>
            <PlaneText at={[560, 1]} anchor="end" offset={[-4, -5]}>G (real part) = 1</PlaneText>
          </Plane>
        </Panel>
        <Key items={[{ role: 'c4', text: 'B/G = Q (f/f0 − f0/f)' }, { role: 'c2', text: '|Y|/G = √(1 + (B/G)²)' }, { role: 'ink', text: 'G = 1; half power where |B| = G' }]} />
      </div>
    </Fig>
  )
}

/* ───────────────────────── i2-2 : tuned-transformer explorer ───────────────────────── */

const I22_DEFAULT = { cPf: 190, f0k: 455, rs: 10000, rl: 10000, rlOpen: true, a: 4, rp: 1e7, rpNone: true }

function I22() {
  const [s, setS] = useState(I22_DEFAULT)
  const set = <K extends keyof typeof I22_DEFAULT>(k: K) => (v: (typeof I22_DEFAULT)[K]) => setS((o) => ({ ...o, [k]: v }))
  const c = s.cPf * 1e-12
  const f0 = s.f0k * 1e3
  const L = inductanceFor(f0, c)
  const reff = effectiveR(s.rs, s.rlOpen ? null : s.rl, s.a, s.rpNone ? null : s.rp)
  const bw = bandwidthOf(reff, c)
  const q = f0 / bw
  const hp = halfPower(1 / reff, c, f0)
  const height = reff / s.rs
  const qRef = qOf(s.rs, c, L)
  const lowQ = q < 1
  const huge = reff > 1e9
  const lo = 0.6 * s.f0k
  const hi = 1.4 * s.f0k
  const ticks = linTicks(lo, hi, 5, (v) => String(Number(v.toPrecision(4)))).filter((t) => t.v >= lo - 1e-9 && t.v <= hi + 1e-9)
  const main = (f: number) => height * tankResponse(f * 1e3, f0, qOf(reff, c, L))
  const ref = (f: number) => tankResponse(f * 1e3, f0, qRef)
  const yh = Math.SQRT1_2 * height
  const amBand = s.f0k === 455
  return (
    <Fig
      id="i2-2"
      number="2.6"
      kind="Interactive"
      title="Tune the 455 kHz transformer circuit and see how source resistance, load and turns ratio set the bandwidth and Q."
      note="The curve is the exact response of the ideal tank, normalised to its own peak. The dashed grey curve is the unloaded reference. Moving f_0 slides the curve; changing any resistance changes the width and the peak height but not the centre."
    >
      <ControlGrid>
        <NumFld label="C" unit="pF" value={s.cPf} min={50} max={1000} log onChange={set('cPf')} />
        <NumFld label="f0" unit="kHz" value={s.f0k} min={100} max={2000} step={1} onChange={set('f0k')} />
        <NumFld label="R series" unit="Ω" value={s.rs} min={1000} max={1e7} log onChange={set('rs')} />
        <div className="space-y-2">
          <NumFld label="R load on the secondary" unit="Ω" value={s.rl} min={100} max={1e6} log inactive={s.rlOpen} onActivate={() => set('rlOpen')(false)} onChange={set('rl')} />
          <Check label="open circuit" checked={s.rlOpen} onChange={set('rlOpen')} />
        </div>
        <NumFld label="Turns ratio a = NP : NS" value={s.a} min={1} max={50} step={0.5} inactive={s.rlOpen} onActivate={() => set('rlOpen')(false)} onChange={set('a')} />
        <div className="space-y-2">
          <NumFld label="R parasitic" unit="Ω" value={s.rp} min={1e5} max={1e8} log inactive={s.rpNone} onActivate={() => set('rpNone')(false)} onChange={set('rp')} />
          <Check label="none (infinite)" checked={s.rpNone} onChange={set('rpNone')} />
        </div>
      </ControlGrid>
      <div className="mt-4">
        <Plane
          bare
          clip={false}
          equal={false}
          x={[lo, hi]}
          y={[0, 1.1]}
          aspect={0.62}
          maxHeight={340}
          label={`Response of the tuned circuit against frequency from ${fix(lo, 0)} to ${fix(hi, 0)} kilohertz, peak height ${fix(height, 3)} relative to the unloaded reference. Half-power points ${fix(hp.fL / 1e3, 1)} and ${fix(hp.fH / 1e3, 1)} kilohertz, bandwidth ${fix(bw / 1e3, 2)} kilohertz.`}
        >
          <Axes x={[lo, hi]} y={[0, 1.1]} xTicks={ticks} yTicks={[0, 0.25, 0.5, 0.75, 1].map((v) => ({ v, label: String(v) }))} xLabel="f (kHz)" yLabel="relative |V|" />
          <Clipped>
            {amBand ? <Poly pts={[[450, 0], [460, 0], [460, 1.1], [450, 1.1]]} series="lib-c2" opacity={0.18} width={0} /> : null}
            <VLine x={s.f0k} series="lib-ink" dotted />
            <Curve pts={sampleFn(ref, lo, hi, 500)} muted dashed width={1.6} />
            <Curve pts={sampleFn(main, lo, hi, 500)} series="lib-c1" width={2.6} />
            <Segment a={[hp.fL / 1e3, yh]} b={[hp.fH / 1e3, yh]} className="stroke-[var(--lib-c3)]" width={2} />
            <Marks pts={[[hp.fL / 1e3, yh], [hp.fH / 1e3, yh]]} series="lib-c3" r={4.5} />
          </Clipped>
          <PlaneText at={[(hp.fL + hp.fH) / 2e3, yh]} anchor="middle" offset={[0, -6]} series="lib-c3">{`BW ${fix(bw / 1e3, 2)} kHz`}</PlaneText>
        </Plane>
        <Key items={[{ role: 'c1', text: 'response with the set resistances' }, { role: 'muted', text: 'single-tuned reference (Rseries only)', dashed: true }, { role: 'c3', text: 'half-power points and bandwidth' }, ...(amBand ? [{ role: 'c2' as const, text: 'AM band 450 to 460 kHz' }] : [])]} />
      </div>
      <StatGrid cols={4} className="mt-4">
        <Stat label="L = 1/((2πf0)²C)" value={`${fix(L * 1e6, 1)} µH`} />
        <Stat label="a² RL on the primary" value={s.rlOpen ? 'none' : ohmText(s.a * s.a * s.rl)} />
        <Stat label="Reff" value={ohmText(reff)} />
        <Stat label="BW = 1/(2πReffC)" value={huge ? 'Reff very large' : `${fix(bw / 1e3, 2)} kHz`} />
        <Stat label="Q = f0/BW" value={huge ? '—' : fix(q, 2)} />
        <Stat label="fH" value={`${fix(hp.fH / 1e3, 1)} kHz`} />
        <Stat label="fL" value={`${fix(hp.fL / 1e3, 1)} kHz`} />
        <Stat label="√(fL fH)" value={`${fix(Math.sqrt(hp.fL * hp.fH) / 1e3, 1)} kHz`} />
        <Stat label="Peak height vs open circuit" value={`${fix(height, 3)} (${fix(20 * Math.log10(height), 2)} dB)`} />
        <Stat label="Ring-down time constant 2ReffC" value={`${fix(2 * reff * c * 1e6, 2)} µs`} />
      </StatGrid>
      {lowQ ? <p role="status" className="mt-3 text-sm text-accent">low Q: the f0 plus or minus BW/2 rule is poor; exact fL and fH shown</p> : null}
      <div className="mt-4">
        <ResetButton onClick={() => setS(I22_DEFAULT)} />
      </div>
    </Fig>
  )
}

/* ───────────────────────── f2-5 : AM and detection ───────────────────────── */

const DT = 1e-6

function F25() {
  const m = 0.5
  const fm = 1000
  const fc = 20e3
  const rc = 20e-6
  const n = 2000
  const { wave, rect, det } = useMemo(() => {
    const w = Array.from({ length: n + 1 }, (_, k) => amWave(k * DT, m, fm, fc))
    const r = w.map((v) => Math.max(v, 0))
    return { wave: w, rect: r, det: peakFollower(r, DT, rc) }
  }, [])
  const toPts = (v: number[]): Pt[] => v.map((y, k) => [k * DT * 1e3, y] as Pt)
  const xt = [0, 0.5, 1, 1.5, 2].map((v) => ({ v, label: String(v) }))
  const env = (t: number) => amEnvelope(t * 1e-3, m, fm)
  return (
    <Fig
      id="f2-5"
      number="2.7"
      title="An AM signal is a carrier whose envelope copies the audio, and a diode plus an RC filter recovers the envelope."
      note="The carrier frequency is exaggerated (real AM carriers are hundreds of times faster than the audio). The audio is carried entirely by the two sidebands."
    >
      <PanelGrid>
        <Panel title="1. AM wave (time)">
          <Plane bare clip={false} equal={false} x={[0, 2]} y={[-1.8, 1.8]} aspect={0.62} maxHeight={260} label="AM wave with carrier 20 kilohertz, audio 1 kilohertz and modulation 0.5 over 2 milliseconds, with the envelope plus and minus 1 plus 0.5 cosine as dashed lines.">
            <Axes x={[0, 2]} y={[-1.8, 1.8]} xTicks={xt} yTicks={linTicks(-1.5, 1.5, 4)} xLabel="t (ms)" yLabel="V" />
            <Clipped>
              <Curve pts={toPts(wave)} series="lib-c1" width={1.2} />
              <Curve pts={sampleFn(env, 0, 2, 200)} muted dashed width={1.6} />
              <Curve pts={sampleFn((t) => -env(t), 0, 2, 200)} muted dashed width={1.6} />
            </Clipped>
          </Plane>
        </Panel>
        <Panel title="2. Spectrum">
          <Plane bare clip={false} equal={false} x={[17, 23]} y={[0, 1.3]} aspect={0.62} maxHeight={260} label="Spectrum of the AM wave: a carrier line of height 1 at 20 kilohertz and two sideband lines of height 0.25 at 19 and 21 kilohertz.">
            <Axes x={[17, 23]} y={[0, 1.3]} xTicks={[17, 18, 19, 20, 21, 22, 23].map((v) => ({ v, label: String(v) }))} yTicks={[0, 0.25, 0.5, 0.75, 1].map((v) => ({ v, label: String(v) }))} xLabel="f (kHz)" yLabel="amplitude" />
            <Clipped>
              <Segment a={[20, 0]} b={[20, 1]} className="stroke-[var(--lib-c2)]" width={3} />
              <Segment a={[19, 0]} b={[19, 0.25]} className="stroke-[var(--lib-c3)]" width={3} />
              <Segment a={[21, 0]} b={[21, 0.25]} className="stroke-[var(--lib-c3)]" width={3} />
            </Clipped>
            <Marks pts={[[20, 1]]} series="lib-c2" r={3.6} />
            <Marks pts={[[19, 0.25], [21, 0.25]]} series="lib-c3" r={3.6} />
            <PlaneText at={[20, 1]} anchor="middle" offset={[0, -8]} series="lib-c2">carrier</PlaneText>
            <PlaneText at={[19, 0.25]} anchor="end" offset={[-5, -20]} series="lib-c3">lower</PlaneText>
            <PlaneText at={[19, 0.25]} anchor="end" offset={[-5, -6]} series="lib-c3">sideband</PlaneText>
            <PlaneText at={[21, 0.25]} anchor="start" offset={[5, -20]} series="lib-c3">upper</PlaneText>
            <PlaneText at={[21, 0.25]} anchor="start" offset={[5, -6]} series="lib-c3">sideband</PlaneText>
          </Plane>
        </Panel>
        <Panel title="3. After an ideal diode">
          <Plane bare clip={false} equal={false} x={[0, 2]} y={[0, 1.8]} aspect={0.62} maxHeight={260} label="The AM wave after an ideal diode: only the positive half of each carrier cycle remains.">
            <Axes x={[0, 2]} y={[0, 1.8]} xTicks={xt} yTicks={linTicks(0, 1.5, 4)} xLabel="t (ms)" yLabel="V" />
            <Clipped>
              <Curve pts={toPts(rect)} series="lib-c1" width={1.2} />
            </Clipped>
          </Plane>
        </Panel>
        <Panel title="4. After the RC filter (RLCF = 20 µs)">
          <Plane bare clip={false} equal={false} x={[0, 2]} y={[0, 1.8]} aspect={0.62} maxHeight={260} label="Detector output: the capacitor follows the peaks and discharges slowly, recovering the audio envelope shown as a dotted grey curve.">
            <Axes x={[0, 2]} y={[0, 1.8]} xTicks={xt} yTicks={linTicks(0, 1.5, 4)} xLabel="t (ms)" yLabel="V" />
            <Clipped>
              <Curve pts={sampleFn(env, 0, 2, 200)} muted dotted width={1.8} />
              <Curve pts={toPts(det)} series="lib-c4" width={2.4} />
            </Clipped>
            <PlaneText at={[2, 1.8]} anchor="end" offset={[-4, 22]} series="lib-c4">audio recovered</PlaneText>
          </Plane>
        </Panel>
      </PanelGrid>
      <Key items={[{ role: 'c1', text: 'carrier / rectified wave' }, { role: 'muted', text: 'envelope 1 + 0.5 cos(ωm t)', dashed: true }, { role: 'c2', text: 'carrier line' }, { role: 'c3', text: 'sideband lines' }, { role: 'c4', text: 'detector output' }]} />
    </Fig>
  )
}

/* ───────────────────────── i2-3 : detector capacitor ───────────────────────── */

const I23_DEFAULT = { m: 0.8, fm: 5000, rcUs: 10 }
const N_SIM = 2400

function I23() {
  const [s, setS] = useState(I23_DEFAULT)
  const set = (k: keyof typeof I23_DEFAULT) => (v: number) => setS((o) => ({ ...o, [k]: v }))
  const rc = s.rcUs * 1e-6
  const limit = detectorLimit(s.m, s.fm)
  const fc = 1 / (2 * Math.PI * rc)
  const follows = rc <= limit
  const total = 3 / s.fm
  const dt = total / N_SIM
  const sim = useMemo(() => {
    const fcar = 40 * s.fm
    const v = Array.from({ length: N_SIM + 1 }, (_, k) => amWave(k * dt, s.m, s.fm, fcar))
    const out = peakFollower(v.map((y) => Math.max(y, 0)), dt, rc)
    return { v, out }
  }, [s.m, s.fm, rc, dt])
  const tScale = total * 1e3
  const toPts = (a: number[]): Pt[] => a.map((y, k) => [k * dt * 1e3, y] as Pt)
  // stretches where the output lies more than 2 percent above the envelope (after the first two carrier cycles of start-up)
  const runs: [number, number][] = []
  let start: number | null = null
  const warm = 2 / (40 * s.fm)
  sim.out.forEach((y, k) => {
    const over = y > amEnvelope(k * dt, s.m, s.fm) * 1.02 + 1e-9 && k * dt > warm
    if (over && start === null) start = k
    if (!over && start !== null) {
      runs.push([start, k])
      start = null
    }
  })
  if (start !== null) runs.push([start, N_SIM])
  const env = (t: number) => amEnvelope(t * 1e-3, s.m, s.fm)
  const xt = linTicks(0, tScale, 5, (v) => String(Number(v.toPrecision(3))))
  return (
    <Fig
      id="i2-3"
      number="2.8"
      kind="Interactive"
      title="Does the detector capacitor keep up with the envelope?"
      note="The dashed curve is the true envelope and the thick curve is the detector output. The shaded stretches mark where the capacitor cannot discharge fast enough to follow a falling envelope."
    >
      <ControlGrid>
        <NumFld label="Modulation depth m" value={s.m} min={0.1} max={0.95} step={0.05} accMin={0.1} accMax={1} outsideMessage="m limited to 0.10 to 1.00" onChange={set('m')} />
        <NumFld label="Audio frequency fm" unit="Hz" value={s.fm} min={400} max={5000} log onChange={set('fm')} />
        <NumFld label="RL·CF" unit="µs" value={s.rcUs} min={1} max={200} log onChange={set('rcUs')} />
      </ControlGrid>
      <div className="mt-4">
        <Plane bare clip={false} equal={false} x={[0, tScale]} y={[-1.2, 2.1]} aspect={0.6} maxHeight={340} label={`Detector output against the AM envelope over three audio periods, m = ${fix(s.m, 2)}, fm = ${fix(s.fm, 0)} hertz, RL CF = ${fix(s.rcUs, 1)} microseconds. Status: ${follows ? 'follows the envelope' : 'diagonal clipping'}.`}>
          <Axes x={[0, tScale]} y={[-1.2, 2.1]} xTicks={xt} yTicks={[-1, 0, 1, 2].map((v) => ({ v, label: v < 0 ? '−1' : String(v) }))} xLabel="t (ms)" yLabel="V" />
          <Clipped>
            {runs.map(([a, b], k) => (
              <Poly key={k} pts={[[a * dt * 1e3, -1.2], [b * dt * 1e3, -1.2], [b * dt * 1e3, 2.1], [a * dt * 1e3, 2.1]]} series="lib-c3" opacity={0.25} width={0} />
            ))}
            <Curve pts={toPts(sim.v)} muted width={0.8} opacity={0.6} />
            <Curve pts={sampleFn(env, 0, tScale, 300)} muted dashed width={1.6} />
            <Curve pts={toPts(sim.out)} series="lib-c1" width={3} />
          </Clipped>
        </Plane>
        <Key items={[{ role: 'muted', text: 'carrier (drawn at 40 fm so the cycles can be seen)' }, { role: 'muted', text: 'envelope', dashed: true }, { role: 'c1', text: 'detector output' }, { role: 'c3', text: 'clipping: output > envelope by more than 2 %' }]} />
      </div>
      <StatGrid cols={3} className="mt-4">
        <Stat label="Limit RL·CF,max = √(1−m²)/(m·2πfm)" value={s.m >= 1 ? '0' : `${fix(limit * 1e6, 2)} µs`} />
        <Stat label="Filter corner 1/(2π RL CF)" value={`${fix(fc / 1e3, 2)} kHz`} />
        <Stat label="Audio attenuation at fm" value={`${fix(audioAttenuationDb(s.fm, rc), 2)} dB`} />
        <Stat label="Carrier attenuation at 455 kHz" value={`${fix(audioAttenuationDb(DETECTOR_CARRIER_HZ, rc), 2)} dB`} />
        <Stat label="Largest CF for RL = 27 kΩ" value={s.m >= 1 ? '0' : `${fix((limit / 27e3) * 1e9, 3)} nF`} />
      </StatGrid>
      <p role="status" className="mt-3 text-sm text-ink">
        {s.m >= 1 ? 'no finite capacitor can follow 100 percent modulation at all instants' : follows ? 'follows the envelope' : 'diagonal clipping'}
      </p>
      <div className="mt-4">
        <ResetButton onClick={() => setS(I23_DEFAULT)} />
      </div>
    </Fig>
  )
}

/* ───────────────────────── f2-6 : cascaded tuned circuits ───────────────────────── */

function F26() {
  const cols = ['lib-c1', 'lib-c2', 'lib-c3'] as const
  const roles = ['c1', 'c2', 'c3'] as const
  const strokes = ['stroke-[var(--lib-c1)]', 'stroke-[var(--lib-c2)]', 'stroke-[var(--lib-c3)]']
  const ns = [1, 2, 3]
  const uc = ns.map(cascadeCrossing)
  const xt = [-4, -3, -2, -1, 0, 1, 2, 3, 4].map((v) => ({ v, label: v < 0 ? `−${-v}` : String(v) }))
  const xt2 = [-4, -2, 0, 2, 4].map((v) => ({ v, label: `${v > 0 ? '+' : v < 0 ? '−' : ''}${Math.abs(v * 5)} kHz` }))
  return (
    <Fig
      id="f2-6"
      number="2.9"
      title="Two identical tuned circuits in cascade give a narrower passband and steeper skirts than one."
      note="Plotted against normalised offset so that the curves are independent of f_0 and Q. The price of the narrower passband is attenuation of the top of the audio band, as in the laboratory's second detector experiment."
    >
      <Plane bare clip={false} equal={false} x={[-4, 4]} y={[-40, 0]} aspect={0.8} maxHeight={380} label="Response of one, two and three identical tuned circuits in cascade against normalised offset u from minus 4 to plus 4, in decibels from 0 down to minus 40. The minus 3.01 decibel crossings are at u = 1, 0.6436 and 0.5098. At u = 4 the attenuations are minus 12.30, minus 24.61 and minus 36.91 decibels.">
        <Axes x={[-4, 4]} y={[-40, 0]} xTicks={xt} xTicks2={xt2} yTicks={[0, -10, -20, -30, -40].map((v) => ({ v, label: v === 0 ? '0' : `−${-v}` }))} xLabel="u = 2Q(f − f0)/f0" yLabel="dB" />
        <Clipped>
          <HLine y={-3.01} series="lib-ink" dotted />
          {ns.map((n, k) => (
            <Curve key={n} pts={sampleFn((u) => cascadeDb(u, n), -4, 4, 400)} series={cols[k]} width={2.4} />
          ))}
          {uc.map((u, k) => (
            <g key={`c${k}`}>
              <Segment a={[u, -3.01]} b={[u, -40]} className={strokes[k]} width={1.2} dashed />
              <Segment a={[-u, -3.01]} b={[-u, -40]} className={strokes[k]} width={1.2} dashed />
            </g>
          ))}
          <Marks pts={uc.map((u) => [u, -3.01] as Pt)} series="lib-c4" r={3.6} />
          <Marks pts={ns.map((n) => [4, cascadeDb(4, n)] as Pt)} series="lib-c4" r={3.6} />
        </Clipped>
        {ns.map((n, k) => (
          <PlaneText key={n} at={[4, cascadeDb(4, n)]} anchor="end" offset={[-8, -6]} series={cols[k]}>{`${fix(cascadeDb(4, n), 2)} dB`}</PlaneText>
        ))}
        <PlaneText at={[3.95, -25]} anchor="end" offset={[-2, 0]}>steeper skirts</PlaneText>
      </Plane>
      <Key items={ns.map((n, k) => ({ role: roles[k], text: `${n === 1 ? 'one circuit' : n === 2 ? 'two circuits' : 'three circuits'}: −3.01 dB at u = ±${fix(uc[k], 4)}, width ${fix(2 * uc[k] * 5, 2)} kHz` }))} />
      <p className="mt-2 text-sm text-ink-muted">Lower axis: offset in kHz for a 10 kHz single-circuit bandwidth at 455 kHz (u = 1 is 5 kHz). At 5 kHz offset one circuit is {fix(cascadeDb(1, 1), 2)} dB down and two circuits are {fix(cascadeDb(1, 2), 2)} dB down.</p>
    </Fig>
  )
}

export function Ch02Visual({ id }: { id: string }) {
  switch (id) {
    case 'f2-1':
      return <F21 />
    case 'f2-2':
      return <F22 />
    case 'i2-1':
      return <I21 />
    case 'f2-3':
      return <F23 />
    case 'f2-4':
      return <F24 />
    case 'i2-2':
      return <I22 />
    case 'f2-5':
      return <F25 />
    case 'i2-3':
      return <I23 />
    case 'f2-6':
      return <F26 />
    default:
      return null
  }
}
