import { useId, useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, Toggle } from '@/components/long-form/chart-kit'
import { Dot, Plane, PlaneText, Poly, Ring, Segment } from '@/components/library/viz-kit'
import { Curve, HLine, sampleFn } from '@/components/library/plot-kit'
import { Dia, Term } from '../uc29/schem'
import { Arr, Axes, Clipped, Dt, Fig, Frame, Gnd, Key, Marks, NumFld, Panel, PanelGrid, Res, T, Table, Wire, WARN, fix, linTicks, type Pt } from './shared'
import { HatchDef, Jfet, jfetPorts } from './bjt-symbols'
import {
  SWITCH_DEFAULT,
  TRACER_VGS,
  boundary,
  chopper,
  drainCurrent,
  familyVgs,
  gm as gmOf,
  jfetRegion,
  rdsOn,
  selfBias,
  switchPoint,
  switchSummary,
  transfer,
  type SwitchInput,
} from './math-ch06'

const SERIES = ['lib-c1', 'lib-c2', 'lib-c3', 'lib-c4'] as const
const num = (v: number, d: number) => fix(v, d)
const mn = (v: number) => (v < 0 ? `−${-v}` : String(v))

/* ───────────────────────── f6-1 : JFET structure ───────────────────────── */

function Section({ depl, label, uid }: { depl: 'thin' | 'thick' | 'wedge'; label: string; uid: string }) {
  const hatch = `url(#${uid})`
  const top = depl === 'thin' ? 6 : 16
  const x0 = 24
  const x1 = 156
  const poly = (pts: Pt[]) => pts.map((p) => p.join(',')).join(' ')
  const t1 = depl === 'wedge' ? poly([[x0, 52], [x1, 52], [x1, 72], [x0, 56]]) : poly([[x0, 52], [x1, 52], [x1, 52 + top], [x0, 52 + top]])
  const t2 = depl === 'wedge' ? poly([[x0, 98], [x1, 98], [x1, 78], [x0, 94]]) : poly([[x0, 98], [x1, 98], [x1, 98 - top], [x0, 98 - top]])
  return (
    <Frame w={180} h={150} maxWidth={300} label={label}>
      <HatchDef id={uid} />
      <rect x={x0} y={22} width={x1 - x0} height={30} style={{ fill: 'var(--lib-c2)', opacity: 0.3 }} />
      <rect x={x0} y={98} width={x1 - x0} height={30} style={{ fill: 'var(--lib-c2)', opacity: 0.3 }} />
      <rect x={x0} y={52} width={x1 - x0} height={46} style={{ fill: 'var(--lib-c1)', opacity: 0.3 }} />
      <polygon points={t1} fill={hatch} strokeWidth={1} style={{ stroke: 'var(--color-ink-muted)' }} />
      <polygon points={t2} fill={hatch} strokeWidth={1} style={{ stroke: 'var(--color-ink-muted)' }} />
      <rect x={x0} y={22} width={x1 - x0} height={106} fill="none" strokeWidth={1.6} style={{ stroke: 'var(--color-ink)' }} />
      <T x={90} y={41} role="c2" bold>p gate</T>
      <T x={90} y={117} role="c2" bold>p gate</T>
      <T x={90} y={79} role="c1" bold>n channel</T>
      <T x={12} y={79}>S</T>
      <T x={168} y={79}>D</T>
      <T x={90} y={12} role="muted">{depl === 'wedge' ? 'wedge-shaped depletion' : 'depletion layers'}</T>
      <T x={90} y={144} role="muted">{depl === 'wedge' ? 'narrowest near D' : depl === 'thick' ? 'thicker layers' : 'thin layers'}</T>
    </Frame>
  )
}

function F61() {
  const uid = useId().replace(/:/g, '')
  const jp = jfetPorts([130, 100], 60)
  return (
    <Fig
      id="f6-1"
      number="6.1"
      evidence={['SYNTHESIS']}
      title="An n-channel JFET: a channel between source and drain, squeezed from the sides by the depletion regions of the reverse-biased gate junctions."
      note="Electrons flow from source to drain through the n channel. The gate junction is reverse biased, so the gate takes almost no current; a more negative gate voltage narrows the channel. In panel C the drain voltage reverse-biases the junction more strongly at the drain end, so the channel narrows unevenly."
    >
      <PanelGrid>
        <Panel title="A: V_GS = 0, V_DS ≈ 0">
          <Section depl="thin" uid={`${uid}a`} label="Cross-section A, V_GS zero and V_DS near zero: a wide n channel between source on the left and drain on the right, with thin uniform depletion layers against the p-type gates above and below." />
        </Panel>
        <Panel title="B: V_GS = −2 V, V_DS ≈ 0">
          <Section depl="thick" uid={`${uid}b`} label="Cross-section B, V_GS minus 2 volts and V_DS near zero: thicker uniform depletion layers and a narrower channel." />
        </Panel>
        <Panel title="C: V_GS = 0, V_DS large">
          <Section depl="wedge" uid={`${uid}c`} label="Cross-section C, V_GS zero and V_DS large: wedge-shaped depletion layers, thickest at the drain end, so the channel is narrowest near the drain, the start of pinch-off." />
        </Panel>
        <Panel title="Circuit symbol">
          <Frame w={260} h={210} maxWidth={320} label="N-channel JFET symbol with the gate arrow pointing in. The drain current I_D flows into the drain and out of the source. The gate current I_G is about zero. V_GS is zero or negative, with the gate negative relative to the source.">
            <Jfet at={[130, 100]} lead={60} />
            <Wire pts={[jp.d, [jp.d[0], 40]]} />
            <Arr from={[jp.d[0], 22]} to={[jp.d[0], 56]} role="ink" />
            <T x={jp.d[0] + 8} y={34} anchor="start">ID</T>
            <Wire pts={[jp.s, [jp.s[0], 176]]} />
            <Arr from={[jp.s[0], 144]} to={[jp.s[0], 178]} role="ink" />
            <T x={jp.s[0] + 8} y={166} anchor="start">ID</T>
            <T x={jp.g[0]} y={88} anchor="start">G</T>
            <T x={jp.d[0] - 8} y={22} anchor="end">D</T>
            <T x={jp.s[0] - 8} y={196} anchor="end">S</T>
            <T x={jp.g[0]} y={118} anchor="start">IG ≈ 0</T>
            <T x={14} y={150} anchor="start">VGS ≤ 0</T>
            <T x={14} y={164} anchor="start" role="muted">(G negative of S)</T>
            <T x={14} y={14} anchor="start" role="muted">reverse-biased pn junction</T>
            <Arr from={[60, 20]} to={[98, 84]} role="muted" head={6} w={1.2} />
          </Frame>
        </Panel>
      </PanelGrid>
    </Fig>
  )
}

