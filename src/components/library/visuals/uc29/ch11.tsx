import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, Toggle } from '@/components/long-form/chart-kit'
import { Arrow, Plane, PlaneText, PolyLine } from '@/components/library/viz-kit'
import { Curve, HLine, sampleFn, type Pt as XY } from '@/components/library/plot-kit'
import { LogField } from '@/components/library/visuals/uc05/fields'
import { Arr, Dt, Fig, Frame, Gnd, Key, PDot, Panel, PanelGrid, Reading, Res, T, VSrc, Wire } from './shared'
import { Dia, Term } from './schem'
import { OpAmp, opampPorts } from './opamp'
import { Axes, type AxisTick } from './axes'
import { Fld } from './controls'
import { sig } from './fmt'
import { decadeTicks, fix, linTicks } from './plotutil'
import {
  AMP_DEFAULT,
  F112,
  F115,
  SIM_DEFAULT,
  amp,
  clip,
  expText,
  gainErrPpm,
  integratorSlope,
  ncGain,
  simulate,
  sineGain,
  PERIODS,
  type Amp,
  type Circuit,
  type Config,
  type Wave,
} from './math-ch11'

const lg = Math.log10

/* ───────────────────────── f11-1 : symbol and model ───────────────────────── */

function F111Fig() {
  const sym = opampPorts([90, 95])
  const mod = { plus: [50, 60] as [number, number], minus: [50, 110] as [number, number] }
  return (
    <Fig
      id="f11-1"
      number="11.1"
      title="The op amp as an abstraction: the symbol with its hidden power port, and the circuit model with its three promises."
      note="The symbol (left) hides the supply connections; the model (right) keeps only what the circuit analysis uses. The input terminals are open circuits and the output is a voltage source whose value is A times the difference of the two input voltages."
    >
      <PanelGrid>
        <Panel title="Symbol">
          <Frame w={250} h={196} maxWidth={300} label="Op-amp symbol: a triangle pointing right with the v-plus input on the upper left, the v-minus input on the lower left and the output v_OUT at the right. A dashed box around the triangle is labelled power port: +V_S and −V_S, not drawn in circuits, with two short stubs marked +V_S at the top and −V_S at the bottom and a ground symbol between them.">
            <rect x={70} y={34} width={90} height={122} rx={4} fill="none" strokeWidth={1.6} strokeDasharray="5 4" style={{ stroke: 'var(--lib-c4)' }} />
            <OpAmp at={[90, 95]} />
            <Wire pts={[[40, sym.plus[1]], sym.plus]} />
            <T x={36} y={sym.plus[1] + 4} anchor="end">v+</T>
            <Wire pts={[[40, sym.minus[1]], sym.minus]} />
            <T x={36} y={sym.minus[1] + 4} anchor="end">v−</T>
            <Wire pts={[sym.out, [196, 95]]} />
            <T x={200} y={99} anchor="start">v_OUT</T>
            <Wire pts={[sym.top, [sym.top[0], 34]]} role="c4" />
            <T x={sym.top[0] + 6} y={48} anchor="start" role="c4" bold>+V_S</T>
            <Wire pts={[sym.bottom, [sym.bottom[0], 156]]} role="c4" />
            <T x={sym.bottom[0] + 6} y={150} anchor="start" role="c4" bold>−V_S</T>
            <Wire pts={[[160, 70], [184, 70]]} />
            <Gnd at={[184, 70]} />
            <T x={196} y={90} anchor="start" role="muted">ground</T>
            <T x={115} y={172} role="c4" bold>power port: +V_S, −V_S</T>
            <T x={115} y={188} role="muted">(not drawn in circuits)</T>
          </Frame>
        </Panel>
        <Panel title="Circuit model">
          <Frame w={250} h={196} maxWidth={300} label="Op-amp circuit model: the two input terminals v-plus and v-minus are open circuits with no current, i-plus = 0 and i-minus = 0, and the differential voltage v = v-plus minus v-minus is marked across the gap with its plus sign at v-plus. At the output a voltage-controlled voltage source A·v, plus at the top, sits between the output terminal and ground. Labels: A is about 10⁵ to 10⁶, R_in = infinity, R_out = 0.">
            <Term at={mod.plus} />
            <Term at={mod.minus} />
            <Arr from={[8, mod.plus[1]]} to={[mod.plus[0] - 6, mod.plus[1]]} role="c3" />
            <Arr from={[8, mod.minus[1]]} to={[mod.minus[0] - 6, mod.minus[1]]} role="c3" />
            <T x={8} y={mod.plus[1] - 8} anchor="start" role="c3" bold>i+ = 0</T>
            <T x={8} y={mod.minus[1] + 18} anchor="start" role="c3" bold>i− = 0</T>
            <T x={mod.plus[0] + 8} y={mod.plus[1] + 4} anchor="start">v+</T>
            <T x={mod.minus[0] + 8} y={mod.minus[1] + 4} anchor="start">v−</T>
            <Wire pts={[[100, mod.plus[1] + 6], [100, mod.minus[1] - 6]]} role="muted" dashed />
            <T x={106} y={90} anchor="start" role="muted">v</T>
            <T x={94} y={70} anchor="end" role="muted" bold>+</T>
            <T x={94} y={110} anchor="end" role="muted" bold>−</T>
            <Dia at={[190, 94]} r={19} kind="v" plus="up" role="c1" />
            <Wire pts={[[190, 75], [190, 44], [226, 44]]} />
            <Term at={[226, 44]} />
            <T x={232} y={48} anchor="start">v_O</T>
            <Wire pts={[[190, 113], [190, 134]]} />
            <Gnd at={[190, 134]} />
            <T x={162} y={98} anchor="end" role="c1" bold>A·v</T>
            <T x={8} y={144} anchor="start">A ≈ 10⁵ to 10⁶</T>
            <T x={8} y={160} anchor="start">R_in = ∞</T>
            <T x={8} y={176} anchor="start">R_out = 0</T>
          </Frame>
        </Panel>
      </PanelGrid>
      <p className="mt-3 text-center text-sm text-ink">i+ = i− = 0, v_O = A(v+ − v−), |v_O| ≤ V_S</p>
    </Fig>
  )
}

