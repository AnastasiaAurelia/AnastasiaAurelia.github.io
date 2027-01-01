import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, Toggle } from '@/components/long-form/chart-kit'
import { ActionButton, Arrow, ButtonRow, Dot, ParamPlot, Plane, PlaneText, Poly, PolyLine, Ring, fmt } from '@/components/library/viz-kit'
import { Curve, HLine, VLine, sampleFn, type Pt as XY } from '@/components/library/plot-kit'
import { Dt, Fig, Frame, ISrc, Key, PDot, Panel, PanelGrid, Reading, Res, T, Table, VSrc, WARN, Wire } from './shared'
import { Cap, Ind } from './rlc-symbols'
import { Axes, type AxisTick } from './axes'
import { Fld } from './controls'
import { sig } from './fmt'
import {
  criticalR,
  envelopeAmp,
  extremes,
  f92Env,
  f92Extremum,
  f92Imag,
  f92V,
  f93V,
  f94Sol,
  firstExtreme,
  halfPower,
  overshoot,
  resonanceH,
  rlcRoots,
  runSolution,
  settling,
  solve,
  window as plotWindow,
  type Rlc,
  type Topology,
} from './math-ch09'

const W0 = 1e4
const MINUS = (s: string): string => s.replace('-', '−')

/* ───────────────────────── f9-1 : root locus ───────────────────────── */

const LOCUS_MARKS = [0, 20, 100, 150, 200, 250, 500, 1000]

function rootsText(R: number): string {
  const r = rlcRoots(R)
  if (r[0].im !== 0) return `${MINUS(sig(r[0].re, 5))} ± j${sig(r[0].im, 5)}`
  if (Math.abs(r[0].re - r[1].re) < 1e-6) return `${MINUS(sig(r[0].re, 5))} (double)`
  return `${MINUS(sig(r[0].re, 5))} and ${MINUS(sig(r[1].re, 5))}`
}

function F91Fig() {
  const xT: AxisTick[] = [-25000, -20000, -15000, -10000, -5000, 0, 2000].filter((v) => v <= 2000).map((v) => ({ v, label: v === 0 ? '0' : `${MINUS(String(v / 1000))}k` }))
  const yT: AxisTick[] = [-10000, -5000, 0, 5000, 10000].map((v) => ({ v, label: v === 0 ? '0' : `${MINUS(String(v / 1000))}k` }))
  const arcAt = (r: number): [number, number] => {
    // upper-arc point for resistance r (0 ≤ r ≤ 200): s = −α + jωd on the circle |s| = ω₀
    const q = rlcRoots(r)[0]
    return [q.re, q.im]
  }
  const lab: Record<number, { anchor: 'start' | 'end' | 'middle'; off: [number, number] }> = {
    0: { anchor: 'start', off: [8, -6] },
    20: { anchor: 'end', off: [-8, -8] },
    100: { anchor: 'end', off: [-8, -8] },
    150: { anchor: 'end', off: [-8, -4] },
  }
  return (
    <Fig
      id="f9-1"
      number="9.1"
      title="The roots of the series RLC characteristic equation as the resistance grows from 0 to 1000 Ω."
      note="Each dot is a root of s² + (R/L)s + 1/LC = 0 for the labelled resistance. Horizontal distance from the imaginary axis is the decay rate; height is the frequency of oscillation. The roots stay on the circle until critical damping, then split; the slow real root heads back toward the origin."
    >
      <Plane bare clip={false} x={[-26000, 2000]} y={[-12000, 12000]} equal aspect={0.9} maxHeight={520} label="Complex plane of the roots of s² + (R/L)s + 1/LC = 0 with L = 10 mH and C = 1 μF, equal scaling, real axis from −26000 to 2000 per second and imaginary axis from −12000 to 12000 radians per second. For R from 0 to 200 ohms the roots run along the left half of the circle |s| = 10⁴ from ±j10000 to the double root −10000 at R = 200 (critical damping). For larger R they split along the real axis: one root moves back toward the origin (−5000 at 250 ohms, −2087 at 500, −1010 at 1000) and the other runs off the left edge (−20000 at 250 ohms, −47913 at 500, −98990 at 1000).">
        <Axes x={[-26000, 2000]} y={[-12000, 12000]} xTicks={xT} yTicks={yT} xLabel="Re s (s⁻¹)" yLabel="Im s (rad/s)" zeroAxes />
        <Poly pts={[[-26000, -12000], [0, -12000], [0, 12000], [-26000, 12000]]} series="lib-c3" opacity={0.06} width={0} />
        <ParamPlot p={(th) => [W0 * Math.cos(th), W0 * Math.sin(th)]} t={[0, 2 * Math.PI]} series="lib-c3" dashed samples={240} />
        <ParamPlot p={(th) => [W0 * Math.cos(th), W0 * Math.sin(th)]} t={[Math.PI / 2, (3 * Math.PI) / 2]} series="lib-c1" width={3} samples={160} />
        <PolyLine pts={[[-10000, 0], [0, 0]]} series="lib-c1" width={3} />
        <PolyLine pts={[[-10000, 0], [-26000, 0]]} series="lib-c2" width={3} />
        {/* direction of increasing R */}
        <Arrow from={arcAt(50)} to={arcAt(60)} series="lib-c1" width={2.5} />
        <Arrow from={[arcAt(50)[0], -arcAt(50)[1]]} to={[arcAt(60)[0], -arcAt(60)[1]]} series="lib-c1" width={2.5} />
        <Arrow from={[-8800, 0]} to={[-7000, 0]} series="lib-c1" width={2.5} />
        <Arrow from={[-12500, 0]} to={[-14500, 0]} series="lib-c2" width={2.5} />
        <Arrow from={[-23500, 0]} to={[-25800, 0]} series="lib-c2" width={2.5} />
        {LOCUS_MARKS.filter((R) => R < 200).map((R) => {
          const [re, im] = arcAt(R)
          const l = lab[R]
          return (
            <g key={R}>
              <Dot at={[re, -im]} r={4} className="fill-ink" />
              <PDot at={[re, im]} series="lib-c1" r={5} label={`R=${R}`} offset={l.off} anchor={l.anchor} />
            </g>
          )
        })}
        <Ring at={[-10000, 0]} series="lib-c4" r={9} width={2.5} label="critical, R = 200 Ω" labelOffset={[-8, 26]} />
        <PDot at={[-10000, 0]} series="lib-c1" r={4} />
        {[250, 500, 1000].flatMap((R) => rlcRoots(R).map((q, k) => ({ R, re: q.re, k }))).filter((q) => q.re > -26000).map((q) => (
          <PDot key={`${q.R}-${q.k}`} at={[q.re, 0]} series="lib-c2" r={5} label={`${q.R}`} offset={q.R === 500 ? [0, 20] : [0, -10]} anchor="middle" />
        ))}
        <PlaneText at={[-7300, -9400]} anchor="end" series="lib-c3" offset={[0, 0]}>|s| = ω₀</PlaneText>
        <PlaneText at={[-25800, -10800]} anchor="start" series="lib-c3" offset={[0, 0]}>decaying</PlaneText>
      </Plane>
      <Key items={[{ role: 'c1', text: 'complex pair (upper root labelled; its mirror below)' }, { role: 'c2', text: 'real roots (the fast root s₂ runs off the left edge: −47 913 at 500 Ω, −98 990 at 1000 Ω)' }, { role: 'c3', text: 'circle |s| = ω₀ and the decaying left half-plane', dashed: true }, { role: 'c4', text: 'critical damping, R = 200 Ω' }]} />
      <Reading items={['Re s is the decay rate (s⁻¹); Im s is the oscillation frequency (rad/s). Arrowheads show the direction of increasing R.']} />
      <div className="mt-3">
        <Table caption="Marked root pairs" head={['R (Ω)', 'roots (s⁻¹)']} rows={LOCUS_MARKS.map((R) => [String(R), rootsText(R)])} />
      </div>
    </Fig>
  )
}

