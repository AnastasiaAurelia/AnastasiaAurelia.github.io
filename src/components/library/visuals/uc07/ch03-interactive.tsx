import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Toggle } from '@/components/long-form/chart-kit'
import { ActionButton, Arrow, ButtonRow, LegendItem, Plane, Poly, PolyLine, StrictSliderField, fmtTrim, type Vec2 } from '@/components/library/viz-kit'
import { frText, toNumber } from '../uc04/fraction'
import { CLine, Fig, LegendList, Lines, SDot } from './shared'
import { tint } from './tint'
import { TableauView } from './tableau-view'
import {
  applyPivot,
  chooseEntering,
  coefFr,
  cycleTableau,
  nextPoint,
  pStatus,
  pStatusText,
  pTableau,
  pPoint,
  pointNum,
  positiveColumns,
  ratioTest,
  repeatedBasisIndex,
  sameBasis,
  zValue,
  type PivotRecord,
  type Rule,
  type Tableau,
} from './math-ch03'
import { P_CORNERS } from './math-ch02'

const minus = (s: string) => s.replace(/-/g, '−')

/* ───────────────────────── i3-1 ───────────────────────── */

type EnterRule = 'largest' | 'smallest' | 'manual'

interface RunState {
  steps: { tableau: Tableau; rec?: PivotRecord }[]
  pending: number | null
  msg: string
}

const startRun = (c1: number, c2: number): RunState => ({ steps: [{ tableau: pTableau(coefFr(c1), coefFr(c2)) }], pending: null, msg: '' })

