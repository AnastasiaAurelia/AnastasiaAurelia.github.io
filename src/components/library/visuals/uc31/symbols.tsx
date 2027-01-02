import type { ReactNode } from 'react'
import { Arr, Cap, DiodeSym, Gnd, Ind, Res, T, VSrc, Wire, type Pt } from './shared'

/**
 * Figure 1.2: the course symbol sheet. Every symbol lives in its own 120-unit-wide SVG cell, so it renders at about
 * natural size (text 12 units -> >= 11 px) in the 260 px column of a 320 px viewport (two cells per row) and four
 * cells per row in the article column. Identifying features are annotated with a c1 arrow and a short c1 text.
 */

const W = 120

function Cell({ label, feature, h = 64, name, children }: { label: string[]; feature: string[]; h?: number; name: string; children: ReactNode }) {
  const ly = h + 14
  const fy = ly + label.length * 14 + 2
  const total = fy + feature.length * 14 + 4
  return (
    <svg viewBox={`0 0 ${W} ${total}`} role="img" aria-label={`${name}. ${feature.join(' ')}`} className="block h-auto w-full select-none" style={{ fontSize: 12 }}>
      {children}
      <T x={W / 2} y={ly} bold lh={14}>
        {label}
      </T>
      <T x={W / 2} y={fy} role="c1" lh={14}>
        {feature}
      </T>
    </svg>
  )
}

const L: Pt = [8, 32]
const R: Pt = [112, 32]

function Transistor({ kind, labels = true }: { kind: 'npn' | 'pnp'; labels?: boolean }) {
  // base bar at x = 56; collector up-right, emitter down-right
  const out = kind === 'npn'
  return (
    <g>
      <Wire pts={[[8, 32], [56, 32]]} />
      <Wire pts={[[56, 16], [56, 48]]} w={3} />
      <Wire pts={[[56, 25], [84, 11], [84, 2]]} />
      <Wire pts={[[56, 39], [84, 53], [84, 62]]} />
      {out ? <Arr from={[70, 46]} to={[81, 51.5]} head={8} /> : <Arr from={[84, 53]} to={[62, 42]} head={8} />}
      {labels ? (
        <g>
          <T x={16} y={26}>B</T>
          <T x={96} y={12} anchor="start">C</T>
          <T x={96} y={60} anchor="start">E</T>
        </g>
      ) : null}
    </g>
  )
}

