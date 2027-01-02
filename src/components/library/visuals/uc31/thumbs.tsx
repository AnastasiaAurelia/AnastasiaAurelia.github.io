import { Cap, Dt, DiodeSym, Frame, Gnd, Res, T, VSrc, Wire } from './shared'
import { Sig } from '../uc29/schem'

/**
 * Schematic thumbnails for chapter 3 (rectifier topologies, clamper, clipper). Each is a fixed 140-unit-wide viewBox
 * (text 12 units) so labels render at >= 11 px when the thumbnail is shown at its natural width or larger.
 */

export type ThumbKind = 'half' | 'centre' | 'bridge'

export const THUMB_NAMES: Record<ThumbKind, string> = {
  half: 'half-wave rectifier: one diode in series with the load',
  centre: 'centre-tapped full-wave rectifier: two diodes on a centre-tapped winding',
  bridge: 'bridge rectifier: four diodes',
}

export function RectThumb({ kind, cap, maxWidth = 150 }: { kind: ThumbKind; cap?: boolean; maxWidth?: number }) {
  const label = `Schematic of a ${THUMB_NAMES[kind]}${cap ? ', with a filter capacitor across the load' : ''}.`
  if (kind === 'half') {
    return (
      <Frame w={140} h={90} maxWidth={maxWidth} label={label}>
        <VSrc at={[18, 45]} r={10} plus="up" role="ink" />
        <Wire pts={[[18, 35], [18, 20], [46, 20]]} />
        <DiodeSym a={[46, 20]} b={[86, 20]} size={7} />
        <Wire pts={[[86, 20], [118, 20]]} />
        <Res a={[118, 20]} b={[118, 70]} role="ink" amp={4} zigs={5} />
        <Wire pts={[[118, 70], [18, 70], [18, 55]]} />
        {cap ? <Cap a={[100, 20]} b={[100, 70]} role="c2" size={8} /> : null}
        {cap ? <Dt at={[100, 20]} r={2.4} /> : null}
        {cap ? <Dt at={[100, 70]} r={2.4} /> : null}
        <T x={108} y={50} anchor="end">RL</T>
      </Frame>
    )
  }
  if (kind === 'centre') {
    return (
      <Frame w={140} h={90} maxWidth={maxWidth} label={label}>
        <VSrc at={[18, 24]} r={9} plus="up" role="ink" />
        <VSrc at={[18, 58]} r={9} plus="up" role="ink" />
        <Wire pts={[[18, 33], [18, 49]]} />
        <Wire pts={[[18, 15], [18, 10], [42, 10]]} />
        <Wire pts={[[18, 67], [18, 72], [42, 72]]} />
        <DiodeSym a={[42, 10]} b={[82, 10]} size={6} />
        <DiodeSym a={[42, 72]} b={[82, 72]} size={6} />
        <Wire pts={[[82, 72], [88, 72], [88, 10], [82, 10]]} />
        <Wire pts={[[88, 10], [122, 10]]} />
        <Res a={[122, 10] as [number, number]} b={[122, 62]} role="ink" amp={4} zigs={5} />
        <Wire pts={[[122, 62], [122, 82], [6, 82], [6, 41], [18, 41]]} />
        {cap ? <Cap a={[104, 10]} b={[104, 82]} role="c2" size={8} /> : null}
        {cap ? <Dt at={[104, 10]} r={2.4} /> : null}
        {cap ? <Dt at={[104, 82]} r={2.4} /> : null}
        <T x={114} y={40} anchor="end">RL</T>
        <T x={32} y={46} anchor="start">tap</T>
      </Frame>
    )
  }
  return (
    <Frame w={140} h={90} maxWidth={maxWidth} label={label}>
      <Wire pts={[[6, 45], [30, 45]]} />
      <Wire pts={[[102, 45], [112, 45]]} />
      <DiodeSym a={[30, 45]} b={[66, 14]} size={6} />
      <DiodeSym a={[102, 45]} b={[66, 14]} size={6} />
      <DiodeSym a={[66, 76]} b={[30, 45]} size={6} />
      <DiodeSym a={[66, 76]} b={[102, 45]} size={6} />
      <Wire pts={[[66, 14], [130, 14]]} />
      <Res a={[130, 14]} b={[130, 76]} role="ink" amp={4} zigs={5} />
      <Wire pts={[[130, 76], [66, 76]]} />
      {cap ? <Cap a={[116, 14]} b={[116, 76]} role="c2" size={8} /> : null}
      {cap ? <Dt at={[116, 14]} r={2.4} /> : null}
      {cap ? <Dt at={[116, 76]} r={2.4} /> : null}
      <T x={122} y={50} anchor="end">RL</T>
      <T x={8} y={39} anchor="start">AC</T>
      <T x={100} y={39} anchor="end">AC</T>
    </Frame>
  )
}

/** Negative clamper: series capacitor, diode to ground with the anode at the output. */
export function ClamperThumb() {
  return (
    <Frame w={140} h={100} maxWidth={170} label="Schematic of a negative clamper: a signal source drives a series capacitor; the output node has a diode to ground with its anode at the output.">
      <Sig at={[16, 56]} r={11} role="c2" />
      <Wire pts={[[16, 45], [16, 24], [36, 24]]} />
      <Cap a={[36, 24]} b={[76, 24]} role="c1" size={9} />
      <Wire pts={[[76, 24], [112, 24]]} />
      <Dt at={[92, 24]} r={2.6} />
      <DiodeSym a={[92, 24]} b={[92, 62]} size={7} />
      <Wire pts={[[92, 62], [92, 72]]} />
      <Gnd at={[92, 72]} />
      <Wire pts={[[16, 67], [16, 86], [92, 86], [92, 72]]} />
      <T x={116} y={20} anchor="start">out</T>
    </Frame>
  )
}

/** Biased positive shunt clipper: series resistor, diode in series with a 2 V source across the output, load resistor. */
export function ClipperThumb() {
  return (
    <Frame w={140} h={100} maxWidth={170} label="Schematic of a biased positive shunt clipper: a signal source drives a series resistor Rs; across the output are a diode in series with a 2 volt source, and the load resistor RL.">
      <Sig at={[14, 54]} r={11} role="c2" />
      <Wire pts={[[14, 43], [14, 20], [26, 20]]} />
      <Res a={[26, 20]} b={[62, 20]} role="ink" amp={4} zigs={4} />
      <Wire pts={[[62, 20], [122, 20]]} />
      <Dt at={[78, 20]} r={2.4} />
      <DiodeSym a={[78, 20]} b={[78, 48]} size={6} />
      <Wire pts={[[78, 48], [78, 54]]} />
      <VSrc at={[78, 66]} r={10} plus="up" role="c2" />
      <Wire pts={[[78, 76], [78, 90]]} />
      <Dt at={[106, 20]} r={2.4} />
      <Res a={[106, 20]} b={[106, 72]} role="ink" amp={4} zigs={5} />
      <Wire pts={[[106, 72], [106, 90]]} />
      <Wire pts={[[14, 65], [14, 90], [106, 90]]} />
      <T x={44} y={12}>Rs</T>
      <T x={66} y={70} anchor="end">2 V</T>
      <T x={116} y={52} anchor="start">RL</T>
    </Frame>
  )
}