export function I31() {
  const [c1, setC1] = useState(2)
  const [c2, setC2] = useState(3)
  const [rule, setRule] = useState<EnterRule>('largest')
  const [run, setRun] = useState<RunState>(() => startRun(2, 3))
  const cur = run.steps[run.steps.length - 1].tableau
  const pivots = run.steps.length - 1
  const status = useMemo(() => pStatus(cur, pivots, coefFr(c1), coefFr(c2)), [cur, pivots, c1, c2])
  const rt = useMemo(() => (run.pending === null ? null : ratioTest(cur, run.pending)), [cur, run.pending])
  const optimal = positiveColumns(cur).length === 0
  const [px, py] = pPoint(cur)
  const z = zValue(cur)
  const path: Vec2[] = run.steps.map((s) => pointNum(s.tableau))
  const here = path[path.length - 1]
  const nxt = run.pending === null ? null : nextPoint(cur, run.pending)

  const setC = (which: 1 | 2, v: number) => {
    const n1 = which === 1 ? v : c1
    const n2 = which === 2 ? v : c2
    if (which === 1) setC1(v)
    else setC2(v)
    setRun(startRun(n1, n2))
  }
  const step = () => {
    if (optimal) return
    if (run.pending === null) {
      if (rule === 'manual') {
        setRun({ ...run, msg: 'Click a column header to choose the entering variable' })
        return
      }
      setRun({ ...run, pending: chooseEntering(cur, rule), msg: '' })
      return
    }
    const r = applyPivot(cur, run.pending, pivots + 1)
    if (!r) {
      setRun({ ...run, msg: 'No row limits this column: the step is unbounded' })
      return
    }
    setRun({ steps: [...run.steps, { tableau: r.next, rec: r.rec }], pending: null, msg: '' })
  }
  const back = () => {
    if (run.pending !== null) setRun({ ...run, pending: null, msg: '' })
    else if (run.steps.length > 1) setRun({ steps: run.steps.slice(0, -1), pending: null, msg: '' })
  }
  const pick = (j: number) => {
    if (!positiveColumns(cur).includes(j)) {
      setRun({ ...run, pending: null, msg: 'This column cannot enter: its reduced cost is not positive' })
      return
    }
    setRun({ ...run, pending: j, msg: '' })
  }
  const reset = () => {
    setC1(2)
    setC2(3)
    setRule('largest')
    setRun(startRun(2, 3))
  }
  const changeRule = (v: string) => {
    setRule(v as EnterRule)
    setRun({ ...run, pending: null, msg: '' })
  }
  const ratioText = rt ? rt.rows.map((r) => `${r.basicName}: ${frText(r.ratio)}`).join(', ') : ''
  const hasObjective = c1 !== 0 || c2 !== 0
  const level = hasObjective ? ({ p: here, d: [-c2, c1] } as const) : null

  return (
    <Fig
      id="i3-1"
      number="3.3"
      kind="Interactive"
      title="Run the simplex method on (P): choose the objective and the entering rule, and watch the tableau and the corner move together."
      note="Left, the feasible region of (P) and the corners visited so far; right, the current tableau. The entering column picks an edge; the minimum ratio decides where it ends; the method stops when no reduced cost is positive."
    >
      <Plane x={[0, 6]} y={[0, 5]} tickStep={1} maxHeight={460} axisLabels={['x', 'y']} label={`Feasible polygon of (P) with the visited corners ${path.map((p) => `(${fmtTrim(p[0], 2)}, ${fmtTrim(p[1], 2)})`).join(', ')}; current point (${frText(px)}, ${frText(py)}), z = ${frText(z)}`}>
        <Poly pts={P_CORNERS} series="lib-c1" opacity={0.2} width={1.5} />
        {level ? <CLine p={level.p as Vec2} d={level.d as unknown as Vec2} series="lib-c4" dash="6 5" width={1.75} /> : null}
        {path.slice(0, -1).map((a, i) => (
          <Arrow key={i} from={a} to={path[i + 1]} series="lib-c2" width={2.5} />
        ))}
        {path.slice(0, -1).map((p, i) => (
          <SDot key={`d${i}`} at={p} series="lib-c2" r={4} />
        ))}
        {nxt ? <PolyLine pts={[here, nxt]} series="lib-c3" width={5} /> : null}
        <SDot at={here} series="lib-c4" r={8} />
      </Plane>

      <div className="mt-6 space-y-6">
        <ControlGrid max={2}>
          <StrictSliderField name="c1" label="c1 (coefficient of x)" value={c1} min={-3} max={5} step={0.5} onChange={(v) => setC(1, v)} format={(v) => fmtTrim(v, 1)} />
          <StrictSliderField name="c2" label="c2 (coefficient of y)" value={c2} min={-3} max={5} step={0.5} onChange={(v) => setC(2, v)} format={(v) => fmtTrim(v, 1)} />
        </ControlGrid>
        <div className="space-y-2">
          <p className="text-sm text-ink">Entering rule</p>
          <Toggle label="Entering rule" value={rule} onChange={changeRule} options={[{ value: 'largest', label: 'largest coefficient' }, { value: 'smallest', label: 'smallest index' }, { value: 'manual', label: 'manual (click a column)' }]} />
        </div>
      </div>
      <ButtonRow label="Run controls">
        <ActionButton onClick={step} disabled={optimal}>
          Step
        </ActionButton>
        <ActionButton onClick={back} disabled={pivots === 0 && run.pending === null}>
          Back
        </ActionButton>
        <ResetButton onClick={reset} />
      </ButtonRow>

      <div className="mt-6">
        <TableauView t={cur} enter={run.pending} ratio={rt} onPickColumn={rule === 'manual' && !optimal ? pick : undefined} label="Current simplex tableau of (P): z-row first, then one row per basic variable, with exact fractions" />
      </div>

      <Lines>
        <p>Basis: {'{'}{cur.basis.map((b) => cur.names[b]).join(', ')}{'}'}</p>
        <p>Point (x, y) = ({frText(px)}, {frText(py)})</p>
        <p>z = <strong>{frText(z)}</strong></p>
        <p>Pivots so far: {pivots}</p>
        <p>
          {run.pending === null
            ? `Entering: ${optimal ? 'none' : 'not chosen yet'}`
            : `Entering: ${cur.names[run.pending]}, ratios: ${ratioText || 'none (no positive entry)'}, leaving: ${rt?.leaving ? rt.leaving.basicName : 'none'}`}
        </p>
        {rt && rt.tied.length > 1 ? <p>tie: smallest subscript leaves ({rt.tied.map((r) => r.basicName).join(', ')} tie at {rt.delta ? frText(rt.delta) : ''})</p> : null}
        <p className="font-semibold">{minus(pStatusText(status))}</p>
        {run.msg ? <p role="status">{run.msg}</p> : null}
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── i3-2 ───────────────────────── */

type CycleRule = Extract<Rule, 'largest' | 'bland'>

interface CycleRun {
  steps: { tableau: Tableau; rec?: PivotRecord }[]
}
const freshCycle = (): CycleRun => ({ steps: [{ tableau: cycleTableau() }] })
const zNum = (t: Tableau) => toNumber(zValue(t))

/** First repetition: index k of the pivot at which a basis already seen reappears, and the cycle length. */
function cycleInfo(run: CycleRun): { firstK: number; length: number } | null {
  const bases = run.steps.map((s) => s.tableau.basis)
  for (let k = 1; k < bases.length; k++) {
    const i = bases.slice(0, k + 1)
    const idx = repeatedBasisIndex(i)
    if (idx >= 0) return { firstK: k, length: k - idx }
  }
  return null
}

function stepPath(zs: number[]): Vec2[] {
  const pts: Vec2[] = []
  zs.forEach((z, k) => {
    pts.push([k, z])
    if (k < zs.length - 1) pts.push([k + 1, z])
  })
  return pts
}

export function I32() {
  const [rule, setRule] = useState<CycleRule>('largest')
  const [run, setRun] = useState<CycleRun>(freshCycle)
  const [msg, setMsg] = useState('')
  const [saved, setSaved] = useState<Partial<Record<CycleRule, number[]>>>({})
  const cur = run.steps[run.steps.length - 1].tableau
  const k = run.steps.length - 1
  const optimal = positiveColumns(cur).length === 0
  const cyc = useMemo(() => cycleInfo(run), [run])
  const enter = optimal ? null : chooseEntering(cur, rule)
  const rt = useMemo(() => (enter === null ? null : ratioTest(cur, enter)), [cur, enter])
  const last = run.steps[k].rec
  const zs = run.steps.map((s) => zNum(s.tableau))
  const completed = optimal || cyc !== null
  const other: CycleRule = rule === 'largest' ? 'bland' : 'largest'

  const doPivot = (r: CycleRun): CycleRun => {
    const t = r.steps[r.steps.length - 1].tableau
    const e = chooseEntering(t, rule)
    if (e === null) return r
    const p = applyPivot(t, e, r.steps.length)
    return p ? { steps: [...r.steps, { tableau: p.next, rec: p.rec }] } : r
  }
  const step = () => {
    if (optimal) return
    setMsg('')
    setRun(doPivot(run))
  }
  const runAll = () => {
    let r = run
    setMsg('')
    const seenBefore = cycleInfo(r) !== null
    for (let i = 0; i < 20; i++) {
      const t = r.steps[r.steps.length - 1].tableau
      if (positiveColumns(t).length === 0) break
      if (!seenBefore && cycleInfo(r) !== null) break
      if (r.steps.length - 1 >= 20) break
      r = doPivot(r)
    }
    setRun(r)
  }
  const changeRule = (v: string) => {
    const nr = v as CycleRule
    if (nr === rule) return
    const keep = { ...saved }
    if (completed) keep[rule] = zs
    delete keep[nr]
    setSaved(keep)
    setRule(nr)
    setRun(freshCycle())
    setMsg(k > 0 ? 'Rule changed: restarted' : '')
  }
  const reset = () => {
    const pristine = k === 0 && rule === 'largest'
    if (pristine) {
      setSaved({})
    } else {
      const keep = { ...saved }
      if (rule === 'bland' && completed) keep.bland = zs
      delete keep.largest
      setSaved(keep)
    }
    setRule('largest')
    setRun(freshCycle())
    setMsg('')
  }

  const history = run.steps.map((s, i) => ({
    k: i,
    rec: s.rec,
    basis: s.tableau.basis,
    z: zValue(s.tableau),
    repeated: i > 0 && run.steps.slice(0, i).some((q) => sameBasis(q.tableau.basis, s.tableau.basis)),
  }))
  const lap = cyc && k > cyc.length ? Math.floor((k - 1) / cyc.length) + 1 : null
  const basisText = (b: number[]) => `(${b.map((j) => cur.names[j]).join(', ')})`

  const series: { rule: CycleRule; zs: number[]; live: boolean }[] = [{ rule, zs, live: true }]
  if (saved[other]) series.push({ rule: other, zs: saved[other]!, live: false })

  return (
    <Fig
      id="i3-2"
      number="3.5"
      kind="Interactive"
      title="Cycling and Bland's rule: step through the course's degenerate example with two pivoting rules."
      note="The same degenerate starting tableau under two pivoting rules. The table records every basis visited; the plot shows the objective value after each pivot. The largest coefficient rule never moves and returns to its start after six pivots; Bland's rule escapes at pivot 5."
    >
      <div className="space-y-2">
        <p className="text-sm text-ink">Pivoting rule</p>
        <Toggle label="Pivoting rule" value={rule} onChange={changeRule} options={[{ value: 'largest', label: 'largest coefficient' }, { value: 'bland', label: 'Bland' }]} />
      </div>
      <ButtonRow label="Run controls">
        <ActionButton onClick={step} disabled={optimal}>
          Step
        </ActionButton>
        <ActionButton onClick={runAll} disabled={optimal}>
          Run
        </ActionButton>
        <ResetButton onClick={reset} />
      </ButtonRow>

      <div className="mt-6">
        <TableauView t={cur} enter={enter} ratio={rt} label="Current tableau of the degenerate example, exact fractions; the entering column of the next pivot is highlighted" />
      </div>

      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[26rem] border-collapse text-sm">
          <caption className="sr-only">Basis history: one row per pivot</caption>
          <thead>
            <tr className="label-mono text-left text-ink-muted">
              {['Pivot', 'Entering', 'Leaving', 'Basis', 'Δ', 'z'].map((h) => (
                <th key={h} scope="col" className="px-2 py-1 font-normal">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {history.map((h) => (
              <tr key={h.k} className="border-b border-line" style={h.repeated ? tint('lib-c4', 30) : undefined}>
                <td className="px-2 py-1 font-mono">{h.k}</td>
                <td className="px-2 py-1 font-mono">{h.rec?.enterName ?? '—'}</td>
                <td className="px-2 py-1 font-mono">{h.rec?.leaveName ?? '—'}</td>
                <td className="px-2 py-1 font-mono">{`(${h.basis.map((j) => cur.names[j]).join(', ')})`}{h.repeated ? ' ← repeated' : ''}</td>
                <td className="px-2 py-1 font-mono">{h.rec ? frText(h.rec.delta) : '—'}</td>
                <td className="px-2 py-1 font-mono">{frText(h.z)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6">
        <Plane x={[0, 8]} y={[2.5, 4.5]} equal={false} aspect={0.4} maxHeight={260} tickStep={[1, 0.5]} axisLabels={['pivot', 'z']} label={`Objective value z after each pivot. ${series.map((s) => `${s.rule === 'largest' ? 'Largest coefficient' : "Bland's rule"}: ${s.zs.map((v) => fmtTrim(v, 3)).join(', ')}`).join('. ')}`}>
          {series.map((s) => (
            <g key={s.rule}>
              <PolyLine pts={stepPath(s.zs)} series={s.rule === 'largest' ? 'lib-c2' : 'lib-c1'} width={s.live ? 3 : 2.25} dashed={!s.live} />
              {s.zs.map((v, i) => (
                <SDot key={i} at={[i, v]} series={s.rule === 'largest' ? 'lib-c2' : 'lib-c1'} r={4} />
              ))}
            </g>
          ))}
        </Plane>
        <LegendList>
          <LegendItem series="lib-c2">largest coefficient rule (flat: the objective never changes)</LegendItem>
          <LegendItem series="lib-c1">Bland&apos;s rule (rises to 17/4 at pivot 6)</LegendItem>
        </LegendList>
      </div>

      <Lines>
        <p>Pivot {k}</p>
        <p>Basis: {basisText(cur.basis)}</p>
        <p>z = <strong>{frText(zValue(cur))}</strong>{last ? <> &nbsp; Δ = {frText(last.delta)}</> : null}</p>
        {enter !== null && rt ? (
          <>
            <p>Entering: {cur.names[enter]}</p>
            <p>
              Ratios: {rt.rows.map((r) => `${r.basicName}: ${frText(r.ratio)}`).join(', ')}
              {rt.tied.length > 1 ? ', tie' : ''}
            </p>
            <p>Leaving: {rt.leaving?.basicName ?? 'none'}</p>
          </>
        ) : (
          <p>Entering: none</p>
        )}
        {last && last.delta.n === 0n ? <p>Degenerate pivot: Δ = 0, the point did not move</p> : null}
        {cyc ? (
          <p className="font-semibold">
            Basis repeated: cycle of length {cyc.length} (pivots 1–{cyc.length}). Continuing would loop forever.{lap ? ` (lap ${lap})` : ''}
          </p>
        ) : null}
        {optimal ? <p className="font-semibold">Optimal: z = {frText(zValue(cur))}</p> : null}
        {msg ? <p role="status">{msg}</p> : null}
      </Lines>
    </Fig>
  )
}

