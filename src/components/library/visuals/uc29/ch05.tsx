import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid } from '@/components/long-form/chart-kit'
import { InlineMath } from '@/components/portable-text/math'
import { Plane, PlaneText, PolyLine, Poly, Ring, Segment, StrictSliderField, fmt, fmtTrim } from '@/components/library/viz-kit'
import { Curve, HLine, VLine, sampleFn } from '@/components/library/plot-kit'
import { Arr, Dt, Fig, Frame, Gnd, Key, Mos, PDot, Panel, PanelGrid, Reading, Res, T, Table, VSrc, WARN, Wire, mosPorts } from './shared'
import { Dia } from './schem'
import {
  AMP_DEFAULT,
  BIAS_AMP,
  EX52,
  ampPoint,
  bias,
  edge,
  fullTransfer,
  iDS,
  knee,
  noise,
  powerBalance,
  region,
  transfer,
  tri,
  type AmpParams,
  type Region,
} from './math-ch05'

/* ───────────────────────── f5-1 : the four dependent sources ───────────────────────── */

function SourcePanel({ kind, label, rel }: { kind: 'vcvs' | 'vccs' | 'ccvs' | 'cccs'; label: string; rel: string }) {
  const voltageOut = kind === 'vcvs' || kind === 'ccvs'
  return (
    <Frame w={280} h={132} label={label}>
      {/* control port (left, c2) */}
      <Wire pts={[[24, 28], [40, 28]]} role="c2" />
      <Wire pts={[[24, 96], [40, 96]]} role="c2" />
      <Dt at={[24, 28]} open role="c2" />
      <Dt at={[24, 96]} open role="c2" />
      <Arr from={[44, 92]} to={[44, 34]} role="c2" w={1.6} head={6} />
      <T x={54} y={66} anchor="start" role="c2" bold>
        v_C
      </T>
      <Arr from={[2, 28]} to={[20, 28]} role="c2" w={1.6} head={6} />
      <T x={4} y={18} anchor="start" role="c2" bold>
        i_C
      </T>
      {/* output port (right, c1) */}
      <Wire pts={[[250, 28], [150, 28], [150, 44]]} role="c1" />
      <Wire pts={[[150, 82], [150, 96], [250, 96]]} role="c1" />
      <Dt at={[250, 28]} open role="c1" />
      <Dt at={[250, 96]} open role="c1" />
      <Dia at={[150, 63]} r={19} role="c1" kind={voltageOut ? 'v' : 'i'} dir={[0, 1]} />
      <Arr from={[176, 28]} to={[214, 28]} role="c1" w={1.6} head={6} />
      <T x={195} y={20} role="c1" bold>
        i_O
      </T>
      <Arr from={[262, 94]} to={[262, 32]} role="c1" w={1.6} head={6} />
      <T x={228} y={66} anchor="start" role="c1" bold>
        v_O
      </T>
      <T x={140} y={124} bold>
        {rel}
      </T>
    </Frame>
  )
}

function F51() {
  return (
    <Fig
      id="f5-1"
      number="5.1"
      title="The four dependent sources: a diamond whose value is read from a control port."
      evidence={['SYNTHESIS']}
      note="Each box has a control port (left) and an output port (right). The output is a function of what is measured at the control port; when the control port draws no current it is often not drawn, and the dependence is written inside the diamond instead."
    >
      <PanelGrid>
        <Panel title={<>(a) VCVS: <InlineMath latex="v_O=\mu v_C" /></>}>
          <SourcePanel kind="vcvs" rel="v_O = μ v_C" label="Voltage-controlled voltage source: control port on the left with v_C and i_C, output port on the right with v_O and i_O, and a diamond with plus and minus signs. v_O equals mu times v_C." />
        </Panel>
        <Panel title={<>(b) VCCS: <InlineMath latex="i_O=g\,v_C" /></>}>
          <SourcePanel kind="vccs" rel="i_O = g v_C" label="Voltage-controlled current source: control port on the left, output port on the right, and a diamond containing an arrow. i_O equals g times v_C." />
        </Panel>
        <Panel title={<>(c) CCVS: <InlineMath latex="v_O=r\,i_C" /></>}>
          <SourcePanel kind="ccvs" rel="v_O = r i_C" label="Current-controlled voltage source: control port on the left, output port on the right, and a diamond with plus and minus signs. v_O equals r times i_C." />
        </Panel>
        <Panel title={<>(d) CCCS: <InlineMath latex="i_O=\beta\, i_C" /></>}>
          <SourcePanel kind="cccs" rel="i_O = β i_C" label="Current-controlled current source: control port on the left, output port on the right, and a diamond containing an arrow. i_O equals beta times i_C." />
        </Panel>
      </PanelGrid>
      <div className="mt-6">
        <Panel title="Short-form drawing of the VCCS (control port omitted)">
          <Frame w={240} h={112} maxWidth={300} label="Short form of a voltage-controlled current source: a resistor with voltage v_R across it, and a separate diamond current source with i equals f of v_R written inside; the control port is not drawn.">
            <Wire pts={[[40, 14], [150, 14], [150, 19]]} role="c2" />
            <Wire pts={[[40, 100], [150, 100], [150, 91]]} role="c2" />
            <Res a={[40, 14]} b={[40, 100]} role="c2" />
            <Arr from={[66, 90]} to={[66, 24]} role="c2" w={1.6} head={6} />
            <T x={76} y={60} anchor="start" role="c2" bold>
              v_R
            </T>
            <Dia at={[150, 55]} r={36} role="c1" kind="text" text="i = f(v_R)" />
            <Arr from={[196, 28]} to={[196, 84]} role="c1" w={1.6} head={6} />
            <T x={206} y={60} anchor="start" role="c1" bold>
              i
            </T>
          </Frame>
        </Panel>
      </div>
      <div className="mt-4">
        <Table
          caption="Dependent sources: coefficient and units"
          head={['Source', 'Relation', 'Coefficient', 'Units']}
          rows={[
            ['VCVS', <InlineMath key="a" latex="v_O=\mu v_C" />, 'μ', 'dimensionless'],
            ['VCCS', <InlineMath key="b" latex="i_O=g v_C" />, 'g', 'siemens (S)'],
            ['CCVS', <InlineMath key="c" latex="v_O=r i_C" />, 'r', 'ohm (Ω)'],
            ['CCCS', <InlineMath key="d" latex="i_O=\beta i_C" />, 'β', 'dimensionless'],
          ]}
        />
      </div>
    </Fig>
  )
}

