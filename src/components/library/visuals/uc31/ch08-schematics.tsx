import { Arr, Cap, Dt, Frame, Gnd, OpAmp, Res, T, VSrc, Wire, col, opampPorts, type Pt, type Role } from './shared'

/** Schematic panels of UC31 chapter 8 (fixed viewBoxes at most 260 wide, so 12-unit text renders at >= 11 px). */

/** Ground symbol drawn upward from `at` (for a resistor that ends above the node). */
export function GndUp({ at, role = 'ink' }: { at: Pt; role?: Role }) {
  const [x, y] = at
  const st = { stroke: col(role) }
  return (
    <g strokeWidth={1.6} strokeLinecap="round" style={st}>
      <line x1={x} x2={x} y1={y} y2={y - 6} />
      <line x1={x - 9} x2={x + 9} y1={y - 6} y2={y - 6} />
      <line x1={x - 6} x2={x + 6} y1={y - 10} y2={y - 10} />
      <line x1={x - 3} x2={x + 3} y1={y - 14} y2={y - 14} />
    </g>
  )
}

/** Op-amp with the inputs swapped (− on top, + at the bottom), for the lower amplifier of an instrumentation amplifier. */
function OpAmpFlip({ at, w = 44, h = 56, role = 'ink' }: { at: Pt; w?: number; h?: number; role?: Role }) {
  const [x, y] = at
  return (
    <g>
      <polygon points={`${x},${y - h / 2} ${x + w},${y} ${x},${y + h / 2}`} strokeWidth={1.8} strokeLinejoin="round" style={{ fill: 'var(--color-paper)', stroke: col(role) }} />
      <T x={x + 7} y={y - h / 4 + 4} anchor="middle" bold size={14}>−</T>
      <T x={x + 7} y={y + h / 4 + 4} anchor="middle" bold size={14}>+</T>
    </g>
  )
}

/* ─────────────────────────── f8-1: symbol and equivalent model ─────────────────────────── */

export function OpAmpModel() {
  const a = opampPorts([96, 70], 64, 72)
  return (
    <Frame
      w={250}
      h={270}
      maxWidth={320}
      label="Left, the op-amp symbol with non-inverting input v plus on pin 3, inverting input v minus on pin 2, output on pin 6, and supplies plus 15 volts on pin 7 and minus 15 volts on pin 4. Below it the simplest model: an input resistance r id between the inputs, and a dependent voltage source A times v d in series with an output resistance r o driving the output."
    >
      <OpAmp at={[96, 70]} w={64} h={72} />
      <Wire pts={[[60, a.plus[1]], a.plus]} />
      <Wire pts={[[60, a.minus[1]], a.minus]} />
      <Wire pts={[a.out, [212, a.out[1]]]} />
      <T x={56} y={a.plus[1] - 6} anchor="end">v+ (pin 3)</T>
      <T x={56} y={a.minus[1] + 16} anchor="end">v− (pin 2)</T>
      <T x={216} y={a.out[1] - 8} anchor="end">v_out (pin 6)</T>
      <Wire pts={[a.top, [a.top[0], 22]]} />
      <T x={a.top[0] + 6} y={20} anchor="start">pin 7: +15 V</T>
      <Wire pts={[a.bottom, [a.bottom[0], 118]]} />
      <T x={a.bottom[0] + 6} y={124} anchor="start">pin 4: −15 V</T>
      {/* model */}
      <T x={125} y={150} bold role="muted">equivalent model</T>
      <Wire pts={[[20, 168], [50, 168]]} />
      <Wire pts={[[20, 248], [50, 248]]} />
      <Res a={[50, 168]} b={[50, 248]} role="c4" />
      <T x={58} y={212} anchor="start" role="c4" bold>r_id</T>
      <T x={14} y={162} anchor="start" size={12}>+</T>
      <T x={14} y={262} anchor="start" size={12}>−</T>
      <VSrc at={[112, 208]} r={16} plus="up" role="c1" />
      <Wire pts={[[112, 192], [112, 168], [138, 168]]} />
      <Res a={[138, 168]} b={[196, 168]} role="c2" />
      <T x={167} y={156} role="c2" bold>r_o</T>
      <Wire pts={[[196, 168], [226, 168]]} />
      <Wire pts={[[112, 224], [112, 248], [226, 248]]} />
      <Wire pts={[[50, 248], [112, 248]]} />
      <T x={130} y={212} anchor="start" role="c1" bold>A·v_d</T>
      <T x={226} y={158} anchor="end">v_out</T>
      <T x={40} y={196} anchor="end">v_d</T>
    </Frame>
  )
}