/* ───────────────────────── f6-2 : transfer and output families ───────────────────────── */

const F62_VGS = [0, -1, -2, -3, -4, -5]
const F62_PTS: [number, number][] = [[0, 9], [-1, 6.164], [-2, 3.863], [-3, 2.098], [-4, 0.867], [-5, 0.171], [-5.8, 0]]

function F62() {
  const trans = useMemo(() => sampleFn((v) => transfer(v), -6, 0, 240), [])
  const curves = useMemo(() => F62_VGS.map((v) => sampleFn((x) => drainCurrent(v, x), 0, 12, 300)), [])
  const par = useMemo(() => sampleFn((x) => boundary(x), 0, 5.8, 100), [])
  const xt = [-6, -5, -4, -3, -2, -1, 0].map((v) => ({ v, label: mn(v) }))
  return (
    <Fig
      id="f6-2"
      number="6.2"
      title="Transfer characteristic and output characteristic family of device D (I_DSS = 9 mA, V_off = -5.8 V)."
      note="Left: drain current against gate-source voltage (saturation). Right: drain current against drain-source voltage for fixed gate-source voltages; the dashed parabola marks the edge of saturation. The unequal gaps between curves come from the square law."
    >
      <PanelGrid>
        <Panel title="Transfer characteristic">
          <Plane bare clip={false} equal={false} x={[-6, 0.3]} y={[0, 10]} aspect={0.95} maxHeight={340} label="Drain current in milliamperes against gate-source voltage from minus 6 to 0 volt: a parabola from 9.000 milliamperes at 0 volt falling to zero at the pinch-off voltage minus 5.8 volt. Marked points (V_GS, I_D): (0, 9.000), (minus 1, 6.164), (minus 2, 3.863), (minus 3, 2.098), (minus 4, 0.867), (minus 5, 0.171), (minus 5.8, 0).">
            <Axes x={[-6, 0]} y={[0, 10]} xTicks={xt} yTicks={[0, 2, 4, 6, 8, 10].map((v) => ({ v, label: String(v) }))} xLabel="VGS (V)" yLabel="ID (mA)" />
            <Clipped>
              <Curve pts={trans} series="lib-c1" width={2.8} />
            </Clipped>
            <Marks pts={F62_PTS} series="lib-c2" r={4} titles={F62_PTS.map(([v, i]) => `VGS ${mn(v)} V, ID ${num(i, 3)} mA`)} />
            <PlaneText at={[-5.8, 0]} anchor="end" offset={[-5, -10]} className="fill-ink text-[12px]">Voff</PlaneText>
            <PlaneText at={[0, 9]} anchor="end" offset={[-8, -8]} className="fill-ink text-[12px]">IDSS</PlaneText>
          </Plane>
        </Panel>
        <Panel title="Output characteristics">
          <Plane bare clip={false} equal={false} x={[0, 15.5]} y={[0, 10]} aspect={0.95} maxHeight={340} label="Drain current in milliamperes against drain-source voltage from 0 to 12 volts for gate-source voltages 0, minus 1, minus 2, minus 3, minus 4 and minus 5 volts. Each curve rises through an ohmic region and flattens at 9.000, 6.164, 3.863, 2.098, 0.867 and 0.171 milliamperes; the knees are at 5.8, 4.8, 3.8, 2.8, 1.8 and 0.8 volts. A dashed parabola through the knees marks the edge of saturation.">
            <Axes x={[0, 12]} y={[0, 10]} xTicks={[0, 2, 4, 6, 8, 10, 12].map((v) => ({ v, label: String(v) }))} yTicks={[0, 2, 4, 6, 8, 10].map((v) => ({ v, label: String(v) }))} xLabel="VDS (V)" yLabel="ID (mA)" />
            <Clipped>
              <Curve pts={par} series="lib-ink" dashed width={1.6} opacity={0.7} />
              {curves.map((pts, k) => (
                <Curve key={k} pts={pts} series={SERIES[k % 4]} width={2.4} />
              ))}
            </Clipped>
            {F62_VGS.map((v, k) => (
              <PlaneText key={v} at={[12, transfer(v)]} anchor="start" offset={[5, 4]} series={SERIES[k % 4]}>{v === 0 ? '0 V' : `${mn(v)} V`}</PlaneText>
            ))}
            <PlaneText at={[1.4, 9.3]} anchor="start" offset={[0, 0]}>ohmic</PlaneText>
            <PlaneText at={[9, 7.6]} anchor="middle">saturation</PlaneText>
            <PlaneText at={[9, 1.5]} anchor="middle">cutoff</PlaneText>
          </Plane>
        </Panel>
      </PanelGrid>
      <Key items={[{ role: 'c1', text: 'curves labelled by VGS at their right ends' }, { role: 'ink', text: 'dashed: ID = 0.2675 VDS², through the knees', dashed: true }]} />
      <p className="mt-2 text-sm text-ink-muted">Saturation is the constant-current plateau; cutoff is V_GS ≤ −5.8 V, where the curve lies on the axis. Knees at V_DS = 5.8, 4.8, 3.8, 2.8, 1.8, 0.8 V; at V_DS = 5.8 V the parabola gives 9.0 mA.</p>
    </Fig>
  )
}

/* ───────────────────────── i6-1 : JFET explorer ───────────────────────── */

interface JState {
  vgs: number
  vds: number
  idss: number
  vo: number
}
const J_DEFAULT: JState = { vgs: -2, vds: 8, idss: 9, vo: 5.8 }