/* ───────────────────────── f11-2 : open loop vs closed loop ───────────────────────── */

function F112Fig() {
  const VS = F112.VS
  const cols = ['lib-c3', 'lib-c1', 'lib-c2'] as const
  const Gs = F112.As.map((A) => ncGain(A, F112.beta))
  const microT: AxisTick[] = [-30, -20, -10, 0, 10, 20, 30].map((v) => ({ v, label: v === 0 ? '0' : fix(v, 0) }))
  const vT: AxisTick[] = [-12, -8, -4, 0, 4, 8, 12].map((v) => ({ v, label: v === 0 ? '0' : fix(v, 0) }))
  const inT: AxisTick[] = [-1.6, -1.2, -0.8, -0.4, 0, 0.4, 0.8, 1.2, 1.6].map((v) => ({ v, label: v === 0 ? '0' : fix(v, 1) }))
  const open = (A: number): XY[] => {
    const xc = (VS / A) * 1e6
    return [[-30, -VS], [-xc, -VS], [xc, VS], [30, VS]]
  }
  const closed = (G: number): XY[] => [[-1.6, -VS], [-VS / G, -VS], [VS / G, VS], [1.6, VS]]
  const zx: [number, number] = [1.19999, 1.20003]
  const zy: [number, number] = [11.9997, 12.0003]
  const zT: AxisTick[] = [1.19999, 1.20001, 1.20003].map((v) => ({ v, label: v.toFixed(5) }))
  const zyT: AxisTick[] = [11.9997, 12, 12.0003].map((v) => ({ v, label: v.toFixed(4) }))
  const corner = (G: number): XY[] => [[zy[0] / G, zy[0]], [VS / G, VS], [zx[1], VS]]
  return (
    <Fig
      id="f11-2"
      number="11.2"
      title="One amplifier, three temperatures: the open-loop curve moves, the closed-loop curve does not."
      note="Left: the op amp with no feedback, drawn on a scale of microvolts; its slope A is huge and varies by a factor of four between the curves. Right: the same op amp with the divider of Section 11.3, on a scale of volts; the three closed-loop curves overlap because the gain 1/β = 10 does not depend on A."
    >
      <PanelGrid>
        <Panel title="(a) no feedback">
          <Plane bare clip={false} x={[-30, 30]} y={[-13, 13]} equal={false} aspect={0.95} maxHeight={380} label="Open-loop transfer curves v_O = clip(A·v, ±12 V) against v = v+ − v− from −30 to 30 microvolts for A = 0.5×10⁶ (green), 1×10⁶ (blue) and 2×10⁶ (orange). The curves reach the ±12 V rails at |v| = 24, 12 and 6 microvolts. The active region of the middle curve is 24 microvolts wide.">
            <Axes x={[-30, 30]} y={[-13, 13]} xTicks={microT} yTicks={vT} xLabel="v = v+ − v− (μV)" yLabel="v_O (V)" />
            <HLine y={VS} series="lib-c4" from={-30} to={30} />
            <HLine y={-VS} series="lib-c4" from={-30} to={30} />
            <PlaneText at={[-30, VS]} anchor="start" series="lib-c4" offset={[4, -5]}>+V_S = +12 V</PlaneText>
            <PlaneText at={[30, -VS]} anchor="end" series="lib-c4" offset={[-4, 15]}>−V_S = −12 V</PlaneText>
            {F112.As.map((A, k) => (
              <Curve key={A} pts={open(A)} series={cols[k]} width={2.75} />
            ))}
            {F112.As.flatMap((A, k) => [
              <PDot key={`p${A}`} at={[(VS / A) * 1e6, VS]} series={cols[k]} r={4.5} />,
              <PDot key={`m${A}`} at={[-(VS / A) * 1e6, -VS]} series={cols[k]} r={4.5} />,
            ])}
            <Arrow from={[0.01, -9]} to={[-12, -9]} series="lib-ink" width={1.75} />
            <Arrow from={[-0.01, -9]} to={[12, -9]} series="lib-ink" width={1.75} />
            <PlaneText at={[0, -9]} anchor="middle" offset={[0, 18]}>24 μV</PlaneText>
          </Plane>
        </Panel>
        <Panel title="(b) with feedback, R2 = 9 R1">
          <Plane bare clip={false} x={[-1.6, 1.6]} y={[-13, 13]} equal={false} aspect={0.95} maxHeight={380} label="Closed-loop transfer curves v_O = clip(G·v_IN, ±12 V) against v_IN from −1.6 to 1.6 volts, with gain G = A/(1 + 0.1A) = 9.99980, 9.99990 and 9.99995 for the three values of A. The three lines coincide at this scale and reach the ±12 V rails near v_IN = ±1.2 volts. The slope is about 10 (R2 = 9 R1).">
            <Axes x={[-1.6, 1.6]} y={[-13, 13]} xTicks={inT} yTicks={vT} xLabel="v_IN (V)" yLabel="v_O (V)" />
            <HLine y={VS} series="lib-c4" from={-1.6} to={1.6} />
            <HLine y={-VS} series="lib-c4" from={-1.6} to={1.6} />
            <PlaneText at={[-1.6, VS]} anchor="start" series="lib-c4" offset={[4, -5]}>+V_S = +12 V</PlaneText>
            <PlaneText at={[1.6, -VS]} anchor="end" series="lib-c4" offset={[-4, 15]}>−V_S = −12 V</PlaneText>
            {Gs.map((G, k) => (
              <Curve key={k} pts={closed(G)} series={cols[k]} width={k === 0 ? 2 : 3 - k * 0.5} dashed={k === 1} dotted={k === 2} />
            ))}
            {Gs.map((G, k) => (
              <PDot key={k} at={[VS / G, VS]} series={cols[k]} r={3.5} />
            ))}
            <PlaneText at={[0.1, -5.5]} anchor="start" offset={[8, 0]}>gain ≈ 10</PlaneText>
            <PlaneText at={[0.1, -5.5]} anchor="start" offset={[8, 14]}>(R2 = 9 R1)</PlaneText>
          </Plane>
        </Panel>
      </PanelGrid>
      <div className="mt-4">
        <Panel title="Inset: the three closed-loop corners, zoomed (v_IN 1.19999 to 1.20003 V)">
          <Plane bare clip={false} x={zx} y={zy} equal={false} aspect={0.45} maxHeight={260} label="Zoom on the corner where the closed-loop lines reach the 12 V rail, v_IN from 1.19999 to 1.20003 volts and v_O from 11.9997 to 12.0003 volts. The three corners fall at v_IN = 1.200024 (A = 0.5×10⁶), 1.200012 (A = 1×10⁶) and 1.200006 volts (A = 2×10⁶), just separated.">
            <Axes x={zx} y={zy} xTicks={zT} yTicks={zyT} xLabel="v_IN (V)" yLabel="v_O (V)" />
            {Gs.map((G, k) => (
              <Curve key={k} pts={corner(G)} series={cols[k]} width={2.5} dashed={k === 1} dotted={k === 2} />
            ))}
            {Gs.map((G, k) => (
              <PDot key={k} at={[VS / G, VS]} series={cols[k]} r={4.5} />
            ))}
          </Plane>
        </Panel>
      </div>
      <Key items={[{ role: 'c3', text: 'A = 0.5×10⁶ (corner at 1.200024 V)' }, { role: 'c1', text: 'A = 1×10⁶ (1.200012 V)', dashed: true }, { role: 'c2', text: 'A = 2×10⁶ (1.200006 V)' }, { role: 'c4', text: 'rails ±V_S', dashed: true }]} />
      <Reading items={['Active region of the middle open-loop curve: v_O = A v, width 2V_S/A = 24 μV (arrow, left panel).', 'The closed-loop gains are G = 9.99980, 9.99990 and 9.99995 (slope of each line), so the three corners are only about 10⁻⁵ V apart: the inset magnifies a 40 μV window to separate them.']} />
    </Fig>
  )
}

