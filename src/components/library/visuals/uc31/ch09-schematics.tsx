import { Arr, Cap, Dt, Frame, Gnd, OpAmp, Res, T, Wire, opampPorts } from './shared'
import { Bjt } from './bjt-symbols'
import { GndUp } from './ch08-schematics'

/** Schematic panels of UC31 chapter 9 (fixed viewBoxes at most 250 wide). */

/** Lossy integrator (R_f ∥ C feedback) or practical differentiator (series C and R_in, R_f feedback). */
export function RcOpAmp({ kind }: { kind: 'integrator' | 'differentiator' }) {
  const int = kind === 'integrator'
  const a = opampPorts([130, 76], 52, 56)
  return (
    <Frame
      w={250}
      h={int ? 176 : 152}
      maxWidth={320}
      label={
        int
          ? 'Lossy integrator: the input goes through R in 330 ohms to the inverting input; the feedback is R f 3300 ohms in parallel with C 100 nanofarads; R3 300 ohms joins the non-inverting input to ground.'
          : 'Practical differentiator: the input goes through C 10 nanofarads in series with R in 1000 ohms to the inverting input; R f 12000 ohms is the feedback; R3 12000 ohms joins the non-inverting input to ground.'
      }
    >
      <OpAmp at={[130, 76]} w={52} h={56} role="c1" />
      <Wire pts={[a.plus, [114, a.plus[1]]]} />
      <Res a={[114, a.plus[1]]} b={[114, 34]} amp={4} zigs={4} />
      <GndUp at={[114, 34]} />
      <T x={122} y={34} anchor="start">R3 {int ? '300 Ω' : '12 kΩ'}</T>
      <T x={4} y={a.minus[1] + (int ? -8 : 18)} anchor="start" size={12}>vin</T>
      {int ? (
        <g>
          <Res a={[26, a.minus[1]]} b={[78, a.minus[1]]} role="c2" amp={4} zigs={4} />
          <T x={52} y={a.minus[1] + 20}>Rin 330 Ω</T>
        </g>
      ) : (
        <g>
          <Cap a={[24, a.minus[1]]} b={[52, a.minus[1]]} role="c2" size={8} />
          <Res a={[52, a.minus[1]]} b={[100, a.minus[1]]} role="c2" amp={4} zigs={4} />
          <T x={38} y={a.minus[1] - 14} role="c2">C 10 nF</T>
          <T x={78} y={a.minus[1] + 20}>Rin 1 kΩ</T>
        </g>
      )}
      <Wire pts={[[int ? 78 : 100, a.minus[1]], a.minus]} />
      <Dt at={[int ? 88 : 108, a.minus[1]]} r={3} />
      {/* feedback below */}
      {int ? (
        <g>
          <Wire pts={[[88, a.minus[1]], [88, 150]]} />
          <Res a={[88, 116]} b={[204, 116]} role="c3" />
          <Cap a={[88, 150]} b={[204, 150]} role="c3" size={8} />
          <Wire pts={[[204, a.out[1]], [204, 150]]} />
          <T x={146} y={104} role="c3" bold>Rf 3300 Ω</T>
          <T x={146} y={172} role="c3" bold>C 100 nF</T>
          <Dt at={[204, 116]} r={3} />
          <Dt at={[88, 116]} r={3} />
        </g>
      ) : (
        <g>
          <Wire pts={[[108, a.minus[1]], [108, 116]]} />
          <Res a={[108, 116]} b={[204, 116]} role="c3" />
          <Wire pts={[[204, 116], [204, a.out[1]]]} />
          <T x={156} y={106} role="c3" bold>Rf 12 kΩ</T>
        </g>
      )}
      <Wire pts={[a.out, [204, a.out[1]], [232, a.out[1]]]} />
      <Dt at={[204, a.out[1]]} r={3} />
      <T x={230} y={a.out[1] - 8} anchor="end">vout</T>
    </Frame>
  )
}

/** Voltage-controlled current source (f9-5). */
export function CurrentSourceCircuit() {
  const a = opampPorts([104, 104], 52, 56)
  return (
    <Frame
      w={250}
      h={286}
      maxWidth={320}
      label="Voltage-controlled current source: a divider R1 and R2 from plus 15 volts to ground sets V in at the non-inverting input; the op-amp output drives the base of a PNP transistor; R E 100 ohms runs from plus 15 volts to the emitter; the inverting input is connected to the emitter; the load R L runs from the collector to minus 15 volts. The voltage 15 minus V in appears across R E, so the emitter current is (15 minus V in) over R E."
    >
      <Wire pts={[[30, 14], [232, 14]]} />
      <T x={20} y={18} anchor="end" size={11}>+15 V</T>
      <OpAmp at={[104, 104]} w={52} h={56} role="c1" />
      {/* divider */}
      <Res a={[44, 14]} b={[44, 58]} amp={4} zigs={4} />
      <Dt at={[44, 74]} r={3} />
      <Wire pts={[[44, 58], [44, 74]]} />
      <Res a={[44, 74]} b={[44, 118]} amp={4} zigs={4} />
      <Gnd at={[44, 118]} />
      <T x={52} y={40} anchor="start" size={11}>R2</T>
      <T x={52} y={100} anchor="start" size={11}>R1</T>
      <Wire pts={[[44, 74], [72, 74], [72, a.plus[1]], a.plus]} />
      <T x={50} y={68} anchor="start" bold size={12}>V_IN</T>
      {/* PNP */}
      <Bjt at={[186, 112]} kind="pnp" flip role="c2" />
      <Wire pts={[a.out, [156, a.out[1]], [156, 112]]} />
      <T x={166} y={100} anchor="start" role="c2" bold size={11}>PNP</T>
      <Res a={[214, 14]} b={[214, 62]} role="c3" />
      <T x={206} y={34} anchor="end" role="c3" bold>R_E 100 Ω</T>
      <Wire pts={[[214, 62], [214, 82]]} />
      <Dt at={[214, 62]} r={3} />
      <Arr from={[214, 64]} to={[214, 80]} role="c3" head={6} w={1.4} />
      <T x={222} y={76} anchor="start" size={11} role="c3">I_E</T>
      {/* feedback: inverting input to the emitter node */}
      <Wire pts={[a.minus, [90, a.minus[1]], [90, 46], [198, 46], [198, 62], [214, 62]]} role="c1" />
      {/* load */}
      <Wire pts={[[214, 142], [214, 178]]} />
      <Arr from={[214, 146]} to={[214, 170]} role="c2" head={6} w={1.4} />
      <T x={206} y={162} anchor="end" size={11} role="c2">I_C</T>
      <Res a={[214, 178]} b={[214, 236]} />
      <T x={222} y={210} anchor="start">R_L</T>
      <Wire pts={[[186, 244], [242, 244]]} />
      <Wire pts={[[214, 236], [214, 244]]} />
      <T x={214} y={262} size={11}>−15 V</T>
      <T x={100} y={214} bold>15 − V_IN across R_E</T>
      <T x={100} y={232}>I_E = (15 − V_IN) / R_E</T>
      <T x={100} y={250}>I_C = β/(β+1) · I_E</T>
    </Frame>
  )
}