function I61() {
  const [s, setS] = useState<JState>(J_DEFAULT)
  const set = <K extends keyof JState>(k: K) => (v: JState[K]) => setS((o) => ({ ...o, [k]: v }))
  const voff = -s.vo
  const region = jfetRegion(s.vgs, s.vds, voff)
  const id = drainCurrent(s.vgs, s.vds, s.idss, voff)
  const idSat = transfer(s.vgs, s.idss, voff)
  const g = gmOf(s.vgs, s.idss, voff)
  const sat = s.vgs - voff
  const rds = rdsOn(s.vgs, s.idss, voff) * 1000
  const xLo = -Math.max(1.08 * s.vo, Math.abs(s.vgs) + 0.3)
  const yTop = 1.1 * s.idss
  const trans = useMemo(() => sampleFn((v) => transfer(v, s.idss, voff), xLo, 0, 240), [s.idss, voff, xLo])
  const vList = familyVgs(voff)
  const curves = useMemo(() => vList.map((v) => sampleFn((x) => drainCurrent(v, x, s.idss, voff), 0, 15, 300)), [s.idss, voff]) // eslint-disable-line react-hooks/exhaustive-deps
  const cur = useMemo(() => sampleFn((x) => drainCurrent(s.vgs, x, s.idss, voff), 0, 15, 300), [s.vgs, s.idss, voff])
  const par = useMemo(() => sampleFn((x) => boundary(x, s.idss, voff), 0, s.vo, 100), [s.idss, voff, s.vo])
  const xt = linTicks(xLo, 0, 5)
  const tan: Pt[] = [[xLo, idSat + g * (xLo - s.vgs)], [0, idSat + g * (0 - s.vgs)]]
  const state =
    region === 'cutoff' ? 'Cut off: I_D = 0' : region === 'ohmic' ? 'Region: ohmic' : 'Region: saturation'
  return (
    <Fig
      id="i6-1"
      number="6.3"
      kind="Interactive"
      title="A JFET explorer: move V_GS and V_DS and watch the operating point on the transfer and output curves."
      note="In saturation I_D depends on V_GS alone; below V_DS(sat) = V_GS − V_off the current falls off the plateau. I_DSS scales the parabola vertically and V_off scales it horizontally without changing its shape; g_m is the slope of the tangent at the Q-point."
    >
      <ControlGrid>
        <NumFld label="VGS" unit="V" value={s.vgs} min={-8} max={0} step={0.05} outsideMessage="Keep VGS between −8 V and 0: the gate junction must stay reverse biased (VGS ≤ 0)" onChange={set('vgs')} />
        <NumFld label="VDS" unit="V" value={s.vds} min={0} max={15} step={0.1} onChange={set('vds')} />
        <NumFld label="IDSS" unit="mA" value={s.idss} min={1} max={20} step={0.5} onChange={set('idss')} />
        <NumFld label="|Voff|" unit="V" value={s.vo} min={1} max={8} step={0.1} onChange={set('vo')} />
      </ControlGrid>
      <div className="mt-3">
        <ResetButton onClick={() => setS(J_DEFAULT)} />
      </div>
      <PanelGrid>
        <Panel title="Transfer curve and tangent">
          <Plane bare clip={false} equal={false} x={[xLo, 0.3]} y={[0, yTop]} aspect={0.9} maxHeight={320} label={`Transfer characteristic for I_DSS ${num(s.idss, 1)} milliamperes and V_off minus ${num(s.vo, 1)} volts. The marker is at V_GS ${num(s.vgs, 2)} volts. ${region === 'cutoff' ? 'The device is cut off.' : `The saturation current there is ${num(idSat, 3)} milliamperes; the tangent slope g_m is ${num(g, 3)} millisiemens.`}`}>
            <Axes x={[xLo, 0]} y={[0, yTop]} xTicks={xt} yTicks={linTicks(0, yTop, 4)} xLabel="VGS (V)" yLabel="ID (mA)" />
            <Clipped>
              <Curve pts={trans} series="lib-c1" width={2.6} />
              {region !== 'cutoff' ? <Curve pts={tan} series="lib-c2" dashed width={1.8} /> : null}
            </Clipped>
            <Dot at={[s.vgs, idSat]} r={5.5} />
          </Plane>
        </Panel>
        <Panel title="Output family and operating point">
          <Plane bare clip={false} equal={false} x={[0, 15]} y={[0, yTop]} aspect={0.9} maxHeight={320} label={`Output characteristics for five gate voltages scaled with V_off, the boundary parabola, and the operating point at V_DS ${num(s.vds, 1)} volts, I_D ${num(id, 3)} milliamperes (${region}).`}>
            <Axes x={[0, 15]} y={[0, yTop]} xTicks={[0, 3, 6, 9, 12, 15].map((v) => ({ v, label: String(v) }))} yTicks={linTicks(0, yTop, 4)} xLabel="VDS (V)" yLabel="ID (mA)" />
            <Clipped>
              <Curve pts={par} series="lib-ink" dashed width={1.5} opacity={0.7} />
              {curves.map((pts, k) => (
                <Curve key={k} pts={pts} series={SERIES[k % 4]} width={1.8} opacity={0.75} />
              ))}
              {region !== 'cutoff' ? <Curve pts={cur} series="lib-c2" width={3} /> : null}
            </Clipped>
            <Dot at={[s.vds, id]} r={5.5} />
          </Plane>
        </Panel>
      </PanelGrid>
      <Key items={[{ role: 'c1', text: 'family curves: VGS = 0, −1, −2, −3, −4 V × (|Voff|/5.8)' }, { role: 'c2', text: 'curve at the chosen VGS, and tangent (slope gm)' }, { role: 'ink', text: 'edge of saturation', dashed: true }]} />
      <StatGrid cols={3} className="mt-4">
        <Stat label="Region" value={region} />
        <Stat label="I_D" value={`${num(id, 3)} mA`} />
        <Stat label="V_DS(sat) = V_GS − V_off" value={region === 'cutoff' ? '—' : `${num(sat, 2)} V`} />
        <Stat label="g_m" value={`${num(g, 3)} mS`} />
        <Stat label="Small-signal channel resistance" value={region === 'ohmic' ? `${num(rds, 0)} Ω` : '—'} sub={region === 'ohmic' ? 'ohmic region, small V_DS' : 'ohmic only'} />
      </StatGrid>
      <div className="mt-2 space-y-1 text-sm" aria-live="polite">
        <p className={region === 'cutoff' ? WARN : 'text-ink'}>{state}</p>
        {s.vds === 0 ? <p className="text-ink-muted">V_DS = 0: ohmic region, zero current.</p> : null}
        <p className="text-ink-muted">Example: V_GS = −2 V, V_DS = 1 V gives ohmic I_D = 0.5351 (3.8 × 1 − 0.5) = 1.766 mA.</p>
      </div>
    </Fig>
  )
}

/* ───────────────────────── f6-3 : curve-tracer display ───────────────────────── */