/* ─────────────────────────── f8-2: circuit and loop ─────────────────────────── */

export function NonInvCircuit() {
  const a = opampPorts([112, 104], 56, 56)
  return (
    <Frame
      w={250}
      h={220}
      maxWidth={320}
      label="Non-inverting amplifier: the source v in drives pin 3; a 49 kilohm resistor R2 runs from the output on pin 6 to pin 2, and a 1.0 kilohm resistor R1 runs from pin 2 to ground. v d is the voltage across pins 3 and 2 and v fb is the voltage across R1."
    >
      <OpAmp at={[112, 104]} w={56} h={56} role="c1" />
      <VSrc at={[34, 130]} r={12} plus="up" role="c1" />
      <Wire pts={[[34, 118], [34, a.plus[1]], a.plus]} role="c1" />
      <Wire pts={[[34, 142], [34, 170]]} />
      <Gnd at={[34, 170]} />
      <T x={50} y={134} anchor="start" role="c1" bold>v_in</T>
      <T x={62} y={a.plus[1] - 6} anchor="start" role="muted">pin 3 (+)</T>
      <Wire pts={[a.out, [200, a.out[1]]]} role="c1" />
      <Dt at={[184, a.out[1]]} r={2.8} role="c1" />
      <T x={206} y={a.out[1] + 4} anchor="start" role="c1" bold>v_out</T>
      {/* feedback divider */}
      <Wire pts={[[184, a.out[1]], [184, 40]]} role="c2" />
      <Res a={[184, 40]} b={[88, 40]} role="c2" />
      <Wire pts={[[88, 40], [88, a.minus[1]], a.minus]} role="c2" />
      <Dt at={[88, a.minus[1]]} r={2.8} role="c2" />
      <T x={136} y={28} role="c2" bold>R2 49 kΩ</T>
      <Res a={[88, a.minus[1]]} b={[88, 170]} role="c2" />
      <T x={80} y={150} anchor="end" role="c2" bold>R1 1.0 kΩ</T>
      <Gnd at={[88, 170]} />
      <T x={96} y={a.minus[1] + 22} anchor="start" role="muted" size={11}>pin 2 (−)</T>
      <T x={150} y={200} anchor="middle">v_d = v_3 − v_2; v_fb across R1</T>
    </Frame>
  )
}

