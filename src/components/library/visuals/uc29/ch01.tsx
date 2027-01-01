import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, Toggle, SliderField, useContainerWidth } from '@/components/long-form/chart-kit'
import { ActionButton, DragPoint, Plane, PlaneText, PolyLine, Poly, FnPlot, Dot, StrictSliderField, fmt, fmtTrim, type Vec2 } from '@/components/library/viz-kit'
import { InlineMath } from '@/components/portable-text/math'
import { BridgeDiagram } from './bridge-diagram'
import { Arr, Dt, Fig, Frame, Key, Panel, PanelGrid, Reading, Res, T, Table, VSrc, WARN, Wire, col, wrapText, type Role } from './shared'
import { BRIDGE_DEFAULT, P_MAX_MW, R_MAX, R_MIN, balanceR5, batteryI, cleanZero, diodeI, ohmPoint, seriesParallel, solveBridge } from './math-ch01'

/* ───────────────────────── f1-1 : the stack of abstractions ───────────────────────── */

const LAYERS = [
  "Nature: measurements, Maxwell's equations",
  'Laws of physics, e.g. V = RI',
  'Lumped circuit abstraction (R, C, L, sources; KVL, KCL)',
  'Amplifier abstraction',
  'Digital abstraction (inverters, gates)',
  'Combinational logic',
  'Clocked digital logic',
  'Instruction set (e.g. x86)',
  'Languages',
  'Operating systems',
  'Applications and products',
]
const LAYER_ROLE: Role[] = ['c1', 'c1', 'c2', 'c2', 'c2', 'c3', 'c3', 'c3', 'c4', 'c4', 'c4']

function Bar({ x, y, w, h, role, lines, thick }: { x: number; y: number; w: number; h: number; role: Role; lines: string[]; thick?: boolean }) {
  const cy = y + h / 2
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={7} strokeWidth={thick ? 3.5 : 1.5} style={{ fill: `color-mix(in srgb, ${col(role)} 16%, var(--color-paper))`, stroke: col(role) }} />
      {lines.map((l, k) => (
        <text key={k} x={x + w / 2} y={cy + 4 + (k - (lines.length - 1) / 2) * 14} textAnchor="middle" fontSize={12} style={{ fill: 'var(--color-ink)' }}>
          {l}
        </text>
      ))}
    </g>
  )
}

function VBracket({ x, y1, y2, label }: { x: number; y1: number; y2: number; label: string }) {
  const mid = (y1 + y2) / 2
  return (
    <g>
      <Wire pts={[[x + 6, y1], [x, y1], [x, y2], [x + 6, y2]]} role="muted" w={1.6} />
      <text transform={`rotate(-90 ${x - 6} ${mid})`} x={x - 6} y={mid} textAnchor="middle" fontSize={12} style={{ fill: 'var(--color-ink-muted)' }}>
        {label}
      </text>
    </g>
  )
}