/* ───────────────────────── f5-2 : transfer curve of worked example 5.2 ───────────────────────── */

const T52 = (v: number) => transfer(EX52, v)
const PTS52: [number, number][] = [[1, 12], [1.5, 11.25], [2, 9], [2.5, 5.25], [3, 0], [3.5, -6.75]]

function F52() {
  return (
    <Fig
      id="f5-2"
      number="5.2"
      title="A dependent current source and a resistor give an inverting amplifier with a nonlinear transfer curve."
      note="Horizontal axis is the input voltage and vertical axis the output voltage of the circuit with V_S = 12 V. The steep part of the curve is the amplifying region; the dashed part is the mathematics of the model, not what a passive device does."
    >
      <Plane x={[0, 4]} y={[-10, 13]} equal={false} aspect={1.05} maxHeight={480} tickStep={[1, 2]} axisLabels={['v_I (V)', 'v_O (V)']} label="Transfer curve v_O against v_I for V_S = 12 V, K = 1 mA/V², R_L = 6 kΩ. The output is 12 V up to v_I = 1 V, then falls along the parabola 12 − 3 (v_I − 1)² through (1.5, 11.25), (2, 9), (2.5, 5.25) and (3, 0). A red dashed continuation below zero reaches −9.87 V at 3.7 V and is not physical. The tangent at v_I = 2 V has slope −6, and for v_I below 1.167 V the gain magnitude is below 1.">
        <Poly pts={[[0, -10], [1 + 1 / 6, -10], [1 + 1 / 6, 13], [0, 13]]} series="lib-ink" opacity={0.07} width={0.5} />
        <PlaneText at={[0.04, -4]} className="fill-ink-muted text-[12px]">
          gain
        </PlaneText>
        <PlaneText at={[0.04, -4]} className="fill-ink-muted text-[12px]" offset={[0, 14]}>
          below 1
        </PlaneText>
        <HLine y={0} dotted />
        <Curve pts={sampleFn(T52, 0, 3, 300)} series="lib-c1" width={2.5} />
        <Curve pts={sampleFn(T52, 3, 3.7, 60)} series="lib-c4" dashed width={2.25} />
        <PolyLine pts={[[1.7, 9 + 6 * 0.3], [2.3, 9 - 6 * 0.3]]} series="lib-c3" width={2.25} />
        <Segment a={[2, 9]} b={[2.1, 9]} width={1.5} />
        <Segment a={[2.1, 9]} b={[2.1, T52(2.1)]} width={1.5} />
        <PlaneText at={[1.85, 8.3]} anchor="end" className="fill-ink text-[12px]">
          Δv_O/Δv_I
        </PlaneText>
        <PlaneText at={[1.85, 8.3]} anchor="end" className="fill-ink text-[12px]" offset={[0, 14]}>
          = −6.3
        </PlaneText>
        {PTS52.map(([x, y]) => (
          <PDot key={x} at={[x, y]} series="lib-c1" r={4.5} label={fmtTrim(y, 2)} offset={[8, -8]} />
        ))}
        <PlaneText at={[2.95, -4.5]} anchor="end" series="lib-c4">
          formula predicts
        </PlaneText>
        <PlaneText at={[2.95, -4.5]} anchor="end" series="lib-c4" offset={[0, 14]}>
          v_O &lt; 0: source would
        </PlaneText>
        <PlaneText at={[2.95, -4.5]} anchor="end" series="lib-c4" offset={[0, 28]}>
          deliver power
        </PlaneText>
      </Plane>
      <Key
        items={[
          { role: 'c1', text: 'v_O = 12 − 3 (v_I − 1)² for v_I ≥ 1 V' },
          { role: 'c4', text: 'formula predicts v_O < 0: source would deliver power', dashed: true },
          { role: 'c3', text: 'tangent at v_I = 2 V, slope −6' },
          { role: 'muted', text: 'bracket: v_I 2.0 → 2.1 V, v_O 9 → 8.37 V, Δv_O/Δv_I = −6.3' },
        ]}
      />
      <div className="mt-3">
        <Table caption="Table points of worked example 5.2" head={['v_I (V)', ...PTS52.map((p) => fmtTrim(p[0], 1))]} rows={[['v_O (V)', ...PTS52.map((p) => fmtTrim(p[1], 2))]]} />
      </div>
    </Fig>
  )
}

