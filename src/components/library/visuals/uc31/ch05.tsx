import { useEffect, useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, Toggle } from '@/components/long-form/chart-kit'
import { Dot, Plane, PlaneText, Poly, Ring, Segment, ActionButton } from '@/components/library/viz-kit'
import { Curve, HLine, VLine, sampleFn } from '@/components/library/plot-kit'
import { InlineMath } from '@/components/portable-text/math'
import { Dia, Term } from '../uc29/schem'
import { Arr, Axes, Check, Clipped, Dt, Fig, Frame, Gnd, Key, Marks, NumFld, Panel, PanelGrid, Res, T, Table, VSrc, Wire, WARN, decadeTicks, fix, sig, type AxisTick, type Pt } from './shared'
import { Cap } from './shared'
import { Bjt, bjtPorts } from './bjt-symbols'
import {
  FT_LAB,
  LAB,
  LL,
  LOADLINE_DEFAULT,
  MIDBAND,
  F1,
  FP,
  FZ,
  SHELF,
  R_DC,
  baseInput,
  betaMag,
  bypassOnlyDb,
  cPiOf,
  collectorMa,
  crossRising,
  dB,
  emitterInput,
  estimates,
  exactEdges,
  gainMagnitude,
  gmOf,
  inputOnlyDb,
  loadLine,
  lowFreqDb,
  par,
  sweep,
  tangentMa,
  vbeQ,
  ampModel,
  type AmpInput,
  type LoadLineInput,
} from './math-ch05'

const SERIES = ['lib-c1', 'lib-c2', 'lib-c3', 'lib-c4'] as const
const RPI = (LAB.beta * 0.026) / LAB.ic

/* ───────────────────────── f5-1 : tangent and the hybrid-pi model ───────────────────────── */

function HybridLF() {
  return (
    <Frame w={260} h={214} maxWidth={360} label="Low-frequency hybrid-pi model: terminals B, C and E. A resistor r_pi joins B to E, with v_pi marked plus at B. A current source g_m v_pi, arrow from C toward E, is in parallel with r_o between C and E. The source equals beta_o i_b.">
      <Wire pts={[[14, 110], [56, 110], [56, 124]]} />
      <Res a={[56, 110]} b={[56, 180]} role="c1" />
      <Wire pts={[[56, 180], [246, 180]]} />
      <Wire pts={[[130, 40], [246, 40]]} />
      <Wire pts={[[130, 40], [130, 92]]} />
      <Dia at={[130, 110]} r={18} role="c1" kind="i" dir={[0, 1]} />
      <Wire pts={[[130, 128], [130, 180]]} />
      <Res a={[200, 40]} b={[200, 180]} role="c2" />
      <Dt at={[130, 40]} r={2.4} />
      <Dt at={[200, 40]} r={2.4} />
      <Dt at={[130, 180]} r={2.4} />
      <Dt at={[200, 180]} r={2.4} />
      <Term at={[14, 110]} />
      <Term at={[246, 40]} />
      <Term at={[246, 180]} />
      <T x={14} y={98} anchor="start">B</T>
      <T x={246} y={28} anchor="end">C</T>
      <T x={246} y={198} anchor="end">E</T>
      <T x={64} y={150} anchor="start">rπ</T>
      <T x={50} y={128} anchor="end" bold>+</T>
      <T x={50} y={150} anchor="end">vπ</T>
      <T x={50} y={172} anchor="end" bold>−</T>
      <T x={152} y={114} anchor="start" role="c1">gm vπ</T>
      <T x={208} y={114} anchor="start" role="c2">ro</T>
      <T x={130} y={208} role="c1">= βo ib</T>
    </Frame>
  )
}

