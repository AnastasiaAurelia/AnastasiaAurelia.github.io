import { Arr, Cap, Dt, Frame, Gnd, OpAmp, Res, T, VSrc, Wire, opampPorts, type Pt, type Role } from './shared'
import { daisyVolts, starVolts } from './math-ch13'

/** Schematic panels of UC31 chapter 13 (fixed viewBoxes at most 250 wide, 12-unit text). */

/* ───────────────────────── f13-1: capacitive coupling model ───────────────────────── */

export function CouplingCircuit() {
  return (
    <Frame
      w={250}
      h={190}
      maxWidth={320}
      label="Coupling model: a sine aggressor source v a drives, through the stray capacitor C s of 1 picofarad, the victim node v v. From the victim node a resistor R and a capacitor C p of 9 picofarads both go to ground."
    >
      <VSrc at={[30, 112]} plus="up" role="c2" />
      <Wire pts={[[30, 100], [30, 40], [62, 40]]} />
      <Cap a={[62, 40]} b={[112, 40]} role="c3" />
      <Wire pts={[[112, 40], [196, 40]]} />
      <Dt at={[150, 40]} />
      <Wire pts={[[30, 124], [30, 160]]} />
      <Gnd at={[30, 160]} />
      <T x={46} y={116} anchor="start" role="c2" bold>v_a</T>
      <T x={87} y={24} role="c3" bold>C_s = 1 pF</T>
      <T x={150} y={24} bold>v_v</T>
      <Res a={[150, 40]} b={[150, 140]} role="c1" amp={5} zigs={6} />
      <Wire pts={[[150, 140], [150, 160]]} />
      <Gnd at={[150, 160]} />
      <T x={138} y={96} anchor="end" role="c1" bold>R</T>
      <Cap a={[196, 40]} b={[196, 140]} role="c4" />
      <Wire pts={[[196, 140], [196, 160]]} />
      <Gnd at={[196, 160]} />
      <T x={208} y={86} anchor="start" role="c4" bold>C_p</T>
      <T x={208} y={100} anchor="start" role="c4">9 pF</T>
    </Frame>
  )
}

/* ───────────────────────── f13-3: daisy chain and star grounding ───────────────────────── */

const BLOCK_W = 54
const BLOCK_Y = 34
const BLOCK_H = 46

function Block({ x, name, signal }: { x: number; name: string; signal: string }) {
  return (
    <g>
      <rect x={x - BLOCK_W / 2} y={BLOCK_Y} width={BLOCK_W} height={BLOCK_H} rx={3} strokeWidth={1.8} style={{ fill: 'var(--color-paper)', stroke: 'var(--color-ink)' }} />
      <T x={x} y={BLOCK_Y + 20} bold>{name}</T>
      <T x={x} y={BLOCK_Y + 36} role="muted">{signal}</T>
    </g>
  )
}

/** Node voltage label: a c2-outlined box sitting on the ground wire. */
function VBox({ x, y, text }: { x: number; y: number; text: string }) {
  return (
    <g>
      <rect x={x - 25} y={y - 10} width={50} height={20} rx={3} strokeWidth={1.6} style={{ fill: 'var(--color-paper)', stroke: 'var(--lib-c2)' }} />
      <T x={x} y={y + 4} bold role="c2">{text}</T>
    </g>
  )
}

const fmtV = (v: number): string => (v === 0 ? '0 V' : `${Number(v.toFixed(2))} V`)

