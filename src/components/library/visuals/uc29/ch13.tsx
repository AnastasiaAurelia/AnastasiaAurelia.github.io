import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid } from '@/components/long-form/chart-kit'
import { Plane, PlaneText, Poly, PolyLine, usePlane } from '@/components/library/viz-kit'
import { Curve, HLine, VLine, sampleFn, type Pt as XY } from '@/components/library/plot-kit'
import { LogField } from '@/components/library/visuals/uc05/fields'
import { Arr, Dt, Fig, Frame, Gnd, Key, PDot, Panel, PanelGrid, Reading, Res, T, Table, Wire, type Pt, type Role } from './shared'
import { Axes, type AxisTick } from './axes'
import { Fld } from './controls'
import { sig } from './fmt'
import { fix, linTicks, timeScale } from './plotutil'
import {
  AIR_COOLED_W,
  CHIP_DEFAULT,
  DEMO_STEPS,
  HANDHELD_W,
  K_TEMP,
  REMEDY,
  VS_MIN,
  chipPower,
  charge,
  ledgerUnits,
  pRes,
  pSrc,
  residualText,
  si,
  tauTiny,
  tempRise,
  vCap,
} from './math-ch13'

/* ───────────────────────── f13-1 : the energy ledger against charging time ───────────────────────── */

function F131Fig() {
  const X: [number, number] = [0, 5]
  const dom: [number, number] = [0, 6.4]
  const Y: [number, number] = [0, 1.1]
  const xT: AxisTick[] = [0, 1, 2, 3, 4, 5].map((v) => ({ v, label: String(v) }))
  const yT: AxisTick[] = [0, 0.25, 0.5, 0.75, 1].map((v) => ({ v, label: v === 0 ? '0' : String(v) }))
  const us = sampleFn((u) => u, 0, 5, 160).map(([u]) => u)
  const band: XY[] = [...us.map((u) => [u, ledgerUnits(u).er] as XY), ...[...us].reverse().map((u) => [u, ledgerUnits(u).ec] as XY)]
  const marks = [1, 2]
  return (
    <Fig
      id="f13-1"
      number="13.1"
      title="Charging a capacitor through a resistor: how the source's energy splits between the capacitor and the resistor as the charging time grows."
      note="Energies are in units of CV². The three curves obey E_S = E_C + E_R at every time. Changing R stretches the horizontal axis (it changes τ) but does not change any curve."
    >
      <Plane bare clip={false} x={dom} y={Y} equal={false} aspect={0.75} maxHeight={380} label="Energy in units of CV² against charging time T1 in time constants, from 0 to 5. Supplied by the source, 1 − e^(−T1/τ): 0.6321 at 1τ, 0.8647 at 2τ, 0.9933 at 5τ. Stored in the capacitor, one half of (1 − e^(−T1/τ)) squared: 0.1998, 0.3738, 0.4933. Dissipated in the resistor, one half of (1 − e^(−2T1/τ)): 0.4323, 0.4908, 0.5000. The dissipated curve is always above the stored curve. Dotted lines at one half CV², dashed line at CV².">
        <Axes x={X} y={Y} xTicks={xT} yTicks={yT} xLabel="T₁/τ" yLabel="E / CV²" />
        <Poly pts={band.map(([u, e]) => [u, e] as [number, number])} series="lib-c3" opacity={0.14} width={0} />
        <HLine y={1} series="lib-ink" from={0} to={5} />
        <HLine y={0.5} series="lib-ink" dotted from={0} to={5} />
        <VLine x={1} series="lib-ink" dotted from={0} to={1.1} />
        <PlaneText at={[1, 1.1]} anchor="start" offset={[5, -3]}>one time constant</PlaneText>
        <PlaneText at={[5, 0.5]} anchor="start" offset={[5, 4]}>½CV²</PlaneText>
        <Curve pts={us.map((u) => [u, ledgerUnits(u).es] as XY)} series="lib-c1" width={3} />
        <Curve pts={us.map((u) => [u, ledgerUnits(u).ec] as XY)} series="lib-c2" width={3} />
        <Curve pts={us.map((u) => [u, ledgerUnits(u).er] as XY)} series="lib-c3" width={3} />
        {marks.map((u) => {
          const l = ledgerUnits(u)
          return (
            <g key={u}>
              <PDot at={[u, l.es]} series="lib-c1" r={4.5} label={fix(l.es, 4)} offset={[7, -7]} />
              <PDot at={[u, l.er]} series="lib-c3" r={4.5} label={fix(l.er, 4)} offset={[7, u === 1 ? 15 : -8]} />
              <PDot at={[u, l.ec]} series="lib-c2" r={4.5} label={fix(l.ec, 4)} offset={[7, 15]} />
            </g>
          )
        })}
        <Bracket x={5.55} y0={0} y1={ledgerUnits(5).es} />
      </Plane>
      <Key
        items={[
          { role: 'c1', text: 'supplied by source' },
          { role: 'c2', text: 'stored in capacitor' },
          { role: 'c3', text: 'dissipated in resistor' },
        ]}
      />
      <Reading
        items={[
          'Shaded band between the stored and dissipated curves: the resistor always burns more than the capacitor stores (1 − x² > (1 − x)² for 0 < x < 1), so the curves never cross.',
          'Bracket at the right edge: supplied = stored + dissipated. At 5τ: 0.9933 = 0.4933 + 0.5000.',
        ]}
      />
    </Fig>
  )
}