/* ───────────────────────── f11-3 : non-inverting with the model ───────────────────────── */

function F113Fig() {
  const r = amp(AMP_DEFAULT)
  return (
    <Fig
      id="f11-3"
      number="11.3"
      title="The non-inverting amplifier with the op amp replaced by its model."
      note="Op amp drawn as its circuit model. R2 is the feedback resistor from the output to v−, R1 the resistor from v− to ground (the lecture draws them with the names exchanged). The two equations at the right are the whole analysis."
    >
      <Frame w={280} h={186} maxWidth={420} label="Non-inverting amplifier with the op amp as its model. The source v_IN, plus at the top, is wired to the v-plus terminal (open gap, i-plus = 0). The v-minus terminal (gap, i-minus = 0) connects to node N, which joins R2 going to the output node O and R1 going down to ground. The output is the dependent source A(v+ − v−) from ground to node O.">
        <VSrc at={[28, 78]} plus="up" role="c2" />
        <Wire pts={[[28, 66], [28, 34], [60, 34]]} />
        <Wire pts={[[28, 90], [28, 150]]} />
        <Gnd at={[28, 150]} />
        <Dt at={[28, 34]} role="c3" />
        <T x={28} y={24} role="c3" bold>v_IN</T>
        <Term at={[64, 34]} />
        <Term at={[64, 100]} />
        <T x={72} y={38} anchor="start">v+</T>
        <T x={72} y={104} anchor="start" role="muted">v−</T>
        <T x={92} y={20} anchor="start" role="c3" bold>i+ = 0</T>
        <T x={74} y={122} anchor="start" role="c3" bold>i− = 0</T>
        <Wire pts={[[68, 100], [112, 100]]} />
        <Dt at={[112, 100]} role="c3" />
        <T x={112} y={90} anchor="middle" role="c3" bold>v−</T>
        <Res a={[112, 100]} b={[232, 100]} role="c3" />
        <T x={172} y={90} role="c3" bold>R2</T>
        <Res a={[112, 100]} b={[112, 152]} role="c3" />
        <T x={124} y={130} anchor="start" role="c3" bold>R1</T>
        <Wire pts={[[112, 152], [112, 158]]} />
        <Gnd at={[112, 152]} />
        <Dt at={[232, 100]} role="c3" />
        <T x={232} y={90} role="c3" bold>v_O</T>
        <Wire pts={[[232, 100], [232, 112]]} />
        <Dia at={[232, 130]} r={18} kind="v" plus="up" role="c1" />
        <Wire pts={[[232, 148], [232, 158]]} />
        <Gnd at={[232, 158]} />
        <T x={206} y={134} anchor="end" role="c1" bold>A(v+ − v−)</T>
      </Frame>
      <ul className="mt-3 space-y-1 text-sm text-ink">
        <li>v− = v_O R1/(R1 + R2) = β v_O</li>
        <li>v_O = A(v_IN − β v_O)</li>
        <li>v_O = A v_IN/(1 + Aβ)</li>
      </ul>
      <p className="mt-2 text-sm text-ink-muted">
        R1 = 1 kΩ, R2 = 9 kΩ: β = {fix(r.beta, 1)}, A = 10⁶, v_IN = 0.5 V → v_O = {fix(r.vo, 5)} V, v− = {fix(r.beta * r.vo, 6)} V, v+ − v− = {fix(r.vd * 1e6, 0)} μV.
      </p>
    </Fig>
  )
}