function F51() {
  const vq = vbeQ(1e-3)
  const gm = gmOf(1e-3)
  const lo = 0.6
  const hi = 0.7
  const curve = useMemo(() => sampleFn(collectorMa, lo, hi, 300), [])
  const tanLine: Pt[] = [[lo, tangentMa(lo)], [hi, tangentMa(hi)]]
  const e = 0.005
  const zLo = vq - e
  const zHi = vq + e
  const zc = useMemo(() => sampleFn(collectorMa, zLo, zHi, 100), [zLo, zHi])
  const vals = { cp: collectorMa(zHi), tp: tangentMa(zHi), cm: collectorMa(zLo), tm: tangentMa(zLo) }
  return (
    <Fig
      id="f5-1"
      number="5.1"
      title="The exponential collector characteristic, its tangent at the Q-point, and the low-frequency hybrid-pi model that the tangent defines."
      note="The curve is the collector current of a transistor with I_S = 10^-14 A; the dashed line is its tangent at a 1 mA operating point. Within ±5 mV of the Q-point the two differ by under 2 per cent of I_C, which is why the signal sees a linear device whose slope, g_m, becomes the controlled source of the model on the right."
    >
      <PanelGrid>
        <Panel title="Collector current against base-emitter voltage">
          <Plane bare clip={false} equal={false} x={[lo, hi]} y={[0, 3]} aspect={0.9} maxHeight={340} label={`Collector current in milliamperes against base-emitter voltage from 0.600 to 0.700 volt, i_C = I_S exp(v_BE / V_T) with I_S 1e-14 A. The Q-point is at ${fix(vq, 4)} volt and 1 milliampere; the tangent there has slope g_m = I_C / V_T = ${fix(gm * 1e3, 2)} millisiemens. A grey band marks plus and minus 5 millivolt around the Q-point.`}>
            <Axes x={[lo, hi]} y={[0, 3]} xTicks={[0.6, 0.65, 0.7].map((v) => ({ v, label: v.toFixed(2) }))} yTicks={[0, 1, 2, 3].map((v) => ({ v, label: String(v) }))} xGrid={[0.62, 0.64, 0.66, 0.68]} xLabel="vBE (V)" yLabel="iC (mA)" />
            <Clipped>
              <Poly pts={[[zLo, 0], [zHi, 0], [zHi, 3], [zLo, 3]]} series="lib-ink" opacity={0.2} width={0} />
              <Curve pts={curve} series="lib-c1" width={2.6} />
              <Curve pts={tanLine} series="lib-c2" dashed width={2.2} />
            </Clipped>
            <Dot at={[vq, 1]} r={5} />
            <PlaneText at={[vq, 1]} anchor="end" offset={[-10, -14]}>Q (0.6585 V, 1.0 mA)</PlaneText>
            <PlaneText at={[lo, 3]} anchor="start" offset={[8, 16]} series="lib-c2">slope = gm = IC/VT</PlaneText>
          </Plane>
        </Panel>
        <Panel title="Zoom on the ±5 mV band">
          <Plane bare clip={false} equal={false} x={[zLo, zHi]} y={[0.75, 1.27]} aspect={0.9} maxHeight={340} label={`Zoom on the band 0.6535 to 0.6635 volt. At plus 5 millivolt the curve gives ${fix(vals.cp, 3)} milliampere and the tangent ${fix(vals.tp, 3)}; at minus 5 millivolt the curve gives ${fix(vals.cm, 3)} and the tangent ${fix(vals.tm, 3)}.`}>
            <Axes x={[zLo, zHi]} y={[0.75, 1.27]} xTicks={[zLo, vq, zHi].map((v) => ({ v, label: v.toFixed(4) }))} yTicks={[0.8, 0.9, 1.0, 1.1, 1.2].map((v) => ({ v, label: v.toFixed(1) }))} xLabel="vBE (V)" yLabel="iC (mA)" />
            <Clipped>
              <Curve pts={zc} series="lib-c1" width={2.6} />
              <Curve pts={[[zLo, vals.tm], [zHi, vals.tp]]} series="lib-c2" dashed width={2.2} />
            </Clipped>
            <Marks pts={[[zHi, vals.cp], [zLo, vals.cm]]} series="lib-c1" r={4} />
            <Marks pts={[[zHi, vals.tp], [zLo, vals.tm]]} series="lib-c2" r={4} />
            <PlaneText at={[zHi, vals.cp]} anchor="end" offset={[-8, -7]} series="lib-c1">{fix(vals.cp, 3)}</PlaneText>
            <PlaneText at={[zHi, vals.tp]} anchor="end" offset={[-8, 18]} series="lib-c2">{fix(vals.tp, 3)}</PlaneText>
            <PlaneText at={[zLo, vals.cm]} anchor="start" offset={[8, -8]} series="lib-c1">{fix(vals.cm, 3)}</PlaneText>
            <PlaneText at={[zLo, vals.tm]} anchor="start" offset={[8, 18]} series="lib-c2">{fix(vals.tm, 3)}</PlaneText>
          </Plane>
        </Panel>
        <Panel title="Low-frequency hybrid-pi model">
          <HybridLF />
        </Panel>
        <Panel title="Parameters at I_C = 1 mA">
          <Table
            caption="Hybrid-pi parameters of the lab transistor"
            head={['Parameter', 'Formula', 'Lab value']}
            rows={[
              ['gm', 'IC/VT', `${fix(gm * 1e3, 2)} mS`],
              ['rπ', 'βo/gm', `${fix(LAB.beta / gm / 1e3, 1)} kΩ`],
              ['ro', 'VA/IC', `${fix(LAB.va / LAB.ic / 1e3, 0)} kΩ`],
            ]}
          />
        </Panel>
      </PanelGrid>
      <Key items={[{ role: 'c1', text: 'iC = IS exp(vBE/VT)' }, { role: 'c2', text: 'tangent at Q', dashed: true }, { role: 'muted', text: '±5 mV band (grey)' }]} />
    </Fig>
  )
}

/* ───────────────────────── f5-2 : reflection rules ───────────────────────── */

function Reflect({ view }: { view: 'base' | 'emitter' }) {
  const T0: Pt = [110, 80]
  const pr = bjtPorts(T0, 30)
  const base = view === 'base'
  const rsP = par(5, LAB.rb)
  const role = base ? 'c1' : 'c2'
  return (
    <Frame w={260} h={318} maxWidth={340} label={base ? 'Looking into the base: an NPN transistor with a 1 kilohm emitter resistor to ground and a test source v_t at the base. Base current i_b and emitter current (beta_o + 1) i_b. The equivalent is a single resistor of r_pi plus (beta_o + 1) R_E, 154.9 kilohms.' : 'Looking into the emitter: the base goes to ground through R_s prime of 4.997 ohms and the test source v_t is at the emitter. The equivalent is a single resistor of (r_pi + R_s prime) over (beta_o + 1), 25.86 ohms.'}>
      <Bjt at={T0} kind="npn" lead={30} />
      <Wire pts={[pr.c, [pr.c[0], 22]]} />
      <Term at={[pr.c[0], 22]} />
      <T x={pr.c[0] + 8} y={26} anchor="start">C</T>
      {base ? (
        <g>
          <Wire pts={[pr.b, [30, 80], [30, 118]]} />
          <VSrc at={[30, 130]} r={12} plus="up" role="c2" />
          <Wire pts={[[30, 142], [30, 160]]} />
          <Gnd at={[30, 160]} />
          <T x={14} y={132} anchor="end" role="c2">vt</T>
          <Arr from={[36, 72]} to={[60, 72]} role="c3" head={7} />
          <T x={48} y={62} role="c3">ib</T>
          <Res a={pr.e} b={[pr.e[0], 165]} role="c1" />
          <Gnd at={[pr.e[0], 165]} />
          <T x={pr.e[0] + 8} y={128} anchor="start" role="c1">RE</T>
          <T x={pr.e[0] + 8} y={142} anchor="start" role="c1">1 kΩ</T>
          <Arr from={[pr.e[0] - 14, 118]} to={[pr.e[0] - 14, 150]} role="c3" head={7} />
          <T x={pr.e[0] - 20} y={128} anchor="end" role="c3" lh={13}>{['(βo+1)', 'ib']}</T>
        </g>
      ) : (
        <g>
          <Wire pts={[pr.b, [30, 80]]} />
          <Res a={[30, 80]} b={[30, 140]} role="c2" />
          <Gnd at={[30, 140]} />
          <T x={38} y={108} anchor="start" role="c2">Rs′</T>
          <T x={38} y={122} anchor="start" role="c2">5.0 Ω</T>
          <Arr from={[66, 72]} to={[38, 72]} role="c3" head={7} />
          <T x={52} y={62} role="c3">ib</T>
          <Wire pts={[pr.e, [pr.e[0], 128]]} />
          <VSrc at={[pr.e[0], 140]} r={12} plus="up" role="c2" />
          <Wire pts={[[pr.e[0], 152], [pr.e[0], 166]]} />
          <Gnd at={[pr.e[0], 166]} />
          <T x={pr.e[0] + 16} y={144} anchor="start" role="c2">vt</T>
          <Arr from={[pr.e[0] - 14, 150]} to={[pr.e[0] - 14, 118]} role="c3" head={7} />
          <T x={pr.e[0] - 20} y={128} anchor="end" role="c3" lh={13}>{['ie = (βo+1)', 'ib']}</T>
        </g>
      )}
      <T x={130} y={208} bold>equivalent</T>
      <Wire pts={[[60, 232], [170, 232]]} />
      <VSrc at={[60, 262]} r={12} plus="up" role="c2" />
      <Wire pts={[[60, 232], [60, 250]]} />
      <Wire pts={[[60, 274], [60, 296], [170, 296]]} />
      <Res a={[170, 232]} b={[170, 296]} role={role} />
      <T x={180} y={262} anchor="start" role={role}>{base ? 'Rin' : 'Rin'}</T>
      <Gnd at={[115, 296]} />
      <T x={46} y={266} anchor="end" role="c2">vt</T>
      <T x={130} y={316} role="muted" size={12}>{base ? `${fix(baseInput(RPI, LAB.beta, LAB.re) / 1e3, 1)} kΩ` : `${fix(emitterInput(RPI, LAB.beta, rsP), 2)} Ω`}</T>
    </Frame>
  )
}

