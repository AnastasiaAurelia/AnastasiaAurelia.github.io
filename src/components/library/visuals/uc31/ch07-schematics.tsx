import type { ReactNode } from 'react'
import { Arr, Dt, Frame, Gnd, Res, T, VSrc, Wire, col, type Pt, type Role } from './shared'
import { Bjt, bjtPorts } from './bjt-symbols'

/** Schematic panels of UC31 chapter 7 (each a fixed viewBox at most 260 wide, so 12-unit text renders at >= 11 px). */

/** Mirrors its children about the vertical line x = cx. */
function Mirror({ cx, children }: { cx: number; children: ReactNode }) {
  return <g transform={`translate(${2 * cx} 0) scale(-1 1)`}>{children}</g>
}

/* ─────────────────────────── f7-1: the long-tailed pair ─────────────────────────── */

export function PairCircuit() {
  const q = bjtPorts([62, 100], 30)
  return (
    <Frame w={260} h={268} maxWidth={320} label="Long-tailed pair: two NPN transistors Q1 and Q2 with emitters joined at node X through optional 470 ohm emitter resistors, a tail element R x from node X to minus 15 volts, 12 kilohm collector loads to plus 15 volts, each base driven through 10 kilohms, and the output V OUT between the two collectors.">
      <Wire pts={[[90, 14], [170, 14]]} />
      <T x={130} y={10}>+15 V</T>
      <Res a={[90, 14]} b={[90, 70]} />
      <Res a={[170, 14]} b={[170, 70]} />
      <T x={84} y={46} anchor="end">12 kΩ</T>
      <T x={176} y={46} anchor="start">12 kΩ</T>
      <Bjt at={[62, 100]} role="c1" />
      <Mirror cx={130}>
        <Bjt at={[62, 100]} role="c2" />
      </Mirror>
      <T x={62} y={78} role="c1" bold>Q1</T>
      <T x={198} y={78} role="c2" bold>Q2</T>
      {/* base resistors and inputs */}
      <Res a={[4, 100]} b={[q.b[0], 100]} amp={4} zigs={4} />
      <Res a={[256, 100]} b={[228, 100]} amp={4} zigs={4} />
      <T x={18} y={88}>10 kΩ</T>
      <T x={242} y={88}>10 kΩ</T>
      <T x={4} y={118} anchor="start">v_in+</T>
      <T x={256} y={118} anchor="end">v_in−</T>
      {/* output between collectors */}
      <Dt at={[90, 70]} r={2.6} />
      <Dt at={[170, 70]} r={2.6} />
      <Arr from={[130, 92]} to={[98, 92]} role="c3" head={6} w={1.4} />
      <Arr from={[130, 92]} to={[162, 92]} role="c3" head={6} w={1.4} />
      <T x={130} y={82} role="c3" bold>V_OUT</T>
      {/* emitters, optional R_E, node X and the tail */}
      <Res a={[90, 130]} b={[90, 166]} amp={4} zigs={4} />
      <Res a={[170, 130]} b={[170, 166]} amp={4} zigs={4} />
      <T x={84} y={152} anchor="end">R_E</T>
      <T x={176} y={152} anchor="start">R_E</T>
      <T x={130} y={150} role="muted">optional</T>
      <Wire pts={[[90, 166], [170, 166]]} />
      <Dt at={[130, 166]} r={3} />
      <T x={120} y={182} anchor="end">X</T>
      <Res a={[130, 166]} b={[130, 226]} role="c4" />
      <T x={138} y={202} anchor="start" role="c4" bold>R_x (tail)</T>
      <Wire pts={[[100, 230], [160, 230]]} />
      <Wire pts={[[130, 226], [130, 230]]} />
      <T x={130} y={248}>−15 V</T>
    </Frame>
  )
}

/* ─────────────────────────── f7-2: half-circuits ─────────────────────────── */

