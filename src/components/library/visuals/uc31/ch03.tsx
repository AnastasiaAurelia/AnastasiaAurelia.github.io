import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Toggle } from '@/components/long-form/chart-kit'
import { Plane, PlaneText, Poly, Ring, Segment } from '@/components/library/viz-kit'
import { Curve, HLine, VLine, sampleFn } from '@/components/library/plot-kit'
import { Axes, Clipped, Fig, Key, Marks, NumFld, Panel, PanelGrid, Table, decadeTicks, fix, linTicks, type AxisTick, type Pt } from './shared'
import { piTicks } from '../uc29/plotutil'
import { ClamperThumb, ClipperThumb, RectThumb, type ThumbKind } from './thumbs'
import {
  IS_DEFAULT,
  MAINS_HZ,
  VF,
  VOLTS_PER_DECADE,
  VT,
  ZENER,
  clamperOut,
  clipStartDeg,
  clipperOut,
  conductionIntervals,
  diodeI,
  diodeModels,
  rectAverage,
  rectDrive,
  rectOut,
  rectPeak,
  smallSignalExact,
  smallSignalLinear,
  solveQ,
  supply,
  supplySource,
  supplyWave,
  vAtCurrent,
  vEnterLog,
  windingPeak,
  zenerCurrent,
  zenerOut,
  zenerRLmin,
  type RectTopology,
} from './math-ch03'

const sgn = (v: number, d = 1) => `${v >= 0 ? '+' : '−'}${fix(Math.abs(v), d)}`
const minus = (v: number) => (v < 0 ? `−${-v}` : String(v))

/* ───────────────────────── f3-1 : the diode characteristic ───────────────────────── */

const F31_POINTS: { v: number; i: number }[] = [
  { v: 0.6, i: diodeI(0.6) },
  { v: vAtCurrent(1e-3), i: 1e-3 },
  { v: 0.7, i: diodeI(0.7) },
]