/** Vertical bracket in plane coordinates (a right-hand brace marking one quantity as the sum of the others). */
function Bracket({ x, y0, y1 }: { x: number; y0: number; y1: number }) {
  const { sx, sy } = usePlane()
  const px = sx(x)
  return (
    <polyline
      points={`${px - 5},${sy(y1)} ${px},${sy(y1)} ${px},${sy(y0)} ${px - 5},${sy(y0)}`}
      fill="none"
      strokeWidth={1.6}
      style={{ stroke: 'var(--color-ink)' }}
    />
  )
}

/* ───────────────────────── i13-1 : the energy ledger calculator ───────────────────────── */

const CH_DEFAULT = { R: 1e3, C: 1, V: 10, u: 1 } // C in µF, T1 in τ

function LedgerRow({ role, label, value, frac }: { role: Role; label: string; value: string; frac: number }) {
  return (
    <div className="grid grid-cols-[minmax(0,7.5rem)_minmax(0,1fr)] items-center gap-x-3 gap-y-1 text-sm @min-[30rem]:grid-cols-[8.5rem_minmax(0,1fr)_7rem]">
      <span className="text-ink-muted">{label}</span>
      <span className="block h-4 w-full rounded-sm bg-line/40" aria-hidden="true">
        <span className="block h-full rounded-sm" style={{ width: `${Math.max(0, Math.min(1, frac)) * 100}%`, background: `var(--lib-${role})` }} />
      </span>
      <span className="col-span-2 tabular-nums text-ink @min-[30rem]:col-span-1 @min-[30rem]:text-right">{value}</span>
    </div>
  )
}