export function HalfCircuit({ mode }: { mode: 'diff' | 'cm' }) {
  const diff = mode === 'diff'
  const q = bjtPorts([92, 100], 30)
  return (
    <Frame
      w={250}
      h={266}
      maxWidth={320}
      label={
        diff
          ? 'Differential half-circuit: one NPN transistor with a 12 kilohm collector load to plus 15 volts, the base driven by v d over 2, and the emitter through 470 ohms to ground, which is a virtual ground at node X. Gain A d equals minus R C over two times r e plus R E, minus 11.42, with r e 55.4 ohms.'
          : 'Common-mode half-circuit: the same transistor with the base driven by v cm and the emitter through 470 ohms in series with 2 R x, 30 kilohms, to the supply. Gain A cm equals minus R C over r e plus R E plus 2 R x, minus 0.3931.'
      }
    >
      <Wire pts={[[100, 14], [150, 14]]} />
      <T x={125} y={10}>+15 V</T>
      <Res a={[120, 14]} b={[120, 70]} />
      <T x={128} y={46} anchor="start">R_C 12 kΩ</T>
      <Bjt at={[92, 100]} role="c1" />
      <Wire pts={[q.b, [34, 100], [34, 106]]} />
      <VSrc at={[34, 118]} r={12} plus="up" role="c2" />
      <Wire pts={[[34, 130], [34, 146]]} />
      <Gnd at={[34, 146]} />
      <T x={50} y={126} anchor="start" role="c2" bold>{diff ? 'vd/2' : 'v_cm'}</T>
      <Res a={[120, 130]} b={[120, 162]} amp={4} zigs={4} />
      <T x={128} y={150} anchor="start">R_E 470 Ω</T>
      {diff ? (
        <g>
          <Gnd at={[120, 162]} />
          <T x={125} y={198}>virtual ground</T>
          <T x={125} y={212}>(node X)</T>
          <T x={125} y={238} bold>A_d = −R_C / (2(r_e + R_E))</T>
          <T x={125} y={254} bold>= −11.42 (r_e = 55.4 Ω)</T>
        </g>
      ) : (
        <g>
          <Res a={[120, 162]} b={[120, 206]} role="c3" w={2.6} />
          <T x={128} y={190} anchor="start" role="c3" bold>2R_x 30 kΩ</T>
          <Wire pts={[[100, 210], [140, 210]]} />
          <Wire pts={[[120, 206], [120, 210]]} />
          <T x={120} y={224}>−15 V</T>
          <T x={125} y={244} bold>A_cm = −R_C / (r_e + R_E + 2R_x)</T>
          <T x={125} y={260} bold>= −0.3931</T>
        </g>
      )}
    </Frame>
  )
}

/* ─────────────────────────── f7-3: current mirror ─────────────────────────── */