function F31() {
  const lin = (v: number) => diodeI(v) * 1e3
  const vTop = vAtCurrent(0.01)
  const vEnter = vEnterLog(1e-12)
  const linPts = useMemo(() => sampleFn(lin, -1, vTop + 0.0013, 500), [vTop])
  const logPts = useMemo(() => sampleFn((v) => Math.log10(diodeI(v)), vEnter, 0.8, 300), [vEnter])
  const logTicks: AxisTick[] = decadeTicks(-12, -1)
  const v2 = vAtCurrent(1e-2)
  const num = ['1', '2', '3']
  return (
    <Fig
      id="f3-1"
      number="3.1"
      title="The diode characteristic looks like a sharp corner on linear axes but is a straight line on a logarithmic current axis."
      note="Both panels plot the same equation with I_S = 2e-14 A and V_T = 26 mV. On linear axes the current seems to switch on near 0.6 V; on the logarithmic axis it grows steadily by a factor of 10 every 59.9 mV. The breakdown region is sketched, not to scale."
    >
      <PanelGrid>
        <Panel title="Linear axes">
          <Plane bare clip={false} equal={false} x={[-1, 0.8]} y={[-1, 10]} aspect={0.95} maxHeight={340} label="Diode current in milliamperes against diode voltage from minus 1 to plus 0.8 volt on linear axes. The forward current looks like a sharp corner near 0.6 volt, reaching 10 milliamperes at 0.70 volt. In reverse the current is indistinguishable from zero. Three marked points are at 0.6000 volt, 0.2105 milliampere; 0.6405 volt, 1.000 milliampere; and 0.7000 volt, 9.853 milliampere. A separate sketch, not to scale, shows breakdown far to the left, for example 75 volts for a 1N914.">
            <Axes x={[-1, 0.8]} y={[-1, 10]} xTicks={[-1, -0.5, 0, 0.5].map((v) => ({ v, label: minus(v) }))} yTicks={[0, 2, 4, 6, 8, 10].map((v) => ({ v, label: String(v) }))} xLabel="VD (V)" yLabel="ID (mA)" />
            <Clipped>
              <HLine y={0} series="lib-ink" dashed />
              <Curve pts={linPts} series="lib-c1" width={2.6} />
              <Segment a={[-0.93, 3]} b={[-0.93, 6]} className="stroke-ink" width={2} />
              <Segment a={[-0.93, 6]} b={[-0.55, 6]} className="stroke-ink-muted" width={1.4} />
              <Segment a={[-0.93, 3]} b={[-0.55, 3]} className="stroke-ink-muted" width={1.4} dashed />
            </Clipped>
            <Segment a={[-0.99, -1.15]} b={[-0.94, -0.85]} className="stroke-ink" width={1.6} />
            <Segment a={[-0.95, -1.15]} b={[-0.9, -0.85]} className="stroke-ink" width={1.6} />
            <Marks pts={F31_POINTS.map((p) => [p.v, p.i * 1e3] as Pt)} series="lib-c2" r={4.2} titles={F31_POINTS.map((p) => `${fix(p.v, 4)} V, ${fix(p.i * 1e3, 4)} mA`)} />
            {F31_POINTS.map((p, k) => (
              <PlaneText key={num[k]} at={[p.v, p.i * 1e3]} anchor="end" offset={[-7, k === 0 ? 14 : 4]} series="lib-c2">{num[k]}</PlaneText>
            ))}
            <PlaneText at={[-0.98, 10]} anchor="start" offset={[0, 14]}>breakdown (far to the left,</PlaneText>
            <PlaneText at={[-0.98, 10]} anchor="start" offset={[0, 28]}>e.g. 75 V for a 1N914)</PlaneText>
            <PlaneText at={[-0.98, 10]} anchor="start" offset={[0, 42]}>sketch, not to scale</PlaneText>
            <PlaneText at={[0.25, 6]} anchor="start" offset={[0, 0]}>forward bias</PlaneText>
            <PlaneText at={[-0.98, 0]} anchor="start" offset={[0, -6]}>reverse bias: ID = −IS</PlaneText>
          </Plane>
        </Panel>
        <Panel title="Semi-log current axis">
          <Plane bare clip={false} equal={false} x={[-0.14, 0.8]} y={[-12, -1]} aspect={0.95} maxHeight={340} label="Diode current in amperes on a logarithmic axis from 1e-12 to 1e-1 against diode voltage from 0 to 0.8 volt. The forward characteristic is a straight line rising by one decade for every 59.9 millivolts. Marked points are 0.6000 volt, 0.2105 milliampere; 0.6405 volt, 1.000 milliampere; and 0.7000 volt, 9.853 milliampere.">
            <Axes x={[0, 0.8]} y={[-12, -1]} xTicks={[0, 0.2, 0.4, 0.6, 0.8].map((v) => ({ v, label: String(v) }))} yTicks={logTicks} xLabel="VD (V)" yLabel="ID (A, log scale)" />
            <Clipped>
              <Curve pts={logPts} series="lib-c1" width={2.6} />
              <Segment a={[F31_POINTS[1].v, -3]} b={[v2, -3]} className="stroke-ink" width={1.6} />
              <Segment a={[v2, -3]} b={[v2, -2]} className="stroke-ink" width={1.6} />
            </Clipped>
            <Marks pts={F31_POINTS.map((p) => [p.v, Math.log10(p.i)] as Pt)} series="lib-c2" r={4.2} titles={F31_POINTS.map((p) => `${fix(p.v, 4)} V, ${fix(p.i * 1e3, 4)} mA`)} />
            {F31_POINTS.map((p, k) => (
              <PlaneText key={num[k]} at={[p.v, Math.log10(p.i)]} anchor={k === 2 ? 'end' : 'start'} offset={[k === 2 ? -7 : 8, k === 0 ? 16 : 5]} series="lib-c2">{num[k]}</PlaneText>
            ))}
            <PlaneText at={[0.02, -1]} anchor="start" offset={[0, 14]}>straight line:</PlaneText>
            <PlaneText at={[0.02, -1]} anchor="start" offset={[0, 28]}>ln ID = ln IS + VD/VT</PlaneText>
            <PlaneText at={[F31_POINTS[1].v, -2.5]} anchor="end" offset={[-8, 0]}>59.9 mV per decade</PlaneText>
          </Plane>
        </Panel>
      </PanelGrid>
      <Key items={[{ role: 'c1', text: 'ID = IS (exp(VD/VT) − 1)' }, { role: 'c2', text: 'Worked example 3.1 points (numbered)' }, { role: 'ink', text: 'dashed: ID = 0' }]} />
      <div className="mt-4">
        <Table
          caption="Marked points of Worked example 3.1"
          head={['Point', 'VD (V)', 'ID (mA)']}
          rows={F31_POINTS.map((p, k) => [num[k], fix(p.v, 4), fix(p.i * 1e3, 4)])}
        />
      </div>
      <p className="mt-2 text-sm text-ink-muted">One decade of current per {fix(VOLTS_PER_DECADE * 1e3, 1)} mV (VT ln 10), between (0.6405 V, 1 mA) and ({fix(v2, 4)} V, 10 mA). The 1 pA floor of the right panel is reached at {fix(vEnter, 4)} V; the curve is drawn from there.</p>
    </Fig>
  )
}

/* ───────────────────────── i3-1 : load line and Q-point ───────────────────────── */

const I31_DEFAULT = { vs: 5, r: 1000, is: IS_DEFAULT, models: true }

function sci(a: number): string {
  const [m, e] = a.toExponential(2).split('e')
  return `${m}e${e.replace('-', '−').replace('+', '')} A`
}

