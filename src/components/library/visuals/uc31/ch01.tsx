import { useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, useContainerWidth } from '@/components/long-form/chart-kit'
import { ActionButton, AngleArc, ButtonRow, Dot, FnPlot, Plane, PlaneText, Poly, Ring, Segment, Arrow, fmt } from '@/components/library/viz-kit'
import { Curve, HLine, VLine, sampleFn } from '@/components/library/plot-kit'
import { Axes, Cap, Clipped, Dt, Fig, Frame, Gnd, Key, NumFld, Panel, PanelGrid, Res, T, Wire, decadeTicks, eng, fix, linTicks, type AxisTick } from './shared'
import { SymbolSheet } from './symbols'
import {
  E24,
  EXAMPLE_1_8_X,
  LADDER_JOINS,
  LADDER_POWER_DB,
  LADDER_VOLTAGE_DB,
  PROBE,
  bandLogEdges,
  chainGain,
  compensatedCx,
  currentUnit,
  dbCalc,
  idealE24,
  impedance,
  ladderPowerRatio,
  ladderVoltageRatio,
  largestBandGap,
  loadPower,
  powerUnit,
  probeOutput,
  probeStep,
  sourceLoad,
} from './math-ch01'

/* ───────────────────────── f1-1 : E24 on a logarithmic axis ───────────────────────── */

function F11() {
  const [ref, width] = useContainerWidth(560)
  const wide = width >= 520
  const gap = largestBandGap()
  const gx0 = Math.log10(gap.from)
  const gx1 = Math.log10(gap.to)
  const xTicks: AxisTick[] = Array.from({ length: 10 }, (_, k) => ({ v: Math.log10(k + 1), label: String(k + 1) }))
  const labelled = wide ? E24.map((_, k) => k) : [0, 4, 8, 10, 12, 16, 19, 21].map((k) => k)
  const fmtV = (v: number) => v.toFixed(1)
  return (
    <Fig
      id="f1-1"
      number="1.1"
      title="The 24 values of one E24 decade sit at nearly equal spacing on a logarithmic axis, and their 5 percent bands nearly touch."
      note="The horizontal axis is logarithmic, so equal ratios are equal distances. Each bar is the 5 percent tolerance range of one standard value; neighbouring bars overlap except between 1.3 and 1.5."
    >
      <div ref={ref} className="w-full">
        <Plane
          bare
          clip={false}
          equal={false}
          x={[-0.01, 1.01]}
          y={[-0.95, 0.85]}
          aspect={wide ? 0.34 : 0.7}
          maxHeight={300}
          label={`The 24 E24 values from 1.0 to 9.1 drawn as dots on a logarithmic axis from 1 to 10, each with a horizontal bar for its plus or minus 5 percent tolerance. Below them the ideal geometric positions 10 to the power k over 24 are hollow circles joined to the dots by thin lines. The bars of neighbouring values overlap everywhere except between 1.3 and 1.5, where the gap runs from ${fmt(gap.from, 3)} to ${fmt(gap.to, 3)}.`}
        >
          <Axes x={[0, 1]} y={[-0.95, 0.85]} xTicks={xTicks} yTicks={[]} xLabel="value (one decade, log scale)" />
          <Clipped>
            <GapShade x0={gx0} x1={gx1} />
            {E24.map((v) => {
              const [a, b] = bandLogEdges(v)
              return <Bar key={`b${v}`} a={a} b={b} y={0} />
            })}
            {E24.map((v, k) => (
              <Link key={`l${v}`} x={Math.log10(v)} x2={Math.log10(idealE24(k))} y0={0} y1={-0.5} />
            ))}
            {E24.map((v) => (
              <Dot key={`d${v}`} at={[Math.log10(v), 0]} className="fill-[var(--lib-c1)]" r={3.2} />
            ))}
            {E24.map((_, k) => (
              <Ring key={`r${k}`} at={[Math.log10(idealE24(k)), -0.5]} series="lib-c3" r={3.4} width={1.5} />
            ))}
          </Clipped>
          {labelled.map((k) => (
            <PlaneText key={`t${k}`} at={[Math.log10(E24[k]), 0]} anchor="middle" offset={[0, k % 2 === 0 ? -14 : 22]}>
              {fmtV(E24[k])}
            </PlaneText>
          ))}
          <PlaneText at={[(gx0 + gx1) / 2, 0.85]} anchor="start" offset={[6, 16]} series="lib-c4">
            gap {fmt(gap.from, 3)} to {fmt(gap.to, 3)}
          </PlaneText>
        </Plane>
      </div>
      <Key
        items={[
          { role: 'c1', text: 'E24 value (dot)' },
          { role: 'c2', text: '±5 % tolerance band (bar)' },
          { role: 'c3', text: 'ideal position 10^(k/24) (hollow circle, lower row)' },
          { role: 'c4', text: 'largest gap between bands, 1.3 to 1.5' },
        ]}
      />
    </Fig>
  )
}