export function MirrorCircuit() {
  const ox = 22
  return (
    <Frame
      w={260}
      h={320}
      maxWidth={340}
      label="Current mirror: a diode-connected transistor Q3 with its collector tied to its base is fed from ground through 15 kilohms, so the reference current is 0.953 milliamperes. Transistor Q4 has its base tied to Q3 and its emitter on minus 15 volts, and its collector is the tail node of the differential pair. Two small base-current arrows take a little current from the reference branch, so the output is 0.944 milliamperes, or 1.069 milliamperes with the Early effect at 100 volts."
    >
      <Wire pts={[[ox + 20, 22], [ox + 100, 22]]} />
      <T x={ox + 110} y={26} anchor="start" role="muted">0 V</T>
      <Res a={[ox + 60, 22]} b={[ox + 60, 74]} />
      <T x={ox + 68} y={52} anchor="start">15 kΩ</T>
      <Arr from={[ox + 44, 32]} to={[ox + 44, 66]} role="ink" head={6} w={1.4} />
      <T x={ox + 68} y={92} anchor="start">I_ref = 0.953 mA</T>
      <Wire pts={[[ox + 60, 74], [ox + 60, 100]]} />
      {/* Q3, diode-connected: collector tied to base */}
      <Bjt at={[ox + 32, 130]} lead={22} role="c1" />
      <Wire pts={[[ox + 10, 130], [ox + 10, 100], [ox + 60, 100]]} />
      <Dt at={[ox + 60, 100]} r={2.8} />
      <T x={ox + 68} y={136} anchor="start" role="c1" bold>Q3</T>
      {/* base bus to Q4 */}
      <Wire pts={[[ox + 60, 100], [ox + 128, 100], [ox + 128, 130]]} />
      <Bjt at={[ox + 150, 130]} lead={22} role="c2" />
      <T x={ox + 186} y={136} anchor="start" role="c2" bold>Q4</T>
      <Arr from={[ox + 10, 108]} to={[ox + 10, 124]} role="c3" head={5} w={1.2} />
      <Arr from={[ox + 128, 108]} to={[ox + 128, 124]} role="c3" head={5} w={1.2} />
      <T x={ox + 4} y={116} anchor="end" role="c3">I_B</T>
      {/* Q4 collector to the pair's tail node */}
      <Wire pts={[[ox + 178, 100], [ox + 178, 44]]} />
      <Arr from={[ox + 178, 86]} to={[ox + 178, 54]} role="c2" head={6} w={1.6} />
      <T x={ox + 170} y={76} anchor="end">I_out</T>
      <T x={ox + 178} y={36}>tail node X</T>
      <T x={ox + 178} y={24}>of the pair</T>
      {/* emitters to −15 V */}
      <Wire pts={[[ox + 60, 160], [ox + 60, 216], [ox + 178, 216], [ox + 178, 160]]} />
      <Dt at={[ox + 118, 216]} r={2.8} />
      <T x={ox + 118} y={234}>−15 V</T>
      <T x={125} y={258}>I_out = I_ref / (1 + 2/200) = 0.944 mA</T>
      <T x={125} y={276}>Early effect: × 1.133, so</T>
      <T x={125} y={292}>I_out = 1.069 mA at V_A = 100 V</T>
      <T x={125} y={310} role="muted">V_CE3 = 0.7 V, V_CE4 ≈ 14 V</T>
    </Frame>
  )
}

/* ─────────────────────────── f7-5: complementary emitter follower ─────────────────────────── */

export type Follow = 'both' | 'pos' | 'neg'

export function FollowerCircuit({ mode }: { mode: Follow }) {
  const r1: Role = mode === 'neg' ? 'muted' : 'c1'
  const r2: Role = mode === 'pos' ? 'muted' : 'c2'
  const label =
    mode === 'both'
      ? 'Complementary emitter follower: NPN Q1 with its collector on plus 12 volts and PNP Q2 with its collector on minus 12 volts, bases joined to v in, emitters joined through 5.6 ohm resistors to the output node, and a 100 ohm load to ground.'
      : mode === 'pos'
        ? 'Input positive: the NPN Q1 conducts, current flows from plus 12 volts through Q1 and its 5.6 ohm resistor into the 100 ohm load and down to ground; the PNP Q2 is off.'
        : 'Input negative: the PNP Q2 conducts, current flows from ground up through the load and through its 5.6 ohm resistor and Q2 to minus 12 volts; the NPN Q1 is off.'
  return (
    <Frame w={240} h={272} maxWidth={300} label={label}>
      <Wire pts={[[90, 12], [130, 12]]} />
      <T x={146} y={16} anchor="start">+12 V</T>
      <Wire pts={[[108, 12], [108, 34]]} />
      <Bjt at={[80, 64]} role={r1} />
      <Bjt at={[80, 184]} kind="pnp" flip role={r2} />
      <Wire pts={[[50, 64], [50, 184]]} />
      <Wire pts={[[18, 124], [50, 124]]} />
      <Dt at={[50, 124]} r={2.8} />
      <T x={18} y={112} anchor="start">v_in</T>
      <T x={40} y={52} anchor="end" role={r1} bold>Q1</T>
      <T x={40} y={204} anchor="end" role={r2} bold>Q2</T>
      <Res a={[108, 94]} b={[108, 124]} amp={4} zigs={4} />
      <Res a={[108, 136]} b={[108, 154]} amp={3} zigs={3} />
      <Wire pts={[[108, 124], [108, 136]]} />
      <T x={116} y={112} anchor="start">5.6 Ω</T>
      <T x={116} y={150} anchor="start">5.6 Ω</T>
      <Wire pts={[[108, 130], [170, 130]]} />
      <Dt at={[108, 130]} r={2.8} />
      <Res a={[170, 130]} b={[170, 190]} />
      <T x={178} y={162} anchor="start">R_L</T>
      <T x={178} y={176} anchor="start">100 Ω</T>
      <Gnd at={[170, 190]} />
      <T x={200} y={124} anchor="middle">v_out</T>
      <Wire pts={[[108, 214], [108, 240]]} />
      <Wire pts={[[90, 240], [130, 240]]} />
      <T x={146} y={244} anchor="start">−12 V</T>
      {mode === 'pos' ? (
        <g>
          <Wire pts={[[108, 12], [108, 34]]} role="c1" w={3.2} />
          <Wire pts={[[108, 94], [108, 124], [108, 130], [170, 130], [170, 190]]} role="c1" w={3.2} />
          <Arr from={[170, 140]} to={[170, 172]} role="c1" head={8} w={3} />
          <T x={200} y={160} anchor="middle" role="c1" bold>iL</T>
        </g>
      ) : null}
      {mode === 'neg' ? (
        <g>
          <Wire pts={[[108, 214], [108, 240]]} role="c2" w={3.2} />
          <Wire pts={[[170, 190], [170, 130], [108, 130], [108, 154]]} role="c2" w={3.2} />
          <Arr from={[170, 178]} to={[170, 146]} role="c2" head={8} w={3} />
          <T x={200} y={160} anchor="middle" role="c2" bold>iL</T>
        </g>
      ) : null}
    </Frame>
  )
}

