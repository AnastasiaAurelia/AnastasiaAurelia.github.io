import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton } from '@/components/long-form/chart-kit'
import { ActionButton, ButtonRow, LegendItem, Plane, PlaneText, Poly, PolyLine, Arrow, Segment, type Series } from '@/components/library/viz-kit'
import { Curve, HLine, TickGrid, VLine, sampleFn } from '@/components/library/plot-kit'
import { Fig, LegendList, Lines, LogPlot, NumField, Panel, PanelGrid, SDot, ticks } from './shared'
import { dec, logClamp, sci, sig } from './math-shared'
import type { Pt } from './math-shared'
import {
  F101_OPT,
  FC_OPT,
  GRID_LIMITS,
  I101_DEFAULT_LOG_RHO,
  I101_FLOOR,
  I101_MAX_ITER,
  I101_REFERENCE,
  I101_TOL,
  I101_XSTAR,
  checkFn,
  consensusRun,
  dosePenalty,
  flowRun,
  gridRun,
  proxCheck,
  proxDose,
  rhoFromLog,
  rhoGrid,
  rhoRun,
  softThreshold,
} from './math-ch10'

const TXT = 'fill-ink text-[12px]'
const TXT_MUTED = 'fill-ink-muted text-[11px]'

/** Line with a dot at every point, in a series colour. */
function MarkedLine({ pts, series, width = 2, r = 3.5, dashed }: { pts: Pt[]; series: Series; width?: number; r?: number; dashed?: boolean }) {
  return (
    <>
      <PolyLine pts={pts} series={series} width={width} dashed={dashed} />
      {pts.map((p, i) => <SDot key={i} at={p} series={series} r={r} />)}
    </>
  )
}

/* ───────────────────────── f10-1 ───────────────────────── */