function StepZero() {
  return (
    <Frame w={260} h={112} maxWidth={340} label="Inset: the Type 575 step-zero switch. Set the switch to zero, which shorts the gate to the source, then adjust the step-zero control until the first curve sits exactly on V_GS = 0.">
      <rect x={4} y={4} width={252} height={104} rx={6} fill="none" strokeWidth={1.4} style={{ stroke: 'var(--color-ink-muted)' }} />
      <T x={130} y={22} bold>575 step-zero switch</T>
      <circle cx={70} cy={48} r={5} fill="none" strokeWidth={1.6} style={{ stroke: 'var(--color-ink)' }} />
      <circle cx={190} cy={48} r={5} fill="none" strokeWidth={1.6} style={{ stroke: 'var(--color-ink)' }} />
      <Wire pts={[[130, 66], [186, 52]]} role="c2" w={3} />
      <Dt at={[130, 66]} r={4} role="c2" />
      <T x={70} y={74} role="muted">normal</T>
      <T x={190} y={74} role="c2" bold>ZERO</T>
      <T x={130} y={96} role="ink">adjust until curve 1 sits on VGS = 0</T>
    </Frame>
  )
}

function F63() {
  const curves = useMemo(() => TRACER_VGS.map((v) => sampleFn((x) => drainCurrent(v, x), 0, 10, 300)), [])
  const i20 = drainCurrent(-2, 8)
  const i25 = drainCurrent(-2.5, 8)
  const dI = i20 - i25
  const ticks = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((v) => ({ v, label: String(v) }))
  return (
    <Fig
      id="f6-3"
      number="6.4"
      title="Curve-tracer display for a JFET: the family of drain characteristics with negative gate steps, and the two readings that matter, I_DSS and the step spacing that gives g_m."
      note="Illustrative curves generated from the model of device D, not a measurement. The slope between two adjacent curves belongs to the gate voltage midway between them."
    >
      <Plane bare clip={false} equal={false} x={[0, 10]} y={[0, 10]} aspect={0.95} maxHeight={420} label={`Curve-tracer graticule, ten by ten divisions: drain-source voltage 0 to 10 volts at 1 volt per division and drain current 0 to 10 milliamperes at 1 milliampere per division. Eleven curves for V_GS from 0 to minus 5.0 volts in half-volt steps; the top curve reaches I_DSS of 9 milliamperes. A bracket at 8 volts between the minus 2.0 and minus 2.5 volt curves reads ${num(dI, 3)} milliamperes, giving g_m of ${num(dI / 0.5, 2)} millisiemens at V_GS minus 2.25 volts.`}>
        <Axes x={[0, 10]} y={[0, 10]} xTicks={ticks} yTicks={ticks} xLabel="VDS (1 V/div)" yLabel="ID (1 mA/div)" />
        <Clipped>
          {curves.map((pts, k) => (
            <Curve key={k} pts={pts} series="lib-c1" width={k === 0 ? 3.4 : 1.7} />
          ))}
        </Clipped>
        <Segment a={[8.35, i20]} b={[8.35, i25]} className="stroke-[var(--lib-c2)]" width={2.2} />
        <Segment a={[8.15, i20]} b={[8.35, i20]} className="stroke-[var(--lib-c2)]" width={2.2} />
        <Segment a={[8.15, i25]} b={[8.35, i25]} className="stroke-[var(--lib-c2)]" width={2.2} />
        <PlaneText at={[8.2, (i20 + i25) / 2]} anchor="end" offset={[-4, 4]} series="lib-c2">{`ΔID = ${num(dI, 3)} mA`}</PlaneText>
        <PlaneText at={[0.3, 9]} anchor="start" offset={[0, -8]}>IDSS = 9 mA</PlaneText>
        <PlaneText at={[10, 9]} anchor="end" offset={[-4, 15]} className="fill-ink-muted text-[12px]">VGS = 0</PlaneText>
      </Plane>
      <p className="mt-2 text-sm text-ink">
        Bracket at V_DS = 8 V: ΔI_D = {num(dI, 3)} mA over ΔV_GS = 0.5 V gives <strong>g_m = {num(dI / 0.5, 2)} mS at V_GS = −2.25 V</strong>. Curves: V_GS = 0, −0.5, …, −5.0 V (plateaus {TRACER_VGS.map((v) => num(drainCurrent(v, 10), 3)).join(', ')} mA).
      </p>
      <div className="mt-3">
        <StepZero />
      </div>
    </Fig>
  )
}

/* ───────────────────────── i6-2 : self-bias ───────────────────────── */

interface BiasState {
  rs: number
  rd: number
  vdd: number
  idss: number
  vo: number
}
const B_DEFAULT: BiasState = { rs: 3.9, rd: 6.2, vdd: 15, idss: 9, vo: 5.8 }