/* ───────────────────────── f9-2 : the 20 Ω circuit ───────────────────────── */

const MS = 1e3

function F92Fig() {
  const ex = [1, 2, 3, 4].map(f92Extremum)
  const vms = (tms: number) => f92V(tms / MS)
  const td = ex[2].t - ex[0].t
  return (
    <Fig
      id="f9-2"
      number="9.2"
      title="The underdamped step response of the 20 Ω circuit, its envelope and its peaks."
      note="Upper: capacitor voltage after a 5 V step. Lower: loop current. The dashed envelope shrinks with time constant 1/α = 1 ms; the peaks are one damped period, 631.5 μs, apart. Overshoot 72.9%."
    >
      <Panel title="Capacitor voltage v(t)">
        <Plane x={[0, 4]} y={[0, 10]} equal={false} aspect={0.62} maxHeight={420} tickStep={[0.5, 1]} axisLabels={['t (ms)', 'v (V)']} label="Underdamped step response of the 20 ohm circuit over 4 milliseconds: v(t) = 5 − 5.025 e^(−1000t) cos(9949.9t − 0.1002) volts, between the envelope curves 5 ± 5.025 e^(−αt). Extrema at 315.7 μs (8.646 V), 631.5 μs (2.341 V), 947.2 μs (6.939 V) and 1263.0 μs (3.586 V). The lossless peak would be 10 V.">
          <HLine y={10} series="lib-ink" dotted />
          <HLine y={5} series="lib-c3" />
          <Curve pts={sampleFn((t) => f92Env(t / MS, 1), 0, 4, 120)} series="lib-c3" dashed width={1.75} />
          <Curve pts={sampleFn((t) => f92Env(t / MS, -1), 0, 4, 120)} series="lib-c3" dashed width={1.75} />
          <Curve pts={sampleFn(vms, 0, 4, 800)} series="lib-c1" width={3} />
          {ex.map((e, k) => (
            <PDot key={k} at={[e.t * MS, e.v]} series="lib-c4" r={5} label={`${fmt(e.v, 3)} V`} offset={k % 2 === 0 ? [8, -8] : [8, 18]} />
          ))}
          <PolyLine pts={[[ex[0].t * MS, 9.4], [ex[2].t * MS, 9.4]]} series="lib-ink" width={1.5} />
          <PolyLine pts={[[ex[0].t * MS, 9.2], [ex[0].t * MS, 9.6]]} series="lib-ink" width={1.5} />
          <PolyLine pts={[[ex[2].t * MS, 9.2], [ex[2].t * MS, 9.6]]} series="lib-ink" width={1.5} />
          <PlaneText at={[(ex[0].t + ex[2].t) * 0.5 * MS, 9.4]} anchor="middle" offset={[0, -6]}>T_d = {fmt(td * 1e6, 1)} μs</PlaneText>
          <VLine x={1} from={0} to={5} series="lib-ink" dotted />
          <PlaneText at={[1, 0.5]} offset={[6, 0]}>1/α = 1 ms</PlaneText>
          <PlaneText at={[4, 5.8]} anchor="end" series="lib-c3" offset={[-2, 0]}>5 ± 5.025 e^(−αt)</PlaneText>
          <PlaneText at={[4, 5]} anchor="end" series="lib-c3" offset={[-2, 15]}>V_I</PlaneText>
          <PlaneText at={[4, 10]} anchor="end" offset={[-2, 14]} className="fill-ink-muted text-[12px]">lossless peak</PlaneText>
        </Plane>
      </Panel>
      <div className="mt-4">
        <Panel title="Loop current i(t)">
          <Plane x={[0, 4]} y={[-50, 50]} equal={false} aspect={0.4} maxHeight={260} tickStep={[0.5, 25]} axisLabels={['t (ms)', 'i (mA)']} label="Loop current i(t) = 50.25 e^(−1000t) sin(9949.9t) milliamps over 4 milliseconds; the first maximum is 43.13 milliamps at 147.8 microseconds.">
            <HLine y={0} series="lib-ink" dashed={false} />
            <Curve pts={sampleFn((t) => f92Imag(t / MS), 0, 4, 800)} series="lib-c2" width={2.5} />
            <PDot at={[0.1478, 43.13]} series="lib-c4" r={5} label="43.13 mA" offset={[8, -4]} />
          </Plane>
        </Panel>
      </div>
      <Key items={[{ role: 'c1', text: 'capacitor voltage' }, { role: 'c2', text: 'loop current' }, { role: 'c3', text: 'envelope 5 ± 5.025 e^(−αt) and V_I', dashed: true }, { role: 'c4', text: 'extrema' }]} />
    </Fig>
  )
}