/* ───────────────────────── f11-4 : inverting amplifier ───────────────────────── */

function F114Fig() {
  const dy = 22
  const s = opampPorts([150, 70 + dy])
  const X: [number, number] = [-0.4, 2.5]
  const Y: [number, number] = [-5.5, 1.2]
  return (
    <Fig
      id="f11-4"
      number="11.4"
      title="The inverting amplifier: one current, one virtual ground."
      note="The same current i = v_IN/R1 flows through R1 and R2. The strip shows the potential at the input, the virtual ground and the output; the output is negative because the current drops 4.5 V across R2 on its way from the virtual ground to the output."
    >
      <Frame w={280} h={216} maxWidth={420} label="Inverting amplifier with an ideal op amp. The source v_IN = 0.5 V drives R1 = 1 kΩ into the inverting node N; R2 = 9 kΩ joins N to the output node O; the non-inverting input is grounded. Node N sits at 0 volts (virtual ground), a current i = 0.5 mA flows through R1 and the same 0.5 mA through R2, and i-minus = 0 into the op amp. The drop across R2 is 4.5 volts, so v_O = −4.5 volts.">
        <VSrc at={[28, 114 + 0]} plus="up" role="c2" />
        <T x={44} y={118} anchor="start" role="c2" bold>v_IN</T>
        <Wire pts={[[28, 102], [28, 84 + dy], [44, 84 + dy]]} />
        <Wire pts={[[28, 126], [28, 160]]} />
        <Gnd at={[28, 160]} />
        <Res a={[44, 84 + dy]} b={[100, 84 + dy]} role="c1" />
        <T x={72} y={74 + dy} bold role="c1">R1</T>
        <Wire pts={[[100, 84 + dy], [118, 84 + dy]]} />
        <Dt at={[118, 84 + dy]} role="c3" r={4.5} />
        <Wire pts={[[118, 84 + dy], [150, 84 + dy]]} />
        <OpAmp at={[150, 70 + dy]} />
        <Wire pts={[s.plus, [134, s.plus[1]]]} />
        <Wire pts={[[134, s.plus[1]], [134, s.plus[1] + 2]]} />
        <Gnd at={[134, s.plus[1]]} />
        <Wire pts={[[118, 84 + dy], [118, 44]]} />
        <Res a={[118, 44]} b={[236, 44]} role="c1" />
        <T x={177} y={36} bold role="c1">R2</T>
        <Wire pts={[[236, 44], [236, 70 + dy]]} />
        <Wire pts={[s.out, [236, 70 + dy]]} />
        <Dt at={[236, 70 + dy]} />
        <T x={246} y={74 + dy} anchor="start" bold>v_O</T>
        {/* currents */}
        <Arr from={[52, 100 + dy]} to={[92, 100 + dy]} role="c3" />
        <T x={72} y={116 + dy} role="c3" bold>i = 0.5 mA</T>
        <Arr from={[140, 56]} to={[212, 56]} role="c3" />
        <T x={176} y={68} role="c3" bold>i = 0.5 mA</T>
        <Arr from={[124, 108 + dy - 2]} to={[146, 108 + dy - 2]} role="c3" dashed head={5} />
        <T x={160} y={134 + dy} anchor="start" role="c3" bold>i− = 0</T>
        <Wire pts={[[118, 84 + dy + 4], [118, 144 + dy]]} role="c3" dashed />
        <T x={118} y={160 + dy} role="c3" bold>virtual ground,</T>
        <T x={118} y={174 + dy} role="c3" bold>v− = v+ = 0</T>
        <T x={92} y={22} anchor="end" role="muted">drop across R2:</T>
        <T x={92} y={36} anchor="end" role="muted">4.5 V (+ at N)</T>
      </Frame>
      <div className="mt-4">
        <Panel title="Potential along the path (V)">
          <Plane bare clip={false} x={X} y={Y} equal={false} aspect={0.6} maxHeight={300} label="Voltage-level strip: the potential is +0.5 volts at the input v_IN, 0 volts at the virtual ground N and −4.5 volts at the output v_O, falling along the path through R1 (a drop of 0.5 volts) and then R2 (a drop of 4.5 volts).">
            <Axes x={X} y={Y} xTicks={[{ v: 0, label: 'v_IN' }, { v: 1, label: 'N' }, { v: 2, label: 'v_O' }]} yTicks={[-4, -2, 0].map((v) => ({ v, label: v === 0 ? '0' : fix(v, 0) }))} yGrid={[0.5, -4.5]} yLabel="V" />
            <HLine y={0} series="lib-ink" dotted from={X[0]} to={X[1]} />
            <PolyLine pts={[[0, 0.5], [1, 0], [2, -4.5]]} series="lib-c1" width={3} />
            <PDot at={[0, 0.5]} series="lib-c2" r={5} label="+0.5 V" offset={[8, -8]} />
            <PDot at={[1, 0]} series="lib-c3" r={5.5} label="0 V" offset={[8, -10]} />
            <PDot at={[2, -4.5]} series="lib-c1" r={5} label="−4.5 V" offset={[-8, -10]} anchor="end" />
            <PlaneText at={[0.5, 0.25]} anchor="middle" offset={[0, -8]}>R1: 0.5 V</PlaneText>
            <PlaneText at={[1.5, -2.25]} anchor="start" offset={[10, 0]}>R2: 4.5 V</PlaneText>
          </Plane>
        </Panel>
      </div>
    </Fig>
  )
}

