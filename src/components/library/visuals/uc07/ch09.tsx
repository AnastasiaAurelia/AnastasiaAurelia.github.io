import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, ResetButton, SliderField, Toggle } from '@/components/long-form/chart-kit'
import { ActionButton, ButtonRow, LegendItem } from '@/components/library/viz-kit'
import { PanelGrid } from '../uc02/shared'
import { Split } from './bb-parts'
import { NetSvg, type NetArc, type NetNode } from './net-kit'
import { Fig, LegendList, Lines, Panel } from './shared'
import { tint } from './tint'
import {
  BASE_COST,
  CUT_ARCS,
  CUT_NODES,
  CUT_OPTIONAL,
  CYCLES,
  DEV_A,
  DEV_B,
  DEV_C,
  FLOW_VALUE,
  MATCH_CIRCLED,
  MATCH_COVER_COLS,
  MATCH_COVER_ROWS,
  MATCH_MATRIX,
  NET_F_ARCS,
  NET_F_NODES,
  TRANS_COST,
  TRANS_DEMAND,
  TRANS_SHIP,
  TRANS_SUPPLY,
  X_STAR,
  ZC_ARCS,
  ZC_NODES,
  ZC_THETAS,
  arcName,
  arcState,
  checkText,
  cutFacts,
  cycleKappa,
  matchOnes,
  maxMatching,
  pushResult,
  transCost,
  zcCost,
  type DevArc,
  type DevNode,
} from './math-ch09'

const minus = (v: string | number): string => String(v).replace('-', '−')
const fmt1 = (v: number): string => (Math.abs(v) < 1e-9 ? '0.0' : v.toFixed(1)).replace('-', '−')

/* ───────────────────────── f9-1 ───────────────────────── */