function I31() {
  const [s, setS] = useState(I31_DEFAULT)
  const set = <K extends keyof typeof I31_DEFAULT>(k: K) => (v: (typeof I31_DEFAULT)[K]) => setS((o) => ({ ...o, [k]: v }))
  const d = diodeModels(s.vs, s.r, s.is)
  const xMax = Math.max(1, s.vs)
  const yMax = (1.1 * s.vs * 1e3) / s.r
  const mA = (a: number) => fix(a * 1e3, 3)
  const big = 1e9
  const curve = useMemo(() => sampleFn((v) => Math.min(diodeI(v, s.is) * 1e3, big), 0, xMax, 600), [s.is, xMax])
  const { vgamma, rf } = d.pwlParams
  const pwlTop: Pt = [vgamma + (rf * yMax) / 1e3, yMax]
  const tiny = !d.errorsMeaningful
  const errText = (e: number | null) => (e === null ? 'not meaningful (exact current < 1 nA)' : `error ${sgn(e, 1)} %`)
  const modelPts: { at: Pt; name: string }[] = [
    { at: [0, (s.vs / s.r) * 1e3], name: 'ideal' },
    { at: s.vs > 0.7 ? [0.7, d.constDrop * 1e3] : [s.vs, 0], name: 'constant drop' },
    { at: s.vs > vgamma ? [s.vs - d.pwl * s.r, d.pwl * 1e3] : [s.vs, 0], name: 'piecewise-linear' },
  ]
  const exactText = tiny ? `Exact: VD = ${fix(d.exact.vd, 4)} V, ID = ${sci(d.exact.id)}` : `Exact: VD = ${fix(d.exact.vd, 4)} V, ID = ${mA(d.exact.id)} mA`
  return (
    <Fig
      id="i3-1"
      number="3.2"
      kind="Interactive"
      title="Drag the supply and the resistor and watch the Q-point move along the diode curve, and compare the four diode models with the exact answer."
      note="The blue curve is the diode I_D = I_S (exp(V_D/V_T) − 1) with V_T = 26 mV; the straight line is the load line of the source V_S and resistor R. Their intersection is the operating point. Compare where each simplified model puts the current."
    >
      <ControlGrid>
        <NumFld label="VS" unit="V" value={s.vs} min={0.2} max={20} step={0.1} onChange={set('vs')} />
        <NumFld label="R" unit="Ω" value={s.r} min={100} max={100000} log sigFigs={3} onChange={set('r')} />
        <NumFld label="IS" unit="A" value={s.is} min={1e-16} max={1e-9} log logStep={0.1} sigFigs={2} onChange={set('is')} />
      </ControlGrid>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <Toggle label="Show models" value={s.models ? 'on' : 'off'} onChange={(v) => set('models')(v === 'on')} options={[{ value: 'on', label: 'Models on' }, { value: 'off', label: 'Models off' }]} />
        <ResetButton onClick={() => setS(I31_DEFAULT)} />
      </div>
      <div className="mt-4">
        <Plane
          equal={false}
          x={[0, xMax]}
          y={[0, yMax]}
          aspect={0.7}
          maxHeight={380}
          axisLabels={['VD (V)', 'ID (mA)']}
          label={`Diode curve and load line. The load line runs from ${fix((s.vs / s.r) * 1e3, 3)} milliamperes at 0 volt to ${fix(s.vs, 2)} volt at 0 milliampere. The exact operating point is at ${fix(d.exact.vd, 4)} volt and ${tiny ? sci(d.exact.id) : mA(d.exact.id) + ' milliampere'}.`}
        >
          {s.models ? (
            <g>
              <Segment a={[0, 0]} b={[0, yMax]} className="stroke-ink-muted" width={3} />
              <Segment a={[0.7, 0]} b={[0.7, yMax]} className="stroke-[var(--lib-c4)]" width={2} dashed />
              <Curve pts={[[vgamma, 0], pwlTop]} series="lib-c4" dotted width={2.4} />
            </g>
          ) : null}
          <Curve pts={curve} series="lib-c1" width={2.6} />
          <Segment a={[0, (s.vs / s.r) * 1e3]} b={[s.vs, 0]} className="stroke-[var(--lib-c2)]" width={2.4} />
          <Segment a={[d.exact.vd, 0]} b={[d.exact.vd, d.exact.id * 1e3]} className="stroke-ink-muted" width={1.2} dashed />
          <Segment a={[0, d.exact.id * 1e3]} b={[d.exact.vd, d.exact.id * 1e3]} className="stroke-ink-muted" width={1.2} dashed />
          <Marks pts={[[d.exact.vd, d.exact.id * 1e3]]} series="lib-c3" r={5.5} titles={[`Q-point ${fix(d.exact.vd, 4)} V`]} />
          {s.models ? modelPts.map((m) => <Ring key={m.name} at={m.at} series="lib-c4" r={5} width={2} />) : null}
          <PlaneText at={[0, (s.vs / s.r) * 1e3]} anchor="start" offset={[8, 14]}>VS/R</PlaneText>
          <PlaneText at={[s.vs, 0]} anchor="end" offset={[-4, -8]}>VS</PlaneText>
        </Plane>
        <Key
          items={[
            { role: 'c1', text: 'diode curve' },
            { role: 'c2', text: 'load line' },
            { role: 'c3', text: 'exact Q-point (dashed projections)' },
            ...(s.models ? [{ role: 'muted' as const, text: 'ideal: vertical at 0 V' }, { role: 'c4' as const, text: 'constant drop 0.7 V', dashed: true }, { role: 'c4' as const, text: 'piecewise-linear' }] : []),
          ]}
        />
      </div>
      <div className="mt-4 space-y-1 text-sm text-ink" aria-live="polite">
        <p className="font-semibold">{exactText}</p>
        {s.models ? (
          <>
            <p>Ideal: {mA(d.ideal)} mA ({errText(d.errIdeal)})</p>
            <p>Constant drop 0.7 V: {s.vs <= 0.7 ? '0 mA (diode assumed off)' : `${mA(d.constDrop)} mA`} ({s.vs <= 0.7 && d.errConst !== null ? 'error −100 %' : errText(d.errConst)})</p>
            <p>Piecewise-linear (Vγ = {fix(vgamma, 4)} V, rf = {fix(rf, 2)} Ω): {s.vs <= vgamma ? '0 mA (diode assumed off)' : `${mA(d.pwl)} mA`} ({errText(d.errPwl)})</p>
          </>
        ) : null}
        <p>Small-signal rd = VT/ID = {Number.isFinite(d.rd) ? `${fix(d.rd, 3)} Ω` : '—'}</p>
      </div>
    </Fig>
  )
}

/* ───────────────────────── f3-2 : small-signal tangent ───────────────────────── */

const Q_F32 = solveQ(5, 1000)