function F52() {
  const rpi = (LAB.beta * 0.026) / LAB.ic
  const rsP = par(5, LAB.rb)
  return (
    <Fig
      id="f5-2"
      number="5.2"
      title="The two reflection rules: emitter impedance looks (β_o + 1) times larger from the base, base-side resistance looks (β_o + 1) times smaller from the emitter."
      note="Theorem 5.1 on the left, its companion rule on the right. The same scaling explains the degenerated stage's high input resistance, the emitter follower's low output resistance and the tiny resistance seen by an emitter bypass capacitor."
    >
      <PanelGrid>
        <Panel title="Looking into the base">
          <Reflect view="base" />
          <p className="mx-auto mt-1 max-w-[340px] rounded-sm border border-line px-3 py-1.5 text-sm text-ink">rπ + (βo + 1) RE = {fix(rpi / 1e3, 1)} kΩ + 151 × 1 kΩ = {fix(baseInput(rpi, LAB.beta, LAB.re) / 1e3, 1)} kΩ</p>
        </Panel>
        <Panel title="Looking into the emitter">
          <Reflect view="emitter" />
          <p className="mx-auto mt-1 max-w-[340px] rounded-sm border border-line px-3 py-1.5 text-sm text-ink">Rs′ = 5 Ω ∥ 9.699 kΩ = {fix(rsP, 3)} Ω; (rπ + Rs′)/(βo + 1) = {fix(rpi + rsP, 3)}/151 = {fix(emitterInput(rpi, LAB.beta, rsP), 2)} Ω</p>
        </Panel>
      </PanelGrid>
      <p className="mt-3 rounded-sm border border-line px-3 py-2 text-center text-sm text-ink">
        Up from the base: impedance <InlineMath latex="\times (\beta_o + 1)" />. Down from the emitter: impedance <InlineMath latex="\div (\beta_o + 1)" />.
      </p>
    </Fig>
  )
}

/* ───────────────────────── f5-3 : gain against beta ───────────────────────── */

const GAIN_CURVES = [
  { name: 'degenerated, Rs = 1 kΩ', ze: 1000, rs: 1000 },
  { name: 'bypassed, Rs = 5 Ω', ze: 0, rs: 5 },
  { name: 'bypassed, Rs = 1 kΩ', ze: 0, rs: 1000 },
]
const BETAS = [100, 150, 300]

const lg = Math.log10