/* ───────────────────────── i11-1 : gain versus A ───────────────────────── */

function I111Fig() {
  const [a, setA] = useState<Amp>(AMP_DEFAULT)
  const set = (patch: Partial<Amp>) => setA((q) => ({ ...q, ...patch }))
  const r = useMemo(() => amp(a), [a])
  const nonInv = a.config === 'noninverting'
  const yR = Math.ceil(a.VS * 1.15)
  const curve = useMemo((): XY[] => {
    const xc = a.VS / Math.abs(r.exact)
    const xs = [-2, ...(xc < 2 ? [-xc, xc] : []), 2]
    return xs.map((x) => [x, clip(r.exact * x, a.VS)] as XY)
  }, [a.VS, r.exact])
  const errAt = (A: number) => Math.abs(gainErrPpm(a.config, A, a.R1, a.R2))
  const e2 = errAt(1e2)
  const e8 = errAt(1e8)
  const yHi = Math.ceil(lg(Math.max(e2, 1e-3)))
  const yLo = Math.floor(lg(Math.max(e8, 1e-3)))
  const errNow = Math.abs(r.errPpm)
  const yErr: [number, number] = [Math.min(yLo, yHi - 1), yHi]
  const mainT = linTicks(-yR, yR, 6, (v) => fix(v, 0))
  const xT: AxisTick[] = [-2, -1, 0, 1, 2].map((v) => ({ v, label: v === 0 ? '0' : fix(v, 0) }))
  const vdText = `${fix(r.vd * 1e6, 3)} μV`
  return (
    <Fig
      id="i11-1"
      number="11.5"
      kind="Interactive"
      title="How much does the closed-loop gain depend on the op-amp gain A?"
      note="Slide A over six decades: the closed-loop gain barely moves until the loop gain Aβ falls to about 100 (a 1 percent error). Raise R2/R1 to see the error grow."
    >
      <div className="flex flex-wrap items-end gap-4">
        <Toggle label="Configuration" value={a.config} onChange={(v) => set({ config: v as Config })} options={[{ value: 'noninverting', label: 'Non-inverting' }, { value: 'inverting', label: 'Inverting' }]} />
      </div>
      <div className="mt-4">
        <ControlGrid max={3}>
          <Fld name="v_IN" label="Input v_IN" value={a.vin} min={-2} max={2} step={0.01} unit="V" dec={2} onChange={(vin) => set({ vin })} />
          <Fld name="R1" label="Resistor R1" value={a.R1} min={100} max={1e5} step={100} unit="Ω" dec={0} onChange={(R1) => set({ R1 })} />
          <Fld name="R2" label="Resistor R2" value={a.R2} min={100} max={1e6} step={100} unit="Ω" dec={0} onChange={(R2) => set({ R2 })} />
          <LogField label="Op-amp gain A" value={a.A} min={1e2} max={1e8} onChange={(A) => set({ A })} />
          <Fld name="V_S" label="Supply V_S" value={a.VS} min={5} max={15} step={1} unit="V" dec={0} onChange={(VS) => set({ VS })} />
        </ControlGrid>
        <div className="mt-3">
          <ResetButton onClick={() => setA(AMP_DEFAULT)} />
        </div>
      </div>
      <div className="mt-4">
        <PanelGrid>
          <Panel title="v_O against v_IN">
            <Plane bare clip x={[-2, 2]} y={[-yR, yR]} equal={false} aspect={0.8} maxHeight={360} label={`Output voltage against input from −2 to 2 volts for the ${nonInv ? 'non-inverting' : 'inverting'} amplifier: exact curve (blue) clipped at the rails ±${a.VS} volts (red dashed), ideal line (orange dashed) with gain ${fix(r.ideal, 2)}. At v_IN = ${fix(a.vin, 2)} volts the output is ${fix(r.vo, 5)} volts${r.saturated ? ', saturated' : ''}.`}>
              <Axes x={[-2, 2]} y={[-yR, yR]} xTicks={xT} yTicks={mainT} xLabel="v_IN (V)" yLabel="v_O (V)" />
              <HLine y={a.VS} series="lib-c4" from={-2} to={2} />
              <HLine y={-a.VS} series="lib-c4" from={-2} to={2} />
              <Curve pts={[[-2, -2 * r.ideal], [2, 2 * r.ideal]]} series="lib-c2" dashed width={2} />
              <Curve pts={curve} series="lib-c1" width={3} />
              <PDot at={[a.vin, r.vo]} series={r.saturated ? 'lib-c4' : 'lib-c3'} r={6} />
            </Plane>
          </Panel>
          <Panel title="Gain error against A (magnitude, ppm)">
            <Plane bare clip={false} x={[2, 8]} y={yErr} equal={false} aspect={0.8} maxHeight={360} label={`Magnitude of the closed-loop gain error in parts per million against the op-amp gain A on a logarithmic axis from 10² to 10⁸. The error falls roughly as 1/(1 + Aβ). At the current A = ${sig(a.A, 3)} the error is ${fix(r.errPpm, 1)} ppm.`}>
              <Axes x={[2, 8]} y={yErr} xTicks={decadeTicks(2, 8)} yTicks={decadeTicks(yErr[0], yErr[1])} xLabel="A" yLabel="|error| (ppm)" />
              {yErr[1] >= 4 && yErr[0] <= 4 ? <HLine y={4} series="lib-c3" dotted from={2} to={8} /> : null}
              {yErr[1] >= 4 && yErr[0] <= 4 ? <PlaneText at={[8, 4]} anchor="end" series="lib-c3" offset={[-4, -5]}>1 %</PlaneText> : null}
              <Curve pts={sampleFn((x) => lg(Math.max(errAt(10 ** x), 1e-9)), 2, 8, 200)} series="lib-c1" width={2.75} />
              <PDot at={[lg(a.A), lg(Math.max(errNow, 1e-9))]} series="lib-c4" r={5.5} />
            </Plane>
          </Panel>
        </PanelGrid>
      </div>
      <Key items={[{ role: 'c1', text: 'exact v_O' }, { role: 'c2', text: 'ideal gain line', dashed: true }, { role: 'c4', text: 'rails ±V_S', dashed: true }]} />
      <div className="mt-2 space-y-1" aria-live="polite">
        {r.saturated ? <p role="status" className="text-sm font-semibold text-accent">Output saturated: the rule v+ ≈ v− does not hold</p> : null}
        {r.small ? <p role="status" className="text-sm font-semibold text-accent">A is too small for the abstraction</p> : null}
      </div>
      <div className="mt-3">
        <StatGrid cols={3}>
          <Stat label="Ideal gain" value={fix(r.ideal, 2)} />
          <Stat label="Exact gain" value={fix(r.exact, 5)} />
          <Stat label="v_O" value={r.saturated ? <span className="text-accent">{fix(r.vo, 5)} V (saturated)</span> : `${fix(r.vo, 5)} V`} />
          <Stat label="v_d = v+ − v−" value={vdText} />
          <Stat label="Gain error" value={`${fix(r.errPpm, 1)} ppm`} />
          <Stat label="Loop gain Aβ" value={expText(r.loop)} />
        </StatGrid>
      </div>
      <Reading items={['Gain error = (G − G_ideal)/G_ideal. For both configurations it is negative and about −1/(1 + Aβ), so it grows with R2/R1 (smaller β).']} />
    </Fig>
  )
}