function I131Fig() {
  const [s, setS] = useState(CH_DEFAULT)
  const set = (p: Partial<typeof CH_DEFAULT>) => setS((q) => ({ ...q, ...p }))
  const c = useMemo(() => charge({ R: s.R, C: s.C * 1e-6, V: s.V, u: s.u }), [s])
  const T1 = s.u * c.tau
  const span = Math.max(T1, 5 * c.tau)
  const ts = timeScale(span)
  const X: [number, number] = [0, span * ts.k]
  const eu = c.CV2 < 1e-6 ? { k: 1e9, u: 'nJ' } : { k: 1e6, u: 'µJ' }
  const e = (E: number) => `${fix(E * eu.k, 2)} ${eu.u}`
  const none = s.u <= 0
  const tickX = linTicks(0, span * ts.k, 5, (v) => fix(v, v < 10 && v !== Math.round(v) ? 2 : 0))
  const vT = linTicks(0, s.V, 4, (v) => fix(v, v === Math.round(v) ? 0 : 1)).filter((t) => t.v <= s.V * 1.1)
  const pT: AxisTick[] = [0, 0.25, 0.5, 0.75, 1].map((v) => ({ v, label: v === 0 ? '0' : String(v) }))
  const vPts: XY[] = none ? [] : sampleFn((t) => vCap(s.V, c.tau, t), 0, T1, 120).map(([t, v]) => [t * ts.k, v] as XY)
  const pr: XY[] = none ? [] : sampleFn((t) => pRes(c.tau, t), 0, T1, 120).map(([t, v]) => [t * ts.k, v] as XY)
  const ps: XY[] = none ? [] : sampleFn((t) => pSrc(c.tau, t), 0, T1, 120).map(([t, v]) => [t * ts.k, v] as XY)
  const drop = (pts: XY[]): XY[] => (pts.length ? [...pts, [pts[pts.length - 1][0], 0]] : pts)
  const tiny = tauTiny(span, c.tau)
  const fracPct = (c.rFrac ?? 0) * 100
  return (
    <Fig
      id="i13-1"
      number="13.2"
      kind="Interactive"
      title="Charge a capacitor through a resistor and read the energy ledger."
      note="Change R by a factor of 1000 while T₁/τ is large and watch the three energies stay put while the peak power moves. Shorten T₁ and the resistor takes a larger share of what the source supplies."
    >
      <ControlGrid max={2}>
        <LogField label="Resistance R" value={s.R} min={10} max={1e6} unit="Ω" onChange={(R) => set({ R })} />
        <LogField label="Capacitance C" value={s.C} min={0.01} max={100} unit="µF" onChange={(C) => set({ C })} />
        <Fld name="V" label="Source voltage V" value={s.V} min={1} max={20} step={0.5} unit="V" dec={1} onChange={(V) => set({ V })} />
        <Fld name="T₁" label="Charging time T₁" value={s.u} min={0.1} max={10} step={0.1} unit="τ" dec={1} onChange={(u) => set({ u })} />
      </ControlGrid>
      <div className="mt-3">
        <ResetButton onClick={() => setS(CH_DEFAULT)} />
      </div>
      {none ? <p role="status" className="mt-2 text-sm text-accent">no time has passed: all energies are zero</p> : null}
      {tiny ? <p role="status" className="mt-2 text-sm text-accent">time constant is tiny compared with the axis</p> : null}
      <div className="mt-4">
        <PanelGrid>
          <Panel title="Capacitor voltage v_C">
            <Plane bare clip={false} x={X} y={[0, 1.1 * s.V]} equal={false} aspect={0.8} maxHeight={300} label={`Capacitor voltage against time in ${ts.unit}. The switch closes at 0 and opens at ${fix(T1 * ts.k, 3)} ${ts.unit}; the voltage rises as V(1 − e^(−t/RC)) to ${fix(vCap(s.V, c.tau, T1), 3)} volts of ${fix(s.V, 1)}.`}>
              <Axes x={X} y={[0, 1.1 * s.V]} xTicks={tickX} yTicks={vT} xLabel={`t (${ts.unit})`} yLabel="v_C (V)" />
              <HLine y={s.V} series="lib-ink" dotted from={0} to={span * ts.k} />
              <VLine x={T1 * ts.k} series="lib-ink" dotted from={0} to={1.1 * s.V} />
              <PlaneText at={[0, 1.1 * s.V]} anchor="start" offset={[4, 13]}>closes</PlaneText>
              <PlaneText at={[T1 * ts.k, 1.1 * s.V]} anchor={T1 * ts.k > span * ts.k * 0.5 ? 'end' : 'start'} offset={[T1 * ts.k > span * ts.k * 0.5 ? -4 : 4, 27]}>opens</PlaneText>
              <Curve pts={vPts} series="lib-c2" width={3} />
            </Plane>
          </Panel>
          <Panel title="Power, in units of V²/R">
            <Plane bare clip={false} x={X} y={[0, 1.1]} equal={false} aspect={0.8} maxHeight={300} label={`Resistor power (green, e^(−2t/τ)) and source power (blue, e^(−t/τ)) in units of V squared over R, against time in ${ts.unit}, from closing to opening. Both start at 1 (peak ${si(c.pPeak, 'W', 3)}); the source power is always the larger.`}>
              <Axes x={X} y={[0, 1.1]} xTicks={tickX} yTicks={pT} xLabel={`t (${ts.unit})`} yLabel="p / (V²/R)" />
              <VLine x={T1 * ts.k} series="lib-ink" dotted from={0} to={1.1} />
              <Curve pts={drop(ps)} series="lib-c1" width={3} />
              <Curve pts={drop(pr)} series="lib-c3" width={3} />
            </Plane>
          </Panel>
        </PanelGrid>
      </div>
      <Key
        items={[
          { role: 'c2', text: 'capacitor voltage' },
          { role: 'c1', text: 'source power p_S' },
          { role: 'c3', text: 'resistor power p_R' },
        ]}
      />
      <div className="@container mt-4 space-y-2" role="group" aria-label={`Energy ledger in ${eu.u}, same scale for all three bars: the full bar is CV² = ${e(c.CV2)}`}>
        <p className="label-mono text-ink-muted">Energy ledger (full bar = CV² = {e(c.CV2)})</p>
        <LedgerRow role="c1" label="supplied E_S" value={e(c.Es)} frac={c.Es / c.CV2} />
        <LedgerRow role="c2" label="stored E_C" value={e(c.Ec)} frac={c.Ec / c.CV2} />
        <LedgerRow role="c3" label="dissipated E_R" value={e(c.Er)} frac={c.Er / c.CV2} />
        <p className="text-sm text-ink-muted tabular-nums">supplied − stored − dissipated = {residualText(c.residual, c.Es)} J</p>
      </div>
      <div className="mt-3">
        <StatGrid cols={3}>
          <Stat label="Time constant τ = RC" value={si(c.tau, 's', 3)} />
          <Stat label="Supplied E_S" value={e(c.Es)} />
          <Stat label="Stored E_C" value={e(c.Ec)} />
          <Stat label="Dissipated E_R" value={e(c.Er)} />
          <Stat label="Resistor fraction E_R/E_S = (1+x)/2" value={`${fix(fracPct, 1)}%`} sub={none ? 'nothing supplied yet' : `x = e^(−T₁/τ) = ${sig(c.x, 4)}`} />
          <Stat label="Peak resistor power V²/R" value={si(c.pPeak, 'W', 3)} />
        </StatGrid>
      </div>
    </Fig>
  )
}