function F53() {
  const curves = useMemo(() => GAIN_CURVES.map((c) => sampleFn((b) => lg(gainMagnitude(b, c.ze, c.rs)), 50, 400, 120)), [])
  const yTicks: AxisTick[] = decadeTicks(0, 3, (n) => String(10 ** n))
  const xTicks = [50, 100, 150, 200, 250, 300, 350, 400].map((v) => ({ v, label: String(v) }))
  const g = (k: number, b: number) => gainMagnitude(b, GAIN_CURVES[k].ze, GAIN_CURVES[k].rs)
  const pct3 = 100 * (g(2, 300) / g(2, 100) - 1)
  const pct1 = 100 * (g(0, 300) / g(0, 100) - 1)
  const bx = 415
  return (
    <Fig
      id="f5-3"
      number="5.3"
      title="Voltage-gain magnitude of the lab amplifier against small-signal beta, with and without emitter degeneration."
      note="The bias holds I_C, and so g_m, constant while beta varies from 50 to 400. Degeneration makes the gain a resistor ratio; the bypassed stage is equally stable only while the source resistance is small compared with r_π."
    >
      <Plane bare clip={false} equal={false} x={[50, 620]} y={[0, 3]} aspect={0.8} maxHeight={380} label={`Gain magnitude on a logarithmic axis from 1 to 1000 against beta from 50 to 400 at I_C of 1 milliampere. Degenerated with R_s 1 kilohm: ${fix(g(0, 100), 3)}, ${fix(g(0, 150), 3)}, ${fix(g(0, 300), 3)} at beta 100, 150, 300. Bypassed with R_s 5 ohms: ${fix(g(1, 100), 2)}, ${fix(g(1, 150), 2)}, ${fix(g(1, 300), 2)}. Bypassed with R_s 1 kilohm: ${fix(g(2, 100), 1)}, ${fix(g(2, 150), 1)}, ${fix(g(2, 300), 1)}. The last rises by ${fix(pct3, 0)} per cent from beta 100 to 300; the first by ${fix(pct1, 1)} per cent.`}>
        <Axes x={[50, 400]} y={[0, 3]} xTicks={xTicks} yTicks={yTicks} yGrid={[]} xLabel="βo" yLabel="|Av|" />
        <Clipped>
          <VLine x={150} series="lib-ink" dotted />
          {curves.map((pts, k) => (
            <Curve key={k} pts={pts} series={SERIES[k]} width={2.6} />
          ))}
        </Clipped>
        {GAIN_CURVES.map((_, k) => (
          <Marks key={k} pts={BETAS.map((b) => [b, lg(g(k, b))] as Pt)} series={SERIES[k]} r={4.2} titles={BETAS.map((b) => `β = ${b}: ${fix(g(k, b), 2)}`)} />
        ))}
        <Segment a={[bx, lg(g(2, 100))]} b={[bx, lg(g(2, 300))]} className="stroke-ink" width={1.6} />
        <Segment a={[bx - 8, lg(g(2, 100))]} b={[bx, lg(g(2, 100))]} className="stroke-ink" width={1.6} />
        <Segment a={[bx - 8, lg(g(2, 300))]} b={[bx, lg(g(2, 300))]} className="stroke-ink" width={1.6} />
        <PlaneText at={[bx, lg(g(2, 200))]} anchor="start" offset={[8, 15]}>{`+${fix(pct3, 0)}%`}</PlaneText>
        <PlaneText at={[bx, lg(g(2, 200))]} anchor="start" offset={[8, 29]} className="fill-ink-muted text-[12px]">β 100→300</PlaneText>
        <Segment a={[bx, lg(g(0, 100))]} b={[bx, lg(g(0, 300))]} className="stroke-ink" width={2} />
        <PlaneText at={[bx, lg(g(0, 200))]} anchor="start" offset={[8, -6]}>{`+${fix(pct1, 1)}%`}</PlaneText>
        <PlaneText at={[150, 3]} anchor="start" offset={[4, 14]} className="fill-ink-muted text-[12px]">β = 150</PlaneText>
      </Plane>
      <Key items={GAIN_CURVES.map((c, k) => ({ role: (['c1', 'c2', 'c3'] as const)[k], text: c.name }))} />
      <div className="mt-3">
        <Table
          caption="Marked points"
          head={['Curve', 'β = 100', 'β = 150', 'β = 300']}
          rows={GAIN_CURVES.map((c, k) => [c.name, fix(g(k, 100), k === 0 ? 3 : k === 1 ? 2 : 1), fix(g(k, 150), k === 0 ? 3 : k === 1 ? 2 : 1), fix(g(k, 300), k === 0 ? 3 : k === 1 ? 2 : 1)])}
        />
      </div>
    </Fig>
  )
}

/* ───────────────────────── f5-4 : low-frequency response ───────────────────────── */

const lo = -1
const hi = 4

function F54() {
  const lx = (f: number) => Math.log10(f)
  const exact = useMemo(() => sampleFn((x) => lowFreqDb(10 ** x), lo, hi, 400), [])
  const inOnly = useMemo(() => sampleFn((x) => inputOnlyDb(10 ** x), lo, hi, 300), [])
  const byp = useMemo(() => sampleFn((x) => bypassOnlyDb(10 ** x), lo, hi, 300), [])
  const mid = dB(MIDBAND)
  const level = mid - 3.0103
  const fx = useMemo(() => crossRising(lowFreqDb, level, 1, 1000), [level])
  const sum = F1 + FP
  const hz = (n: number) => (n >= 3 ? `${10 ** (n - 3)}k` : String(10 ** n))
  const xTicks = decadeTicks(lo, hi, hz)
  const yTicks = [-20, -10, 0, 10, 20, 30, 40, 50].map((v) => ({ v, label: String(v).replace('-', '−') }))
  return (
    <Fig
      id="f5-4"
      number="5.4"
      title="Low-frequency magnitude response of the bypassed lab amplifier, exact and capacitor by capacitor."
      note="Gain in dB against frequency for the Experiment 3 circuit. The dashed curves are the two single-capacitor responses; the solid curve is the full circuit, which reaches −3 dB at 111.1 Hz, between the larger corner (63.1 Hz) and the sum of the corners (120.3 Hz), and keeps falling at low frequency because the input capacitor's corner moves down to about 17 Hz only once the emitter is effectively unbypassed."
    >
      <Plane bare clip={false} equal={false} x={[lo, hi]} y={[-20, 55]} aspect={0.85} maxHeight={420} label={`Gain in decibels against frequency from 0.1 hertz to 10 kilohertz. Mid-band ${fix(mid, 2)} decibels. The exact curve is ${fix(lowFreqDb(10), 2)} decibels at 10 hertz and ${fix(lowFreqDb(1), 2)} at 1 hertz and reaches minus 3 decibels at ${fix(fx, 1)} hertz. Dashed curves: input capacitor only, corner ${fix(F1, 2)} hertz; bypass network only, zero ${fix(FZ, 2)} hertz, pole ${fix(FP, 2)} hertz, shelf ${fix(dB(SHELF), 1)} decibels. The sum of the corners is ${fix(sum, 1)} hertz.`}>
        <Axes x={[lo, hi]} y={[-20, 55]} xTicks={xTicks} yTicks={yTicks} xGrid={[]} xLabel="f (Hz)" yLabel="gain (dB)" />
        <Clipped>
          <HLine y={level} series="lib-ink" dotted />
          {[F1, FP, fx, sum].map((f, k) => (
            <VLine key={k} x={lx(f)} series="lib-ink" dashed width={1} />
          ))}
          <Curve pts={inOnly} series="lib-c2" dashed width={2} />
          <Curve pts={byp} series="lib-c3" dashed width={2} />
          <Curve pts={exact} series="lib-c1" width={2.8} />
        </Clipped>
        <PlaneText at={[lx(F1), 10]} anchor="end" offset={[-4, 0]} className="fill-ink text-[12px]">f1</PlaneText>
        <PlaneText at={[lx(FP), 2]} anchor="start" offset={[-2, 0]} className="fill-ink text-[12px]">fE</PlaneText>
        <PlaneText at={[lx(fx), -6]} anchor="start" offset={[4, 0]} className="fill-ink text-[12px]">{`exact ${fix(fx, 1)} Hz`}</PlaneText>
        <PlaneText at={[lx(sum), -14]} anchor="start" offset={[4, 0]} className="fill-ink text-[12px]">{`sum ${fix(sum, 1)} Hz`}</PlaneText>
        <PlaneText at={[hi, level]} anchor="end" offset={[-4, 14]} className="fill-ink-muted text-[12px]">{`−3 dB: ${fix(level, 2)} dB`}</PlaneText>
        <PlaneText at={[lo, 44]} anchor="start" offset={[4, 0]} className="fill-ink text-[12px]">degenerated gain</PlaneText>
        <PlaneText at={[lo, 44]} anchor="start" offset={[4, 14]} className="fill-ink text-[12px]">{`${fix(SHELF, 1)} (${fix(dB(SHELF), 1)} dB)`}</PlaneText>
        <Segment a={[lx(0.3), 35]} b={[lx(0.3), dB(SHELF) + 1]} className="stroke-ink-muted" width={1.2} />
      </Plane>
      <Key items={[{ role: 'c1', text: 'exact' }, { role: 'c2', text: 'input capacitor only', dashed: true }, { role: 'c3', text: 'bypass network only', dashed: true }]} />
      <p className="mt-2 text-sm text-ink-muted">
        Mid-band {fix(MIDBAND, 2)} ({fix(mid, 2)} dB). Exact curve: {fix(lowFreqDb(10), 2)} dB at 10 Hz, {fix(lowFreqDb(1), 2)} dB at 1 Hz; bypass-only curve {fix(bypassOnlyDb(1), 2)} dB at 1 Hz. Markers: f1 = {fix(F1, 2)} Hz, fE = {fix(FP, 2)} Hz, exact −3 dB at {fix(fx, 1)} Hz, sum of corners {fix(sum, 1)} Hz. Bypass zero {fix(FZ, 2)} Hz.
      </p>
    </Fig>
  )
}

