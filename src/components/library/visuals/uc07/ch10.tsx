import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, Toggle, niceTicks } from '@/components/long-form/chart-kit'
import { ActionButton, ButtonRow, LegendItem, Plane, PlaneText, Poly, PolyLine, fmtTrim, usePlane, type Vec2 } from '@/components/library/viz-kit'
import { Curve, HLine, TickGrid, VLine, type Tick } from '@/components/library/plot-kit'
import { HaloText } from '@/components/library/prob-kit'
import { NetSvg, type NetArc, type NetNode } from './net-kit'
import { Fig, LegendList, Lines, NumField, Panel, SDot, SelectField } from './shared'
import { tint } from './tint'
import {
  CITY_COUNT,
  F102_INSERTION,
  F102_NN,
  F103_MOVE,
  F103_T0,
  INSTANCES,
  LOWER_BOUND,
  OPTIMAL_LENGTH,
  OPTIMAL_TOUR,
  SITES,
  acceptProbability,
  applyMove,
  assignCustomers,
  bestMove,
  certifiedGapPercent,
  cheapestInsertion,
  coolingSchedule,
  dist,
  factorialPassesPower,
  firstBelowFive,
  firstImproving,
  humanDuration,
  log10Cubic,
  log10Power15,
  log10Tours,
  nearestNeighbor,
  ONE_DAY_TOURS,
  plausibleBand,
  searchSeconds,
  sortedMoves,
  temperatureAt,
  totalAssignment,
  tourArcs,
  tourLength,
  twoExchangeMoves,
  twoOptStatistics,
  type Instance,
  type InstanceKey,
  type Move,
} from './math-ch10'

/* ───────────── shared city map ───────────── */

const GX: [number, number] = [-1, 13]
const GY: [number, number] = [-1, 8]

interface MapArc {
  from: number
  to: number
  colour?: NetArc['colour']
  width?: number
  dashed?: boolean
  arrow?: boolean
  label?: ReactNode
  opacity?: number
}

/** Perpendicular label offset (px, screen) pointing away from the centroid of the cities, so labels sit outside the tour. */
function sideOffset(inst: Instance, a: number, b: number, gap = 11): [number, number] {
  const [ax, ay] = inst[a - 1]
  const [bx, by] = inst[b - 1]
  const cx = inst.reduce((s, c) => s + c[0], 0) / inst.length
  const cy = inst.reduce((s, c) => s + c[1], 0) / inst.length
  const vx = bx - ax
  const vy = by - ay
  const len = Math.hypot(vx, vy) || 1
  let px = -vy / len
  let py = vx / len
  if (px * ((ax + bx) / 2 - cx) + py * ((ay + by) / 2 - cy) < 0) {
    px = -px
    py = -py
  }
  return [px * gap, -py * gap]
}

function CityMap({ inst, arcs, notes, rings, fills, label }: { inst: Instance; arcs: MapArc[]; notes?: Record<number, string>; rings?: Record<number, NetArc['colour']>; fills?: Record<number, NetArc['colour']>; label: string }) {
  const cx = inst.reduce((s, c) => s + c[0], 0) / inst.length
  const cy = inst.reduce((s, c) => s + c[1], 0) / inst.length
  const nodes: NetNode[] = inst.map((c, k) => {
    const id = k + 1
    const right = c[0] >= cx
    return {
      id,
      x: c[0],
      y: c[1],
      ring: rings?.[id],
      fill: fills?.[id],
      onFill: fills?.[id] !== undefined,
      note: notes?.[id] ? { text: notes[id], dx: right ? 15 : -15, dy: c[1] >= cy ? -13 : 22, anchor: right ? 'start' : 'end' } : undefined,
    }
  })
  const netArcs: NetArc[] = arcs.map((a) => {
    const [dx, dy] = sideOffset(inst, a.from, a.to)
    return {
      from: a.from,
      to: a.to,
      colour: a.colour ?? 'lib-c1',
      width: a.width ?? 2.25,
      dashed: a.dashed,
      arrow: a.arrow ?? true,
      label: a.label,
      opacity: a.opacity,
      labelColour: a.colour && a.colour !== 'muted' ? a.colour : undefined,
      dx,
      dy,
    }
  })
  return <NetSvg nodes={nodes} arcs={netArcs} x={GX} y={GY} unit={30} pad={26} r={11} maxWidth={472} label={label} />
}

const tourText = (t: number[]) => t.join('–')
const lenArcs = (inst: Instance, tour: number[], over?: (from: number, to: number) => Partial<MapArc>): MapArc[] =>
  tourArcs(inst, tour).map((a) => ({ from: a.from, to: a.to, label: a.len, ...over?.(a.from, a.to) }))

/* ───────────── f10-1 ───────────── */