function SwingPanel({ amp, ext }: { amp: number; ext: { pos: number; neg: number; lin: number } }) {
  const iq = Q_F32.id * 1e3
  const lo = Math.min(ext.neg, -ext.lin) * 1.25
  const hi = Math.max(ext.pos, ext.lin) * 1.25
  const yt = linTicks(lo, hi, 5, (v) => String(Number(v.toPrecision(2))).replace('-', '−'))
  const exact = (th: number) => smallSignalExact(iq, amp * Math.sin(th))
  const lin = (th: number) => smallSignalLinear(iq, amp * Math.sin(th))
  return (
    <Plane bare clip={false} equal={false} x={[0, 2 * Math.PI]} y={[lo, hi]} aspect={0.62} maxHeight={240} label={`Small-signal current id for a ${amp} millivolt swing over one cycle. Exact current extremes ${fix(ext.pos, 3)} and ${fix(ext.neg, 3)} milliampere; the linear prediction is plus and minus ${fix(ext.lin, 3)} milliampere.`}>
      <Axes x={[0, 2 * Math.PI]} y={[lo, hi]} xTicks={piTicks(4)} yTicks={yt} xLabel="θ" yLabel="id (mA)" />
      <Clipped>
        <HLine y={0} series="lib-ink" dotted />
        <Curve pts={sampleFn(lin, 0, 2 * Math.PI, 300)} series="lib-c2" dashed width={2} />
        <Curve pts={sampleFn(exact, 0, 2 * Math.PI, 300)} series="lib-c1" width={2.6} />
      </Clipped>
    </Plane>
  )
}

function F32() {
  const q = Q_F32
  const iq = q.id * 1e3
  const rd = VT / q.id
  const slope = 1 / rd // A/V
  const e5 = { pos: smallSignalExact(iq, 5), neg: smallSignalExact(iq, -5), lin: smallSignalLinear(iq, 5) }
  const e26 = { pos: smallSignalExact(iq, 26), neg: smallSignalExact(iq, -26), lin: smallSignalLinear(iq, 26) }
  const vt = [0.62, 0.64, 0.66, 0.68, 0.7, 0.72, 0.74].map((v) => ({ v, label: String(v) }))
  return (
    <Fig
      id="f3-2"
      number="3.3"
      title="For small swings the diode follows its tangent line, whose slope is 1/r_d = I_D/V_T; for large swings the exponential bends away and distorts the current."
      note="The tangent at the operating point has slope I_D/V_T. A 5 mV swing produces a current almost symmetric about the Q-point; a 26 mV swing (one thermal voltage) produces a strongly lopsided current, the distortion the small-signal model ignores."
    >
      <Plane bare clip={false} equal={false} x={[0.62, 0.74]} y={[0, 15]} aspect={0.75} maxHeight={380} label={`Diode current against voltage from 0.62 to 0.74 volt with the tangent line at the Q-point (${fix(q.vd, 4)} volt, ${fix(iq, 3)} milliampere). The tangent slope is ${fix(slope * 1e-3, 4)} milliampere per millivolt, so r_d is ${fix(rd, 2)} ohm. Shaded bands show plus and minus 5 millivolt and plus and minus 26 millivolt swings.`}>
        <Axes x={[0.62, 0.74]} y={[0, 15]} xTicks={vt} yTicks={[0, 5, 10, 15].map((v) => ({ v, label: String(v) }))} xLabel="VD (V)" yLabel="ID (mA)" />
        <Clipped>
          <Poly pts={[[q.vd - 0.026, 0], [q.vd + 0.026, 0], [q.vd + 0.026, 15], [q.vd - 0.026, 15]]} series="lib-c4" opacity={0.1} width={0} />
          <Poly pts={[[q.vd - 0.005, 0], [q.vd + 0.005, 0], [q.vd + 0.005, 15], [q.vd - 0.005, 15]]} series="lib-c4" opacity={0.22} width={0} />
          <Curve pts={sampleFn((v) => diodeI(v) * 1e3, 0.62, 0.74, 400)} series="lib-c1" width={2.6} />
          <Curve pts={[[0.62, iq + slope * 1e3 * (0.62 - q.vd)], [0.74, iq + slope * 1e3 * (0.74 - q.vd)]]} series="lib-c2" width={2} />
        </Clipped>
        <Marks pts={[[q.vd, iq]]} series="lib-c3" r={5.5} />
        <PlaneText at={[q.vd, iq]} anchor="end" offset={[-9, -6]} series="lib-c3">Q</PlaneText>
        <PlaneText at={[0.62, 15]} anchor="start" offset={[6, 14]}>tangent slope 1/rd = ID/VT</PlaneText>
      </Plane>
      <Key items={[{ role: 'c1', text: 'ID = IS exp(VD/VT)' }, { role: 'c2', text: 'tangent at Q' }, { role: 'c3', text: `Q: ${fix(q.vd, 4)} V, ${fix(iq, 3)} mA; rd = ${fix(rd, 2)} Ω` }, { role: 'c4', text: 'bands: ±5 mV (darker), ±26 mV' }]} />
      <div className="mt-6">
        <PanelGrid>
          <Panel title="(a) 5 mV swing">
            <SwingPanel amp={5} ext={e5} />
            <p className="mt-1 text-sm text-ink-muted">exact {sgn(e5.pos, 4)} / −{fix(-e5.neg, 4)} mA; linear ±{fix(e5.lin, 4)} mA</p>
          </Panel>
          <Panel title="(b) 26 mV swing">
            <SwingPanel amp={26} ext={e26} />
            <p className="mt-1 text-sm text-ink-muted">exact {sgn(e26.pos, 3)} / −{fix(-e26.neg, 3)} mA; linear ±{fix(e26.lin, 3)} mA</p>
          </Panel>
        </PanelGrid>
        <Key items={[{ role: 'c1', text: 'exact current' }, { role: 'c2', text: 'linear prediction', dashed: true }]} />
      </div>
    </Fig>
  )
}