/* ───────────────────────── f9-3 : four resistances ───────────────────────── */

function F93Fig() {
  const settle = (R: number) => {
    const s = settling(runSolution(R))
    return s.kind === 'time' ? s.t : NaN
  }
  const t200 = settle(200)
  const t20 = settle(20)
  const t1000 = settle(1000)
  const f = (fn: (t: number) => number) => (t: number) => fn(t / MS)
  return (
    <Fig
      id="f9-3"
      number="9.3"
      title="Four step responses of the same L and C with different resistances."
      note="Capacitor voltage after a 5 V step for four resistors. The lossless circuit swings between 0 and 10 V forever; the 20 Ω circuit rings; the 200 Ω circuit is critically damped; the 1000 Ω circuit creeps. The critically damped curve settles first."
    >
      <Key
        items={[
          { role: 'muted', text: 'R = 0 (lossless)', dashed: true },
          { role: 'c1', text: 'R = 20 Ω (underdamped)' },
          { role: 'c3', text: 'R = 200 Ω (critical)' },
          { role: 'c2', text: 'R = 1000 Ω (overdamped)' },
          { role: 'c4', text: '±2% band' },
        ]}
      />
      <Plane x={[0, 4]} y={[0, 10.5]} equal={false} aspect={0.62} maxHeight={440} tickStep={[0.5, 1]} axisLabels={['t (ms)', 'v (V)']} label={`Capacitor voltage after a 5 V step for R = 0 (lossless, swings 0 to 10 V), R = 20 (rings), R = 200 (critically damped) and R = 1000 ohms (creeps). The 2% band 4.9 to 5.1 V is shaded. Settling times: ${fmt(t200 * 1e6, 1)} microseconds for 200 ohms, ${fmt(t20 * 1e3, 2)} ms for 20 ohms, ${fmt(t1000 * 1e3, 2)} ms for 1000 ohms.`}>
        <Poly pts={[[0, 4.9], [4, 4.9], [4, 5.1], [0, 5.1]]} series="lib-c4" opacity={0.15} width={0} />
        <Curve pts={sampleFn(f(f93V.r0), 0, 4, 800)} series="lib-ink" muted dashed width={1.25} />
        <Curve pts={sampleFn(f(f93V.r20), 0, 4, 800)} series="lib-c1" width={2.5} />
        <Curve pts={sampleFn(f(f93V.r1000), 0, 4, 400)} series="lib-c2" width={2.5} />
        <Curve pts={sampleFn(f(f93V.r200), 0, 4, 400)} series="lib-c3" width={3.5} />
        {[{ t: t200, s: 'lib-c3', txt: `${fmt(t200 * 1e6, 1)} μs`, dy: -22 }, { t: t20, s: 'lib-c1', txt: `${fmt(t20 * 1e3, 2)} ms`, dy: -38 }, { t: t1000, s: 'lib-c2', txt: `${fmt(t1000 * 1e3, 2)} ms`, dy: -54 }].map((m) => (
          <g key={m.s}>
            <PolyLine pts={[[m.t * MS, 0], [m.t * MS, 0.45]]} series={m.s as 'lib-c1'} width={3} />
            <PlaneText at={[m.t * MS, 0]} anchor={m.t * MS > 3 ? 'end' : 'start'} series={m.s as 'lib-c1'} offset={[m.t * MS > 3 ? 6 : 6, m.dy + 8]}>{m.txt}</PlaneText>
          </g>
        ))}
        <PlaneText at={[4, 5]} anchor="end" series="lib-c4" offset={[-2, -10]}>±2%</PlaneText>
        <PlaneText at={[0.7, 10]} offset={[6, -2]} className="fill-ink-muted text-[12px]">R = 0 (lossless)</PlaneText>
      </Plane>
      <Reading items={['Ticks on the time axis mark the 2% settling times: the 200 Ω curve settles at 583.4 μs, the 20 Ω curve at 3.84 ms and the 1000 Ω curve at 3.88 ms.']} />
    </Fig>
  )
}