export function LoopDiagram() {
  return (
    <Frame
      w={250}
      h={220}
      maxWidth={320}
      label="Feedback loop block diagram: a summing circle with v in added and the feedback voltage subtracted; its output v d enters a block A whose output is v out; v out also enters a feedback block beta whose output v fb returns to the minus input of the summing circle. The same signal path is colour one and the feedback path colour two."
    >
      <Arr from={[8, 70]} to={[36, 70]} role="c1" />
      <T x={8} y={58} anchor="start">v_in</T>
      <circle cx={48} cy={70} r={12} strokeWidth={1.8} style={{ fill: 'var(--color-paper)', stroke: col('c1') }} />
      <T x={42} y={66} bold size={13} role="c1">+</T>
      <T x={48} y={92} bold size={14} role="c2">−</T>
      <Arr from={[60, 70]} to={[100, 70]} role="c1" />
      <T x={80} y={62} role="c1">v_d</T>
      <rect x={100} y={48} width={48} height={44} rx={4} fill="none" strokeWidth={2} style={{ stroke: col('c1') }} />
      <T x={124} y={75} bold role="c1" size={14}>A</T>
      <Wire pts={[[148, 70], [226, 70]]} role="c1" />
      <Arr from={[200, 70]} to={[228, 70]} role="c1" />
      <T x={200} y={58} role="c1" bold>v_out</T>
      <Dt at={[180, 70]} r={3} role="c2" />
      <Wire pts={[[180, 70], [180, 128]]} role="c2" />
      <rect x={156} y={128} width={48} height={40} rx={4} fill="none" strokeWidth={2} style={{ stroke: col('c2') }} />
      <T x={180} y={153} bold role="c2" size={14}>β</T>
      <Wire pts={[[156, 148], [48, 148], [48, 84]]} role="c2" />
      <Arr from={[48, 110]} to={[48, 86]} role="c2" />
      <T x={110} y={140} role="c2">v_fb</T>
    </Frame>
  )
}

/* ─────────────────────────── f8-4: adder, difference amplifier, in-amp ─────────────────────────── */

export function AdderCircuit() {
  const a = opampPorts([120, 100], 52, 56)
  return (
    <Frame
      w={250}
      h={262}
      maxWidth={320}
      label="Inverting adder (Worked example 8.7): v1 equals 1.2 volts through R1 10 kilohms and v2 equals minus 3 volts through R2 39 kilohms into pin 2; R f 20 kilohms from the output to pin 2; R4 5.6 kilohms from pin 3 to ground. The node current from v1 is 120 microamperes in, 76.9 microamperes flow out toward v2, and 43.1 microamperes flow out through R f; the output is minus 0.862 volts."
    >
      <OpAmp at={[120, 100]} w={52} h={56} role="c1" />
      <Wire pts={[[112, a.plus[1]], a.plus]} />
      <Res a={[112, a.plus[1]]} b={[112, 58]} amp={4} zigs={4} />
      <GndUp at={[112, 58]} />
      <T x={112} y={36}>R4 5.6 kΩ</T>
      <Wire pts={[[70, a.minus[1]], a.minus]} />
      <Dt at={[70, a.minus[1]]} r={3} />
      <T x={88} y={a.minus[1] + 18} anchor="start" role="muted" size={12}>0 V</T>
      <Wire pts={[[70, a.minus[1]], [70, 196]]} />
      <Res a={[18, 114]} b={[70, 114]} role="c1" amp={4} zigs={4} />
      <T x={6} y={92} anchor="start" bold>v1 1.2 V</T>
      <T x={44} y={134}>10 kΩ</T>
      <Arr from={[28, 104]} to={[58, 104]} role="c1" w={1.4} head={6} />
      <Res a={[18, 162]} b={[70, 162]} role="c1" amp={4} zigs={4} />
      <Dt at={[70, 162]} r={3} />
      <T x={6} y={142} anchor="start" bold>v2 −3 V</T>
      <T x={44} y={182}>39 kΩ</T>
      <Arr from={[58, 152]} to={[28, 152]} role="c1" w={1.4} head={6} />
      <Res a={[70, 196]} b={[196, 196]} role="c2" />
      <Wire pts={[[196, 196], [196, a.out[1]], a.out]} role="c2" />
      <Dt at={[196, a.out[1]]} r={3} />
      <T x={133} y={184} role="c2" bold>R_f 20 kΩ</T>
      <Wire pts={[[196, a.out[1]], [232, a.out[1]]]} />
      <T x={218} y={a.out[1] + 18} bold>−0.862 V</T>
      <Arr from={[110, 206]} to={[140, 206]} role="c2" w={1.4} head={6} />
      <T x={125} y={226}>i1 = 120 µA in, i2 = 76.9 µA</T>
      <T x={125} y={241}>out toward v2, i_f = 43.1 µA</T>
      <T x={125} y={256}>out through R_f</T>
    </Frame>
  )
}