/* ───────────────────────── f13-2 : the CMOS inverter in its two states ───────────────────────── */

/** One panel of the inverter. vin = 5: NFET conducts (C discharges); vin = 0: PFET conducts (C charges). */
function Inverter({ high }: { high: boolean }) {
  const X = 150
  const pOn = !high
  const nOn = high
  const arrowRole: Role = high ? 'c3' : 'c2'
  const node: Pt = [X, 150]
  const open = (y0: number, y1: number) => {
    const m = (y0 + y1) / 2
    return (
      <g>
        <Wire pts={[[X, y0], [X, y0 + 12]]} />
        <Wire pts={[[X, y1 - 12], [X, y1]]} />
        <Dt at={[X, y0 + 12]} r={2.6} />
        <Dt at={[X, y1 - 12]} r={2.6} />
        <Wire pts={[[X, y0 + 12], [X + 13, m]]} role="muted" w={2} />
        <Wire pts={[[X - 7, m - 7], [X + 7, m + 7]]} role="c4" w={2.4} />
        <Wire pts={[[X + 7, m - 7], [X - 7, m + 7]]} role="c4" w={2.4} />
      </g>
    )
  }
  return (
    <Frame w={270} h={292} label={high ? 'CMOS inverter with input high, 5 volts: the NFET pull-down conducts through R_ONn, the PFET is an open switch, the output is 0 volts and the load capacitor discharges to ground. A red cross marks the broken path from supply to ground.' : 'CMOS inverter with input low, 0 volts: the PFET pull-up conducts through R_ONp, the NFET is an open switch, the output is 5 volts and the load capacitor charges from the supply. A red cross marks the broken path from supply to ground.'} maxWidth={300}>
      <T x={X} y={12} bold>V_S = 5 V</T>
      <Dt at={[X, 22]} />
      <Wire pts={[[X, 22], [X, 40]]} />
      {/* PFET (top) */}
      {pOn ? <Res a={[X, 40]} b={[X, 112]} role="c2" /> : open(40, 112)}
      <Wire pts={[[X, 112], node]} />
      <Wire pts={[[X - 24, 54], [X - 24, 98]]} w={2.4} />
      <circle cx={X - 31} cy={76} r={3.5} strokeWidth={1.6} style={{ fill: 'var(--color-paper)', stroke: 'var(--color-ink)' }} />
      <Wire pts={[[30, 76], [X - 34.5, 76]]} />
      <T x={X + 12} y={80} anchor="start" role={pOn ? 'c2' : 'muted'} bold>
        {pOn ? 'R_ONp' : 'PFET off'}
      </T>
      {/* NFET (bottom) */}
      <Wire pts={[node, [X, 188]]} />
      {nOn ? <Res a={[X, 188]} b={[X, 252]} role="c3" /> : open(188, 252)}
      <Wire pts={[[X, 252], [X, 262]]} />
      <Gnd at={[X, 262]} />
      <Wire pts={[[X - 24, 202], [X - 24, 238]]} w={2.4} />
      <Wire pts={[[30, 220], [X - 24, 220]]} />
      <T x={X + 12} y={224} anchor="start" role={nOn ? 'c3' : 'muted'} bold>
        {nOn ? 'R_ONn' : 'NFET off'}
      </T>
      {/* gate rail and the input label */}
      <Wire pts={[[30, 76], [30, 220]]} />
      <Dt at={[30, 148]} r={3} />
      <T x={34} y={172} anchor="start">{high ? 'v_IN = 5 V' : 'v_IN = 0 V'}</T>
      <T x={X + 6} y={140} anchor="start">{high ? 'v_O = 0 V' : 'v_O = 5 V'}</T>
      {/* output node, load capacitor */}
      <Dt at={node} />
      <Wire pts={[node, [214, 150], [214, 176]]} />
      <Wire pts={[[204, 176], [224, 176]]} w={2.2} />
      <Wire pts={[[204, 184], [224, 184]]} w={2.2} />
      <Wire pts={[[214, 184], [214, 206]]} />
      <Gnd at={[214, 206]} />
      <T x={236} y={184} anchor="start">C</T>
      {/* the only current */}
      {high ? (
        <g>
          <Arr from={[214, 168]} to={[214, 156]} role={arrowRole} w={2.6} />
          <Arr from={[204, 150]} to={[168, 150]} role={arrowRole} w={2.6} />
          <Arr from={[X, 160]} to={[X, 182]} role={arrowRole} w={2.6} />
          <Arr from={[X, 255]} to={[X, 262]} role={arrowRole} w={2.6} head={5} />
        </g>
      ) : (
        <g>
          <Arr from={[X, 26]} to={[X, 38]} role={arrowRole} w={2.6} head={6} />
          <Arr from={[X, 118]} to={[X, 142]} role={arrowRole} w={2.6} />
          <Arr from={[168, 150]} to={[204, 150]} role={arrowRole} w={2.6} />
          <Arr from={[214, 154]} to={[214, 170]} role={arrowRole} w={2.6} />
        </g>
      )}
    </Frame>
  )
}