/* ───────────────────────── i9-1 : RLC builder ───────────────────────── */

interface Ui {
  topology: Topology
  R: number
  L: number // mH
  C: number // μF
  input: number // V (series) or mA (parallel)
  v0: number
  i0: number // mA
}
const SER: Ui = { topology: 'series', R: 20, L: 10, C: 1, input: 5, v0: 0, i0: 0 }
const PAR: Ui = { topology: 'parallel', R: 1000, L: 10, C: 1, input: 0, v0: 10, i0: 0 }

const toSi = (u: Ui): Rlc => ({ topology: u.topology, R: u.R, L: u.L * 1e-3, C: u.C * 1e-6, input: u.topology === 'series' ? u.input : u.input * 1e-3, v0: u.v0, i0: u.i0 * 1e-3 })

function Topo({ topology }: { topology: Topology }) {
  if (topology === 'series') {
    return (
      <Frame w={190} h={116} maxWidth={260} label="Series RLC loop: a voltage step source V_I, a resistor R, an inductor L and a capacitor C in one loop; the loop current i flows through all of them and the output is the capacitor voltage v.">
        <VSrc at={[26, 62]} plus="up" r={13} />
        <Wire pts={[[26, 49], [26, 24], [46, 24]]} />
        <Res a={[46, 24]} b={[84, 24]} />
        <Ind a={[84, 24]} b={[132, 24]} />
        <Wire pts={[[132, 24], [162, 24], [162, 40]]} />
        <Cap a={[162, 40]} b={[162, 84]} role="c1" />
        <Wire pts={[[162, 84], [162, 100], [26, 100], [26, 75]]} />
        <T x={65} y={14} role="c1" bold>R</T>
        <T x={108} y={14} role="c1" bold>L</T>
        <T x={176} y={66} anchor="start" role="c1" bold>C</T>
        <T x={40} y={66} anchor="start" role="c2" bold>V_I</T>
        <T x={94} y={116} role="muted">series, output v across C</T>
      </Frame>
    )
  }
  return (
    <Frame w={190} h={116} maxWidth={260} label="Parallel RLC circuit: a current step source I_S, a resistor R, an inductor L and a capacitor C all connected across the same two nodes; the output is the node voltage v.">
      <Wire pts={[[26, 20], [172, 20]]} />
      <Wire pts={[[26, 92], [172, 92]]} />
      <ISrc at={[26, 56]} dir={[0, -1]} r={13} />
      <Wire pts={[[26, 20], [26, 43]]} />
      <Wire pts={[[26, 69], [26, 92]]} />
      <Res a={[70, 20]} b={[70, 92]} />
      <Ind a={[112, 20]} b={[112, 92]} />
      <Cap a={[154, 20]} b={[154, 92]} role="c1" />
      <Dt at={[70, 20]} />
      <Dt at={[112, 20]} />
      <Dt at={[70, 92]} />
      <Dt at={[112, 92]} />
      <T x={82} y={60} anchor="start" role="c1" bold>R</T>
      <T x={124} y={60} anchor="start" role="c1" bold>L</T>
      <T x={166} y={60} anchor="start" role="c1" bold>C</T>
      <T x={38} y={60} anchor="start" role="c2" bold>I_S</T>
      <T x={94} y={112} role="muted">parallel, output v across all</T>
    </Frame>
  )
}