export function DiffAmpCircuit() {
  const a = opampPorts([120, 100], 52, 56)
  return (
    <Frame
      w={250}
      h={262}
      maxWidth={320}
      label="Difference amplifier (Worked example 8.8): v1 through R1 10 kilohms to pin 2 with R f 100 kilohms feedback; v2 through R2 10 kilohms to pin 3 with R3 100 kilohms from pin 3 to ground. When R3 over R2 equals R f over R1 the output is R f over R1 times v2 minus v1; with v1 2.000 volts and v2 2.010 volts the output is 0.100 volts."
    >
      <OpAmp at={[120, 100]} w={52} h={56} role="c1" />
      <Res a={[26, a.plus[1]]} b={[112, a.plus[1]]} role="c2" amp={4} zigs={4} />
      <T x={6} y={a.plus[1] + 4} anchor="start" bold>v2</T>
      <T x={68} y={a.plus[1] - 10}>R2 10 kΩ</T>
      <Wire pts={[[112, a.plus[1]], a.plus]} />
      <Dt at={[112, a.plus[1]]} r={3} />
      <Res a={[112, a.plus[1]]} b={[112, 58]} role="c2" amp={4} zigs={4} />
      <GndUp at={[112, 58]} />
      <T x={112} y={36}>R3 100 kΩ</T>
      <Res a={[26, a.minus[1]]} b={[78, a.minus[1]]} role="c2" amp={4} zigs={4} />
      <T x={6} y={a.minus[1] + 4} anchor="start" bold>v1</T>
      <T x={54} y={a.minus[1] + 22}>10 kΩ</T>
      <Wire pts={[[78, a.minus[1]], a.minus]} />
      <Dt at={[96, a.minus[1]]} r={3} />
      <Wire pts={[[96, a.minus[1]], [96, 162]]} role="c2" />
      <Res a={[96, 162]} b={[196, 162]} role="c2" />
      <T x={146} y={182} role="c2" bold>R_f 100 kΩ</T>
      <Wire pts={[[196, 162], [196, a.out[1]], a.out]} role="c2" />
      <Dt at={[196, a.out[1]]} r={3} />
      <Wire pts={[[196, a.out[1]], [232, a.out[1]]]} />
      <T x={216} y={a.out[1] - 8}>v_out</T>
      <T x={125} y={212} bold>v_out = (R_f/R_1)(v_2 − v_1)</T>
      <T x={125} y={228}>when R_3/R_2 = R_f/R_1 (= 10)</T>
      <T x={125} y={246}>2.010 − 2.000 V → 0.100 V</T>
    </Frame>
  )
}