/* ───────────────────────── f5-3 : amplifier ports and power ───────────────────────── */

function PortsPanel() {
  return (
    <Frame w={280} h={172} label="Block diagram of an amplifier: an input port on the left (v_I, i_I, with i_I = 0 for the MOSFET gate), an output port on the right (v_O, i_O), and a power port on top connected to V_S = 8 V. A common ground line along the bottom connects all three ports.">
      <rect x={72} y={38} width={136} height={72} rx={4} fill="none" strokeWidth={2} style={{ stroke: 'var(--lib-c1)' }} />
      <T x={140} y={78} role="c1" bold>
        Amplifier
      </T>
      <Dt at={[20, 55]} open />
      <Dt at={[20, 100]} open />
      <Wire pts={[[20, 55], [72, 55]]} />
      <Wire pts={[[20, 100], [20, 140]]} />
      <Arr from={[26, 55]} to={[62, 55]} role="c2" w={1.6} head={6} />
      <T x={44} y={45} role="c2" bold>
        i_I
      </T>
      <Arr from={[40, 98]} to={[40, 60]} role="c2" w={1.6} head={6} />
      <T x={46} y={84} anchor="start" role="c2" bold>
        v_I
      </T>
      <Dt at={[262, 55]} open />
      <Dt at={[262, 100]} open />
      <Wire pts={[[208, 55], [262, 55]]} />
      <Wire pts={[[262, 100], [262, 140]]} />
      <Arr from={[214, 55]} to={[250, 55]} role="c1" w={1.6} head={6} />
      <T x={232} y={45} role="c1" bold>
        i_O
      </T>
      <Arr from={[246, 98]} to={[246, 60]} role="c1" w={1.6} head={6} />
      <T x={216} y={84} anchor="start" role="c1" bold>
        v_O
      </T>
      <Dt at={[140, 14]} open role="c2" />
      <Wire pts={[[140, 14], [140, 38]]} role="c2" />
      <T x={150} y={20} anchor="start" role="c2" bold>
        V_S = 8 V
      </T>
      <Wire pts={[[20, 140], [262, 140]]} />
      <Wire pts={[[140, 110], [140, 140]]} />
      <Gnd at={[140, 140]} />
      <T x={4} y={166} anchor="start" role="muted">
        i_I = 0 for the MOSFET gate
      </T>
    </Frame>
  )
}

function ExamplePanel() {
  const p = mosPorts(138, 100)
  return (
    <Frame w={280} h={176} label="Running example: V_S = 8 volts supplies a 4 kilo-ohm load resistor in series with a MOSFET whose gate is held at v_I = 2 volts. The drain current is i_D = 1 milliamp and the output is v_O = 4 volts.">
      <VSrc at={[36, 60]} plus="up" role="c2" />
      <T x={52} y={64} anchor="start" role="c2" bold>
        V_S = 8 V
      </T>
      <Wire pts={[[36, 48], [36, 16], [150, 16]]} role="c2" />
      <Res a={[150, 16]} b={[150, 64]} role="c2" />
      <T x={164} y={44} anchor="start" role="c2">
        R_L = 4 kΩ
      </T>
      <Wire pts={[[150, 64], [150, p.d[1]]]} />
      <Wire pts={[[150, 64], [200, 64]]} />
      <Dt at={[200, 64]} open />
      <T x={208} y={68} anchor="start" bold>
        v_O = 4 V
      </T>
      <Mos at={[138, 100]} />
      <Wire pts={[p.g, [60, 100]]} />
      <VSrc at={[60, 112]} plus="up" role="c1" />
      <T x={78} y={134} anchor="start" role="c1" bold>
        v_I = 2 V
      </T>
      <Wire pts={[[60, 124], [60, 152], [150, 152]]} />
      <Wire pts={[[36, 72], [36, 152], [60, 152]]} />
      <Wire pts={[p.s, [150, 152]]} />
      <Gnd at={[100, 152]} />
      <Arr from={[172, 80]} to={[172, 124]} role="c3" w={1.6} head={6} />
      <T x={180} y={106} anchor="start" role="c3" bold>
        i_D = 1 mA
      </T>
    </Frame>
  )
}