/* ───────────────────────── i5-1 : DC and AC load lines ───────────────────────── */

function usePhase(active: boolean, periodMs = 4000): number {
  const [t, setT] = useState(0)
  useEffect(() => {
    if (!active || typeof requestAnimationFrame === 'undefined') return
    let id = 0
    const t0 = performance.now()
    const step = (now: number) => {
      setT(((now - t0) / periodMs) % 1)
      id = requestAnimationFrame(step)
    }
    id = requestAnimationFrame(step)
    return () => cancelAnimationFrame(id)
  }, [active, periodMs])
  return t
}

const reducedMotion = (): boolean => typeof window !== 'undefined' && typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

function I51() {
  const [s, setS] = useState<LoadLineInput>(LOADLINE_DEFAULT)
  const [paused, setPaused] = useState(reducedMotion)
  const r = loadLine(s)
  const phase = usePhase(!paused && !r.saturated)
  const th = 2 * Math.PI * phase
  const icq = s.icq
  const iAt = (v: number) => icq - (v - r.vceq) / r.rac
  const opt = r.icqOpt
  const vOpt = LL.vcc - opt * R_DC
  const vNow = r.vceq + r.vmax * Math.sin(th)
  const wave = useMemo(() => sampleFn((x) => r.vceq + r.vmax * Math.sin(x), 0, 4 * Math.PI, 240), [r.vceq, r.vmax])
  const acTop = icq + r.vceq / r.rac
  const limitText = r.saturated ? '—' : r.limited === 'equal' ? 'limits equal (optimum)' : r.limited === 'cutoff' ? 'limited by cutoff' : 'limited by saturation'
  const set = <K extends keyof LoadLineInput>(k: K) => (v: LoadLineInput[K]) => setS((o) => ({ ...o, [k]: v }))
  return (
    <Fig
      id="i5-1"
      number="5.5"
      kind="Interactive"
      title="DC and AC load lines of the lab amplifier, with the largest undistorted sine wave."
      note="Collector current against collector-emitter voltage for the Laboratory No. 3 circuit. The DC line is fixed by R_C + R_E; the AC line pivots about the Q-point with slope −1/R_AC. The highlighted segment is the largest sine wave that neither saturates nor cuts off; remember that in a bypassed stage distortion from the exponential appears long before this ceiling."
    >
      <ControlGrid>
        <NumFld label="Q-point current ICQ" unit="mA" value={s.icq} min={0.2} max={1.8} accMax={2.5} step={0.01} outsideMessage="ICQ limited to 0.20 to 2.50 mA" onChange={set('icq')} />
        <NumFld label="External load RL" unit="kΩ" value={s.rl} min={1} max={100} log sigFigs={3} inactive={s.noLoad} onActivate={() => set('noLoad')(false)} onChange={set('rl')} />
      </ControlGrid>
      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-3">
        <Check label="No load" checked={s.noLoad} onChange={set('noLoad')} />
        <Toggle label="Emitter" value={s.bypassed ? 'bypassed' : 'unbypassed'} onChange={(v) => set('bypassed')(v === 'bypassed')} options={[{ value: 'bypassed', label: 'Bypassed' }, { value: 'unbypassed', label: 'Unbypassed' }]} />
        <ActionButton onClick={() => set('icq')(Math.max(0.2, Math.min(1.8, Math.round(opt * 100) / 100)))}>Move to optimum</ActionButton>
        <Check label="Pause animation" checked={paused} onChange={setPaused} />
        <ResetButton onClick={() => { setS(LOADLINE_DEFAULT); setPaused(reducedMotion()) }} />
      </div>
      <div className="mt-4">
        <Plane equal={false} x={[0, 16]} y={[0, 4]} aspect={0.62} maxHeight={380} axisLabels={['vCE (V)', 'iC (mA)']} label={`Output plane. DC load line from ${fix(LL.vcc / R_DC, 3)} milliamperes at 0 volt to 15 volts. Q-point at ${fix(r.vceq, 2)} volts and ${fix(icq, 2)} milliamperes. AC load line of slope minus one over ${fix(r.rac, 3)} kilohms. ${r.saturated ? 'The Q-point is in saturation: no linear swing.' : `Largest undistorted swing on v_ce: plus and minus ${fix(r.vmax, 2)} volts, ${r.limited === 'equal' ? 'limits equal' : `limited by ${r.limited}`}.`}`}>
          <Poly pts={[[0, 0], [LL.vsat, 0], [LL.vsat, 4], [0, 4]]} series="lib-ink" opacity={0.12} width={0} />
          <Segment a={[0, LL.vcc / R_DC]} b={[LL.vcc, 0]} className="stroke-[var(--lib-c1)]" width={2.4} />
          {!r.saturated ? (
            <g>
              <Segment a={[0, acTop]} b={[r.vceq + icq * r.rac, 0]} className="stroke-[var(--lib-c2)]" width={2.4} />
              <Segment a={[r.vceq - r.vmax, iAt(r.vceq - r.vmax)]} b={[r.vceq + r.vmax, iAt(r.vceq + r.vmax)]} className="stroke-[var(--lib-c3)]" width={6} />
              <Dot at={[r.vceq, icq]} r={5} />
              <Dot at={[vNow, iAt(vNow)]} r={4} className="fill-[var(--lib-c4)]" />
            </g>
          ) : null}
          <Ring at={[vOpt, opt]} series="lib-c4" r={6} width={2.2} />
        </Plane>
        <Key items={[{ role: 'c1', text: `DC load line (${fix(R_DC, 1)} kΩ)` }, { role: 'c2', text: `AC load line (${sig(r.rac, 4)} kΩ)` }, { role: 'c3', text: 'largest undistorted swing' }, { role: 'c4', text: 'optimum Q-point (hollow)' }]} />
      </div>
      {!r.saturated ? (
        <div className="mt-4">
          <Plane bare clip={false} equal={false} x={[0, 4 * Math.PI]} y={[0, 16]} aspect={0.4} maxHeight={200} label={`Collector-emitter voltage against time for two periods: a sine of amplitude ${fix(r.vmax, 2)} volts about ${fix(r.vceq, 2)} volts.`}>
            <Axes x={[0, 4 * Math.PI]} y={[0, 16]} xTicks={[0, 2 * Math.PI, 4 * Math.PI].map((v, k) => ({ v, label: ['0', '2π', '4π'][k] }))} yTicks={[0, 5, 10, 15].map((v) => ({ v, label: String(v) }))} xLabel="ωt" yLabel="vCE (V)" />
            <Clipped>
              <HLine y={LL.vsat} series="lib-ink" dotted />
              <HLine y={r.vceq} series="lib-ink" dashed width={1} />
              <Curve pts={wave} series="lib-c3" width={2.6} />
            </Clipped>
            <Dot at={[th, vNow]} r={4} className="fill-[var(--lib-c4)]" />
          </Plane>
        </div>
      ) : null}
      <StatGrid cols={3} className="mt-4">
        <Stat label="V_CEQ" value={`${sig(r.vceq, 3)} V`} />
        <Stat label="R_AC" value={`${sig(r.rac, 4)} kΩ`} />
        <Stat label="Cutoff limit" value={`${sig(r.cutoff, 3)} V peak`} />
        <Stat label="Saturation limit" value={`${r.saturated ? '0' : sig(r.sat, 3)} V peak`} />
        <Stat label="Max undistorted peak at the collector" value={r.saturated ? '—' : `${sig(r.collectorSwing, 3)} V`} sub={limitText} />
        <Stat label="I_CQ,opt" value={`${sig(opt, 4)} mA`} />
      </StatGrid>
      <div className="mt-2 text-sm" aria-live="polite">
        {r.saturated ? <p className={WARN}>Q-point in saturation: no linear swing</p> : null}
        {!r.saturated && r.limited === 'equal' ? <p className="text-ink-muted">limits equal (optimum)</p> : null}
        {!r.saturated && !s.bypassed ? <p className="text-ink-muted">Unbypassed: the collector swing is the v_ce peak times R_L′/R_AC.</p> : null}
      </div>
    </Fig>
  )
}