function Bar({ a, b, y }: { a: number; b: number; y: number }) {
  return <Segment a={[a, y]} b={[b, y]} className="stroke-[var(--lib-c2)] opacity-60" width={7} />
}
function Link({ x, x2, y0, y1 }: { x: number; x2: number; y0: number; y1: number }) {
  return <Segment a={[x, y0]} b={[x2, y1]} className="stroke-ink-muted" width={0.8} />
}
function GapShade({ x0, x1 }: { x0: number; x1: number }) {
  return <Poly pts={[[x0, -0.9], [x1, -0.9], [x1, 0.8], [x0, 0.8]]} series="lib-c4" opacity={0.55} width={1} />
}

/* ───────────────────────── f1-2 : symbol sheet ───────────────────────── */

function F12() {
  return (
    <Fig
      id="f1-2"
      number="1.2"
      title="The schematic symbols used in this course, with the feature that identifies each one."
      evidence={['SYNTHESIS']}
      note="Each symbol is drawn with the feature that distinguishes it from its neighbours. Supply rails run along the top and bottom, signals run left to right."
    >
      <SymbolSheet />
    </Fig>
  )
}

/* ───────────────────────── f1-3 : decibel ladder ───────────────────────── */

function F13() {
  const top = 46
  const py = 6
  const Y = (db: number) => top + (40 - db) * py
  const H = Y(-40) + 16
  const ax = 104
  const lx = 50
  const rx = 150
  const sup = (n: number) => (n < 0 ? '10⁻' : '10') + String(Math.abs(n)).replace(/\d/g, (d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(d)])
  const vLabel = (db: number) => {
    const r = ladderVoltageRatio(db)
    return r >= 10 ? String(Math.round(r)) : String(Number(r.toPrecision(3)))
  }
  const pLabel = (db: number) => {
    const n = db / 10
    if (Math.abs(n) >= 1 && Number.isInteger(n) && Math.abs(n) >= 2) return sup(n)
    return String(Number(ladderPowerRatio(db).toPrecision(2)))
  }
  const band = Y(-3.0103)
  return (
    <Fig
      id="f1-3"
      number="1.3"
      title="Decibel ladder: the same decibel value sits at ratio r for voltage and r squared for power."
      note="The vertical scale is decibels. The left column shows voltage or current ratios and the right shows power ratios. The same dB level corresponds to the square of the voltage ratio in power."
    >
      <Frame
        w={280}
        h={H}
        maxWidth={460}
        label="Vertical decibel scale from minus 40 to plus 40 dB. The left column marks voltage ratios from 0.01 to 100 at 20 log10 r; the right column marks power ratios from 10 to the minus 4 up to 10 to the 4 at 10 log10 P. Dotted lines join equal levels at minus 3.01, 0, 3.01, 6.02 and 20 dB. A shaded band at minus 3.01 dB is labelled half power, voltage 0.707. The plus 6.02 dB line is labelled voltage doubled, power times 4."
      >
        <rect x={lx - 42} y={band - 4} width={rx + 70 - lx + 42} height={8} style={{ fill: 'var(--lib-c3)', opacity: 0.3 }} />
        <T x={lx - 10} y={16} role="c1" bold anchor="middle">voltage</T>
        <T x={lx - 10} y={30} role="c1" bold anchor="middle">ratio</T>
        <T x={rx + 14} y={16} role="c2" bold anchor="middle">power</T>
        <T x={rx + 14} y={30} role="c2" bold anchor="middle">ratio</T>
        <Wire pts={[[ax, Y(40)], [ax, Y(-40)]]} role="muted" w={1.4} />
        {[-40, -30, -20, -10, 0, 10, 20, 30, 40].map((db) => (
          <g key={db}>
            <Wire pts={[[ax - 4, Y(db)], [ax + 4, Y(db)]]} role="muted" w={1.4} />
            <T x={ax + 8} y={Y(db) + 4} anchor="start" role="muted" size={12}>
              {db > 0 ? `+${db}` : String(db).replace('-', '−')}
            </T>
          </g>
        ))}
        {Array.from({ length: 81 }, (_, k) => k - 40).map((db) => (db % 10 === 0 ? null : <Wire key={`m${db}`} pts={[[ax - 2, Y(db)], [ax + 2, Y(db)]]} role="muted" w={0.8} />))}
        <T x={ax} y={H - 2} role="muted" size={12}>dB</T>
        {LADDER_JOINS.map((db) => (
          <Wire key={`j${db}`} pts={[[lx + 4, Y(db)], [rx - 4, Y(db)]]} role="muted" w={1} dashed />
        ))}
        {LADDER_VOLTAGE_DB.map((db) => (
          <g key={`v${db}`}>
            <Wire pts={[[lx, Y(db)], [lx + 10, Y(db)]]} role="c1" w={2.4} />
            <T x={lx - 3} y={Y(db) + 4} anchor="end" role="c1" size={12}>{vLabel(db)}</T>
          </g>
        ))}
        {LADDER_POWER_DB.map((db) => (
          <g key={`p${db}`}>
            <Wire pts={[[rx - 10, Y(db)], [rx, Y(db)]]} role="c2" w={2.4} />
            <T x={rx + 3} y={Y(db) + 4} anchor="start" role="c2" size={12}>{pLabel(db)}</T>
          </g>
        ))}
        <T x={rx + 40} y={Y(-3.0103) + 1} anchor="start" size={12}>{['half power,', 'voltage 0.707']}</T>
        <T x={rx + 40} y={Y(6.0206) - 8} anchor="start" size={12}>{['voltage doubled,', 'power ×4']}</T>
      </Frame>
      <Key items={[{ role: 'c1', text: 'voltage or current ratio, 20 log10 r' }, { role: 'c2', text: 'power ratio, 10 log10 P' }, { role: 'c3', text: '−3.01 dB band' }]} />
    </Fig>
  )
}

