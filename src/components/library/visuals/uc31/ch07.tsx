import { useId, useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, Toggle } from '@/components/long-form/chart-kit'
import { Plane, PlaneText, Poly, Segment } from '@/components/library/viz-kit'
import { Curve, HLine, VLine, sampleFn } from '@/components/library/plot-kit'
import { Axes, Check, Clipped, Fig, Frame, Key, Marks, NumFld, Panel, PanelGrid, T, Table, fix, linTicks, sig, type Pt } from './shared'
import { Compound, FollowerCircuit, HalfCircuit, Lab5Blocks, MirrorCircuit, PairCircuit } from './ch07-schematics'
import { mn } from './bode'
import {
  CMRR_CASES,
  CROSS_DEFAULT,
  PAIR_DEFAULT,
  TAIL_OPTIONS,
  bareCurrents,
  bareDifference,
  classB,
  crossover,
  effA,
  effAB,
  effB,
  heatB,
  originSlope,
  pairCurrents,
  pairGains,
  pairReadout,
  stageDrive,
  tailFor,
  type CrossResult,
  type CrossState,
  type PairState,
  type TailKind,
} from './math-ch07'

/** UC31 chapter 7 — differential pairs and power amplifiers (f7-1 … f7-9, i7-1, i7-2). Maths in ./math-ch07. */

const mA = (a: number) => a * 1e3

/* ───────────────────────── f7-1 ───────────────────────── */