function I62() {
  const [s, setS] = useState<BiasState>(B_DEFAULT)
  const set = <K extends keyof BiasState>(k: K) => (v: BiasState[K]) => setS((o) => ({ ...o, [k]: v }))
  const voff = -s.vo
  const q = selfBias(s.rs, s.rd, s.vdd, s.idss, s.vo)
  const yTop = 1.1 * s.idss
  const xLo = -1.08 * s.vo
  const trans = useMemo(() => sampleFn((v) => transfer(v, s.idss, voff), xLo, 0, 240), [s.idss, voff, xLo])
  const fam = useMemo(() => [0, -1, -2, -3, -4, -5].filter((v) => v > voff).map((v) => sampleFn((x) => drainCurrent(v, x, s.idss, voff), 0, s.vdd, 240)), [s.idss, voff, s.vdd])
  const par = useMemo(() => sampleFn((x) => boundary(x, s.idss, voff), 0, Math.min(s.vo, s.vdd), 100), [s.idss, voff, s.vo, s.vdd])
  const shade: Pt[] = useMemo(() => {
    const top = par.filter((p) => p[1] <= yTop)
    const last = top[top.length - 1] ?? [0, 0]
    return [[0, 0], ...top, [last[0], yTop], [0, yTop]]
  }, [par, yTop])
  const intercept = s.vdd / (s.rd + s.rs)
  const offScale = intercept > yTop
  const lineEndV = offScale ? s.vdd - yTop * (s.rd + s.rs) : 0
  const biasLine: Pt[] = s.rs === 0 ? [[0, 0], [0, yTop]] : [[xLo, -xLo / s.rs], [0, 0]]
  const status = q.saturated ? 'saturated' : 'not saturated: device is in the ohmic region'
  return (
    <Fig
      id="i6-2"
      number="6.5"
      kind="Interactive"
      title="Self-bias on the curves: drag R_S and watch the Q-point slide along the transfer curve, then drag R_D and watch the load line pivot."
      note="The self-bias line V_GS = −I_D R_S meets the transfer parabola at the Q-point; a larger R_S gives a lower and more stable I_D. The DC load line V_DS = V_DD − I_D (R_D + R_S) fixes V_DS; the undistorted swing is limited by the smaller of the distances to V_DS(sat) and to V_DD."
    >
      <ControlGrid>
        <NumFld label="RS" unit="kΩ" value={s.rs} min={0} max={10} step={0.05} onChange={set('rs')} />
        <NumFld label="RD" unit="kΩ" value={s.rd} min={0.5} max={20} step={0.1} onChange={set('rd')} />
        <NumFld label="VDD" unit="V" value={s.vdd} min={5} max={30} step={0.5} onChange={set('vdd')} />
        <NumFld label="IDSS" unit="mA" value={s.idss} min={1} max={20} step={0.5} onChange={set('idss')} />
        <NumFld label="|Voff|" unit="V" value={s.vo} min={1} max={8} step={0.1} onChange={set('vo')} />
      </ControlGrid>
      <div className="mt-3">
        <ResetButton onClick={() => setS(B_DEFAULT)} />
      </div>
      <PanelGrid>
        <Panel title="Transfer curve and bias line">
          <Plane bare clip={false} equal={false} x={[xLo, 0.3]} y={[0, yTop]} aspect={0.9} maxHeight={320} label={`Transfer curve with the self-bias line I_D = −V_GS / R_S through the origin. Q-point at V_GS ${num(q.vgs, 3)} volts, I_D ${num(q.id, 3)} milliamperes.`}>
            <Axes x={[xLo, 0]} y={[0, yTop]} xTicks={linTicks(xLo, 0, 5)} yTicks={linTicks(0, yTop, 4)} xLabel="VGS (V)" yLabel="ID (mA)" />
            <Clipped>
              <Curve pts={trans} series="lib-c1" width={2.6} />
              <Curve pts={biasLine} series="lib-c2" width={2.4} />
            </Clipped>
            {q.saturated ? <Dot at={[q.vgs, q.id]} r={6} /> : <Ring at={[q.vgs, q.id]} series="lib-c3" r={6} width={2.4} />}
          </Plane>
        </Panel>
        <Panel title="Output family and load line">
          <Plane bare clip={false} equal={false} x={[0, s.vdd]} y={[0, yTop]} aspect={0.9} maxHeight={320} label={`Output family for V_GS 0 to minus 5 volts, the DC load line from ${offScale ? 'off the top of the chart' : `${num(intercept, 3)} milliamperes`} at 0 volt to ${num(s.vdd, 1)} volts at 0 milliamperes, and the Q-point at V_DS ${num(q.vds, 2)} volts, I_D ${num(q.id, 3)} milliamperes. The ohmic region is shaded.`}>
            <Axes x={[0, s.vdd]} y={[0, yTop]} xTicks={linTicks(0, s.vdd, 5)} yTicks={linTicks(0, yTop, 4)} xLabel="VDS (V)" yLabel="ID (mA)" />
            <Clipped>
              <Poly pts={shade} series="lib-ink" opacity={0.1} width={0} />
              <Curve pts={par} series="lib-ink" dashed width={1.5} opacity={0.7} />
              {fam.map((pts, k) => (
                <Curve key={k} pts={pts} series={SERIES[k % 4]} width={1.6} opacity={0.7} />
              ))}
              <Segment a={[offScale ? lineEndV : 0, offScale ? yTop : intercept]} b={[s.vdd, 0]} className="stroke-ink" width={2.6} />
            </Clipped>
            {q.saturated ? <Dot at={[q.vds, q.id]} r={6} /> : <Ring at={[q.vds, q.id]} series="lib-c3" r={6} width={2.4} />}
            {offScale ? <PlaneText at={[0, yTop]} anchor="start" offset={[8, 16]}>load line off scale</PlaneText> : null}
          </Plane>
        </Panel>
      </PanelGrid>
      <Key items={[{ role: 'c1', text: 'transfer curve' }, { role: 'c2', text: 'bias line ID = −VGS/RS' }, { role: 'ink', text: 'DC load line; dashed: edge of saturation (shaded: ohmic)' }]} />
      <StatGrid cols={3} className="mt-4">
        <Stat label="I_DQ" value={`${num(q.id, 3)} mA`} />
        <Stat label="V_GS" value={`${num(q.vgs, 3)} V`} />
        <Stat label="V_DS" value={`${num(q.vds, 2)} V`} />
        <Stat label="V_DS(sat)" value={`${num(q.vdsSat, 2)} V`} />
        <Stat label="g_m" value={`${num(q.gm, 3)} mS`} />
        <Stat label="A_v (R_S bypassed)" value={num(q.av, 2)} />
        <Stat label="Lower / upper headroom" value={`${num(q.lower, 2)} V / ${num(q.upper, 2)} V`} sub={`swing ${num(Math.max(0, q.swing), 2)} V`} />
      </StatGrid>
      <div className="mt-2 space-y-1 text-sm" aria-live="polite">
        <p className={q.saturated ? 'text-ink' : WARN}>Status: {status}</p>
        {!q.saturated ? <p className={WARN}>Not saturated: the square law no longer applies; reduce R_D or R_S</p> : null}
        <p className="text-ink-muted">Check: R_S = 0.644 kΩ, R_D = 1.683 kΩ gives I_DQ = 3.438 mA, V_GS = −2.215 V, V_DS = 7.0 V, A_v = −3.23.</p>
      </div>
    </Fig>
  )
}

/* ───────────────────────── f6-4 : incremental model and configurations ───────────────────────── */

function IncModel() {
  return (
    <Frame w={260} h={190} maxWidth={340} label="Low-frequency incremental model of a JFET: the gate G is an open circuit; between drain D and source S there is a current source g_m v_gs, arrow from D to S, in parallel with r_ds; v_gs is measured from G to S.">
      <Wire pts={[[14, 100], [60, 100]]} />
      <Term at={[14, 100]} />
      <Term at={[60, 100]} />
      <Wire pts={[[60, 100], [60, 100]]} />
      <Wire pts={[[120, 40], [246, 40]]} />
      <Wire pts={[[120, 150], [246, 150]]} />
      <Wire pts={[[120, 40], [120, 77]]} />
      <Dia at={[120, 95]} r={18} role="c1" kind="i" dir={[0, 1]} />
      <Wire pts={[[120, 113], [120, 150]]} />
      <Res a={[190, 40]} b={[190, 150]} role="c2" />
      <Dt at={[190, 40]} r={2.4} />
      <Dt at={[190, 150]} r={2.4} />
      <Term at={[246, 40]} />
      <Term at={[246, 150]} />
      <Wire pts={[[14, 150], [60, 150]]} dashed role="muted" />
      <T x={14} y={88} anchor="start">G</T>
      <T x={246} y={28} anchor="end">D</T>
      <T x={246} y={170} anchor="end">S</T>
      <T x={56} y={132} anchor="end" role="c3">vgs</T>
      <T x={30} y={126} role="c3" bold>+</T>
      <T x={30} y={164} role="c3" bold>−</T>
      <Wire pts={[[36, 100], [36, 150]]} role="c3" dashed w={1.2} />
      <T x={138} y={99} anchor="start" role="c1">gm vgs</T>
      <T x={198} y={99} anchor="start" role="c2">rds</T>
      <T x={14} y={182} anchor="start" role="muted">G is an open circuit</T>
    </Frame>
  )
}