export function GroundTopology({ kind }: { kind: 'daisy' | 'star' }) {
  const d = daisyVolts()
  const s = starVolts()
  if (kind === 'daisy') {
    const gy = 146
    const xs = { mic: 84, line: 144, power: 204 }
    return (
      <Frame
        w={250}
        h={196}
        maxWidth={320}
        label={`Daisy chain: the blocks MIC at 10 millivolts, LINE at 1 volt and POWER at 1 ampere peak return current share one ground wire from the supply common point S, through segments R1, R2 and R3 of 0.1 ohm each. The 1 ampere return current of POWER flows through R3, R2 and R1 to S. The ground voltage relative to S is ${fmtV(d.mic)} at MIC, ${fmtV(d.line)} at LINE and ${fmtV(d.power)} at POWER.`}
      >
        <Block x={xs.mic} name="MIC" signal="10 mV" />
        <Block x={xs.line} name="LINE" signal="1 V" />
        <Block x={xs.power} name="POWER" signal="1 A" />
        {[xs.mic, xs.line, xs.power].map((x) => (
          <Wire key={x} pts={[[x, BLOCK_Y + BLOCK_H], [x, gy]]} />
        ))}
        <Dt at={[24, gy]} r={4} />
        <Res a={[24, gy]} b={[xs.mic, gy]} role="ink" amp={5} zigs={4} />
        <Res a={[xs.mic, gy]} b={[xs.line, gy]} role="ink" amp={5} zigs={4} />
        <Res a={[xs.line, gy]} b={[xs.power, gy]} role="ink" amp={5} zigs={4} />
        {[xs.mic, xs.line, xs.power].map((x) => (
          <Dt key={x} at={[x, gy]} />
        ))}
        <T x={24} y={gy + 22} bold>S</T>
        <T x={54} y={gy - 12}>R1</T>
        <T x={114} y={gy - 12}>R2</T>
        <T x={174} y={gy - 12}>R3</T>
        <VBox x={xs.mic} y={102} text={fmtV(d.mic)} />
        <VBox x={xs.line} y={102} text={fmtV(d.line)} />
        <VBox x={xs.power} y={102} text={fmtV(d.power)} />
        <T x={120} y={gy + 26} role="c3" bold>1 A return current</T>
        <Arr from={[212, gy + 36]} to={[28, gy + 36]} role="c3" w={4} head={11} />
      </Frame>
    )
  }
  const sx = 125
  const sy = 168
  const xs = { mic: 40, line: 125, power: 210 }
  const top = 116
  return (
    <Frame
      w={250}
      h={196}
      maxWidth={320}
      label={`Star: each block MIC, LINE and POWER has its own ground wire to the supply common point S. The 1 ampere return current of POWER flows only in its own 0.1 ohm wire. The ground voltage relative to S is ${fmtV(s.mic)} at MIC, ${fmtV(s.line)} at LINE and ${fmtV(s.power)} at POWER; the MIC and LINE wires carry essentially no current.`}
    >
      <Block x={xs.mic} name="MIC" signal="10 mV" />
      <Block x={xs.line} name="LINE" signal="1 V" />
      <Block x={xs.power} name="POWER" signal="1 A" />
      {[xs.mic, xs.line, xs.power].map((x) => (
        <Wire key={x} pts={[[x, BLOCK_Y + BLOCK_H], [x, top]]} />
      ))}
      <Res a={[xs.mic, top]} b={[sx, sy]} role="ink" amp={5} zigs={4} />
      <Res a={[xs.line, top]} b={[sx, sy]} role="ink" amp={5} zigs={3} />
      <Res a={[xs.power, top]} b={[sx, sy]} role="ink" amp={5} zigs={4} />
      <Dt at={[sx, sy]} r={4} />
      <T x={sx} y={sy + 22} bold>S</T>
      <T x={84} y={158} anchor="end">R1</T>
      <T x={115} y={146} anchor="end">R2</T>
      <T x={168} y={136} anchor="end">R3</T>
      <VBox x={xs.mic} y={100} text={fmtV(s.mic)} />
      <VBox x={xs.line} y={100} text={fmtV(s.line)} />
      <VBox x={xs.power} y={100} text={fmtV(s.power)} />
      <Arr from={[230, 126]} to={[164, 172]} role="c3" w={4} head={11} />
      <T x={200} y={166} anchor="start" role="c3" bold>1 A</T>
    </Frame>
  )
}

/* ───────────────────────── i13-2: one shared ground wire ───────────────────────── */

export function SharedWire({ e }: { e: string }) {
  return (
    <Frame
      w={250}
      h={156}
      maxWidth={320}
      label={`A signal source and a load share one ground wire of resistance R shared. The load current I load flows back through that wire; the voltage across it, ${e}, is in series with the signal.`}
    >
      <VSrc at={[26, 70]} plus="up" role="c1" />
      <T x={46} y={74} anchor="start" role="c1" bold>v_sig</T>
      <Wire pts={[[26, 58], [26, 30], [120, 30]]} />
      <rect x={120} y={14} width={64} height={32} rx={3} strokeWidth={1.8} style={{ fill: 'var(--color-paper)', stroke: 'var(--color-ink)' }} />
      <T x={152} y={35} bold>load</T>
      <Wire pts={[[152, 46], [152, 80], [62, 80], [62, 110]]} />
      <Arr from={[152, 52]} to={[152, 76]} role="c3" w={3} head={9} />
      <T x={162} y={68} anchor="start" role="c3" bold>I_load</T>
      <Wire pts={[[26, 82], [26, 110], [62, 110]]} />
      <Dt at={[62, 110]} />
      <Res a={[62, 110]} b={[200, 110]} role="c2" amp={5} zigs={6} />
      <Gnd at={[200, 110]} />
      <T x={131} y={98} role="c2" bold>R_shared</T>
      <T x={125} y={146}>{`error e = ${e}`}</T>
    </Frame>
  )
}