/* ───────────────────────── f5-5 : high-frequency model and beta(f) ───────────────────────── */

function HybridHF() {
  return (
    <Frame w={260} h={226} maxWidth={360} label="High-frequency hybrid-pi model: r_pi in parallel with C_pi from B to E; C_mu from B to C across the top; controlled source g_m v_pi in parallel with r_o from C to E.">
      <Wire pts={[[14, 120], [50, 120]]} />
      <Wire pts={[[50, 120], [50, 44]]} />
      <Cap a={[50, 44]} b={[216, 44]} role="c2" size={12} />
      <Wire pts={[[216, 44], [216, 120], [246, 120]]} />
      <Res a={[50, 120]} b={[50, 190]} role="c1" />
      <Wire pts={[[50, 120], [104, 120]]} />
      <Cap a={[104, 120]} b={[104, 190]} role="c1" size={10} />
      <Wire pts={[[216, 120], [150, 120]]} />
      <Dia at={[150, 155]} r={18} role="c1" kind="i" dir={[0, 1]} />
      <Wire pts={[[150, 120], [150, 137]]} />
      <Wire pts={[[150, 173], [150, 190]]} />
      <Res a={[216, 120]} b={[216, 190]} role="c2" />
      <Wire pts={[[50, 190], [246, 190]]} />
      <Dt at={[50, 120]} r={2.4} />
      <Dt at={[104, 120]} r={2.4} />
      <Dt at={[150, 190]} r={2.4} />
      <Dt at={[216, 120]} r={2.4} />
      <Term at={[14, 120]} />
      <Term at={[246, 120]} />
      <Term at={[246, 190]} />
      <T x={14} y={108} anchor="start">B</T>
      <T x={246} y={108} anchor="end">C</T>
      <T x={246} y={208} anchor="end">E</T>
      <T x={133} y={34} role="c2" bold>Cμ</T>
      <T x={42} y={160} anchor="end">rπ</T>
      <T x={112} y={160} anchor="start">Cπ</T>
      <T x={174} y={158} anchor="start" role="c1">gm vπ</T>
      <T x={224} y={160} anchor="start" role="c2">ro</T>
    </Frame>
  )
}