function Amp({ kind }: { kind: 'cs' | 'cd' | 'cg' }) {
  const label =
    kind === 'cs'
      ? 'Common-source small-signal circuit: the input drives the gate, which has R_G to ground; the source is at ac ground; the output is at the drain across R_L.'
      : kind === 'cd'
        ? 'Common-drain small-signal circuit: the input drives the gate with R_G to ground; the drain is at ac ground; the output is at the source across R_S.'
        : 'Common-gate small-signal circuit: the gate is grounded; the input enters the source through R_i with R_S to ground; the output is at the drain across R_L.'
  const Dx = 150
  return (
    <Frame w={260} h={252} maxWidth={340} label={label}>
      {kind !== 'cg' ? (
        <g>
          <Wire pts={[[14, 100], [70, 100]]} />
          <Term at={[14, 100]} role="c3" />
          <T x={14} y={88} anchor="start" role="c3">vin</T>
          <Dt at={[70, 100]} r={2.4} />
          <Res a={[70, 100]} b={[70, 160]} role="c2" />
          <Gnd at={[70, 160]} />
          <T x={78} y={134} anchor="start" role="c2">RG</T>
        </g>
      ) : (
        <g>
          <Wire pts={[[14, 182], [28, 182]]} />
          <Term at={[14, 182]} role="c3" />
          <T x={14} y={170} anchor="start" role="c3">vin</T>
          <Res a={[28, 182]} b={[100, 182]} role="c2" />
          <Wire pts={[[100, 182], [Dx, 182]]} />
          <T x={64} y={212} role="c2">Ri</T>
          <Gnd at={[64, 188]} />
          <Wire pts={[[92, 98], [92, 104]]} />
          <Gnd at={[92, 100]} />
          <T x={92} y={92} role="muted">G at ground</T>
        </g>
      )}
      <Wire pts={[[Dx, 40], [Dx, 77]]} />
      <Dia at={[Dx, 95]} r={18} role="c1" kind="i" dir={[0, 1]} />
      <Wire pts={[[Dx, 113], [Dx, 182]]} />
      <T x={Dx + 22} y={99} anchor="start" role="c1">gm vgs</T>
      {kind === 'cd' ? (
        <g>
          <Wire pts={[[Dx, 40], [Dx, 30]]} />
          <T x={Dx - 6} y={24} anchor="end" role="muted">D at ac ground</T>
          <Wire pts={[[Dx, 30], [Dx + 10, 30]]} />
          <Gnd at={[Dx + 10, 30]} />
        </g>
      ) : (
        <g>
          <Wire pts={[[Dx, 40], [210, 40]]} />
          <Res a={[210, 40]} b={[210, 150]} role="c2" />
          <Gnd at={[210, 150]} />
          <T x={218} y={100} anchor="start" role="c2">RL</T>
          <Wire pts={[[210, 40], [246, 40]]} />
          <Term at={[246, 40]} role="c3" />
          <T x={246} y={28} anchor="end" role="c3">vout</T>
        </g>
      )}
      {kind === 'cs' ? <Gnd at={[Dx, 182]} /> : null}
      {kind === 'cd' ? (
        <g>
          <Wire pts={[[Dx, 182], [210, 182]]} />
          <Res a={[210, 182]} b={[210, 236]} role="c2" />
          <T x={218} y={214} anchor="start" role="c2">RS</T>
          <Wire pts={[[210, 182], [246, 182]]} />
          <Term at={[246, 182]} role="c3" />
          <T x={246} y={170} anchor="end" role="c3">vout</T>
        </g>
      ) : null}
      {kind === 'cg' ? (
        <g>
          <Dt at={[Dx, 182]} r={2.4} />
          <Res a={[Dx, 182]} b={[Dx, 240]} role="c2" />
          <T x={Dx + 8} y={214} anchor="start" role="c2">RS</T>
        </g>
      ) : null}
    </Frame>
  )
}

function F64() {
  return (
    <Fig
      id="f6-4"
      number="6.6"
      title="The low-frequency incremental model of a JFET, and the three amplifier configurations built from it."
      note="The model has no r_π: the input resistance is the bias resistor R_G you connect, not the device. Formulas assume r_ds much larger than the load."
    >
      <Panel title="Incremental model">
        <IncModel />
      </Panel>
      <div className="mt-6">
        <PanelGrid cols={2}>
          <Panel title="Common source">
            <Amp kind="cs" />
            <Table caption="Common source" head={['Quantity', 'Formula']} rows={[['Gain', 'Av = −gm RL (RS bypassed); −gm RL/(1 + gm RS) with unbypassed RS'], ['Zin', 'RG'], ['Zout', 'RL']]} />
          </Panel>
          <Panel title="Common drain">
            <Amp kind="cd" />
            <Table caption="Common drain" head={['Quantity', 'Formula']} rows={[['Gain', 'Av = gm RS/(1 + gm RS)'], ['Zin', 'RG'], ['Zout', '(1/gm) ∥ RS = RS/(1 + gm RS)']]} />
          </Panel>
          <Panel title="Common gate">
            <Amp kind="cg" />
            <Table caption="Common gate" head={['Quantity', 'Formula']} rows={[['Gain', 'Av = gm RL/(1 + gm Ri + Ri/RS)'], ['Zin', '(1/gm) ∥ RS'], ['Zout', 'RL']]} />
          </Panel>
        </PanelGrid>
      </div>
    </Fig>
  )
}

/* ───────────────────────── i6-3 : series switch ───────────────────────── */

