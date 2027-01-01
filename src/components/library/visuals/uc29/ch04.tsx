import { useEffect, useMemo, useRef, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, Toggle, niceTicks } from '@/components/long-form/chart-kit'
import { InlineMath } from '@/components/portable-text/math'
import { FnPlot, Plane, PlaneText, Poly, PolyLine, Ring, StrictSliderField, fmt, fmtTrim, usePlane } from '@/components/library/viz-kit'
import { Curve, HLine, VLine, sampleFn } from '@/components/library/plot-kit'
import { Arr, Dt, Fig, Frame, Gnd, Key, Mos, PDot, Panel, PanelGrid, Reading, Res, T, VSrc, WARN, Wire, mosPorts } from './shared'
import { Outline, Sig } from './schem'
import { Projection, ticks } from './projection'
import { sig } from './fmt'
import {
  BUMP_DEVICE,
  EXPO_DEFAULT,
  SQUARE_DEFAULT,
  autoRange,
  bump,
  bumpExact,
  bumpLinear,
  diodeMa,
  expoDweeb,
  mosDiodeMa,
  projectionExample,
  smallSignalExample,
  solveLoad,
  tangentCurve,
  tangentLine,
  type BumpDevice,
  type BumpParams,
  type LoadParams,
} from './math-ch04'

const FAINT = 'fill-ink-muted text-[12px] opacity-70'

/** Faint quadrant numeral inside a plane. */
function Quad({ q, at }: { q: 'I' | 'II' | 'III' | 'IV'; at: [number, number] }) {
  return (
    <PlaneText at={at} className={FAINT} anchor="middle">
      {q}
    </PlaneText>
  )
}

/* ───────────────────────── f4-1 : four nonlinear resistors ───────────────────────── */

function MosSketch() {
  const p = mosPorts(60, 48)
  return (
    <Frame w={140} h={96} maxWidth={170} label="Sketch of an n-channel MOSFET with its gate wired to its drain: a diode-connected MOSFET with current i entering the drain.">
      <Mos at={[60, 48]} />
      <Wire pts={[p.g, [p.g[0], 12], [p.d[0], 12]]} />
      <Wire pts={[[p.d[0], 4], p.d]} />
      <Dt at={[p.d[0], 12]} />
      <Wire pts={[p.s, [p.s[0], 92]]} />
      <Arr from={[p.d[0] + 14, 8]} to={[p.d[0] + 14, 28]} role="c1" w={1.6} head={6} />
      <T x={p.d[0] + 26} y={22} anchor="start" role="c1">
        i
      </T>
      <T x={4} y={30} anchor="start" role="muted">
        gate = drain
      </T>
    </Frame>
  )
}