function F101() {
  const rows = useMemo(() => consensusRun(10), [])
  const xs: Pt[] = rows.filter((r) => r.x !== null).map((r) => [r.k, r.x as number])
  const zs: Pt[] = rows.map((r) => [r.k, r.z])
  const us: Pt[] = rows.map((r) => [r.k, r.u])
  const vs: Pt[] = rows.map((r) => [r.k, r.v])
  const xt = ticks(0, 10, 1, 0)
  const bars = rows.filter((r) => r.res !== null)
  return (
    <Fig
      id="f10-1"
      number="10.1"
      title="Consensus ADMM on a one-dimensional problem: the copies agree at iteration 3, long before the iterates reach the optimum."
      note="Upper panel shows the iterates of Worked example 10.3; lower panel shows the primal residual. The residual vanishes at k = 3 while x³ = 0.625 is still far from the optimum 1; afterwards the error 1 − xᵏ halves each step."
    >
      <Panel title="iterates x, z, u and v = z + u (ρ = 1, z⁰ = u⁰ = 0; x starts at k = 1)">
        <Plane x={[0, 10.4]} y={[-0.2, 3.2]} equal={false} bare aspect={0.5} maxHeight={360} label={`Iterates of consensus ADMM for minimising ½(x−3)² + 2|z| subject to x = z, k = 0 to 10. x: ${rows.slice(1, 6).map((r) => dec(r.x as number, 5)).join(', ')} then halving the distance to 1. z equals x from k = 3 on. u is 1.5 at k = 1 and 2 from k = 2. v = z + u climbs 1.5, 2.25, 2.625, 2.8125 toward 3. Dashed reference lines at x* = 1, u* = 2 and v* = 3.`}>
          <TickGrid xTicks={xt} yTicks={ticks(0, 3, 0.5, 1)} yLabel="value" />
          <HLine y={F101_OPT.x} dashed width={1.25} />
          <HLine y={F101_OPT.u} dashed width={1.25} />
          <HLine y={F101_OPT.v} dashed width={1.25} />
          <PlaneText at={[10.4, F101_OPT.x]} anchor="end" offset={[-4, -6]} className={TXT_MUTED}>x* = 1</PlaneText>
          <PlaneText at={[10.4, F101_OPT.u]} anchor="end" offset={[-4, -6]} className={TXT_MUTED}>u* = 2</PlaneText>
          <PlaneText at={[10.4, F101_OPT.v]} anchor="end" offset={[-4, 14]} className={TXT_MUTED}>v* = 3</PlaneText>
          <MarkedLine pts={vs} series="lib-c4" />
          <MarkedLine pts={us} series="lib-c3" />
          <MarkedLine pts={zs} series="lib-c2" />
          <MarkedLine pts={xs} series="lib-c1" />
        </Plane>
      </Panel>
      <Panel title="primal residual |xᵏ − zᵏ|">
        <Plane x={[0, 10.4]} y={[0, 1.6]} equal={false} bare aspect={0.34} maxHeight={220} label="Bars of the primal residual |x − z| for k = 1 to 10: 1.5, 0.5, then exactly 0 from k = 3 on. Callout: zero at k = 3, optimum not yet reached.">
          <TickGrid xTicks={xt} yTicks={ticks(0, 1.5, 0.5, 1)} xLabel="iteration k" />
          {bars.map((r) => (
            <g key={r.k}>
              {(r.res as number) > 0 ? <Poly pts={[[r.k - 0.28, 0], [r.k + 0.28, 0], [r.k + 0.28, r.res as number], [r.k - 0.28, r.res as number]]} series="lib-c2" opacity={0.75} width={0} /> : <SDot at={[r.k, 0]} series="lib-c2" r={4} ring />}
            </g>
          ))}
          <PlaneText at={[3.4, 1.05]} anchor="start" className={TXT}>zero at k = 3,</PlaneText>
          <PlaneText at={[3.4, 0.85]} anchor="start" className={TXT}>optimum not yet reached</PlaneText>
          <Arrow from={[3.35, 0.8]} to={[3.05, 0.14]} series="lib-ink" width={1.25} />
        </Plane>
      </Panel>
      <LegendList>
        <LegendItem series="lib-c1">xᵏ (first-block copy; k ≥ 1)</LegendItem>
        <LegendItem series="lib-c2">zᵏ (second-block copy); bars below: |xᵏ − zᵏ|</LegendItem>
        <LegendItem series="lib-c3">uᵏ (scaled dual variable)</LegendItem>
        <LegendItem series="lib-c4">vᵏ = zᵏ + uᵏ (the Douglas–Rachford variable)</LegendItem>
        <LegendItem series="lib-ink">dashed grey lines: x* = 1, u* = 2, v* = 3</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f10-2 ───────────────────────── */

function F102() {
  const rows = useMemo(() => flowRun(8), [])
  const fc1: Pt[] = rows.map((r) => [r.k, r.fc1])
  const fc2: Pt[] = rows.map((r) => [r.k, r.fc2])
  const mn: Pt[] = rows.map((r) => [r.k, r.min])
  return (
    <Fig
      id="f10-2"
      number="10.2"
      title="Block-distributed flow control: two copies of the crossing flow converge to the optimum, and their minimum is always feasible."
      note="Left, the network split into two groups with the crossing flow c replicated. Right, the two copies of c across ADMM iterations; they meet at the exact optimum 0.42265. Group 2's copy approaches from below, so the feasible minimum underestimates the optimum until convergence."
    >
      <PanelGrid cols={2}>
        <Panel title="network split into two groups">
          <Plane x={[0, 10]} y={[0, 6.4]} equal={false} bare aspect={0.8} maxHeight={320} label="Schematic of two groups of links. Group 1 contains link 1 with capacity 1 and group 2 contains link 2 with capacity 2. Flow a enters group 1 only, flow b enters group 2 only, and flow c crosses both groups, so it is replicated: copy c(1) in group 1 and copy c(2) in group 2.">
            <Poly pts={[[0.4, 1.8], [4.6, 1.8], [4.6, 5.2], [0.4, 5.2]]} series="lib-ink" opacity={0.05} width={1.5} />
            <Poly pts={[[5.4, 1.8], [9.6, 1.8], [9.6, 5.2], [5.4, 5.2]]} series="lib-ink" opacity={0.05} width={1.5} />
            <PlaneText at={[2.5, 4.55]} anchor="middle" className={TXT}>group 1</PlaneText>
            <PlaneText at={[2.5, 3.95]} anchor="middle" className={TXT}>link 1, cap 1</PlaneText>
            <PlaneText at={[7.5, 4.55]} anchor="middle" className={TXT}>group 2</PlaneText>
            <PlaneText at={[7.5, 3.95]} anchor="middle" className={TXT}>link 2, cap 2</PlaneText>
            <Arrow from={[2.5, 6.3]} to={[2.5, 5.25]} series="lib-c1" width={2.5} />
            <PlaneText at={[2.5, 6.3]} anchor="start" offset={[8, 4]} series="lib-c1">a</PlaneText>
            <Arrow from={[7.5, 6.3]} to={[7.5, 5.25]} series="lib-c2" width={2.5} />
            <PlaneText at={[7.5, 6.3]} anchor="start" offset={[8, 4]} series="lib-c2">b</PlaneText>
            <Segment a={[2.5, 0.55]} b={[2.5, 1.75]} className="stroke-ink" width={1.5} />
            <Segment a={[7.5, 0.55]} b={[7.5, 1.75]} className="stroke-ink" width={1.5} />
            <Arrow from={[0.5, 0.55]} to={[9.5, 0.55]} series="lib-c3" width={3} />
            <PlaneText at={[5, 0.55]} anchor="middle" offset={[0, -8]} series="lib-c3">c (crossing)</PlaneText>
            <PlaneText at={[2.5, 3.1]} anchor="middle" className={TXT}>copy c⁽¹⁾</PlaneText>
            <PlaneText at={[7.5, 3.1]} anchor="middle" className={TXT}>copy c⁽²⁾</PlaneText>
            <PlaneText at={[5, 3.1]} anchor="middle" className={TXT}>= ?</PlaneText>
          </Plane>
        </Panel>
        <Panel title="the two copies of c over ADMM iterations (ρ = 1)">
          <Plane x={[0.5, 8.5]} y={[0, 0.7]} equal={false} bare aspect={0.8} maxHeight={320} label={`Copies of the crossing flow for k = 1 to 8. Group 1 copy: ${rows.map((r) => dec(r.fc1, 4)).join(', ')}. Group 2 copy: ${rows.map((r) => dec(r.fc2, 4)).join(', ')}. The feasible minimum equals the group 2 copy at every iteration. Dashed line at the optimum ${dec(FC_OPT, 5)}.`}>
            <TickGrid xTicks={ticks(1, 8, 1, 0)} yTicks={ticks(0, 0.7, 0.1, 1)} xLabel="iteration k" yLabel="crossing flow" />
            <HLine y={FC_OPT} dashed width={1.5} />
            <PlaneText at={[8.5, FC_OPT]} anchor="end" offset={[-4, -7]} className={TXT_MUTED}>optimum 0.42265</PlaneText>
            <PolyLine pts={mn} series="lib-c3" width={6} opacity={0.55} />
            <MarkedLine pts={fc2} series="lib-c2" width={2} r={3.5} />
            <MarkedLine pts={fc1} series="lib-c1" width={2} r={3.5} />
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">f_c⁽¹⁾: group 1's copy of the crossing flow (0.5000, 0.3934, 0.4149, …, 0.4226 at k = 8)</LegendItem>
        <LegendItem series="lib-c2">f_c⁽²⁾: group 2's copy (0.0000, 0.3038, 0.3852, …, 0.4225 at k = 8)</LegendItem>
        <LegendItem series="lib-c3">feasible flow min(f_c⁽¹⁾, f_c⁽²⁾) (thick); it coincides with f_c⁽²⁾ at every k shown</LegendItem>
        <LegendItem series="lib-ink">dashed grey line: the optimum f_c* = 1 − 1/√3 = 0.42265</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f10-3 ───────────────────────── */

function F103() {
  const rows = useMemo(() => gridRun(8), [])
  const p1: Pt[] = rows.map((r) => [r.k, -r.p1])
  const p2: Pt[] = rows.map((r) => [r.k, -r.p2])
  const pb: Pt[] = rows.map((r) => [r.k, r.pbar])
  const u: Pt[] = rows.map((r) => [r.k, r.u])
  const xt = ticks(0, 8, 1, 0)
  return (
    <Fig
      id="f10-3"
      number="10.3"
      title="Smart-grid ADMM acts like a market: the price rises while demand exceeds supply."
      note="Production of each generator rises toward its optimum while the imbalance shrinks and the scaled price climbs toward the market-clearing price 14/3. Parameters ρ = 1 stay fixed."
    >
      <PanelGrid cols={2}>
        <Panel title="production qᵢ = −pᵢ of the two generators">
          <Plane x={[0, 8.3]} y={[0, 4]} equal={false} bare aspect={0.8} maxHeight={320} label={`Production of generator 1 and 2 for k = 0 to 8: generator 1 rises ${rows.slice(0, 6).map((r) => dec(-r.p1, 4)).join(', ')} toward 7/3; generator 2 rises ${rows.slice(0, 6).map((r) => dec(-r.p2, 4)).join(', ')} toward 11/3. Dashed limits at 2.333 and 3.667.`}>
            <TickGrid xTicks={xt} yTicks={ticks(0, 4, 1, 0)} xLabel="iteration k" yLabel="production q_i" />
            <HLine y={-GRID_LIMITS.p1} series="lib-c1" dashed width={1.25} />
            <HLine y={-GRID_LIMITS.p2} series="lib-c2" dashed width={1.25} />
            <PlaneText at={[0.1, -GRID_LIMITS.p1]} anchor="start" offset={[4, 15]} className={TXT_MUTED}>limit 2.333</PlaneText>
            <PlaneText at={[8.3, -GRID_LIMITS.p2]} anchor="end" offset={[-4, -6]} className={TXT_MUTED}>limit 3.667</PlaneText>
            <MarkedLine pts={p1} series="lib-c1" />
            <MarkedLine pts={p2} series="lib-c2" />
          </Plane>
        </Panel>
        <Panel title="imbalance p̄ and scaled price u">
          <Plane x={[0, 8.3]} y={[0, 5]} equal={false} bare aspect={0.8} maxHeight={320} label={`Average imbalance and scaled price for k = 0 to 8. Imbalance falls ${rows.slice(0, 6).map((r) => dec(r.pbar, 4)).join(', ')} toward 0. Price rises ${rows.slice(0, 6).map((r) => dec(r.u, 4)).join(', ')} toward the dashed limit 14/3 = 4.667.`}>
            <TickGrid xTicks={xt} yTicks={ticks(0, 5, 1, 0)} xLabel="iteration k" yLabel="imbalance / price" />
            <HLine y={GRID_LIMITS.u} series="lib-c4" dashed width={1.25} />
            <PlaneText at={[8.3, GRID_LIMITS.u]} anchor="end" offset={[-4, -6]} className={TXT_MUTED}>limit 14/3 = 4.667</PlaneText>
            <MarkedLine pts={pb} series="lib-c3" />
            <MarkedLine pts={u} series="lib-c4" />
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">generator 1 production −p¹ (dashed limit 7/3)</LegendItem>
        <LegendItem series="lib-c2">generator 2 production −p² (dashed limit 11/3)</LegendItem>
        <LegendItem series="lib-c3">average imbalance p̄ᵏ (2 at k = 0)</LegendItem>
        <LegendItem series="lib-c4">scaled price uᵏ (dashed limit 14/3); both right-hand curves share one vertical scale 0 to 5</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f10-4 ───────────────────────── */

const DOSE_MARKS: { v: number; anchor: 'start' | 'end'; off: [number, number] }[] = [
  { v: 1, anchor: 'end', off: [-8, -8] },
  { v: 1.8, anchor: 'end', off: [-8, -10] },
  { v: 2.5, anchor: 'end', off: [-8, -8] },
  { v: 3.2, anchor: 'start', off: [8, 16] },
  { v: 4, anchor: 'start', off: [8, 16] },
]

function Band({ lo, hi, top = 0.14 }: { lo: number; hi: number; top?: number }) {
  return <Poly pts={[[lo, 0], [hi, 0], [hi, top], [lo, top]]} series="lib-c3" opacity={0.4} width={0} />
}

function F104() {
  const phi = useMemo(() => sampleFn((t) => dosePenalty(t), 0, 5, 200), [])
  const prox = useMemo(() => sampleFn((v) => proxDose(v), 0, 5, 400), [])
  return (
    <Fig
      id="f10-4"
      number="10.4"
      title="The proximal operator of the dose penalty is a shifted dead zone with unit-slope tails."
      note="Left, the penalty φ. Right, its proximal operator for step λ = 0.5. Compare with soft thresholding, whose dead zone is centred at zero and maps to zero."
    >
      <PanelGrid cols={2}>
        <Panel title="penalty φ(t) = (2 − t)₊ + (t − 3)₊">
          <Plane x={[0, 5]} y={[0, 5]} tickStep={1} axisLabels={['t', 'φ']} maxHeight={380} label="The dose penalty φ on [0, 5]: slope −1 for t below 2 (value 2 at t = 0), zero on the target window [2, 3] (shaded on the horizontal axis), slope +1 for t above 3 (value 2 at t = 5).">
            <Band lo={2} hi={3} />
            <Curve pts={phi} series="lib-c1" width={3.5} />
          </Plane>
        </Panel>
        <Panel title="proximal map, λ = 0.5">
          <Plane x={[0, 5]} y={[0, 5]} tickStep={1} axisLabels={['v', 'prox(v)']} maxHeight={380} label="Proximal operator of 0.5 φ on [0, 5] with the dashed identity line. It equals v + 0.5 for v below 1.5, the edge 2 for v from 1.5 to 2, v itself on the window [2, 3], the edge 3 for v from 3 to 3.5 and v − 0.5 above 3.5. Marked points (1, 1.5), (1.8, 2), (2.5, 2.5), (3.2, 3) and (4, 3.5).">
            <PolyLine pts={[[0, 0], [5, 5]]} series="lib-ink" width={1} dashed opacity={0.5} />
            <Band lo={2} hi={3} />
            <Curve pts={prox} series="lib-c2" width={3.5} />
            {DOSE_MARKS.map((m) => {
              const p: Pt = [m.v, proxDose(m.v)]
              return (
                <g key={m.v}>
                  <SDot at={p} series="lib-c2" r={5} />
                  <PlaneText at={p} anchor={m.anchor} offset={m.off} className={TXT}>{`(${m.v}, ${proxDose(m.v)})`}</PlaneText>
                </g>
              )
            })}
            <PlaneText at={[1.75, 2]} anchor="middle" offset={[-4, 30]} className={TXT_MUTED}>width λ</PlaneText>
            <PlaneText at={[3.25, 3]} anchor="middle" offset={[6, -12]} className={TXT_MUTED}>width λ</PlaneText>
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">φ (slopes −1, 0, +1)</LegendItem>
        <LegendItem series="lib-c2">prox of λφ with λ = 0.5; marked points are (v, prox(v)) for v = 1, 1.8, 2.5, 3.2, 4</LegendItem>
        <LegendItem series="lib-c3">shaded strip on the horizontal axis: the target window [2, 3]; thin dashed line: identity y = v</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f10-5 ───────────────────────── */

const CHECK_MARKS: { v: number; anchor: 'start' | 'end'; off: [number, number] }[] = [
  { v: 3, anchor: 'end', off: [-8, -8] },
  { v: 0.5, anchor: 'start', off: [6, -10] },
  { v: -2, anchor: 'start', off: [8, 16] },
]

function F105() {
  const h = useMemo(() => sampleFn((t) => checkFn(t), -3, 3, 200), [])
  const prox = useMemo(() => sampleFn((v) => proxCheck(v), -3, 3, 400), [])
  const soft = useMemo(() => sampleFn((v) => softThreshold(v, 0.5), -3, 3, 400), [])
  const strip = (
    <Poly pts={[[-0.3, -0.07], [0.7, -0.07], [0.7, 0.07], [-0.3, 0.07]]} series="lib-c3" opacity={0.45} width={0} />
  )
  return (
    <Fig
      id="f10-5"
      number="10.5"
      title="The proximal operator of the check function has an asymmetric dead zone."
      note="Left, the check function with slopes 0.7 and −0.3. Right, its proximal operator for λ = 1: values with v between −0.3 and 0.7 are sent to zero."
    >
      <PanelGrid cols={2}>
        <Panel title="check function h(t) = 0.7 t₊ + 0.3 t₋">
          <Plane x={[-3, 3]} y={[-0.4, 2.2]} tickStep={1} axisLabels={['t', 'h']} maxHeight={340} label="The check function h on [−3, 3] with α = 0.7: slope −0.3 for negative t (value 0.9 at t = −3) and slope 0.7 for positive t (value 2.1 at t = 3).">
            <Curve pts={h} series="lib-c1" width={3.5} />
          </Plane>
        </Panel>
        <Panel title="proximal map, λ = 1">
          <Plane x={[-3, 3]} y={[-3, 3]} tickStep={1} axisLabels={['v', 'prox(v)']} maxHeight={340} label="Proximal operator of the check function for α = 0.7 and λ = 1 on [−3, 3]: zero on the dead interval [−0.3, 0.7] (shaded on the horizontal axis), v − 0.7 above 0.7 and v + 0.3 below −0.3. The dotted curve is soft thresholding at 0.5 for α = 0.5, with dead zone [−0.5, 0.5]. Marked points (3, 2.3), (0.5, 0) and (−2, −1.7).">
            {strip}
            <Curve pts={soft} series="lib-c4" width={2.25} dotted />
            <Curve pts={prox} series="lib-c2" width={3.5} />
            {CHECK_MARKS.map((m) => {
              const p: Pt = [m.v, proxCheck(m.v)]
              return (
                <g key={m.v}>
                  <SDot at={p} series="lib-c2" r={5} />
                  <PlaneText at={p} anchor={m.anchor} offset={m.off} className={TXT}>{`(${m.v}, ${dec(proxCheck(m.v), 1).replace(/\.0$/, '')})`}</PlaneText>
                </g>
              )
            })}
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">h (slopes −0.3 and 0.7)</LegendItem>
        <LegendItem series="lib-c2">α = 0.7: prox of h, dead interval [−0.3, 0.7] (shaded strip on the horizontal axis)</LegendItem>
        <LegendItem series="lib-c4">α = 0.5 (dotted): the symmetric soft threshold S₀.₅ for comparison</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i10-1 ───────────────────────── */

const K_SHOW = 60

function I101() {
  const [logRho, setLogRho] = useState(I101_DEFAULT_LOG_RHO)
  const [showN, setShowN] = useState(true)
  const rho = rhoFromLog(logRho)
  const run = useMemo(() => rhoRun(rho), [rho])
  const grid = useMemo(() => rhoGrid().map((lr) => ({ lr, N: rhoRun(rhoFromLog(lr)).N })), [])
  const reset = () => {
    setLogRho(I101_DEFAULT_LOG_RHO)
    setShowN(true)
  }
  const clipped = run.err.slice(0, K_SHOW).concat(run.res.slice(0, K_SHOW)).some((v) => logClamp(v, I101_FLOOR).atFloor)
  const toY = (v: number): number => logClamp(v, I101_FLOOR).y
  const errPts: Pt[] = [[0, toY(Math.abs(0 - I101_XSTAR))], ...run.err.slice(0, K_SHOW).map((e, i): Pt => [i + 1, toY(e)])]
  const resPts: Pt[] = run.res.slice(0, K_SHOW).map((e, i): Pt => [i + 1, toY(e)])
  const N = run.N
  const errAtN = N !== null ? run.err[N - 1] : run.err[I101_MAX_ITER - 1]
  const curve: Pt[] = grid.map((g) => [g.lr, g.N === null ? NaN : g.N])
  const missing = grid.filter((g) => g.N === null)
  const nText = N !== null ? String(N) : `not reached in ${I101_MAX_ITER} iterations`
  return (
    <Fig
      id="i10-1"
      number="10.6"
      kind="Interactive"
      title="How the penalty parameter rho changes the speed of consensus ADMM."
      note="Moving ρ changes the splitting step length 1/ρ. The problem and the tolerance 10⁻⁶ stay fixed; only the iteration count changes."
    >
      <LogPlot x={[0, K_SHOW]} yExp={[-12, 1]} yStep={2} xTicks={ticks(0, K_SHOW, 10, 0)} xLabel="iteration k" yLabel="error / residual" aspect={0.6} maxHeight={400} label={`Consensus ADMM for minimising 2(x−3)² + |z| subject to x = z with ρ = ${sig(rho, 3)}. Error |z − x*| and primal residual |x − z| on a logarithmic axis for k = 0 to ${K_SHOW}; tolerance line at 1e-6. ${N !== null ? `Both are below 1e-6 first at k = ${N}.` : `The tolerance is not reached within ${I101_MAX_ITER} iterations.`}`}>
        <HLine y={Math.log10(I101_TOL)} dashed width={1.5} />
        <PlaneText at={[K_SHOW, Math.log10(I101_TOL)]} anchor="end" offset={[-4, -6]} className={TXT_MUTED}>tolerance 10⁻⁶</PlaneText>
        {N !== null && N <= K_SHOW ? <VLine x={N} series="lib-c3" dotted width={2} /> : null}
        <Curve pts={resPts} series="lib-c2" width={2} />
        <Curve pts={errPts} series="lib-c1" width={2.25} />
        {errPts.map((p, i) => (i < 30 ? <SDot key={`e${i}`} at={p} series="lib-c1" r={2.5} /> : null))}
        {resPts.map((p, i) => (i < 30 ? <SDot key={`r${i}`} at={p} series="lib-c2" r={2.5} /> : null))}
        {clipped ? <PlaneText at={[K_SHOW, -12]} anchor="end" offset={[-4, -6]} className={TXT_MUTED}>below 10⁻¹² (drawn at the floor)</PlaneText> : null}
      </LogPlot>
      <LegendList>
        <LegendItem series="lib-c1">error |zᵏ − x*| with x* = 2.75</LegendItem>
        <LegendItem series="lib-c2">primal residual |xᵏ − zᵏ| (from k = 1)</LegendItem>
        <LegendItem series="lib-c3">dotted vertical line: the iteration N where both first fall below 10⁻⁶; dashed horizontal line: the tolerance</LegendItem>
      </LegendList>
      {showN ? (
        <div className="mt-4">
          <Panel title="iteration count N(ρ) over ρ from 0.01 to 100 (log scale)">
            <Plane x={[-2, 2]} y={[0, I101_MAX_ITER]} equal={false} bare aspect={0.4} maxHeight={240} label={`Iterations to tolerance as a function of log10 of rho from −2 to 2. Reference values: ${Object.entries(I101_REFERENCE).map(([r, n]) => `rho ${r} needs ${n}`).join(', ')}. The marker is at the current rho = ${sig(rho, 3)}, ${N !== null ? `N = ${N}` : 'not reached in 200 iterations'}.`}>
              <TickGrid xTicks={[{ v: -2, label: '0.01' }, { v: -1, label: '0.1' }, { v: 0, label: '1' }, { v: 1, label: '10' }, { v: 2, label: '100' }]} yTicks={ticks(0, 200, 50, 0)} xLabel="ρ" yLabel="N" />
              <Curve pts={curve} series="lib-c3" width={2.5} />
              {missing.length ? <PlaneText at={[2, I101_MAX_ITER]} anchor="end" offset={[-4, 14]} className={TXT_MUTED}>gap: not reached in 200</PlaneText> : null}
              <SDot at={[logRho, N === null ? I101_MAX_ITER : N]} series="lib-c4" r={6} ring={N === null} />
            </Plane>
          </Panel>
          <LegendList>
            <LegendItem series="lib-c3">N(ρ): first iteration with both error and residual below 10⁻⁶ (curve breaks where 200 iterations are not enough)</LegendItem>
            <LegendItem series="lib-c4">marker: the current ρ (hollow at the top edge when the tolerance is not reached)</LegendItem>
          </LegendList>
        </div>
      ) : null}
      <div className="mt-6 space-y-6">
        <ControlGrid max={2}>
          <NumField label="log₁₀ ρ" value={logRho} min={-2} max={2} step={0.01} onChange={(v) => setLogRho(Math.round(v * 100) / 100)} format={(v) => dec(v, 2)} />
        </ControlGrid>
        <ButtonRow label="display">
          <ActionButton pressed={showN} onClick={() => setShowN((s) => !s)}>show N(ρ) curve</ActionButton>
        </ButtonRow>
        <ResetButton onClick={reset} />
      </div>
      <Lines>
        <p>penalty ρ = {sig(rho, 3)} (log₁₀ ρ = {dec(logRho, 2)}); splitting step 1/ρ = {sig(1 / rho, 3)}</p>
        <p>iterations to tolerance N = {nText}</p>
        <p>{N !== null ? `final error |z^N − x*| at k = ${N}: ` : `error |z^k − x*| at k = ${I101_MAX_ITER}: `}{errAtN < I101_FLOOR ? 'below 1e-12' : sci(errAtN, 3)}</p>
        <p>exact solution x* = 2.75</p>
        {N === null ? <p className="font-semibold">not reached in {I101_MAX_ITER} iterations: ρ this {rho > 1 ? 'large' : 'small'} makes each step move too little</p> : null}
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch10Visual({ id }: { id: string }) {
  switch (id) {
    case 'f10-1':
      return <F101 />
    case 'f10-2':
      return <F102 />
    case 'f10-3':
      return <F103 />
    case 'f10-4':
      return <F104 />
    case 'f10-5':
      return <F105 />
    case 'i10-1':
      return <I101 />
    default:
      return null
  }
}