/* ───────────────────────── f11-5 : integrator and differentiator ───────────────────────── */

function F115Fig() {
  const X: [number, number] = [0, 2]
  const xT: AxisTick[] = [0, 0.5, 1, 1.5, 2].map((v) => ({ v, label: String(v) }))
  const sq: XY[] = [[0, 1], [0.5, 1], [0.5, -1], [1, -1], [1, 1], [1.5, 1], [1.5, -1], [2, -1]]
  const tri: XY[] = [[0, 0], [0.5, -5], [1, 0], [1.5, -5], [2, 0]]
  const w = F115.pulse
  const spikes: XY[] = [[0, 0], [0, -10], [w, -10], [w, 0], [0.5, 0], [0.5, 10], [0.5 + w, 10], [0.5 + w, 0], [1, 0], [1, -10], [1 + w, -10], [1 + w, 0], [1.5, 0], [1.5, 10], [1.5 + w, 10], [1.5 + w, 0], [2, 0]]
  return (
    <Fig
      id="f11-5"
      number="11.6"
      title="One square wave through an integrator and a differentiator."
      note="Top: the input square wave. Middle: the integrator output, a triangle of 5 V peak to peak. Bottom: the differentiator output, spikes at the edges, negative on rising edges and positive on falling edges."
      evidence={['FORMAL MODEL']}
    >
      <Panel title="Input v_I">
        <Plane bare clip={false} x={X} y={[-1.5, 1.5]} equal={false} aspect={0.34} maxHeight={170} label="Input square wave of ±1 volt, period 1 millisecond, over 0 to 2 milliseconds: +1 V for 0 to 0.5 ms, −1 V for 0.5 to 1 ms, repeating.">
          <Axes x={X} y={[-1.5, 1.5]} xTicks={xT} yTicks={[-1, 0, 1].map((v) => ({ v, label: v === 0 ? '0' : fix(v, 0) }))} yLabel="v_I (V)" />
          <Curve pts={sq} series="lib-c2" width={2.75} />
        </Plane>
      </Panel>
      <div className="mt-3">
        <Panel title="Integrator output (R = 10 kΩ, C = 10 nF, RC = 100 μs)">
          <Plane bare clip={false} x={X} y={[-6, 1]} equal={false} aspect={0.42} maxHeight={220} label="Integrator output over 0 to 2 milliseconds: a triangle that falls linearly from 0 to −5 volts during 0 to 0.5 ms (slope −10 volts per millisecond, equal to −1/RC times the input), rises back to 0 during 0.5 to 1 ms, and repeats. A dashed tangent shows the slope.">
            <Axes x={X} y={[-6, 1]} xTicks={xT} yTicks={[-5, -3, -1, 0].map((v) => ({ v, label: v === 0 ? '0' : fix(v, 0) }))} yLabel="v_O (V)" />
            <Curve pts={[[0, 0], [0.6, -6]]} series="lib-c3" dashed width={1.75} />
            <Curve pts={tri} series="lib-c1" width={2.75} />
            <PlaneText at={[0.12, 0.6]} anchor="start" series="lib-c3">slope −10 V/ms</PlaneText>
            <PlaneText at={[1.02, -4.2]} anchor="start" series="lib-c3">= −1/RC × v_I</PlaneText>
          </Plane>
        </Panel>
      </div>
      <div className="mt-3">
        <Panel title="Differentiator output (same R and C)">
          <Plane bare clip={false} x={X} y={[-12, 12]} equal={false} aspect={0.5} maxHeight={240} label="Differentiator output over 0 to 2 milliseconds, drawn as pulses of width 20 microseconds: −10 volts at the rising edges at t = 0 and 1 ms and +10 volts at the falling edges at 0.5 and 1.5 ms. Each pulse has area RC times ΔV = 0.2 volt-milliseconds.">
            <Axes x={X} y={[-12, 12]} xTicks={xT} yTicks={[-10, -5, 0, 5, 10].map((v) => ({ v, label: v === 0 ? '0' : fix(v, 0) }))} xLabel="t (ms)" yLabel="v_O (V)" />
            <Curve pts={spikes} series="lib-c3" width={2.5} />
          </Plane>
        </Panel>
      </div>
      <Key items={[{ role: 'c2', text: 'input' }, { role: 'c1', text: 'integrator output' }, { role: 'c3', text: 'differentiator output; tangent', dashed: false }]} />
      <Reading items={['Pulse widths exaggerated; an ideal differentiator would give infinitely narrow spikes of area 0.2 V·ms.']} />
    </Fig>
  )
}