export function InAmpCircuit() {
  const u1 = opampPorts([60, 64], 44, 56)
  const u2y = 206
  const u3 = opampPorts([178, 134], 44, 56)
  return (
    <Frame
      w={250}
      h={338}
      maxWidth={320}
      label="Three-op-amp instrumentation amplifier (Exercise 12 values): U1 and U2 are non-inverting with inputs v1 2.000 volts and v2 2.010 volts; R G 820 ohms joins their inverting inputs and R 20 kilohms joins each output to its own inverting input; U3 is a difference stage with R3 10 kilohms and R4 20 kilohms. The current 12.2 microamperes flows through R G and both R; v o1 is 1.756 volts, v o2 is 2.254 volts and v out is 0.996 volts."
    >
      <OpAmp at={[60, 64]} w={44} h={56} role="c1" />
      <OpAmpFlip at={[60, u2y]} w={44} h={56} role="c1" />
      <Wire pts={[[4, u1.plus[1]], u1.plus]} />
      <T x={4} y={u1.plus[1] - 6} anchor="start" bold>v1 2.000 V</T>
      <Wire pts={[[4, u2y + 14], [60, u2y + 14]]} />
      <T x={4} y={u2y + 30} anchor="start" bold>v2 2.010 V</T>
      {/* node bus between the inverting inputs with R_G */}
      <Wire pts={[[46, u1.minus[1]], u1.minus]} />
      <Wire pts={[[46, u2y - 14], [60, u2y - 14]]} />
      <Wire pts={[[46, u1.minus[1]], [46, 110]]} />
      <Res a={[46, 110]} b={[46, 160]} role="c3" w={2.4} />
      <Wire pts={[[46, 160], [46, u2y - 14]]} />
      <T x={54} y={139} anchor="start" role="c3" bold>R_G 820 Ω</T>
      <Dt at={[46, u1.minus[1]]} r={3} />
      <Dt at={[46, u2y - 14]} r={3} />
      {/* feedback resistors R */}
      <Wire pts={[u1.out, [118, u1.out[1]], [118, 90]]} />
      <Res a={[118, 90]} b={[46, 90]} role="c2" amp={4} zigs={4} />
      <Dt at={[46, 90]} r={3} />
      <T x={82} y={80} role="c2">R 20 kΩ</T>
      <Wire pts={[[104, u2y], [118, u2y], [118, 182]]} />
      <Res a={[118, 182]} b={[46, 182]} role="c2" amp={4} zigs={4} />
      <Dt at={[46, 182]} r={3} />
      <T x={82} y={198} role="c2">R 20 kΩ</T>
      {/* difference stage U3 */}
      <OpAmp at={[178, 134]} w={44} h={56} role="c1" />
      <Wire pts={[[118, u1.out[1]], [130, u1.out[1]], [130, u3.minus[1]]]} />
      <Res a={[130, u3.minus[1]]} b={[166, u3.minus[1]]} amp={4} zigs={4} />
      <Wire pts={[[166, u3.minus[1]], u3.minus]} />
      <Wire pts={[[118, u2y], [142, u2y], [142, u3.plus[1]]]} />
      <Res a={[142, u3.plus[1]]} b={[166, u3.plus[1]]} amp={4} zigs={4} />
      <Wire pts={[[166, u3.plus[1]], u3.plus]} />
      <T x={152} y={u3.plus[1] - 10} size={12}>R3</T>
      <T x={150} y={u3.minus[1] + 18} size={12}>R3</T>
      <Wire pts={[u3.out, [240, u3.out[1]]]} />
      <Dt at={[232, u3.out[1]]} r={3} />
      <Wire pts={[[232, u3.out[1]], [232, 172]]} />
      <Res a={[232, 172]} b={[196, 172]} role="c2" amp={4} zigs={4} />
      <Wire pts={[[196, 172], [166, 172], [166, u3.minus[1]]]} />
      <Dt at={[166, u3.minus[1]]} r={3} />
      <T x={214} y={188} size={12}>R4</T>
      <Wire pts={[[166, u3.plus[1]], [166, 104]]} />
      <Dt at={[166, u3.plus[1]]} r={3} />
      <Res a={[166, 104]} b={[166, 76]} amp={4} zigs={4} />
      <GndUp at={[166, 76]} />
      <T x={180} y={66} anchor="start" size={12}>R4</T>
      <T x={242} y={u3.out[1] - 8} anchor="end">v_out</T>
      <T x={125} y={246} bold>i = 12.2 µA through R_G and both R</T>
      <T x={125} y={262}>v_o1 = 1.756 V, v_o2 = 2.254 V</T>
      <T x={125} y={278}>v_out = (R4/R3)(v_o2 − v_o1) = 0.996 V</T>
      <T x={125} y={294}>first stage gain 1 + 2R/R_G = 49.8</T>
      <T x={125} y={330} role="muted" size={12}>R3 = 10 kΩ, R4 = 20 kΩ</T>
    </Frame>
  )
}

/* ─────────────────────────── f8-5: single-supply inverting amplifier ─────────────────────────── */