function I91Fig() {
  const [u, setU] = useState<Ui>(SER)
  const [trail, setTrail] = useState<{ re: number; im: number }[][]>([])
  const [note, setNote] = useState<string | null>(null)
  const ser = u.topology === 'series'
  const sol = useMemo(() => solve(toSi(u)), [u])
  const win = useMemo(() => plotWindow(sol), [sol])
  const normRoots = (s: typeof sol) => s.roots.map((r) => ({ re: r.re / s.w0, im: r.im / s.w0 }))
  const roots = normRoots(sol)
  const update = (patch: Partial<Ui>) => {
    setNote(null)
    setU((q) => {
      const next = { ...q, ...patch }
      const a = solve(toSi(q))
      const b = solve(toSi(next))
      const moved = Math.abs(a.alpha / a.w0 - b.alpha / b.w0) > 1e-12 || Math.abs(a.w0 - b.w0) > 1e-9
      if (moved) setTrail((tr) => [...tr, normRoots(a)].slice(-40))
      return next
    })
  }
  const setTopology = (t: Topology) => {
    setNote(null)
    setTrail([])
    setU((q) => ({ ...(t === 'series' ? SER : PAR), L: q.L, C: q.C }))
  }
  const critical = () => {
    const rc = criticalR(u.topology, u.L * 1e-3, u.C * 1e-6)
    const lo = ser ? 0 : 10
    const hi = ser ? 1000 : 20000
    const R = Math.min(hi, Math.max(lo, rc))
    setNote(R === rc ? null : `Critical R = ${sig(rc, 4)} Ω is outside the slider range; R set to ${sig(R, 4)} Ω.`)
    setTrail((tr) => [...tr, roots].slice(-40))
    setU((q) => ({ ...q, R }))
  }
  const data = useMemo(() => {
    const per = (2 * Math.PI) / (sol.wd ?? sol.w0)
    const n = Math.min(5000, Math.max(500, Math.ceil((win / per) * 16)))
    const tms: number[] = []
    const v: XY[] = []
    const i: XY[] = []
    for (let k = 0; k <= n; k++) {
      const t = (win * k) / n
      tms.push(t * MS)
      v.push([t * MS, sol.v(t)])
      i.push([t * MS, sol.i(t) * 1000])
    }
    return { v, i }
  }, [sol, win])
  const under = sol.damping === 'underdamped'
  const env = under ? envelopeAmp(sol) : 0
  const vals = data.v.map((p) => p[1])
  const vLo0 = Math.min(...vals, sol.vInf - (under ? env : 0))
  const vHi0 = Math.max(...vals, sol.vInf + (under ? env : 0))
  const vPad = Math.max((vHi0 - vLo0) * 0.08, 0.2)
  const iv = data.i.map((p) => p[1])
  const iLo0 = Math.min(...iv, 0)
  const iHi0 = Math.max(...iv, 0)
  const iPad = Math.max((iHi0 - iLo0) * 0.08, 0.2)
  const ext = useMemo(() => firstExtreme(sol, win), [sol, win])
  const set = useMemo(() => settling(sol), [sol])
  const zeroState = ser && u.v0 === 0 && u.i0 === 0 && u.input !== 0
  const ov = overshoot(sol)
  const casetxt = sol.damping === 'lossless' ? 'lossless (pure LC)' : sol.damping === 'critical' ? 'critically damped' : sol.damping
  const rootsTxt =
    sol.damping === 'critical'
      ? `${MINUS(sig(sol.roots[0].re, 5))} (double)`
      : sol.wd !== null
        ? `${MINUS(sig(sol.roots[0].re, 4))} ± j${sig(sol.wd, 5)}`
        : `${MINUS(sig(sol.roots[0].re, 5))} and ${MINUS(sig(sol.roots[1].re, 5))}`
  const overTxt =
    ov !== null && zeroState
      ? `${fmt(ov * 100, 1)}%`
      : zeroState
        ? '0% (no overshoot)'
        : ser
          ? 'n/a: non-zero initial state'
          : 'n/a: series zero-state only'
  const extTxt = ext ? `${fmt(ext.v, 3)} V at ${ext.t >= 1e-3 ? `${fmt(ext.t * 1e3, 3)} ms` : `${fmt(ext.t * 1e6, 1)} μs`}` : 'none in the plotted window'
  const setTxt = set.kind === 'time' ? `${sig(set.t * 1e3, 3)} ms` : set.kind === 'never' ? 'never settles' : 'already at rest'
  const Td = sol.wd ? (2 * Math.PI) / sol.wd : null
  const vAfter = Td ? sol.v(Td) : null
  const offScale = roots.some((r) => r.re < -3 - 1e-9)
  const tSeg = (win * MS) / 8
  const label = `Series or parallel RLC response: ${casetxt}, α = ${sig(sol.alpha, 4)} per second, ω₀ = ${sig(sol.w0, 4)} radians per second. ${sol.atRest ? 'Already at rest.' : `First extreme ${extTxt}.`}`
  const rMin = ser ? 0 : 10
  const rMax = ser ? 1000 : 20000
  return (
    <Fig
      id="i9-1"
      number="9.4"
      kind="Interactive"
      title="Build a series or parallel RLC circuit and watch its roots and its response."
      note="Choose a topology and component values. The upper panel is the capacitor voltage, the middle panel the current, the right panel the roots of s² + 2αs + ω₀² = 0. Dragging R moves the roots round the circle and along the real axis; the initial state changes where and how steeply the curve starts, never the roots."
    >
      <div className="flex flex-wrap items-end gap-4">
        <Toggle label="Topology" value={u.topology} onChange={(v) => setTopology(v as Topology)} options={[{ value: 'series', label: 'Series' }, { value: 'parallel', label: 'Parallel' }]} />
      </div>
      <div className="mt-4">
        <ControlGrid max={3}>
          <Fld name="R" label="Resistance R" value={u.R} min={rMin} max={rMax} step={ser ? 1 : 10} unit="Ω" dec={ser ? 0 : 0} onChange={(R) => update({ R })} />
          <Fld name="L" label="Inductance L" value={u.L} min={1} max={100} step={0.5} unit="mH" dec={1} onChange={(L) => update({ L })} />
          <Fld name="C" label="Capacitance C" value={u.C} min={0.1} max={10} step={0.1} unit="μF" dec={1} onChange={(C) => update({ C })} />
          {ser ? (
            <Fld name="V_I" label="Voltage step V_I" value={u.input} min={-10} max={10} step={0.1} unit="V" dec={1} onChange={(input) => update({ input })} />
          ) : (
            <Fld name="I_S" label="Current step I_S" value={u.input} min={-50} max={50} step={1} unit="mA" dec={0} onChange={(input) => update({ input })} />
          )}
          <Fld name="v(0)" label="Initial voltage v(0)" value={u.v0} min={-10} max={10} step={0.1} unit="V" dec={1} onChange={(v0) => update({ v0 })} />
          <Fld name="i(0)" label={ser ? 'Initial loop current i(0)' : 'Initial inductor current i(0)'} value={u.i0} min={-50} max={50} step={1} unit="mA" dec={0} onChange={(i0) => update({ i0 })} />
        </ControlGrid>
      </div>
      <ButtonRow label="Actions">
        <ActionButton onClick={critical}>Critical R</ActionButton>
        <ResetButton
          onClick={() => {
            setU(SER)
            setTrail([])
            setNote(null)
          }}
        />
      </ButtonRow>
      <div role="status" aria-live="polite" className="mt-3 space-y-1 text-sm">
        {note ? <p className={WARN}>{note}</p> : null}
        {sol.atRest ? <p className={WARN}>Already at rest: the response sits at its final value.</p> : null}
        {offScale ? <p className="text-ink-muted">One root lies beyond −3ω₀ and is off the root plot; its value is in the readouts.</p> : null}
      </div>
      <div className="mt-4">
        <PanelGrid>
          <div className="min-w-0 space-y-6">
            <Panel title={`Capacitor voltage v(t), ${casetxt}`}>
              <Plane x={[0, win * MS]} y={[vLo0 - vPad, vHi0 + vPad]} equal={false} aspect={0.55} maxHeight={300} axisLabels={['t (ms)', 'v (V)']} label={label}>
                <HLine y={sol.vInf} series="lib-c3" />
                {under ? <Curve pts={sampleFn((t) => sol.vInf + env * Math.exp(-sol.alpha * (t / MS)), 0, win * MS, 120)} series="lib-c3" dashed width={1.5} /> : null}
                {under ? <Curve pts={sampleFn((t) => sol.vInf - env * Math.exp(-sol.alpha * (t / MS)), 0, win * MS, 120)} series="lib-c3" dashed width={1.5} /> : null}
                <Curve pts={data.v} series="lib-c1" width={2.5} />
                <PolyLine pts={[[0, sol.v0], [tSeg, sol.v0 + (sol.dv0 / MS) * tSeg]]} series="lib-c4" width={3} />
                <PDot at={[0, sol.v0]} series="lib-c1" r={4.5} />
                <PlaneText at={[win * MS, sol.vInf]} anchor="end" series="lib-c3" offset={[-2, -6]}>v(∞)</PlaneText>
              </Plane>
            </Panel>
            <Panel title={ser ? 'Loop current i(t)' : 'Inductor current i_L(t)'}>
              <Plane x={[0, win * MS]} y={[iLo0 - iPad, iHi0 + iPad]} equal={false} aspect={0.4} maxHeight={220} axisLabels={['t (ms)', ser ? 'i (mA)' : 'i_L (mA)']} label={`${ser ? 'Loop' : 'Inductor'} current against time over ${fmt(win * MS, 2)} milliseconds.`}>
                <HLine y={0} series="lib-ink" dashed={false} />
                <Curve pts={data.i} series="lib-c2" width={2.5} />
              </Plane>
            </Panel>
          </div>
          <div className="min-w-0 space-y-4">
            <Panel title="Roots in units of ω₀">
              <Plane x={[-3, 0.2]} y={[-1.2, 1.2]} equal aspect={0.8} maxHeight={380} tickStep={[1, 0.5]} axisLabels={['Re s/ω₀', 'Im s/ω₀']} label={`Roots of s² + 2αs + ω₀² = 0 in units of ω₀: ${rootsTxt} (rad/s), on or inside the circle of radius 1.`}>
                <ParamPlot p={(th) => [Math.cos(th), Math.sin(th)]} t={[0, 2 * Math.PI]} series="lib-c3" dashed samples={160} />
                {trail.flat().map((r, k) => (
                  <Dot key={k} at={[r.re, r.im]} r={2} className="fill-ink-muted" />
                ))}
                {roots.map((r, k) => (
                  <PDot key={k} at={[r.re, r.im]} series="lib-c1" r={5.5} />
                ))}
              </Plane>
            </Panel>
            <Panel title="Circuit">
              <Topo topology={u.topology} />
            </Panel>
          </div>
        </PanelGrid>
      </div>
      <Key items={[{ role: 'c1', text: 'capacitor voltage, roots' }, { role: 'c2', text: ser ? 'loop current' : 'inductor current' }, { role: 'c3', text: 'final value, envelope, circle |s| = ω₀', dashed: true }, { role: 'c4', text: 'initial slope dv/dt(0)' }]} />
      <div className="mt-3">
        <StatGrid cols={4}>
          <Stat label="α" value={`${sig(sol.alpha, 4)} s⁻¹`} />
          <Stat label="ω₀" value={`${sig(sol.w0, 4)} rad/s`} />
          <Stat label="ω_d" value={sol.wd !== null ? `${sig(sol.wd, 5)} rad/s` : 'none (not oscillatory)'} />
          <Stat label="ζ = α/ω₀" value={fmt(sol.zeta, 3)} />
          <Stat label="Q = ω₀/2α" value={sol.Q === null ? 'unbounded (lossless)' : sig(sol.Q, 3)} />
          <Stat label="Case" value={casetxt} />
          <Stat label="Roots" value={`${rootsTxt} s⁻¹`} />
          <Stat label="Overshoot e^(−απ/ω_d)" value={overTxt} />
          <Stat label="First extreme of v" value={sol.atRest ? '—' : extTxt} />
          <Stat label="2% settling time" value={setTxt} />
          {!ser && Td !== null && vAfter !== null ? <Stat label="v after one period" value={`${fmt(vAfter, 2)} V at T_d = ${fmt(Td * 1e6, 1)} μs`} /> : null}
        </StatGrid>
      </div>
    </Fig>
  )
}

