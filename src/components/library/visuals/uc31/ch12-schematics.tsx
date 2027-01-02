import type { ReactNode } from 'react'
import { Arr, Cap, Dt, DiodeSym, Frame, Gnd, Res, T, VSrc, Wire, type Pt } from './shared'
import { Bjt } from './bjt-symbols'
import { OpAmpInv } from './ch10-schematics'

/** Schematic panels of UC31 chapter 12 (fixed viewBoxes at most 250 wide, 12-unit text). */

/* ───────────────────────── voltage-controlled current source (f12-5, i12-2, f11-7) ───────────────────────── */

/**
 * Op-amp with V_IN on the non-inverting input, a PNP pass transistor whose emitter (R_E to +15 V) feeds back to the
 * inverting input, and the collector into `load`: a resistor to −15 V or a timing capacitor to ground.
 * `live` adds I_E, I_C and V_C text under the drawing.
 */
export function VccsCircuit({ reLabel, load, live }: { reLabel: string; load: 'resistor' | 'capacitor'; live?: ReactNode }) {
  const cap = load === 'capacitor'
  return (
    <Frame
      w={250}
      h={cap ? 236 : 262}
      maxWidth={320}
      label={`Voltage-controlled current source: V IN drives the non-inverting input of an op-amp, the op-amp output drives the base of a PNP transistor, the emitter is connected through R E (${reLabel}) to plus 15 volts and also to the inverting input, and the collector current I C flows into ${cap ? 'the timing capacitor to ground' : 'the load R L to minus 15 volts'}. The voltage across R E is plus 15 volts minus V IN, so the emitter current is (15 minus V IN) over R E.`}
    >
      <T x={198} y={10} size={12}>+15 V</T>
      <Res a={[198, 14]} b={[198, 82]} role="c2" amp={5} zigs={6} />
      <T x={184} y={52} anchor="end" role="c2" bold>R_E</T>
      <T x={184} y={66} anchor="end" role="c2" size={12}>{reLabel}</T>
      <Arr from={[216, 26]} to={[216, 64]} role="c2" head={7} w={1.6} />
      <T x={222} y={50} anchor="start" size={12} role="c2">I_E</T>
      <OpAmpInv at={[56, 112]} w={56} h={56} />
      <Wire pts={[[112, 112], [140, 112]]} />
      <Bjt at={[170, 112]} kind="pnp" flip role="c1" />
      <T x={150} y={150} size={12} role="c1" bold>PNP</T>
      <Dt at={[198, 76]} r={3} />
      <Wire pts={[[198, 76], [30, 76], [30, 98], [56, 98]]} role="c3" />
      <Wire pts={[[56, 126], [14, 126]]} />
      <T x={10} y={120} anchor="start" bold size={12}>V_IN</T>
      <T x={128} y={96} size={12} role="muted">base</T>
      <Wire pts={[[198, 142], [198, 168]]} />
      <Arr from={[216, 152]} to={[216, 186]} role="c1" head={7} w={1.6} />
      <T x={222} y={170} anchor="start" size={12} role="c1">I_C</T>
      {cap ? (
        <g>
          <Cap a={[198, 168]} b={[198, 208]} role="c4" size={10} />
          <Gnd at={[198, 208]} />
          <T x={184} y={192} anchor="end" role="c4" bold>C</T>
        </g>
      ) : (
        <g>
          <Res a={[198, 168]} b={[198, 222]} role="c4" amp={5} zigs={5} />
          <Wire pts={[[198, 222], [198, 232]]} />
          <Wire pts={[[182, 232], [214, 232]]} />
          <T x={184} y={196} anchor="end" role="c4" bold>R_L</T>
          <T x={198} y={252} size={12}>−15 V</T>
        </g>
      )}
      {live}
    </Frame>
  )
}

/* ───────────────────────── f12-1: emitter-follower regulator in three stages ───────────────────────── */

const W1 = 200
const base: Pt = [40, 88]

function FollowerBody({ children }: { children: ReactNode }) {
  return (
    <g>
      <Wire pts={[[40, 16], [124, 16]]} />
      <T x={40} y={10} anchor="start" size={12}>V_CC</T>
      <Res a={[40, 16]} b={[40, 76]} role="c2" amp={5} zigs={6} />
      <Wire pts={[[40, 76], base]} />
      <Dt at={base} r={3} />
      <T x={52} y={30} anchor="start" size={12} role="c2" bold>R1</T>
      <Wire pts={[base, [66, 88]]} />
      <Bjt at={[96, 88]} kind="npn" role="c1" />
      <Wire pts={[[124, 58], [124, 16]]} />
      <Wire pts={[[124, 118], [160, 118]]} />
      <Dt at={[160, 118]} r={3} />
      <T x={150} y={108} size={12} anchor="end">v_L</T>
      <Res a={[160, 118]} b={[160, 176]} role="c4" amp={5} zigs={5} />
      <Gnd at={[160, 176]} />
      <T x={172} y={150} anchor="start" size={12} role="c4" bold>R_L</T>
      {children}
    </g>
  )
}