/* ───────────────────────── f3-3 : the three rectifiers ───────────────────────── */

const TWO_CYCLES = 2 / MAINS_HZ
const RECT_INFO: { kind: RectTopology; title: string; ripple: string }[] = [
  { kind: 'half', title: 'Half-wave', ripple: '60 Hz ripple' },
  { kind: 'centre', title: 'Centre-tapped full-wave', ripple: '120 Hz ripple' },
  { kind: 'bridge', title: 'Bridge', ripple: '120 Hz ripple' },
]

function RectRow({ kind, title, ripple }: { kind: RectTopology; title: string; ripple: string }) {
  const avg = rectAverage(kind)
  const peak = rectPeak(kind)
  const tms = TWO_CYCLES * 1e3
  const out = useMemo(() => sampleFn((t) => rectOut(kind, t * 1e-3), 0, tms, 700), [kind, tms])
  const drive = useMemo(() => sampleFn((t) => rectDrive(kind, t * 1e-3), 0, tms, 400), [kind, tms])
  return (
    <div className="@container">
      <div className="grid grid-cols-1 items-center gap-x-4 gap-y-2 @min-[40rem]:grid-cols-[9.5rem_1fr]">
        <RectThumb kind={kind as ThumbKind} maxWidth={170} />
        <div>
          <p className="label-mono mb-1 text-ink-muted">{title} — {ripple}; peak {fix(peak, 2)} V, average {fix(avg, 2)} V</p>
          <Plane bare clip={false} equal={false} x={[0, tms]} y={[0, 36]} aspect={0.4} maxHeight={220} label={`${title} rectifier output over two mains cycles (33.3 ms), 0 to 36 volt: peak ${fix(peak, 2)} volt, ${ripple}, dashed line at the average ${fix(avg, 2)} volt.`}>
            <Axes x={[0, tms]} y={[0, 36]} xTicks={[0, 10, 20, 30].map((v) => ({ v, label: String(v) }))} yTicks={[0, 10, 20, 30].map((v) => ({ v, label: String(v) }))} xLabel="t (ms)" yLabel="V" />
            <Clipped>
              <Curve pts={drive} muted dotted width={1.6} />
              <HLine y={avg} series="lib-c2" dashed width={1.8} />
              <Curve pts={out} series="lib-c1" width={2.6} />
            </Clipped>
            <PlaneText at={[tms, avg]} anchor="end" offset={[-4, -6]} series="lib-c2">{`average ${fix(avg, 2)} V`}</PlaneText>
            <PlaneText at={[kind === 'half' ? 4.17 : 4.17, peak]} anchor="start" offset={[8, 4]}>{`peak ${fix(peak, 2)} V`}</PlaneText>
          </Plane>
        </div>
      </div>
    </div>
  )
}

function F33() {
  return (
    <Fig
      id="f3-3"
      number="3.4"
      title="The same 24 V centre-tapped transformer gives three different rectified outputs: half-wave, centre-tapped full-wave and bridge."
      note="Each panel is driven by the same transformer (24 V RMS, centre-tapped, 60 Hz) with 0.7 V diodes and no capacitor. Dashed lines mark the average (DC) output."
    >
      <div className="space-y-8">
        {RECT_INFO.map((r) => (
          <RectRow key={r.kind} {...r} />
        ))}
      </div>
      <Key items={[{ role: 'c1', text: 'rectified output' }, { role: 'c2', text: 'average (DC) value', dashed: true }, { role: 'muted', text: 'winding voltage (positive part shown)' }]} />
      <p className="mt-2 text-sm text-ink-muted">Winding peaks: {fix(windingPeak(24), 2)} V (whole winding), {fix(windingPeak(24) / 2, 2)} V (half winding); diode drop {VF} V per conducting diode.</p>
    </Fig>
  )
}

/* ───────────────────────── i3-2 : capacitor-input supply ───────────────────────── */

const I32_DEFAULT = { topology: 'bridge' as RectTopology, vrms: 12, cUf: 2200, rl: 100, vf: 0.7 }