/* ───────────────────────── f9-4 : sketching by inspection ───────────────────────── */

const LAYERS = [
  'Initial value v(0) = 2 V and final value v(∞) = V_I = 5 V.',
  'Ringing period: ticks every 631.5 μs; Q = 5 gives about five cycles.',
  'Initial slope from the inductor current: i(0)/C = −2×10⁴ V/s.',
  'The exact curve: only the swing heights need the full solution.',
]

function F94Fig() {
  const ex = useMemo(() => extremes(f94Sol, 3.5e-3, 3), [])
  const vmin = ex[0]
  const vmax = ex[1]
  const Td = 0.6315
  const ticks = [1, 2, 3, 4, 5].map((k) => k * Td).filter((t) => t <= 3.5)
  const vms = (t: number) => f94Sol.v(t / MS)
  return (
    <Fig
      id="f9-4"
      number="9.5"
      title="Sketching a second-order response by inspection, layer by layer."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note="Endpoints, initial slope and ringing period come from inspection; the blue curve is the exact solution. The dip at the start comes from the negative initial inductor current; the overshoot height, 7.60 V, does not follow from inspection."
    >
      <ol className="mb-3 space-y-1 text-sm text-ink-muted" aria-label="The four layers">
        {LAYERS.map((l, k) => (
          <li key={k} className="flex items-start gap-2">
            <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-line-strong text-xs text-ink">{k + 1}</span>
            <span>{l}</span>
          </li>
        ))}
      </ol>
      <Plane x={[0, 3.5]} y={[0, 8.5]} equal={false} aspect={0.62} maxHeight={440} tickStep={[0.5, 1]} axisLabels={['t (ms)', 'v (V)']} label="Worked example 9.7: v(0) = 2 V, i(0) = −20 mA, R = 20 ohms, step to 5 V. Layer 1: the start point (0, 2 V) and the final value 5 V. Layer 2: ticks every 631.5 microseconds along 5 V and a bracket from 0 to 3.16 milliseconds, about Q = 5 cycles. Layer 3: the initial tangent with slope −2×10⁴ volts per second. Layer 4: the exact curve, which dips to 1.437 V at 55.9 μs and peaks at 7.599 V at 371.7 μs.">
        <HLine y={5} series="lib-c3" />
        {ticks.map((t) => (
          <PolyLine key={t} pts={[[t, 4.75], [t, 5.25]]} series="lib-c3" width={2} />
        ))}
        <PolyLine pts={[[0, 8.1], [5 * Td, 8.1]]} series="lib-ink" width={1.5} />
        <PolyLine pts={[[0, 7.9], [0, 8.3]]} series="lib-ink" width={1.5} />
        <PolyLine pts={[[5 * Td, 7.9], [5 * Td, 8.3]]} series="lib-ink" width={1.5} />
        <PolyLine pts={[[0, 2], [0.1, 0]]} series="lib-c4" width={3} />
        <Curve pts={sampleFn(vms, 0, 3.5, 900)} series="lib-c1" width={2.75} />
        <PDot at={[0, 2]} series="lib-c1" r={5} label="v(0) = 2 V" offset={[8, -8]} />
        <PDot at={[vmax.t * MS, vmax.v]} series="lib-c4" r={5} label={`${fmt(vmax.v, 3)} V: height needs the full solution`} offset={[10, -8]} />
        <PlaneText at={[3.5, 5]} anchor="end" series="lib-c3" offset={[-2, 16]}>v(∞) = V_I</PlaneText>
        <PlaneText at={[(5 * Td) / 2, 8.1]} anchor="middle" offset={[0, 16]}>about Q = 5 cycles</PlaneText>
        <PlaneText at={[0.1, 0.9]} anchor="start" series="lib-c4" offset={[6, 4]}>slope i(0)/C = −2×10⁴ V/s</PlaneText>
      </Plane>
      <div className="mx-auto mt-6 max-w-[28rem]">
        <Panel title="Inset: the first 150 μs">
          <div className="rounded-sm border border-line-strong p-1">
            <Plane x={[0, 0.15]} y={[0, 2.5]} equal={false} aspect={0.7} maxHeight={260} tickStep={[0.05, 0.5]} axisLabels={['t (ms)', 'v (V)']} label="Inset, 0 to 150 microseconds: the tangent v = 2 − 2×10⁴ t reaches 0 V at 100 microseconds; the exact curve starts at 2 V along the tangent, bottoms out at 1.437 V at 55.9 microseconds and turns upward.">
              <PolyLine pts={[[0, 2], [0.1, 0]]} series="lib-c4" width={2.5} />
              <Curve pts={sampleFn(vms, 0, 0.15, 150)} series="lib-c1" width={2.75} />
              <PDot at={[vmin.t * MS, vmin.v]} series="lib-c4" r={5} label={`min ${fmt(vmin.v, 3)} V at ${fmt(vmin.t * 1e6, 1)} μs`} offset={[10, 18]} />
              <PlaneText at={[0.1, 0]} anchor="end" series="lib-c4" offset={[-4, -8]}>0 V at 100 μs</PlaneText>
            </Plane>
          </div>
        </Panel>
      </div>
      <Key items={[{ role: 'c1', text: 'exact curve v(t) = 5 − e^(−1000t)(3 cos 9949.9t + 2.312 sin 9949.9t)' }, { role: 'c3', text: 'layer 1 and 2: v(∞), period ticks' }, { role: 'c4', text: 'layer 3 and 4: initial tangent, extrema' }]} />
    </Fig>
  )
}