function F41() {
  const shade = useMemo(() => [[-2, 0] as [number, number], ...sampleFn((v) => expoDweeb(v), -2, 0, 40), [0, 0] as [number, number]], [])
  return (
    <Fig
      id="f4-1"
      number="4.1"
      title="Four nonlinear resistor characteristics used in this chapter."
      note="Each panel shows current against voltage for one device. Only the Expo Dweeb has points in the second quadrant, where it would deliver power; the other three are passive. The slopes change along every curve, which is what makes these elements nonlinear."
    >
      <PanelGrid>
        <Panel title="(a) Expo Dweeb, i = 0.25 eᵛ A">
          <Plane x={[-2, 1.5]} y={[0, 1.2]} equal={false} aspect={0.8} tickStep={[0.5, 0.2]} axisLabels={['v (V)', 'i (A)']} maxHeight={260} label="Expo Dweeb: i = 0.25 e to the v amperes for v from −2 to 1.5 volts, crossing the current axis at 0.25 amperes. The region under the curve for v below zero is shaded red: there v times i is negative and the device delivers power.">
            <Poly pts={shade} series="lib-c4" opacity={0.25} width={0.5} />
            <FnPlot f={(v) => expoDweeb(v)} series="lib-c1" />
            <Ring at={[0, 0.25]} series="lib-c1" r={4.5} label="0.25 A" labelOffset={[8, 14]} />
            <PlaneText at={[-1.95, 0.88]} series="lib-c4">
              p = vi &lt; 0:
            </PlaneText>
            <PlaneText at={[-1.95, 0.88]} series="lib-c4" offset={[0, 15]}>
              delivers power
            </PlaneText>
            <Quad q="II" at={[-1.8, 1.1]} />
            <Quad q="I" at={[1.3, 0.08]} />
          </Plane>
        </Panel>
        <Panel title="(b) Exponential diode (beyond the course)">
          <Plane x={[-0.2, 0.75]} y={[-0.5, 10]} equal={false} aspect={0.8} tickStep={[0.25, 2]} axisLabels={['v (V)', 'i (mA)']} maxHeight={260} label="Exponential diode: i = I_S (e to v over 0.025 minus 1) with I_S = 10 to the minus 14 amperes, drawn in milliamperes. The current is almost zero below 0.6 volts and rises steeply to 10 milliamperes at about 0.69 volts. The curve passes through the origin.">
            <FnPlot f={diodeMa} series="lib-c1" samples={600} />
            <Ring at={[0, 0]} series="lib-c1" r={4.5} />
            <PlaneText at={[0.03, 4.4]} series="lib-c1">
              passes through
            </PlaneText>
            <PlaneText at={[0.03, 4.4]} series="lib-c1" offset={[0, 15]}>
              origin
            </PlaneText>
            <Quad q="II" at={[-0.15, 9]} />
            <Quad q="I" at={[0.45, 9]} />
          </Plane>
        </Panel>
        <Panel title="(c) Diode-connected MOSFET, K = 2 mA/V², V_T = 1 V">
          <Plane x={[-1, 3.5]} y={[0, 6.5]} equal={false} aspect={0.8} tickStep={[1, 1]} axisLabels={['v (V)', 'i (mA)']} maxHeight={260} label="Diode-connected MOSFET: zero current below the threshold V_T = 1 volt, then i = (v − 1) squared milliamperes, reaching 6.25 milliamperes at 3.5 volts.">
            <FnPlot f={mosDiodeMa} series="lib-c1" samples={500} />
            <Ring at={[1, 0]} series="lib-c1" r={4.5} label="V_T = 1 V" labelOffset={[8, -10]} />
            <Quad q="II" at={[-0.6, 6]} />
            <Quad q="I" at={[3.1, 0.6]} />
          </Plane>
          <MosSketch />
        </Panel>
        <Panel title="(d) Piecewise-linear Zener (Homework 4)">
          <Plane x={[-6, 1.5]} y={[-1, 0.9]} equal={false} aspect={0.8} tickStep={[1, 0.5]} axisLabels={['v (V)', 'i (A)']} maxHeight={260} label="Piecewise-linear Zener: zero current between −5 and 0.6 volts; above 0.6 volts the current rises with slope 1 ampere per volt, and below −5 volts it falls with slope 1 ampere per volt, reaching −1 ampere at −6 volts. The corners are marked at 0.6 volts and −5 volts.">
            <PolyLine pts={[[-6, -1], [-5, 0], [0.6, 0], [1.5, 0.9]]} series="lib-c1" width={2.5} />
            <Ring at={[-5, 0]} series="lib-c1" r={4.5} label="−5 V" labelOffset={[-12, -10]} />
            <Ring at={[0.6, 0]} series="lib-c1" r={4.5} label="0.6 V" labelOffset={[-8, -10]} />
            <PlaneText at={[0.95, 0.5]} anchor="end" series="lib-c1">
              1 A/V
            </PlaneText>
            <PlaneText at={[-5.1, -0.55]} series="lib-c1">
              1 A/V
            </PlaneText>
            <Quad q="II" at={[-5.7, 0.7]} />
            <Quad q="I" at={[1.2, 0.1]} />
            <Quad q="III" at={[-1, -0.7]} />
            <Quad q="IV" at={[1.1, -0.7]} />
          </Plane>
        </Panel>
      </PanelGrid>
      <Key items={[{ role: 'c1', text: 'device curve i(v)' }, { role: 'c4', text: 'shaded: v < 0 with i > 0, power delivered (panel a only)' }]} />
    </Fig>
  )
}

/* ───────────────────────── f4-2 : operating point ───────────────────────── */

function F42() {
  const op = useMemo(() => solveLoad(EXPO_DEFAULT), [])
  return (
    <Fig
      id="f4-2"
      number="4.2"
      title="The operating point is where the load line crosses the device curve."
      note="The orange line is everything outside the device (source and resistor); the blue curve is the device. Only at their crossing are both KCL and the element law satisfied: 0.562 V and 0.438 A, which the lecture quotes as about 0.5 V and 0.4 A."
    >
      <Plane x={[0, 1.2]} y={[0, 1.1]} equal={false} aspect={0.75} tickStep={[0.2, 0.2]} axisLabels={['v_D (V)', 'i_D (A)']} maxHeight={420} label={`Axes v_D from 0 to 1.2 volts and i_D from 0 to 1.1 amperes. The blue device curve i_D = 0.25 e to the v_D crosses the orange load line i_D = 1 − v_D, which runs from (0, 1 A) to (1 V, 0), at the operating point (${fmt(op.v, 3)} V, ${fmt(op.i, 3)} A), marked with dashed drop-lines to both axes.`}>
        <FnPlot f={(v) => expoDweeb(v)} series="lib-c1" />
        <PolyLine pts={[[0, 1], [1, 0]]} series="lib-c2" width={2.5} />
        <VLine x={op.v} from={0} to={op.i} />
        <HLine y={op.i} from={0} to={op.v} />
        <PDot at={[op.v, op.i]} series="lib-c3" r={6} />
        <PlaneText at={[op.v, 0]} anchor="middle" offset={[0, -8]}>
          {fmt(op.v, 3)} V
        </PlaneText>
        <PlaneText at={[0, op.i]} offset={[6, -6]}>
          {fmt(op.i, 3)} A
        </PlaneText>
        <PlaneText at={[0, 1]} series="lib-c2" offset={[8, -6]}>
          V/R = 1 A
        </PlaneText>
        <PlaneText at={[1, 0]} series="lib-c2" anchor="middle" offset={[0, -8]}>
          V = 1 V
        </PlaneText>
        <PlaneText at={[0.2, 0.8]} series="lib-c2" offset={[10, 0]}>
          slope −1/R
        </PlaneText>
      </Plane>
      <Key items={[{ role: 'c1', text: 'device: i_D = 0.25 e^{v_D}' }, { role: 'c2', text: 'load line: i_D = (V − v_D)/R, V = 1 V, R = 1 Ω' }, { role: 'c3', text: 'operating point' }]} />
    </Fig>
  )
}