/* ───────────────────────── i11-2 : real-world integrator and differentiator ───────────────────────── */

type SimUi = { circuit: Circuit; wave: Wave; Vin: number; f: number; R: number; C: number; Vos: number; shunt: boolean; Rp: number }

function I112Fig() {
  const [u, setU] = useState<SimUi>(SIM_DEFAULT)
  const set = (patch: Partial<SimUi>) => setU((q) => ({ ...q, ...patch }))
  const VS = 12
  const R = u.R * 1e3
  const C = u.C * 1e-9
  const T = 1 / u.f
  const sim = useMemo(() => simulate({ circuit: u.circuit, wave: u.wave, Vin: u.Vin, f: u.f, R, C, Vos: u.Vos * 1e-3, shunt: u.shunt, Rp: u.Rp * 1e3, VS }), [u, R, C])
  const integ = u.circuit === 'integrator'
  const tmaxMs = PERIODS * T * 1e3
  const pts = useMemo(() => ({ vin: sim.t.map((t, k) => [t * 1e3, sim.vin[k]] as XY), vo: sim.t.map((t, k) => [t * 1e3, sim.vo[k]] as XY) }), [sim])
  const maxAbs = useMemo(() => sim.vo.reduce((m, v) => Math.max(m, Math.abs(v)), 0), [sim])
  const yo = Math.max(0.5, Math.ceil(maxAbs * 1.15 * 10) / 10)
  const yi = Math.max(0.5, Math.ceil(u.Vin * 1.15 * 10) / 10)
  const xT = linTicks(0, tmaxMs, 5, (v) => fix(v, v < 10 && v !== Math.round(v) ? 2 : 0))
  const railsVisible = yo >= VS * 0.95
  const rc = R * C
  const saturated = integ && sim.tRail !== null
  const lowpass = integ && u.shunt && u.Rp * 1e3 * C < T
  const off = !integ && sim.peakIdeal > VS * 1.0001
  const slope = integ && u.wave === 'square' ? integratorSlope(u.Vin, R, C, u.Vos * 1e-3) / 1e3 : null
  return (
    <Fig
      id="i11-2"
      number="11.7"
      kind="Interactive"
      title="Integrator and differentiator with real-world imperfections."
      note="Horizontal: time in ms; blue is the output, orange the input. Try offset 2 mV with the shunt off and a low frequency or small RC (for example 100 Hz, R = 1 kΩ, C = 1 nF) and watch the output run to the rail, then switch the shunt on."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
    >
      <div className="flex flex-wrap items-end gap-4">
        <Toggle label="Circuit" value={u.circuit} onChange={(v) => set({ circuit: v as Circuit })} options={[{ value: 'integrator', label: 'Integrator' }, { value: 'differentiator', label: 'Differentiator' }]} />
        <Toggle label="Waveform" value={u.wave} onChange={(v) => set({ wave: v as Wave })} options={[{ value: 'square', label: 'Square' }, { value: 'triangle', label: 'Triangle' }, { value: 'sine', label: 'Sine' }]} />
        {integ ? <Toggle label="Shunt R_p across C" value={u.shunt ? 'on' : 'off'} onChange={(v) => set({ shunt: v === 'on' })} options={[{ value: 'off', label: 'Shunt off' }, { value: 'on', label: 'Shunt on' }]} /> : null}
      </div>
      <div className="mt-4">
        <ControlGrid max={3}>
          <Fld name="V_in" label="Amplitude V_in" value={u.Vin} min={0.1} max={5} step={0.1} unit="V" dec={1} onChange={(Vin) => set({ Vin })} />
          <Fld name="f" label="Frequency f" value={u.f} min={100} max={10000} step={100} unit="Hz" dec={0} onChange={(f) => set({ f })} />
          <Fld name="R" label="Resistance R" value={u.R} min={1} max={100} step={1} unit="kΩ" dec={0} onChange={(Rv) => set({ R: Rv })} />
          <Fld name="C" label="Capacitance C" value={u.C} min={1} max={1000} step={1} unit="nF" dec={0} onChange={(Cv) => set({ C: Cv })} />
          <Fld name="V_os" label="Offset V_os" value={u.Vos} min={0} max={5} step={0.1} unit="mV" dec={1} onChange={(Vos) => set({ Vos })} />
          {integ && u.shunt ? <Fld name="R_p" label="Shunt R_p" value={u.Rp} min={100} max={10000} step={100} unit="kΩ" dec={0} onChange={(Rp) => set({ Rp })} /> : null}
        </ControlGrid>
        <div className="mt-3">
          <ResetButton onClick={() => setU(SIM_DEFAULT)} />
        </div>
      </div>
      <div className="mt-4">
        <Panel title="Input v_I">
          <Plane bare clip={false} x={[0, tmaxMs]} y={[-yi, yi]} equal={false} aspect={0.32} maxHeight={170} label={`Input ${u.wave} wave of amplitude ${fix(u.Vin, 1)} volts at ${u.f} hertz over five periods.`}>
            <Axes x={[0, tmaxMs]} y={[-yi, yi]} xTicks={xT} yTicks={linTicks(-yi, yi, 3, (v) => fix(v, 1))} yLabel="v_I (V)" />
            <Curve pts={pts.vin} series="lib-c2" width={2} />
          </Plane>
        </Panel>
        <div className="mt-3" />
        <Panel title={integ ? 'Integrator output v_O' : 'Differentiator output v_O'}>
          <Plane bare clip={false} x={[0, tmaxMs]} y={[-yo, yo]} equal={false} aspect={0.5} maxHeight={260} label={`Output of the ${integ ? 'integrator' : 'differentiator'} over five periods: peak to peak ${fix(sim.pp, 2)} volts in the last period${saturated ? `; the output hits the ±${VS} volt rails at ${fix((sim.tRail ?? 0) * 1e3, 3)} milliseconds` : ''}.`}>
            <Axes x={[0, tmaxMs]} y={[-yo, yo]} xTicks={xT} yTicks={linTicks(-yo, yo, 4, (v) => fix(v, Math.abs(v) < 1 ? 2 : 1))} xLabel="t (ms)" yLabel="v_O (V)" />
            {railsVisible ? (
              <>
                <HLine y={VS} series="lib-c4" from={0} to={tmaxMs} />
                <HLine y={-VS} series="lib-c4" from={0} to={tmaxMs} />
              </>
            ) : null}
            <HLine y={0} series="lib-ink" dashed={false} width={1} />
            <Curve pts={pts.vo} series="lib-c1" width={2.25} />
            {off ? <PlaneText at={[tmaxMs, yo]} anchor="end" series="lib-c4" offset={[-4, 14]}>▲ off scale</PlaneText> : null}
          </Plane>
        </Panel>
      </div>
      <Key items={[{ role: 'c2', text: 'input v_I' }, { role: 'c1', text: 'output v_O' }, { role: 'c4', text: 'rails ±12 V', dashed: true }]} />
      <div className="mt-2 space-y-1" aria-live="polite">
        {saturated ? <p role="status" className="text-sm font-semibold text-accent">Output clipped at ±{VS} V: the integrator has saturated</p> : null}
        {lowpass ? <p role="status" className="text-sm font-semibold text-accent">R_p C is shorter than the period: the circuit is a low-pass filter, not an integrator</p> : null}
        {off ? <p role="status" className="text-sm text-ink-muted">▲ off scale: the ideal spikes reach {sig(sim.peakIdeal, 3)} V and are clipped at ±{VS} V{sim.idealisedSpikes ? ' (idealised: pulses of width 1/200 of the period with area RC·ΔV)' : ''}.</p> : null}
      </div>
      <div className="mt-3">
        <StatGrid cols={3}>
          <Stat label="RC" value={`${sig(rc * 1e6, 4)} μs`} />
          <Stat label="Output peak to peak (last period)" value={`${fix(sim.pp, 2)} V`} />
          <Stat label="Slope during +V_in half period" value={slope !== null ? `${fix(slope, 2)} V/ms` : '—'} />
          <Stat label={integ ? 'Sine gain 1/(ωRC)' : 'Sine gain ωRC'} value={u.wave === 'sine' ? sig(sineGain(u.circuit, u.f, R, C), 3) : '—'} />
          <Stat label="Rail" value={sim.tRail !== null ? `rail reached at t = ${fix(sim.tRail * 1e3, 3)} ms` : 'not reached'} />
        </StatGrid>
      </div>
      <Reading items={[u.wave === 'square' && integ ? 'Square wave through the integrator: a triangle, slope −V_in/RC during the +V_in half period (offset adds V_os/RC).' : 'The slope readout is defined for the integrator with a square wave only.', 'V_os is an input-referred constant offset; V_S is fixed at 12 V.']} />
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch11Visual({ id }: { id: string }) {
  switch (id) {
    case 'f11-1':
      return <F111Fig />
    case 'f11-2':
      return <F112Fig />
    case 'f11-3':
      return <F113Fig />
    case 'f11-4':
      return <F114Fig />
    case 'i11-1':
      return <I111Fig />
    case 'f11-5':
      return <F115Fig />
    case 'i11-2':
      return <I112Fig />
    default:
      return null
  }
}
