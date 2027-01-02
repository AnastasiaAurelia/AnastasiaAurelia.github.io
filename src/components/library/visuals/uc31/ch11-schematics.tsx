import { Cap, Dt, Frame, Gnd, ISrc, OpAmp, Res, T, Wire, opampPorts } from './shared'

/** Schematic panels of UC31 chapter 11 (fixed viewBoxes at most 250 wide, 12-unit text). */

/** f11-5: the 555 as resistor chain, two comparators, flip-flop and discharge transistor. Pin numbers only; names in an HTML list. */
export function Block555() {
  const a = opampPorts([96, 73], 44, 44)
  const b = opampPorts([96, 177], 44, 44)
  return (
    <Frame
      w={250}
      h={262}
      maxWidth={320}
      label="Block diagram of the 555: three 5 kilohm resistors in series from V CC (pin 8) to ground (pin 1); the tap at two thirds of V CC goes to the inverting input of comparator A, whose non-inverting input is the threshold pin 6, and pin 5 is brought out from that tap; the tap at one third goes to the non-inverting input of comparator B, whose inverting input is the trigger pin 2. Comparator A drives the reset input R of the flip-flop and comparator B drives the set input S. The flip-flop output Q drives the discharge transistor at pin 7 and, inverted, the output pin 3. Pin 4 is the reset."
    >
      <Wire pts={[[22, 14], [240, 14]]} />
      <T x={130} y={9} size={12}>V_CC (8)</T>
      <Res a={[22, 14]} b={[22, 84]} role="c2" amp={5} zigs={6} />
      <Res a={[22, 84]} b={[22, 154]} role="c2" amp={5} zigs={6} />
      <Res a={[22, 154]} b={[22, 224]} role="c2" amp={5} zigs={6} />
      <Gnd at={[22, 224]} />
      <T x={34} y={52} anchor="start" size={12}>5 kΩ</T>
      <T x={34} y={122} anchor="start" size={12}>5 kΩ</T>
      <T x={34} y={192} anchor="start" size={12}>5 kΩ</T>
      <T x={36} y={250} anchor="start" size={12}>(1)</T>
      {/* comparator A */}
      <OpAmp at={[96, 73]} w={44} h={44} role="c1" />
      <Dt at={[22, 84]} r={3} />
      <Wire pts={[[22, 84], [96, a.minus[1]]]} />
      <Dt at={[56, 84]} r={3} />
      <Wire pts={[[56, 84], [56, 102]]} />
      <T x={56} y={116} size={12}>5</T>
      <Wire pts={[[60, a.plus[1]], [96, a.plus[1]]]} />
      <T x={52} y={a.plus[1] + 4} anchor="end" size={12}>6</T>
      <T x={112} y={48} size={12} role="c1" bold>A</T>
      {/* comparator B */}
      <OpAmp at={[96, 177]} w={44} h={44} role="c1" />
      <Dt at={[22, 154]} r={3} />
      <Wire pts={[[22, 154], [70, 154], [70, b.plus[1]], [96, b.plus[1]]]} />
      <Wire pts={[[60, b.minus[1]], [96, b.minus[1]]]} />
      <T x={52} y={b.minus[1] + 4} anchor="end" size={12}>2</T>
      <T x={112} y={152} size={12} role="c1" bold>B</T>
      {/* flip-flop */}
      <rect x={168} y={92} width={54} height={92} rx={3} fill="none" strokeWidth={1.8} style={{ stroke: 'var(--lib-c1)' }} />
      <T x={195} y={140} size={12} bold>FF</T>
      <Wire pts={[[a.out[0], a.out[1]], [154, a.out[1]], [154, 110], [168, 110]]} />
      <T x={175} y={114} anchor="start" size={12}>R</T>
      <Wire pts={[[b.out[0], b.out[1]], [154, b.out[1]], [154, 168], [168, 168]]} />
      <T x={175} y={172} anchor="start" size={12}>S</T>
      <Wire pts={[[195, 92], [195, 60]]} />
      <T x={195} y={54} size={12}>4</T>
      {/* outputs */}
      <Dt at={[225, 118]} r={3} open />
      <Wire pts={[[228, 118], [236, 118]]} />
      <T x={244} y={122} anchor="end" size={12}>3</T>
      <T x={195} y={178} size={12}>Q</T>
      <Wire pts={[[195, 184], [195, 204]]} />
      <rect x={168} y={204} width={54} height={26} rx={3} fill="none" strokeWidth={1.8} style={{ stroke: 'var(--lib-c1)' }} />
      <T x={195} y={221} size={12}>switch</T>
      <Wire pts={[[195, 230], [195, 244]]} />
      <T x={195} y={258} size={12}>7</T>
    </Frame>
  )
}

/** f11-6: constant-current charging circuit with the 555 pins 6, 2 and 7 (R_d in series with pin 7 only). */
export function RampCircuit() {
  return (
    <Frame
      w={250}
      h={196}
      maxWidth={320}
      label="A constant current source of 50.35 microamperes from plus 15 volts charges a 1 nanofarad capacitor to ground. The capacitor node is connected to pins 6 and 2 of the 555 directly and to pin 7 through a 1 kilohm resistor R d, which is in the discharge path only."
    >
      <T x={40} y={10} size={12}>+15 V</T>
      <Wire pts={[[40, 16], [40, 44]]} />
      <ISrc at={[40, 56]} r={12} dir={[0, 1]} role="c3" />
      <Wire pts={[[40, 68], [40, 100]]} />
      <T x={58} y={60} anchor="start" size={12} role="c3" bold>I</T>
      <Dt at={[40, 100]} r={3} />
      <Cap a={[40, 100]} b={[40, 148]} role="c1" size={10} />
      <Gnd at={[40, 148]} />
      <T x={52} y={130} anchor="start" size={12}>C</T>
      <Wire pts={[[40, 100], [130, 100]]} />
      <Dt at={[70, 100]} r={3} />
      <Wire pts={[[70, 100], [70, 84], [130, 84]]} />
      <rect x={130} y={68} width={100} height={84} rx={3} fill="none" strokeWidth={1.8} style={{ stroke: 'var(--lib-c1)' }} />
      <T x={190} y={114} size={12} bold>555</T>
      <T x={137} y={88} anchor="start" size={12}>6</T>
      <T x={137} y={104} anchor="start" size={12}>2</T>
      <T x={137} y={132} anchor="start" size={12}>7</T>
      <Dt at={[54, 100]} r={3} />
      <Wire pts={[[54, 100], [54, 128]]} />
      <Res a={[54, 128]} b={[118, 128]} role="c2" amp={4} zigs={5} />
      <Wire pts={[[118, 128], [130, 128]]} />
      <T x={86} y={150} size={12} role="c2" bold>R_d</T>
      <T x={125} y={186} size={12} role="muted">R_d is in the discharge path only</T>
    </Frame>
  )
}
