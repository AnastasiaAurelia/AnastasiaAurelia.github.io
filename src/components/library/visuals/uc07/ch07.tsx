import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, ResetButton, SliderField, Toggle, useContainerWidth } from '@/components/long-form/chart-kit'
import { ActionButton, ButtonRow, Dot, LegendItem, MatrixInput, Plane, PlaneText, Poly, type Vec2 } from '@/components/library/viz-kit'
import { BBTree, EnumerationTree, Split, SquareMark, StatusLegend } from './bb-parts'
import { CLine, Fig, HatchPoly, LegendList, Lines, Panel, SDot } from './shared'
import { PanelGrid } from '../uc02/shared'
import {
  ENUMERATION_NODES,
  F72,
  F73,
  F74_BARS,
  G_AXES,
  G_BASE,
  G_HULL,
  G_INTEGER_POINTS,
  G_LP_REGION,
  K_INTEGER_OPTIMUM,
  K_ROUNDED_BOUND,
  KNAP_DEFAULT,
  MAX_CUTS,
  analyseG,
  bbBounds,
  bbInit,
  bbRun,
  bbStep,
  cutText,
  decStr,
  frBoth,
  frStr,
  gomoryCut,
  integerObjective,
  isDone,
  lastAction,
  objValue,
  polygonOf,
  ratioOrder,
  selectNode,
  slackText,
  solvedPositions,
  vecStr,
  type CutG,
  type NodeLp,
  type SelectRule,
  type StartRule,
} from './math-ch07'
import { tint } from './tint'

/* ───────────────────────── f7-1 ───────────────────────── */

const F71_NOTES: { id: number; text: string }[] = [
  { id: 1, text: 'z = 60, x = (0, 0, 1, 5/6): branch on x4' },
  { id: 2, text: 'z = 55, x = (5/7, 0, 1, 0): branch on x1' },
  { id: 3, text: 'z = 59, x = (0, 0, 7/8, 1): branch on x3' },
  { id: 4, text: 'z = 49, x = (0, 1, 1, 0): integral, incumbent 49' },
  { id: 5, text: 'z = 51, x = (1, 0, 3/4, 0): branch on x3' },
  { id: 6, text: 'z = 45, x = (1, 0, 0, 1): pruned, 45 ≤ 49' },
  { id: 7, text: 'infeasible: weight 14 > 13' },
  { id: 8, text: 'z = 30, x = (1, 1, 0, 0): pruned, 30 ≤ 49' },
  { id: 9, text: 'infeasible: weight 15 > 13' },
]

function F71() {
  const s = useMemo(() => bbRun(bbInit(KNAP_DEFAULT, 'fifo')), [])
  const solved = solvedPositions(s.nodes).length
  return (
    <Fig
      id="f7-1"
      number="7.1"
      title="Branch and bound solved 9 of the 31 nodes of the studio problem's enumeration tree."
      note="Each circle is a subproblem IP(j), labelled with the value of its LP relaxation. Coloured nodes were solved; grey nodes were never created because a bound, an infeasibility or an integral solution closed their ancestor. The optimum, projects 2 and 3 worth 49, is the incumbent found at node 4."
    >
      <Split>
        <div className="min-w-0">
          <p className="label-mono mb-2 text-ink-muted">Branch-and-bound tree (creation order, x = 0 child first)</p>
          <BBTree nodes={s.nodes} label="Branch-and-bound tree of the studio problem: node 1 (z = 60) branches on x4; node 2 (z = 55) branches on x1; node 3 (z = 59) branches on x3; node 4 is integral with z = 49 and becomes the incumbent; node 5 (z = 51) branches on x3; nodes 6 and 8 are pruned by bound; nodes 7 and 9 are infeasible." />
        </div>
        <div className="min-w-0">
          <p className="label-mono mb-2 text-ink-muted">Full enumeration tree: {ENUMERATION_NODES} nodes</p>
          <EnumerationTree nodes={s.nodes} />
          <p className="mt-2 text-center text-sm font-semibold text-ink" aria-live="polite">
            {solved} of {ENUMERATION_NODES} nodes solved
          </p>
          <p className="text-center text-sm text-ink-muted">{ENUMERATION_NODES - solved} nodes never created (grey)</p>
        </div>
      </Split>
      <StatusLegend />
      <ol className="mt-3 space-y-0.5 text-sm leading-snug text-ink-muted">
        {F71_NOTES.map((n) => (
          <li key={n.id}>
            <span className="font-semibold text-ink">Node {n.id}:</span> {n.text}
          </li>
        ))}
      </ol>
    </Fig>
  )
}