const N_RANGE = Array.from({ length: 26 }, (_, k) => k + 5)
const LOG_TICKS: Tick[] = Array.from({ length: 33 }, (_, k) => ({ v: k, label: k % 4 === 0 ? (k === 0 ? '1' : `1e${k}`) : '' }))
const N_TICKS: Tick[] = [5, 10, 15, 20, 25, 30].map((v) => ({ v }))

function F101() {
  const c1 = N_RANGE.map((n): Vec2 => [n, log10Tours(n)])
  const c2 = N_RANGE.map((n): Vec2 => [n, log10Cubic(n)])
  const c3 = N_RANGE.map((n): Vec2 => [n, log10Power15(n)])
  const day = Math.log10(ONE_DAY_TOURS)
  return (
    <Fig
      id="f10-1"
      number="10.1"
      title="Brute force explodes: the number of tours grows faster than any power of n."
      note="Vertical axis is logarithmic, one gridline per factor of ten. The factorial curve bends upward even on this scale; powers of n are nearly straight lines. Times assume 10^9 tours per second."
    >
      <Plane x={[4.5, 30.5]} y={[0, 32]} equal={false} aspect={0.8} maxHeight={460} bare label="Logarithmic chart for n from 5 to 30: the number of tours (n−1)!/2 climbs from 12 to 4.4e30 and passes the one-day search limit of 8.64e13 tours near n = 17; n cubed reaches 27,000 and 100 n to the 15th reaches 1.4e24.">
        <TickGrid xTicks={N_TICKS} yTicks={LOG_TICKS} xLabel="n (cities)" yLabel="count (log scale)" />
        <HLine y={day} series="lib-ink" />
        <PlaneText at={[5, day]} offset={[4, -6]} className="fill-ink text-[12px]">
          one day at 10⁹ tours per second
        </PlaneText>
        <Curve pts={c3} series="lib-c3" width={2} />
        <Curve pts={c2} series="lib-c2" width={2} />
        <Curve pts={c1} series="lib-c1" width={2.5} />
        {N_RANGE.map((n) => (
          <g key={n}>
            <SDot at={[n, log10Tours(n)]} series="lib-c1" r={2.5} />
            <SDot at={[n, log10Cubic(n)]} series="lib-c2" r={2.5} />
            <SDot at={[n, log10Power15(n)]} series="lib-c3" r={2.5} />
          </g>
        ))}
        {[15, 20, 25].map((n) => (
          <g key={`a${n}`}>
            <SDot at={[n, log10Tours(n)]} series="lib-c1" r={5} ring />
            <PlaneText at={[n, log10Tours(n)]} anchor="end" offset={[-8, -9]} series="lib-c1">
              {`n = ${n}: ${humanDuration(searchSeconds(n))}`}
            </PlaneText>
          </g>
        ))}
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">(n − 1)!/2, the number of tours</LegendItem>
        <LegendItem series="lib-c2">n³</LegendItem>
        <LegendItem series="lib-c3">100 n¹⁵</LegendItem>
      </LegendList>
      <Lines>
        <p>n! first exceeds 100 n¹⁵ at n = {factorialPassesPower()}.</p>
      </Lines>
    </Fig>
  )
}

/* ───────────── f10-2 ───────────── */