function PowerBar() {
  const b = powerBalance()
  return (
    <Frame w={280} h={104} label="Power-flow bar: the supply delivers 8 milliwatts, which divides into 4 milliwatts in the load resistor and 4 milliwatts in the device.">
      <T x={20} y={16} anchor="start" role="c2" bold>
        supply: {fmt(b.supply, 0)} mW
      </T>
      <rect x={20} y={22} width={240} height={20} style={{ fill: 'var(--lib-c2)', fillOpacity: 0.3, stroke: 'var(--lib-c2)' }} strokeWidth={1.5} />
      <Arr from={[140, 46]} to={[140, 56]} role="muted" w={1.4} head={5} />
      <rect x={20} y={58} width={120} height={20} style={{ fill: 'var(--lib-c4)', fillOpacity: 0.3, stroke: 'var(--lib-c4)' }} strokeWidth={1.5} />
      <rect x={140} y={58} width={120} height={20} style={{ fill: 'var(--lib-c3)', fillOpacity: 0.3, stroke: 'var(--lib-c3)' }} strokeWidth={1.5} />
      <T x={20} y={96} anchor="start" role="c4" bold>
        R_L: {fmt(b.load, 0)} mW
      </T>
      <T x={260} y={96} anchor="end" role="c3" bold>
        device: {fmt(b.device, 0)} mW
      </T>
    </Frame>
  )
}

const NOISE = noise(81, 10)
const SIG_T = Array.from({ length: 81 }, (_, k) => k / 80)

function F53() {
  const quiet = SIG_T.map((t, k) => [t, 0.5 * Math.sin(2 * Math.PI * t) + NOISE[k]] as [number, number])
  const loud = SIG_T.map((t, k) => [t, 50 * Math.sin(2 * Math.PI * t) + NOISE[k]] as [number, number])
  return (
    <Fig
      id="f5-3"
      number="5.3"
      title="An amplifier has an input port, an output port and a power port, and the extra output power comes from the supply."
      evidence={['SYNTHESIS']}
      note="Left: the three ports of an amplifier, sharing a ground. Right: the same circuit with numbers; the energy delivered to the output all comes through the power port. The waveforms show why amplifying before a noisy wire helps."
    >
      <PanelGrid>
        <Panel title="Three ports and a common ground">
          <PortsPanel />
        </Panel>
        <Panel title="The running example at v_I = 2 V">
          <ExamplePanel />
          <PowerBar />
        </Panel>
      </PanelGrid>
      <div className="mt-6">
        <PanelGrid>
          <Panel title="1 mV peak-to-peak signal + 10 mV noise: unreadable">
            <Plane x={[0, 1]} y={[-60, 60]} equal={false} aspect={0.6} maxHeight={240} tickStep={[0.5, 20]} axisLabels={['t (periods)', 'mV']} label="A 1 millivolt peak-to-peak sine wave with 10 millivolts of noise added: the noise hides the signal completely.">
              <Curve pts={sampleFn((t) => 0.5 * Math.sin(2 * Math.PI * t), 0, 1, 120)} series="lib-c3" dashed width={1.75} />
              <Curve pts={quiet} series="lib-c4" width={1.75} />
            </Plane>
          </Panel>
          <Panel title="Same signal amplified by 100, then + 10 mV noise: clear">
            <Plane x={[0, 1]} y={[-60, 60]} equal={false} aspect={0.6} maxHeight={240} tickStep={[0.5, 20]} axisLabels={['t (periods)', 'mV']} label="The same sine wave amplified by 100 to 100 millivolts peak-to-peak, then the same 10 millivolts of noise added: the sine is clearly visible.">
              <Curve pts={sampleFn((t) => 50 * Math.sin(2 * Math.PI * t), 0, 1, 120)} series="lib-c3" dashed width={1.75} />
              <Curve pts={loud} series="lib-c1" width={1.75} />
            </Plane>
          </Panel>
        </PanelGrid>
        <Key items={[{ role: 'c3', text: 'the signal alone', dashed: true }, { role: 'c4', text: 'signal + noise, noisy wire first' }, { role: 'c1', text: 'amplified signal + noise' }]} />
      </div>
    </Fig>
  )
}

/* ───────────────────────── f5-4 : MOSFET characteristics ───────────────────────── */

const VGS = [1.5, 2, 2.5, 3] as const