function F91() {
  const nodes: NetNode[] = [
    ...TRANS_SUPPLY.map((s) => ({ id: s.id, x: 0, y: s.y, fill: 'lib-c1' as const, onFill: true, note: { text: `${s.id}: ${s.v}`, dx: -22, dy: 4, anchor: 'end' as const } })),
    ...TRANS_DEMAND.map((d) => ({ id: d.id, x: 6, y: d.y, fill: 'lib-c2' as const, onFill: true, r: 17, note: { text: `${d.id}: ${d.v}`, dx: 24, dy: 4, anchor: 'start' as const } })),
  ]
  const arcs: NetArc[] = []
  TRANS_SUPPLY.forEach((s, i) =>
    TRANS_DEMAND.forEach((d, j) => {
      const x = TRANS_SHIP[i][j]
      arcs.push({
        from: s.id,
        to: d.id,
        label: TRANS_COST[i][j],
        at: 0.2,
        dy: -4,
        colour: x > 0 ? 'lib-c3' : 'muted',
        width: x > 0 ? 4 : 1.1,
        opacity: x > 0 ? 1 : 0.6,
        arrow: true,
        labelColour: x > 0 ? 'lib-c3' : undefined,
      })
      if (x > 0) arcs.push({ from: s.id, to: d.id, label: `x = ${x}`, at: 0.62, dy: -4, colour: 'lib-c3', width: 0.01, opacity: 0, arrow: false, labelColour: 'lib-c3' })
    }),
  )
  return (
    <Fig
      id="f9-1"
      number="9.1"
      title="The opening transportation problem as a network, with the optimal shipments."
      note="Left nodes are warehouses with their supplies, right nodes are regions with their demands; arc labels are dollars per unit. Thick arcs carry the optimal shipments; they join all six nodes without a cycle."
    >
      <NetSvg nodes={nodes} arcs={arcs} x={[-1.4, 7.4]} y={[-0.2, 4.2]} unit={52} pad={14} maxWidth={500} label="Transportation network: warehouses A, B, C with supplies 30, 50, 20 and regions R1, R2, R3 with demands 35, 40, 25; nine arcs with unit costs; thick arcs ship A to R1 30, B to R1 5, B to R2 40, B to R3 5, C to R3 20" />
      <p className="mt-2 text-center text-sm font-semibold text-ink">Total cost = {transCost()}</p>
      <LegendList>
        <LegendItem series="lib-c1">warehouses (supplies)</LegendItem>
        <LegendItem series="lib-c2">regions (demands)</LegendItem>
        <LegendItem series="lib-c3">thick arcs: the five routes with positive shipment, labelled x = units; every arc also shows its unit cost near the warehouse</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f9-2 ───────────────────────── */

const STATE_STYLE = {
  full: { colour: 'lib-c3' as const, width: 4.5, dashed: false },
  empty: { colour: 'muted' as const, width: 1.6, dashed: true },
  free: { colour: 'lib-c4' as const, width: 2.5, dashed: false },
}

/** Arc label offsets for Net F: vertical arcs get their label beside the line. */
function netFDx(i: number): number {
  const a = NET_F_ARCS[i]
  return (a.from === 2 && a.to === 3) || (a.from === 4 && a.to === 5) ? 38 : 0
}

function netFNodes(extra?: (id: number) => Partial<NetNode>): NetNode[] {
  return NET_F_NODES.map((n) => {
    const b = n.b
    const base: NetNode = {
      id: n.id,
      x: n.x,
      y: n.y,
      fill: b > 0 ? 'lib-c1' : b < 0 ? 'lib-c2' : undefined,
      onFill: b !== 0,
      note: { text: `b = ${minus(b)}`, dx: n.id === 1 ? -22 : n.id === 4 || n.id === 5 ? 22 : 0, dy: n.id === 1 ? 4 : n.id === 2 ? -22 : n.id === 3 ? 34 : 4, anchor: n.id === 1 ? 'end' : n.id === 4 || n.id === 5 ? 'start' : 'middle' },
    }
    return { ...base, ...(extra ? extra(n.id) : {}) }
  })
}

function F92() {
  const arcs: NetArc[] = NET_F_ARCS.map((a, i) => {
    const st = arcState(X_STAR[i], a.cap)
    const sty = STATE_STYLE[st]
    return {
      from: a.from,
      to: a.to,
      label: `(${a.cost}, ${a.cap})`,
      sub: `x = ${X_STAR[i]}${st === 'full' ? ' full' : ''}`,
      colour: sty.colour,
      width: sty.width,
      dashed: sty.dashed,
      dx: netFDx(i),
      dy: -9,
      labelColour: st === 'free' ? 'lib-c4' : undefined,
    }
  })
  return (
    <Fig
      id="f9-2"
      number="9.2"
      title="A minimum cost flow problem with supplies, costs, capacities and its optimal flow."
      note="Each arc shows (cost, capacity) and its optimal flow; node labels show supplies (positive) and demands (negative). Thick arcs are full, the dashed arc is empty, and only the two arcs in the fourth colour lie strictly between their bounds."
    >
      <Split>
        <div className="min-w-0">
          <NetSvg nodes={netFNodes()} arcs={arcs} x={[-1, 7.2]} y={[-0.6, 4.6]} unit={44} pad={16} maxWidth={440} label="Net F: five nodes with supplies 6, 2, 0, −3, −5 and seven arcs with (cost, capacity) and optimal flows 4, 2, 2, 4, 4, 0, 5; total cost 51" />
        </div>
        <div className="min-w-0 overflow-x-auto">
          <table className="w-full min-w-[15rem] border-collapse text-sm">
            <caption className="mb-1 text-left text-xs text-ink-muted">Flow balance check: out − in = b</caption>
            <tbody>
              {NET_F_NODES.map((n) => (
                <tr key={n.id} className="border-t border-line">
                  <th scope="row" className="py-1 pr-3 text-left font-normal">node {n.id}</th>
                  <td className="py-1 font-mono tabular-nums">{checkText(n.id)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-2 text-sm font-semibold text-ink">Cost = {BASE_COST}</p>
        </div>
      </Split>
      <LegendList>
        <LegendItem series="lib-c1">supply nodes (1, 2)</LegendItem>
        <LegendItem series="lib-c2">demand nodes (4, 5); node 3 (white) only transships</LegendItem>
        <LegendItem series="lib-c3">thick arcs: at capacity ("full"): (1,2), (2,4), (3,4), (4,5)</LegendItem>
        <LegendItem series="lib-c4">solid arcs strictly between the bounds: (1,3) and (2,3). The dashed grey arc (3,5) is empty.</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f9-3 ───────────────────────── */

function F93Panel({ theta, title, corner }: { theta: number; title: string; corner: boolean }) {
  const arcs: NetArc[] = ZC_ARCS.map((a, i) => ({
    from: a.from,
    to: a.to,
    label: `c = ${minus(a.cost)}, u = ${a.cap}`,
    sub: String(theta),
    subSize: 17,
    colour: theta === 0 ? 'muted' : 'lib-c1',
    dotted: theta === 0,
    width: theta === 0 ? 2.5 : 1.5 + 5 * theta,
    dx: i === 0 ? 0 : i === 1 ? 30 : -30,
    dy: i === 0 ? 30 : -4,
    labelColour: theta === 0 ? undefined : 'lib-c1',
  }))
  return (
    <div className="min-w-0 rounded-sm" style={corner ? undefined : { border: '2px solid var(--lib-c2)', padding: 6 }}>
      <Panel title={title} footer={<span className="font-semibold text-ink">cost = {zcCost(theta)}</span>}>
        <NetSvg nodes={ZC_NODES.map((n) => ({ ...n }))} arcs={arcs} x={[-0.9, 2.9]} y={[-0.2, 1.9]} unit={62} pad={14} maxWidth={320} label={`Zero-cost cycle with every flow equal to ${theta}: ${title}; cost 0`} />
      </Panel>
    </div>
  )
}

function F93() {
  return (
    <Fig
      id="f9-3"
      number="9.4"
      title="Three optimal flows on a zero-cost cycle: two corners and a fractional midpoint."
      note="Flow balance forces equal flow theta on all three arcs, and the cycle cost 2 + 1 − 3 = 0 makes every theta between 0 and 1 optimal. Only theta = 0 and theta = 1 are corner points; theta = 0.5 is their midpoint."
    >
      <PanelGrid cols={3}>
        <F93Panel theta={ZC_THETAS[0]} title="θ = 0 (corner)" corner />
        <F93Panel theta={ZC_THETAS[1]} title="θ = 1 (corner)" corner />
        <F93Panel theta={ZC_THETAS[2]} title="θ = 0.5 (not a corner)" corner={false} />
      </PanelGrid>
      <LegendList>
        <li>Large numbers on the arcs are the flow θ; arc thickness is proportional to the flow and a dotted arc carries none. The bordered panel marks the non-corner case.</li>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f9-4 ───────────────────────── */

function DevicePanel({ title, p, footer }: { title: string; p: { nodes: DevNode[]; arcs: DevArc[]; cost: number }; footer: ReactNode }) {
  const curveFor = (a: DevArc): number => (a.from === 'N' && a.to === 'W' ? 30 : a.from === 'S' && a.to === 'E' ? -30 : 0)
  const nodes: NetNode[] = p.nodes.map((n) => {
    const left = n.id === 's' || n.id === 'Z'
    return {
      id: n.id,
      x: n.x,
      y: n.y,
      text: n.id,
      fill: n.added ? 'lib-c1' : undefined,
      onFill: !!n.added,
      stroke: n.added ? 'lib-c1' : undefined,
      r: n.id.length > 1 ? 17 : 15,
      note: n.b !== undefined ? { text: `b = ${minus(n.b)}`, dx: left ? -22 : 22, dy: n.id === 'Z' ? 4 : 4, anchor: left ? 'end' : 'start', colour: n.added ? 'lib-c1' : undefined } : undefined,
    }
  })
  const arcs: NetArc[] = p.arcs.map((a) => {
    const used = a.flow > 0
    const colour = a.added ? 'lib-c1' : used ? 'lib-c3' : 'muted'
    return {
      from: a.from,
      to: a.to,
      label: `${a.cost}${a.cap !== undefined ? ` (cap ${a.cap})` : ''}`,
      sub: used ? `x = ${a.flow}` : undefined,
      colour,
      width: used ? 3.5 : a.added ? 2.5 : 1.1,
      opacity: used || a.added ? 1 : 0.6,
      curve: curveFor(a),
      at: a.from === 'N' && a.to === 'W' ? 0.3 : a.from === 'S' && a.to === 'E' ? 0.3 : 0.5,
      // the short H1→H2 arc is narrower than its label: lift the label clear of the two node letters
      dy: a.from === 'H1' && a.to === 'H2' ? -40 : a.from === 'N' && a.to === 'E' ? -26 : -9,
      labelColour: used || a.added ? colour : undefined,
    }
  })
  return (
    <Panel title={title} footer={footer}>
      <NetSvg nodes={nodes} arcs={arcs} x={[-1.5, 7.9]} y={[p.nodes.some((n) => n.id === 'Z') ? -1.3 : -0.4, 4.2]} unit={46} pad={14} r={15} maxWidth={500} label={`${title}: ${p.arcs.filter((a) => a.flow > 0).map((a) => `${a.from} to ${a.to} carries ${a.flow}`).join(', ')}; cost ${p.cost.toLocaleString('en-US')}`} />
    </Panel>
  )
}

function F94() {
  return (
    <Fig
      id="f9-4"
      number="9.3"
      title="Three modelling devices: a virtual source for production, a split node for a node capacity, and a dummy sink for excess supply."
      note="Labels on arcs are unit costs (and capacities where they exist); thick arcs carry the optimal flows. The highlighted parts are what each device adds to the original network."
    >
      <div className="space-y-8">
        <DevicePanel title="A. Virtual source" p={DEV_A} footer={<span className="font-semibold text-ink">cost {DEV_A.cost.toLocaleString('en-US')}</span>} />
        <DevicePanel title="B. Split the hub (capacity 250 on H)" p={DEV_B} footer={<span className="font-semibold text-ink">cost {DEV_B.cost.toLocaleString('en-US')}</span>} />
        <DevicePanel title="C. Dummy sink (supply 800, demand 700)" p={DEV_C} footer={<span className="font-semibold text-ink">cost {DEV_C.cost.toLocaleString('en-US')}</span>} />
      </div>
      <LegendList>
        <LegendItem series="lib-c1">added by the device: the source s and its arcs (A); H1, H2 and the arc between them (B); the dummy sink Z and its arc (C)</LegendItem>
        <LegendItem series="lib-c3">thick arcs of the original network that carry flow, labelled x = units</LegendItem>
        <li>Thin grey arcs carry no flow in the optimal solution.</li>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f9-5 ───────────────────────── */

function F95() {
  const circled = (i: number, j: number) => MATCH_CIRCLED.some((c) => c[0] === i && c[1] === j)
  const inBand = (i: number, j: number) => MATCH_COVER_ROWS.includes(i) || MATCH_COVER_COLS.includes(j)
  const matched = new Set(MATCH_CIRCLED.map((c) => c[0]))
  const matchedCols = new Set(MATCH_CIRCLED.map((c) => c[1]))
  const nodes: NetNode[] = [
    ...MATCH_MATRIX.map((_, i) => ({ id: `P${i + 1}`, x: 0, y: 4 - i, fill: matched.has(i) ? ('lib-c1' as const) : undefined, onFill: matched.has(i), note: { text: matched.has(i) ? '' : 'unmatched', dx: -22, dy: 4, anchor: 'end' as const } })),
    ...MATCH_MATRIX[0].map((_, j) => ({ id: `T${j + 1}`, x: 4, y: 4 - j, fill: matchedCols.has(j) ? ('lib-c1' as const) : undefined, onFill: matchedCols.has(j), note: { text: matchedCols.has(j) ? '' : 'unmatched', dx: 22, dy: 4, anchor: 'start' as const } })),
  ]
  const arcs: NetArc[] = matchOnes().map(([i, j]) => ({
    from: `P${i + 1}`,
    to: `T${j + 1}`,
    arrow: false,
    colour: circled(i, j) ? 'lib-c1' : 'muted',
    width: circled(i, j) ? 4 : 1.2,
    opacity: circled(i, j) ? 1 : 0.75,
  }))
  return (
    <Fig
      id="f9-5"
      number="9.7"
      title="Four independent 1's and four covering lines in the same matrix."
      note="Circled 1's lie in different rows and columns; the four shaded lines contain every 1. On the right the same 1's are edges, and the circled ones form a matching of size 4."
    >
      <Split>
        <div className="min-w-0 overflow-x-auto">
          <table className="mx-auto border-collapse text-center text-base" aria-label="Qualification matrix: rows P1 to P5, columns T1 to T5; circled entries are independent 1s; shaded rows P4 and P5 and columns T1 and T2 cover every 1">
            <thead>
              <tr>
                <th className="p-1" />
                {MATCH_MATRIX[0].map((_, j) => (
                  <th key={j} scope="col" className="min-w-[2.4rem] p-1 font-normal text-ink-muted" style={MATCH_COVER_COLS.includes(j) ? tint('lib-c2', 28) : undefined}>T{j + 1}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {MATCH_MATRIX.map((row, i) => (
                <tr key={i}>
                  <th scope="row" className="p-1 font-normal text-ink-muted" style={MATCH_COVER_ROWS.includes(i) ? tint('lib-c2', 28) : undefined}>P{i + 1}</th>
                  {row.map((v, j) => (
                    <td key={j} className="border border-line p-1 tabular-nums" style={inBand(i, j) ? tint('lib-c2', 22) : undefined}>
                      {circled(i, j) ? (
                        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full font-bold" style={{ border: '2.5px solid var(--lib-c1)' }} aria-label="circled 1">{v}</span>
                      ) : (
                        <span className={v ? 'font-semibold' : 'text-ink-muted'}>{v}</span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-2 text-center text-sm font-semibold text-ink">max independent 1's = {MATCH_CIRCLED.length} = min covering lines ({MATCH_COVER_ROWS.length + MATCH_COVER_COLS.length}); maximum matching = {maxMatching()}</p>
        </div>
        <div className="min-w-0">
          <NetSvg nodes={nodes} arcs={arcs} x={[-1.5, 5.5]} y={[-0.2, 4.2]} unit={50} pad={14} maxWidth={360} label="Bipartite network of persons P1 to P5 and tasks T1 to T5 with an edge for each of the ten 1s; thick edges P2 to T1, P3 to T2, P4 to T4 and P5 to T3 form a matching of size 4; P1 and T5 are unmatched" />
        </div>
      </Split>
      <LegendList>
        <LegendItem series="lib-c1">circled 1's and thick matching edges; filled nodes are matched, the hollow node P1 (and T5) is not</LegendItem>
        <LegendItem series="lib-c2">shaded band: the four covering lines, columns T1, T2 and rows P4, P5</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i9-1 ───────────────────────── */

function I91() {
  const [ci, setCi] = useState(0)
  const [theta, setTheta] = useState(0)
  const c = CYCLES[ci]
  const r = useMemo(() => pushResult(c, theta), [c, theta])
  const kappa = cycleKappa(c)
  const blocked = r.lo === 0 && r.hi === 0
  const arcs: NetArc[] = []
  // underlay: the selected cycle outlined in c1
  NET_F_ARCS.forEach((a, i) => {
    if (c.fwd.includes(i) || c.bwd.includes(i)) arcs.push({ from: a.from, to: a.to, colour: 'lib-c1', width: 10, opacity: 0.25, arrow: false })
  })
  NET_F_ARCS.forEach((a, i) => {
    const st = arcState(r.x[i], a.cap)
    const bad = r.violation?.index === i
    const sty = STATE_STYLE[st]
    const inCycle = c.fwd.includes(i) || c.bwd.includes(i)
    arcs.push({
      from: a.from,
      to: a.to,
      label: `${fmt1(r.x[i])} / ${a.cap}`,
      sub: inCycle ? (c.fwd.includes(i) ? '+θ' : '−θ') : undefined,
      colour: bad ? 'accent' : st === 'free' ? 'lib-c4' : st === 'full' ? 'lib-c3' : 'muted',
      width: bad ? 3.5 : sty.width,
      dashed: sty.dashed,
      dx: netFDx(i),
      dy: -9,
      labelColour: bad ? 'accent' : inCycle ? 'lib-c1' : st === 'free' ? 'lib-c4' : undefined,
    })
  })
  const reset = () => {
    setCi(0)
    setTheta(0)
  }
  const arcNameAt = (i: number) => arcName(NET_F_ARCS[i])
  return (
    <Fig
      id="i9-1"
      number="9.5"
      kind="Interactive"
      title="Push flow around a cycle and watch feasibility, cost and the corner test."
      note="The network is that of Worked example 9.1, starting at its optimal flow. Each cycle saves money if pushed forward, but some arc at its bound blocks the forward push, so only cost-increasing pushes are feasible. Fractional pushes are feasible but are not corners."
    >
      <NetSvg nodes={netFNodes()} arcs={arcs} x={[-1, 7.2]} y={[-0.6, 4.6]} unit={44} pad={16} maxWidth={460} label={`Net F after pushing theta = ${theta} around cycle ${c.id}: flows ${r.x.map(fmt1).join(', ')}; ${r.violation ? 'infeasible' : `cost ${r.cost}`}`} />
      <LegendList>
        <LegendItem series="lib-c1">shaded band: arcs of the selected cycle; +θ means the flow on that arc rises by θ, −θ that it falls</LegendItem>
        <LegendItem series="lib-c3">thick: arc full (x = u). Dashed grey: arc empty. <span className="font-semibold" style={{ color: 'var(--lib-c4)' }}>Purple</span>: strictly between its bounds.</LegendItem>
      </LegendList>
      <div className="mt-6 space-y-5">
        <div>
          <p className="label-mono mb-1 text-ink-muted">Cycle</p>
          <Toggle label="Cycle" value={c.id} options={CYCLES.map((x) => ({ value: x.id, label: x.id }))} onChange={(v) => setCi(CYCLES.findIndex((x) => x.id === v))} />
        </div>
        <ControlGrid max={2}>
          <SliderField label="Push θ" value={theta} min={-6} max={6} step={0.5} unit="units" onChange={setTheta} format={(v) => fmt1(v)} />
        </ControlGrid>
        <ButtonRow label="Reset">
          <ResetButton onClick={reset} />
          <ActionButton onClick={() => setTheta(r.lo)}>Push to the lower end {fmt1(r.lo)}</ActionButton>
        </ButtonRow>
      </div>
      <Lines>
        <p>Cycle cost κ = <strong>{minus(kappa)}</strong> (forward costs {c.fwd.map((i) => NET_F_ARCS[i].cost).join(' + ')}{c.bwd.length ? ` − ${c.bwd.map((i) => NET_F_ARCS[i].cost).join(' − ')}` : ''})</p>
        <p>Feasible θ interval [lo, hi] = [<strong>{fmt1(r.lo)}</strong>, <strong>{fmt1(r.hi)}</strong>]</p>
        <p className="font-mono text-[13px]">
          flows: {NET_F_ARCS.map((a, i) => `x${a.from}${a.to} = ${fmt1(r.x[i])}`).join(', ')}
        </p>
        <p>
          Total cost = {BASE_COST} + θ·κ ={' '}
          <strong>{r.cost === null ? 'not defined (infeasible)' : fmt1(r.cost)}</strong>
        </p>
        <p className={r.violation ? 'font-semibold text-accent' : undefined}>
          Status: {r.violation ? `infeasible: arc ${arcNameAt(r.violation.index)} would carry ${fmt1(r.violation.value)}, outside [0, ${NET_F_ARCS[r.violation.index].cap}]` : 'feasible'}
        </p>
        <p>Corner test: {r.violation ? '—' : r.corner ? 'corner (basic feasible solution)' : 'not a corner: free arcs contain a cycle'}</p>
        <p>Integral: {r.violation ? '—' : r.integral ? 'yes' : 'no'}</p>
        {theta === 0 ? <p className="text-ink-muted">base optimal flow, cost {BASE_COST}</p> : null}
        {blocked ? <p className="text-ink-muted">this cycle is blocked in both directions at the optimum</p> : null}
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── i9-2 ───────────────────────── */

function hull(points: [number, number][]): [number, number][] {
  const pts = points.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1])
  if (pts.length < 3) return pts
  const cross = (o: [number, number], a: [number, number], b: [number, number]) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
  const lower: [number, number][] = []
  for (const p of pts) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) lower.pop()
    lower.push(p)
  }
  const upper: [number, number][] = []
  for (const p of pts.slice().reverse()) {
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) upper.pop()
    upper.push(p)
  }
  return lower.slice(0, -1).concat(upper.slice(0, -1))
}

function I92() {
  const [inS, setInS] = useState<string[]>([])
  const [msg, setMsg] = useState<string | null>(null)
  const f = cutFacts(inS)
  const toggle = (id: string | number) => {
    const v = String(id)
    if (v === 's' || v === 't') {
      setMsg('s is always in S, t is always in T')
      return
    }
    setMsg(null)
    setInS((cur) => (cur.includes(v) ? cur.filter((x) => x !== v) : [...cur, v]))
  }
  const reset = () => {
    setInS([])
    setMsg(null)
  }
  const side = (v: string) => v === 's' || inS.includes(v)
  const nodes: NetNode[] = CUT_NODES.map((n) => ({ ...n, fill: side(n.id) ? 'lib-c1' : 'lib-c2', onFill: true, r: 17 }))
  const arcs: NetArc[] = CUT_ARCS.map((a) => {
    const fw = side(a.from) && !side(a.to)
    const bw = !side(a.from) && side(a.to)
    return {
      from: a.from,
      to: a.to,
      label: fw ? `${a.x} / ${a.u}` : bw ? `${a.x}` : `${a.x} / ${a.u}`,
      colour: fw ? 'lib-c3' : bw ? 'lib-c4' : 'muted',
      width: fw ? 4 : bw ? 2.5 : 1.2,
      dashed: bw,
      opacity: fw || bw ? 1 : 0.65,
      dy: -9,
      dx: a.from === 'c' && a.to === 'd' ? 24 : 0,
      labelColour: fw ? 'lib-c3' : bw ? 'lib-c4' : undefined,
    }
  })
  const arcText = f.forward.map((a) => `(${a.from},${a.to}) ${a.u}`).join(', ')
  return (
    <Fig
      id="i9-2"
      number="9.6"
      kind="Interactive"
      title="Choose an s-t cut and compare its capacity with the maximum flow."
      note="The flow shown is a maximum flow of value 10. Arc labels are flow / capacity. Whatever set S you choose, the net flow across the cut is 10 and the capacity is at least 10; only S = {s, a, b, d} reaches 10."
    >
      <NetSvg
        nodes={nodes}
        arcs={arcs}
        x={[-0.6, 7.1]}
        y={[-0.2, 4.2]}
        unit={56}
        pad={16}
        maxWidth={500}
        onNodeClick={toggle}
        label={`Network of Worked example 9.7 with S = {${f.S.join(', ')}}: cut capacity ${f.capacity}, flow value ${FLOW_VALUE}, gap ${f.gap}`}
      >
        {(map) => {
          const pts: [number, number][] = []
          for (const n of CUT_NODES) {
            if (!side(n.id)) continue
            const p = map(n.x, n.y)
            for (let k = 0; k < 16; k++) pts.push([p.x + 31 * Math.cos((k * Math.PI) / 8), p.y + 31 * Math.sin((k * Math.PI) / 8)])
          }
          const h = hull(pts)
          return <path d={`M${h.map((p) => p.join(',')).join(' L')} Z`} fill="none" className="stroke-ink" strokeWidth={1.75} strokeDasharray="7 5" strokeLinejoin="round" />
        }}
      </NetSvg>
      <LegendList>
        <LegendItem series="lib-c1">nodes in S (inside the dashed curve)</LegendItem>
        <LegendItem series="lib-c2">nodes in T</LegendItem>
        <LegendItem series="lib-c3">thick: arcs from S to T, labelled flow / capacity</LegendItem>
        <LegendItem series="lib-c4">dashed: arcs from T to S, labelled with their flow</LegendItem>
        <li>Click a node (or use the buttons) to move it between S and T.</li>
      </LegendList>
      <div className="mt-5 space-y-4">
        <ButtonRow label="Nodes in S">
          {CUT_OPTIONAL.map((v) => (
            <ActionButton key={v} pressed={inS.includes(v)} onClick={() => toggle(v)}>{`${v} in S`}</ActionButton>
          ))}
          <ResetButton onClick={reset} />
        </ButtonRow>
        {msg ? <p role="status" className="text-sm text-accent">{msg}</p> : null}
      </div>
      <Lines>
        <p>S = {'{'}{f.S.join(', ')}{'}'}</p>
        <p>Cut capacity cap(S) = <strong>{f.capacity}</strong></p>
        <p>Arcs crossing S to T: {arcText || 'none'}</p>
        <p>Flow S to T = {f.forwardFlow}, flow T to S = {f.backwardFlow}, net = <strong>{f.net}</strong></p>
        <p>Max flow value = {FLOW_VALUE}</p>
        <p>Gap cap(S) − {FLOW_VALUE} = <strong>{f.gap}</strong></p>
        {f.gap === 0 ? <p className="font-semibold">minimum cut: capacity equals the flow value</p> : null}
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch09Visual({ id }: { id: string }) {
  switch (id) {
    case 'f9-1':
      return <F91 />
    case 'f9-2':
      return <F92 />
    case 'f9-4':
      return <F94 />
    case 'f9-3':
      return <F93 />
    case 'i9-1':
      return <I91 />
    case 'i9-2':
      return <I92 />
    case 'f9-5':
      return <F95 />
    default:
      return null
  }
}