function F71() {
  const IX = 0.94
  const c1 = useMemo(() => sampleFn((v) => bareCurrents(v, IX)[0], -150, 150, 240), [])
  const c2 = useMemo(() => sampleFn((v) => bareCurrents(v, IX)[1], -150, 150, 240), [])
  const diff = useMemo(() => sampleFn((v) => bareDifference(v, IX), 0, 150, 160), [])
  const marks: Pt[] = [[10, 0.179], [26, 0.434], [100, 0.9]]
  return (
    <Fig
      id="f7-1"
      number="7.1"
      title="The long-tailed pair: two transistors share one tail current, and an input difference only moves the current from one side to the other."
      note="Right panel: each collector current against the input difference; their sum stays equal to the tail current. A difference of about four times V_T (100 mV) sends nearly all the current to one side."
    >
      <PanelGrid>
        <Panel title="The circuit">
          <PairCircuit />
        </Panel>
        <Panel title="Collector currents against v_d = v_in+ − v_in−">
          <Plane
            bare
            clip={false}
            equal={false}
            x={[-150, 150]}
            y={[0, 1.05]}
            aspect={0.95}
            maxHeight={360}
            label="Collector currents in milliamperes, 0 to 1, against the input difference from minus 150 to plus 150 millivolts for a tail current of 0.94 milliamperes. I C1 rises from zero to 0.94 along a tanh-shaped curve and I C2 falls from 0.94 to zero; they cross at 0.47 milliamperes at zero difference and their sum is the flat dashed line at 0.94. The difference I C1 minus I C2 is marked at 10 millivolts, 0.179 milliamperes; 26 millivolts, 0.434 milliamperes; and 100 millivolts, 0.90 milliamperes. The band below 9 millivolts is linear to one per cent."
          >
            <Axes x={[-150, 150]} y={[0, 1.05]} xTicks={[-150, -100, -50, 0, 50, 100, 150].map((v) => ({ v, label: mn(v) }))} yTicks={[0, 0.2, 0.4, 0.6, 0.8, 1].map((v) => ({ v, label: String(v) }))} xLabel="v_d (mV)" yLabel="I_C (mA)" />
            <Clipped>
              <Poly pts={[[-9, 0], [9, 0], [9, 1.05], [-9, 1.05]]} series="lib-c4" opacity={0.22} width={0} />
              <HLine y={IX} series="lib-ink" dashed width={1.6} />
              <Curve pts={diff} series="lib-c3" dotted width={2.4} />
              <Curve pts={c1} series="lib-c1" width={2.8} />
              <Curve pts={c2} series="lib-c2" width={2.8} />
            </Clipped>
            <Marks pts={marks} series="lib-c3" r={4} titles={['v_d = 10 mV: I_C1 − I_C2 = 0.179 mA', 'v_d = 26 mV: I_C1 − I_C2 = 0.434 mA', 'v_d = 100 mV: I_C1 − I_C2 = 0.90 mA']} />
            <PlaneText at={[10, 0.179]} anchor="start" offset={[8, 16]} series="lib-c3">0.179</PlaneText>
            <PlaneText at={[26, 0.434]} anchor="start" offset={[8, 16]} series="lib-c3">0.434</PlaneText>
            <PlaneText at={[100, 0.9]} anchor="end" offset={[-8, 18]} series="lib-c3">0.90 mA</PlaneText>
            <PlaneText at={[-148, IX]} anchor="start" offset={[2, -6]}>I_X = I_C1 + I_C2</PlaneText>
            <PlaneText at={[-60, 0.0]} anchor="end" offset={[-4, -22]} series="lib-c1">I_C1</PlaneText>
            <PlaneText at={[60, 0.0]} anchor="start" offset={[4, -22]} series="lib-c2">I_C2</PlaneText>
            <PlaneText at={[0, 0.3]} anchor="middle" offset={[0, 0]}>linear to 1 %</PlaneText>
            <PlaneText at={[0, 0.3]} anchor="middle" offset={[0, 14]}>|v_d| &lt; 9 mV</PlaneText>
          </Plane>
        </Panel>
      </PanelGrid>
      <Key
        items={[
          { role: 'c1', text: 'I_C1' },
          { role: 'c2', text: 'I_C2' },
          { role: 'c3', text: 'I_C1 − I_C2 (marked points)', dashed: true },
          { role: 'ink', text: 'I_X = 0.94 mA', dashed: true },
          { role: 'c4', text: 'shaded: linear to 1 %' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i7-1 ───────────────────────── */

const smallCurrent = (i: number) => (i < 0.01e-3 ? '< 0.01 mA' : `${fix(mA(i), 4)} mA`)
/** Common-mode gain: four significant figures, three once it is below 0.01 in size (the spec shows −0.00203). */
const acmText = (a: number) => sig(a, Math.abs(a) < 0.01 ? 3 : 4)

function I71() {
  const [s, setS] = useState<PairState>(PAIR_DEFAULT)
  const set = <K extends keyof PairState>(k: K) => (v: PairState[K]) => setS((o) => ({ ...o, [k]: v }))
  const r = useMemo(() => pairReadout(s), [s])
  const curves = useMemo(() => {
    const pts = sampleFn((v) => v, -150, 150, 120).map(([v]) => v)
    const two = pts.map((v) => pairCurrents(v, r.ix, s.rE))
    return {
      i1: pts.map((v, k) => [v, mA(two[k][0])] as Pt),
      i2: pts.map((v, k) => [v, mA(two[k][1])] as Pt),
      d: pts.map((v, k) => [v, mA(two[k][0] - two[k][1])] as Pt),
      bare: pts.map((v) => [v, mA(bareDifference(v, r.ix))] as Pt),
    }
  }, [r.ix, s.rE])
  const top = 1.1
  return (
    <Fig
      id="i7-1"
      number="7.2"
      kind="Interactive"
      title="Steer the tail current and read off the gains: differential input, emitter resistors and three kinds of tail."
      note="Left: the two collector currents as the input difference is changed. Right: the same current difference with and without emitter resistors. Gains and CMRR come from the half-circuit formulas of Section 7.3."
    >
      <ControlGrid>
        <NumFld label="Differential input v_d" unit="mV" value={s.vd} min={-150} max={150} step={1} onChange={set('vd')} />
        <NumFld label="Emitter resistor R_E (each side)" unit="Ω" value={s.rE} min={0} max={1000} step={10} onChange={set('rE')} />
        <Toggle label="Tail" value={s.tail} onChange={(v) => set('tail')(v as TailKind)} options={TAIL_OPTIONS.map((o) => ({ value: o.value, label: o.label }))} />
      </ControlGrid>
      <div className="mt-3">
        <ResetButton onClick={() => setS(PAIR_DEFAULT)} />
      </div>
      <PanelGrid>
        <Panel title="Collector currents">
          <Plane
            bare
            clip={false}
            equal={false}
            x={[-150, 150]}
            y={[0, top]}
            aspect={0.95}
            maxHeight={340}
            label={`Collector currents against the input difference for a tail current of ${fix(mA(r.ix), 4)} milliamperes and emitter resistors of ${s.rE} ohms. At v_d ${s.vd} millivolts I C1 is ${smallCurrent(r.i1)} and I C2 is ${smallCurrent(r.i2)}.`}
          >
            <Axes x={[-150, 150]} y={[0, top]} xTicks={[-150, -75, 0, 75, 150].map((v) => ({ v, label: mn(v) }))} yTicks={linTicks(0, top, 5)} xLabel="v_d (mV)" yLabel="I_C (mA)" />
            <Clipped>
              <VLine x={s.vd} series="lib-ink" dotted />
              <HLine y={mA(r.ix)} series="lib-ink" dashed width={1.4} />
              <Curve pts={curves.i1} series="lib-c1" width={2.6} />
              <Curve pts={curves.i2} series="lib-c2" width={2.6} />
            </Clipped>
            <Marks pts={[[s.vd, mA(r.i1)]]} series="lib-c1" r={5.5} titles={[`I_C1 = ${smallCurrent(r.i1)}`]} />
            <Marks pts={[[s.vd, mA(r.i2)]]} series="lib-c2" r={5.5} titles={[`I_C2 = ${smallCurrent(r.i2)}`]} />
            <PlaneText at={[-148, mA(r.ix)]} anchor="start" offset={[2, -6]}>I_X</PlaneText>
          </Plane>
        </Panel>
        <Panel title="Current difference I_C1 − I_C2">
          <Plane
            bare
            clip={false}
            equal={false}
            x={[-150, 150]}
            y={[-top, top]}
            aspect={0.95}
            maxHeight={340}
            label={`Current difference I C1 minus I C2 in milliamperes against v_d, with emitter resistors of ${s.rE} ohms (solid), compared with the bare pair (dashed tanh curve). The operating point at v_d ${s.vd} millivolts is ${fix(mA(r.diff), 4)} milliamperes.`}
          >
            <Axes x={[-150, 150]} y={[-top, top]} xTicks={[-150, -75, 0, 75, 150].map((v) => ({ v, label: mn(v) }))} yTicks={linTicks(-top, top, 5)} xLabel="v_d (mV)" yLabel="ΔI (mA)" />
            <Clipped>
              <VLine x={s.vd} series="lib-ink" dotted />
              <HLine y={0} series="lib-ink" dotted />
              <Curve pts={curves.bare} series="lib-c4" dashed width={1.8} />
              <Curve pts={curves.d} series="lib-c3" width={2.8} />
            </Clipped>
            <Marks pts={[[s.vd, mA(r.diff)]]} series="lib-c3" r={5.5} titles={[`I_C1 − I_C2 = ${fix(mA(r.diff), 4)} mA`]} />
          </Plane>
        </Panel>
      </PanelGrid>
      <Key items={[{ role: 'c1', text: 'I_C1' }, { role: 'c2', text: 'I_C2' }, { role: 'c3', text: 'I_C1 − I_C2 with the chosen R_E' }, { role: 'c4', text: 'bare pair (R_E = 0), same tail current', dashed: true }]} />
      <StatGrid cols={3} className="mt-4">
        <Stat label="I_C1" value={smallCurrent(r.i1)} sub={`tail current I_X = ${fix(mA(r.ix), 4)} mA`} />
        <Stat label="I_C2" value={smallCurrent(r.i2)} />
        <Stat label="I_C1 − I_C2" value={`${fix(mA(r.diff), 4)} mA`} />
        <Stat label="Differential gain A_d" value={fix(r.ad, 2)} sub={`r_e = ${fix(r.re, 1)} Ω`} />
        <Stat label="Common-mode gain A_cm" value={acmText(r.acm)} sub={`R_tail = ${tailFor(s.tail, s.rE).rTail >= 1e6 ? `${fix(tailFor(s.tail, s.rE).rTail / 1e6, 2)} MΩ` : `${fix(tailFor(s.tail, s.rE).rTail / 1e3, 1)} kΩ`}`} />
        <Stat label="CMRR" value={`${fix(r.cmrrDb, 1)} dB`} sub={`|A_d / A_cm| = ${sig(r.cmrr, 4)}`} />
      </StatGrid>
      <div className="mt-2 space-y-1 text-sm text-ink-muted" aria-live="polite">
        {s.rE === 0 ? <p>bare pair: linear only for |v_d| below about 9 mV</p> : null}
        <p>Tail model: {TAIL_OPTIONS.find((o) => o.value === s.tail)?.label}; R_C = 12 kΩ on each side, small-signal formulas of Section 7.3.</p>
      </div>
    </Fig>
  )
}

/* ───────────────────────── f7-2 ───────────────────────── */

function F72() {
  const g = pairGains('resistor', 470)
  return (
    <Fig
      id="f7-2"
      number="7.3"
      title="Half-circuits: for a differential input the emitter is a virtual ground; for a common-mode input the tail resistance appears doubled in each emitter."
      note="Left: what the pair does to the difference of the inputs. Right: what it does to their average. The single extra element in the right circuit, 2R_x, is the reason a better tail improves the rejection."
    >
      <PanelGrid>
        <Panel title="Differential input">
          <HalfCircuit mode="diff" />
        </Panel>
        <Panel title="Common-mode input">
          <HalfCircuit mode="cm" />
        </Panel>
      </PanelGrid>
      <p className="mt-3 text-sm text-ink">
        CMRR = A_d / A_cm = 1/2 + R_x / (r_e + R_E) = {fix(g.cmrr, 2)} ({fix(g.cmrrDb, 1)} dB)
      </p>
    </Fig>
  )
}

/* ───────────────────────── f7-3 ───────────────────────── */

function F73() {
  return (
    <Fig
      id="f7-3"
      number="7.4"
      title="The current mirror: a diode-connected transistor sets the base-emitter voltage, and the output transistor copies its current."
      note="The reference branch (left) sets the base-emitter voltage; the output transistor (right) copies the collector current. Small arrows at the bases are the base currents that make the copy a little smaller than the reference."
    >
      <MirrorCircuit />
      <p className="mt-2 text-sm text-ink-muted">Equal base-emitter voltages give equal collector currents, apart from the two base currents (I_B = I_C/200) and the Early effect.</p>
    </Fig>
  )
}

/* ───────────────────────── f7-4 ───────────────────────── */

const TAIL_ROLE: Record<TailKind, 'lib-c1' | 'lib-c2' | 'lib-c3'> = { resistor: 'lib-c1', mirror: 'lib-c2', source: 'lib-c3' }
const TAIL_NAME: Record<TailKind, string> = { resistor: 'Resistor tail', mirror: 'Mirror tail', source: 'Transistor source' }

function F74() {
  const uid = useId().replace(/:/g, '')
  const x0 = 6
  const W = 170
  const rowH = 58
  const top = 8
  const rows = CMRR_CASES.map((c) => ({ ...c, g: pairGains(c.tail, c.rE) }))
  const H = top + rows.length * rowH + 34
  const axis = [0, 25, 50, 75, 100]
  return (
    <Fig
      id="f7-4"
      number="7.5"
      title="Common-mode rejection of six tail and emitter-resistor combinations."
      note="Model values for the lab conditions (±15 V, R_C = 12 kΩ, tail current about 0.94 mA). Measured values for the best tails will be lower because of stray capacitance and mismatch."
    >
      <Frame
        w={260}
        h={H}
        maxWidth={380}
        label={`Horizontal bars of common-mode rejection in decibels, axis 0 to 100: ${rows.map((r) => `${TAIL_NAME[r.tail]} with R_E ${r.rE} ohms ${fix(r.g.cmrrDb, 1)} dB, A d ${fix(r.g.ad, 2)}, A cm ${acmText(r.g.acm)}`).join('; ')}.`}
      >
        <defs>
          {(['lib-c1', 'lib-c2', 'lib-c3'] as const).map((s) => (
            <pattern key={s} id={`${uid}-${s}`} width={5} height={5} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width={5} height={5} style={{ fill: 'var(--color-paper)' }} />
              <line x1={0} y1={0} x2={0} y2={5} strokeWidth={2.4} style={{ stroke: `var(--${s})` }} />
            </pattern>
          ))}
        </defs>
        {axis.map((a) => (
          <g key={a}>
            <line x1={x0 + (W * a) / 100} x2={x0 + (W * a) / 100} y1={top} y2={top + rows.length * rowH} strokeWidth={1} className="stroke-line" />
            <T x={x0 + (W * a) / 100} y={top + rows.length * rowH + 16} role="muted" size={11}>{String(a)}</T>
          </g>
        ))}
        <T x={x0 + W / 2} y={top + rows.length * rowH + 30} role="muted" size={11}>CMRR (dB)</T>
        {rows.map((r, k) => {
          const y = top + k * rowH
          const s = TAIL_ROLE[r.tail]
          const w = (W * r.g.cmrrDb) / 100
          return (
            <g key={k}>
              <T x={x0} y={y + 12} anchor="start" bold>{`${TAIL_NAME[r.tail]}, R_E = ${r.rE === 0 ? '0' : '470 Ω'}`}</T>
              <rect x={x0} y={y + 18} width={w} height={16} strokeWidth={1.8} style={{ fill: r.rE === 0 ? `url(#${uid}-${s})` : `var(--${s})`, stroke: `var(--${s})` }} />
              <T x={x0 + w + 5} y={y + 31} anchor="start" bold>{`${fix(r.g.cmrrDb, 1)} dB`}</T>
              <T x={x0} y={y + 50} anchor="start" size={11} role="muted">{`A_d ${fix(r.g.ad, 2)}, A_cm ${acmText(r.g.acm)}`}</T>
            </g>
          )
        })}
      </Frame>
      <Key items={[{ role: 'c1', text: 'resistor tail' }, { role: 'c2', text: 'current mirror' }, { role: 'c3', text: 'transistor current source' }]} />
      <p className="mt-1 text-sm text-ink-muted">Solid bars: R_E = 470 Ω. Hatched bars: R_E = 0.</p>
    </Fig>
  )
}

/* ───────────────────────── f7-5 ───────────────────────── */

function F75() {
  const wave = useMemo(() => sampleFn((d) => 9 * Math.sin((d * Math.PI) / 180), 0, 360, 180), [])
  const pos = wave.filter((p) => p[0] <= 180)
  const neg = wave.filter((p) => p[0] >= 180)
  return (
    <Fig
      id="f7-5"
      number="7.6"
      title="The complementary emitter follower: the NPN pushes current into the load on positive half-cycles and the PNP pulls it out on negative ones."
      note="The stage is two emitter followers that take turns. The lower panels show the conducting path for each polarity of the input."
    >
      <PanelGrid>
        <Panel title="The stage (R_E = 5.6 Ω, R_L = 100 Ω, ±12 V)">
          <FollowerCircuit mode="both" />
        </Panel>
        <Panel title="v_out for a 9 V peak sine">
          <Plane
            bare
            clip={false}
            equal={false}
            x={[0, 360]}
            y={[-10.5, 10.5]}
            aspect={0.85}
            maxHeight={300}
            label="Output waveform of a 9 volt peak sine against angle from 0 to 360 degrees, with a peak load current of 90 milliamperes. The NPN conducts from 0 to 180 degrees (positive half, colour one) and the PNP from 180 to 360 degrees (negative half, colour two)."
          >
            <Axes x={[0, 360]} y={[-10.5, 10.5]} xTicks={[0, 90, 180, 270, 360].map((v) => ({ v, label: `${v}°` }))} yTicks={[-9, 0, 9].map((v) => ({ v, label: mn(v) }))} yTicksR={[-9, 0, 9].map((v) => ({ v, label: `${mn(v * 10)} mA` }))} xLabel="angle" yLabel="v_out (V)" />
            <Clipped>
              <HLine y={0} series="lib-ink" dotted />
              <Curve pts={pos} series="lib-c1" width={3} />
              <Curve pts={neg} series="lib-c2" width={3} />
            </Clipped>
            <PlaneText at={[90, 9]} anchor="middle" offset={[0, -8]} series="lib-c1">NPN on</PlaneText>
            <PlaneText at={[270, -9]} anchor="middle" offset={[0, 16]} series="lib-c2">PNP on</PlaneText>
          </Plane>
        </Panel>
        <Panel title="v_in > 0: NPN conducts">
          <FollowerCircuit mode="pos" />
        </Panel>
        <Panel title="v_in < 0: PNP conducts">
          <FollowerCircuit mode="neg" />
        </Panel>
      </PanelGrid>
    </Fig>
  )
}

/* ───────────────────────── f7-6 ───────────────────────── */

function F76() {
  const RL = 100
  const mk = (iq: number): Pt[] => sampleFn((v) => v, -2.4, 2.4, 240).map(([v]) => [stageDrive(v, iq, RL), v] as Pt)
  const b = useMemo(() => sampleFn(classB, -2.2, 2.2, 440), [])
  const ab = useMemo(() => mk(1e-3), [])
  const a = useMemo(() => mk(50e-3), [])
  const slope = originSlope(1e-3, RL)
  return (
    <Fig
      id="f7-6"
      number="7.7"
      title="Transfer characteristic of the output stage: dead zone (Class B), bias (Class AB) and always-on (Class A)."
      note="Output against drive voltage for the same stage with three different quiescent currents. The bare Class B stage ignores inputs within 0.65 V of zero; the biased stages follow the input through the crossover."
    >
      <Plane
        bare
        clip={false}
        equal={false}
        x={[-2, 2]}
        y={[-2, 2]}
        aspect={0.85}
        maxHeight={440}
        label={`Output voltage against drive voltage, both from minus 2 to plus 2 volts, load 100 ohms. Bare Class B is flat at zero for drive within 0.65 volts of zero (the dead zone) and then follows the input offset by 0.65 volts. Class AB with 1 milliampere and Class A with 50 milliamperes follow the ideal line v out equals v d closely through zero; the slope at the origin of the Class AB curve is ${slope.toFixed(3)}.`}
      >
        <Axes x={[-2, 2]} y={[-2, 2]} xTicks={[-2, -1, 0, 1, 2].map((v) => ({ v, label: mn(v) }))} yTicks={[-2, -1, 0, 1, 2].map((v) => ({ v, label: mn(v) }))} xLabel="v_d (V)" yLabel="v_out (V)" zeroAxes />
        <Clipped>
          <Poly pts={[[-0.65, -2], [0.65, -2], [0.65, 2], [-0.65, 2]]} series="lib-c1" opacity={0.1} width={0} />
          <Curve pts={[[-2, -2], [2, 2]]} series="lib-ink" dashed width={1.2} />
          <Curve pts={b} series="lib-c1" width={2.8} />
          <Curve pts={ab} series="lib-c2" width={2.6} />
          <Curve pts={a} series="lib-c3" width={2.2} />
        </Clipped>
        <PlaneText at={[0, 1.6]} anchor="middle" series="lib-c1">dead zone |v_d| &lt; 0.65 V</PlaneText>
        <Segment a={[-0.65, 1.3]} b={[0.65, 1.3]} className="stroke-[var(--lib-c1)]" width={2} />
        <PlaneText at={[0.1, 0]} anchor="start" offset={[8, 40]}>{`slope at origin ${slope.toFixed(3)}`}</PlaneText>
        <PlaneText at={[0.1, 0]} anchor="start" offset={[8, 54]}>(Class AB, I_q = 1 mA)</PlaneText>
      </Plane>
      <Key
        items={[
          { role: 'c1', text: 'Class B (bare)' },
          { role: 'c2', text: 'Class AB, I_q = 1 mA' },
          { role: 'c3', text: 'Class A, I_q = 50 mA' },
          { role: 'ink', text: 'ideal line v_out = v_d', dashed: true },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f7-7 ───────────────────────── */

function F77() {
  const xs = useMemo(() => Array.from({ length: 61 }, (_, k) => 0.005 + (0.995 * k) / 60), [])
  const ab = useMemo(() => xs.map((x) => [x, effAB(x) * 100] as Pt), [xs])
  const b = useMemo(() => sampleFn((x) => effB(x) * 100, 0, 1, 60), [])
  const a = useMemo(() => sampleFn((x) => effA(x) * 100, 0, 1, 60), [])
  const heat = useMemo(() => sampleFn(heatB, 0, 1, 120), [])
  const xm = 2 / Math.PI
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((v) => ({ v, label: String(v) }))
  return (
    <Fig
      id="f7-7"
      number="7.8"
      title="Efficiency and transistor heating against output amplitude for Class A, Class AB and Class B."
      note="Left: the fraction of the supply power that reaches the load. Right: the heat in one output transistor as a fraction of its worst case; the worst case is at a moderate output, not at full output."
    >
      <PanelGrid>
        <Panel title="Efficiency">
          <Plane
            bare
            clip={false}
            equal={false}
            x={[0, 1]}
            y={[0, 100]}
            aspect={0.95}
            maxHeight={340}
            label="Efficiency in per cent against V p over V CC from 0 to 1. Class B rises linearly as pi over 4 times x to 78.5 per cent; Class A rises as x over 4 to 25 per cent; Class AB with 5 milliamperes quiescent current, 12 volts and 100 ohms lies just below Class B and is 57.5 per cent at x equal to 0.75."
          >
            <Axes x={[0, 1]} y={[0, 100]} xTicks={ticks} yTicks={[0, 25, 50, 75, 100].map((v) => ({ v, label: String(v) }))} xLabel="V_p / V_CC" yLabel="η (%)" />
            <Clipped>
              <Curve pts={a} series="lib-c3" width={2.6} />
              <Curve pts={b} series="lib-c1" width={2.6} />
              <Curve pts={ab} series="lib-c2" width={2.6} />
            </Clipped>
            <Marks pts={[[0.75, effAB(0.75) * 100]]} series="lib-c2" r={4.5} titles={['Class AB at V_p = 9 V: 57.5 %']} />
            <PlaneText at={[0.75, 57.5]} anchor="end" offset={[-8, 24]} series="lib-c2">57.5 %</PlaneText>
            <PlaneText at={[1, 78.5]} anchor="end" offset={[-4, -8]} series="lib-c1">78.5 %</PlaneText>
            <PlaneText at={[1, 25]} anchor="end" offset={[-4, -8]} series="lib-c3">25 % max</PlaneText>
          </Plane>
        </Panel>
        <Panel title="Heat in one Class B transistor">
          <Plane
            bare
            clip={false}
            equal={false}
            x={[0, 1]}
            y={[0, 1.1]}
            aspect={0.95}
            maxHeight={340}
            label="Dissipation per transistor, normalised to V CC squared over pi squared R L, against V p over V CC from 0 to 1: pi x minus pi squared over 4 times x squared. It peaks at 1 when x equals 2 over pi, 0.637, and falls to 0.43 at full output."
          >
            <Axes x={[0, 1]} y={[0, 1.1]} xTicks={ticks} yTicks={[0, 0.25, 0.5, 0.75, 1].map((v) => ({ v, label: String(v) }))} xLabel="V_p / V_CC" yLabel="P_T (normalised)" />
            <Clipped>
              <VLine x={xm} series="lib-ink" dashed width={1.4} />
              <Curve pts={heat} series="lib-c1" width={2.8} />
            </Clipped>
            <Marks pts={[[xm, 1]]} series="lib-c1" r={4.5} titles={['peak at V_p = 2V_CC/π: 1.0']} />
            <PlaneText at={[xm, 0.5]} anchor="start" offset={[6, 0]}>x = 2/π = 0.637</PlaneText>
          </Plane>
        </Panel>
      </PanelGrid>
      <Key items={[{ role: 'c1', text: 'Class B' }, { role: 'c2', text: 'Class AB (I_q = 5 mA, V_CC = 12 V, R_L = 100 Ω)' }, { role: 'c3', text: 'Class A (bias set for each amplitude)' }]} />
    </Fig>
  )
}

/* ───────────────────────── i7-2 ───────────────────────── */

const sinLine = (amp: number, a0: number, a1: number, n = 160): Pt[] => sampleFn((t) => amp * Math.sin(t), a0, a1, n)

function I72() {
  const [s, setS] = useState<CrossState>(CROSS_DEFAULT)
  const set = <K extends keyof CrossState>(k: K) => (v: CrossState[K]) => setS((o) => ({ ...o, [k]: v }))
  const res = useMemo(() => crossover(s), [s])
  const [last, setLast] = useState<CrossResult | null>(res)
  if (res && res !== last) setLast(res)
  const ok = res !== null
  const r = res ?? last
  const amp = r ? r.harmonics[0] : 1
  const two = useMemo(() => {
    if (!r) return { drive: [] as Pt[], out: [] as Pt[] }
    const drive: Pt[] = []
    const out: Pt[] = []
    for (let rep = 0; rep < 2; rep++)
      r.theta.forEach((th, k) => {
        if (k % 2 === 0) {
          drive.push([th + rep * 2 * Math.PI, r.drive[k]])
          out.push([th + rep * 2 * Math.PI, r.out[k]])
        }
      })
    return { drive, out }
  }, [r])
  const zoom = useMemo(() => {
    if (!r) return { drive: [] as Pt[], out: [] as Pt[] }
    const w = 0.3
    const drive: Pt[] = []
    const out: Pt[] = []
    r.theta.forEach((th, k) => {
      const t = th > Math.PI ? th - 2 * Math.PI : th
      if (Math.abs(t) <= w) {
        drive.push([t, r.drive[k]])
        out.push([t, r.out[k]])
      }
    })
    drive.sort((p, q) => p[0] - q[0])
    out.sort((p, q) => p[0] - q[0])
    return { drive, out }
  }, [r])
  const yMax = Math.max(s.vp * 1.1, 0.2)
  const zMax = Math.max(0.06 * s.vp * 1.0, 1e-3)
  const bars = useMemo(() => (r ? r.harmonics.slice(1).map((h, k) => ({ n: k + 2, pct: (100 * h) / r.harmonics[0] })) : []), [r])
  const bMax = Math.max(0.01, ...bars.map((b) => b.pct))
  const bTop = bMax * 1.15
  const thd = r ? r.thd : 0
  const thdText = !r ? '—' : thd < 0.001 ? '< 0.001 %' : `${sig(thd, 2)} %`
  return (
    <Fig
      id="i7-2"
      number="7.9"
      kind="Interactive"
      title="Crossover distortion: change the quiescent current and the feedback and watch the output waveform."
      note="The dashed curve is the drive; the solid curve is the output. With a tiny quiescent current the output has a notch at each zero crossing. Raising I_q fills it in but raises the supply power; feedback with a high open-loop gain hides the notch at the price of a demand on the op-amp's speed, which this model does not include."
    >
      <ControlGrid>
        <NumFld label="Drive peak V_p" unit="V" value={s.vp} min={0.1} max={10} step={0.1} onChange={set('vp')} />
        <NumFld label="Quiescent current I_q" unit="mA" value={s.iqMa} min={0.01} max={50} log sigFigs={3} onChange={set('iqMa')} />
        <NumFld label="Load R_L" unit="Ω" value={s.rl} min={8} max={1000} step={1} onChange={set('rl')} />
        <div className="grid content-start gap-2">
          <Check label="Feedback on" checked={s.feedback} onChange={set('feedback')} />
        </div>
        <NumFld label="Open-loop gain A" value={s.a} min={10} max={10000} log sigFigs={3} inactive={!s.feedback} onActivate={() => set('feedback')(true)} onChange={set('a')} />
      </ControlGrid>
      <div className="mt-3">
        <ResetButton onClick={() => setS(CROSS_DEFAULT)} />
      </div>
      {!ok ? (
        <p role="status" className="mt-2 text-sm text-accent">model out of range (showing the last good plot)</p>
      ) : null}
      <PanelGrid>
        <Panel title="Output over two cycles">
          <Plane
            bare
            clip={false}
            equal={false}
            x={[0, 4 * Math.PI]}
            y={[-yMax, yMax]}
            aspect={0.7}
            maxHeight={300}
            label={`Output waveform over two cycles for a ${s.vp} volt drive peak, quiescent current ${s.iqMa} milliamperes, ${s.feedback ? `with feedback, open-loop gain ${s.a}` : 'without feedback'}. Output peak ${r ? fix(r.peak, 3) : '—'} volts, distortion ${thdText}. The dashed curve is the drive, the thin curve the ideal sine of the fundamental amplitude.`}
          >
            <Axes x={[0, 4 * Math.PI]} y={[-yMax, yMax]} xTicks={[0, 1, 2, 3, 4].map((v) => ({ v: v * Math.PI, label: v === 0 ? '0' : `${v}π` }))} yTicks={linTicks(-yMax, yMax, 4)} xLabel="angle" yLabel="V" />
            <Clipped>
              <HLine y={0} series="lib-ink" dotted />
              <Curve pts={sinLine(amp, 0, 4 * Math.PI, 240)} series="lib-ink" width={1} opacity={0.6} />
              <Curve pts={two.drive} series="lib-ink" dashed width={1.6} muted />
              <Curve pts={two.out} series="lib-c1" width={2.6} />
            </Clipped>
          </Plane>
        </Panel>
        <Panel title="Zoom around the zero crossing (±0.3 rad)">
          <Plane
            bare
            clip={false}
            equal={false}
            x={[-0.3, 0.3]}
            y={[-zMax, zMax]}
            aspect={0.7}
            maxHeight={300}
            label="Zoom of the output waveform around the zero crossing, within plus or minus 0.3 radians: the drive (dashed), the ideal sine (thin) and the output (solid), where the notch or its absence can be seen."
          >
            <Axes x={[-0.3, 0.3]} y={[-zMax, zMax]} xTicks={[-0.3, -0.15, 0, 0.15, 0.3].map((v) => ({ v, label: mn(v) }))} yTicks={linTicks(-zMax, zMax, 3, (v) => fix(v, 3))} xLabel="angle (rad)" yLabel="V" />
            <Clipped>
              <HLine y={0} series="lib-ink" dotted />
              <Curve pts={sinLine(amp, -0.3, 0.3, 60)} series="lib-ink" width={1} opacity={0.6} />
              <Curve pts={zoom.drive} series="lib-ink" dashed width={1.6} muted />
              <Curve pts={zoom.out} series="lib-c1" width={2.6} />
            </Clipped>
          </Plane>
        </Panel>
      </PanelGrid>
      <Panel title="Harmonics h2 to h10 (% of the fundamental)">
        <Plane
          bare
          clip={false}
          equal={false}
          x={[1, 11]}
          y={[0, bTop]}
          aspect={0.45}
          maxHeight={200}
          label={`Bar chart of harmonics 2 to 10 as a percentage of the fundamental; the total harmonic distortion is ${thdText}.`}
        >
          <Axes x={[1, 11]} y={[0, bTop]} xTicks={[2, 3, 4, 5, 6, 7, 8, 9, 10].map((v) => ({ v, label: String(v) }))} yTicks={linTicks(0, bTop, 3, (v) => sig(v, 2))} xLabel="harmonic n" yLabel="%" />
          {bars.map((b) => (
            <Poly key={b.n} pts={[[b.n - 0.32, 0], [b.n + 0.32, 0], [b.n + 0.32, b.pct], [b.n - 0.32, b.pct]]} series="lib-c2" opacity={0.85} width={1} />
          ))}
        </Plane>
      </Panel>
      <Key items={[{ role: 'c1', text: 'output v_out' }, { role: 'ink', text: 'drive (dashed) and ideal sine of the fundamental amplitude (thin)', dashed: true }, { role: 'c2', text: 'harmonic h_n / h_1' }]} />
      <StatGrid cols={3} className="mt-4">
        <Stat label="THD (h2 to h10)" value={thdText} />
        <Stat label="Output peak" value={r ? `${fix(r.peak, 3)} V` : '—'} />
        <Stat label="P_out" value={r ? `${sig(r.pout * 1e3, 3)} mW` : '—'} />
        <Stat label="P_supply" value={r ? `${sig(r.psupply * 1e3, 3)} mW` : '—'} />
        <Stat label="Efficiency" value={r ? `${fix(r.efficiency, 1)} %` : '—'} />
      </StatGrid>
      <div className="mt-2 space-y-1 text-sm text-ink-muted" aria-live="polite">
        {!s.feedback ? <p>feedback off: the output stage is driven directly</p> : <p>feedback on: non-inverting amplifier of closed-loop gain 10.1 around the output stage, open-loop gain A = {s.a}</p>}
        <p>Supply ±12 V, V_T = 26 mV, R_E neglected; no clipping is modelled (V_p up to 10 V).</p>
      </div>
    </Fig>
  )
}

/* ───────────────────────── f7-8 ───────────────────────── */

function F78() {
  return (
    <Fig
      id="f7-8"
      number="7.10"
      evidence={['SYNTHESIS']}
      title="The Lab 5 audio power amplifier: specification values and the component that sets each."
      note="The circuit of Figure 1 of Lab 5 with the values chosen in Section 7.10. The dashed line is the overall feedback taken from the output node."
    >
      <PanelGrid>
        <Panel title="Block schematic">
          <Lab5Blocks />
        </Panel>
        <Panel title="Specification → component">
          <Table
            caption="Lab 5 specifications and the components that set them"
            head={['Specification', 'Set by']}
            rows={[
              ['Gain G = 10.1 (20.09 dB)', 'R_F / R_1 = 9.1 kΩ / 1.0 kΩ'],
              ['Low corner f_L = 3.39 Hz', 'C_in = 1 µF with R_in = 47 kΩ'],
              ['Input impedance 47 kΩ', 'R_in'],
              ['GBW ≥ 253 kHz needed; f_H = 495 kHz for a 5 MHz part', 'op-amp and G'],
              ['Slew rate ≥ 1.13 V/µs', 'op-amp'],
              ['Output swing 18 Vpp (V_p = 9 V, I_p = 90 mA)', 'supplies, R_E = 5.6 Ω, R_L = 100 Ω'],
              ['Quiescent current 1 to 10 mA', 'R_B1 = R_B2 = 4.7 kΩ, D1, D2'],
              ['Offset', 'R_in and the op-amp'],
            ]}
          />
        </Panel>
      </PanelGrid>
    </Fig>
  )
}

/* ───────────────────────── f7-9 ───────────────────────── */

function F79() {
  return (
    <Fig
      id="f7-9"
      number="7.11"
      title="Darlington pair and complementary feedback (Sziklai) pair: current gain and base-emitter drops."
      note="Both connections multiply the current gains. The thick line traces the path from the input to the emitter of the composite and counts the junctions crossed."
    >
      <PanelGrid>
        <Panel>
          <Compound kind="darlington" />
        </Panel>
        <Panel>
          <Compound kind="sziklai" />
        </Panel>
      </PanelGrid>
      <p className="mt-3 text-sm text-ink">For 0.5 A of output current, the compound pair needs I_B = 0.5 A / 4140 = 0.121 mA, against 12.5 mA for a single device with β = 40.</p>
    </Fig>
  )
}

export function Ch07Visual({ id }: { id: string }) {
  switch (id) {
    case 'f7-1':
      return <F71 />
    case 'i7-1':
      return <I71 />
    case 'f7-2':
      return <F72 />
    case 'f7-3':
      return <F73 />
    case 'f7-4':
      return <F74 />
    case 'f7-5':
      return <F75 />
    case 'f7-6':
      return <F76 />
    case 'f7-7':
      return <F77 />
    case 'i7-2':
      return <I72 />
    case 'f7-8':
      return <F78 />
    case 'f7-9':
      return <F79 />
    default:
      return null
  }
}