function F132Fig() {
  const row = (high: boolean) => (
    <Table
      caption={high ? 'State with input high' : 'State with input low'}
      head={['device', 'state']}
      rows={
        high
          ? [
              ['NFET (pull-down)', 'v_GS = 5 V ≥ 1 V: on, R_ONn'],
              ['PFET (pull-up)', 'v_GS = 5 − 5 = 0 V: off'],
              ['output', 'v_O = 0 V'],
              ['supply-to-ground path', 'none'],
            ]
          : [
              ['NFET (pull-down)', 'v_GS = 0 V: off'],
              ['PFET (pull-up)', 'v_GS = 0 − 5 = −5 V ≤ −1 V: on, R_ONp'],
              ['output', 'v_O = 5 V'],
              ['supply-to-ground path', 'none'],
            ]
      }
    />
  )
  return (
    <Fig
      id="f13-2"
      number="13.3"
      title="A CMOS inverter in its two states: one transistor always breaks the path from supply to ground."
      note="Top transistor: PFET (pull-up). Bottom transistor: NFET (pull-down). In each state one of them is off, so no steady current flows from the supply to ground. The arrows show the only current that flows: the capacitor being charged (right) or discharged (left)."
    >
      <PanelGrid>
        <Panel title="Input high, v_IN = 5 V: C discharges">
          <Inverter high />
          <div className="mt-2">{row(true)}</div>
        </Panel>
        <Panel title="Input low, v_IN = 0 V: C charges">
          <Inverter high={false} />
          <div className="mt-2">{row(false)}</div>
        </Panel>
      </PanelGrid>
      <Key items={[{ role: 'c2', text: 'PFET on: pull-up resistor R_ONp, charging current' }, { role: 'c3', text: 'NFET on: pull-down resistor R_ONn, discharging current' }, { role: 'c4', text: 'broken supply-to-ground path' }]} />
      <Reading items={['V_S = 5 V, V_TN = 1 V, V_TP = −1 V. The off transistor is drawn as an open switch in grey; the red cross marks where the supply-to-ground path is broken.']} />
    </Fig>
  )
}

/* ───────────────────────── i13-2 : chip power, resistor pull-up against CMOS ───────────────────────── */

const LMIN = -3
const LMAX = 6
const CP_DEFAULT = { N: CHIP_DEFAULT.N, f: CHIP_DEFAULT.f, C: CHIP_DEFAULT.C * 1e15, VS: CHIP_DEFAULT.VS, RL: CHIP_DEFAULT.RL, alpha: CHIP_DEFAULT.alpha, leak: 0 } // C in fF, leakage in nW

const POW_TICKS: AxisTick[] = [
  [-3, '1 mW'],
  [-2, '10 mW'],
  [-1, '100 mW'],
  [0, '1 W'],
  [1, '10 W'],
  [2, '100 W'],
  [3, '1 kW'],
  [4, '10 kW'],
  [5, '100 kW'],
  [6, '1 MW'],
].map(([v, label]) => ({ v: v as number, label: label as string }))