function F54() {
  return (
    <Fig
      id="f5-4"
      number="5.4"
      title="The MOSFET's i_DS–v_DS characteristics: cut-off, triode and saturation."
      note="Horizontal axis v_DS, vertical axis i_DS, one curve per gate voltage. The dashed parabola passes through each knee: left of it the device is resistive, right of it it is a current source whose level grows like the square of v_GS − V_T."
    >
      <Plane x={[0, 6]} y={[0, 7]} equal={false} aspect={0.95} maxHeight={500} tickStep={[1, 1]} axisLabels={['v_DS (V)', 'i_DS (mA)']} label="MOSFET characteristics with K = 2 mA/V² and V_T = 1 V. For v_GS = 0.8 V the current is zero (cut-off). For v_GS = 1.5, 2, 2.5 and 3 V each curve rises from the origin like a resistor and flattens at 0.25, 1, 2.25 and 4 mA, with knees at v_DS = 0.5, 1, 1.5 and 2 V. A dashed parabola i = v_DS² passes through the knees; left of it is the triode region, right of it saturation.">
        <PolyLine pts={[[0, 0], [6, 0]]} series="lib-c1" width={2.5} />
        {VGS.map((g) => {
          const k = knee(g)
          const lvl = iDS(g, 6)
          return (
            <g key={g}>
              <Curve pts={sampleFn((v) => iDS(g, v), 0, k, 40)} series="lib-c1" width={1.75} />
              <PolyLine pts={[[k, lvl], [6, lvl]]} series="lib-c1" width={2.5} />
              <PlaneText at={[6, lvl]} anchor="end" offset={[-4, -6]} series="lib-c1">
                {fmtTrim(g, 1)} V
              </PlaneText>
            </g>
          )
        })}
        <Curve pts={sampleFn((v) => v * v, 0, 2.65, 60)} series="lib-c3" dashed width={2} />
        {VGS.map((g) => (
          <Ring key={g} at={[knee(g), iDS(g, 6)]} series="lib-c3" r={4.5} />
        ))}
        <PlaneText at={[0.15, 6.5]} className="fill-ink-muted text-[12px]">
          triode (SR)
        </PlaneText>
        <PlaneText at={[3, 5.5]} className="fill-ink-muted text-[12px]">
          saturation (SCS)
        </PlaneText>
      </Plane>
      <Key
        items={[
          { role: 'c1', text: 'one curve per v_GS: 0.8 V is cut-off (i = 0 on the axis); 1.5, 2.0, 2.5, 3.0 V are labelled at the right' },
          { role: 'c3', text: 'knee parabola i = v_DS², through the knees at 0.5, 1, 1.5, 2 V', dashed: true },
        ]}
      />
      <Reading
        items={[
          'At v_GS = 3 V, i_DS = 4 mA for every v_DS ≥ 2 V; the saturation levels are 0.25, 1, 2.25 and 4 mA.',
          'Left of the parabola: triode (SR model). Right of it: saturation (SCS model).',
          'The triode formula is beyond the course; the lecture draws the left part as roughly straight.',
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i5-1 : large-signal explorer ───────────────────────── */

const REGION_TEXT: Record<Region, string> = {
  cutoff: 'cut-off: v_O = V_S, i_DS = 0, gain 0',
  saturation: 'saturation',
  triode: 'triode: the saturation formula is invalid',
}

function I51() {
  const [p, setP] = useState<AmpParams>(AMP_DEFAULT)
  const [vI, setVI] = useState(1.7)
  const e = useMemo(() => edge(p), [p])
  const vMax = e.vI + 1
  const vIe = Math.min(vI, vMax)
  const pt = ampPoint(p, vIe)
  const xMax = Math.max(vMax, p.VT + 3)
  const set = (patch: Partial<AmpParams>) => setP((q) => ({ ...q, ...patch }))
  const reset = () => {
    setP(AMP_DEFAULT)
    setVI(1.7)
  }
  const t = (v: number) => transfer(p, v)
  const label = `Large-signal explorer. Valid input range ${fmt(p.VT, 2)} to ${fmt(e.vI, 4)} volts, valid output range ${fmt(e.vO, 4)} to ${fmt(p.VS, 2)} volts. The edge of saturation X is at (${fmt(e.vI, 4)} V, ${fmt(e.vO, 4)} V). Operating point at v_I = ${fmt(vIe, 2)} V: ${REGION_TEXT[pt.region]}.`
  return (
    <Fig
      id="i5-1"
      number="5.5"
      kind="Interactive"
      title="Large-signal explorer: transfer curve, valid range and gain of the MOSFET amplifier."
      note="The orange dot is the operating point you choose with v_I. The valid range, in green, ends where the curve meets the grey line; beyond it the dashed red curve is not what the transistor does. Moving R_L or K trades gain at the edge against the width of the valid range."
    >
      <ControlGrid max={3}>
        <StrictSliderField name="V_S" message="V_S must be between 2 and 15 V" label="Supply V_S" value={p.VS} min={2} max={15} step={0.1} onChange={(VS) => set({ VS })} format={(x) => `${fmtTrim(x, 1)} V`} unit="V" />
        <StrictSliderField name="R_L" message="R_L must be between 0.5 and 20 kΩ" label="Load R_L" value={p.RL} min={0.5} max={20} step={0.1} onChange={(RL) => set({ RL })} format={(x) => `${fmtTrim(x, 1)} kΩ`} unit="kΩ" />
        <StrictSliderField name="K" message="K must be between 0.5 and 5 mA/V²" label="Transconductance K" value={p.K} min={0.5} max={5} step={0.1} onChange={(K) => set({ K })} format={(x) => `${fmtTrim(x, 1)} mA/V²`} unit="mA/V²" />
        <StrictSliderField name="V_T" message="V_T must be between 0.2 and 3 V" label="Threshold V_T" value={p.VT} min={0.2} max={3} step={0.1} onChange={(VT) => set({ VT })} format={(x) => `${fmtTrim(x, 1)} V`} unit="V" />
        <StrictSliderField name="v_I" message={`v_I must be between 0 and ${fmt(vMax, 4)} V`} label="Input v_I (operating point)" value={vIe} min={0} max={Number(vMax.toFixed(4))} step={0.01} onChange={setVI} format={(x) => `${fmtTrim(x, 2)} V`} unit="V" />
      </ControlGrid>
      <div className="mt-4">
        <Plane x={[0, xMax]} y={[-1, p.VS + 1]} equal={false} aspect={0.8} maxHeight={460} axisLabels={['v_I (V)', 'v_O (V)']} label={label}>
          <Curve pts={sampleFn((v) => v - p.VT, p.VT, xMax, 2)} muted dashed width={1.5} />
          <Curve pts={sampleFn(t, 0, e.vI, 240)} series="lib-c1" width={2.5} />
          <Curve pts={sampleFn(t, e.vI, e.vI + 0.7, 60)} series="lib-c4" dashed width={2.25} />
          <PlaneText at={[e.vI + 0.35, Math.max(-0.4, t(e.vI + 0.35))]} offset={[8, 4]} series="lib-c4">
            formula invalid: triode
          </PlaneText>
          <VLine x={e.vI} from={0} to={e.vO} />
          <HLine y={e.vO} from={0} to={e.vI} />
          <PolyLine pts={[[p.VT, 0], [e.vI, 0]]} series="lib-c3" width={6} opacity={0.85} />
          <PolyLine pts={[[0, e.vO], [0, p.VS]]} series="lib-c3" width={6} opacity={0.85} />
          <PDot at={[e.vI, e.vO]} series="lib-c3" r={6} label="X" offset={[9, -9]} />
          {pt.vO !== null && pt.gain !== null ? (
            <g>
              <PolyLine pts={[[vIe - 0.5, pt.vO - pt.gain * 0.5], [vIe + 0.5, pt.vO + pt.gain * 0.5]]} series="lib-c2" width={2} />
              <PDot at={[vIe, pt.vO]} series="lib-c2" r={6} />
            </g>
          ) : (
            <VLine x={vIe} series="lib-c2" dotted />
          )}
        </Plane>
      </div>
      <Key
        items={[
          { role: 'c1', text: 'v_O = V_S − (K/2) R_L (v_I − V_T)²' },
          { role: 'c4', text: 'invalid continuation (triode)', dashed: true },
          { role: 'muted', text: 'v_O = v_I − V_T', dashed: true },
          { role: 'c3', text: 'X and the valid ranges' },
          { role: 'c2', text: 'operating point and tangent' },
        ]}
      />
      <p role="status" aria-live="polite" className={`mt-3 text-sm leading-relaxed ${pt.region === 'triode' ? WARN : 'text-ink-muted'}`}>
        Region at v_I = {fmt(vIe, 2)} V: {REGION_TEXT[pt.region]}
        {e.lowGain ? ' · gain magnitude is below 1 everywhere in the valid range' : ''}
      </p>
      <div className="mt-3">
        <StatGrid cols={4}>
          <Stat label="Edge output v_O*" value={`${fmt(e.vO, 4)} V`} />
          <Stat label="Edge input v_I*" value={`${fmt(e.vI, 4)} V`} />
          <Stat label="Edge current i_DS*" value={`${fmt(e.iDS, 4)} mA`} />
          <Stat label="Gain at the edge" value={fmt(e.gain, 3)} />
          <Stat label="Output v_O" value={pt.vO === null ? '—' : `${fmt(pt.vO, 4)} V`} />
          <Stat label="Current i_DS" value={pt.iDS === null ? '—' : `${fmt(pt.iDS, 4)} mA`} />
          <Stat label="Local gain" value={pt.gain === null ? '—' : fmt(pt.gain, 3)} />
          <Stat label="Region" value={pt.region === 'triode' ? 'triode' : pt.region} emphasis={pt.region === 'triode'} />
        </StatGrid>
      </div>
      <div className="mt-4">
        <ResetButton onClick={reset} />
      </div>
    </Fig>
  )
}

/* ───────────────────────── f5-5 : the same range on the load-line graph ───────────────────────── */

function F55() {
  const e = edge(AMP_DEFAULT)
  const lines = [1.5, 2, e.vI] as const
  return (
    <Fig
      id="f5-5"
      number="5.6"
      title="The same valid range seen on the load-line graph."
      note="Each flat blue line is one input voltage; the orange load line is what the supply and R_L allow. The device can only sit where the load line is on the saturated side of the dashed parabola."
    >
      <Plane x={[0, 8.5]} y={[0, 2.2]} equal={false} aspect={0.62} maxHeight={420} tickStep={[1, 0.5]} axisLabels={['v_O = v_DS (V)', 'i_DS (mA)']} label={`Load-line graph for V_S = 8 V, R_L = 4 kΩ, K = 2 mA/V², V_T = 1 V. Flat blue saturation lines for v_I = 1.5, 2.0 and ${fmt(e.vI, 4)} V sit at 0.25, 1 and ${fmt(e.iDS, 4)} mA, each starting at its knee on the dashed parabola i = v_O². The orange load line runs from (0, 2 mA) to (8 V, 0). Point A is (8, 0), point X is (${fmt(e.vO, 4)}, ${fmt(e.iDS, 4)}); the green segment between them is the valid operating range and the red dashed part left of X is the triode region. The operating point at v_I = 2 V is (4 V, 1 mA).`}>
        {lines.map((g) => {
          const lvl = (g - 1) ** 2
          return (
            <g key={g}>
              <PolyLine pts={[[Math.sqrt(lvl), lvl], [8.5, lvl]]} series="lib-c1" width={2} />
              <PlaneText at={[8.5, lvl]} anchor="end" offset={[-4, -6]} series="lib-c1">
                v_I = {fmtTrim(g, 2)} V
              </PlaneText>
            </g>
          )
        })}
        <Curve pts={sampleFn((v) => v * v, 0, 1.48, 40)} series="lib-c3" dashed width={2} />
        <PolyLine pts={[[0, 2], [e.vO, e.iDS]]} series="lib-c4" dashed width={2.5} />
        <PolyLine pts={[[e.vO, e.iDS], [8, 0]]} series="lib-c3" width={5} opacity={0.9} />
        <PolyLine pts={[[0, 2], [8, 0]]} series="lib-c2" width={1.5} />
        <VLine x={4} from={0} to={1} />
        <HLine y={1} from={0} to={4} />
        <PDot at={[8, 0]} series="lib-c3" r={6} label="A" offset={[-8, -12]} />
        <PDot at={[e.vO, e.iDS]} series="lib-c3" r={6} label="X" offset={[10, -8]} />
        <PDot at={[4, 1]} series="lib-c2" r={6} label="(4 V, 1 mA)" offset={[10, -10]} />
      </Plane>
      <Key
        items={[
          { role: 'c1', text: 'saturation lines, one per v_I' },
          { role: 'c3', text: 'knee parabola i = v_O²', dashed: true },
          { role: 'c2', text: 'load line i = (8 − v_O)/4' },
          { role: 'c3', text: 'valid operating range, A to X' },
          { role: 'c4', text: 'triode: not allowed', dashed: true },
        ]}
      />
      <Reading
        items={[
          'A = (8 V, 0): v_I = V_T, the device just on, v_O = V_S.',
          `X = (${fmt(e.vO, 4)} V, ${fmt(e.iDS, 4)} mA): edge of saturation, v_I* = ${fmt(e.vI, 4)} V.`,
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i5-2 : bias explorer ───────────────────────── */

const STATUS_TEXT = { saturation: 'all in saturation', 'cutoff-part': 'partly cut-off', 'triode-part': 'partly in triode', both: 'cut-off and triode', off: 'cut-off all the time', 'triode-all': 'triode all the time' } as const

/** Split a waveform sampled over [0, tEnd] into runs of the same colour (saturation = c1, otherwise c4); runs share their boundary point. */
function runsByRegion(VI: number, A: number, n: number, tEnd: number) {
  const e = edge(BIAS_AMP)
  const out: { pts: [number, number][]; sat: boolean }[] = []
  for (let k = 0; k <= n; k++) {
    const tt = (tEnd * k) / n
    const v = VI + A * tri(tt)
    const sat = region(BIAS_AMP, v) === 'saturation' && v <= e.vI
    const pt: [number, number] = [tt, fullTransfer(v)]
    const last = out[out.length - 1]
    if (last && last.sat === sat) last.pts.push(pt)
    else {
      if (last) last.pts.push(pt)
      out.push({ pts: [pt], sat })
    }
  }
  return out
}

function I52() {
  const [VI, setVI] = useState(1.65)
  const [A, setA] = useState(0.3)
  const e = edge(BIAS_AMP)
  const b = useMemo(() => bias(VI, A), [VI, A])
  const runs = useMemo(() => runsByRegion(VI, A, 400, 2), [VI, A])
  const reset = () => {
    setVI(1.65)
    setA(0.3)
  }
  const msg =
    b.status === 'off'
      ? 'device off all the time: output stays at 8.00 V, no signal'
      : b.status === 'triode-all'
        ? 'device in triode: output squeezed near ground, gain lost'
        : null
  const label = `Bias explorer. Input swing ${fmt(b.lo, 2)} to ${fmt(b.hi, 2)} volts, ${STATUS_TEXT[b.status]}. Output ${fmt(b.vOMin, 2)} to ${fmt(b.vOMax, 2)} volts, peak-to-peak ${fmt(b.pp, 2)} volts.`
  return (
    <Fig
      id="i5-2"
      number="5.7"
      kind="Interactive"
      title="Bias explorer: slide the DC offset and watch a triangle wave enter and leave saturation."
      note="Left, the transfer curve with the input swing; right, the waveforms. Move the offset: too low and the device is off, too high and it is in triode, in between the output is an inverted, amplified, slightly lopsided triangle."
    >
      <ControlGrid max={2}>
        <StrictSliderField name="V_I" message="Offset V_I must be between 0 and 4 V" label="DC offset V_I" value={VI} min={0} max={4} step={0.01} onChange={setVI} format={(x) => `${fmtTrim(x, 2)} V`} unit="V" />
        <StrictSliderField name="A" message="Amplitude A must be between 0.05 and 1 V" label="Triangle amplitude A" value={A} min={0.05} max={1} step={0.01} onChange={setA} format={(x) => `${fmtTrim(x, 2)} V`} unit="V" />
      </ControlGrid>
      <div className="mt-4">
        <PanelGrid>
          <Panel title="Transfer curve and swing">
            <Plane x={[0, 4]} y={[0, 8.5]} equal={false} aspect={0.95} maxHeight={380} tickStep={[1, 1]} axisLabels={['v_I (V)', 'v_O (V)']} label={label}>
              <Curve pts={sampleFn((v) => fullTransfer(v), 0, e.vI, 200)} series="lib-c1" width={2.5} />
              <Curve pts={sampleFn((v) => fullTransfer(v), e.vI + 1e-6, 4, 40)} series="lib-c4" dashed width={2.25} />
              <PolyLine pts={[[e.vI, fullTransfer(e.vI)], [e.vI, fullTransfer(e.vI + 1e-6)]]} series="lib-c4" dashed width={1.5} />
              <VLine x={BIAS_AMP.VT} dotted />
              <VLine x={e.vI} dotted />
              <PlaneText at={[BIAS_AMP.VT, 3.2]} offset={[4, 0]} className="fill-ink-muted text-[12px]">
                V_T
              </PlaneText>
              <PlaneText at={[e.vI, 3.2]} offset={[4, 0]} className="fill-ink-muted text-[12px]">
                v_I*
              </PlaneText>
              <PolyLine pts={[[BIAS_AMP.VT, 0], [e.vI, 0]]} series="lib-c3" width={6} opacity={0.85} />
              <PolyLine pts={[[b.lo, 0.35], [b.hi, 0.35]]} series="lib-c2" width={5} />
              <PolyLine pts={[[0.07, b.vOMin], [0.07, b.vOMax]]} series="lib-c1" width={5} />
              <PlaneText at={[3.2, 2.2]} series="lib-c4" anchor="middle">
                triode (SR model,
              </PlaneText>
              <PlaneText at={[3.2, 2.2]} series="lib-c4" anchor="middle" offset={[0, 14]}>
                illustrative)
              </PlaneText>
            </Plane>
          </Panel>
          <Panel title="Waveforms (two periods)">
            <Plane x={[0, 2]} y={[0, 8.5]} equal={false} aspect={0.95} maxHeight={380} tickStep={[0.5, 1]} axisLabels={['t (periods)', 'v (V)']} label={`Input triangle v_I(t) (orange) and output v_O(t) (blue, red where clipped or in triode) over two periods.`}>
              <HLine y={BIAS_AMP.VS} dotted />
              <Curve pts={sampleFn((t) => VI + A * tri(t), 0, 2, 400)} series="lib-c2" width={2.25} />
              {runs.map((r, k) => (
                <Curve key={k} pts={r.pts} series={r.sat ? 'lib-c1' : 'lib-c4'} width={2.5} dashed={!r.sat && b.status !== 'off'} />
              ))}
            </Plane>
          </Panel>
        </PanelGrid>
      </div>
      <Key items={[{ role: 'c2', text: 'input v_I (bar on the v_I axis = swing)' }, { role: 'c1', text: 'output v_O in saturation (bar on the v_O axis)' }, { role: 'c4', text: 'cut-off / triode portions', dashed: true }, { role: 'c3', text: 'valid zone [V_T, v_I*]' }]} />
      {msg ? (
        <p role="status" aria-live="polite" className={`mt-3 text-sm ${WARN}`}>
          {msg}
        </p>
      ) : null}
      {b.tooBig ? (
        <p role="status" aria-live="polite" className={`mt-3 text-sm ${WARN}`}>
          no offset keeps this swing inside saturation
        </p>
      ) : null}
      <div className="mt-3">
        <StatGrid cols={4}>
          <Stat label="Input swing" value={`[${fmt(b.lo, 2)}, ${fmt(b.hi, 2)}] V`} sub={STATUS_TEXT[b.status]} emphasis={b.status !== 'saturation'} />
          <Stat label="Output range" value={`${fmt(b.vOMax, 2)} to ${fmt(b.vOMin, 2)} V`} />
          <Stat label="Output peak-to-peak" value={`${fmt(b.pp, 2)} V`} />
          <Stat label="Ratio p-p out / p-p in" value={b.ratio === null ? '—' : fmt(b.ratio, 2)} />
          <Stat label="Output at the centre v_O(V_I)" value={`${fmt(b.vOCentre, 2)} V`} />
          <Stat label="Excursions above / below" value={`+${fmt(b.above, 2)} V / −${fmt(b.below, 2)} V`} />
        </StatGrid>
      </div>
      <div className="mt-4">
        <ResetButton onClick={reset} />
      </div>
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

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