function F11() {
  const [ref, width] = useContainerWidth(640)
  const wide = width >= 540
  const BH = 36
  const GAP = 18
  const P = BH + GAP
  const top = 8
  const yOf = (k: number) => top + (11 - k) * P
  const W = wide ? 520 : 280
  const bx = wide ? 48 : 36
  const bw = wide ? 360 : 240
  const chars = wide ? 54 : 36
  const stackBottom = yOf(1) + BH
  const H = wide ? stackBottom + 10 : stackBottom + 190
  const brLeft = 20
  return (
    <Fig
      id="f1-1"
      number="1.1"
      title="Engineering as a stack of abstractions, from nature up to products."
      evidence={['SYNTHESIS']}
      note="Each bar is described using only the bar below it; a user of a bar need not know what is inside. This chapter builds the third bar from the first two."
    >
      <div ref={ref} className="w-full">
        <Frame
          w={W}
          h={H}
          maxWidth={wide ? 560 : 420}
          label="Stack of eleven abstraction layers, from nature and Maxwell's equations at the bottom, through physical laws, the lumped circuit abstraction (this chapter), the amplifier abstraction and the digital abstraction, then combinational logic, clocked logic, instruction sets, languages, operating systems and applications at the top. A bracket marks the lower five layers as 6.002, this course, and the upper six as later courses such as 6.004. An analog branch leads from the amplifier level to the operational amplifier and then to oscillators, filters and power supplies."
        >
          {LAYERS.map((txt, i) => {
            const k = i + 1
            return <Bar key={k} x={bx} y={yOf(k)} w={bw} h={BH} role={LAYER_ROLE[i]} lines={wrapText(txt, chars)} thick={k === 3} />
          })}
          {LAYERS.slice(1).map((_, i) => {
            const k = i + 2
            const yg = yOf(k) + BH
            const mid = yg + GAP / 2
            return (
              <g key={`g${k}`}>
                <Arr from={[bx + bw / 2 - 40, yg + GAP - 1]} to={[bx + bw / 2 - 40, yg + 1]} role="muted" w={1.6} head={6} />
                <T x={bx + bw / 2 - 30} y={mid + 4} anchor="start" role="muted" size={12}>
                  abstract
                </T>
                {k === 3 ? (
                  <T x={bx + bw - 4} y={mid + 4} anchor="end" role="c2" bold size={12}>
                    this chapter ▲
                  </T>
                ) : null}
              </g>
            )
          })}
          <VBracket x={brLeft + 6} y1={yOf(5)} y2={yOf(1) + BH} label="6.002 (this course)" />
          <VBracket x={brLeft + 6} y1={yOf(11)} y2={yOf(6) + BH} label="later courses (e.g. 6.004)" />
          {wide ? (
            <g>
              <Wire pts={[[bx + bw, yOf(3) + BH / 2], [464, yOf(3) + BH / 2], [464, yOf(4) + 28]]} role="c2" w={1.8} />
              <Dt at={[bx + bw, yOf(3) + BH / 2]} role="c2" />
              <Arr from={[464, yOf(3) + BH / 2]} to={[464, yOf(4) + 27]} role="c2" w={1.8} />
              <Bar x={418} y={yOf(4) - 7} w={98} h={50} role="c2" lines={['Operational', 'amplifier']} />
              <Arr from={[464, yOf(4) - 7]} to={[464, yOf(5) + 50 - 7 + 10]} role="c2" w={1.8} />
              <Bar x={418} y={yOf(5) - 9} w={98} h={52} role="c2" lines={['Oscillators,', 'filters, power', 'supplies']} />
            </g>
          ) : (
            <g>
              <T x={W / 2} y={stackBottom + 24} role="c2" bold>
                Analog path from the amplifier level
              </T>
              <Bar x={bx} y={stackBottom + 112} w={bw} h={32} role="c2" lines={['Operational amplifier']} />
              <Arr from={[W / 2, stackBottom + 112]} to={[W / 2, stackBottom + 88]} role="c2" w={1.8} />
              <Bar x={bx} y={stackBottom + 54} w={bw} h={34} role="c2" lines={['Oscillators, filters,', 'power supplies']} />
            </g>
          )}
        </Frame>
      </div>
    </Fig>
  )
}

/* ───────────────────────── f1-2 : associated reference convention ───────────────────────── */