/* ───────────────────────── i1-2 : decibel calculator ───────────────────────── */

const DB_DEFAULT = { vin: 0.2, vout: 2, rin: 1000, rout: 1000, g: [12, -3.5, 26] as [number, number, number] }

function powerText(w: number): string {
  const u = powerUnit(w)
  return `${fix(w * u.k, u.unit === 'W' ? 3 : u.unit === 'mW' ? 2 : 1)} ${u.unit}`
}

function DbBars({ gv, gp }: { gv: number | null; gp: number | null }) {
  const vals = [gv, gp].filter((v): v is number => v !== null)
  const m = Math.max(10, Math.ceil(Math.max(...vals.map(Math.abs), 0) / 10) * 10)
  const ticks: AxisTick[] = linTicks(-m, m, 4, (v) => `${v > 0 ? '+' : ''}${String(v).replace('-', '−')}`)
  return (
    <Plane
      bare
      clip={false}
      equal={false}
      x={[0, 3]}
      y={[-m, m]}
      aspect={0.6}
      maxHeight={260}
      label={`Bars comparing the voltage decibel gain ${gv === null ? 'not defined' : fix(gv, 2) + ' dB'} and the power decibel gain ${gp === null ? 'not defined' : fix(gp, 2) + ' dB'}.`}
    >
      <Axes x={[0, 3]} y={[-m, m]} xTicks={[{ v: 1, label: 'GV' }, { v: 2, label: 'GP' }]} yTicks={ticks} yLabel="dB" zeroAxes />
      <Clipped>
        {gv !== null ? <Poly pts={[[0.6, 0], [1.4, 0], [1.4, gv], [0.6, gv]]} series="lib-c1" opacity={0.55} /> : null}
        {gp !== null ? <Poly pts={[[1.6, 0], [2.4, 0], [2.4, gp], [1.6, gp]]} series="lib-c2" opacity={0.55} /> : null}
      </Clipped>
    </Plane>
  )
}