/* ─────────────────────────── f7-8: block schematic of the Lab 5 amplifier ─────────────────────────── */

const BX = 8
const BW = 152
const BC = BX + BW / 2

function Block({ y, h, lines, role }: { y: number; h: number; lines: string[]; role: Role }) {
  return (
    <g>
      <rect x={BX} y={y} width={BW} height={h} rx={5} fill="none" strokeWidth={2} style={{ stroke: col(role) }} />
      <T x={BC} y={y + 18} bold role={role}>{lines[0]}</T>
      {lines.slice(1).map((l, k) => (
        <T key={k} x={BC} y={y + 34 + 15 * k}>{l}</T>
      ))}
    </g>
  )
}

export function Lab5Blocks() {
  const down = (y0: number, y1: number): ReactNode => <Arr from={[BC, y0]} to={[BC, y1]} role="ink" head={7} w={1.8} />
  return (
    <Frame
      w={250}
      h={440}
      maxWidth={320}
      label="Block schematic of the Lab 5 audio power amplifier: input through a 1 microfarad coupling capacitor and a 47 kilohm bias resistor to a non-inverting op-amp with 9.1 kilohms feedback and 1.0 kilohm to ground, gain 10.1; the op-amp output drives a bias network of two 4.7 kilohm resistors and two 1N914 diodes and then a complementary output stage of an NPN and a PNP with 5.6 ohm emitter resistors into a 100 ohm load. A dashed feedback path returns from the output node after the emitter resistors to the inverting input."
    >
      <T x={BC} y={14}>v_in</T>
      {down(20, 40)}
      <Block y={42} h={56} lines={['Input coupling', 'C_in 1 µF, R_in 47 kΩ', 'f_L = 3.39 Hz']} role="ink" />
      {down(98, 120)}
      <Block y={122} h={70} lines={['Op-amp, non-inverting', 'R_F 9.1 kΩ, R_1 1.0 kΩ', 'G = 10.1 (20.09 dB)', 'GBW ≥ 253 kHz']} role="c1" />
      {down(192, 214)}
      <Block y={216} h={56} lines={['Bias network', 'R_B1 = R_B2 = 4.7 kΩ', 'D1, D2 (1N914)']} role="c2" />
      {down(272, 294)}
      <Block y={296} h={70} lines={['Output stage', 'NPN Q1 + PNP Q2', 'R_E = 5.6 Ω each', 'I_q 1 to 10 mA']} role="c2" />
      {down(366, 386)}
      <Block y={388} h={42} lines={['Load R_L = 100 Ω', '18 Vpp (9 V, 90 mA)']} role="ink" />
      <Wire pts={[[BX + BW, 372], [236, 372], [236, 157], [BX + BW + 2, 157]]} role="c3" w={2} dashed />
      <Arr from={[BX + BW + 16, 157]} to={[BX + BW + 1, 157]} role="c3" head={7} w={2} />
      <T x={230} y={250} anchor="end" role="c3" bold>feedback</T>
      <T x={230} y={266} anchor="end" role="c3">from the</T>
      <T x={230} y={282} anchor="end" role="c3">output node</T>
    </Frame>
  )
}