/** Vertical bar on a logarithmic power axis from `lo` watts upward; segments stack in log space. */
function LogBar({ x, w = 0.56, parts, total, label }: { x: number; w?: number; parts: { from: number; to: number; role: 'c1' | 'c2' | 'c3' | 'c4' }[]; total: number; label?: string }) {
  const { sx, sy } = usePlane()
  const lg = (p: number) => Math.min(LMAX, Math.max(LMIN, Math.log10(Math.max(p, 1e-30))))
  const off = total > 10 ** LMAX
  return (
    <g>
      {parts.map((p, k) => {
        const a = lg(p.from)
        const b = lg(p.to)
        if (!(b > a) || p.to <= 10 ** LMIN) return null
        return <rect key={k} x={sx(x - w / 2)} width={sx(x + w / 2) - sx(x - w / 2)} y={sy(b)} height={Math.max(0, sy(a) - sy(b))} style={{ fill: `var(--lib-${p.role})`, fillOpacity: 0.85 }} />
      })}
      {total > 10 ** LMIN ? <rect x={sx(x - w / 2)} width={sx(x + w / 2) - sx(x - w / 2)} y={sy(lg(total))} height={Math.max(0, sy(LMIN) - sy(lg(total)))} fill="none" strokeWidth={1.6} style={{ stroke: 'var(--color-ink)' }} /> : null}
      {off ? (
        <text x={sx(x)} y={sy(LMAX) - 5} textAnchor="middle" fontSize={11} fontWeight={600} style={{ fill: 'var(--lib-c4)' }}>
          off scale
        </text>
      ) : null}
      {label ? (
        <text x={sx(x)} y={sy(LMIN) + 18} textAnchor="middle" fontSize={11} style={{ fill: 'var(--color-ink)' }}>
          {label}
        </text>
      ) : null}
    </g>
  )
}