function I63() {
  const [s, setS] = useState<SwitchInput>(SWITCH_DEFAULT)
  const set = <K extends keyof SwitchInput>(k: K) => (v: SwitchInput[K]) => setS((o) => ({ ...o, [k]: v }))
  const sum = switchSummary(s)
  const A = s.a
  const rdsPts = useMemo(() => sampleFn((v) => { const p = switchPoint(v, s); return p.open ? NaN : p.rds * 1000 }, -A, A, 200), [s, A])
  const finite = rdsPts.map((p) => p[1]).filter((y) => Number.isFinite(y))
  const rMax = finite.length ? Math.min(Math.max(1.15 * Math.max(...finite), 400), 20000) : 1000
  const vs = useMemo(() => sampleFn((th) => A * Math.sin(th), 0, 2 * Math.PI, 240), [A])
  const vout = useMemo(() => sampleFn((th) => switchPoint(A * Math.sin(th), s).t * A * Math.sin(th), 0, 2 * Math.PI, 240), [s, A])
  const tCurve = useMemo(() => sampleFn((th) => switchPoint(A * Math.sin(th), s).t, 0, 2 * Math.PI, 240), [s, A])
  const ts = tCurve.map((p) => p[1])
  const tLo = Math.max(0, Math.min(...ts) - 0.02)
  const rOf = (p: { open: boolean; rds: number }) => (p.open ? 'open' : `${num(p.rds * 1000, 0)} Ω`)
  const tOf = (p: { t: number }) => num(p.t, 4)
  const offMsg = sum.fullyOff ? 'Off: only the gate-junction leakage flows; v_out = 0' : `Not fully off: V_G must be at or below ${num(sum.offLevel, 1)} V; the switch still conducts at part of the waveform`
  return (
    <Fig
      id="i6-3"
      number="6.7"
      kind="Interactive"
      title="A JFET series switch: a gate voltage that follows the signal, the on-resistance it gives, and how much of the signal reaches the load."
      note="With the gate held at a fixed level, V_GS = V_G − v_s, so the on-resistance and the transmission depend on the signal level. A load much larger than r_ds(on) keeps the variation, and so the distortion, small."
    >
      <ControlGrid>
        <NumFld label="Signal amplitude A" unit="V" value={s.a} min={0.1} max={3} step={0.1} onChange={set('a')} />
        <NumFld label="Gate level VG" unit="V" value={s.vg} min={-8} max={0} step={0.1} onChange={set('vg')} />
        <NumFld label="Load RL" unit="kΩ" value={s.rl} min={0.1} max={1000} log sigFigs={3} onChange={set('rl')} />
      </ControlGrid>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <Toggle label="Switch state" value={s.on ? 'on' : 'off'} onChange={(v) => set('on')(v === 'on')} options={[{ value: 'on', label: 'On' }, { value: 'off', label: 'Off' }]} />
        <ResetButton onClick={() => setS(SWITCH_DEFAULT)} />
      </div>
      <PanelGrid>
        <Panel title="On-resistance against signal">
          <Plane bare clip={false} equal={false} x={[-A, A]} y={[0, rMax]} aspect={0.8} maxHeight={280} label={`On-resistance of the JFET in ohms against signal voltage from minus ${num(A, 1)} to plus ${num(A, 1)} volts with the gate held at ${num(s.vg, 1)} volts. At the negative peak ${rOf(sum.neg)}, at the positive peak ${rOf(sum.pos)}.`}>
            <Axes x={[-A, A]} y={[0, rMax]} xTicks={linTicks(-A, A, 5)} yTicks={linTicks(0, rMax, 4)} xLabel="vs (V)" yLabel="rds(on) (Ω)" />
            <Clipped>
              <Curve pts={rdsPts} series="lib-c1" width={2.6} />
            </Clipped>
            {!sum.neg.open ? <Marks pts={[[-A, sum.neg.rds * 1000]]} series="lib-c2" r={4.5} /> : null}
            {!sum.pos.open ? <Marks pts={[[A, sum.pos.rds * 1000]]} series="lib-c3" r={4.5} /> : null}
          </Plane>
        </Panel>
        <Panel title="Signal and output, one period">
          <Plane bare clip={false} equal={false} x={[0, 2 * Math.PI]} y={[-1.1 * A, 1.1 * A]} aspect={0.8} maxHeight={280} label={`One period of the signal (dashed) and the output (solid). Transmission ${tOf(sum.neg)} at the negative peak and ${tOf(sum.pos)} at the positive peak.`}>
            <Axes x={[0, 2 * Math.PI]} y={[-1.1 * A, 1.1 * A]} xTicks={[0, Math.PI, 2 * Math.PI].map((v, k) => ({ v, label: ['0', 'π', '2π'][k] }))} yTicks={linTicks(-1.1 * A, 1.1 * A, 4)} xLabel="θ" yLabel="V" />
            <Clipped>
              <Curve pts={vs} series="lib-ink" dashed width={1.6} />
              <Curve pts={vout} series="lib-c2" width={2.6} />
            </Clipped>
          </Plane>
        </Panel>
      </PanelGrid>
      <Panel title="Transmission T over the waveform (distortion estimate)">
        <Plane bare clip={false} equal={false} x={[0, 2 * Math.PI]} y={[tLo, 1]} aspect={0.32} maxHeight={170} label={`Transmission R_L over R_L plus r_ds against signal phase; spread ${num(sum.spreadPct, 2)} per cent.`}>
          <Axes x={[0, 2 * Math.PI]} y={[tLo, 1]} xTicks={[0, Math.PI, 2 * Math.PI].map((v, k) => ({ v, label: ['0', 'π', '2π'][k] }))} yTicks={linTicks(tLo, 1, 3, (v) => num(v, 2))} xLabel="θ" yLabel="T" />
          <Clipped>
            <Curve pts={tCurve} series="lib-c3" width={2.4} />
          </Clipped>
        </Plane>
      </Panel>
      <Key items={[{ role: 'c1', text: 'rds(on)' }, { role: 'ink', text: 'vs', dashed: true }, { role: 'c2', text: 'vout (and its negative-peak marker)' }, { role: 'c3', text: 'T, and positive-peak marker' }]} />
      <StatGrid cols={3} className="mt-4">
        <Stat label="r_ds(on) at the negative peak" value={rOf(sum.neg)} />
        <Stat label="r_ds(on) at the positive peak" value={rOf(sum.pos)} />
        <Stat label="T at the two peaks" value={`${tOf(sum.neg)} / ${tOf(sum.pos)}`} />
        <Stat label="T spread" value={`${num(sum.spreadPct, 2)} %`} />
        <Stat label="Off needs" value={`V_G ≤ ${num(sum.offLevel, 1)} V`} />
      </StatGrid>
      <div className="mt-2 space-y-1 text-sm" aria-live="polite">
        {sum.anyOpen ? <p className={WARN}>Switch opens at this signal level</p> : null}
        {sum.anyForward ? <p className={WARN}>Gate forward biased: V_GS must stay ≤ 0; lower V_G</p> : null}
        {!s.on ? <p className={sum.fullyOff ? 'text-ink' : WARN}>{offMsg}</p> : null}
        <p className="text-ink-muted">Help: R_L = 1 kΩ with the defaults gives T = 0.756 and 0.670.</p>
      </div>
    </Fig>
  )
}