export function SingleSupplyCircuit() {
  const a = opampPorts([112, 112], 56, 56)
  const wave = (cy: number, x0: number, amp: number, w: number): string => {
    const pts: string[] = []
    for (let k = 0; k <= 40; k++) pts.push(`${(x0 + (w * k) / 40).toFixed(1)},${(cy - amp * Math.sin((2 * Math.PI * 2 * k) / 40)).toFixed(1)}`)
    return pts.join(' ')
  }
  return (
    <Frame
      w={250}
      h={330}
      maxWidth={320}
      label="Single-supply AC-coupled inverting amplifier on 12 volts (Worked example 8.11): the source goes through C in 1 microfarad and R in 10 kilohms to pin 2; R f 100 kilohms from pin 6 to pin 2; pin 3 is held at 6 volts by a 100 kilohm and 100 kilohm divider across 12 volts with a bypass capacitor; pin 4 is at ground; the output goes through C out 4.7 microfarads to a 10 kilohm load. DC levels: pins 3, 2 and 6 at 6 volts, the load at 0 volts, the source side of C in at 0 volts."
    >
      <OpAmp at={[112, 112]} w={56} h={56} role="c1" />
      {/* divider to pin 3 */}
      <Wire pts={[[48, 12], [72, 12]]} />
      <T x={78} y={16} anchor="start">+12 V</T>
      <Res a={[58, 12]} b={[58, 42]} amp={4} zigs={4} />
      <Wire pts={[[58, 42], [58, 56]]} />
      <Dt at={[58, 56]} r={3} />
      <Res a={[58, 56]} b={[58, 86]} amp={4} zigs={4} />
      <Gnd at={[58, 86]} />
      <T x={50} y={32} anchor="end" size={11}>100 kΩ</T>
      <T x={50} y={76} anchor="end" size={11}>100 kΩ</T>
      <Wire pts={[[58, 56], [100, 56], [100, a.plus[1]], a.plus]} />
      <Dt at={[84, 56]} r={3} />
      <Cap a={[84, 56]} b={[84, 90]} role="c4" />
      <Gnd at={[84, 90]} />
      <T x={92} y={48} anchor="start" size={11} role="muted">pin 3: 6 V</T>
      {/* input */}
      <Wire pts={[[6, a.minus[1]], [14, a.minus[1]]]} />
      <Cap a={[14, a.minus[1]]} b={[44, a.minus[1]]} role="c1" size={8} />
      <T x={29} y={a.minus[1] - 14}>1 µF</T>
      <Res a={[44, a.minus[1]]} b={[94, a.minus[1]]} role="c1" amp={4} zigs={4} />
      <T x={69} y={a.minus[1] + 20}>10 kΩ</T>
      <Wire pts={[[94, a.minus[1]], a.minus]} />
      <Dt at={[100, a.minus[1]]} r={3} />
      <T x={6} y={a.minus[1] + 20} anchor="start" size={11}>vin 0 V</T>
      <T x={100} y={a.minus[1] + 34} anchor="middle" size={11} role="muted">pin 2: 6 V</T>
      {/* feedback */}
      <Wire pts={[[100, a.minus[1]], [100, 176]]} role="c2" />
      <Res a={[100, 176]} b={[184, 176]} role="c2" />
      <Wire pts={[[184, 176], [184, a.out[1]], a.out]} role="c2" />
      <T x={142} y={194} role="c2" bold>R_f 100 kΩ</T>
      {/* output */}
      <Dt at={[184, a.out[1]]} r={3} />
      <Wire pts={[[184, a.out[1]], [190, a.out[1]]]} />
      <Cap a={[190, a.out[1]]} b={[220, a.out[1]]} role="c3" size={8} />
      <T x={205} y={a.out[1] - 14}>4.7 µF</T>
      <Wire pts={[[220, a.out[1]], [238, a.out[1]], [238, 128]]} />
      <Res a={[238, 128]} b={[238, 172]} amp={4} zigs={4} />
      <Gnd at={[238, 172]} />
      <T x={230} y={150} anchor="end" size={11}>10 kΩ</T>
      <T x={184} y={a.out[1] + 18} anchor="middle" size={11} role="muted">pin 6: 6 V</T>
      <T x={238} y={208} anchor="end" size={11}>load 0 V</T>
      {/* waveform insets */}
      <T x={64} y={222} bold size={12}>at pin 6</T>
      <polyline points={wave(252, 16, 16, 96)} fill="none" strokeWidth={2} style={{ stroke: col('c1') }} />
      <line x1={16} x2={112} y1={252} y2={252} strokeWidth={1} strokeDasharray="3 3" style={{ stroke: col('muted') }} />
      <T x={64} y={284} size={11}>6 V DC, ±4 V sine</T>
      <T x={178} y={222} bold size={12}>after C_out</T>
      <polyline points={wave(252, 130, 16, 96)} fill="none" strokeWidth={2} style={{ stroke: col('c3') }} />
      <line x1={130} x2={226} y1={252} y2={252} strokeWidth={1} strokeDasharray="3 3" style={{ stroke: col('muted') }} />
      <T x={178} y={284} size={11}>0 V DC, ±4 V sine</T>
      <T x={125} y={312} role="muted" size={11}>pin 4 at ground (single supply)</T>
    </Frame>
  )
}