function I132Fig() {
  const [s, setS] = useState(CP_DEFAULT)
  const set = (p: Partial<typeof CP_DEFAULT>) => setS((q) => ({ ...q, ...p }))
  const prm = useMemo(() => ({ N: s.N, f: s.f, C: s.C * 1e-15, VS: s.VS, RL: s.RL, alpha: s.alpha, leak: s.leak * 1e-9 }), [s])
  const p = useMemo(() => chipPower(prm), [prm])
  const low = s.VS < VS_MIN
  const W4 = (v: number) => si(v, 'W', 4)
  const off = (v: number) => (v > 10 ** LMAX ? `${W4(v)} (off scale)` : W4(v))
  const X: [number, number] = [0, 3]
  const dom: [number, number] = [-1.45, 3.15]
  const Y: [number, number] = [LMIN, LMAX + 0.55]
  const perGate = { stat: prm.VS ** 2 / (2 * prm.RL), dyn: prm.alpha * prm.C * prm.VS ** 2 * prm.f }
  const ratioText = p.ratio === null ? 'n/a (CMOS power is zero)' : `${sig(p.ratio, 3)}×`
  return (
    <Fig
      id="i13-2"
      number="13.4"
      kind="Interactive"
      title="Chip power: the resistor-pull-up design against CMOS."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note="Defaults are the lecture's numbers: 10⁸ gates, 1 GHz, 0.1 fF, 5 V, 10 kΩ. Vary V_S and watch the dynamic power fall as its square; vary f and watch only the dynamic bars move."
    >
      <ControlGrid max={2}>
        <LogField label="Number of gates N" value={s.N} min={1e4} max={1e9} unit="gates" onChange={(N) => set({ N })} />
        <LogField label="Clock frequency f" value={s.f} min={1e6} max={1e10} unit="Hz" onChange={(f) => set({ f })} />
        <LogField label="Load capacitance C per gate" value={s.C} min={0.01} max={10} unit="fF" onChange={(C) => set({ C })} />
        <Fld name="V_S" label="Supply voltage V_S" value={s.VS} min={VS_MIN} max={5} step={0.1} unit="V" dec={1} onChange={(VS) => set({ VS })} />
        <LogField label="Pull-up resistance R_L" value={s.RL} min={1e3} max={1e6} unit="Ω" onChange={(RL) => set({ RL })} />
        <Fld name="α" label="Activity α" value={s.alpha} min={0} max={1} step={0.05} unit="" dec={2} onChange={(alpha) => set({ alpha })} />
        <Fld name="leakage" label="Leakage per gate (CMOS)" value={s.leak} min={0} max={100} step={1} unit="nW" dec={0} onChange={(leak) => set({ leak })} />
      </ControlGrid>
      <div className="mt-3">
        <ResetButton onClick={() => setS(CP_DEFAULT)} />
      </div>
      {low ? <p role="status" className="mt-2 text-sm text-accent">below the range this model covers</p> : null}
      <div className="mt-4">
        <Plane bare clip={false} x={dom} y={Y} equal={false} aspect={0.9} maxHeight={420} label={`Chip power on a logarithmic axis from 1 milliwatt to 1 megawatt. Pull-up design: static ${W4(p.pullStatic)}, dynamic ${W4(p.pullDyn)}, total ${W4(p.pullTotal)}. CMOS: ${W4(p.cmos)}. Pull-up design with R_L raised eight-fold: static ${W4(p.remedyStatic)}, total ${W4(p.remedyTotal)}. Reference lines at 100 watts, an air-cooled processor, and 5 watts, the author's handheld round number.`}>
          <Axes x={X} y={[LMIN, LMAX + 0.55]} xTicks={[]} yTicks={POW_TICKS} yLabel="power" />
          <HLine y={Math.log10(AIR_COOLED_W)} series="lib-ink" dotted from={0} to={3} />
          <HLine y={Math.log10(HANDHELD_W)} series="lib-ink" dotted from={0} to={3} />
          <PlaneText at={[3, Math.log10(AIR_COOLED_W)]} anchor="end" offset={[-3, -5]}>100 W</PlaneText>
          <PlaneText at={[3, Math.log10(HANDHELD_W)]} anchor="end" offset={[-3, 14]}>5 W</PlaneText>
          <LogBar
            x={0.5}
            label="pull-up"
            total={p.pullTotal}
            parts={[
              { from: 10 ** LMIN, to: p.pullStatic, role: 'c4' },
              { from: p.pullStatic, to: p.pullTotal, role: 'c3' },
            ]}
          />
          <LogBar x={1.5} label="CMOS" total={p.cmos} parts={[{ from: 10 ** LMIN, to: p.cmos, role: 'c2' }]} />
          <LogBar
            x={2.5}
            label={`R_L × ${REMEDY}`}
            total={p.remedyTotal}
            parts={[
              { from: 10 ** LMIN, to: p.remedyStatic, role: 'c4' },
              { from: p.remedyStatic, to: p.remedyTotal, role: 'c3' },
            ]}
          />
        </Plane>
      </div>
      <Key
        items={[
          { role: 'c4', text: 'static power V_S²/(2R_L)' },
          { role: 'c3', text: 'dynamic power α C V_S² f' },
          { role: 'c2', text: 'CMOS: dynamic + leakage' },
        ]}
      />
      <Reading
        items={[
          'Bars stack on a logarithmic axis: the outline is the pull-up total, the red part is the static power from 1 mW up to its value, and the green part is what the dynamic power adds on top.',
          `Third bar: the pull-up design with R_L raised ${REMEDY}-fold (the lecture's remedy). Dotted lines: 100 W, air-cooled processor; 5 W, handheld limit (author's round number).`,
          'Speed is not modelled here (see Section 13.9), so lowering V_S appears to be free.',
        ]}
      />
      <div className="mt-3">
        <StatGrid cols={3}>
          <Stat label="Pull-up static power" value={off(p.pullStatic)} />
          <Stat label="Pull-up dynamic power" value={off(p.pullDyn)} />
          <Stat label="CMOS power" value={off(p.cmos)} sub={s.leak > 0 ? `of which leakage ${W4(p.cmosLeak)}` : undefined} />
          <Stat label="Ratio pull-up / CMOS" value={ratioText} />
          <Stat label="Energy per cycle per gate C V_S²" value={si(p.ePerCycle, 'J', 3)} />
          <Stat label="Pull-up total" value={off(p.pullTotal)} />
        </StatGrid>
      </div>
      <div className="mt-3">
        <Table
          caption="Per-gate values"
          head={['per gate', 'pull-up', 'CMOS']}
          rows={[
            ['static power', si(perGate.stat, 'W', 4), si(0, 'W', 4)],
            ['dynamic power', si(perGate.dyn, 'W', 4), si(perGate.dyn, 'W', 4)],
            ['leakage', si(0, 'W', 4), si(prm.leak, 'W', 4)],
          ]}
        />
      </div>
    </Fig>
  )
}

/* ───────────────────────── f13-3 : predicted temperature rise ───────────────────────── */