function I32() {
  const [s, setS] = useState(I32_DEFAULT)
  const set = <K extends keyof typeof I32_DEFAULT>(k: K) => (v: (typeof I32_DEFAULT)[K]) => setS((o) => ({ ...o, [k]: v }))
  const p = useMemo(() => ({ topology: s.topology, vrms: s.vrms, c: s.cUf * 1e-6, rl: s.rl, vf: s.vf }), [s])
  const r = useMemo(() => supply(p), [p])
  const T3 = 3 / MAINS_HZ
  const tms = T3 * 1e3
  const wave = useMemo(() => sampleFn((t) => supplyWave(p, r, t * 1e-3), 0, tms, 1500), [p, r, tms])
  const src = useMemo(() => sampleFn((t) => supplySource(p, r, t * 1e-3), 0, tms, 900), [p, r, tms])
  const ints = useMemo(() => conductionIntervals(p, r, T3), [p, r, T3])
  const yMax = Math.max(5, Math.ceil((r.vs * 1.08) / 5) * 5)
  const vrx = r.vrExact
  return (
    <Fig
      id="i3-2"
      number="3.5"
      kind="Interactive"
      title="Build a capacitor-input power supply and compare the true ripple with the formula V_r = I_L/(f_r C)."
      note="The solid trace is the capacitor voltage; dotted is the rectified source without the capacitor. Shaded slivers show when the diodes conduct. Compare the exact ripple with the formula I_L/(f_r C)."
    >
      <div className="mb-4">
        <Toggle label="Topology" value={s.topology} onChange={(v) => set('topology')(v as RectTopology)} options={[{ value: 'half', label: 'Half-wave' }, { value: 'centre', label: 'Centre-tapped' }, { value: 'bridge', label: 'Bridge' }]} />
      </div>
      <ControlGrid>
        <NumFld label="Secondary Vrms" unit="V" value={s.vrms} min={3} max={30} step={0.1} onChange={set('vrms')} />
        <NumFld label="C" unit="µF" value={s.cUf} min={10} max={10000} log onChange={set('cUf')} />
        <NumFld label="RL" unit="Ω" value={s.rl} min={10} max={10000} log onChange={set('rl')} />
        <NumFld label="Diode drop VF" unit="V" value={s.vf} min={0} max={1} step={0.05} onChange={set('vf')} />
      </ControlGrid>
      <div className="mt-4 @container">
        <div className="grid grid-cols-1 items-center gap-x-4 gap-y-2 @min-[40rem]:grid-cols-[9.5rem_1fr]">
          <RectThumb kind={s.topology as ThumbKind} cap maxWidth={170} />
          <Plane
            bare
            clip={false}
            equal={false}
            x={[0, tms]}
            y={[0, yMax]}
            aspect={0.6}
            maxHeight={340}
            label={`Steady-state output of the ${s.topology === 'half' ? 'half-wave' : s.topology === 'centre' ? 'centre-tapped' : 'bridge'} capacitor-input supply over three mains cycles. Peak ${fix(r.vpk, 2)} volt; exact ripple ${vrx === null ? 'not available' : fix(vrx, 3) + ' volt'}; formula ripple ${fix(r.vrFormula, 3)} volt.`}
          >
            <Axes x={[0, tms]} y={[0, yMax]} xTicks={[0, 10, 20, 30, 40, 50].map((v) => ({ v, label: String(v) }))} yTicks={linTicks(0, yMax, 5)} xLabel="t (ms)" yLabel="V" />
            <Clipped>
              {ints.map(([a, b], k) => (
                <Poly key={k} pts={[[a * 1e3, 0], [b * 1e3, 0], [b * 1e3, yMax], [a * 1e3, yMax]]} series="lib-c4" opacity={0.28} width={0} />
              ))}
              <Curve pts={src} muted dotted width={1.6} />
              {r.noOutput ? null : <HLine y={r.vpk} series="lib-c2" dashed />}
              {r.noOutput ? null : <HLine y={r.vpk - r.vrFormula} series="lib-c2" dashed />}
              {vrx === null ? null : <HLine y={r.vpk - vrx} series="lib-c3" dotted />}
              <Curve pts={wave} series="lib-c1" width={2.8} />
            </Clipped>
          </Plane>
        </div>
      </div>
      <Key items={[{ role: 'c1', text: 'capacitor voltage' }, { role: 'muted', text: 'rectified source, no capacitor', dashed: true }, { role: 'c2', text: 'Vpk and Vpk − Vr (formula)', dashed: true }, { role: 'c3', text: 'Vpk − Vr (exact)', dashed: true }, { role: 'c4', text: 'diodes conduct' }]} />
      <div className="mt-4 space-y-1 text-sm text-ink" aria-live="polite">
        {r.noOutput ? (
          <p role="status" className="text-accent">No output: secondary peak is below the diode drops</p>
        ) : (
          <>
            {r.rlcShort ? <p role="status" className="text-accent">RL C is shorter than the ripple period: the ripple formula is not valid</p> : null}
            {r.solverFailed ? <p role="status" className="text-accent">solver failed</p> : null}
            <p>Vpk = {fix(r.vpk, 2)} V</p>
            <p>IL ≈ Vpk/RL = {fix(r.il, 3)} A</p>
            <p>Ripple frequency fr = {r.fr} Hz</p>
            <p>RL C = {fix(r.rlc, 3)} s = {fix(r.rlcPeriods, 1)} ripple periods</p>
            <p>
              Formula Vr = IL/(fr C) = {r.rlcShort ? <s>{fix(r.vrFormula, 3)} V</s> : `${fix(r.vrFormula, 3)} V`}
            </p>
            <p>Exact Vr = {vrx === null ? 'solver failed' : `${fix(vrx, 3)} V`}{r.rlcShort && vrx !== null ? ' (limited to Vpk: the capacitor cannot fall below 0)' : ''}</p>
            <p>Formula error = {r.formulaErrorPct === null || r.rlcShort ? '—' : `${sgn(r.formulaErrorPct, 0)} %`}</p>
            <p>VDC ≈ Vpk − Vr/2 = {r.vdc === null ? 'formula > Vpk (not meaningful)' : `${fix(r.vdc, 2)} V`}</p>
            <p>Diode conduction time per pulse = {r.conductionTime === null ? '—' : `${fix(r.conductionTime * 1e3, 2)} ms`}</p>
          </>
        )}
      </div>
      <div className="mt-4">
        <ResetButton onClick={() => setS(I32_DEFAULT)} />
      </div>
    </Fig>
  )
}

/* ───────────────────────── f3-4 : Zener regulator ───────────────────────── */

const VI_LINES: { vi: number; series: 'lib-c1' | 'lib-c2' | 'lib-c3'; role: 'c1' | 'c2' | 'c3' }[] = [
  { vi: 11, series: 'lib-c1', role: 'c1' },
  { vi: 12, series: 'lib-c2', role: 'c2' },
  { vi: 13, series: 'lib-c3', role: 'c3' },
]