function Element({ right }: { right?: boolean }) {
  const real = right
  return (
    <Frame w={260} h={168} label={right ? 'An element with v = 3 V, plus at the left terminal. The reference arrow for i enters the plus terminal and is labelled i = −2 mA; the actual flow of 2 mA runs right to left (dashed). p = vi = −6 mW, delivered.' : 'An element with v = 3 V, plus at the left terminal. The current arrow i enters the plus terminal and is labelled i = +2 mA. p = vi = +6 mW, absorbed.'}>
      <Wire pts={[[28, 80], [70, 80]]} />
      <Wire pts={[[190, 80], [232, 80]]} />
      <rect x={70} y={50} width={120} height={60} rx={4} strokeWidth={1.8} style={{ fill: 'var(--color-paper)', stroke: 'var(--color-ink)' }} />
      <T x={130} y={85} bold>
        element
      </T>
      <T x={60} y={68} role="c1" bold size={14}>
        +
      </T>
      <T x={200} y={68} role="c1" bold size={14}>
        −
      </T>
      <T x={130} y={38} role="c1">
        v = 3 V
      </T>
      <Arr from={[18, 80]} to={[62, 80]} role="c2" w={2} />
      <T x={8} y={102} anchor="start" role="c2">
        {right ? 'i = −2 mA' : 'i = +2 mA'}
      </T>
      {real ? (
        <g>
          <Arr from={[236, 92]} to={[196, 92]} role="c3" dashed w={2} />
          <T x={222} y={110} role="c3">
            actual flow
          </T>
          <T x={222} y={124} role="c3">
            2 mA
          </T>
        </g>
      ) : null}
      <T x={130} y={152} role={right ? 'c1' : 'c4'} bold>
        {right ? 'p = vi = −6 mW, delivered' : 'p = vi = +6 mW, absorbed'}
      </T>
    </Frame>
  )
}

function F12() {
  return (
    <Fig
      id="f1-2"
      number="1.2"
      title="The associated reference convention: current enters the plus terminal, and a negative number means the opposite."
      note="The plus sign and the arrow are choices made by the person writing the equations. Reality is read from the sign of the number: a negative i simply means the current runs against the arrow."
    >
      <PanelGrid>
        <Panel title="Current runs with the arrow">
          <Element />
        </Panel>
        <Panel title="Current runs against the arrow">
          <Element right />
        </Panel>
      </PanelGrid>
    </Fig>
  )
}

/* ───────────────────────── f1-3 : i–v characteristics ───────────────────────── */

function IVPanel({ title, label, x, y, step, axes, children }: { title: string; label: string; x: [number, number]; y: [number, number]; step: [number, number]; axes: [string, string]; children: React.ReactNode }) {
  return (
    <Panel title={title}>
      <Plane x={x} y={y} equal={false} aspect={0.8} tickStep={step} axisLabels={axes} label={label} maxHeight={260}>
        {children}
      </Plane>
    </Panel>
  )
}