function I12() {
  const [s, setS] = useState(DB_DEFAULT)
  const c = dbCalc(s.vin, s.vout, s.rin, s.rout)
  const chain = chainGain(s.g)
  const set = <K extends keyof typeof DB_DEFAULT>(k: K) => (v: (typeof DB_DEFAULT)[K]) => setS((o) => ({ ...o, [k]: v }))
  const setG = (i: number) => (v: number) => setS((o) => ({ ...o, g: o.g.map((x, k) => (k === i ? v : x)) as [number, number, number] }))
  return (
    <Fig
      id="i1-2"
      number="1.4"
      kind="Interactive"
      title="Decibel calculator: voltage dB, power dB, and the dB sum of a chain of stages."
      note="Panel A compares the voltage dB with the power dB; they agree only when the two resistances are equal. Panel B adds stage gains in dB and converts the sum back to a ratio."
    >
      <p className="label-mono mb-2 text-ink-muted">Panel A: one stage</p>
      <ControlGrid>
        <NumFld label="Vin" unit="V RMS" value={s.vin} min={0.001} max={10} log accMin={-1000} accMax={1000} outsideMessage="Vin limited to ±1000 V" onChange={set('vin')} />
        <NumFld label="Vout" unit="V RMS" value={s.vout} min={0.001} max={100} log accMin={-1000} accMax={1000} outsideMessage="Vout limited to ±1000 V" onChange={set('vout')} />
        <NumFld label="Rin" unit="Ω" value={s.rin} min={1} max={100000} log onChange={set('rin')} />
        <NumFld label="Rout" unit="Ω" value={s.rout} min={1} max={100000} log onChange={set('rout')} />
      </ControlGrid>
      {c.usedMagnitude ? <p role="status" className="mt-2 text-sm text-accent">magnitude used</p> : null}
      {c.undefinedZero ? <p role="status" className="mt-2 text-sm text-accent">dB is not defined for zero voltage</p> : null}
      <StatGrid cols={4} className="mt-4">
        <Stat label="Av = Vout / Vin" value={c.av === null ? '—' : fix(c.av, 3)} />
        <Stat label="GV = 20 log10 |Av|" value={c.gv === null ? 'not defined' : `${fix(c.gv, 2)} dB`} />
        <Stat label="Pin = Vin²/Rin" value={powerText(c.pin)} />
        <Stat label="Pout = Vout²/Rout" value={powerText(c.pout)} />
        <Stat label="GP = 10 log10 (Pout/Pin)" value={c.gp === null ? 'not defined' : `${fix(c.gp, 2)} dB`} />
        <Stat label="GP − GV" value={c.diff === null ? 'not defined' : `${fix(c.diff, 2)} dB`} sub="0 only when Rin = Rout" />
      </StatGrid>
      <div className="mt-4 max-w-sm">
        <DbBars gv={c.gv} gp={c.gp} />
        <Key items={[{ role: 'c1', text: 'GV, voltage-based' }, { role: 'c2', text: 'GP, true power gain' }]} />
      </div>
      <p className="label-mono mb-2 mt-6 text-ink-muted">Panel B: a chain of three stages</p>
      <ControlGrid>
        <NumFld label="Stage gain g1" unit="dB" value={s.g[0]} min={-60} max={60} step={0.1} onChange={setG(0)} />
        <NumFld label="Stage gain g2" unit="dB" value={s.g[1]} min={-60} max={60} step={0.1} onChange={setG(1)} />
        <NumFld label="Stage gain g3" unit="dB" value={s.g[2]} min={-60} max={60} step={0.1} onChange={setG(2)} />
      </ControlGrid>
      <StatGrid cols={2} className="mt-4">
        <Stat label="Total gain g1 + g2 + g3" value={`${fix(chain.totalDb, 1)} dB`} />
        <Stat label="Voltage ratio 10^(total/20)" value={fix(chain.ratio, 2)} />
      </StatGrid>
      <div className="mt-4">
        <ResetButton onClick={() => setS(DB_DEFAULT)} />
      </div>
    </Fig>
  )
}