function F55() {
  const gm = gmOf(1e-3)
  const cpi = cPiOf(gm, FT_LAB, 2.5e-12)
  const fb = FT_LAB / LAB.beta
  const lo = 4
  const hi = 9
  const yLo = Math.log10(0.5)
  const yHi = Math.log10(300)
  const curve = useMemo(() => sampleFn((x) => Math.log10(betaMag(10 ** x)), lo, hi, 300), [])
  const asym: Pt[] = [[lo, Math.log10(FT_LAB / 10 ** lo)], [hi, Math.log10(FT_LAB / 10 ** hi)]]
  const fl = (n: number) => (n >= 9 ? '1G' : n >= 6 ? `${10 ** (n - 6)}M` : `${10 ** (n - 3)}k`)
  return (
    <Fig
      id="f5-5"
      number="5.6"
      title="The high-frequency hybrid-pi model, and the current gain it predicts falling above f_β."
      note="Left, the model of Section 5.9, with illustrative lab-transistor values (f_T = 250 MHz, C_μ = 2.5 pF at 1 mA). Right, the short-circuit current gain: flat at β_o = 150, 3 dB down at f_β, then falling at 20 dB per decade to unity at f_T = β_o f_β, a product that does not depend on β_o."
    >
      <PanelGrid>
        <Panel title="High-frequency hybrid-pi model">
          <HybridHF />
          <p className="mt-1 text-sm text-ink-muted">Cπ = {fix(cpi * 1e12, 2)} pF, Cμ = 2.5 pF, rπ = {fix(LAB.beta / gm / 1e3, 1)} kΩ, gm = {fix(gm * 1e3, 2)} mS</p>
        </Panel>
        <Panel title="|β(f)| of the short-circuit current gain">
          <Plane bare clip={false} equal={false} x={[lo, hi]} y={[yLo, yHi]} aspect={0.9} maxHeight={340} label={`Short-circuit current gain magnitude on logarithmic axes from 10 kilohertz to 1 gigahertz and 0.5 to 300. Flat at 150, equal to ${fix(betaMag(fb), 1)} at f_beta of 1.667 megahertz, then falling at 20 decibels per decade to 1.00 at f_T of 250 megahertz.`}>
            <Axes x={[lo, hi]} y={[yLo, yHi]} xTicks={decadeTicks(lo, hi, fl)} yTicks={[0, 1, 2].map((v) => ({ v, label: String(10 ** v) }))} xGrid={[]} xLabel="f (Hz)" yLabel="|β|" />
            <Clipped>
              <HLine y={Math.log10(150)} series="lib-ink" dashed width={1.2} />
              <Curve pts={asym} series="lib-ink" dashed width={1.2} />
              <Curve pts={curve} series="lib-c1" width={2.8} />
            </Clipped>
            <Dot at={[Math.log10(fb), Math.log10(betaMag(fb))]} r={5} />
            <Dot at={[Math.log10(FT_LAB), 0]} r={5} />
            <PlaneText at={[Math.log10(fb), Math.log10(betaMag(fb))]} anchor="end" offset={[-10, 20]}>fβ = 1.667 MHz</PlaneText>
            <PlaneText at={[Math.log10(FT_LAB), 0]} anchor="end" offset={[-8, 20]}>fT = 250 MHz</PlaneText>
          </Plane>
          <Key items={[{ role: 'c1', text: '|β(f)|' }, { role: 'ink', text: 'asymptotes: 150 and fT/f', dashed: true }]} />
        </Panel>
      </PanelGrid>
      <p className="mt-2 text-sm text-ink-muted">At f_β the magnitude is {fix(betaMag(fb), 1)} (= 150/√2); at f_T it is {fix(betaMag(FT_LAB), 2)}.</p>
    </Fig>
  )
}

/* ───────────────────────── i5-2 : the whole frequency response ───────────────────────── */

const AMP_UI = { rs: 5, c1: 1, ce: 100, re1: 0, cmu: 2.5, ft: 250, beta: 150 }
type AmpUi = typeof AMP_UI

const toSi = (u: AmpUi): AmpInput => ({ rs: u.rs, c1: u.c1 * 1e-6, ce: u.ce * 1e-6, re1: u.re1, cmu: u.cmu * 1e-12, ft: u.ft * 1e6, beta: u.beta })

const hzText = (v: number): string => (v >= 1e6 ? `${sig(v / 1e6, 4)} MHz` : v >= 1e3 ? `${sig(v / 1e3, 4)} kHz` : `${sig(v, 4)} Hz`)