function F34() {
  const rlMin = zenerRLmin(12)
  const lmin = Math.log10(20)
  const lmax = 4
  const rlTicks: AxisTick[] = [20, 50, 100, 200, 500, 1000, 2000, 5000, 10000].map((v) => ({ v: Math.log10(v), label: v >= 1000 ? `${v / 1000}k` : String(v) }))
  return (
    <Fig
      id="f3-4"
      number="3.6"
      title="A Zener regulator works only while the Zener current stays between its knee and its power limit."
      note="Left: Zener current against load current for three input voltages, with the window between the knee current (5 mA) and the power limit (98 mA). Right: output voltage against load resistance at 12 V input; below 88.7 Ω the Zener drops out. Zener dynamic resistance is neglected in this figure."
    >
      <PanelGrid>
        <Panel title="Zener current against load current">
          <Plane bare clip={false} equal={false} x={[0, 70]} y={[-10, 110]} aspect={0.95} maxHeight={360} label="Zener current in milliamperes against load current from 0 to 70 milliamperes for input voltages of 11, 12 and 13 volt, starting at 49.17, 57.50 and 65.83 milliamperes and falling one for one with load current. The band between 5 and 98 milliamperes is the regulating window. The worst case on the 11 volt line, at 40 milliamperes of load, leaves 9.17 milliamperes.">
            <Axes x={[0, 70]} y={[-10, 110]} xTicks={[0, 10, 20, 30, 40, 50, 60, 70].map((v) => ({ v, label: String(v) }))} yTicks={[0, 20, 40, 60, 80, 100].map((v) => ({ v, label: String(v) }))} xLabel="IL (mA)" yLabel="IZ (mA)" />
            <Clipped>
              <Poly pts={[[0, ZENER.izMin * 1e3], [70, ZENER.izMin * 1e3], [70, ZENER.izMax * 1e3], [0, ZENER.izMax * 1e3]]} series="lib-c4" opacity={0.14} width={0} />
              <HLine y={ZENER.izMin * 1e3} series="lib-ink" dashed />
              <HLine y={ZENER.izMax * 1e3} series="lib-ink" dashed />
              <VLine x={40} series="lib-ink" dashed />
              {VI_LINES.map((l) => (
                <Curve key={l.vi} pts={[[0, zenerCurrent(l.vi, 0) * 1e3], [70, zenerCurrent(l.vi, 0.07) * 1e3]]} series={l.series} width={2.4} />
              ))}
            </Clipped>
            <Marks pts={[[40, zenerCurrent(11, 0.04) * 1e3]]} series="lib-c4" r={5.5} />
            <PlaneText at={[40, zenerCurrent(11, 0.04) * 1e3]} anchor="start" offset={[8, 18]}>worst case 9.17 mA</PlaneText>
            <PlaneText at={[70, 5]} anchor="end" offset={[-4, 16]}>dropout</PlaneText>
            <PlaneText at={[70, 98]} anchor="end" offset={[-4, -6]}>overload</PlaneText>
            <PlaneText at={[0, 98]} anchor="start" offset={[4, 16]} series="lib-c4">regulating</PlaneText>
            <PlaneText at={[40, -10]} anchor="start" offset={[4, -6]}>IL = 40 mA</PlaneText>
          </Plane>
        </Panel>
        <Panel title="Output against load resistance, VI = 12 V">
          <Plane bare clip={false} equal={false} x={[lmin, lmax]} y={[0, 6]} aspect={0.95} maxHeight={360} label="Output voltage against load resistance from 20 ohm to 10 kilohm on a logarithmic axis for a 12 volt input. Above 88.70 ohm the output is regulated at 5.1 volt; below it the circuit is a plain voltage divider: 3.529 volt at 50 ohm and 1.714 volt at 20 ohm.">
            <Axes x={[lmin, lmax]} y={[0, 6]} xTicks={rlTicks} yTicks={[0, 1, 2, 3, 4, 5, 6].map((v) => ({ v, label: String(v) }))} xLabel="RL (Ω)" yLabel="VO (V)" />
            <Clipped>
              <VLine x={Math.log10(rlMin)} series="lib-ink" dotted />
              <Curve pts={sampleFn((lx) => zenerOut(12, 10 ** lx), lmin, lmax, 500)} series="lib-c1" width={2.6} />
            </Clipped>
            <Marks pts={[[Math.log10(rlMin), ZENER.vz]]} series="lib-c4" r={5} />
            <PlaneText at={[Math.log10(rlMin), 0]} anchor="start" offset={[6, -8]}>RL,min = 88.7 Ω</PlaneText>
            <PlaneText at={[lmin, 3]} anchor="start" offset={[4, -6]}>voltage divider</PlaneText>
            <PlaneText at={[lmax, 5.1]} anchor="end" offset={[-4, -8]}>regulated</PlaneText>
          </Plane>
        </Panel>
      </PanelGrid>
      <Key
        items={[
          ...VI_LINES.map((l) => ({ role: l.role, text: `VI = ${l.vi} V: IZ = (VI − 5.1)/120 − IL, ${fix(zenerCurrent(l.vi, 0) * 1e3, 2)} mA at no load` })),
          { role: 'c4' as const, text: 'regulating window 5 to 98 mA' },
        ]}
      />
      <p className="mt-2 text-sm text-ink-muted">RL,min = RS VZ/(VI − VZ) = 120 × 5.1/6.9 = {fix(rlMin, 2)} Ω. At 50 Ω the output is {fix(zenerOut(12, 50), 3)} V; at 20 Ω it is {fix(zenerOut(12, 20), 3)} V.</p>
    </Fig>
  )
}