/* ─────────────────────────── i8-1: configuration thumbnail ─────────────────────────── */

export function LoopThumb({ config, r1, r2 }: { config: 'noninv' | 'inv'; r1: string; r2: string }) {
  const inv = config === 'inv'
  const a = opampPorts([90, 66], 44, 48)
  return (
    <Frame
      w={200}
      h={128}
      maxWidth={260}
      label={`Selected configuration: ${inv ? 'inverting amplifier, the input through R1 to the inverting input, R2 as feedback' : 'non-inverting amplifier, the input at the non-inverting input, R2 feedback to the inverting input and R1 to ground'}. R1 is ${r1} and R2 is ${r2}.`}
    >
      <OpAmp at={[90, 66]} w={44} h={48} role="c1" />
      {inv ? (
        <g>
          <Wire pts={[[4, a.minus[1]], [20, a.minus[1]]]} />
          <Res a={[20, a.minus[1]]} b={[76, a.minus[1]]} role="c2" amp={4} zigs={4} />
          <Wire pts={[[76, a.minus[1]], a.minus]} />
          <T x={48} y={a.minus[1] + 20} role="c2" size={11}>{`R1 ${r1}`}</T>
          <T x={4} y={a.minus[1] - 8} anchor="start" size={11}>vin</T>
          <Wire pts={[[76, a.minus[1]], [76, 108], [160, 108], [160, a.out[1]], a.out]} role="c2" />
          <T x={118} y={124} role="c2" size={11}>{`R2 ${r2}`}</T>
          <Wire pts={[a.plus, [78, a.plus[1]], [78, 34]]} />
          <GndUp at={[78, 34]} />
        </g>
      ) : (
        <g>
          <Wire pts={[[4, a.plus[1]], a.plus]} />
          <T x={4} y={a.plus[1] - 8} anchor="start" size={11}>vin</T>
          <Wire pts={[a.minus, [72, a.minus[1]], [72, 108], [160, 108], [160, a.out[1]], a.out]} role="c2" />
          <T x={116} y={124} role="c2" size={11}>{`R2 ${r2}`}</T>
          <Dt at={[72, a.minus[1]]} r={2.6} role="c2" />
          <Res a={[72, a.minus[1]]} b={[72, 100]} role="c2" amp={3} zigs={3} />
          <T x={64} y={a.minus[1] + 22} anchor="end" role="c2" size={11}>{`R1 ${r1}`}</T>
          <Gnd at={[72, 100]} />
        </g>
      )}
      <Wire pts={[a.out, [196, a.out[1]]]} role="c1" />
      <T x={186} y={a.out[1] - 8} anchor="end" size={11}>vout</T>
    </Frame>
  )
}