/* ───────────────────────── f1-4 : impedance plane ───────────────────────── */

function F14() {
  const z = impedance(100, EXAMPLE_1_8_X)
  const zr = Math.round(z.mag * 100) / 100
  return (
    <Fig
      id="f1-4"
      number="1.5"
      title="The impedance plane: resistance along one axis, reactance along the other."
      note="Horizontal is resistance, vertical is reactance. Inductors point up, capacitors down, and a resistor equal to the reactance gives a 45 degree vector of length 1.414 times R."
    >
      <div className="@container">
        <div className="grid grid-cols-1 gap-x-6 gap-y-6 @min-[40rem]:grid-cols-[3fr_2fr]">
          <Panel title="Units of R">
            <Plane
              x={[-1.5, 2.5]}
              y={[-1.5, 1.5]}
              tickStep={1}
              axisLabels={['R', 'jX']}
              label="Impedance plane in units of R. The resistor vector R points along the positive horizontal axis to 1. An inductive reactance j omega L points up to j1 and a capacitive reactance 1 over j omega C points down to minus j1. Their sum with R, R plus jR, ends at (1, 1) with a dashed right-angle construction, length square root of 2 R equals 1.414 R, at an angle of 45 degrees."
            >
              <Segment a={[1, 0]} b={[1, 1]} dashed />
              <Segment a={[0, 1]} b={[1, 1]} dashed />
              <Arrow to={[1, 0]} series="lib-c1" label="R" labelOffset={[-4, -8]} />
              <Arrow to={[0, 1]} series="lib-c2" label="jωL" labelOffset={[8, 4]} />
              <Arrow to={[0, -1]} series="lib-c3" label="1/(jωC)" labelOffset={[8, 14]} />
              <Arrow to={[1, 1]} series="lib-c4" label="R + jR" labelOffset={[8, -8]} />
              <AngleArc from={0} sweep={Math.PI / 4} r={0.42} series="lib-c4" arrow={false} />
              <PlaneText at={[0.5, 0.2]} anchor="start" offset={[14, 4]}>45°</PlaneText>
              <PlaneText at={[1.02, 0.5]} anchor="start" offset={[6, 4]}>{'√2 R = 1.414 R'}</PlaneText>
            </Plane>
          </Panel>
          <Panel title="Example 1.8, in ohms">
            <Plane
              equal={false}
              aspect={0.9}
              x={[0, 150]}
              y={[-120, 20]}
              tickStep={[50, 40]}
              axisLabels={['R (Ω)', 'X (Ω)']}
              label={`Inset with axes in ohms. The point Z = 100 minus j96.32 ohm has magnitude ${fix(zr, 2)} ohm and angle ${fix(z.angleDeg, 2)} degrees.`}
            >
              <Segment a={[100, 0]} b={[100, EXAMPLE_1_8_X]} dashed />
              <Arrow to={[100, EXAMPLE_1_8_X]} series="lib-c4" />
              <Dot at={[100, EXAMPLE_1_8_X]} className="fill-[var(--lib-c4)]" r={4.5} />
              <PlaneText at={[100, EXAMPLE_1_8_X]} anchor="end" offset={[-8, -22]}>{`|Z| = ${fix(zr, 2)}`}</PlaneText>
              <PlaneText at={[100, EXAMPLE_1_8_X]} anchor="end" offset={[-8, -7]}>{`${fix(z.angleDeg, 2)}°`}</PlaneText>
            </Plane>
            <p className="mt-1 text-sm text-ink-muted">Z = 100 − j96.32 Ω: magnitude {fix(zr, 2)} Ω, angle {fix(z.angleDeg, 2)}°.</p>
          </Panel>
        </div>
      </div>
    </Fig>
  )
}

/* ───────────────────────── i1-1 : real source and load ───────────────────────── */

const SRC_DEFAULT = { e: 9.28, rs: 8.7, rl: 1000 }

const ohmTicks = (lo: number, hi: number): AxisTick[] => decadeTicks(lo, hi, (n) => eng(10 ** n, 2))

function curText(a: number): string {
  const u = currentUnit(a)
  return `${fix(a * u.k, 2)} ${u.unit}`
}
function powText(w: number): string {
  const u = powerUnit(w)
  return `${fix(w * u.k, u.unit === 'mW' ? 1 : 2)} ${u.unit}`
}