/* ───────────────────────── i4-1 : load-line explorer ───────────────────────── */

function PlaneDiamond({ at, r = 6 }: { at: [number, number]; r?: number }) {
  const { sx, sy } = usePlane()
  const x = sx(at[0])
  const y = sy(at[1])
  return <polygon points={`${x},${y - r} ${x + r},${y} ${x},${y + r} ${x - r},${y}`} strokeWidth={1.6} style={{ fill: 'var(--color-paper)', stroke: 'var(--color-ink)' }} />
}

function I41() {
  const [p, setP] = useState<LoadParams>(EXPO_DEFAULT)
  const [ghost, setGhost] = useState<{ V: number; R: number } | null>(null)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current)
  }, [])
  const expo = p.device === 'expo'
  const op = useMemo(() => solveLoad(p), [p])
  const rg = useMemo(() => autoRange(p, op), [p, op])
  const upd = (patch: Partial<LoadParams>) => {
    if ('V' in patch || 'R' in patch) {
      setGhost({ V: p.V, R: p.R })
      if (timer.current) clearTimeout(timer.current)
      timer.current = setTimeout(() => setGhost(null), 1500)
    }
    setP((q) => ({ ...q, ...patch }))
  }
  const choose = (d: string) => {
    setGhost(null)
    setP(d === 'expo' ? EXPO_DEFAULT : SQUARE_DEFAULT)
  }
  const reset = () => {
    setGhost(null)
    setP(expo ? EXPO_DEFAULT : SQUARE_DEFAULT)
  }
  const iu = expo ? 'A' : 'mA'
  const ru = expo ? 'Ω' : 'kΩ'
  const loadLine = (V: number, R: number) => (v: number) => (V - v) / R
  const right = op.v > (rg.x[0] + rg.x[1]) / 2
  const label = `Load-line explorer, ${expo ? 'Expo Dweeb' : 'square-law device'}. Operating point v_D = ${fmt(op.v, 4)} V, i_D = ${fmt(op.i, 4)} ${iu}. Load line from (0, ${fmt(p.V / p.R, 3)} ${iu}) to (${fmt(p.V, 2)} V, 0) with the device curve crossing it once.`
  return (
    <Fig
      id="i4-1"
      number="4.3"
      kind="Interactive"
      title="Load-line explorer: move the source and the resistor and watch the operating point."
      note="The orange load line belongs to the source and resistor, the blue curve to the device. Moving V slides the line without turning it; moving R swings it about the point (V, 0). The green dot, the only crossing, is the circuit's DC solution."
    >
      <Toggle label="Device" value={p.device} onChange={choose} options={[{ value: 'expo', label: 'Expo Dweeb' }, { value: 'square', label: 'Square law' }]} />
      <div className="mt-4">
        <ControlGrid max={2}>
          {expo ? (
            <>
              <StrictSliderField name="a" message="a must be between 0.05 and 1 A" label="Amplitude a" value={p.a} min={0.05} max={1} step={0.01} onChange={(a) => upd({ a })} format={(x) => `${fmtTrim(x, 2)} A`} unit="A" />
              <StrictSliderField name="b" message="b must be between 0.2 and 5 /V" label="Exponent b" value={p.b} min={0.2} max={5} step={0.1} onChange={(b) => upd({ b })} format={(x) => `${fmtTrim(x, 1)} /V`} unit="/V" />
            </>
          ) : (
            <>
              <StrictSliderField name="K" message="K must be between 0.5 and 5 mA/V²" label="Transconductance K" value={p.K} min={0.5} max={5} step={0.1} onChange={(K) => upd({ K })} format={(x) => `${fmtTrim(x, 1)} mA/V²`} unit="mA/V²" />
              <StrictSliderField name="V_T" message="V_T must be between 0.2 and 3 V" label="Threshold V_T" value={p.VT} min={0.2} max={3} step={0.1} onChange={(VT) => upd({ VT })} format={(x) => `${fmtTrim(x, 1)} V`} unit="V" />
            </>
          )}
          <StrictSliderField name="V" message="V must be between −2 and 10 V" label="Source voltage V" value={p.V} min={-2} max={10} step={0.01} onChange={(V) => upd({ V })} format={(x) => `${fmtTrim(x, 2)} V`} unit="V" />
          <StrictSliderField name="R" message={`R must be between 0.1 and 10 ${ru}`} label={`Resistance R`} value={p.R} min={0.1} max={10} step={0.01} onChange={(R) => upd({ R })} format={(x) => `${fmtTrim(x, 2)} ${ru}`} unit={ru} />
        </ControlGrid>
      </div>
      <div className="mt-4">
        <Plane x={rg.x} y={rg.y} equal={false} aspect={0.7} maxHeight={420} axisLabels={['v_D (V)', `i_D (${iu})`]} label={label}>
          {ghost ? <Curve pts={sampleFn(loadLine(ghost.V, ghost.R), rg.x[0], rg.x[1], 2)} series="lib-c2" dotted opacity={0.55} width={2.5} /> : null}
          <FnPlot f={(v) => (op.off && !expo ? (v < p.VT ? 0 : (p.K / 2) * (v - p.VT) ** 2) : expo ? expoDweeb(v, p.a, p.b) : v < p.VT ? 0 : (p.K / 2) * (v - p.VT) ** 2)} series="lib-c1" samples={500} />
          <FnPlot f={loadLine(p.V, p.R)} series="lib-c2" width={2.5} />
          <VLine x={op.v} from={0} to={op.i} />
          <HLine y={op.i} from={0} to={op.v} />
          <PlaneDiamond at={[p.V, 0]} />
          <PDot at={[op.v, op.i]} series="lib-c3" r={6} label={`(${fmt(op.v, 3)} V, ${fmt(op.i, 3)} ${iu})`} offset={right ? [-10, -12] : [10, -12]} anchor={right ? 'end' : 'start'} />
        </Plane>
      </div>
      <Key
        items={[
          { role: 'c1', text: expo ? 'device: i = a e^{bv}' : 'device: i = (K/2)(v − V_T)² above V_T' },
          { role: 'c2', text: 'load line i = (V − v)/R; ◇ marks the pivot (V, 0)' },
          { role: 'c3', text: 'operating point' },
        ]}
      />
      <div className="mt-3">
        <StatGrid cols={3}>
          <Stat label="Device voltage v_D" value={`${fmt(op.v, 4)} V`} />
          <Stat label="Device current i_D" value={`${fmt(op.i, 4)} ${iu}`} />
          <Stat label="Device power v_D i_D" value={`${sig(op.p, 3)} ${expo ? 'W' : 'mW'}`} emphasis={op.delivering} />
          <Stat label="Intercepts V/R and V" value={`${fmt(p.V / p.R, 3)} ${iu}, ${fmt(p.V, 2)} V`} />
          <Stat label="Incremental resistance r_d" value={op.rd === null ? 'open circuit (slope 0)' : `${sig(op.rd, 4)} ${ru}`} />
          <Stat label="Static resistance v_D/i_D" value={op.rs === null ? 'static resistance undefined' : `${sig(op.rs, 4)} ${ru}`} />
        </StatGrid>
      </div>
      {op.off ? (
        <p role="status" aria-live="polite" className="mt-3 text-sm text-ink-muted">
          Device off: v_D = V, i_D = 0
        </p>
      ) : null}
      {op.delivering ? (
        <p role="status" aria-live="polite" className={`mt-3 text-sm ${WARN}`}>
          p &lt; 0: the Expo Dweeb is delivering power (not passive)
        </p>
      ) : null}
      <div className="mt-4">
        <ResetButton onClick={reset} />
      </div>
    </Fig>
  )
}