function F102() {
  const A = INSTANCES.A
  const nnLen = tourLength(A, F102_NN)
  const insLen = tourLength(A, F102_INSERTION.tour)
  const opt = OPTIMAL_TOUR.A
  const arcs1 = lenArcs(A, F102_NN, (f, t) => ((f === 7 && t === 5) || (f === 5 && t === 1) ? { colour: 'lib-c2', width: 3.25 } : {}))
  const arcs2 = lenArcs(A, F102_INSERTION.tour)
  const arcs3 = lenArcs(A, opt)
  const notes2: Record<number, string> = { 1: 'start', 2: 'start' }
  F102_INSERTION.steps.forEach((s, k) => {
    notes2[s.city] = `#${k + 1} (+${s.cost})`
  })
  const last2 = nnLen - tourArcs(A, F102_NN).filter((a) => (a.from === 7 && a.to === 5) || (a.from === 5 && a.to === 1)).reduce((s, a) => s + a.len, 0)
  return (
    <Fig
      id="f10-2"
      number="10.2"
      synthesis
      title="Nearest neighbor versus cheapest insertion on instance A."
      note="Numbers on arcs are Manhattan distances. In panel 1 the last two arcs cost 27 of the 48 units. Panels 2 and 3 show the same cycle."
    >
      <div className="space-y-8">
        <Panel title={`Nearest neighbor from city 1, length ${nnLen}`}>
          <CityMap inst={A} arcs={arcs1} label={`Instance A nearest-neighbor tour ${tourText(F102_NN)}–1 of length ${nnLen}; the closing arcs 7–5 (15) and 5–1 (12) are the damaging ones, ${nnLen - last2} of the ${nnLen} units`} />
        </Panel>
        <Panel title={`Cheapest insertion from {1, 2}, length ${insLen}`}>
          <CityMap inst={A} arcs={arcs2} notes={notes2} label={`Instance A cheapest-insertion tour ${tourText(F102_INSERTION.tour)}–1 of length ${insLen}; cities were inserted in the order ${F102_INSERTION.steps.map((s) => s.city).join(', ')}`} />
        </Panel>
        <Panel title={`Optimal tour, length ${tourLength(A, opt)}`}>
          <CityMap inst={A} arcs={arcs3} label={`Instance A optimal tour ${tourText(opt)}–1 of length ${tourLength(A, opt)}, the cycle of panel 2 traversed in reverse`} />
        </Panel>
      </div>
      <LegendList>
        <LegendItem series="lib-c1">tour arc, with its length</LegendItem>
        <LegendItem series="lib-c2">damaging arcs forced at the end by the greedy walk (panel 1)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────── f10-3 ───────────── */

function F103() {
  const A = INSTANCES.A
  const { i, j } = F103_MOVE
  const t0 = F103_T0
  const t1 = applyMove(t0, i, j)
  const move = twoExchangeMoves(A, t0).find((m) => m.i === i && m.j === j) as Move
  const key = (a: number, b: number) => `${Math.min(a, b)}-${Math.max(a, b)}`
  const del = new Set(move.removed.map(([a, b]) => key(a, b)))
  const add = new Set(move.added.map(([a, b]) => key(a, b)))
  const rev = new Set<string>()
  for (let k = i + 1; k < j; k++) rev.add(key(t0[k], t0[k + 1]))
  const before = lenArcs(A, t0, (f, t) => (del.has(key(f, t)) ? { colour: 'lib-c2', width: 3.5, arrow: false } : { colour: 'muted', width: 1.75, arrow: false }))
  const after = lenArcs(A, t1, (f, t) => (add.has(key(f, t)) ? { colour: 'lib-c3', width: 3.5, arrow: false } : rev.has(key(f, t)) ? { colour: 'lib-c1', width: 2.5, arrow: true } : { colour: 'muted', width: 1.75, arrow: false }))
  const [r1, r2] = move.removed
  const [a1, a2] = move.added
  const lens = [dist(A, a1[0], a1[1]), dist(A, a2[0], a2[1]), dist(A, r1[0], r1[1]), dist(A, r2[0], r2[1])]
  return (
    <Fig
      id="f10-3"
      number="10.3"
      title="Anatomy of one 2-exchange move: delete two arcs, reverse the stretch between them."
      note="Only four arcs change; the arcs inside the reversed stretch keep their lengths because costs are symmetric."
    >
      <div className="space-y-8">
        <Panel title={`Before: T0 = (${t0.join(', ')}), length ${tourLength(A, t0)}`}>
          <CityMap inst={A} arcs={before} label={`Tour T0 of length ${tourLength(A, t0)}; arcs 8–4 (7) and 7–5 (15) are marked for deletion`} />
        </Panel>
        <Panel title={`After: T1 = (${t1.join(', ')}), length ${tourLength(A, t1)}`}>
          <CityMap inst={A} arcs={after} label={`Tour T1 of length ${tourLength(A, t1)}; new arcs 8–7 (12) and 4–5 (8); the stretch 4, 3, 6, 7 is traversed in reverse`} />
        </Panel>
      </div>
      <LegendList>
        <LegendItem series="lib-c2">deleted arcs (8–4 and 7–5)</LegendItem>
        <LegendItem series="lib-c3">added arcs (8–7 and 4–5)</LegendItem>
        <LegendItem series="lib-c1">reversed stretch 4, 3, 6, 7 (arrowheads show the new direction)</LegendItem>
      </LegendList>
      <Lines>
        <p>
          Δ = {lens[0]} + {lens[1]} − {lens[2]} − {lens[3]} = <strong>{fmtTrim(move.delta)}</strong>
        </p>
      </Lines>
    </Fig>
  )
}

/* ───────────── f10-4 ───────────── */

function FacilityScene({ open }: { open: number[] }) {
  const { sx, sy } = usePlane()
  const asg = assignCustomers(open)
  const colourOf = (site: number): 'lib-c1' | 'lib-c2' => (site === open[0] ? 'lib-c1' : 'lib-c2')
  return (
    <g>
      {asg.map((a) => {
        const [cx, cy] = SITES[a.customer - 1]
        const [fx, fy] = SITES[a.site - 1]
        if (a.d === 0) return null
        const pts: Vec2[] = [[cx, cy], [fx, cy], [fx, fy]]
        // distance label on the longer leg, nudged off the line
        const horizontal = Math.abs(fx - cx) >= Math.abs(fy - cy)
        const at: Vec2 = horizontal ? [(cx + fx) / 2, cy] : [fx, (cy + fy) / 2]
        return (
          <g key={a.customer}>
            <PolyLine pts={pts} series={colourOf(a.site)} width={2.5} opacity={0.9} />
            <text x={sx(at[0]) + (horizontal ? 0 : 8)} y={sy(at[1]) + (horizontal ? -6 : 4)} textAnchor={horizontal ? 'middle' : 'start'} fontSize={12} fontWeight={600} style={{ fill: `var(--${colourOf(a.site)})` }} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={4}>
              {a.d}
            </text>
          </g>
        )
      })}
      {SITES.map((s, k) => {
        const id = k + 1
        const isOpen = open.includes(id)
        const x = sx(s[0])
        const y = sy(s[1])
        return isOpen ? (
          <g key={id}>
            <rect x={x - 11} y={y - 11} width={22} height={22} style={{ fill: 'var(--lib-c3)', stroke: 'var(--color-paper)' }} strokeWidth={1.5} />
            <text x={x} y={y + 4.5} textAnchor="middle" fontSize={13} fontWeight={700} style={{ fill: 'var(--color-paper)' }}>
              {id}
            </text>
          </g>
        ) : (
          <g key={id}>
            <circle cx={x} cy={y} r={10} style={{ fill: 'var(--color-paper)', stroke: 'var(--color-ink)' }} strokeWidth={1.75} />
            <text x={x} y={y + 4.5} textAnchor="middle" fontSize={13} fontWeight={600} className="fill-ink">
              {id}
            </text>
          </g>
        )
      })}
    </g>
  )
}

function F104() {
  const panels: { title: string; open: number[]; label: string }[] = [
    { title: `Greedy {2, 8}, total distance ${totalAssignment([2, 8])}`, open: [2, 8], label: 'Greedy facilities 2 and 8: customers 1, 2, 3, 6 go to site 2 at distances 3, 0, 1, 4; customers 4, 5, 7, 8 go to site 8 at distances 1, 4, 4, 0; total 17' },
    { title: `After one swap {2, 4}, total distance ${totalAssignment([2, 4])}`, open: [2, 4], label: 'After the swap, facilities 2 and 4: customers 1, 2, 3, 6 go to site 2 at distances 3, 0, 1, 4; customers 4, 5, 7, 8 go to site 4 at distances 0, 3, 3, 1; total 15' },
  ]
  return (
    <Fig
      id="f10-4"
      number="10.4"
      synthesis
      title="Facility location with two facilities: greedy choice versus the swapped solution."
      note="Each customer is assigned to its nearest open facility; the total is the sum of the printed distances. The swap closes site 8 and opens site 4."
    >
      <div className="space-y-8">
        {panels.map((p) => (
          <Panel key={p.title} title={p.title}>
            <Plane x={[0, 11]} y={[-1, 5]} tickStep={1} label={p.label}>
              <FacilityScene open={p.open} />
            </Plane>
          </Panel>
        ))}
      </div>
      <LegendList>
        <LegendItem series="lib-c3">filled square: open facility (also a customer at the same place)</LegendItem>
        <LegendItem series="lib-c1">customers served by the left-hand site 2</LegendItem>
        <LegendItem series="lib-c2">customers served by the right-hand site</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────── f10-5 ───────────── */

function CountBars({ counts, optimum, total, meanStart, title }: { counts: [number, number][]; optimum: number; total: number; meanStart: number; title: string }) {
  const n = counts.length
  const yMax = 4000
  return (
    <Panel title={title} footer={`Average length of a random starting tour: ${meanStart.toFixed(1)}.`}>
      <Plane x={[0, n]} y={[0, yMax]} equal={false} aspect={0.6} maxHeight={300} bare label={`Bar chart of the number of starting tours ending at each final length: ${counts.map(([len, c]) => `${len}: ${c} of ${total}`).join('; ')}`}>
        <TickGrid xTicks={counts.map(([len], k) => ({ v: k + 0.5, label: String(len) }))} yTicks={[0, 1000, 2000, 3000, 4000].map((v) => ({ v, label: v.toLocaleString('en-US') }))} xLabel="final length" yLabel="starts" />
        {counts.map(([len, c], k) => (
          <CountBar key={len} k={k} c={c} yMax={yMax} good={len === optimum} pct={`${((c / total) * 100).toFixed(1)}%`} />
        ))}
      </Plane>
    </Panel>
  )
}

function CountBar({ k, c, good, pct }: { k: number; c: number; yMax: number; good: boolean; pct: string }) {
  const { sx, sy } = usePlane()
  const x0 = sx(k + 0.2)
  const x1 = sx(k + 0.8)
  const top = sy(c)
  return (
    <g>
      <rect x={x0} y={top} width={x1 - x0} height={sy(0) - top} style={{ fill: good ? 'var(--lib-c1)' : 'var(--lib-c2)', fillOpacity: 0.85 }} />
      <HaloText x={(x0 + x1) / 2} y={top - 18} anchor="middle" size={12} bold>
        {c.toLocaleString('en-US')}
      </HaloText>
      <HaloText x={(x0 + x1) / 2} y={top - 5} anchor="middle" size={12}>
        {pct}
      </HaloText>
    </g>
  )
}

function F105() {
  const a = useMemo(() => twoOptStatistics(INSTANCES.A), [])
  const b = useMemo(() => twoOptStatistics(INSTANCES.B), [])
  return (
    <Fig
      id="f10-5"
      number="10.5"
      title="Where 2-opt ends when it starts from every one of the 5040 orderings."
      note="Each bar counts how many of the 5040 starting tours ended at that length after 2-opt. Highlighted bars are optimal; the bar at 44 for instance B is the trap of Worked example 10.4."
    >
      <div className="grid grid-cols-1 gap-8">
        <CountBars title="Instance A" counts={a.counts} optimum={OPTIMAL_LENGTH.A} total={a.total} meanStart={a.meanStart} />
        <CountBars title="Instance B" counts={b.counts} optimum={OPTIMAL_LENGTH.B} total={b.total} meanStart={b.meanStart} />
      </div>
      <LegendList>
        <LegendItem series="lib-c1">optimal</LegendItem>
        <LegendItem series="lib-c2">local optimum above the optimum</LegendItem>
      </LegendList>
      <Lines>
        <p>2-opt is first improvement with scan order i &lt; j, started from every permutation (1, p) of the cities 2 to 8.</p>
      </Lines>
    </Fig>
  )
}

/* ───────────── i10-1 ───────────── */

type Method = 'nn' | 'ci'
interface Snapshot {
  tour: number[]
  how: string
}

const moveText = (m: Move) => `${m.removed.map(([a, b]) => `${a}–${b}`).join(', ')} → ${m.added.map(([a, b]) => `${a}–${b}`).join(', ')}`
const signed = (d: number) => (d > 0 ? `+${d}` : fmtTrim(d))

function I101() {
  const [key, setKey] = useState<InstanceKey>('B')
  const [method, setMethod] = useState<Method>('nn')
  const [start, setStart] = useState(1)
  const [start2, setStart2] = useState(2)
  const [trail, setTrail] = useState<Snapshot[]>(() => [{ tour: nearestNeighbor(INSTANCES.B, 1), how: 'nearest neighbor from city 1' }])
  const [hov, setHov] = useState<Move | null>(null)
  const inst = INSTANCES[key]
  const lb = LOWER_BOUND[key]
  const cur = trail.length ? trail[trail.length - 1].tour : null
  const moves = useMemo(() => (cur ? twoExchangeMoves(inst, cur) : []), [inst, cur])
  const table = useMemo(() => sortedMoves(moves), [moves])
  const improving = moves.filter((m) => m.delta < 0).length
  const len = cur ? tourLength(inst, cur) : 0
  const pairBad = method === 'ci' && start === start2
  const cityOptions = Array.from({ length: CITY_COUNT }, (_, k) => ({ value: String(k + 1), label: String(k + 1) }))

  const build = () => {
    if (pairBad) return
    if (method === 'nn') setTrail([{ tour: nearestNeighbor(inst, start), how: `nearest neighbor from city ${start}` }])
    else setTrail([{ tour: cheapestInsertion(inst, start, start2).tour, how: `cheapest insertion from {${start}, ${start2}}` }])
    setHov(null)
  }
  const apply = (m: Move | null, how: string) => {
    if (!cur || !m) return
    setTrail([...trail, { tour: applyMove(cur, m.i, m.j), how }])
    setHov(null)
  }
  const changeInstance = (v: string) => {
    setKey(v as InstanceKey)
    setTrail([])
    setHov(null)
  }
  const reset = () => {
    setKey('B')
    setMethod('nn')
    setStart(1)
    setStart2(2)
    setTrail([{ tour: nearestNeighbor(INSTANCES.B, 1), how: 'nearest neighbor from city 1' }])
    setHov(null)
  }

  const hovKey = (a: number, b: number) => `${Math.min(a, b)}-${Math.max(a, b)}`
  const del = new Set(hov ? hov.removed.map(([a, b]) => hovKey(a, b)) : [])
  const arcs: MapArc[] = cur
    ? [
        ...tourArcs(inst, cur).map((a): MapArc => (del.has(hovKey(a.from, a.to)) ? { from: a.from, to: a.to, colour: 'lib-c2', width: 3.5, label: a.len } : { from: a.from, to: a.to, colour: 'lib-c1', width: 2.25, label: a.len })),
        ...(hov ? hov.added.map(([a, b]): MapArc => ({ from: a, to: b, colour: 'lib-c3', width: 3, dashed: true, arrow: false, label: dist(inst, a, b) })) : []),
      ]
    : []
  const tourName = cur ? `${cur.join('–')}–${cur[0]}` : 'none'
  return (
    <Fig
      id="i10-1"
      number="10.6"
      kind="Interactive"
      title="Build a tour by hand or by heuristic, then improve it with 2-exchange moves."
      note="Length counts all eight arcs of the closed tour. The lower bound comes from spanning trees; the gap is at most that percentage. 2-optimal means that none of the 20 two-exchange moves shortens the tour."
    >
      <CityMap inst={inst} arcs={arcs} label={cur ? `Instance ${key} with tour ${tourName}, length ${len}${hov ? `; previewing the move ${moveText(hov)}` : ''}` : `Instance ${key}: eight cities, no tour built yet`} />
      <LegendList>
        <LegendItem series="lib-c1">current tour (arrowheads give the direction, numbers are arc lengths)</LegendItem>
        <LegendItem series="lib-c2">arcs a highlighted move would delete</LegendItem>
        <LegendItem series="lib-c3">arcs it would add (dashed)</LegendItem>
      </LegendList>
      <div className="mt-6 space-y-5">
        <ControlGrid max={3}>
          <div>
            <p className="label-mono mb-1 text-ink-muted">Instance</p>
            <Toggle label="Instance" value={key} options={[{ value: 'A', label: 'A' }, { value: 'B', label: 'B' }]} onChange={changeInstance} />
          </div>
          <SelectField label="Construction method" value={method} onChange={(v) => setMethod(v as Method)} options={[{ value: 'nn', label: 'Nearest neighbor' }, { value: 'ci', label: 'Cheapest insertion' }]} />
          <SelectField label={method === 'nn' ? 'Start city' : 'Start pair, first city'} value={String(start)} onChange={(v) => setStart(Number(v))} options={cityOptions} />
          {method === 'ci' ? <SelectField label="Start pair, second city" value={String(start2)} onChange={(v) => setStart2(Number(v))} options={cityOptions} /> : null}
        </ControlGrid>
        {pairBad ? <p role="status" className="text-sm text-accent">Choose two different cities for the starting pair.</p> : null}
        <ButtonRow label="Tour actions">
          <ActionButton onClick={build} disabled={pairBad}>Build tour</ActionButton>
          <ActionButton onClick={() => apply(firstImproving(moves), 'first improving move')} disabled={!cur || improving === 0}>Apply first improving move</ActionButton>
          <ActionButton onClick={() => apply(bestMove(moves), 'best move')} disabled={!cur || improving === 0}>Apply best move</ActionButton>
          <ActionButton onClick={() => { setTrail(trail.slice(0, -1)); setHov(null) }} disabled={trail.length < 2}>Undo</ActionButton>
          <ActionButton onClick={() => { setTrail([]); setHov(null) }} disabled={!cur}>Clear tour</ActionButton>
          <ResetButton onClick={reset} />
        </ButtonRow>
      </div>

      {cur ? (
        <>
          <StatGrid cols={4}>
            <Stat label="Tour length" value={len} sub={tourName} />
            <Stat label="Lower bound LB" value={lb} sub="spanning-tree bound" />
            <Stat label="Certified gap" value={certifiedGapPercent(len, lb)} sub="(length − LB) / LB" />
            <Stat label="Improving moves" value={improving} sub="Delta < 0 among 20" emphasis={improving === 0} />
          </StatGrid>
          <Lines>
            {len === lb ? <p className="font-semibold">Proved optimal (length equals lower bound).</p> : null}
            {improving === 0 ? <p className="font-semibold">2-optimal: none of the 20 moves has Delta &lt; 0{len > lb ? `; the tour may still be up to ${certifiedGapPercent(len, lb)} above the optimum` : ''}.</p> : null}
            <p>History: {trail.map((s) => tourLength(inst, s.tour)).join(' → ')} ({trail.map((s) => s.how).join('; then ')})</p>
          </Lines>
          <div className="mt-4">
            <p className="label-mono mb-2 text-ink-muted">All 20 candidate moves, sorted by Delta. Choose one to apply it.</p>
            <div role="list" aria-label="Candidate 2-exchange moves" className="max-h-72 overflow-y-auto rounded-sm border border-line">
              {table.map((m) => (
                <button
                  key={`${m.i}-${m.j}`}
                  type="button"
                  role="listitem"
                  onClick={() => apply(m, `move ${m.i}–${m.j} (Delta ${signed(m.delta)})`)}
                  onMouseEnter={() => setHov(m)}
                  onMouseLeave={() => setHov(null)}
                  onFocus={() => setHov(m)}
                  onBlur={() => setHov(null)}
                  style={m.delta < 0 ? tint('lib-c1', 18) : undefined}
                  className="flex w-full items-baseline justify-between gap-3 border-b border-line px-3 py-1.5 text-left text-sm last:border-b-0 hover:bg-paper-sunken focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus"
                >
                  <span className="min-w-0">
                    delete {m.removed.map(([a, b]) => `${a}–${b}`).join(' and ')}, add {m.added.map(([a, b]) => `${a}–${b}`).join(' and ')}
                  </span>
                  <span className="shrink-0 font-semibold tabular-nums">Δ {signed(m.delta)}</span>
                </button>
              ))}
            </div>
          </div>
        </>
      ) : (
        <p role="status" className="mt-4 text-sm font-semibold text-accent">No tour yet: choose a construction method.</p>
      )}
    </Fig>
  )
}

/* ───────────── i10-2 ───────────── */

const DEF = { delta: 4, T0: 10, f: 0.99, Tend: 0.01 }

function I102() {
  const [delta, setDelta] = useState(DEF.delta)
  const [T0, setT0] = useState(DEF.T0)
  const [f, setF] = useState(DEF.f)
  const [Tend, setTend] = useState(DEF.Tend)
  const [kRaw, setK] = useState(0)
  const [logT, setLogT] = useState(false)
  const cool = useMemo(() => coolingSchedule(T0, f, Tend), [T0, f, Tend])
  const K = cool.K
  const k = Math.min(kRaw, K)
  const Tk = temperatureAt(T0, f, k)
  const p0 = acceptProbability(delta, T0)
  const pk = acceptProbability(delta, Tk)
  const below = firstBelowFive(delta, T0, f, K)
  const band = plausibleBand(delta, T0, f, K)
  const tLow = delta / Math.log(20)
  const tHigh = delta / Math.log(1 / 0.6)
  const tMin = 0.01
  const reset = () => {
    setDelta(DEF.delta)
    setT0(DEF.T0)
    setF(DEF.f)
    setTend(DEF.Tend)
    setK(0)
    setLogT(false)
  }
  // left plot: acceptance probability against temperature
  const tx = (t: number) => (logT ? Math.log10(t) : t)
  const leftX: [number, number] = logT ? [Math.log10(tMin), Math.log10(Math.max(T0, tMin * 10))] : [0, T0]
  const leftPts = useMemo(() => {
    const out: Vec2[] = []
    const hi = Math.max(T0, tMin * 10)
    for (let s = 0; s <= 200; s++) {
      const t = logT ? tMin * (hi / tMin) ** (s / 200) : tMin + ((T0 - tMin) * s) / 200
      out.push([tx(t), acceptProbability(delta, t)])
    }
    return out
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [delta, T0, logT])
  const leftTicks: Tick[] = logT
    ? [0.01, 0.1, 1, 10, 100].filter((t) => t >= tMin && t <= Math.max(T0, tMin * 10) * 1.0001).map((t) => ({ v: Math.log10(t), label: String(t) }))
    : niceTicks(0, T0, 5).filter((t) => t <= T0).map((v) => ({ v, label: fmtTrim(v) }))
  const bandL: [number, number] = [Math.max(tLow, tMin), Math.min(tHigh, T0)]
  const showBandLeft = bandL[0] < bandL[1]
  // right plot: cooling curve
  const rightPts = useMemo(() => {
    const out: Vec2[] = []
    const steps = Math.min(K, 240)
    for (let s = 0; s <= steps; s++) {
      const kk = steps === 0 ? 0 : Math.round((K * s) / steps)
      out.push([kk, temperatureAt(T0, f, kk)])
    }
    return out
  }, [K, T0, f])
  const rightX: [number, number] = [0, Math.max(K, 1)]
  const kTicks = niceTicks(0, Math.max(K, 1), 5).filter((v) => Number.isInteger(v) && v <= Math.max(K, 1))
  const tTicks = niceTicks(0, T0, 4).filter((v) => v <= T0)
  const p2 = (p: number) => p.toFixed(4)
  return (
    <Fig
      id="i10-2"
      number="10.7"
      kind="Interactive"
      title="How willing is simulated annealing to climb uphill, and how long does cooling take?"
      note="The left plot shows the chance of accepting a worse tour of size Δ; the right plot shows the temperature after each iteration. A larger T₀ or a factor closer to 1 means more iterations."
    >
      <div className="grid grid-cols-1 gap-8">
        <Panel title="Chance of accepting a worse tour, p = e^(−Δ/T)">
          <Plane x={leftX} y={[0, 1]} equal={false} aspect={0.5} maxHeight={260} bare label={`Acceptance probability e to the minus ${delta} over T against temperature; ${p2(pk)} at the current temperature ${fmtTrim(Tk, 4)}`}>
            <TickGrid xTicks={leftTicks} yTicks={[0, 0.25, 0.5, 0.75, 1].map((v) => ({ v, label: fmtTrim(v, 2) }))} xLabel={logT ? 'temperature T (log scale)' : 'temperature T'} yLabel="p" />
            {showBandLeft ? <Poly pts={[[tx(bandL[0]), 0], [tx(bandL[1]), 0], [tx(bandL[1]), 1], [tx(bandL[0]), 1]]} series="lib-c3" opacity={0.2} width={0} /> : null}
            <Curve pts={leftPts} series="lib-c1" width={2.5} />
            {Tk >= tMin ? (
              <>
                <VLine x={tx(Tk)} series="lib-c2" dashed={false} width={2} />
                <SDot at={[tx(Tk), pk]} series="lib-c2" r={5} />
              </>
            ) : null}
          </Plane>
        </Panel>
        <Panel title={cool.noCooling ? 'Cooling curve (no cooling needed)' : `Cooling curve T_k = T₀ f^k, k = 0 … ${K}`}>
          <Plane x={rightX} y={[0, T0]} equal={false} aspect={0.5} maxHeight={260} bare label={`Geometric cooling from ${T0} by factor ${f}: ${K} iterations until the temperature drops below ${Tend}; current iteration ${k}, temperature ${fmtTrim(Tk, 4)}`}>
            <TickGrid xTicks={kTicks.map((v) => ({ v, label: v.toLocaleString('en-US') }))} yTicks={tTicks.map((v) => ({ v, label: fmtTrim(v) }))} xLabel="iteration k" yLabel="T" />
            {band ? <Poly pts={[[band[0], 0], [band[1], 0], [band[1], T0], [band[0], T0]]} series="lib-c3" opacity={0.2} width={0} /> : null}
            <Curve pts={rightPts} series="lib-c1" width={2.5} />
            <VLine x={k} series="lib-c2" dashed={false} width={2} />
            <SDot at={[k, Tk]} series="lib-c2" r={5} />
          </Plane>
        </Panel>
      </div>
      <LegendList>
        <LegendItem series="lib-c1">curve</LegendItem>
        <LegendItem series="lib-c2">current iteration k</LegendItem>
        <LegendItem series="lib-c3">p between 0.05 and 0.60: uphill steps are plausible</LegendItem>
      </LegendList>
      <div className="mt-6 space-y-5">
        <ControlGrid max={2}>
          <NumField label="Uphill step Δ" value={delta} min={0.5} max={20} step={0.5} onChange={setDelta} format={(v) => fmtTrim(v, 1)} unit="length units" />
          <NumField label="Starting temperature T₀" value={T0} min={1} max={100} step={1} onChange={setT0} format={(v) => fmtTrim(v, 0)} />
          <NumField label="Cooling factor f" value={f} min={0.8} max={0.999} step={0.001} onChange={setF} format={(v) => v.toFixed(3)} />
          <NumField label="Stopping temperature T_end" value={Tend} min={0.001} max={1} step={0.001} onChange={setTend} format={(v) => fmtTrim(v, 3)} />
          {K > 0 ? <NumField label="Iteration k" value={k} min={0} max={K} step={1} onChange={setK} format={(v) => String(Math.round(v))} /> : null}
        </ControlGrid>
        <ButtonRow label="Actions">
          <ToggleLog logT={logT} setLogT={setLogT} />
          <ResetButton onClick={reset} />
        </ButtonRow>
      </div>
      <StatGrid cols={4}>
        <Stat label="p at T₀" value={p2(p0)} />
        <Stat label={`p at iteration ${k}`} value={p2(pk)} sub={`T = ${fmtTrim(Tk, 4)}`} />
        <Stat label="Iterations K" value={K.toLocaleString('en-US')} sub="K = ⌈ln(T_end/T₀) / ln f⌉" />
        <Stat label="First k with p < 0.05" value={below.alreadyBelow ? '0' : below.withinSchedule ? below.k.toLocaleString('en-US') : 'never'} sub={`T = ${fmtTrim(below.thresholdT, 4)} at the threshold`} />
      </StatGrid>
      <Lines>
        {cool.noCooling ? <p className="font-semibold text-accent">No cooling needed: T₀ is already below T_end.</p> : null}
        {cool.verySlow ? <p className="font-semibold text-accent">Very slow cooling: the factor is within 0.0005 of 1.</p> : null}
        {below.alreadyBelow ? <p className="font-semibold text-accent">p is already below 5% at T₀.</p> : null}
        {!below.alreadyBelow && !below.withinSchedule && !cool.noCooling ? <p className="font-semibold text-accent">The schedule stops before p falls below 5%.</p> : null}
      </Lines>
    </Fig>
  )
}

function ToggleLog({ logT, setLogT }: { logT: boolean; setLogT: (v: boolean) => void }) {
  return <ActionButton pressed={logT} onClick={() => setLogT(!logT)}>Log scale for T</ActionButton>
}

/* ───────────── dispatcher ───────────── */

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
    case 'i10-2':
      return <I102 />
    default:
      return null
  }
}