/* ───────────────────────── f3-5 : clamper and clipper ───────────────────────── */

function F35() {
  const f = 1000
  const vin = (t: number) => 5 * Math.sin(2 * Math.PI * f * t * 1e-3)
  const start = clipStartDeg()
  const tx = [0, 0.5, 1, 1.5, 2, 2.5, 3].map((v) => ({ v, label: String(v) }))
  return (
    <Fig
      id="f3-5"
      number="3.7"
      title="A clamper shifts a waveform without changing its shape, while a clipper cuts off everything beyond a set level."
      note="Grey traces are the 5 V, 1 kHz input; coloured traces are the outputs with 0.7 V diodes. The clamp shifts the wave by the capacitor voltage, 4.3 V; the clipper limits at 2.7 V and otherwise passes ten-elevenths of the input."
    >
      <div className="space-y-8">
        <div className="@container">
          <div className="grid grid-cols-1 items-center gap-x-4 gap-y-2 @min-[40rem]:grid-cols-[11rem_1fr]">
            <ClamperThumb />
            <div>
              <p className="label-mono mb-1 text-ink-muted">(a) Negative clamper, steady state</p>
              <Plane bare clip={false} equal={false} x={[0, 3]} y={[-10, 6]} aspect={0.5} maxHeight={260} label="Negative clamper: the 5 volt, 1 kilohertz sine in grey and the output shifted down by 4.3 volt, swinging from plus 0.7 to minus 9.3 volt, with dashed reference lines at those levels and at the average of minus 4.3 volt.">
                <Axes x={[0, 3]} y={[-10, 6]} xTicks={tx} yTicks={[-10, -5, 0, 5].map((v) => ({ v, label: minus(v) }))} xLabel="t (ms)" yLabel="V" />
                <Clipped>
                  <HLine y={0.7} series="lib-c2" dashed />
                  <HLine y={-9.3} series="lib-c2" dashed />
                  <HLine y={-4.3} series="lib-ink" dotted />
                  <Curve pts={sampleFn(vin, 0, 3, 500)} muted width={1.6} />
                  <Curve pts={sampleFn((t) => clamperOut(vin(t)), 0, 3, 500)} series="lib-c1" width={2.6} />
                </Clipped>
                <PlaneText at={[3, 0.7]} anchor="end" offset={[-4, -6]} series="lib-c2">+0.7 V</PlaneText>
                <PlaneText at={[3, -9.3]} anchor="end" offset={[-4, -6]} series="lib-c2">−9.3 V</PlaneText>
                <PlaneText at={[0, -4.3]} anchor="start" offset={[4, -5]}>average −4.3 V</PlaneText>
              </Plane>
            </div>
          </div>
        </div>
        <div className="@container">
          <div className="grid grid-cols-1 items-center gap-x-4 gap-y-2 @min-[40rem]:grid-cols-[11rem_1fr]">
            <ClipperThumb />
            <div>
              <p className="label-mono mb-1 text-ink-muted">(b) Biased positive shunt clipper</p>
              <Plane bare clip={false} equal={false} x={[0, 3]} y={[-6, 6]} aspect={0.5} maxHeight={260} label={`Biased positive shunt clipper: the output follows ten-elevenths of the input and is flat at plus 2.7 volt; the negative peak is minus 4.545 volt. Clipping begins at an input of 2.97 volt, at ${fix(start, 2)} degrees, and ends at ${fix(180 - start, 2)} degrees of each cycle.`}>
                <Axes x={[0, 3]} y={[-6, 6]} xTicks={tx} yTicks={[-6, -3, 0, 3, 6].map((v) => ({ v, label: minus(v) }))} xLabel="t (ms)" yLabel="V" />
                <Clipped>
                  <HLine y={2.7} series="lib-c2" dashed />
                  <HLine y={clipperOut(-5)} series="lib-c2" dashed />
                  <Curve pts={sampleFn(vin, 0, 3, 500)} muted width={1.6} />
                  <Curve pts={sampleFn((t) => clipperOut(vin(t)), 0, 3, 500)} series="lib-c1" width={2.6} />
                </Clipped>
                <PlaneText at={[3, 2.7]} anchor="end" offset={[-4, -6]} series="lib-c2">+2.7 V</PlaneText>
                <PlaneText at={[3, clipperOut(-5)]} anchor="end" offset={[-4, 16]} series="lib-c2">{`${fix(clipperOut(-5), 3)} V`}</PlaneText>
              </Plane>
            </div>
          </div>
        </div>
      </div>
      <Key items={[{ role: 'muted', text: 'input, 5 V at 1 kHz' }, { role: 'c1', text: 'output' }, { role: 'c2', text: 'reference levels', dashed: true }]} />
      <p className="mt-2 text-sm text-ink-muted">Clipper: RS = 1 kΩ, RL = 10 kΩ, VDC = 2 V, VF = 0.7 V. Clipping starts at vin = 2.97 V, at {fix(start, 2)}° and ends at {fix(180 - start, 2)}° of each cycle.</p>
    </Fig>
  )
}

export function Ch03Visual({ id }: { id: string }) {
  switch (id) {
    case 'f3-1':
      return <F31 />
    case 'i3-1':
      return <I31 />
    case 'f3-2':
      return <F32 />
    case 'f3-3':
      return <F33 />
    case 'i3-2':
      return <I32 />
    case 'f3-4':
      return <F34 />
    case 'f3-5':
      return <F35 />
    default:
      return null
  }
}
