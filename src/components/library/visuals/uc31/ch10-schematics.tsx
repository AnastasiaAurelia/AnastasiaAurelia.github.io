import { Arr, Dt, Frame, Gnd, ISrc, Res, T, VSrc, Wire, col, type Pt } from './shared'
import { GndUp } from './ch08-schematics'

/** Schematic of UC31 chapter 10 (fixed viewBox 250 wide so 12-unit text renders at >= 11 px). */

/** Op-amp drawn with the inverting input on top and the non-inverting input at the bottom (inverting-amplifier style). */
export function OpAmpInv({ at, w = 56, h = 64 }: { at: Pt; w?: number; h?: number }) {
  const [x, y] = at
  return (
    <g>
      <polygon points={`${x},${y - h / 2} ${x + w},${y} ${x},${y + h / 2}`} strokeWidth={1.8} strokeLinejoin="round" style={{ fill: 'var(--color-paper)', stroke: col('c1') }} />
      <T x={x + 8} y={y - h / 4 + 5} bold size={14}>−</T>
      <T x={x + 8} y={y + h / 4 + 5} bold size={14}>+</T>
    </g>
  )
}

/** f10-3: inverting amplifier (gain −10) with bias-current sources, offset source and offset-null potentiometer. */
export function DcErrorModel() {
  return (
    <Frame
      w={250}
      h={288}
      maxWidth={340}
      label="Inverting amplifier with the signal input grounded: R in 15 kilohms from the pin 2 node to ground, R f 150 kilohms from the output to the pin 2 node, R 3 13.6 kilohms from pin 3 to ground. Inside a dashed box labelled real op-amp: an ideal op-amp, a current source I B minus drawing current out of the pin 2 node, a current source I B plus drawing current out of the pin 3 node, a voltage source V OS in series with the non-inverting input, and a 10 kilohm potentiometer between pins 1 and 5 whose wiper goes to minus 15 volts."
    >
      <rect x={92} y={36} width={112} height={228} rx={4} fill="none" strokeWidth={1.4} strokeDasharray="6 4" style={{ stroke: 'var(--color-ink-muted)' }} />
      <T x={148} y={280} role="muted">real op-amp</T>
      <OpAmpInv at={[140, 120]} />
      {/* inverting side: R_in to ground, R_f to the output */}
      <Wire pts={[[140, 104], [28, 104]]} />
      <Res a={[28, 104]} b={[28, 60]} role="ink" amp={4} zigs={4} />
      <GndUp at={[28, 60]} />
      <T x={38} y={84} anchor="start">{['R_in', '15 kΩ']}</T>
      <Dt at={[84, 104]} r={3} />
      <Wire pts={[[84, 104], [84, 22]]} role="c2" />
      <Res a={[84, 22]} b={[226, 22]} role="c2" amp={4} zigs={7} />
      <Wire pts={[[226, 22], [226, 120]]} role="c2" />
      <T x={155} y={12} role="c2" bold>R_f 150 kΩ</T>
      <Wire pts={[[196, 120], [240, 120]]} />
      <Dt at={[226, 120]} r={3} />
      <T x={240} y={140} anchor="end">v_out</T>
      <T x={214} y={114} role="muted" size={12}>6</T>
      <T x={130} y={98} role="muted" size={12}>2</T>
      {/* I_B- out of the pin 2 node */}
      <Dt at={[112, 104]} r={3} />
      <Wire pts={[[112, 104], [112, 83]]} role="c3" />
      <ISrc at={[112, 74]} r={9} dir={[0, -1]} role="c3" />
      <Wire pts={[[112, 65], [112, 58]]} role="c3" />
      <GndUp at={[112, 58]} />
      <T x={124} y={78} anchor="start" role="c3" bold>I_B−</T>
      {/* non-inverting side: V_OS in series, R3 to ground, I_B+ out of the pin 3 node */}
      <Wire pts={[[140, 136], [132, 136]]} role="c3" />
      <VSrc at={[122, 136]} r={10} plus="right" role="c3" />
      <Wire pts={[[112, 136], [60, 136]]} />
      <T x={122} y={120} role="c3" bold>V_OS</T>
      <T x={136} y={152} role="muted" size={12}>3</T>
      <Dt at={[100, 136]} r={3} />
      <Wire pts={[[100, 136], [100, 151]]} role="c3" />
      <ISrc at={[100, 160]} r={9} dir={[0, 1]} role="c3" />
      <Wire pts={[[100, 169], [100, 184]]} role="c3" />
      <Gnd at={[100, 184]} />
      <T x={112} y={164} anchor="start" role="c3" bold>I_B+</T>
      <Dt at={[60, 136]} r={3} />
      <Res a={[60, 136]} b={[60, 200]} role="c2" amp={4} zigs={5} />
      <Gnd at={[60, 200]} />
      <T x={52} y={164} anchor="end" role="c2" bold>{['R3', '13.6 kΩ']}</T>
      {/* offset null: 10 kΩ pot between pins 1 and 5, wiper to −15 V */}
      <Wire pts={[[156, 143], [156, 196]]} role="c4" />
      <Wire pts={[[188, 125], [188, 196]]} role="c4" />
      <Res a={[156, 196]} b={[188, 196]} role="c4" amp={4} zigs={3} />
      <Arr from={[172, 238]} to={[172, 204]} role="c4" head={7} w={1.6} />
      <Wire pts={[[172, 238], [172, 242]]} role="c4" />
      <T x={150} y={168} anchor="end" role="muted" size={12}>1</T>
      <T x={194} y={168} anchor="start" role="muted" size={12}>5</T>
      <T x={166} y={226} anchor="end" role="c4">10 kΩ pot</T>
      <T x={172} y={256} role="c4">−15 V</T>
    </Frame>
  )
}