function F133Fig() {
  const X: [number, number] = [0, 1000]
  const dom: [number, number] = [0, 1150]
  const Y: [number, number] = [0, 50]
  const xT: AxisTick[] = [0, 200, 400, 600, 800, 1000].map((v) => ({ v, label: String(v) }))
  const yT: AxisTick[] = [0, 10, 20, 30, 40, 50].map((v) => ({ v, label: String(v) }))
  const yR: AxisTick[] = yT.map((t) => ({ v: t.v, label: String(20 + t.v) }))
  const pts = DEMO_STEPS.map((d) => ({ ...d, x: d.VS * d.VS * d.f, dT: tempRise(d.VS, d.f) }))
  return (
    <Fig
      id="f13-3"
      number="13.5"
      title="Predicted temperature rise of a CMOS inverter against V_S²f, with the four settings of the demonstration."
      note="The line is the rule ΔT = k V_S²f with k = 0.05 K/(V²·kHz) fixed by step 1. Steps 1 and 3 land on the same point because quartering V_S² cancels quadrupling f."
    >
      <Plane bare clip={false} x={dom} y={Y} equal={false} aspect={0.75} maxHeight={380} label="Temperature rise ΔT in kelvin against V_S² f in volt-squared kilohertz, 0 to 1000. The straight line ΔT = 0.05 V_S² f runs from (0, 0) to (1000, 50). Step 1 (10 V, 2 kHz) and step 3 (5 V, 8 kHz) both sit at (200, 10); step 2 (10 V, 8 kHz) is at (800, 40). Step 4 (15 V, 100 kHz) is at V_S² f = 22 500, a predicted rise of 1125 K, far off the right edge of the axis. A right-hand axis shows the absolute temperature 20 plus ΔT in degrees Celsius, 20 to 70.">
        <Axes x={X} y={Y} xTicks={xT} yTicks={yT} yTicksR={yR} xLabel="V_S²f (V²·kHz)" yLabel="ΔT (K)" />
        <Curve pts={[[0, 0], [1000, K_TEMP * 1000]]} series="lib-c1" width={3} />
        <PolyLine pts={[[200, 10], [200, 24]]} series="lib-ink" width={1.5} dashed />
        <PlaneText at={[200, 24]} anchor="start" offset={[6, -16]}>same V_S²f,</PlaneText>
        <PlaneText at={[200, 24]} anchor="start" offset={[6, -2]}>same rise</PlaneText>
        <Ring at={[pts[2].x, pts[2].dT]} />
        <PDot at={[pts[0].x, pts[0].dT]} series="lib-c2" r={5.5} label="1, 3" offset={[-10, 20]} anchor="start" />
        <PDot at={[pts[1].x, pts[1].dT]} series="lib-c1" r={5.5} label="2" offset={[-10, 22]} anchor="end" />
        <Arr4 />
      </Plane>
      <Key
        items={[
          { role: 'c1', text: 'rule ΔT = 0.05 V_S²f; step 2 (10 V, 8 kHz)' },
          { role: 'c2', text: 'step 1 (10 V, 2 kHz), filled marker' },
          { role: 'c3', text: 'step 3 (5 V, 8 kHz), open ring around the same point' },
          { role: 'c4', text: 'step 4: 1125 K predicted — transistor smokes' },
        ]}
      />
      <Reading items={['Right-hand axis: absolute temperature 20 + ΔT in °C. Step 4 (15 V, 100 kHz) has V_S²f = 22 500 and is drawn as an arrow off the right edge.']} />
      <div className="mt-3">
        <Table
          caption="The four settings"
          head={['step', 'V_S (V)', 'f (kHz)', 'V_S²f', 'rise (K)']}
          rows={pts.map((d) => [String(d.step), String(d.VS), String(d.f), d.x.toLocaleString('en-US').replace(',', '\u2009'), fix(d.dT, 0)])}
        />
      </div>
    </Fig>
  )
}

/** Open green ring (step 3) drawn around the filled step-1 marker at the same point. */
function Ring({ at }: { at: XY }) {
  const { sx, sy } = usePlane()
  return <circle cx={sx(at[0])} cy={sy(at[1])} r={10} strokeWidth={2.4} style={{ fill: 'none', stroke: 'var(--lib-c3)' }} />
}

/** Red arrow off the right edge for step 4. */
function Arr4() {
  const { sx, sy } = usePlane()
  const y = sy(45)
  const x0 = sx(700)
  const x1 = sx(1000) + 6
  return (
    <g>
      <line x1={x0} x2={x1 - 6} y1={y} y2={y} strokeWidth={2.4} style={{ stroke: 'var(--lib-c4)' }} />
      <polygon points={`${x1 + 6},${y} ${x1 - 6},${y - 5} ${x1 - 6},${y + 5}`} style={{ fill: 'var(--lib-c4)' }} />
      <text x={x1 - 8} y={y - 6} textAnchor="end" fontSize={11} fontWeight={600} style={{ fill: 'var(--lib-c4)' }}>
        step 4
      </text>
    </g>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch13Visual({ id }: { id: string }) {
  switch (id) {
    case 'f13-1':
      return <F131Fig />
    case 'i13-1':
      return <I131Fig />
    case 'f13-2':
      return <F132Fig />
    case 'i13-2':
      return <I132Fig />
    case 'f13-3':
      return <F133Fig />
    default:
      return null
  }
}