/* ───────────────────────── i7-1 ───────────────────────── */

const RULES: { value: SelectRule; label: string }[] = [
  { value: 'fifo', label: 'Creation order' },
  { value: 'dfs', label: 'Depth-first' },
  { value: 'best', label: 'Best bound' },
]
const STARTS: { value: StartRule; label: string }[] = [
  { value: 'none', label: 'None' },
  { value: 'empty', label: 'Empty knapsack' },
]

function ItemBars({ c, a, x, current }: { c: number[]; a: number[]; x: NodeLp | undefined; current: number | null }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[19rem] border-collapse text-sm">
        <caption className="sr-only">Items with value, weight, ratio and the LP solution of the current node</caption>
        <thead>
          <tr className="text-left text-ink-muted">
            <th scope="col" className="py-1 pr-2 font-normal">Item</th>
            <th scope="col" className="px-2 py-1 font-normal">c</th>
            <th scope="col" className="px-2 py-1 font-normal">a</th>
            <th scope="col" className="px-2 py-1 font-normal">c/a</th>
            <th scope="col" className="py-1 pl-2 font-normal">{current ? `x in node ${current}` : 'x (no LP yet)'}</th>
          </tr>
        </thead>
        <tbody>
          {c.map((cj, j) => {
            const xj = x && x.feasible ? x.x[j] : null
            const frac = xj ? Number(xj.n) / Number(xj.d) : 0
            return (
              <tr key={j} className="border-t border-line">
                <th scope="row" className="py-1 pr-2 text-left font-normal">{j + 1}</th>
                <td className="px-2 py-1 tabular-nums">{cj}</td>
                <td className="px-2 py-1 tabular-nums">{a[j]}</td>
                <td className="px-2 py-1 tabular-nums">{(cj / a[j]).toFixed(2)}</td>
                <td className="py-1 pl-2">
                  <span className="flex items-center gap-2">
                    <span className="relative inline-block h-3 w-20 shrink-0 rounded-[2px] border border-line-strong" aria-hidden="true">
                      <span className="absolute inset-y-0 left-0" style={{ width: `${frac * 100}%`, background: 'var(--lib-c2)' }} />
                    </span>
                    <span className="tabular-nums">{xj ? frStr(xj) : x && !x.feasible ? '—' : ''}</span>
                  </span>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

function IntervalBar({ zI, U, scale }: { zI: number | null; U: number | null; scale: number }) {
  const pct = (v: number) => `${Math.max(0, Math.min(100, (v / scale) * 100))}%`
  return (
    <div>
      <div className="relative h-5 rounded-[2px] border border-line-strong" role="img" aria-label={U === null ? 'No bound yet' : `The optimal value lies between ${zI === null ? 'minus infinity' : decStr({ n: BigInt(Math.round(zI * 100)), d: 100n }, 2)} and ${decStr({ n: BigInt(Math.round(U * 100)), d: 100n }, 2)}`}>
        {U !== null ? (
          <span
            className="absolute inset-y-0"
            style={{ left: zI === null ? 0 : pct(zI), width: zI === null ? pct(U) : `calc(${pct(U)} - ${pct(zI)})`, minWidth: 2, ...tint('lib-c2', zI === null ? 14 : 45) }}
          />
        ) : null}
        {zI !== null ? <span className="absolute inset-y-[-3px] w-[2px] bg-ink" style={{ left: pct(zI) }} /> : null}
        {U !== null ? <span className="absolute inset-y-[-3px] w-[2px]" style={{ left: `calc(${pct(U)} - 2px)`, background: 'var(--lib-c1)' }} /> : null}
      </div>
      <div className="mt-1 flex justify-between text-xs text-ink-muted">
        <span>0</span>
        <span>{U === null ? 'solve the root to see the bound' : `zI ${zI === null ? '= −∞ (none yet)' : `= ${zI}`} · U = ${decStr({ n: BigInt(Math.round(U * 100)), d: 100n }, 2)}`}</span>
        <span>{Math.round(scale)}</span>
      </div>
    </div>
  )
}

function I71() {
  const [data, setData] = useState(KNAP_DEFAULT)
  const [rule, setRule] = useState<SelectRule>('fifo')
  const [rounding, setRounding] = useState(false)
  const [start, setStart] = useState<StartRule>('none')
  const [steps, setSteps] = useState(0)
  const canRound = integerObjective(data)
  const state = useMemo(() => {
    let s = bbInit(data, rule, rounding && canRound, start)
    for (let i = 0; i < steps && !isDone(s); i++) s = bbStep(s)
    return s
  }, [data, rule, rounding, canRound, start, steps])
  const done = isDone(state)
  const b = bbBounds(state)
  const edit = (f: () => void) => {
    f()
    setSteps(0)
  }
  const reset = () => {
    setData(KNAP_DEFAULT)
    setRule('fifo')
    setRounding(false)
    setStart('none')
    setSteps(0)
  }
  const current = state.last ? state.nodes.find((n) => n.id === state.last)! : null
  const next = selectNode(state)
  const zNum = (v: { n: bigint; d: bigint } | null) => (v === null ? null : Number(v.n) / Number(v.d))
  const root = state.nodes[0].lp
  const scale = Math.max(1, Math.ceil(zNum(root?.z ?? null) ?? data.c.reduce((s, v) => s + v, 0)))
  const solvedAtRoot = done && state.nodes.length === 1
  const order = ratioOrder(data)
  return (
    <Fig
      id="i7-1"
      number="7.2"
      kind="Interactive"
      title="Step through branch and bound on a four-item knapsack."
      note="Each click solves one LP relaxation. Coloured nodes are finished; outlined nodes are still active. The bar at the top shows the interval in which the optimal value must lie; branch and bound stops when it shrinks to a point."
    >
      <IntervalBar zI={zNum(b.zI)} U={zNum(b.U)} scale={scale} />
      <div className="mt-4">
        <Split>
          <div className="min-w-0">
            <BBTree nodes={state.nodes} current={state.last || undefined} label={`Branch-and-bound tree after ${state.lps} LPs solved: ${state.nodes.length} nodes, ${state.nodes.filter((n) => n.status === 'active').length} still active`} />
            <StatusLegend withActive />
          </div>
          <div className="min-w-0">
            <ItemBars c={data.c} a={data.a} x={current?.lp} current={current ? current.id : null} />
            <p className="mt-2 text-xs leading-snug text-ink-muted">Ties in the ratios c/a are broken by the smaller item index. Items are filled in the order {order.map((j) => j + 1).join(', ')}.</p>
          </div>
        </Split>
      </div>
      <div className="mt-6 space-y-5">
        <div className="flex flex-wrap gap-x-8 gap-y-3">
          <MatrixInput label="Values c" value={[data.c]} min={0} max={99} onChange={(m) => edit(() => setData({ ...data, c: m[0] }))} message="Values must be between 0 and 99." />
          <MatrixInput label="Weights a" value={[data.a]} min={1} max={30} onChange={(m) => edit(() => setData({ ...data, a: m[0] }))} message="Weights must be between 1 and 30." />
        </div>
        <ControlGrid max={2}>
          <SliderField label="Capacity b" value={data.b} min={0} max={60} step={1} unit="units" onChange={(v) => edit(() => setData({ ...data, b: v }))} format={(v) => String(Math.round(v))} />
        </ControlGrid>
        <div className="flex flex-wrap items-start gap-x-6 gap-y-3">
          <div>
            <p className="label-mono mb-1 text-ink-muted">Node selection</p>
            <Toggle label="Node selection" value={rule} options={RULES} onChange={(v) => edit(() => setRule(v as SelectRule))} />
          </div>
          <div>
            <p className="label-mono mb-1 text-ink-muted">Rounding (integer objective)</p>
            {canRound ? (
              <Toggle label="Rounding" value={rounding ? 'on' : 'off'} options={[{ value: 'off', label: 'Off' }, { value: 'on', label: 'On' }]} onChange={(v) => edit(() => setRounding(v === 'on'))} />
            ) : (
              <p className="text-sm text-accent">rounding needs integer values</p>
            )}
          </div>
          <div>
            <p className="label-mono mb-1 text-ink-muted">Starting incumbent</p>
            <Toggle label="Starting incumbent" value={start} options={STARTS} onChange={(v) => edit(() => setStart(v as StartRule))} />
          </div>
        </div>
        <ButtonRow label="Run controls">
          <ActionButton onClick={() => setSteps(steps + 1)} disabled={done}>{done ? 'Finished' : 'Step'}</ActionButton>
          <ActionButton onClick={() => setSteps(1024)} disabled={done}>Run to end</ActionButton>
          <ResetButton onClick={reset} />
        </ButtonRow>
      </div>
      <Lines>
        <p>
          Problem: maximise {data.c.map((v, j) => `${v}x${j + 1}`).join(' + ')} subject to {data.a.map((v, j) => `${v}x${j + 1}`).join(' + ')} ≤ <strong>{data.b}</strong>, x binary
        </p>
        <p>LPs solved: <strong>{state.lps}</strong></p>
        <p>{state.zI === null ? 'Incumbent: none' : <>Incumbent: zI = <strong>{frStr(state.zI)}</strong> at x = {vecStr(state.xI!)}</>}</p>
        <p>Best bound U = <strong>{b.U ? frBoth(b.U) : '—'}</strong></p>
        <p>Gap U − zI = <strong>{b.gap ? decStr(b.gap, 2) : b.U ? 'infinite' : '—'}</strong></p>
        <p className="text-ink-muted">{lastAction(state)}</p>
        {next && !done ? <p className="text-ink-muted">Next node to solve: {next.id}.</p> : null}
        {solvedAtRoot ? <p className="font-semibold">Solved at the root: the LP relaxation is already integral.</p> : done && state.lps > 0 ? <p className="font-semibold">Finished: the gap is closed, the incumbent is optimal.</p> : null}
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── plane helpers for problem (G) ───────────────────────── */

const GPlane = ({ label, children, maxHeight = 380 }: { label: string; children: ReactNode; maxHeight?: number }) => (
  <Plane x={G_AXES.x} y={G_AXES.y} tickStep={1} maxHeight={maxHeight} axisLabels={['x1', 'x2']} label={label}>
    {children}
  </Plane>
)

function IntegerDots({ r = 3.5 }: { r?: number }) {
  return (
    <>
      {G_INTEGER_POINTS.map((p) => (
        <Dot key={p.join()} at={p} className="fill-ink" r={r} />
      ))}
    </>
  )
}

function Outline({ pts, dash = true }: { pts: Vec2[]; dash?: boolean }) {
  return <Poly pts={pts} series="lib-ink" opacity={0} width={1.25} dashed={dash} />
}

/** Label at a data point (two short lines) in the accent colour. */
function OptLabel({ at, lines, anchor = 'start', offset = [10, -6] }: { at: Vec2; lines: string[]; anchor?: 'start' | 'end' | 'middle'; offset?: Vec2 }) {
  return (
    <>
      {lines.map((t, i) => (
        <PlaneText key={t} at={at} anchor={anchor} offset={[offset[0], offset[1] + i * 14]} className="fill-ink text-[12px] font-semibold">
          {t}
        </PlaneText>
      ))}
    </>
  )
}

/* ───────────────────────── f7-2 ───────────────────────── */

function F72Fig() {
  return (
    <Fig
      id="f7-2"
      number="7.3"
      title="Branching on a fractional variable removes a slab that contains no integer point."
      note="Each panel shows the feasible region of the LP relaxations at one stage of the search. Branching never removes an integer point: the hatched strips contain none. The optimum (2, 2) with value 10 is found at node 3."
    >
      <PanelGrid cols={3}>
        <Panel title="A. LP(1): the root" footer="Optimum (9/5, 14/5) with z = 11. The dashed line is 3x1 + 2x2 = 11.">
          <GPlane label="Panel A: the LP region of problem G with corners (0, 0), (2.5, 0), (1.8, 2.8), (0, 4), the twelve integer points, the optimum (1.8, 2.8) with value 11 and the dashed objective line 3x1 + 2x2 = 11">
            <Poly pts={G_LP_REGION} series="lib-c1" opacity={0.14} width={1.5} />
            <CLine p={[1.8, 2.8]} d={[2, -3]} dash="6 4" width={1.5} />
            <IntegerDots />
            <SquareMark at={F72.lp1.opt} />
            <OptLabel at={F72.lp1.opt} lines={['(1.8, 2.8)', 'z = 11']} />
          </GPlane>
        </Panel>
        <Panel title="B. Branch on x1: x1 ≤ 1 or x1 ≥ 2" footer="Node 2: (1, 10/3), z = 29/3. Node 3: (2, 2), z = 10. The strip 1 < x1 < 2 is removed.">
          <GPlane label="Panel B: node 2 is the part of the LP region with x1 at most 1 (corners (0, 0), (1, 0), (1, 10/3), (0, 4)) with optimum (1, 10/3) and value 29/3; node 3 is the triangle (2, 0), (2.5, 0), (2, 2) with optimum (2, 2) and value 10; the strip between x1 = 1 and x1 = 2 is hatched as removed">
            <Outline pts={G_LP_REGION} />
            <Poly pts={F72.node2.region} series="lib-c1" opacity={0.3} width={1.5} />
            <Poly pts={F72.node3.region} series="lib-c2" opacity={0.4} width={1.5} />
            <HatchPoly pts={F72.strip1} series="lib-c3" />
            <IntegerDots />
            <SquareMark at={F72.node2.opt} />
            <OptLabel at={F72.node2.opt} lines={['node 2: (1, 3.33)', 'z = 29/3']} offset={[10, -22]} />
            <SquareMark at={F72.node3.opt} />
            <OptLabel at={F72.node3.opt} lines={['node 3: (2, 2)', 'z = 10']} offset={[10, 8]} />
          </GPlane>
        </Panel>
        <Panel title="C. Node 2 branches on x2: x2 ≤ 3 or x2 ≥ 4" footer="Node 4: (1, 3), z = 9. Node 5: the point (0, 4), z = 8. The strip 3 < x2 < 4 inside x1 ≤ 1 is removed.">
          <GPlane label="Panel C: node 4 is the rectangle x1 at most 1, x2 at most 3 with optimum (1, 3) and value 9; node 5 is the single point (0, 4) with value 8; the strip 3 < x2 < 4 inside x1 at most 1 is hatched as removed">
            <Outline pts={G_LP_REGION} />
            <Outline pts={F72.node2.region} dash={false} />
            <Poly pts={F72.node4.region} series="lib-c1" opacity={0.3} width={1.5} />
            <HatchPoly pts={F72.strip2} series="lib-c3" />
            <IntegerDots />
            <SquareMark at={F72.node4.opt} />
            <OptLabel at={F72.node4.opt} lines={['node 4: (1, 3)', 'z = 9']} offset={[10, 18]} />
            <SDot at={F72.node5.point} series="lib-c2" r={7} />
            <OptLabel at={F72.node5.point} lines={['node 5: (0, 4)', 'z = 8']} offset={[12, 0]} />
          </GPlane>
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">node 2 / node 4 region (x1 ≤ 1 / x1 ≤ 1 and x2 ≤ 3)</LegendItem>
        <LegendItem series="lib-c2">node 3 / node 5 region (x1 ≥ 2 / the point (0, 4))</LegendItem>
        <LegendItem series="lib-c3">hatched: the removed strip, which holds no integer point</LegendItem>
        <li>Black dots: the twelve integer points. Red open squares: the LP optima. Dashed grey outline: the original LP region.</li>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f7-3 ───────────────────────── */

function F73Fig() {
  return (
    <Fig
      id="f7-3"
      number="7.4"
      title="Valid inequalities shrink the LP region of (G) to the convex hull of its integer points."
      note="The pale region is the LP relaxation, the dark region the convex hull of the twelve integer points. The two valid inequalities remove the hatched pieces; Gomory cuts (dotted) are valid too but weaker. Maximizing 3x1 + 2x2 over the hull gives the integer optimum (2, 2)."
    >
      <GPlane
        maxHeight={460}
        label="The LP region of problem G (pale) with its convex hull (dark, corners (0, 0), (2, 0), (2, 2), (0, 4)); the valid inequalities x1 at most 2 and x1 + x2 at most 4 remove two hatched triangles; the dotted Gomory cuts 2x1 + x2 at most 6 and x1 + x2 at most 13/3 are weaker; the LP optimum (1.8, 2.8) is cut off and the hull optimum is (2, 2) with value 10"
      >
        <Poly pts={G_LP_REGION} series="lib-c1" opacity={0.12} width={1.25} />
        <Poly pts={G_HULL} series="lib-c2" opacity={0.32} width={2.5} />
        <HatchPoly pts={F73.removedByX1} series="lib-c3" />
        <HatchPoly pts={F73.removedBySum} series="lib-c3" />
        <CLine p={[2, 0]} d={[0, 1]} series="lib-c4" width={2} label="x1 ≤ 2" labelAt={0.92} labelOffset={[7, 2]} />
        <CLine p={[0, 4]} d={[1, -1]} series="lib-c4" width={2} label="x1 + x2 ≤ 4" labelAt={0.9} labelOffset={[0, -9]} labelAnchor="end" />
        <CLine p={F73.gomory[0].p} d={F73.gomory[0].d} dash="2 4" opacity={0.75} width={1.75} label={F73.gomory[0].text} labelAt={0.1} labelOffset={[8, -4]} />
        <CLine p={F73.gomory[1].p} d={F73.gomory[1].d} dash="2 4" opacity={0.75} width={1.75} label={F73.gomory[1].text} labelAt={0.9} labelOffset={[-2, -8]} labelAnchor="end" />
        <CLine p={[2, 2]} d={[2, -3]} dash="6 4" width={1.25} />
        <IntegerDots />
        <SquareMark at={[1.8, 2.8]} />
        <OptLabel at={[1.8, 2.8]} lines={['LP optimum (1.8, 2.8)']} anchor="end" offset={[-10, -12]} />
        <SquareMark at={[2, 2]} filled />
        <OptLabel at={[2, 2]} lines={['hull optimum (2, 2), z = 10']} anchor="start" offset={[11, 22]} />
      </GPlane>
      <LegendList>
        <LegendItem series="lib-c1">pale region: the LP relaxation</LegendItem>
        <LegendItem series="lib-c2">dark region: the convex hull of the twelve integer points (bold outline)</LegendItem>
        <LegendItem series="lib-c3">hatched: the pieces removed by x1 ≤ 2 and x1 + x2 ≤ 4</LegendItem>
        <LegendItem series="lib-c4">solid lines: the valid inequalities x1 ≤ 2 and x1 + x2 ≤ 4</LegendItem>
        <li>Dotted grey lines: the Gomory cuts 2x1 + x2 ≤ 6 and x1 + x2 ≤ 13/3. Dashed line: 3x1 + 2x2 = 10 through (2, 2).</li>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f7-4 ───────────────────────── */

function F74Fig() {
  const [ref, width] = useContainerWidth(480)
  const W = Math.max(300, width)
  const H = 300
  const pad = { l: 44, r: 12, t: 22, b: 52 }
  const lo = 43
  const hi = 47.5
  const innerW = W - pad.l - pad.r
  const innerH = H - pad.t - pad.b
  const y = (v: number) => pad.t + (1 - (v - lo) / (hi - lo)) * innerH
  const slot = innerW / F74_BARS.length
  const bw = Math.min(64, slot * 0.62)
  const cx = (i: number) => pad.l + slot * (i + 0.5)
  const ticks = [43, 44, 45, 46, 47]
  const halo = { paintOrder: 'stroke', stroke: 'var(--color-paper)', strokeWidth: 4, strokeLinejoin: 'round' } as const
  return (
    <Fig
      id="f7-4"
      number="7.5"
      title="Cover inequalities lower the LP bound of the knapsack (K), but not all the way to the integer optimum."
      note="Each bar is the optimal value of an LP relaxation of (K) with the listed inequalities added. LP(2), with a single extended cover inequality, is tighter than LP(1) with four minimal cover inequalities. The remaining gap (46 versus 44) is left to branch and bound."
    >
      <div ref={ref} className="w-full min-w-0">
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Bar chart of LP optimal values for the knapsack K: 46.83 for the plain LP, 46.6 with one cover inequality, 46.5 with two, 46.5 for LP(1) with four triples, and 46.25 for LP(2) with one extended cover; horizontal lines mark the integer optimum 44 and the rounded bound 46; the vertical axis starts at 43" className="lib-viz block max-w-full select-none">
          <g className="stroke-line" strokeWidth={1}>
            {ticks.map((t) => (
              <line key={t} x1={pad.l} x2={W - pad.r} y1={y(t)} y2={y(t)} />
            ))}
          </g>
          <g className="fill-ink-muted text-[11px]">
            {ticks.map((t) => (
              <text key={t} data-tick x={pad.l - 6} y={y(t) + 4} textAnchor="end">{t}</text>
            ))}
          </g>
          {F74_BARS.map((b, i) => {
            const v = Number(b.value.n) / Number(b.value.d)
            return (
              <g key={b.key}>
                <title>{`${b.key}: ${b.text}, ${b.valueText} = ${v.toFixed(2)}`}</title>
                <rect x={cx(i) - bw / 2} y={y(v)} width={bw} height={y(lo) - y(v)} style={{ fill: `var(--${b.series})`, fillOpacity: 0.85 }} />
                <text x={cx(i)} y={y(v) - 20} textAnchor="middle" fontSize={12} className="fill-ink font-semibold" {...halo}>{b.valueText}</text>
                <text x={cx(i)} y={y(v) - 6} textAnchor="middle" fontSize={11} className="fill-ink-muted" {...halo}>{v.toFixed(2)}</text>
                <text x={cx(i)} y={H - pad.b + 16} textAnchor="middle" fontSize={11} className="fill-ink">{b.key}</text>
              </g>
            )
          })}
          <line x1={pad.l} x2={W - pad.r} y1={y(K_INTEGER_OPTIMUM)} y2={y(K_INTEGER_OPTIMUM)} style={{ stroke: 'var(--lib-c4)' }} strokeWidth={2.25} />
          <text x={W - pad.r - 2} y={y(K_INTEGER_OPTIMUM) - 6} textAnchor="end" fontSize={12} className="font-semibold" style={{ fill: 'var(--lib-c4)' }} {...halo}>integer optimum 44</text>
          <line x1={pad.l} x2={W - pad.r} y1={y(K_ROUNDED_BOUND)} y2={y(K_ROUNDED_BOUND)} className="stroke-ink" strokeWidth={1.5} strokeDasharray="6 4" />
          <text x={W - pad.r - 2} y={y(K_ROUNDED_BOUND) + 14} textAnchor="end" fontSize={12} className="fill-ink font-semibold" {...halo}>rounded bound 46</text>
          {/* axis break: the vertical axis starts at 43, not 0 */}
          <line x1={pad.l} x2={pad.l} y1={pad.t} y2={y(lo)} className="stroke-ink-muted" strokeWidth={1.25} />
          <path d={`M${pad.l - 7},${y(lo) - 6} l7,-4 M${pad.l - 7},${y(lo) - 1} l7,-4`} className="stroke-ink-muted" strokeWidth={1.5} fill="none" />
          <text x={pad.l - 6} y={pad.t - 8} textAnchor="start" fontSize={11} className="fill-ink-muted">LP value (axis starts at 43)</text>
        </svg>
      </div>
      <LegendList>
        <li>Problem (K): maximize 24x1 + 20x2 + 17x3 + 13x4 + 9x5 + 6x6 subject to 8x1 + 7x2 + 6x3 + 5x4 + 4x5 + 3x6 ≤ 16, x binary.</li>
        {F74_BARS.map((b) => (
          <LegendItem key={b.key} series={b.series}>
            <span className="font-semibold text-ink">{b.key}</span>: {b.text}
          </LegendItem>
        ))}
        <LegendItem series="lib-c4">solid line: integer optimum 44. Dashed line: floor(46.25) = 46.</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i7-2 ───────────────────────── */

function CutLines({ cuts }: { cuts: CutG[] }) {
  return (
    <>
      {cuts.map((c, i) => {
        const a1 = Number(c.con.a1.n) / Number(c.con.a1.d)
        const a2 = Number(c.con.a2.n) / Number(c.con.a2.d)
        const b = Number(c.con.b.n) / Number(c.con.b.d)
        const p: Vec2 = a2 !== 0 ? [0, b / a2] : [b / a1, 0]
        return <CLine key={i} p={p} d={[a2, -a1]} series="lib-c3" width={2} label={String(i + 1)} labelAt={0.1 + ((i * 0.17) % 0.8)} labelOffset={[0, -7]} labelAnchor="middle" />
      })}
    </>
  )
}

function I72() {
  const [cuts, setCuts] = useState<CutG[]>([])
  const [round, setRound] = useState(false)
  const [hull, setHull] = useState(false)
  const cons = useMemo(() => [...G_BASE, ...cuts.map((c) => c.con)], [cuts])
  const an = useMemo(() => analyseG(cons), [cons])
  const poly = useMemo(() => polygonOf(an.vertices), [an])
  const x: Vec2 = [Number(an.x[0].n) / Number(an.x[0].d), Number(an.x[1].n) / Number(an.x[1].d)]
  const last = cuts[cuts.length - 1]
  const atLimit = cuts.length >= MAX_CUTS
  const rowCuts = useMemo(() => an.rows.map((_, i) => gomoryCut(cons, i, round)), [an, cons, round])
  const addCut = (i: number) => {
    const c = rowCuts[i]
    if (c && !atLimit && !an.integral) setCuts([...cuts, c])
  }
  const reset = () => {
    setCuts([])
    setRound(false)
    setHull(false)
  }
  const names = [...an.nonbasic]
  return (
    <Fig
      id="i7-2"
      number="7.6"
      kind="Interactive"
      title="Add Gomory cuts to problem (G) and watch the LP optimum move."
      note="The coloured region is the LP relaxation after the cuts added so far; the dots are the twelve integer points, which no cut ever removes. Each cut is read from a fractional row of the current optimal tableau."
    >
      <Split>
        <div className="min-w-0">
          <GPlane
            maxHeight={440}
            label={`LP region of problem G after ${cuts.length} cut${cuts.length === 1 ? '' : 's'}: optimum (${frStr(an.x[0])}, ${frStr(an.x[1])}) with value ${frStr(an.z)}; the twelve integer points are shown`}
          >
            <Poly pts={poly} series="lib-c1" opacity={0.22} width={2} />
            {hull ? <Poly pts={G_HULL} series="lib-c2" opacity={0} width={2.25} dashed /> : null}
            <CutLines cuts={cuts} />
            <CLine p={x} d={[2, -3]} dash="6 4" width={1.25} />
            <IntegerDots />
            <SquareMark at={x} />
          </GPlane>
        </div>
        <div className="min-w-0">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[17rem] border-collapse text-sm">
              <caption className="mb-1 text-left text-xs text-ink-muted">Optimal tableau (exact). Highlighted rows have a fractional right-hand side.</caption>
              <thead>
                <tr className="text-ink-muted">
                  <th scope="col" className="py-1 pr-2 text-left font-normal">Basic</th>
                  {names.map((n) => (
                    <th key={n} scope="col" className="px-2 py-1 text-right font-normal">{n}</th>
                  ))}
                  <th scope="col" className="py-1 pl-2 text-right font-normal">RHS</th>
                </tr>
              </thead>
              <tbody>
                {an.rows.map((r) => (
                  <tr key={r.basic} className="border-t border-line" style={r.fractional ? tint('lib-c3', 22) : undefined}>
                    <th scope="row" className="py-1 pr-2 text-left font-normal">{r.basic}</th>
                    {r.coef.map((c, j) => (
                      <td key={j} className="px-2 py-1 text-right tabular-nums">{frStr(c)}</td>
                    ))}
                    <td className="py-1 pl-2 text-right tabular-nums font-semibold">{frStr(r.rhs)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Split>
      <div className="mt-5 space-y-4">
        <ButtonRow label="Cuts">
          {an.rows.map((r, i) => {
            const ok = rowCuts[i] !== null && !atLimit && !an.integral
            return (
              <span key={r.basic} title={r.fractional ? undefined : 'RHS is integer: no cut'}>
                <ActionButton onClick={() => addCut(i)} disabled={!ok}>{`Cut from row ${i + 1} (${r.basic})`}</ActionButton>
              </span>
            )
          })}
          <ActionButton onClick={() => setCuts(cuts.slice(0, -1))} disabled={cuts.length === 0}>Undo last cut</ActionButton>
          <ResetButton onClick={reset} />
        </ButtonRow>
        <div className="flex flex-wrap gap-x-6 gap-y-3">
          <div>
            <p className="label-mono mb-1 text-ink-muted">Round the cut in x-space</p>
            <Toggle label="Round the cut in x-space" value={round ? 'on' : 'off'} options={[{ value: 'off', label: 'Off' }, { value: 'on', label: 'On' }]} onChange={(v) => setRound(v === 'on')} />
          </div>
          <div>
            <p className="label-mono mb-1 text-ink-muted">Show convex hull</p>
            <Toggle label="Show convex hull" value={hull ? 'on' : 'off'} options={[{ value: 'off', label: 'Off' }, { value: 'on', label: 'On' }]} onChange={(v) => setHull(v === 'on')} />
          </div>
        </div>
        {an.rows.some((r) => !r.fractional) && !an.integral ? (
          <p className="text-xs text-ink-muted">Rows whose right-hand side is an integer have a disabled button: RHS is integer, no cut.</p>
        ) : null}
      </div>
      <Lines>
        <p>
          LP optimum: (x1, x2) = (<strong>{frStr(an.x[0])}</strong>, <strong>{frStr(an.x[1])}</strong>) = ({decStr(an.x[0], 3)}, {decStr(an.x[1], 3)})
        </p>
        <p>
          z_LP = <strong>{frBoth(an.z, 3)}</strong>; rounded bound floor(z_LP) = <strong>{frStr(an.zFloor)}</strong>
        </p>
        <p>Cuts added: <strong>{cuts.length}</strong></p>
        {last ? (
          <>
            <p className="text-ink-muted">Last cut, from the row of {last.from}{last.rounded ? ' (rounded)' : ''}: {slackText(last)}</p>
            <p className="text-ink-muted">In x-space: {cutText(last)}</p>
          </>
        ) : (
          <p className="text-ink-muted">No cuts yet. Pick a highlighted tableau row.</p>
        )}
        {an.integral ? <p className="font-semibold">LP optimum is integral: it solves the integer program (z = {frStr(an.z)}).</p> : null}
        {an.alternatives ? <p className="text-ink-muted">alternative optima exist; showing the lexicographically smallest vertex.</p> : null}
        {atLimit ? <p className="text-accent">cut limit reached; pure cutting planes can need many rounds</p> : null}
        <p className="text-ink-muted">Objective at the integer optimum (2, 2): {objValue(2, 2)}.</p>
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch07Visual({ id }: { id: string }) {
  switch (id) {
    case 'f7-1':
      return <F71 />
    case 'i7-1':
      return <I71 />
    case 'f7-2':
      return <F72Fig />
    case 'f7-3':
      return <F73Fig />
    case 'f7-4':
      return <F74Fig />
    case 'i7-2':
      return <I72 />
    default:
      return null
  }
}