/* ───────────────────────── f13-4: block diagram of the Laboratory No. 6 front end ───────────────────────── */

const BUS_X = 228
const OP_W = 50
const OP_H = 56

function InputRow({ y0, role, name, cap, gain, noise }: { y0: number; role: Role; name: string; cap: string; gain: string; noise: string }) {
  const cy = y0 + 50
  const p = opampPorts([70, cy], OP_W, OP_H)
  const vin = p.minus[1]
  return (
    <g>
      <T x={4} y={y0 + 10} anchor="start" role={role} bold>{name}</T>
      <Wire pts={[[4, vin], [20, vin]]} />
      <Cap a={[20, vin]} b={[48, vin]} role={role} />
      <T x={34} y={vin + 26} role={role}>{cap}</T>
      <Wire pts={[[48, vin], p.minus]} />
      <Wire pts={[p.plus, [58, p.plus[1]]]} />
      <Gnd at={[58, p.plus[1]]} />
      <OpAmp at={[70, cy]} w={OP_W} h={OP_H} role={role} />
      <T x={95} y={cy + 44} role={role} bold>{gain}</T>
      <T x={95} y={cy + 58} role="muted">{noise}</T>
      <Wire pts={[p.out, [130, cy], [130, cy - 22], [142, cy - 22]]} />
      <Res a={[142, cy - 22]} b={[142, cy + 22]} role="muted" amp={4} zigs={4} />
      <Gnd at={[142, cy + 22]} />
      <T x={152} y={cy - 27} anchor="start" role="muted">10 kΩ</T>
      <Arr from={[172, cy]} to={[148, cy]} role="muted" w={1.6} head={7} />
      <Res a={[172, cy]} b={[BUS_X - 10, cy]} role="c3" amp={4} zigs={3} />
      <Wire pts={[[BUS_X - 10, cy], [BUS_X, cy]]} />
      <Dt at={[BUS_X, cy]} />
    </g>
  )
}

export function FrontEndDiagram() {
  const ym = 392
  const mp = opampPorts([90, ym], OP_W, OP_H)
  return (
    <Frame
      w={250}
      h={468}
      maxWidth={320}
      label="Block diagram of the front end. CD and sound card: a 3.3 microfarad coupling capacitor, an inverting stage of gain minus 1 with 10 kilohm input and feedback resistors, and a 10 kilohm volume pot. Microphone: a 22 microfarad coupling capacitor, an inverting stage of gain minus 39 with a 1 kilohm input resistor and a 39 kilohm feedback resistor, and a 10 kilohm volume pot. The three wipers each feed a 10 kilohm resistor into an inverting summer with a 100 kilohm rheostat as feedback, maximum gain minus 10 per channel, which drives the power amplifier."
    >
      <InputRow y0={0} role="c2" name="CD" cap="3.3 µF" gain="gain −1" noise="noise gain 2" />
      <InputRow y0={100} role="c2" name="SOUND CARD" cap="3.3 µF" gain="gain −1" noise="noise gain 2" />
      <InputRow y0={200} role="c1" name="MICROPHONE" cap="22 µF" gain="gain −39" noise="noise gain 40" />
      <Wire pts={[[BUS_X, 50], [BUS_X, 320], [60, 320], [60, mp.minus[1]], mp.minus]} />
      <Wire pts={[mp.plus, [76, mp.plus[1]]]} />
      <Gnd at={[76, mp.plus[1]]} />
      <Dt at={[60, 356]} />
      <Res a={[60, 356]} b={[160, 356]} role="c3" amp={5} zigs={6} />
      <Wire pts={[[160, 356], [160, ym]]} />
      <Dt at={[160, ym]} />
      <T x={70} y={344} anchor="start" role="c3">100 kΩ master gain</T>
      <OpAmp at={[90, ym]} w={OP_W} h={OP_H} role="c3" />
      <Wire pts={[mp.out, [196, ym]]} />
      <rect x={196} y={ym - 22} width={50} height={44} rx={3} strokeWidth={1.8} style={{ fill: 'var(--color-paper)', stroke: 'var(--color-ink)' }} />
      <T x={221} y={ym - 2} bold>POWER</T>
      <T x={221} y={ym + 14} bold>AMP</T>
      <T x={115} y={ym + 44} role="c3" bold>mixer gain −10</T>
      <T x={115} y={ym + 58} role="muted">noise gain 31</T>
      <T x={4} y={372} anchor="start" role="c3" bold>MIXER</T>
    </Frame>
  )
}

export type { Pt }