/* ───────────────────────── f6-5 : chopper ───────────────────────── */

function Block({ y, h = 32, text, role = 'ink' }: { y: number; h?: number; text: string[]; role?: 'ink' | 'c2' | 'c3' | 'c4' }) {
  return (
    <g>
      <rect x={40} y={y} width={160} height={h} rx={4} fill="none" strokeWidth={1.6} style={{ stroke: role === 'ink' ? 'var(--color-ink)' : `var(--lib-${role})` }} />
      <T x={120} y={y + (text.length === 1 ? 20 : 15)} lh={13}>{text}</T>
    </g>
  )
}

function F65() {
  const c = chopper()
  const tx = [0, 0.5, 1, 1.5, 2].map((v) => ({ v, label: ['0', 'T/2', 'T', '3T/2', '2T'][v * 2] }))
  const chopped: Pt[] = [[0, c.high], [0.5, c.high], [0.5, 0], [1, 0], [1, c.high], [1.5, c.high], [1.5, 0], [2, 0]]
  const coupled: Pt[] = [[0, c.coupled], [0.5, c.coupled], [0.5, -c.coupled], [1, -c.coupled], [1, c.coupled], [1.5, c.coupled], [1.5, -c.coupled], [2, -c.coupled]]
  const fund = useMemo(() => sampleFn((t) => c.fundamental * Math.sin(2 * Math.PI * t), 0, 2, 240), [c.fundamental])
  const clock: Pt[] = [[0, 1], [0.5, 1], [0.5, 0], [1, 0], [1, 1], [1.5, 1], [1.5, 0], [2, 0]]
  return (
    <Fig
      id="f6-5"
      number="6.8"
      evidence={['SYNTHESIS']}
      title="A chopper: a series switch turns a DC signal into a square wave, a coupling capacitor removes the DC component, and an AC amplifier raises the level."
      note="Illustrative numbers from Worked example 6.10 (device D, r_ds(on) = 322 Ω, R_L = 100 kΩ). The chopper is author-built from the syllabus topic “FET switch, chopper, MUX”; the course gives no circuit."
    >
      <PanelGrid>
        <Panel title="Block diagram">
          <Frame w={240} h={300} maxWidth={300} label="Block diagram: the DC input goes through a series JFET switch driven by a clock at its gate, then the load resistor R_L, a coupling capacitor, an AC amplifier and an optional synchronous switch.">
            <T x={120} y={14} role="c1" bold>vin (DC, 5 mV)</T>
            <Arr from={[120, 20]} to={[120, 36]} role="c1" head={6} />
            <Block y={36} text={['series JFET switch', '(clock at the gate)']} role="c2" />
            <Arr from={[120, 68]} to={[120, 88]} role="ink" head={6} />
            <Block y={88} text={['RL = 100 kΩ']} role="c2" />
            <Arr from={[120, 120]} to={[120, 140]} role="ink" head={6} />
            <Block y={140} text={['coupling capacitor']} role="c3" />
            <Arr from={[120, 172]} to={[120, 192]} role="ink" head={6} />
            <Block y={192} text={['AC amplifier']} />
            <Arr from={[120, 224]} to={[120, 244]} role="ink" head={6} />
            <Block y={244} text={['synchronous switch', '(optional)']} role="c4" />
            <Wire pts={[[220, 52], [200, 52]]} role="muted" dashed />
            <T x={214} y={40} anchor="end" role="muted">clock</T>
          </Frame>
        </Panel>
        <Panel title="Waveforms, two clock periods">
          <Plane bare clip={false} equal={false} x={[0, 2.35]} y={[-4.5, 6.5]} aspect={1} maxHeight={320} label={`Two clock periods. The DC input is 5 millivolts; the chopped output is a square wave between 0 and ${num(c.high, 3)} millivolts; after the coupling capacitor it is a square wave between minus ${num(c.coupled, 3)} and plus ${num(c.coupled, 3)} millivolts; the dotted fundamental has amplitude ${num(c.fundamental, 3)} millivolts.`}>
            <Axes x={[0, 2]} y={[-4.5, 6.5]} xTicks={tx} yTicks={[-4, -2, 0, 2, 4, 6].map((v) => ({ v, label: mn(v) }))} xLabel="t" yLabel="mV" />
            <Clipped>
              <HLine y={5} series="lib-c1" width={2.4} dashed={false} />
              <Curve pts={chopped} series="lib-c2" width={2.4} />
              <Curve pts={coupled} series="lib-c3" width={2.4} />
              <Curve pts={fund} series="lib-c4" dotted width={2.6} />
            </Clipped>
          </Plane>
          <Plane bare clip={false} equal={false} x={[0, 2.35]} y={[-0.3, 1.4]} aspect={0.3} maxHeight={110} label="Clock waveform: high for the first half of each period, low for the second half.">
            <Axes x={[0, 2]} y={[-0.3, 1.4]} xTicks={tx} yTicks={[0, 1].map((v) => ({ v, label: String(v) }))} xLabel="t" yLabel="clock" />
            <Clipped>
              <Curve pts={clock} series="lib-ink" muted width={2} />
            </Clipped>
          </Plane>
        </Panel>
      </PanelGrid>
      <Key items={[{ role: 'c1', text: 'input, 5 mV' }, { role: 'c2', text: `chopped: 0 to ${num(c.high, 3)} mV` }, { role: 'c3', text: `after the capacitor: ±${num(c.coupled, 3)} mV` }, { role: 'c4', text: `fundamental (2/π) × ${num(c.high, 3)} = ${num(c.fundamental, 3)} mV`, dashed: true }]} />
      <p className="mt-2 text-sm text-ink-muted">
        Transmission R_L/(R_L + r_ds(on)) = 100/(100 + 0.322) = {num(c.transmission, 5)}. The DC component of a 50 per cent chop is half the peak and is blocked by the capacitor.
      </p>
    </Fig>
  )
}

export function Ch06Visual({ id }: { id: string }) {
  switch (id) {
    case 'f6-1':
      return <F61 />
    case 'f6-2':
      return <F62 />
    case 'i6-1':
      return <I61 />
    case 'f6-3':
      return <F63 />
    case 'i6-2':
      return <I62 />
    case 'f6-4':
      return <F64 />
    case 'i6-3':
      return <I63 />
    case 'f6-5':
      return <F65 />
    default:
      return null
  }
}
