import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Toggle, useContainerWidth } from '@/components/long-form/chart-kit'
import { ActionButton, ButtonRow, LegendItem, MatrixInput } from '@/components/library/viz-kit'
import { LogSliderField } from '../uc03/shared'
import { PanelGrid } from '../uc02/shared'
import { Split } from './bb-parts'
import { NetSvg, type NetArc, type NetNode } from './net-kit'
import { Fig, LegendList, Lines, Panel } from './shared'
import { tint } from './tint'
import {
  F81_ARCS,
  F81_CYCLE,
  F81_NODES,
  F81_PATH,
  F81_TREE_ARCS,
  F81_TREE_ROOT,
  F81_WALK,
  KONIG_BRIDGES,
  KONIG_NODES,
  KONIG_REPAIR,
  KONIG_WALK,
  MEM_DEFAULT,
  MEM_LIMITS,
  NET_A_ARCS,
  NET_A_LENGTHS,
  NET_A_NODES,
  NEG_MIN,
  F84_SNAPSHOTS,
  adjacencyLists,
  degrees,
  dijkstraStates,
  lengthMatrix,
  memoryFacts,
  pathTo,
  predArcs,
  repeatedNodes,
  sequenceArcs,
  treeLength,
  withCommas,
  type DState,
} from './math-ch08'

const same = (a: [number, number], b: [number, number]) => a[0] === b[0] && a[1] === b[1]
const U_A = 31

/* ───────────────────────── f8-1 ───────────────────────── */

function F81Panel({ title, mode }: { title: string; mode: 'path' | 'cycle' | 'walk' | 'tree' }) {
  const seq = mode === 'path' ? F81_PATH : mode === 'cycle' ? F81_CYCLE : mode === 'walk' ? F81_WALK : null
  const hi: [number, number][] = seq ? sequenceArcs(seq) : F81_TREE_ARCS
  const twice = mode === 'walk' ? repeatedNodes(F81_WALK) : []
  const nodes: NetNode[] = F81_NODES.map((n) => ({
    ...n,
    ring: twice.includes(n.id) ? 'lib-c2' : undefined,
    fill: mode === 'tree' && n.id === F81_TREE_ROOT ? 'lib-c3' : undefined,
    onFill: mode === 'tree' && n.id === F81_TREE_ROOT,
  }))
  const arcs: NetArc[] = F81_ARCS.map((a) => {
    const k = hi.findIndex((h) => same(h, a))
    const on = k >= 0
    return {
      from: a[0],
      to: a[1],
      colour: on ? 'lib-c1' : 'muted',
      width: on ? 3.25 : 1.25,
      opacity: on ? 1 : 0.7,
      label: mode === 'walk' && on ? String(k + 1) : undefined,
      dy: -11,
      labelColour: 'lib-c1',
    }
  })
  const desc =
    mode === 'path'
      ? 'the directed path 1, 2, 3, 4, 5'
      : mode === 'cycle'
        ? 'the directed cycle 1, 2, 3, 1'
        : mode === 'walk'
          ? 'the directed walk 2, 3, 4, 5, 3, 1 with arcs numbered 1 to 5; node 3 is visited twice'
          : 'the spanning out-tree rooted at node 2 with arcs (2,3), (3,1), (3,4), (4,5)'
  return (
    <Panel title={title}>
      <NetSvg nodes={nodes} arcs={arcs} x={[0, 6]} y={[0, 2]} unit={46} pad={24} maxWidth={340} label={`Network of Worked example 8.1 with ${desc} drawn thick`} />
    </Panel>
  )
}