function F13() {
  return (
    <Fig
      id="f1-3"
      number="1.3"
      title="Current–voltage characteristics of lumped elements."
      evidence={['SYNTHESIS']}
      note="Voltage is horizontal and current vertical, as in the lecture's demonstration. A resistor is a line through the origin; a diode has no single resistance; an ideal voltage source fixes v, an ideal current source fixes i."
    >
      <PanelGrid>
        <IVPanel title="Resistor, R = 1 kΩ" label="Resistor 1 kilo-ohm: the line i = v/1 through the origin, v from −2 to 2 volts, i in milliamps." x={[-2, 2]} y={[-2, 2]} step={[1, 1]} axes={['v (V)', 'i (mA)']}>
          <FnPlot f={(v) => v} series="lib-c1" />
          <PlaneText at={[-1.9, 1.7]} series="lib-c1">
            slope = 1/R = G
          </PlaneText>
        </IVPanel>
        <IVPanel title="Resistor, R = 2 kΩ" label="Resistor 2 kilo-ohm: the line i = v/2, less steep, with the dashed 1 kilo-ohm line for comparison." x={[-2, 2]} y={[-2, 2]} step={[1, 1]} axes={['v (V)', 'i (mA)']}>
          <FnPlot f={(v) => v} series="lib-c4" dashed width={1.75} />
          <FnPlot f={(v) => v / 2} series="lib-c1" />
          <PlaneText at={[-1.9, 1.7]} series="lib-c4">
            dashed: 1 kΩ
          </PlaneText>
        </IVPanel>
        <IVPanel title="Diode (idealised)" label="Idealised diode: zero current below 0.6 volts, then i = 20 (v − 0.6) milliamps, clipped at the top of the axis." x={[-1, 1]} y={[-2, 2]} step={[0.5, 1]} axes={['v (V)', 'i (mA)']}>
          <FnPlot f={diodeI} series="lib-c2" samples={600} />
          <Dot at={[0.6, 0]} className="fill-ink" r={3.5} />
          <PlaneText at={[0.6, 0]} offset={[-4, 20]} anchor="middle">
            0.6 V
          </PlaneText>
        </IVPanel>
        <IVPanel title="Ideal voltage source, 1.5 V" label="Ideal voltage source of 1.5 volts: a vertical line at v = 1.5 volts for every current." x={[-1, 3]} y={[-2, 2]} step={[1, 1]} axes={['v (V)', 'i (mA)']}>
          <PolyLine pts={[[1.5, -2], [1.5, 2]]} series="lib-c1" width={2.5} />
          <PlaneText at={[1.5, 1.5]} offset={[8, 0]} series="lib-c1">
            v = 1.5 V
          </PlaneText>
        </IVPanel>
        <IVPanel title="Ideal current source, 1 mA" label="Ideal current source of 1 milliamp: a horizontal line at i = 1 mA for every voltage." x={[-2, 2]} y={[-2, 2]} step={[1, 1]} axes={['v (V)', 'i (mA)']}>
          <PolyLine pts={[[-2, 1], [2, 1]]} series="lib-c1" width={2.5} />
          <PlaneText at={[-1.9, 1]} offset={[0, -8]} series="lib-c1">
            i = 1 mA
          </PlaneText>
        </IVPanel>
        <IVPanel title="Worn battery" label="Worn battery: i = (1.5 − v)/4.8 amperes, from 0.3125 A at v = 0 to zero at v = 1.5 volts, with the dashed vertical ideal-source line at 1.5 volts." x={[0, 1.6]} y={[0, 0.35]} step={[0.5, 0.1]} axes={['v (V)', 'i (A)']}>
          <PolyLine pts={[[1.5, 0], [1.5, 0.35]]} series="lib-c4" dashed width={1.75} />
          <FnPlot f={batteryI} series="lib-c3" />
          <Dot at={[0, 0.3125]} className="fill-ink" r={3.5} />
          <PlaneText at={[0, 0.3125]} offset={[8, 16]}>
            0.3125 A
          </PlaneText>
          <PlaneText at={[1.5, 0.3]} offset={[-6, 0]} anchor="end" series="lib-c4">
            ideal 1.5 V
          </PlaneText>
        </IVPanel>
      </PanelGrid>
      <Key
        items={[
          { role: 'c1', text: 'resistors and ideal sources' },
          { role: 'c2', text: 'diode' },
          { role: 'c3', text: 'worn battery' },
          { role: 'c4', text: 'comparison line (dashed)', dashed: true },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i1-1 : Ohm's law and rating ───────────────────────── */

function I11() {
  const [R, setR] = useState(1)
  const [v, setV] = useState(10)
  const o = ohmPoint(R, v)
  const yMax = 20 / R
  const vz = Math.min(o.vMax, 20)
  const reset = () => {
    setR(1)
    setV(10)
  }
  const drag = (p: Vec2) => {
    const nv = Math.abs(p[0] - v) > 1e-9 ? p[0] : p[1] * R
    setV(Number(Math.min(20, Math.max(-20, nv)).toFixed(1)))
  }
  return (
    <Fig
      id="i1-1"
      number="1.4"
      kind="Interactive"
      title="Move along a resistor's i–v line and watch the power rise toward its rating."
      note="The line is i = v/R. Turn R to change its slope; drag the point to change the voltage. The shaded region is where a 0.25 W resistor of this value would exceed its rating (an assumed rating for illustration)."
    >
      <ControlGrid max={2}>
        <StrictSliderField name="R" message="R must be between 0.1 and 10 kΩ" label="Resistance R" value={R} min={0.1} max={10} step={0.1} onChange={setR} format={(x) => `${fmtTrim(x, 2)} kΩ`} unit="kΩ" />
        <StrictSliderField name="v" message="v must be between −20 and 20 V" label="Voltage v" value={v} min={-20} max={20} step={0.1} onChange={setV} format={(x) => `${fmtTrim(x, 2)} V`} unit="V" />
      </ControlGrid>
      <div className="mt-4">
        <Plane x={[-20, 20]} y={[-yMax, yMax]} equal={false} aspect={0.6} axisLabels={['v (V)', 'i (mA)']} label={`Current against voltage for R = ${fmtTrim(R, 2)} kilo-ohms: the line i = v/R. Operating point v = ${fmt(v, 1)} V, i = ${fmt(o.i, 3)} mA, power ${fmt(o.p, 1)} mW.`}>
          {o.vMax < 20 ? (
            <g>
              <Poly pts={[[vz, -yMax], [20, -yMax], [20, yMax], [vz, yMax]]} series="lib-c3" opacity={0.2} width={0.5} />
              <Poly pts={[[-vz, -yMax], [-20, -yMax], [-20, yMax], [-vz, yMax]]} series="lib-c3" opacity={0.2} width={0.5} />
            </g>
          ) : null}
          <FnPlot f={(x) => x} series="lib-c4" dashed width={1.5} />
          <FnPlot f={(x) => x / R} series="lib-c1" />
          <DragPoint at={[v, o.i]} onChange={drag} label="Operating point on the resistor line" series="lib-c2" snap={0.1} step={0.1} />
        </Plane>
      </div>
      <Key
        items={[
          { role: 'c1', text: 'i = v/R' },
          { role: 'c4', text: 'reference: R = 1 kΩ', dashed: true },
          { role: 'c3', text: `rating zone |v| > ${fmt(o.vMax, 2)} V` },
          { role: 'c2', text: 'operating point' },
        ]}
      />
      <p role="status" aria-live="polite" className={`mt-3 text-sm leading-relaxed ${o.over ? WARN : 'text-ink-muted'}`}>
        {o.over ? 'Above the assumed 0.25 W rating: the ideal-resistor model still gives a number, but a real part would overheat' : 'Within the assumed 0.25 W rating (P_max = 250 mW, fixed).'}
      </p>
      <div className="mt-3">
        <StatGrid cols={4}>
          <Stat label="Current i = v/R" value={`${fmt(o.i, 3)} mA`} />
          <Stat label="Conductance G = 1/R" value={`${fmt(o.g, 3)} mS`} />
          <Stat label="Power p = v i" value={`${fmt(o.p, 1)} mW`} emphasis={o.over} />
          <Stat label={`Fraction of ${P_MAX_MW} mW rating`} value={`${fmt(o.pct, 1)}%`} sub={`v_max = ${fmt(o.vMax, 2)} V`} />
        </StatGrid>
      </div>
      <div className="mt-4">
        <ResetButton onClick={reset} />
      </div>
    </Fig>
  )
}

/* ───────────────────────── f1-4 : nodes, branches, loops ───────────────────────── */

function F14() {
  const [open, setOpen] = useState(false)
  const s = useMemo(() => solveBridge(BRIDGE_DEFAULT)!, [])
  return (
    <Fig
      id="f1-4"
      number="1.5"
      title="A voltage source and five resistors: nodes, branches and loops."
      note="Four nodes, six branches. Three of the four KCL equations and three of the six possible loop equations are independent, which together with six device laws make twelve equations for twelve unknowns."
    >
      <BridgeDiagram
        loops
        label="Schematic with four nodes a (top), b (left), d (right) and c (bottom, reference). Voltage source V runs from c up to a on the left wire. R1 joins a to b, R2 joins b to c, R3 joins b to d, R4 joins a to d and R5 joins d to c. Each resistor has a current arrow and a voltage label with plus at the tail of the arrow. Loop 1 runs through V, R1 and R2, loop 2 through V, R4 and R5, loop 3 through R1, R3 and R4."
      />
      <Key
        items={[
          { role: 'c3', text: 'loop 1: V, R1, R2' },
          { role: 'c4', text: 'loop 2: V, R4, R5' },
          { role: 'c1', text: 'loop 3: R1, R3, R4', dashed: true },
          { role: 'c2', text: 'currents' },
        ]}
      />
      <div className="mt-3">
        <Toggle label="Worked-example values" value={open ? 'show' : 'hide'} onChange={(x) => setOpen(x === 'show')} options={[{ value: 'hide', label: 'Hide values' }, { value: 'show', label: 'Show values' }]} />
      </div>
      {open ? (
        <div className="mt-3">
          <Table
            caption="Worked example 1.7 values"
            head={['Quantity', 'Value']}
            rows={[
              ['V', '12 V'],
              ['R1, R2, R3, R4, R5', '2, 3, 6, 4, 2 kΩ'],
              ['e_b, e_d', `${fmt(s.eb, 2)} V, ${fmt(s.ed, 1)} V`],
            ]}
          />
        </div>
      ) : null}
    </Fig>
  )
}

/* ───────────────────────── i1-2 : solve the bridge ───────────────────────── */

const RK = ['R1', 'R2', 'R3', 'R4', 'R5'] as const

function I12() {
  const [c, setC] = useState({ ...BRIDGE_DEFAULT })
  const [msg, setMsg] = useState('')
  const s = useMemo(() => solveBridge(c), [c])
  const set = (k: keyof typeof c) => (x: number) => {
    setMsg('')
    setC((p) => ({ ...p, [k]: x }))
  }
  const balance = () => {
    const b = balanceR5(c.R1, c.R2, c.R4)
    if (!b.ok) {
      setMsg('Cannot balance within the slider range')
      return
    }
    setMsg('')
    setC((p) => ({ ...p, R5: b.r5 }))
  }
  const reset = () => {
    setC({ ...BRIDGE_DEFAULT })
    setMsg('')
  }
  if (!s) {
    return (
      <Fig id="i1-2" number="1.6" kind="Interactive" title="Solve the five-resistor bridge and watch Kirchhoff's laws hold." note="">
        <p className="text-sm text-ink-muted">Invalid circuit: the node equations are singular.</p>
        <ResetButton onClick={reset} />
      </Fig>
    )
  }
  const cur = [s.i1, s.i2, s.i3, s.i4, s.i5]
  const vol = [s.v1, s.v2, s.v3, s.v4, s.v5]
  const imax = Math.max(...cur.map(Math.abs), 1e-9)
  const widths = cur.map((i) => 1.2 + (4.8 * Math.abs(i)) / imax)
  const balanced = Math.abs(s.i3) < 1e-9
  const z = (x: number) => fmt(cleanZero(x), 3)
  return (
    <Fig
      id="i1-2"
      number="1.6"
      kind="Interactive"
      title="Solve the five-resistor bridge and watch Kirchhoff's laws hold."
      note="Change any resistor and every sum stays at zero. Balance the bridge (R1/R2 = R4/R5) and the middle resistor carries no current."
    >
      <ControlGrid>
        <SliderField label="Source V" value={c.V} min={1} max={24} step={0.5} onChange={set('V')} format={(x) => `${fmtTrim(x, 2)} V`} unit="V" />
        {RK.map((k) => (
          <SliderField key={k} label={k} value={c[k]} min={R_MIN} max={R_MAX} step={0.25} onChange={set(k)} format={(x) => `${fmtTrim(x, 3)} kΩ`} unit="kΩ" />
        ))}
      </ControlGrid>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <ActionButton onClick={balance} pressed={balanced}>
          Balance the bridge
        </ActionButton>
        <ResetButton onClick={reset} />
      </div>
      <p role="status" aria-live="polite" className={`mt-2 text-sm ${msg ? WARN : 'sr-only'}`}>
        {msg}
      </p>
      <div className="mt-4">
        <BridgeDiagram
          label={`Live bridge: V = ${fmt(c.V, 1)} V. Branch currents ${cur.map((i, k) => `i${k + 1} = ${fmt(i, 3)} mA`).join(', ')}; node potentials e_b = ${fmt(s.eb, 3)} V and e_d = ${fmt(s.ed, 3)} V.`}
          iText={cur.map((i) => `${fmt(i, 3)} mA`)}
          vText={vol.map((x) => `${fmt(x, 2)} V`)}
          widths={widths}
          flipR3={s.i3 < 0}
          hideR3Arrow={balanced}
          sourceText={`${fmt(c.V, 1)} V`}
          isText={`${fmt(s.is, 3)} mA`}
        />
      </div>
      <p role="status" aria-live="polite" className="mt-2 text-sm text-ink-muted">
        {balanced ? 'i3 = 0.000 mA: bridge balanced' : `i3 = ${fmt(s.i3, 3)} mA${s.i3 < 0 ? ' (flows from d to b)' : ''}`}
      </p>
      <div className="mt-3">
        <StatGrid cols={4}>
          <Stat label="e_b" value={`${fmt(s.eb, 3)} V`} />
          <Stat label="e_d" value={`${fmt(s.ed, 3)} V`} />
          <Stat label="Source current i_s" value={`${fmt(s.is, 3)} mA`} />
          <Stat label="Equivalent resistance V/i_s" value={s.Req === null ? '—' : `${fmt(s.Req, 3)} kΩ`} />
          <Stat label="Source power" value={`${fmt(s.pSource, 3)} mW`} />
          <Stat label="Resistor power total" value={`${fmt(s.pResistors, 3)} mW`} />
        </StatGrid>
      </div>
      <div className="mt-4" aria-live="polite">
        <Table
          caption="Kirchhoff sums, all zero"
          head={['KVL loop', 'Sum (V)', 'KCL node', 'Sum (mA)']}
          rows={[
            ['L1 = −V + v1 + v2', z(s.L1), 'N_a = i_s − i1 − i4', z(s.Na)],
            ['L2 = −V + v4 + v5', z(s.L2), 'N_b = i1 − i2 − i3', z(s.Nb)],
            ['L3 = v1 + v3 − v4', z(s.L3), 'N_d = i4 + i3 − i5', z(s.Nd)],
          ]}
        />
      </div>
    </Fig>
  )
}

/* ───────────────────────── f1-5 : series–parallel reduction ───────────────────────── */

function Source10({ y0, y1 }: { y0: number; y1: number }) {
  return (
    <g>
      <VSrc at={[30, (y0 + y1) / 2]} r={11} plus="up" role="c2" />
      <T x={30} y={(y0 + y1) / 2 + 30} role="c2" bold>
        10 V
      </T>
    </g>
  )
}

function F15() {
  const r = seriesParallel(10, 2, 6, 3)
  const top = 50
  const bot = 150
  return (
    <Fig
      id="f1-5"
      number="1.7"
      title="Reducing a series–parallel network step by step."
      note="Left to right the network is reduced; right to left the individual currents are recovered. Each step uses only the series rule, the parallel rule or a divider."
    >
      <PanelGrid>
        <Panel title="A. The network">
          <Frame w={260} h={190} label="Schematic A: a 10 volt source, then R1 of 2 kilo-ohms in series, then R2 of 6 kilo-ohms in parallel with R3 of 3 kilo-ohms.">
            <Wire pts={[[30, top], [30, bot]]} />
            <Source10 y0={top} y1={bot} />
            <Wire pts={[[30, top], [52, top]]} />
            <Res a={[52, top]} b={[112, top]} role="c1" />
            <T x={82} y={top - 12} role="c1">
              R1 = 2 kΩ
            </T>
            <Wire pts={[[112, top], [150, top], [220, top]]} />
            <Wire pts={[[150, top], [150, 74]]} />
            <Res a={[150, 74]} b={[150, 126]} role="c1" />
            <Wire pts={[[150, 126], [150, bot]]} />
            <T x={140} y={104} role="c1" anchor="end">
              R2
            </T>
            <T x={140} y={118} role="c1" anchor="end" size={12}>
              6 kΩ
            </T>
            <Wire pts={[[220, top], [220, 74]]} />
            <Res a={[220, 74]} b={[220, 126]} role="c1" />
            <Wire pts={[[220, 126], [220, bot]]} />
            <T x={230} y={104} role="c1" anchor="start">
              R3
            </T>
            <T x={230} y={118} role="c1" anchor="start">
              3 kΩ
            </T>
            <Wire pts={[[30, bot], [220, bot]]} />
            <Dt at={[150, top]} />
            <Dt at={[150, bot]} />
            <Dt at={[220, top]} />
            <Dt at={[220, bot]} />
            <T x={130} y={178} role="c4">
              R2 ∥ R3 = 6 × 3 / (6 + 3)
            </T>
          </Frame>
        </Panel>
        <Panel title="B. Parallel pair replaced">
          <Frame w={260} h={190} label="Schematic B: the 10 volt source, R1 of 2 kilo-ohms and one box of 2 kilo-ohms in place of R2 and R3.">
            <Wire pts={[[30, top], [30, bot]]} />
            <Source10 y0={top} y1={bot} />
            <Wire pts={[[30, top], [52, top]]} />
            <Res a={[52, top]} b={[112, top]} role="c1" />
            <T x={82} y={top - 12} role="c1">
              R1 = 2 kΩ
            </T>
            <Wire pts={[[112, top], [185, top], [185, 74]]} />
            <rect x={165} y={74} width={40} height={52} rx={4} strokeWidth={2} style={{ fill: `color-mix(in srgb, ${col('c3')} 18%, var(--color-paper))`, stroke: col('c3') }} />
            <T x={185} y={104} role="c3" bold>
              2 kΩ
            </T>
            <Wire pts={[[185, 126], [185, bot]]} />
            <Wire pts={[[30, bot], [185, bot]]} />
            <T x={130} y={178} role="c4">
              series: 2 + 2 = 4 kΩ
            </T>
          </Frame>
        </Panel>
        <Panel title="C. One equivalent resistor">
          <Frame w={260} h={190} label="Schematic C: a single 4 kilo-ohm resistor across the 10 volt source, with a current of 2.5 milliamps marked.">
            <Wire pts={[[30, top], [30, bot]]} />
            <Source10 y0={top} y1={bot} />
            <Wire pts={[[30, top], [100, top]]} />
            <Arr from={[60, top - 10]} to={[96, top - 10]} role="muted" w={1.8} />
            <T x={78} y={top - 18} role="ink">
              2.5 mA
            </T>
            <Wire pts={[[100, top], [185, top], [185, 74]]} />
            <Res a={[185, 74]} b={[185, 126]} role="c1" />
            <T x={195} y={104} role="c1" anchor="start">
              4 kΩ
            </T>
            <Wire pts={[[185, 126], [185, bot]]} />
            <Wire pts={[[30, bot], [185, bot]]} />
            <T x={130} y={178} role="c4">
              i = 10 V / 4 kΩ = 2.5 mA
            </T>
          </Frame>
        </Panel>
        <Panel title="Back-substitution (right to left)">
          <ol className="list-decimal space-y-1 pl-5 text-sm leading-relaxed text-ink">
            <li>
              Voltage across the pair: {fmt(r.i, 1)} mA × {fmt(r.rPar, 0)} kΩ = {fmt(r.vPair, 0)} V
            </li>
            <li>
              i<sub>2</sub> = {fmt(r.vPair, 0)}/6 = {fmt(r.i2, 4)} mA
            </li>
            <li>
              i<sub>3</sub> = {fmt(r.vPair, 0)}/3 = {fmt(r.i3, 4)} mA
            </li>
          </ol>
          <p className="mt-2 text-sm text-ink-muted">
            Check: <InlineMath latex="0.8333 + 1.6667 = 2.5\ \text{mA}" />
          </p>
        </Panel>
      </PanelGrid>
      <Reading items={['Blue: resistors. Orange: source. Green: the combined box. Red: the arithmetic of each step.']} />
    </Fig>
  )
}

export function Ch01Visual({ id }: { id: string }) {
  switch (id) {
    case 'f1-1':
      return <F11 />
    case 'f1-2':
      return <F12 />
    case 'f1-3':
      return <F13 />
    case 'i1-1':
      return <I11 />
    case 'f1-4':
      return <F14 />
    case 'i1-2':
      return <I12 />
    case 'f1-5':
      return <F15 />
    default:
      return null
  }
}