/* ───────────────────────── f4-3 : a sinusoid through the exponential ───────────────────────── */

const WT = [0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2]

function F43() {
  const e = projectionExample()
  const f = (v: number) => 0.25 * Math.exp(v)
  return (
    <Fig
      id="f4-3"
      number="4.4"
      title="A large sinusoid reflected through the exponential curve comes out distorted."
      note="The input (bottom, time running down) is projected up to the curve and across to the output (right). The positive half-cycle produces a tall peak, the negative half-cycle is squashed toward zero: a sinusoid in, a distorted waveform out."
    >
      <Projection
        label={`Three linked panels. Centre: the curve i_D = 0.25 e to the v_D from −1.3 to 1.3 volts. Bottom: the input v_D = sin ωt over two periods, time running downward. Right: the output current over the same two periods, which peaks at ${fmt(f(1), 4)} amperes and dips to ${fmt(f(-1), 4)} amperes around a rest value of 0.25 amperes. Dashed construction lines carry the input values 0, 1, 0 and −1 volts to the currents 0.25, ${fmt(f(1), 4)}, 0.25 and ${fmt(f(-1), 4)} amperes.`}
        vRange={[-1.3, 1.3]}
        iRange={[0, 0.95]}
        vTicks={ticks([-1, 0, 1], (v) => fmt(v, 0))}
        iTicks={ticks([0, 0.25, 0.5, 0.75], (v) => fmtTrim(v, 2))}
        tEnd={4 * Math.PI}
        curve={f}
        input={Math.sin}
        guides={WT}
        outputs={[
          { f: (t) => 0.25 + e.halfSwing * Math.sin(t), role: 'muted', dashed: true, w: 1.5 },
          { f: (t) => f(Math.sin(t)), role: 'c4', w: 2.4 },
        ]}
        overRight={(s) => (
          <g>
            <line x1={s.right.x0} x2={s.right.x0 + s.right.w} y1={s.si(0.25)} y2={s.si(0.25)} strokeWidth={1.2} strokeDasharray="5 4" style={{ stroke: 'var(--color-ink-muted)' }} />
            <T x={s.tx(Math.PI / 2)} y={s.si(f(1)) - 6} role="c4" bold>
              +0.430
            </T>
            <T x={s.tx((3 * Math.PI) / 2)} y={s.si(f(-1)) + 16} role="c4" bold>
              −0.158
            </T>
          </g>
        )}
      />
      <Key items={[{ role: 'c1', text: 'curve i_D = 0.25 e^{v_D}' }, { role: 'c2', text: 'input v_D = sin ωt' }, { role: 'c4', text: 'output i_D(t) = 0.25 e^{sin ωt}' }, { role: 'muted', text: 'undistorted shape 0.25 + 0.294 sin ωt', dashed: true }]} />
      <Reading
        items={[
          'Construction lines at ωt = 0, π/2, π, 3π/2: inputs 0, 1, 0, −1 V map to 0.25, 0.6796, 0.25, 0.0920 A.',
          `At the peak the output is +${fmt(e.above, 3)} A above rest (dashed line at 0.25 A); at the trough it is −${fmt(e.below, 3)} A below rest.`,
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f4-4 : tangent versus curve ───────────────────────── */

function F44() {
  return (
    <Fig
      id="f4-4"
      number="4.5"
      title="Incremental analysis replaces the curve by its tangent at the operating point."
      note="The green tangent touches the blue curve at the operating point. For a 10 mV signal the tangent (B) underestimates the true current (A) by 0.092 mA; for 1 mV the two are almost indistinguishable. This is why the signal must be small."
    >
      <PanelGrid cols={1}>
        <Panel title="Expo Dweeb normalised to I_D = 1 mA, b = 40 /V">
          <Plane x={[-20, 40]} y={[0, 5]} equal={false} aspect={0.65} tickStep={[10, 1]} axisLabels={['v_D − V_D (mV)', 'i_D (mA)']} maxHeight={380} label="Curve i_D = e to the 0.04 v_d milliamperes (v_d in millivolts) and its tangent 1 + 0.04 v_d through the operating point (0, 1 mA). At v_d = 10 millivolts the curve (point A) is at 1.4918 milliamperes and the tangent (point B) at 1.4 milliamperes, a gap of 0.0918 milliamperes.">
            <FnPlot f={tangentCurve} series="lib-c1" />
            <FnPlot f={tangentLine} series="lib-c3" width={2} />
            <VLine x={10} from={0} to={tangentCurve(10)} />
            <PolyLine pts={[[10, tangentLine(10)], [10, tangentCurve(10)]]} series="lib-c4" width={5} />
            <Ring at={[10, tangentCurve(10)]} series="lib-c1" r={5} label="A" labelOffset={[-14, -6]} />
            <Ring at={[10, tangentLine(10)]} series="lib-c3" r={5} label="B" labelOffset={[10, 14]} />
            <PDot at={[0, 1]} series="lib-c3" r={5.5} label="operating point" offset={[10, 16]} />
            <PlaneText at={[11, 0.7]} series="lib-c4" offset={[0, 0]}>
              gap 0.092 mA
            </PlaneText>
          </Plane>
        </Panel>
        <Panel title="Zoom at v_d = 1 mV: A and B nearly coincide">
          <Plane x={[0, 2]} y={[1, 1.09]} equal={false} aspect={0.5} tickStep={[0.5, 0.02]} axisLabels={['v_d (mV)', 'i_D (mA)']} maxHeight={240} label="Zoom of the same curve and tangent for v_d from 0 to 2 millivolts. At 1 millivolt the curve (A) is 1.0408 milliamperes and the tangent (B) 1.0400 milliamperes: almost the same point.">
            <FnPlot f={tangentCurve} series="lib-c1" />
            <FnPlot f={tangentLine} series="lib-c3" width={2} />
            <Ring at={[1, tangentCurve(1)]} series="lib-c1" r={8} />
            <Ring at={[1, tangentLine(1)]} series="lib-c3" r={4} />
            <PlaneText at={[1, tangentCurve(1)]} offset={[-14, -12]} anchor="end" series="lib-c1">
              A 1.0408
            </PlaneText>
            <PlaneText at={[1, tangentLine(1)]} offset={[14, 20]} series="lib-c3">
              B 1.0400
            </PlaneText>
          </Plane>
        </Panel>
      </PanelGrid>
      <Key items={[{ role: 'c1', text: 'curve (A)' }, { role: 'c3', text: 'tangent (B)' }, { role: 'c4', text: 'error ≈ ½ f″ v_d² (0.0918 mA at 10 mV)' }]} />
    </Fig>
  )
}

/* ───────────────────────── i4-2 : bump and shrink ───────────────────────── */

const BUMP_START: Record<BumpDevice, BumpParams> = {
  lecture: { device: 'lecture', VD: BUMP_DEVICE.lecture.VD, A: BUMP_DEVICE.lecture.A },
  diode: { device: 'diode', VD: BUMP_DEVICE.diode.VD, A: BUMP_DEVICE.diode.A },
}

function I42() {
  const [p, setP] = useState<BumpParams>(BUMP_START.lecture)
  const d = BUMP_DEVICE[p.device]
  const r = useMemo(() => bump(p), [p])
  const f = (v: number) => d.a * Math.exp(d.b * v)
  const vMin = p.VD - 1.3 * p.A
  const vMax = p.VD + 1.3 * p.A
  const nominal = f(BUMP_DEVICE[p.device].VD + 1.3 * BUMP_DEVICE[p.device].A) * 1.05
  const need = Math.max(f(vMax) * 1.05, r.ID * 1.02)
  const iTk = niceTicks(0, need, 4)
  const top = Math.max(iTk[iTk.length - 1] ?? need, need)
  const rescaled = top > nominal * 1.001 && need > nominal * 1.001
  const set = (patch: Partial<BumpParams>) => setP((q) => ({ ...q, ...patch }))
  const vTk = ticks([p.VD - p.A, p.VD, p.VD + p.A], (v) => fmtTrim(v, p.device === 'diode' ? 3 : 2))
  const asymText = Number.isFinite(r.asym) ? fmt(r.asym, 3) : '—'
  const label = `Bump and shrink: the ${p.device === 'lecture' ? 'lecture device' : 'diode-like device'} biased at ${fmtTrim(p.VD, 3)} volts with an input amplitude of ${fmtTrim(p.A, 4)} volts. The used piece of the curve and its tangent are drawn in the centre, the input below and the exact output (red) and linear prediction (green dashed) to the right. Asymmetry ratio ${asymText}.`
  return (
    <Fig
      id="i4-2"
      number="4.6"
      kind="Interactive"
      title="Bump and shrink: bias and signal amplitude decide whether the output is distorted."
      note="The input rides on the bias V_D with amplitude A; only the highlighted piece of the curve is used. Shrink the amplitude and the used piece straightens; bump the bias and that piece moves; the asymmetry ratio approaches 1 when the used piece is short relative to the curve's bending."
    >
      <Toggle label="Device" value={p.device} onChange={(v) => setP(BUMP_START[v as BumpDevice])} options={[{ value: 'lecture', label: 'Lecture device (a = 0.25 A, b = 1/V)' }, { value: 'diode', label: 'Diode-like (1 mA at 0.7 V, b = 40/V)' }]} />
      <div className="mt-4">
        <ControlGrid max={2}>
          <StrictSliderField name="V_D" message={`Bias V_D must be between ${d.vdMin} and ${d.vdMax} V`} label="Bias V_D" value={p.VD} min={d.vdMin} max={d.vdMax} step={d.vdStep} onChange={(VD) => set({ VD })} format={(x) => `${fmtTrim(x, 3)} V`} unit="V" />
          <StrictSliderField name="A" message={`Amplitude A must be between ${d.aMin} and ${d.aMax} V`} label="Amplitude A" value={p.A} min={d.aMin} max={d.aMax} step={d.aStep} onChange={(A) => set({ A })} format={(x) => `${fmtTrim(x, 4)} V`} unit="V" />
        </ControlGrid>
      </div>
      <div className="mt-4">
        <Projection
          label={label}
          vRange={[vMin, vMax]}
          iRange={[0, top]}
          vTicks={vTk}
          iTicks={iTk.map((v) => ({ at: v, text: fmtTrim(v, 3) }))}
          tEnd={4 * Math.PI}
          curve={f}
          input={(t) => p.VD + p.A * Math.sin(t)}
          vLabel="v_D (V)"
          iLabel={`i_D (${d.unit})`}
          outputs={[
            { f: (t) => bumpLinear(p, t), role: 'c3', dashed: true, w: 2 },
            { f: (t) => bumpExact(p, t), role: 'c4', w: 2.4 },
          ]}
          overCentre={(s) => (
            <g>
              <path d={`M${s.sv(vMin)},${s.si(r.ID + r.slope * (vMin - p.VD))} L${s.sv(vMax)},${s.si(r.ID + r.slope * (vMax - p.VD))}`} fill="none" strokeWidth={1.8} style={{ stroke: 'var(--lib-c3)' }} />
              <path d={Array.from({ length: 41 }, (_, k) => {
                const v = p.VD - p.A + (2 * p.A * k) / 40
                return `${k ? 'L' : 'M'}${s.sv(v).toFixed(1)},${s.si(f(v)).toFixed(1)}`
              }).join('')} fill="none" strokeWidth={6} strokeLinecap="round" style={{ stroke: 'var(--lib-c1)', opacity: 0.55 }} />
            </g>
          )}
          overRight={(s) => <line x1={s.right.x0} x2={s.right.x0 + s.right.w} y1={s.si(r.ID)} y2={s.si(r.ID)} strokeWidth={1.2} strokeDasharray="5 4" style={{ stroke: 'var(--color-ink-muted)' }} />}
        />
      </div>
      <Key items={[{ role: 'c1', text: 'curve; thick = piece used by the signal' }, { role: 'c3', text: 'tangent at V_D' }, { role: 'c2', text: 'input' }, { role: 'c4', text: 'exact output' }, { role: 'c3', text: 'linear prediction I_D(1 + bA sin ωt)', dashed: true }]} />
      {rescaled ? <p className="mt-2 text-sm text-ink-muted">axis rescaled</p> : null}
      {r.far ? (
        <p role="status" aria-live="polite" className={`mt-3 text-sm ${WARN}`}>
          Signal far outside small-signal range: linear prediction meaningless
        </p>
      ) : null}
      <div className="mt-3">
        <StatGrid cols={4}>
          <Stat label="Bias current I_D" value={`${sig(r.ID, 4)} ${r.unit}`} />
          <Stat label="Slope b I_D" value={`${sig(r.slope, 4)} ${r.unit}/V`} sub={`r_d = ${sig(r.rd, 4)} ${r.unit === 'A' ? 'Ω' : 'kΩ'}`} />
          <Stat label="Positive excursion" value={`${fmt(r.pos, 4)} ${r.unit}`} />
          <Stat label="Negative excursion" value={`${fmt(r.neg, 4)} ${r.unit}`} />
          <Stat label="Asymmetry (1.000 = undistorted)" value={asymText} />
          <Stat label="Linear-prediction error at the peak" value={`${fmt(r.errPct, 1)}%`} />
          <Stat label="Second-harmonic estimate bA/4" value={`${fmt(r.hd2, 1)}%`} />
        </StatGrid>
      </div>
      <div className="mt-4">
        <ResetButton onClick={() => setP(BUMP_START[p.device])} />
      </div>
    </Fig>
  )
}

/* ───────────────────────── f4-5 : large-signal → small-signal ───────────────────────── */

const RAIL = 130
const FH = 156

function Arrow3({ label }: { label: string }) {
  return (
    <p className="my-1 text-center text-sm text-ink-muted" aria-hidden="true">
      ↓ {label}
    </p>
  )
}

/** Common left part of circuits 1 and 2: R from the top-left, MOSFET diode-connected on the right. */
function DiodeMos({ role = 'ink' as const }) {
  const p = mosPorts(130, 78)
  return (
    <g>
      <Mos at={[130, 78]} role={role} />
      <Wire pts={[p.g, [p.g[0], 52], [142, 52]]} />
      <Dt at={[142, 52]} />
      <Wire pts={[[112, 22], [142, 22], [142, 52]]} />
      <Wire pts={[p.s, [142, RAIL]]} />
    </g>
  )
}

function F45() {
  const ex = smallSignalExample()
  const rdOhm = ex.rd * 1000
  return (
    <Fig
      id="f4-5"
      number="4.7"
      title="From the large-signal circuit to the small-signal circuit in three steps."
      note="Step 1 finds the operating point with the signal off. Step 2 computes the device's incremental resistance there. Step 3 analyses the linear small-signal circuit, here a divider that passes about a quarter of the signal to the device."
    >
      <Panel title="1 · Large-signal circuit">
        <Frame w={280} h={FH} label="Large-signal circuit: a 5 volt DC source in series with the signal source v_s, a 1 kilo-ohm resistor, and a diode-connected MOSFET to ground with K = 2 milliamperes per volt squared and V_T = 1 volt. The device voltage is v_D = V_D + v_d and its current i_D = I_D + i_d.">
          <Wire pts={[[22, 32], [22, 22], [48, 22]]} />
          <Sig at={[22, 44]} />
          <Wire pts={[[22, 56], [22, 70]]} />
          <VSrc at={[22, 82]} plus="up" />
          <Wire pts={[[22, 94], [22, RAIL], [142, RAIL]]} />
          <Res a={[48, 22]} b={[112, 22]} role="c1" />
          <DiodeMos />
          <Gnd at={[82, RAIL]} />
          <T x={38} y={50} anchor="start" role="c2">v_s</T>
          <T x={38} y={86} anchor="start" role="c2">V = 5 V</T>
          <T x={80} y={12}>R = 1 kΩ</T>
          <T x={164} y={62} anchor="start">v_D = V_D + v_d</T>
          <T x={164} y={100} anchor="start">i_D = I_D + i_d</T>
        </Frame>
      </Panel>
      <Arrow3 label="signal off: find the operating point" />
      <Panel title="2 · DC circuit (v_s shorted)">
        <Frame w={280} h={FH} label={`DC circuit: the signal source is shorted, leaving the 5 volt source, the 1 kilo-ohm resistor and the diode-connected MOSFET. The operating point is V_D = ${fmt(ex.VD, 4)} volts, I_D = ${fmt(ex.ID, 4)} milliamperes.`}>
          <Wire pts={[[22, 22], [48, 22]]} />
          <Wire pts={[[22, 22], [22, 70]]} role="c4" dashed />
          <VSrc at={[22, 82]} plus="up" />
          <Wire pts={[[22, 94], [22, RAIL], [142, RAIL]]} />
          <Res a={[48, 22]} b={[112, 22]} role="c1" />
          <DiodeMos />
          <Gnd at={[82, RAIL]} />
          <T x={38} y={50} anchor="start" role="c4">v_s → 0</T>
          <T x={38} y={86} anchor="start" role="c2">V = 5 V</T>
          <T x={80} y={12}>R = 1 kΩ</T>
          <T x={164} y={62} anchor="start" role="c3" bold>V_D = {fmt(ex.VD, 4)} V</T>
          <T x={164} y={100} anchor="start" role="c3" bold>I_D = {fmt(ex.ID, 4)} mA</T>
        </Frame>
      </Panel>
      <Arrow3 label={`r_d = 1/(K(V_D − V_T)) = ${fmt(rdOhm, 1)} Ω`} />
      <Panel title="3 · Small-signal circuit">
        <Frame w={280} h={196} label={`Small-signal circuit: the DC source is replaced by a wire (dashed red, "DC source to short"), the signal source v_s and the 1 kilo-ohm resistor are kept, and the device is replaced by its incremental resistance r_d = ${fmt(rdOhm, 1)} ohms. The divider gives v_d over v_s = r_d over R plus r_d = ${fmt(ex.ratio, 4)}.`}>
          <Wire pts={[[22, 32], [22, 22], [48, 22]]} />
          <Sig at={[22, 44]} />
          <Wire pts={[[22, 56], [22, 62]]} />
          <Wire pts={[[22, 62], [22, 100]]} role="c4" dashed />
          <Wire pts={[[22, 100], [22, RAIL], [130, RAIL]]} />
          <Res a={[48, 22]} b={[112, 22]} role="c1" />
          <Wire pts={[[112, 22], [130, 22], [130, 36]]} />
          <Res a={[130, 36]} b={[130, 112]} role="c3" />
          <Outline x={112} y={34} w={36} h={80} />
          <Wire pts={[[130, 112], [130, RAIL]]} />
          <Gnd at={[76, RAIL]} />
          <T x={38} y={50} anchor="start" role="c2">v_s</T>
          <T x={34} y={84} anchor="start" role="c4" lh={14}>{['DC source', '→ short']}</T>
          <T x={80} y={12}>R = 1 kΩ</T>
          <T x={160} y={72} anchor="start" role="c3" bold>r_d = {fmt(rdOhm, 1)} Ω</T>
          <T x={160} y={92} anchor="start" role="c3">(v_d across it)</T>
          <rect x={14} y={156} width={252} height={30} rx={5} fill="none" strokeWidth={1.6} style={{ stroke: 'var(--lib-c3)' }} />
          <T x={140} y={176} role="c3" bold>v_d/v_s = r_d/(R + r_d) = {fmt(ex.ratio, 4)}</T>
        </Frame>
      </Panel>
      <Reading
        items={[
          <>
            Operating point from <InlineMath latex="V = i R + v_D" /> and the square law: <InlineMath latex="V_D = 2.5616\ \text{V},\ I_D = 2.4384\ \text{mA}" />.
          </>,
          <>
            Incremental resistance <InlineMath latex="r_d = 1/\big(K(V_D - V_T)\big) = 320.2\ \Omega" />, then the divider <InlineMath latex="v_d/v_s = r_d/(R+r_d) \approx 0.2425" />.
          </>,
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch04Visual({ id }: { id: string }) {
  switch (id) {
    case 'f4-1':
      return <F41 />
    case 'f4-2':
      return <F42 />
    case 'i4-1':
      return <I41 />
    case 'f4-3':
      return <F43 />
    case 'f4-4':
      return <F44 />
    case 'i4-2':
      return <I42 />
    case 'f4-5':
      return <F45 />
    default:
      return null
  }
}