function F81() {
  return (
    <Fig
      id="f8-1"
      number="8.1"
      title="Four kinds of route on one small network: directed path, directed cycle, walk, out-tree."
      note="Arrows are arcs; thick arcs are the object named in the panel. In panel C arc order is shown by small numbers 1 to 5. Only the walk may repeat a node."
    >
      <PanelGrid cols={4}>
        <F81Panel title="A. Directed path" mode="path" />
        <F81Panel title="B. Directed cycle" mode="cycle" />
        <F81Panel title="C. Directed walk" mode="walk" />
        <F81Panel title="D. Out-tree rooted at 2" mode="tree" />
      </PanelGrid>
      <LegendList>
        <li>Path 1, 2, 3, 4, 5 never repeats a node. Cycle 1, 2, 3, 1 returns to its start. Walk 2, 3, 4, 5, 3, 1 visits node 3 twice (double ring).</li>
        <li>Out-tree rooted at 2 (filled node): every node except 2 has exactly one incoming thick arc.</li>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f8-2 ───────────────────────── */

function netANodes(extra?: (id: number) => Partial<NetNode>): NetNode[] {
  return NET_A_NODES.map((n) => ({ ...n, ...(extra ? extra(n.id) : {}) }))
}

function F82() {
  const M = lengthMatrix(NET_A_ARCS)
  const lists = adjacencyLists(NET_A_ARCS)
  const arcs: NetArc[] = NET_A_ARCS.map((a, i) => {
    const hl = a[0] === 3 && a[1] === 4
    return { from: a[0], to: a[1], label: a[2], colour: hl ? 'lib-c1' : 'muted', width: hl ? 3.25 : 1.4, labelColour: hl ? 'lib-c1' : undefined, dy: i === 0 ? -6 : 0 }
  })
  return (
    <Fig
      id="f8-2"
      number="8.2"
      title="One network, three descriptions: picture, matrix of lengths, adjacency lists."
      note="The matrix has one cell for every ordered pair of nodes; the lists hold only existing arcs. The highlighted arc (3,4) of length 2 appears once in each description."
    >
      <PanelGrid cols={3}>
        <Panel title="Picture" footer="Ten arcs with their lengths; node 1 is the source s.">
          <NetSvg nodes={netANodes((id) => ({ note: id === 1 ? { text: 's', dx: -22, dy: 5, colour: 'lib-ink' } : undefined }))} arcs={arcs} x={[0, 9]} y={[0, 4]} unit={U_A} pad={24} maxWidth={420} label="Net A: seven nodes and ten directed arcs with lengths; the arc from node 3 to node 4 of length 2 is highlighted" />
        </Panel>
        <Panel title="Matrix of lengths" footer="49 cells, of which 10 are filled.">
          <div className="overflow-x-auto">
            <table className="mx-auto border-collapse text-center text-sm" aria-label="Matrix of arc lengths of Net A, rows are tails and columns are heads">
              <thead>
                <tr>
                  <th className="p-1" />
                  {M.map((_, j) => (
                    <th key={j} scope="col" className="min-w-[2rem] p-1 font-normal text-ink-muted">{j + 1}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {M.map((row, i) => (
                  <tr key={i}>
                    <th scope="row" className="p-1 font-normal text-ink-muted">{i + 1}</th>
                    {row.map((v, j) => {
                      const hl = i === 2 && j === 3
                      return (
                        <td key={j} className="border border-line p-1 tabular-nums" style={hl ? { ...tint('lib-c1', 55), fontWeight: 700, outline: '2px solid var(--lib-c1)' } : v !== null ? tint('lib-c2', 22) : undefined}>
                          {v !== null ? v : <span className="text-ink-faint" aria-label="no arc">·</span>}
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>
        <Panel title="Adjacency lists" footer="10 arc entries.">
          <ul className="space-y-1 font-mono text-sm leading-snug">
            {lists.map((t, i) => {
              if (i !== 2) return <li key={t}>{t}</li>
              const [head, ...rest] = t.split(', ')
              return (
                <li key={t}>
                  {head}, <span className="font-bold" style={{ ...tint('lib-c1', 55), outline: '2px solid var(--lib-c1)' }}>{rest.join(', ')}</span>
                </li>
              )
            })}
          </ul>
        </Panel>
      </PanelGrid>
    </Fig>
  )
}

/* ───────────────────────── i8-2 ───────────────────────── */

const DECADES = [0, 2, 4, 6, 8, 10]

function MemoryBars({ matrix, list }: { matrix: number; list: number }) {
  const [ref, width] = useContainerWidth(360)
  const W = Math.max(280, width)
  const H = 260
  const pad = { l: 44, r: 12, t: 20, b: 46 }
  const innerW = W - pad.l - pad.r
  const innerH = H - pad.t - pad.b
  const y = (v: number) => pad.t + (1 - Math.log10(Math.max(1, v)) / 10) * innerH
  const slot = innerW / 2
  const bw = Math.min(90, slot * 0.6)
  const cx = (i: number) => pad.l + slot * (i + 0.5)
  const bars = [
    { v: matrix, name: 'Matrix', series: 'lib-c1' as const },
    { v: list, name: 'Lists', series: 'lib-c2' as const },
  ]
  const halo = { paintOrder: 'stroke', stroke: 'var(--color-paper)', strokeWidth: 4, strokeLinejoin: 'round' } as const
  return (
    <div ref={ref} className="w-full min-w-0">
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Bar chart on a logarithmic axis from 1 to 10 billion entries: the matrix stores ${withCommas(matrix)} entries, the lists store ${withCommas(list)}`} className="lib-viz block max-w-full select-none">
        <g className="stroke-line" strokeWidth={1}>
          {DECADES.map((k) => (
            <line key={k} x1={pad.l} x2={W - pad.r} y1={y(10 ** k)} y2={y(10 ** k)} />
          ))}
        </g>
        <g className="fill-ink-muted text-[11px]">
          {DECADES.map((k) => (
            <text key={k} data-tick x={pad.l - 6} y={y(10 ** k) + 4} textAnchor="end">{k === 0 ? '1' : `1e${k}`}</text>
          ))}
        </g>
        {bars.map((b, i) => (
          <g key={b.name}>
            <rect x={cx(i) - bw / 2} y={y(b.v)} width={bw} height={Math.max(1, y(1) - y(b.v))} style={{ fill: `var(--${b.series})`, fillOpacity: 0.85 }} />
            <text x={cx(i)} y={y(b.v) - 6} textAnchor="middle" fontSize={12} className="fill-ink font-semibold" {...halo}>{withCommas(b.v)}</text>
            <text x={cx(i)} y={H - pad.b + 18} textAnchor="middle" fontSize={12} className="fill-ink">{b.name}</text>
          </g>
        ))}
        <text x={pad.l - 6} y={pad.t - 7} fontSize={11} className="fill-ink-muted">entries (log scale)</text>
      </svg>
    </div>
  )
}

function I82() {
  const [n, setN] = useState<number>(MEM_DEFAULT.n)
  const [m, setM] = useState<number>(MEM_DEFAULT.m)
  const f = memoryFacts(n, m)
  const bad = f.tooFew || f.tooMany
  return (
    <Fig
      id="i8-2"
      number="8.3"
      kind="Interactive"
      title="How much memory does a road network need?"
      note="The bars show how many numbers each representation stores. The matrix bar depends only on n; the list bar depends only on m. They become comparable only when roads connect a large fraction of all node pairs."
    >
      <MemoryBars matrix={f.matrix} list={f.list} />
      <div className="mt-6 space-y-5">
        <ControlGrid max={2}>
          <LogSliderField label="Nodes n (nodes)" value={n} min={MEM_LIMITS.nMin} max={MEM_LIMITS.nMax} onChange={setN} rangeMessage="n must be between 10 and 100,000." />
          <div>
            <LogSliderField label="Roads m (roads)" value={m} min={MEM_LIMITS.mMin} max={MEM_LIMITS.mMax} onChange={setM} rangeMessage="m must be between 9 and 5,000,000." />
            {bad ? (
              <p className="mt-1 text-xs font-semibold text-accent" role="status">
                m = {withCommas(m)} is outside the valid range [{withCommas(f.mMin)}, {withCommas(f.mMax)}] for n = {withCommas(n)}
              </p>
            ) : null}
          </div>
        </ControlGrid>
        <ButtonRow label="Presets">
          <ActionButton onClick={() => { setN(MEM_DEFAULT.n); setM(MEM_DEFAULT.m) }}>Use lecture example</ActionButton>
          <ResetButton onClick={() => { setN(MEM_DEFAULT.n); setM(MEM_DEFAULT.m) }} />
        </ButtonRow>
      </div>
      <Lines>
        <p>Matrix entries = n² = <strong>{withCommas(f.matrix)}</strong></p>
        <p>List entries = 2m = <strong>{withCommas(f.list)}</strong></p>
        <p>Matrix / list = n² / (2m) = <strong>{f.ratio.toFixed(1)}</strong></p>
        <p>Density = 2m / n² = <strong>{f.density.toFixed(2)} %</strong></p>
        {f.tooFew ? <p className="font-semibold text-accent">A network with these n and m cannot be connected</p> : null}
        {f.tooMany ? <p className="font-semibold text-accent">More roads than node pairs: the network must have parallel roads</p> : null}
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f8-3 ───────────────────────── */

function KonigPanel({ repaired }: { repaired: boolean }) {
  const bridges = repaired ? [...KONIG_BRIDGES, ...KONIG_REPAIR] : KONIG_BRIDGES
  const deg = degrees(bridges)
  const nodes: NetNode[] = KONIG_NODES.map((n) => ({
    ...n,
    fill: deg[n.id] % 2 === 1 ? 'lib-c1' : 'lib-c2',
    onFill: true,
    note:
      n.id === 'A'
        ? { text: `deg ${deg.A}`, dx: 0, dy: -24 }
        : n.id === 'B'
          ? { text: `deg ${deg.B}`, dx: -22, dy: 4, anchor: 'end' }
          : n.id === 'C'
            ? { text: `deg ${deg.C}`, dx: 22, dy: 4, anchor: 'start' }
            : { text: `deg ${deg.D}`, dx: 0, dy: 34 },
  }))
  // pairs with two or more bridges are drawn as separate curved links
  const arcs: NetArc[] = bridges.map(([no, u, v]) => {
    const group = bridges.filter((b) => (b[1] === u && b[2] === v) || (b[1] === v && b[2] === u))
    const k = group.findIndex((b) => b[0] === no)
    const curve = group.length === 1 ? 0 : group.length === 2 ? (k === 0 ? 16 : -16) : [20, 0, -20][k]
    return { from: u, to: v, arrow: false, curve, label: no, width: 2, colour: 'lib-ink', dy: -1 }
  })
  return (
    <Panel
      title={repaired ? 'With two extra bridges (8 and 9)' : "Königsberg's seven bridges"}
      footer={
        <>
          <span className="font-semibold text-ink">{repaired ? 'all degrees even: Eulerian cycle exists' : '4 odd nodes: no Eulerian cycle'}</span> — degree sum {Object.values(deg).reduce((a, b) => a + b, 0)}.
        </>
      }
    >
      <NetSvg nodes={nodes} arcs={arcs} x={[0, 6]} y={[0, 4]} unit={42} pad={34} r={16} maxWidth={360} label={`${repaired ? 'Repaired' : 'Original'} Königsberg network: degrees A ${deg.A}, B ${deg.B}, C ${deg.C}, D ${deg.D}; ${Object.values(deg).filter((v) => v % 2 === 1).length} odd nodes`} />
    </Panel>
  )
}

function F83() {
  return (
    <Fig
      id="f8-3"
      number="8.4"
      title="Königsberg's bridges as a network, and the repaired version with two extra bridges."
      note="Land masses are nodes and bridges are links. Filled nodes have odd degree. Adding two links makes every degree even."
    >
      <PanelGrid cols={2}>
        <KonigPanel repaired={false} />
        <KonigPanel repaired />
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">odd-degree node</LegendItem>
        <LegendItem series="lib-c2">even-degree node</LegendItem>
        <li>
          Closed walk over the repaired network, with the nine bridge numbers in order:{' '}
          <span className="font-mono text-ink">{KONIG_WALK.map((s) => (typeof s === 'number' ? `[${s}]` : s)).join(' ')}</span>
        </li>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f8-4 ───────────────────────── */

const fmtLabel = (v: number | null) => (v === null ? '∞' : String(v).replace('-', '−'))

function dijkstraNodes(s: DState, extra?: (id: number) => Partial<NetNode>): NetNode[] {
  return NET_A_NODES.map((n) => {
    const d = s.d[n.id - 1]
    const perm = s.perm[n.id - 1]
    const base: NetNode = perm
      ? { ...n, fill: 'lib-c1', onFill: true, text: fmtLabel(d) }
      : d === null
        ? { ...n, stroke: 'muted', text: <tspan className="fill-ink-muted" style={{ fill: 'var(--color-ink-muted)' }}>∞</tspan> }
        : { ...n, stroke: 'lib-c2', dashed: true, text: fmtLabel(d) }
    return { ...base, ...(extra ? extra(n.id) : {}) }
  })
}

function F84Panel({ k }: { k: number }) {
  const states = useMemo(() => dijkstraStates(NET_A_LENGTHS), [])
  const s = states[Math.min(k, states.length - 1)]
  const pa = predArcs(s.pred)
  const arcs: NetArc[] = NET_A_ARCS.map((a, i) => ({
    from: a[0],
    to: a[1],
    label: a[2],
    colour: pa.includes(i) ? 'lib-c1' : 'muted',
    width: pa.includes(i) ? 3.5 : 1.2,
    opacity: pa.includes(i) ? 1 : 0.65,
    labelColour: pa.includes(i) ? 'lib-c1' : undefined,
  }))
  const permList = s.perm.map((p, i) => (p ? i + 1 : 0)).filter(Boolean)
  const last = k === states.length - 1
  return (
    <Panel
      title={`Iteration ${k}${last ? ' (final)' : ''}`}
      footer={`Permanent: {${permList.join(', ')}}. Labels d = (${s.d.map(fmtLabel).join(', ')}).${last ? ` Tree length ${treeLength(s.pred, NET_A_LENGTHS)}.` : ''}`}
    >
      <NetSvg nodes={dijkstraNodes(s, (id) => ({ note: { text: String(id), dx: -14, dy: -17, anchor: 'end' as const } }))} arcs={arcs} x={[0, 9]} y={[0, 4]} unit={U_A} pad={24} r={14} maxWidth={420} label={`Dijkstra on Net A after iteration ${k}: permanent nodes ${permList.join(', ')}; labels ${s.d.map(fmtLabel).join(', ')}`} />
    </Panel>
  )
}

function F84() {
  return (
    <Fig
      id="f8-4"
      number="8.5"
      title="Dijkstra's algorithm on Net A at four moments, ending with the shortest path tree."
      note="Filled circles are permanent nodes with their final distance; outlined circles are temporary labels that may still drop. Thick arcs are the current predecessor arcs."
    >
      <PanelGrid cols={2}>
        {F84_SNAPSHOTS.map((k) => (
          <F84Panel key={k} k={k} />
        ))}
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">filled circle: permanent node, label = distance; thick arc: predecessor arc</LegendItem>
        <LegendItem series="lib-c2">dashed outline: temporary label. A grey ∞ marks a node not reached yet.</LegendItem>
        <li>Small numbers beside the circles are node numbers; the numbers on arcs are lengths.</li>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i8-1 ───────────────────────── */

function I81() {
  const [lengths, setLengths] = useState<number[]>(NET_A_LENGTHS)
  const [k, setK] = useState(0)
  const [showPred, setShowPred] = useState(true)
  const [neg, setNeg] = useState(false)
  const states = useMemo(() => dijkstraStates(lengths), [lengths])
  const kMax = states.length - 1
  const kk = Math.min(k, kMax)
  const s = states[kk]
  const finished = kk === kMax
  const edit = (i: number, v: number) => {
    setLengths(lengths.map((l, j) => (j === i ? Math.round(v) : l)))
    setK(0)
  }
  const reset = () => {
    setLengths(NET_A_LENGTHS)
    setK(0)
    setShowPred(true)
    setNeg(false)
  }
  const pa = predArcs(s.pred)
  const scanned = new Set(NET_A_ARCS.map((a, i) => (s.scans.some((sc) => sc.from === a[0] && sc.to === a[1]) ? i : -1)))
  const arcs: NetArc[] = NET_A_ARCS.map((a, i) => {
    const isPred = showPred && pa.includes(i)
    const isScan = scanned.has(i)
    return {
      from: a[0],
      to: a[1],
      label: lengths[i],
      colour: isPred ? 'lib-c1' : isScan ? 'lib-c3' : 'muted',
      width: isPred ? 3.5 : isScan ? 2.25 : 1.2,
      dashed: !isPred && isScan,
      opacity: isPred || isScan ? 1 : 0.65,
      labelColour: isPred ? 'lib-c1' : isScan ? 'lib-c3' : undefined,
    }
  })
  const nodes = dijkstraNodes(s, (id) => ({ ring: s.selected === id ? 'lib-c3' : undefined, note: { text: String(id), dx: -14, dy: -17, anchor: 'end' as const } }))
  const path7 = finished ? pathTo(s.pred, s.d, 7) : null
  const unreached = finished ? s.d.map((d, i) => (d === null ? i + 1 : 0)).filter(Boolean) : []
  const status = (i: number) => (s.perm[i] ? 'permanent' : s.d[i] !== null ? 'temporary' : 'unreached')
  return (
    <Fig
      id="i8-1"
      number="8.6"
      kind="Interactive"
      title="Run Dijkstra's algorithm one iteration at a time."
      note="Filled nodes are permanent, outlined nodes are temporary, thick arcs are predecessor arcs. Changing any arc length restarts the run; try making the arc (1,2) length 1 and see which labels change."
    >
      {neg ? <p role="alert" className="mb-3 rounded-sm border border-accent px-3 py-2 text-sm font-semibold text-accent">Dijkstra's algorithm may give wrong answers with negative lengths</p> : null}
      <Split>
        <div className="min-w-0">
          <NetSvg nodes={nodes} arcs={arcs} x={[0, 9]} y={[0, 4]} unit={U_A} pad={24} r={14} maxWidth={440} label={`Dijkstra on Net A after ${kk} iteration${kk === 1 ? '' : 's'}: labels ${s.d.map(fmtLabel).join(', ')}; permanent nodes ${s.perm.map((p, i) => (p ? i + 1 : 0)).filter(Boolean).join(', ') || 'none'}`} />
          <LegendList>
            <LegendItem series="lib-c1">filled: permanent; thick arc: predecessor arc</LegendItem>
            <LegendItem series="lib-c2">dashed outline: temporary label</LegendItem>
            <LegendItem series="lib-c3">ring: selected node; dashed arcs: scanned in this iteration</LegendItem>
          </LegendList>
        </div>
        <div className="min-w-0 overflow-x-auto">
          <table className="w-full min-w-[17rem] border-collapse text-sm">
            <caption className="sr-only">Node status, label d and predecessor after the current iteration</caption>
            <thead>
              <tr className="text-left text-ink-muted">
                <th scope="col" className="py-1 pr-2 font-normal">Node</th>
                <th scope="col" className="px-2 py-1 font-normal">Status</th>
                <th scope="col" className="px-2 py-1 font-normal">d</th>
                <th scope="col" className="py-1 pl-2 font-normal">pred</th>
              </tr>
            </thead>
            <tbody>
              {NET_A_NODES.map((n, i) => (
                <tr key={n.id} className="border-t border-line" style={s.selected === n.id ? tint('lib-c3', 22) : undefined}>
                  <th scope="row" className="py-1 pr-2 text-left font-normal">{n.id}</th>
                  <td className="px-2 py-1">{status(i)}</td>
                  <td className="px-2 py-1 tabular-nums">{fmtLabel(s.d[i])}</td>
                  <td className="py-1 pl-2 tabular-nums">{s.pred[i] ?? '–'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Split>
      <div className="mt-6 space-y-5">
        <ButtonRow label="Run controls">
          <ActionButton onClick={() => setK(kk + 1)} disabled={finished}>{finished ? 'Finished' : 'Step'}</ActionButton>
          <ActionButton onClick={() => setK(Math.max(0, kk - 1))} disabled={kk === 0}>Back</ActionButton>
          <ActionButton onClick={() => setK(kMax)} disabled={finished}>Run to end</ActionButton>
          <ResetButton onClick={reset} />
        </ButtonRow>
        <div className="flex flex-wrap gap-x-6 gap-y-3">
          <div>
            <p className="label-mono mb-1 text-ink-muted">Show predecessor arcs</p>
            <Toggle label="Show predecessor arcs" value={showPred ? 'on' : 'off'} options={[{ value: 'on', label: 'On' }, { value: 'off', label: 'Off' }]} onChange={(v) => setShowPred(v === 'on')} />
          </div>
          <div>
            <p className="label-mono mb-1 text-ink-muted">Allow negative lengths</p>
            <Toggle
              label="Allow negative lengths"
              value={neg ? 'on' : 'off'}
              options={[{ value: 'off', label: 'Off' }, { value: 'on', label: 'On' }]}
              onChange={(v) => {
                const on = v === 'on'
                setNeg(on)
                if (!on) setLengths(lengths.map((l) => Math.max(0, l)))
                setK(0)
              }}
            />
          </div>
        </div>
        <div className="@container">
          <div className="grid grid-cols-1 gap-x-6 gap-y-3 @min-[24rem]:grid-cols-2 @min-[40rem]:grid-cols-3">
            {NET_A_ARCS.map((a, i) => (
              <MatrixInput key={i} label={`Length of arc (${a[0]},${a[1]})`} value={[[lengths[i]]]} min={neg ? NEG_MIN : 0} max={20} onChange={(m) => edit(i, m[0][0])} message={`Lengths must be between ${neg ? NEG_MIN : 0} and 20.`} />
            ))}
          </div>
        </div>
      </div>
      <Lines>
        <p>Iterations done: <strong>{kk}</strong></p>
        <p>
          LIST = {'{'}
          {s.list.length ? s.list.map((v) => `${v} (${s.d[v - 1]})`).join(', ') : ''}
          {'}'}
        </p>
        <p>Selected node: <strong>{s.selected ?? '–'}</strong>{s.selected ? ` (label ${s.d[s.selected - 1]}) became permanent` : ''}</p>
        <p>
          Arcs scanned:{' '}
          {s.scans.length === 0
            ? kk === 0 ? 'none yet' : 'none (no outgoing arcs)'
            : s.scans.map((sc) => `(${sc.from},${sc.to}): ${sc.cand}${sc.old === null ? ' < ∞' : sc.cand < sc.old ? ` < ${sc.old}` : ` ≥ ${sc.old}`} → ${sc.violation ? 'permanent, not changed' : sc.improved ? 'label updated' : 'no change'}`).join('; ')}
        </p>
        {s.tie ? <p className="text-ink-muted">Tie: nodes {s.tie.a} and {s.tie.b} both have label {s.tie.label}; either order gives the same final labels</p> : null}
        {s.violation ? <p className="font-semibold text-accent">A permanent label changed: Dijkstra's assumption is violated</p> : null}
        {finished && path7 ? <p className="font-semibold">Shortest path to node 7: {path7.join(', ')} (length {s.d[6]}); shortest path tree length {treeLength(s.pred, lengths)}</p> : null}
        {unreached.map((j) => (
          <p key={j} className="font-semibold text-accent">Node {j} cannot be reached from node 1</p>
        ))}
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch08Visual({ id }: { id: string }) {
  switch (id) {
    case 'f8-1':
      return <F81 />
    case 'f8-2':
      return <F82 />
    case 'i8-2':
      return <I82 />
    case 'f8-3':
      return <F83 />
    case 'f8-4':
      return <F84 />
    case 'i8-1':
      return <I81 />
    default:
      return null
  }
}