function I11() {
  const [s, setS] = useState(SRC_DEFAULT)
  const r = sourceLoad(s.e, s.rs, s.rl)
  const set = (k: keyof typeof SRC_DEFAULT) => (v: number) => setS((o) => ({ ...o, [k]: v }))
  const iu = currentUnit(r.isc)
  const pu = powerUnit(r.pmax)
  const xMax = r.isc * iu.k
  const lo = Math.log10(s.rs / 100)
  const hi = Math.log10(s.rs * 100)
  const lrl = Math.log10(s.rl)
  const inRange = lrl >= lo - 1e-9 && lrl <= hi + 1e-9
  const yP = 1.1 * r.pmax * pu.k
  const pTicks = linTicks(0, yP, 4, (v) => String(Number(v.toPrecision(3))))
  return (
    <Fig
      id="i1-1"
      number="1.6"
      kind="Interactive"
      title="A real source behind a series resistance, driving a load: explore voltage, current and power."
      note="The line on the left is the load line of the source: its intercepts are the open-circuit voltage E and the short-circuit current E/Rs. The curve on the right shows load power against load resistance, peaking at RL = Rs."
    >
      <ControlGrid>
        <NumFld label="E, source voltage" unit="V" value={s.e} min={0.5} max={20} step={0.01} onChange={set('e')} />
        <NumFld label="Rs, source resistance" unit="Ω" value={s.rs} min={0.1} max={5000} log onChange={set('rs')} />
        <NumFld label="RL, load resistance" unit="Ω" value={s.rl} min={0.1} max={100000} log outsideMessage="RL must be at least 0.1 ohm" onChange={set('rl')} />
      </ControlGrid>
      <ButtonRow label="Presets">
        <ActionButton onClick={() => setS((o) => ({ ...o, e: 9.28, rs: 8.7 }))}>Preset Fresh</ActionButton>
        <ActionButton onClick={() => setS((o) => ({ ...o, e: 9.58, rs: 2992 }))}>Preset Failed</ActionButton>
        <ActionButton onClick={() => setS((o) => ({ ...o, rl: o.rs }))}>Set RL = Rs</ActionButton>
        <ResetButton onClick={() => setS(SRC_DEFAULT)} />
      </ButtonRow>
      <div className="mt-4">
        <PanelGrid>
          <Panel title={`Load line: VL (V) against I (${iu.unit})`}>
            <Plane
              equal={false}
              aspect={0.8}
              maxHeight={300}
              x={[0, xMax]}
              y={[0, s.e]}
              axisLabels={[`I (${iu.unit})`, 'VL (V)']}
              label={`Load line of the source from (0, ${fix(s.e, 2)} V) to (${fix(xMax, 2)} ${iu.unit}, 0). The operating point is at ${curText(r.i)} and ${fix(r.vl, 3)} V; the shaded rectangle under it has area equal to the load power ${powText(r.pl)}.`}
            >
              <Poly pts={[[0, 0], [r.i * iu.k, 0], [r.i * iu.k, r.vl], [0, r.vl]]} series="lib-c3" opacity={0.3} width={1} />
              <Segment a={[0, s.e]} b={[xMax, 0]} className="stroke-[var(--lib-c1)]" width={2.5} />
              <Dot at={[r.i * iu.k, r.vl]} className="fill-[var(--lib-c2)]" r={5.5} />
            </Plane>
          </Panel>
          <Panel title="Load power against RL (log axis)">
            <Plane
              bare
              clip={false}
              equal={false}
              aspect={0.8}
              maxHeight={300}
              x={[lo, hi]}
              y={[0, yP]}
              label={`Load power in ${pu.unit} against load resistance from ${eng(s.rs / 100)} to ${eng(s.rs * 100)} ohm on a logarithmic axis, peaking at RL = Rs = ${eng(s.rs)} ohm with ${powText(r.pmax)}. ${inRange ? `The operating point at ${eng(s.rl)} ohm delivers ${powText(r.pl)}.` : 'The operating load resistance is outside this range.'}`}
            >
              <Axes x={[lo, hi]} y={[0, yP]} xTicks={ohmTicks(lo, hi)} yTicks={pTicks} xLabel="RL (Ω)" yLabel={`PL (${pu.unit})`} />
              <Clipped>
                <FnPlot f={(x) => loadPower(s.e, s.rs, 10 ** x) * pu.k} series="lib-c1" samples={300} />
                <VLine x={Math.log10(s.rs)} series="lib-c4" dotted />
                {inRange ? <Dot at={[lrl, r.pl * pu.k]} className="fill-[var(--lib-c2)]" r={5.5} /> : null}
              </Clipped>
            </Plane>
            {inRange ? null : (
              <p role="status" className="mt-1 text-sm text-accent">RL = {eng(s.rl)} Ω is outside this axis (Rs/100 to 100 Rs); the operating point is not drawn.</p>
            )}
          </Panel>
        </PanelGrid>
      </div>
      {r.pl > 10 ? <p role="status" className="mt-2 text-sm text-accent">Check the power rating of any real resistor</p> : null}
      <StatGrid cols={4} className="mt-4">
        <Stat label="VL" value={`${fix(r.vl, 3)} V`} />
        <Stat label="I" value={curText(r.i)} />
        <Stat label="PL" value={powText(r.pl)} />
        <Stat label="Ps, lost in the source" value={powText(r.ps)} />
        <Stat label="Efficiency" value={`${fix(r.eff * 100, 1)} %`} />
        <Stat label="Isc = E/Rs" value={curText(r.isc)} />
        <Stat label="Pmax = E²/(4Rs)" value={powText(r.pmax)} />
        <Stat label="PL / Pmax" value={fix(r.ratio, 3)} sub={`at RL = Rs: 1.000, efficiency 50 %`} />
      </StatGrid>
      <Key items={[{ role: 'c1', text: 'load line / power curve' }, { role: 'c2', text: 'operating point' }, { role: 'c3', text: 'area VL × I = PL' }, { role: 'c4', text: 'maximum at RL = Rs', dashed: true }]} />
    </Fig>
  )
}