/* ─────────────────────────── f7-9: Darlington and Sziklai pairs ─────────────────────────── */

export function Compound({ kind }: { kind: 'darlington' | 'sziklai' }) {
  const dar = kind === 'darlington'
  return (
    <Frame
      w={240}
      h={276}
      maxWidth={300}
      label={
        dar
          ? 'Darlington pair: NPN driver Q a with its emitter connected to the base of NPN power device Q b and collectors joined. A thick line traces the input path through two base-emitter junctions, about 1.3 volts.'
          : 'Sziklai complementary feedback pair: NPN driver Q a whose collector connects to the base of PNP power device Q b, and Q b collector connected to Q a emitter; the composite acts as an NPN with its collector at the emitter of Q b. A thick line traces the input path through one junction, about 0.65 volts.'
      }
    >
      <T x={120} y={14} bold>{dar ? 'Darlington' : 'Sziklai (complementary feedback)'}</T>
      {dar ? (
        <g>
          <Wire pts={[[88, 70], [88, 50], [146, 50], [146, 100]]} />
          <Wire pts={[[146, 50], [146, 30]]} />
          <Dt at={[146, 50]} r={2.8} />
          <Bjt at={[60, 100]} role="c1" />
          <Bjt at={[118, 130]} role="c2" />
          <Wire pts={[[146, 160], [146, 196]]} />
          <Wire pts={[[20, 100], [60, 100], [60, 107], [88, 121], [88, 130], [118, 130], [118, 137], [146, 151], [146, 160]]} role="c3" w={4} />
          <T x={154} y={34} anchor="start">C</T>
          <T x={154} y={196} anchor="start">E</T>
          <T x={16} y={118} anchor="start">B</T>
          <T x={56} y={84} anchor="end" role="c1" bold>Q_a</T>
          <T x={156} y={134} anchor="start" role="c2" bold>Q_b</T>
        </g>
      ) : (
        <g>
          <Bjt at={[60, 100]} role="c1" />
          <Bjt at={[118, 70]} kind="pnp" flip role="c2" />
          <Wire pts={[[146, 40], [146, 30]]} />
          <Wire pts={[[146, 100], [146, 130], [88, 130]]} />
          <Dt at={[88, 130]} r={2.8} />
          <Wire pts={[[88, 130], [88, 196]]} />
          <Wire pts={[[20, 100], [60, 100], [60, 107], [88, 121], [88, 130]]} role="c3" w={4} />
          <T x={154} y={34} anchor="start">C</T>
          <T x={96} y={196} anchor="start">E</T>
          <T x={16} y={118} anchor="start">B</T>
          <T x={56} y={84} anchor="end" role="c1" bold>Q_a</T>
          <T x={156} y={66} anchor="start" role="c2" bold>Q_b</T>
        </g>
      )}
      <T x={120} y={222} anchor="middle" bold>{dar ? 'V_BE(total) ≈ 1.3 V (two junctions)' : 'V_BE(total) ≈ 0.65 V (one junction)'}</T>
      <T x={120} y={240} anchor="middle">{dar ? 'I_C = (β1 + β2 + β1β2) I_B' : 'composite β ≈ β1 β2 (+ β1 + β2)'}</T>
      <T x={120} y={258} anchor="middle" role="muted">β1 = 100, β2 = 40, β_total = 4140</T>
    </Frame>
  )
}

export type { Pt }