/** Panel (a). `live` replaces the symbolic branch-current labels by numbers in mA (the explorer i12-1). */
export function FollowerA({ live }: { live?: { i1: string; ib: string; iz: string; vz: string } }) {
  return (
    <Frame w={W1} h={206} maxWidth={250} label={`Panel a: V CC; R1 from V CC to the base node; a reverse-biased Zener${live ? ` of ${live.vz}` : ' of 6.2 volts'} from the base node to ground; an NPN transistor with collector at V CC, base at the base node and emitter at the output node v L; load R L from v L to ground. Currents in milliamperes: ${live ? `I1 ${live.i1} in R1, I B ${live.ib} into the base, I Z ${live.iz} in the Zener` : 'I1 in R1, I B into the base, I Z in the Zener'}.`}>
      <FollowerBody>
        <DiodeSym a={[40, 150]} b={[40, 88]} role="c1" zener />
        <Gnd at={[40, 150]} />
        <Arr from={[50, 36]} to={[50, 54]} role="c3" head={6} w={1.4} />
        <T x={58} y={54} anchor="start" size={12} role="c3">{live ? `I1 ${live.i1}` : 'I1'}</T>
        <Arr from={[44, 88]} to={[60, 88]} role="c3" head={6} w={1.4} />
        <T x={42} y={104} anchor="start" size={12} role="c3">{live ? `I_B ${live.ib}` : 'I_B'}</T>
        <Arr from={[56, 112]} to={[56, 132]} role="c3" head={6} w={1.4} />
        <T x={64} y={128} anchor="start" size={12} role="c3">{live ? `I_Z ${live.iz}` : 'I_Z'}</T>
        <T x={40} y={172} anchor="start" size={12} role="c1" bold>{['V_Z', live ? live.vz : '6.2 V']}</T>
      </FollowerBody>
    </Frame>
  )
}

export function FollowerB() {
  return (
    <Frame w={W1} h={206} maxWidth={250} label="Panel b: the Zener replaced by a source V Z 6.2 volts in series with r Z 10 ohms from the base node to ground. R1 is marked much larger than r Z. The rest of the circuit is unchanged.">
      <FollowerBody>
        <Res a={[40, 88]} b={[40, 124]} role="c2" amp={4} zigs={3} />
        <Wire pts={[[40, 124], [40, 136]]} />
        <VSrc at={[40, 148]} r={12} plus="up" role="c3" />
        <Wire pts={[[40, 160], [40, 166]]} />
        <Gnd at={[40, 166]} />
        <T x={54} y={106} anchor="start" size={12} role="c2" bold>r_Z</T>
        <T x={56} y={152} anchor="start" size={12} role="c3" bold>V_Z</T>
        <T x={52} y={52} anchor="start" size={12} role="muted">R1 ≫ r_Z</T>
      </FollowerBody>
    </Frame>
  )
}

export function FollowerC() {
  return (
    <Frame w={W1} h={206} maxWidth={250} label="Panel c: the equivalent seen by the load: a source of 5.6 volts in series with 0.196 ohms feeding R L 100 ohms. Valid for R L above R L min 18.9 ohms.">
      <Wire pts={[[40, 80], [160, 80]]} />
      <Res a={[40, 80]} b={[120, 80]} role="c2" amp={5} zigs={6} />
      <Dt at={[140, 80]} r={3} />
      <T x={80} y={66} size={12} role="c2" bold>0.196 Ω</T>
      <Wire pts={[[40, 80], [40, 108]]} />
      <VSrc at={[40, 120]} r={12} plus="up" role="c3" />
      <Wire pts={[[40, 132], [40, 146]]} />
      <Gnd at={[40, 146]} />
      <T x={56} y={124} anchor="start" size={12} role="c3" bold>5.6 V</T>
      <Wire pts={[[160, 80], [160, 90]]} />
      <Res a={[160, 80]} b={[160, 140]} role="c4" amp={5} zigs={5} />
      <Gnd at={[160, 140]} />
      <T x={172} y={114} anchor="start" size={12} role="c4" bold>R_L</T>
      <T x={150} y={70} size={12} anchor="end">v_L</T>
      <T x={100} y={182} size={12}>{['valid for R_L >', 'R_L,min = 18.9 Ω']}</T>
    </Frame>
  )
}

/* ───────────────────────── f12-4: adjustable series-pass regulator ───────────────────────── */