/* ───────────────────────── f9-5 : resonance curves ───────────────────────── */

const LOG_X: [number, number] = [3, 5]

function F95Fig() {
  const xT: AxisTick[] = [{ v: 3, label: '10³' }, { v: 4, label: 'ω₀ = 10⁴' }, { v: 5, label: '10⁵' }]
  const minor: number[] = [3, 4].flatMap((d) => [2, 3, 4, 5, 6, 7, 8, 9].map((m) => d + Math.log10(m)))
  const yT: AxisTick[] = [0, 0.2, 0.4, 0.6, 0.8, 1].map((v) => ({ v, label: String(v) }))
  const h = (R: number) => (x: number) => resonanceH(R, 10 ** x)
  const lg = Math.log10
  const hp20 = halfPower(20)
  const hp100 = halfPower(100)
  const level = Math.SQRT1_2
  const spec: { R: number; hp: [number, number]; series: 'lib-c1' | 'lib-c2'; y: number; txt: string }[] = [
    { R: 20, hp: hp20, series: 'lib-c1', y: 0.55, txt: '2α = 2000 rad/s' },
    { R: 100, hp: hp100, series: 'lib-c2', y: 0.3, txt: '2α = 10 000 rad/s' },
  ]
  return (
    <Fig
      id="f9-5"
      number="9.6"
      title="Resonance curves of the series RLC circuit for Q = 5 and Q = 1."
      note="Ratio of resistor-voltage amplitude to source amplitude in sinusoidal steady state. Both curves peak at 1 at ω₀ = 10⁴ rad/s. The narrower curve belongs to the circuit that rings longer."
    >
      <Key items={[{ role: 'c1', text: 'R = 20 Ω, Q = 5, α = 1000 s⁻¹' }, { role: 'c2', text: 'R = 100 Ω, Q = 1, α = 5000 s⁻¹' }, { role: 'c3', text: 'half power 1/√2 = 0.7071', dashed: true }]} />
      <Plane bare clip={false} x={[LOG_X[0], LOG_X[1]]} y={[0, 1.05]} equal={false} aspect={0.62} maxHeight={440} label="Resonance curves H(ω) = R/√(R² + (ωL − 1/ωC)²) with L = 10 mH, C = 1 μF on a logarithmic frequency axis from 10³ to 10⁵ radians per second. Both peak at 1 at ω₀ = 10⁴. For R = 20 ohms (Q = 5) the half-power points are 9049.9 and 11049.9 rad/s, a width 2α = 2000. For R = 100 ohms (Q = 1) they are 6180.3 and 16180.3 rad/s, a width 2α = 10000. The curves are symmetric about ω₀ on the log axis.">
        <Axes x={LOG_X} y={[0, 1.05]} xTicks={xT} yTicks={yT} xGrid={minor} xLabel="ω (rad/s), log scale" yLabel="H(ω)" />
        <VLine x={4} series="lib-ink" dotted from={0} to={1.05} />
        <HLine y={level} series="lib-c3" from={3} to={5} />
        <Curve pts={sampleFn(h(20), 3, 5, 600)} series="lib-c1" width={2.75} />
        <Curve pts={sampleFn(h(100), 3, 5, 400)} series="lib-c2" width={2.75} />
        <PlaneText at={[5, level]} anchor="end" series="lib-c3" offset={[-2, -6]}>half power</PlaneText>
        {spec.map((s) => (
          <g key={s.R}>
            <Curve pts={[[lg(s.hp[0]), level], [lg(s.hp[0]), s.y]]} series={s.series} dotted width={1.5} />
            <Curve pts={[[lg(s.hp[1]), level], [lg(s.hp[1]), s.y]]} series={s.series} dotted width={1.5} />
            <Arrow from={[(lg(s.hp[0]) + lg(s.hp[1])) / 2 - 0.0001, s.y]} to={[lg(s.hp[0]), s.y]} series={s.series} width={2} />
            <Arrow from={[(lg(s.hp[0]) + lg(s.hp[1])) / 2 + 0.0001, s.y]} to={[lg(s.hp[1]), s.y]} series={s.series} width={2} />
            <PDot at={[lg(s.hp[0]), level]} series={s.series} r={4.5} label={fmt(s.hp[0], 1)} offset={[-6, -8]} anchor="end" />
            <PDot at={[lg(s.hp[1]), level]} series={s.series} r={4.5} label={fmt(s.hp[1], 1)} offset={[6, -8]} anchor="start" />
            <PlaneText at={[(lg(s.hp[0]) + lg(s.hp[1])) / 2, s.y]} anchor="middle" series={s.series} offset={[0, 16]}>{s.txt}</PlaneText>
          </g>
        ))}
      </Plane>
      <Reading items={['Half-power points are ω₀ ∓ α shifted by the circuit: ω = √(α² + ω₀²) ∓ α, so their geometric mean is exactly ω₀ and the curve is symmetric on a log axis.']} />
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch09Visual({ id }: { id: string }) {
  switch (id) {
    case 'f9-1':
      return <F91Fig />
    case 'f9-2':
      return <F92Fig />
    case 'f9-3':
      return <F93Fig />
    case 'i9-1':
      return <I91Fig />
    case 'f9-4':
      return <F94Fig />
    case 'f9-5':
      return <F95Fig />
    default:
      return null
  }
}