export function SymbolSheet() {
  return (
    <div className="@container">
      <div className="grid grid-cols-2 gap-x-2 gap-y-4 @min-[36rem]:grid-cols-4">
        <Cell name="Resistor" label={['Resistor']} feature={['zig-zag body']}>
          <Res a={L} b={R} role="ink" />
          <Arr from={[60, 60]} to={[60, 42]} role="c1" head={6} />
        </Cell>
        <Cell name="Potentiometer" label={['Potentiometer']} feature={['arrow = wiper']}>
          <Res a={L} b={R} role="ink" />
          <Arr from={[60, 2]} to={[60, 24]} role="c1" head={6} />
        </Cell>
        <Cell name="Capacitor" label={['Capacitor']} feature={['two plain plates']}>
          <Cap a={L} b={R} role="ink" size={14} />
          <Arr from={[60, 62]} to={[60, 48]} role="c1" head={6} />
        </Cell>
        <Cell name="Polarised capacitor" label={['Polarised', 'capacitor']} feature={['curved plate, + mark']}>
          <Wire pts={[L, [53, 32]]} />
          <Wire pts={[[53, 16], [53, 48]]} w={2.2} />
          <path d="M67,16 Q77,32 67,48" fill="none" strokeWidth={2.2} style={{ stroke: 'var(--color-ink)' }} />
          <Wire pts={[[72, 32], R]} />
          <T x={43} y={18} bold size={14}>+</T>
          <Arr from={[78, 62]} to={[74, 44]} role="c1" head={6} />
        </Cell>

        <Cell name="Inductor" label={['Inductor']} feature={['four loops']}>
          <Ind a={L} b={R} role="ink" />
          <Arr from={[60, 60]} to={[60, 40]} role="c1" head={6} />
        </Cell>
        <Cell name="Diode" label={['Diode']} feature={['triangle points at', 'the bar (cathode)']}>
          <DiodeSym a={L} b={R} />
          <T x={16} y={18} anchor="middle">anode</T>
          <T x={104} y={18} anchor="middle">cathode</T>
        </Cell>
        <Cell name="Zener diode" label={['Zener diode']} feature={['bar bent at ends']}>
          <DiodeSym a={L} b={R} zener />
          <Arr from={[92, 62]} to={[84, 46]} role="c1" head={6} />
        </Cell>
        <Cell name="Ground" label={['Ground']} feature={['three shrinking', 'bars']}>
          <Wire pts={[[60, 6], [60, 24]]} />
          <g strokeWidth={2} strokeLinecap="round" style={{ stroke: 'var(--color-ink)' }}>
            <line x1={42} x2={78} y1={24} y2={24} />
            <line x1={50} x2={70} y1={35} y2={35} />
            <line x1={57} x2={63} y1={46} y2={46} />
          </g>
        </Cell>

        <Cell name="NPN transistor" label={['NPN transistor', 'Q1']} feature={['emitter arrow', 'points out']} h={64}>
          <Transistor kind="npn" />
        </Cell>
        <Cell name="PNP transistor" label={['PNP transistor', 'Q2']} feature={['emitter arrow', 'points in']} h={64}>
          <Transistor kind="pnp" />
        </Cell>
        <Cell name="N-channel JFET" label={['N-channel JFET']} feature={['gate arrow', 'points in']}>
          <Arr from={[8, 32]} to={[56, 32]} role="c1" head={8} w={1.8} />
          <Wire pts={[[60, 10], [60, 54]]} w={3} />
          <Wire pts={[[60, 16], [84, 16], [84, 2]]} />
          <Wire pts={[[60, 48], [84, 48], [84, 62]]} />
          <T x={16} y={26}>G</T>
          <T x={96} y={14} anchor="start">D</T>
          <T x={96} y={60} anchor="start">S</T>
        </Cell>
        <Cell name="Voltage source" label={['Voltage source']} feature={['circle with', '+ and − marks']}>
          <Wire pts={[L, [44, 32]]} />
          <Wire pts={[[76, 32], R]} />
          <VSrc at={[60, 32]} r={16} plus="up" role="ink" />
        </Cell>

        <Cell name="Operational amplifier with pin numbers" label={['Op-amp', '(pin numbers)']} feature={['pin 2 is −, pin 3', 'is +; rails 7, 4']} h={116}>
          <polygon points="32,26 32,90 94,58" strokeWidth={1.8} strokeLinejoin="round" style={{ fill: 'var(--color-paper)', stroke: 'var(--color-ink)' }} />
          <Wire pts={[[8, 40], [32, 40]]} />
          <Wire pts={[[8, 76], [32, 76]]} />
          <Wire pts={[[94, 58], [112, 58]]} />
          <Wire pts={[[63, 42], [63, 12]]} />
          <Wire pts={[[63, 74], [63, 106]]} />
          <T x={41} y={45} bold size={14}>−</T>
          <T x={41} y={81} bold size={14}>+</T>
          <T x={19} y={36} role="c2" bold>2</T>
          <T x={19} y={72} role="c2" bold>3</T>
          <T x={104} y={53} role="c2" bold>6</T>
          <T x={70} y={16} anchor="start" role="c2" bold>7</T>
          <T x={70} y={112} anchor="start" role="c2" bold>4</T>
          <T x={81} y={16} anchor="start">+15</T>
          <T x={81} y={112} anchor="start">−15</T>
        </Cell>
        <Cell name="Complementary-symmetry pair" label={['Complementary', 'pair']} feature={['Q1 NPN above Q2', 'PNP, bases joined']} h={116}>
          <g transform="translate(0 0)">
            <Wire pts={[[60, 10], [84, 10]]} />
            <Wire pts={[[60, 106], [84, 106]]} />
            <T x={34} y={12} anchor="end" size={12}>+VCC</T>
            <T x={34} y={108} anchor="end" size={12}>−VCC</T>
            <Wire pts={[[84, 10], [84, 26], [64, 36]]} />
            <Wire pts={[[64, 28], [64, 48]]} w={3} />
            <Wire pts={[[64, 44], [84, 54], [84, 58]]} />
            <Arr from={[73, 48]} to={[82, 53]} head={7} />
            <Wire pts={[[84, 106], [84, 90], [64, 80]]} />
            <Wire pts={[[64, 68], [64, 88]]} w={3} />
            <Wire pts={[[64, 72], [84, 62], [84, 58]]} />
            <Arr from={[84, 62]} to={[72, 69]} head={7} />
            <Wire pts={[[40, 38], [64, 38]]} />
            <Wire pts={[[40, 78], [64, 78]]} />
            <Wire pts={[[40, 38], [40, 78]]} />
            <Wire pts={[[8, 58], [40, 58]]} />
            <Wire pts={[[84, 58], [98, 58]]} />
            <Res a={[98, 58]} b={[98, 94]} role="ink" amp={4} zigs={4} />
            <Gnd at={[98, 94]} />
            <T x={14} y={52} size={12}>in</T>
            <T x={50} y={32} size={12}>Q1</T>
            <T x={50} y={94} size={12}>Q2</T>
            <T x={104} y={74} anchor="start" size={12}>RL</T>
          </g>
        </Cell>
        <Cell name="Polarity of the base-emitter voltage" label={['u_BE polarity']} feature={['+ on base,', '− on emitter']} h={76}>
          <Transistor kind="npn" labels={false} />
          <Wire pts={[[84, 62], [84, 72], [14, 72], [14, 38]]} role="c2" dashed />
          <Arr from={[14, 46]} to={[14, 35]} role="c2" head={7} />
          <T x={26} y={26} bold role="c2" size={14}>+</T>
          <T x={96} y={72} anchor="start" bold role="c2" size={14}>−</T>
          <T x={49} y={66} role="c2">u_BE</T>
        </Cell>
        <Cell name="Supply rails" label={['Supply rails']} feature={['+15 V, 0 V, −15 V', 'from two sources']} h={116}>
          <Wire pts={[[36, 10], [36, 18]]} />
          <VSrc at={[36, 32]} r={14} plus="up" role="ink" />
          <Wire pts={[[36, 46], [36, 58], [36, 70]]} />
          <VSrc at={[36, 84]} r={14} plus="up" role="ink" />
          <Wire pts={[[36, 98], [36, 108]]} />
          <Wire pts={[[36, 58], [72, 58]]} />
          <Gnd at={[72, 58]} />
          <Dt2 at={[36, 58]} />
          <T x={46} y={14} anchor="start">+15 V</T>
          <T x={46} y={111} anchor="start">−15 V</T>
          <T x={84} y={62} anchor="start">0 V</T>
        </Cell>
      </div>
    </div>
  )
}

function Dt2({ at }: { at: Pt }) {
  return <circle cx={at[0]} cy={at[1]} r={3} style={{ fill: 'var(--color-ink)' }} />
}