/* ───────────────────────── f1-5 : 10X probe compensation ───────────────────────── */

function ProbeCircuit() {
  return (
    <Frame w={280} h={112} maxWidth={420} label="Probe divider: the tip drives a 9 megohm resistor R1 in parallel with a trimmer capacitor Cx; the output node has 1 megohm R2 in parallel with 20 picofarad C2 to ground.">
      <Wire pts={[[8, 40], [30, 40]]} />
      <Res a={[30, 40]} b={[130, 40]} role="c1" />
      <Wire pts={[[48, 40], [48, 16], [62, 16]]} />
      <Cap a={[62, 16]} b={[104, 16]} role="c2" size={8} />
      <Wire pts={[[104, 16], [114, 16], [114, 40]]} />
      <Wire pts={[[130, 40], [220, 40]]} />
      <Dt at={[150, 40]} r={2.6} />
      <Wire pts={[[150, 40], [150, 56]]} />
      <Res a={[150, 56]} b={[150, 88]} role="c1" amp={4} zigs={4} />
      <Wire pts={[[190, 40], [190, 56]]} />
      <Dt at={[190, 40]} r={2.6} />
      <Cap a={[190, 56]} b={[190, 88]} role="c2" size={8} />
      <Wire pts={[[150, 88], [150, 92], [190, 92], [190, 88]]} />
      <Gnd at={[170, 92]} />
      <T x={6} y={34} anchor="start">tip</T>
      <T x={80} y={62}>R1 9 MΩ</T>
      <T x={83} y={10}>Cx trimmer</T>
      <T x={142} y={76} anchor="end">R2 1 MΩ</T>
      <T x={198} y={76} anchor="start">C2 20 pF</T>
      <T x={224} y={44} anchor="start">out</T>
    </Frame>
  )
}