export function SeriesPassCircuit() {
  const mirrorQ2: Pt = [202, 138]
  return (
    <Frame
      w={250}
      h={276}
      maxWidth={340}
      label="Adjustable series-pass regulator. A transformer secondary of 12.6 volts rms, a bridge rectifier and C1 1500 microfarads make V in of about 16 volts. R1 1 kilohm from V in to a 6.8 volt Zener to ground sets the reference at the non-inverting input of an op-amp powered between V in and ground. The op-amp output drives the base of pass transistor Q1, whose collector is at V in and whose emitter goes through the sense resistor R S 0.62 ohms to the output V out. R f, a 10 kilohm potentiometer, runs from V out to the inverting input and R g 13 kilohms from the inverting input to ground. Inside a dashed box, the current limiter: Q2 has its base at the Q1 emitter, its emitter at V out and its collector at the base of Q1. C2 is at the output."
    >
      <rect x={6} y={30} width={52} height={76} rx={3} fill="none" strokeWidth={1.6} style={{ stroke: 'var(--color-ink-muted)' }} />
      <T x={32} y={48} size={12}>{['12.6 V', 'rms', 'bridge', 'C1']}</T>
      <Wire pts={[[58, 40], [58, 20], [240, 20]]} />
      <Wire pts={[[32, 106], [32, 112]]} />
      <Gnd at={[32, 112]} />
      <T x={150} y={12} size={12}>V_in ≈ 16 V</T>
      {/* reference */}
      <Res a={[88, 20]} b={[88, 70]} role="c2" amp={5} zigs={5} />
      <Wire pts={[[88, 70], [88, 78]]} />
      <Dt at={[88, 78]} r={3} />
      <DiodeSym a={[88, 130]} b={[88, 78]} role="c3" zener />
      <Gnd at={[88, 130]} />
      <T x={96} y={46} anchor="start" role="c2" bold>R1</T>
      <T x={98} y={98} anchor="start" role="c3" bold>6.8 V</T>
      {/* op-amp */}
      <polygon points="132,64 176,92 132,120" strokeWidth={1.8} strokeLinejoin="round" style={{ fill: 'var(--color-paper)', stroke: 'var(--lib-c1)' }} />
      <T x={140} y={83} bold size={14}>+</T>
      <T x={140} y={115} bold size={14}>−</T>
      <Wire pts={[[88, 78], [132, 78]]} />
      <Wire pts={[[154, 78], [154, 20]]} />
      <Dt at={[154, 20]} r={3} />
      <Wire pts={[[154, 106], [154, 124]]} />
      <Gnd at={[154, 124]} />
      {/* Q1 */}
      <Wire pts={[[176, 92], [182, 92]]} />
      <Bjt at={[212, 92]} kind="npn" role="c1" />
      <Wire pts={[[240, 62], [240, 20]]} />
      <Dt at={[179, 92]} r={3} />
      <T x={200} y={72} size={12} role="c1" bold>Q1</T>
      {/* limiter */}
      <rect x={164} y={100} width={84} height={124} rx={3} fill="none" strokeWidth={1.4} strokeDasharray="6 4" style={{ stroke: 'var(--lib-c4)' }} />
      <Wire pts={[[240, 122], [240, 150]]} />
      <Dt at={[240, 138]} r={3} />
      <Wire pts={[[240, 138], [232, 138]]} role="c4" />
      <g transform={`translate(${2 * mirrorQ2[0]} 0) scale(-1 1)`}>
        <Bjt at={mirrorQ2} kind="npn" role="c4" />
      </g>
      <Wire pts={[[174, 108], [179, 108], [179, 92]]} role="c4" />
      <Wire pts={[[174, 168], [174, 216]]} role="c4" />
      <T x={222} y={124} size={12} role="c4" bold>Q2</T>
      <Res a={[240, 150]} b={[240, 204]} role="c4" amp={5} zigs={5} />
      <Wire pts={[[240, 204], [240, 216]]} />
      <T x={228} y={182} anchor="end" role="c4" bold>R_S</T>
      <T x={246} y={238} anchor="end" role="c4">{['current limit', "(author's", 'supplement)']}</T>
      {/* feedback */}
      <Wire pts={[[118, 106], [132, 106]]} />
      <Wire pts={[[118, 106], [118, 158]]} />
      <Dt at={[118, 124]} r={3} />
      <Wire pts={[[118, 124], [102, 124]]} />
      <Res a={[102, 124]} b={[102, 172]} role="c2" amp={4} zigs={4} />
      <Gnd at={[102, 172]} />
      <T x={94} y={152} anchor="end" role="c2" bold>R_g</T>
      <Res a={[118, 158]} b={[118, 206]} role="c2" amp={4} zigs={4} />
      <Wire pts={[[118, 206], [118, 216]]} />
      <T x={126} y={186} anchor="start" role="c2" bold>R_f</T>
      {/* output */}
      <Wire pts={[[100, 216], [246, 216]]} />
      <Dt at={[174, 216]} r={3} />
      <Dt at={[240, 216]} r={3} />
      <T x={94} y={220} anchor="end" bold>V_out</T>
      <Dt at={[140, 216]} r={3} />
      <Cap a={[140, 216]} b={[140, 250]} role="c1" size={9} />
      <Gnd at={[140, 250]} />
      <T x={152} y={238} anchor="start" size={12}>C2</T>
    </Frame>
  )
}