function I52() {
  const [u, setU] = useState<AmpUi>(AMP_UI)
  const set = <K extends keyof AmpUi>(k: K) => (v: AmpUi[K]) => setU((o) => ({ ...o, [k]: v }))
  const a = useMemo(() => toSi(u), [u])
  const mdl = useMemo(() => ampModel(a), [a])
  const bad = !(mdl.cpi > 0)
  const calc = useMemo(() => {
    if (bad) return null
    const s = sweep(a, mdl)
    return { s, edges: exactEdges(a, mdl, s), est: estimates(a, mdl), db: s.mag.map((m, k) => [Math.log10(s.f[k]), dB(m)] as Pt) }
  }, [a, mdl, bad])
  const peakDb = calc ? dB(calc.s.peak) : 0
  const lx = Math.log10
  const e = calc?.edges
  const est = calc?.est
  const bw = e && e.fl !== null && e.fh !== null ? e.fh - e.fl : null
  const fl = e ? (e.fl === null ? '< 0.1 Hz' : `${sig(e.fl, 4)} Hz`) : '—'
  const fh = e ? (e.fh === null ? '> 1 GHz' : hzText(e.fh)) : '—'
  const xTicks = decadeTicks(-1, 9, (n) => (n >= 9 ? '1G' : n >= 6 ? `${10 ** (n - 6)}M` : n >= 3 ? `${10 ** (n - 3)}k` : String(10 ** n)))
  const yTicks = [-20, -10, 0, 10, 20, 30, 40, 50].map((v) => ({ v, label: String(v).replace('-', '−') }))
  const bandLo = e && e.fl !== null ? lx(e.fl) : -1
  const bandHi = e && e.fh !== null ? lx(e.fh) : 9
  const flEstOk = est && Number.isFinite(est.flEst)
  return (
    <Fig
      id="i5-2"
      number="5.7"
      kind="Interactive"
      title="The whole frequency response of the lab amplifier: low-frequency corners, mid-band gain and high-frequency cutoff."
      note="Gain in dB of the Laboratory No. 3 amplifier from 0.1 Hz to 1 GHz, computed exactly from the complete small-signal circuit including r_o (which is why the default exact f_L is 107.4 Hz rather than the 111.1 Hz of Worked example 5.6, which neglects r_o). Solid markers are exact −3 dB frequencies, dashed markers the short-circuit and open-circuit time-constant estimates; the bias current stays at 1 mA whatever the controls do."
    >
      <ControlGrid>
        <NumFld label="Source resistance Rs" unit="Ω" value={u.rs} min={5} max={10000} log sigFigs={3} onChange={set('rs')} />
        <NumFld label="Coupling capacitor C1" unit="μF" value={u.c1} min={0.1} max={100} log sigFigs={3} onChange={set('c1')} />
        <NumFld label="Bypass capacitor CE" unit="μF" value={u.ce} min={10} max={1000} log sigFigs={3} onChange={set('ce')} />
        <NumFld label="Unbypassed emitter resistance RE1" unit="Ω" value={u.re1} min={0} max={1000} step={10} onChange={set('re1')} />
        <NumFld label="Cμ" unit="pF" value={u.cmu} min={0.5} max={10} step={0.1} onChange={set('cmu')} />
        <NumFld label="fT" unit="MHz" value={u.ft} min={50} max={1000} log sigFigs={3} onChange={set('ft')} />
        <NumFld label="βo" value={u.beta} min={50} max={400} step={10} onChange={set('beta')} />
      </ControlGrid>
      <div className="mt-3">
        <ResetButton onClick={() => setU(AMP_UI)} />
      </div>
      <p className="mt-2 text-sm text-ink-muted">R_E2 = 1000 Ω − R_E1 = {fix(1000 - u.re1, 0)} Ω (the DC bias stays fixed at I_C = 1 mA).</p>
      <div className="mt-3">
        <Plane bare clip={false} equal={false} x={[-1, 9]} y={[-20, 55]} aspect={0.75} maxHeight={420} label={bad ? 'Gain plot unavailable: C_mu is larger than g_m over 2 pi f_T, so the model cannot be evaluated.' : `Gain in decibels against frequency from 0.1 hertz to 1 gigahertz. Peak ${sig(calc!.s.peak, 4)} (${fix(peakDb, 2)} decibels). Exact minus 3 decibel frequencies: lower ${fl}, upper ${fh}. Estimates: lower ${flEstOk ? `${sig(est!.flEst, 4)} hertz` : 'not defined'}, upper ${hzText(est!.fhEst)}.`}>
          <Axes x={[-1, 9]} y={[-20, 55]} xTicks={xTicks} yTicks={yTicks} xGrid={[]} xLabel="f (Hz)" yLabel="gain (dB)" />
          {calc ? (
            <Clipped>
              <Poly pts={[[bandLo, -20], [bandHi, -20], [bandHi, 55], [bandLo, 55]]} series="lib-c1" opacity={0.1} width={0} />
              <HLine y={peakDb - 3.0103} series="lib-ink" dotted />
              <Curve pts={calc.db} series="lib-c1" width={2.6} />
              {e && e.fl !== null ? <VLine x={lx(e.fl)} series="lib-c1" dashed={false} width={1.8} /> : null}
              {e && e.fh !== null ? <VLine x={lx(e.fh)} series="lib-c1" dashed={false} width={1.8} /> : null}
              {est && flEstOk && est.flEst > 0 ? <VLine x={lx(est.flEst)} series="lib-c2" dashed width={1.6} /> : null}
              {est && est.fhEst > 0 ? <VLine x={lx(est.fhEst)} series="lib-c2" dashed width={1.6} /> : null}
            </Clipped>
          ) : (
            <PlaneText at={[4, 17]} anchor="middle">plot not available</PlaneText>
          )}
        </Plane>
        <Key items={[{ role: 'c1', text: 'exact |A|, solid markers at exact −3 dB' }, { role: 'c2', text: 'time-constant estimates', dashed: true }, { role: 'ink', text: 'peak − 3.01 dB' }]} />
      </div>
      {bad ? (
        <p role="alert" className={`mt-3 text-sm ${WARN}`}>Cμ is larger than gm/(2π fT): fT too low for this Cμ at 1 mA</p>
      ) : (
        <StatGrid cols={3} className="mt-4">
          <Stat label="Peak |A|" value={sig(calc!.s.peak, 4)} sub={`${fix(peakDb, 2)} dB`} />
          <Stat label="Mid-band estimate |K Rin/(Rs + Rin)|" value={sig(Math.abs(est!.mid), 4)} />
          <Stat label="f_L exact / estimate" value={`${fl} / ${flEstOk ? `${sig(est!.flEst, 4)} Hz` : '—'}`} />
          <Stat label="f_H exact / estimate" value={`${fh} / ${hzText(est!.fhEst)}`} />
          <Stat label="C_in" value={`${sig(est!.cin * 1e12, 4)} pF`} />
          <Stat label="Bandwidth f_H − f_L" value={bw === null ? '—' : hzText(Number(bw.toPrecision(3)))} />
        </StatGrid>
      )}
      <div className="mt-2 space-y-1 text-sm" aria-live="polite">
        {!bad && mdl.re2 === 0 ? <p className={WARN}>all of R_E unbypassed: C_E has no effect</p> : null}
        {!bad && e?.flBeyond ? <p className="text-ink-muted">The lower −3 dB point is below 0.1 Hz.</p> : null}
        {!bad && e?.fhBeyond ? <p className="text-ink-muted">The upper −3 dB point is above 1 GHz.</p> : null}
      </div>
    </Fig>
  )
}

export function Ch05Visual({ id }: { id: string }) {
  switch (id) {
    case 'f5-1':
      return <F51 />
    case 'f5-2':
      return <F52 />
    case 'f5-3':
      return <F53 />
    case 'f5-4':
      return <F54 />
    case 'i5-1':
      return <I51 />
    case 'f5-5':
      return <F55 />
    case 'i5-2':
      return <I52 />
    default:
      return null
  }
}