function ProbePanels({ cx, title, role }: { cx: number; title: string; role: 'lib-c1' | 'lib-c2' | 'lib-c3' }) {
  const st = probeStep(cx)
  const vfin = PROBE.Vstep * st.finalRatio
  const full = sampleFn((t) => probeOutput(t * 1e-3, cx), 0, 2, 800)
  const zoom = sampleFn((t) => probeOutput(t * 1e-6, cx), 0, 100, 300)
  const axes = (x: [number, number], xt: AxisTick[], xLabel: string) => <Axes x={x} y={[-0.4, 1]} xTicks={xt} yTicks={[{ v: -0.4, label: '−0.4' }, { v: 0, label: '0' }, { v: 0.5, label: '0.5' }, { v: 1, label: '1' }]} xLabel={xLabel} yLabel="V" />
  return (
    <div>
      <p className="label-mono mb-1 text-ink-muted">{title}</p>
      <p className="mb-2 text-sm text-ink-muted">
        Cx = {fix(cx * 1e12, 2)} pF, edge ratio {fix(st.edgeRatio, 4)}, final ratio {fix(st.finalRatio, 1)}; edge to {fix(PROBE.Vstep * st.edgeRatio, 3)} V, then τ = {fix(st.tau * 1e6, 1)} µs to {fix(vfin, 1)} V.
      </p>
      <PanelGrid>
        <Plane bare clip={false} equal={false} x={[0, 2]} y={[-0.4, 1]} aspect={0.62} maxHeight={200} label={`Divider output for Cx = ${fix(cx * 1e12, 2)} picofarad over 2 milliseconds: a square wave between 0 and ${fix(vfin, 1)} volt with edges at ${fix(PROBE.Vstep * st.edgeRatio, 3)} volt.`}>
          {axes([0, 2], [0, 0.5, 1, 1.5, 2].map((v) => ({ v, label: String(v) })), 't (ms)')}
          <Clipped>
            <HLine y={vfin} />
            <Curve pts={full} series={role} width={2.2} />
          </Clipped>
        </Plane>
        <Plane bare clip={false} equal={false} x={[0, 100]} y={[-0.4, 1]} aspect={0.62} maxHeight={200} label={`Zoom on the rising edge for Cx = ${fix(cx * 1e12, 2)} picofarad over 100 microseconds: the output jumps to ${fix(PROBE.Vstep * st.edgeRatio, 3)} volt and settles at ${fix(vfin, 1)} volt with time constant ${fix(st.tau * 1e6, 1)} microseconds.`}>
          {axes([0, 100], [0, 25, 50, 75, 100].map((v) => ({ v, label: String(v) })), 't (µs)')}
          <Clipped>
            <HLine y={vfin} />
            <Curve pts={zoom} series={role} width={2.2} />
          </Clipped>
        </Plane>
      </PanelGrid>
    </div>
  )
}

function F15() {
  const cOk = compensatedCx()
  return (
    <Fig
      id="f1-5"
      number="1.7"
      title="Three square-wave responses of a 10X probe: under-, correctly and over-compensated."
      note="Each panel is the divider output for the same 5 V square-wave input. Only the trimmer capacitance changes. A flat top means R1 C1 equals R2 C2."
    >
      <ProbeCircuit />
      <div className="mt-6 space-y-8">
        <ProbePanels cx={1e-12} title="Under-compensated" role="lib-c2" />
        <ProbePanels cx={cOk} title="Correctly compensated" role="lib-c1" />
        <ProbePanels cx={4e-12} title="Over-compensated" role="lib-c3" />
      </div>
      <Key items={[{ role: 'c2', text: 'Cx = 1 pF: rounded edge' }, { role: 'c1', text: 'Cx = 2.22 pF: flat top' }, { role: 'c3', text: 'Cx = 4 pF: overshoot' }, { role: 'ink', text: 'final level 0.5 V', dashed: true }]} />
      <p className="mt-2 text-sm text-ink-muted">Each pair shows the full 2 ms of the 1 kHz wave (left) and a 100 µs zoom on the rising edge (right). The vertical axis runs from −0.4 V so that the over-compensated falling edge, which dips below zero, is not cut off.</p>
    </Fig>
  )
}

export function Ch01Visual({ id }: { id: string }) {
  switch (id) {
    case 'f1-1':
      return <F11 />
    case 'f1-2':
      return <F12 />
    case 'f1-3':
      return <F13 />
    case 'i1-2':
      return <I12 />
    case 'f1-4':
      return <F14 />
    case 'i1-1':
      return <I11 />
    case 'f1-5':
      return <F15 />
    default:
      return null
  }
}
