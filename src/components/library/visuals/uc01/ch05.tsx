import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, SliderField, Toggle } from '@/components/long-form/chart-kit'
import {
  ActionButton,
  Arrow,
  ButtonRow,
  CellGrid,
  DragPoint,
  Dot,
  LegendItem,
  MatrixInput,
  Plane,
  PlaneText,
  Poly,
  PolyLine,
  Ring,
  Segment,
  SeriesLine,
  TextMatrix,
  WidthBox,
  fmt,
  fmtTrim,
  type CellStyle,
  type TextCell,
  type Vec2,
} from '@/components/library/viz-kit'
import { Fig, LegendList, Lines, Panel, PanelGrid } from './shared'
import {
  analyzeExplorer,
  applyA,
  EXPLORER_PRESETS,
  F51_PANEL1,
  F51_PANEL2,
  F51_U,
  F52_PANELS,
  F53_EDGE_LABELS,
  F53_EDGES,
  F53_LOOPS,
  F53_NODES,
  F53_SPECIALS,
  fitToWindow,
  loopFlow,
  parseIntEntry,
  qStr,
  qVec,
  runStepper,
  shorten,
  snapToColumnSpace,
  solutionAt,
  STEP_PRESETS,
  typicalEchelonCells,
  type Mat22,
  type Staircase,
} from './math-ch05'

const C3 = 'fill-[var(--lib-c3)]'
const C1 = 'fill-[var(--lib-c1)]'

/* ───────────────────────── f5-1 ───────────────────────── */

function staircaseCells(s: Staircase, text: string[][], stairMuted: (i: number, j: number) => boolean): TextCell[][] {
  return text.map((row, i) =>
    row.map((t, j) => {
      const isPivot = s.pivots.some(([r, c]) => r === i + 1 && c === j + 1)
      const isFree = s.free.includes(j + 1)
      return {
        text: t,
        tint: isFree ? ('lib-c4' as const) : undefined,
        opacity: 0.15,
        outline: isPivot ? ('lib-c1' as const) : undefined,
        muted: stairMuted(i, j),
        color: isPivot ? ('lib-c1' as const) : undefined,
        bold: isPivot,
      }
    }),
  )
}

function Echelon({ s, text, stairMuted, label }: { s: Staircase; text: string[][]; stairMuted: (i: number, j: number) => boolean; label: string }) {
  const m = s.m
  const n = s.n
  return (
    <WidthBox>
      {(width) => {
        // Narrow panels: the column headers "pivot"/"free" are wider than a column, so they shorten to p / f.
        const short = (width - 48) / (n + 1) < 36
        return (
          <Plane bare x={[-0.5, n + 0.5]} y={[-0.4, m + 1.4]} label={label} maxHeight={330}>
            <CellGrid cells={staircaseCells(s, text, stairMuted)} x0={0} yTop={m} />
            <PolyLine pts={s.stair} series="lib-c3" width={2} />
            {Array.from({ length: n }, (_, j) => {
              const free = s.free.includes(j + 1)
              return (
                <PlaneText key={j} at={[j + 0.5, m]} offset={[0, -7]} anchor="middle" series={free ? 'lib-c4' : 'lib-c1'} className="text-[11px]">
                  {short ? (free ? 'F' : 'P') : free ? 'free' : 'pivot'}
                </PlaneText>
              )
            })}
          </Plane>
        )
      }}
    </WidthBox>
  )
}

function F51() {
  const t1 = F51_U.map((row) => row.map((v) => String(v)))
  const t2 = typicalEchelonCells(F51_PANEL2)
  return (
    <Fig
      id="f5-1"
      number="5.1"
      title="The staircase of an echelon form: pivots step to the right, free columns sit between them."
      note="Left: the echelon form of the chapter's 3 by 4 example, with its two pivots boxed and its free columns shaded. Right: a larger pattern. The staircase separates the zeros from the rest; a step may be several columns wide (a free column between pivot columns) but is always exactly one row high, because each row holds at most one pivot."
    >
      <PanelGrid>
        <Panel title="U for the running example (rank 2)" footer="pivot columns 1, 3 · free columns 2, 4 · r = 2">
          <Echelon s={F51_PANEL1} text={t1} stairMuted={(i, j) => t1[i][j] === '0'} label="The 3 by 4 echelon form with rows (1, 2, 2, 4), (0, 0, 2, 2), (0, 0, 0, 0); pivots in columns 1 and 3 are boxed, columns 2 and 4 are free, and a staircase separates the zeros" />
        </Panel>
        <Panel title="A typical echelon form: 5 by 8, rank 4" footer="pivot columns 1, 3, 4, 7 · free columns 2, 5, 6, 8 · r = 4">
          <Echelon s={F51_PANEL2} text={t2} stairMuted={(i, j) => t2[i][j] === '0'} label="A 5 by 8 echelon pattern with pivots p in columns 1, 3, 4 and 7, free columns 2, 5, 6 and 8, bullets for arbitrary entries to the right of each pivot and zeros elsewhere" />
        </Panel>
      </PanelGrid>
    </Fig>
  )
}

/* ───────────────────────── i5-1 ───────────────────────── */

const DEFAULT_PRESET = STEP_PRESETS[0]
const copyM = (A: number[][]) => A.map((r) => r.slice())

function I51() {
  const [A, setA] = useState<number[][]>(copyM(DEFAULT_PRESET.A))
  const [b, setB] = useState<number[]>(DEFAULT_PRESET.b.slice())
  const [carry, setCarry] = useState(false)
  const [s, setS] = useState(0)
  const [notice, setNotice] = useState<string | null>(null)
  const run = useMemo(() => runStepper(A, carry ? b : null), [A, b, carry])
  const S = run.steps.length
  const finished = s >= S
  const st = s === 0 ? null : run.steps[s - 1]
  const W = st ? st.W : run.W0
  const pivots = st ? st.pivots : []
  const freeCols = st ? st.freeCols : []
  const cols = carry ? 5 : 4
  const text = W.map((row) => row.slice(0, cols).map(qStr))

  const cell = (i: number, j: number): CellStyle | undefined => {
    const style: CellStyle = {}
    if (j < 4 && freeCols.includes(j)) {
      style.tint = 'lib-c4'
      style.opacity = 0.15
    }
    if (st?.changedRows.includes(i)) {
      style.tint = 'lib-c3'
      style.opacity = 0.2
    }
    if (st?.exchangedRows.includes(i)) {
      style.tint = 'lib-c4'
      style.opacity = 0.25
    }
    if (pivots.some(([pi, pk]) => pi === i && pk === j)) style.outline = 'lib-c1'
    return style
  }

  const editA = (m: number[][]) => {
    if (m.some((row) => row.some((x) => parseIntEntry(x, -20, 20) === null))) {
      setNotice('Entries of A must be whole numbers between −20 and 20.')
      return
    }
    setNotice(null)
    setA(m)
    setS(0)
  }
  const editB = (m: number[][]) => {
    if (m[0].some((x) => parseIntEntry(x, -50, 50) === null)) {
      setNotice('Entries of b must be whole numbers between −50 and 50.')
      return
    }
    setNotice(null)
    setB(m[0])
    setS(0)
  }
  const load = (i: number) => {
    setNotice(null)
    setA(copyM(STEP_PRESETS[i].A))
    setB(STEP_PRESETS[i].b.slice())
    setS(0)
  }
  const reset = () => {
    load(0)
    setCarry(false)
  }

  const pivotText = pivots.length ? pivots.map(([i, k]) => `(${i + 1}, ${k + 1})`).join(', ') : '—'
  const colList = (c: number[]) => (c.length ? c.map((x) => x + 1).join(', ') : 'none')
  const startText = carry ? 'Start: the augmented matrix [A b]' : 'Start: the matrix A'

  return (
    <Fig
      id="i5-1"
      number="5.2"
      kind="Interactive"
      title="Elimination stepper: from A (and b) to the reduced row echelon form R, one stage at a time."
      note="Each step either exchanges two rows, clears one column below its pivot, records a column with no pivot as free, divides a pivot row by its pivot, or clears above a pivot. The forward steps reach the echelon form U, the upward steps reach R. At the end the stepper reads off the rank, the special solutions, the factorization A = CR and, when b is carried along, the solvability test and the particular solution."
    >
      <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
        <MatrixInput label="A" value={A} onChange={editA} min={-20} max={20} />
        <span className="flex items-center gap-2 text-sm text-ink-muted">
          Carry b along
          <Toggle
            label="Carry b along"
            options={[
              { value: 'off', label: 'Off' },
              { value: 'on', label: 'On' },
            ]}
            value={carry ? 'on' : 'off'}
            onChange={(x) => {
              setCarry(x === 'on')
              setS(0)
            }}
          />
        </span>
        {carry ? <MatrixInput label="b" value={[b]} onChange={editB} min={-50} max={50} /> : null}
      </div>
      {notice ? (
        <p role="alert" className="mt-2 text-xs text-accent">
          {notice}
        </p>
      ) : null}
      <ButtonRow label="Presets">
        {STEP_PRESETS.map((p, i) => (
          <ActionButton key={p.label} onClick={() => load(i)}>
            {p.label}
          </ActionButton>
        ))}
      </ButtonRow>
      <ButtonRow label="Stepper">
        <ActionButton onClick={() => setS((x) => Math.max(0, x - 1))} disabled={s === 0}>
          Previous step
        </ActionButton>
        <ActionButton onClick={() => setS((x) => Math.min(S, x + 1))} disabled={finished}>
          Next step
        </ActionButton>
        <ActionButton onClick={() => setS(S)} disabled={finished}>
          Run to end
        </ActionButton>
        <ResetButton onClick={reset} />
      </ButtonRow>

      <div className="mt-6">
        <TextMatrix m={text} label={carry ? 'Working array [A | b]' : 'Working array A'} caption={carry ? 'working array [A | b]' : 'working array'} cellStyle={cell} divider={carry ? 4 : undefined} />
      </div>

      <Lines>
        <p className="font-semibold">
          Step {s} of {S}
        </p>
        <p>{st ? st.text : startText}</p>
        <p>
          Pivots so far: {pivotText} · rank so far: {pivots.length}
        </p>
        {finished ? (
          <>
            <p>
              rank r = {run.r} · pivot columns {colList(run.pivotCols)} · free columns {colList(run.freeCols)}
            </p>
            <p>
              special solutions: {run.specials.map((x, i) => `s${i + 1} = ${qVec(x)}`).join(', ')}
            </p>
            <p>check: A s = 0 for each {run.checkSpecials ? '✓' : '✗'}</p>
            <p>A = C R0 {run.checkFactor ? '✓' : '✗'}</p>
            {run.d ? <p>d = {qVec(run.d)}</p> : null}
            {run.solvable === true && run.xp ? (
              <p className="font-semibold">
                Solvable: x_p = {qVec(run.xp)} (free variables 0); check A x_p = b {run.checkXp ? '✓' : '✗'}
              </p>
            ) : null}
            {run.solvable === false && run.badRow !== null && run.d ? (
              <p className="font-semibold text-accent">
                No solution: row {run.badRow} of [R d] reads 0 = {qStr(run.d[run.badRow - 1])}
              </p>
            ) : null}
          </>
        ) : null}
      </Lines>

      {finished ? (
        <div className="mt-4 space-y-4">
          <div className="flex flex-wrap items-start gap-x-6 gap-y-4">
            {run.specials.map((x, i) => (
              <TextMatrix key={i} m={x.map((v) => [qStr(v)])} label={`Special solution s${i + 1}`} caption={`s${i + 1}`} cellStyle={() => ({ tint: 'lib-c2', opacity: 0.2 })} />
            ))}
            <TextMatrix
              m={Array.from({ length: 4 }, (_, i) => run.specials.map((x) => qStr(x[i])))}
              label="Nullspace matrix N with the special solutions as columns"
              caption="N"
              cellStyle={() => ({ tint: 'lib-c2', opacity: 0.2 })}
            />
          </div>
          {run.r > 0 ? (
            <div className="flex flex-wrap items-start gap-x-4 gap-y-4">
              <TextMatrix m={A.map((row) => row.map((v) => qStr({ n: v, d: 1 })))} label="A" caption="A" />
              <span className="pt-7 text-ink">=</span>
              <TextMatrix m={run.C.map((row) => row.map(qStr))} label="C, the pivot columns of A" caption="C" cellStyle={() => ({ tint: 'lib-c1', opacity: 0.2 })} />
              <TextMatrix m={run.R0.map((row) => row.map(qStr))} label="R0, the first r rows of R" caption="R0" />
            </div>
          ) : (
            <p className="text-sm text-ink-muted">Rank 0: A is the zero matrix, so C and R0 are empty and A = C R0 holds trivially.</p>
          )}
        </div>
      ) : null}
    </Fig>
  )
}

/* ───────────────────────── i5-2 ───────────────────────── */

const E_DEFAULT = EXPLORER_PRESETS[0]
const asM = (A: Mat22): number[][] => [[A[0][0], A[0][1]], [A[1][0], A[1][1]]]
const asMat22 = (m: number[][]): Mat22 => [[m[0][0], m[0][1]], [m[1][0], m[1][1]]]
const par = (x: number) => (x < 0 ? `(${fmtTrim(x, 2)})` : fmtTrim(x, 2))
const pair = (v: Vec2) => `(${fmt(v[0])}, ${fmt(v[1])})`

function I52() {
  const [A, setA] = useState<Mat22>(E_DEFAULT.A)
  const [b, setBState] = useState<Vec2>(E_DEFAULT.b)
  const [snap, setSnap] = useState(E_DEFAULT.snap)
  const [c, setC] = useState(0)
  const [shortest, setShortest] = useState(false)
  const [notice, setNotice] = useState<string | null>(null)
  const fit = (p: Vec2, mat: Mat22, on: boolean): Vec2 => (on ? fitToWindow(snapToColumnSpace(mat, p)) : p)
  const e = useMemo(() => analyzeExplorer(A, b), [A, b])
  const canSlide = e.r === 1 && e.solvable
  const x = canSlide ? solutionAt(e, c) : null
  const Ax = x ? applyA(A, x) : null
  const setB = (p: Vec2) => setBState(fit(p, A, snap))
  // Slider edits with snapping on and rank 1: keep the edited coordinate and slide b along C(A), so the
  // slider's own step is always reachable (projecting would pull the value off the slider grid and the step would do nothing).
  const setBAxis = (axis: 0 | 1, v: number) => {
    const next: Vec2 = axis === 0 ? [v, b[1]] : [b[0], v]
    if (snap && e.r === 1 && e.p) {
      const [p0, p1] = e.p
      if (axis === 0 && Math.abs(p0) > 1e-9) return setBState(fitToWindow([v, (v * p1) / p0]))
      if (axis === 1 && Math.abs(p1) > 1e-9) return setBState(fitToWindow([(v * p0) / p1, v]))
    }
    setBState(fit(next, A, snap))
  }
  const editA = (m: number[][]) => {
    if (m.some((row) => row.some((v) => Math.abs(v * 2 - Math.round(v * 2)) > 1e-9))) {
      setNotice('Entries of A must be multiples of 0.5.')
      return
    }
    setNotice(null)
    const next = asMat22(m)
    setA(next)
    setBState((p) => fit(p, next, snap))
  }
  const changeSnap = (on: boolean) => {
    setSnap(on)
    if (on) setBState((p) => fit(p, A, true))
  }
  const loadPreset = (i: number) => {
    const p = EXPLORER_PRESETS[i]
    setNotice(null)
    setA(p.A)
    setBState(p.b)
    setSnap(p.snap)
    setC(0)
  }
  const reset = () => {
    loadPreset(0)
    setShortest(false)
  }
  const outIn = Math.abs(x ? x[0] : 0) > 6 || Math.abs(x ? x[1] : 0) > 6 || (e.xUnique ? Math.abs(e.xUnique[0]) > 6 || Math.abs(e.xUnique[1]) > 6 : false)
  const outOut = Math.abs(b[0]) > 10 || Math.abs(b[1]) > 10
  const col1: Vec2 = [A[0][0], A[1][0]]
  const col2: Vec2 = [A[0][1], A[1][1]]
  const parallel = e.r < 2
  const off: Vec2 = parallel && e.p ? [(0.1 * -e.p[1]) / Math.hypot(...e.p), (0.1 * e.p[0]) / Math.hypot(...e.p)] : [0, 0]
  const col2From: Vec2 = off
  const col2To: Vec2 = [col2[0] + off[0], col2[1] + off[1]]

  const rankLine = e.r === 1 ? `rank r = 1 · pivot column ${e.pivotCol} · free variable x${e.pivotCol === 1 ? 2 : 1}` : e.r === 2 ? 'rank r = 2 · no free variables' : 'rank r = 0 · both variables free'
  const whenLine =
    e.r === 1 && e.p
      ? `Solvable when: ${fmtTrim(e.p[0], 2)}·b2 − ${par(e.p[1])}·b1 = 0 (here ${fmtTrim(e.p[0] * b[1], 2)} − ${par(e.p[1] * b[0])} = ${fmtTrim(e.cross, 2)})`
      : e.r === 2
        ? 'Solvable when: every b'
        : 'Solvable when: b = 0'

  return (
    <Fig
      id="i5-2"
      number="5.3"
      kind="Interactive"
      title="Complete-solution explorer for 2 by 2 systems: the column space among the outputs, x_p + c·s among the inputs."
      note="Right: the column space of A among all outputs; drag b and the test b ∈ C(A) passes only on the column space. Left: the solutions among all inputs — for rank 1 a line through x_p parallel to the nullspace; the slider moves x along it while Ax stays equal to b. The toggle marks the shortest solution, which is usually not x_p."
    >
      <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
        <MatrixInput label="A" value={asM(A)} onChange={editA} min={-5} max={5} />
        <span className="flex items-center gap-2 text-sm text-ink-muted">
          Snap b to C(A)
          <Toggle
            label="Snap b to C(A)"
            options={[
              { value: 'on', label: 'On' },
              { value: 'off', label: 'Off' },
            ]}
            value={snap ? 'on' : 'off'}
            onChange={(v) => changeSnap(v === 'on')}
          />
        </span>
        <span className="flex items-center gap-2 text-sm text-ink-muted">
          Show the shortest solution
          <Toggle
            label="Show the shortest solution"
            options={[
              { value: 'on', label: 'On' },
              { value: 'off', label: 'Off' },
            ]}
            value={shortest ? 'on' : 'off'}
            onChange={(v) => setShortest(v === 'on')}
          />
        </span>
      </div>
      {notice ? (
        <p role="alert" className="mt-2 text-xs text-accent">
          {notice}
        </p>
      ) : null}
      <ButtonRow label="Presets">
        {EXPLORER_PRESETS.map((p, i) => (
          <ActionButton key={p.label} onClick={() => loadPreset(i)}>
            {p.label}
          </ActionButton>
        ))}
        <ResetButton onClick={reset} />
      </ButtonRow>

      <div className="mt-5">
        <PanelGrid>
          <Panel title="Inputs x">
            <Plane x={[-6, 6]} y={[-6, 6]} tickStep={1} maxHeight={380} label={`Input plane. ${e.r === 1 ? 'The nullspace is a line through the origin along s.' : e.r === 2 ? 'The nullspace is only the origin.' : 'Every x is in the nullspace.'} ${e.solvable ? 'b can be reached.' : 'b cannot be reached, so there is no solution.'}`}>
              {e.r === 0 ? <Poly pts={[[-6, -6], [6, -6], [6, 6], [-6, 6]]} series="lib-c2" opacity={0.08} width={0} /> : null}
              {e.r === 1 && e.s ? <SeriesLine p={[0, 0]} d={e.s} series="lib-c2" width={2} label="N(A)" labelAt={0.08} labelOffset={[10, 0]} /> : null}
              {e.r === 1 && e.s ? <Arrow to={e.s} series="lib-c2" width={2} /> : null}
              {e.r === 2 ? <Dot at={[0, 0]} className="fill-[var(--lib-c2)]" r={4} /> : null}
              {canSlide && e.xp && e.s ? (
                <>
                  <SeriesLine p={e.xp} d={e.s} series="lib-c3" width={2.5} label="all solutions" labelAt={0.12} labelOffset={[10, 0]} />
                  <Dot at={e.xp} className={C3} r={5} label="x_p" labelOffset={[8, 16]} />
                </>
              ) : null}
              {canSlide && shortest && e.xRow ? (
                <>
                  <Segment a={[0, 0]} b={e.xRow} dashed className="stroke-ink-muted" width={1.25} />
                  <Dot at={e.xRow} className={C1} r={5} label="shortest" labelOffset={[8, -8]} />
                </>
              ) : null}
              {x ? <Dot at={x} className={C3} r={7} label="x" labelOffset={[10, -10]} /> : null}
              {e.r === 2 && e.xUnique ? <Dot at={e.xUnique} className={C3} r={6} label="x" labelOffset={[10, -10]} /> : null}
            </Plane>
            <LegendList>
              {e.r === 0 ? <LegendItem series="lib-c2">N(A) = R²: every x is in the nullspace.</LegendItem> : null}
              {e.r === 1 ? <LegendItem series="lib-c2">N(A): the line along s = {e.s ? pair(e.s) : '—'}</LegendItem> : null}
              {e.r === 2 ? <LegendItem series="lib-c2">N(A) = {'{0}'}</LegendItem> : null}
              {canSlide ? <LegendItem series="lib-c3">x_p + c·s: all solutions; the large dot is x = x_p + c·s.</LegendItem> : null}
            </LegendList>
          </Panel>
          <Panel title="Outputs b">
            <Plane x={[-10, 10]} y={[-10, 10]} tickStep={2} maxHeight={380} label={`Output plane with the columns of A and the target b = ${pair(b)}, drawn ${e.solvable ? 'filled: b is in the column space' : 'as a ring: b is not in the column space'}`}>
              {e.r === 2 ? <Poly pts={[[-10, -10], [10, -10], [10, 10], [-10, 10]]} series="lib-c1" opacity={0.08} width={0} /> : null}
              {e.r === 1 && e.p ? <SeriesLine p={[0, 0]} d={e.p} series="lib-c1" width={2.5} label="C(A)" labelAt={0.9} labelOffset={[-8, 16]} labelAnchor="end" /> : null}
              {e.r === 0 ? <Dot at={[0, 0]} className={C1} r={4} /> : null}
              <Arrow to={col1} series="lib-c1" width={3} />
              <Arrow from={col2From} to={col2To} series="lib-c1" width={1.5} />
              {Ax ? <Ring at={Ax} series="lib-c3" r={10} /> : null}
              {e.solvable ? <Dot at={b} className={C3} r={5} label="b" labelOffset={[10, -10]} /> : <Ring at={b} series="lib-c4" r={6} label="b" labelOffset={[10, -10]} />}
              <DragPoint at={b} onChange={setB} label="Target b" series={e.solvable ? 'lib-c3' : 'lib-c4'} snap={0.5} step={0.5} />
            </Plane>
            <LegendList>
              {e.r === 2 ? <LegendItem series="lib-c1">C(A) = R² (shaded)</LegendItem> : null}
              {e.r === 1 ? <LegendItem series="lib-c1">C(A): the line along column {e.pivotCol}; the thick arrow is column 1, the thin one column 2</LegendItem> : null}
              {e.r === 0 ? <LegendItem series="lib-c1">C(A) = {'{0}'}</LegendItem> : null}
            </LegendList>
          </Panel>
        </PanelGrid>
      </div>

      <div className="mt-5">
        <ControlGrid max={2}>
          <SliderField label="b1" value={b[0]} min={-10} max={10} step={0.5} onChange={(v) => setBAxis(0, v)} format={(v) => fmt(v, 1)} />
          <SliderField label="b2" value={b[1]} min={-10} max={10} step={0.5} onChange={(v) => setBAxis(1, v)} format={(v) => fmt(v, 1)} />
          {canSlide ? (
            <SliderField label="c (position along the solution line)" value={c} min={-4} max={4} step={0.1} onChange={setC} format={(v) => fmt(v, 1)} />
          ) : (
            <p className="text-sm text-ink-muted">{e.r === 2 ? 'Rank 2: the solution is unique, so there is no slider c.' : e.r === 0 ? 'Rank 0: no slider c.' : 'The slider c needs a solvable b.'}</p>
          )}
        </ControlGrid>
      </div>

      <Lines>
        <p>{rankLine}</p>
        <p>{whenLine}</p>
        <p className={e.solvable ? 'font-semibold' : 'font-semibold text-accent'}>
          {e.solvable ? 'Solvable: yes' : e.r === 0 ? 'No solution: only b = 0 is in C(A)' : `No solution: b is not in C(A) (p1·b2 − p2·b1 = ${fmt(e.cross)})`}
        </p>
        {e.r === 1 && e.solvable && e.xp && e.s && x && Ax ? (
          <p>
            x_p = {pair(e.xp)} · s = {pair(e.s)} · x = x_p + c·s = {pair(x)} · A x = {pair(Ax)}
            {outIn ? ' (outside the view)' : ''}
          </p>
        ) : null}
        {e.r === 2 && e.xUnique ? (
          <p>
            unique solution x = {pair(e.xUnique)}
            {outIn ? ' (outside the view)' : ''}
          </p>
        ) : null}
        {e.r === 0 && e.solvable ? <p>every x is a solution</p> : null}
        {shortest && canSlide && e.xRow && e.normXp !== null && e.normXRow !== null ? (
          <p>
            |x_p| = {fmt(e.normXp, 3)} · shortest solution {pair(e.xRow)}, length {fmt(e.normXRow, 3)}
          </p>
        ) : null}
        <p className="text-ink-muted">
          b = {pair(b)}
          {outOut ? ' (outside the view)' : ''}
        </p>
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f5-2 ───────────────────────── */

function F52() {
  const fillFor = { I: 'lib-c1', F: 'lib-c2', '0': undefined } as const
  return (
    <Fig
      id="f5-2"
      number="5.4"
      title="The four shapes of R, and the number of solutions each one allows."
      note="The identity block I sits in the pivot rows and columns, F holds the free columns, and zero rows appear when r < m. Zero rows mean conditions on b (sometimes no solution); free columns mean a nonzero nullspace (infinitely many solutions whenever there is one). The four combinations give the four cases of Theorem 5.7."
    >
      <WidthBox>
        {(width) => (
          <>
            <Plane bare x={[-0.5, 19.5]} y={[-0.4, 4.9]} maxHeight={260} label="Four block shapes of R: R = I for r = m = n, R = [I; 0] for r = n < m, R = [I F] for r = m < n, and R = [I F; 0 0] for r < m and r < n">
              {F52_PANELS.flatMap((p, pi) =>
                p.blocks.map((blk, bi) => {
                  const cx = (blk.x[0] + blk.x[1]) / 2
                  const cy = (blk.y[0] + blk.y[1]) / 2
                  const f = fillFor[blk.kind]
                  const pts: Vec2[] = [[blk.x[0], blk.y[0]], [blk.x[1], blk.y[0]], [blk.x[1], blk.y[1]], [blk.x[0], blk.y[1]]]
                  return (
                    <g key={`${pi}-${bi}`}>
                      {f ? <Poly pts={pts} series={f} opacity={0.25} width={0} /> : null}
                      <Poly pts={pts} series="lib-ink" opacity={0} width={1} />
                      <PlaneText at={[cx, cy]} anchor="middle" offset={[0, 6]} className={blk.kind === '0' ? 'fill-ink-muted text-[16px]' : 'fill-ink text-[18px] font-semibold'}>
                        {blk.kind}
                      </PlaneText>
                    </g>
                  )
                }),
              )}
              {width >= 520
                ? F52_PANELS.map((p) => (
                    <PlaneText key={p.title} at={[p.center, 4.45]} anchor="middle" className="fill-ink text-[12px]">
                      {p.title}
                    </PlaneText>
                  ))
                : null}
            </Plane>
            <div className="@container mt-4">
              <ul className="grid grid-cols-1 gap-x-6 gap-y-4 @min-[36rem]:grid-cols-2">
                {F52_PANELS.map((p) => (
                  <li key={p.title} className="text-sm leading-snug">
                    <p className="font-semibold text-ink">{p.title}</p>
                    <p className="text-ink">{p.shape}</p>
                    <p className="text-ink">{p.count}</p>
                    <p className="text-ink-muted">{p.detail}</p>
                  </li>
                ))}
              </ul>
            </div>
          </>
        )}
      </WidthBox>
    </Fig>
  )
}

/* ───────────────────────── f5-3 ───────────────────────── */

const NODE_LABEL_OFFSET: [number, number][] = [[-14, 22], [14, 22], [0, -14], [14, 6]]

function Network({ small, loop }: { small?: boolean; loop?: number }) {
  const flow = loop === undefined ? [] : loopFlow(F53_SPECIALS[loop])
  return (
    <Plane bare x={[-1, 7]} y={[-1, 6.2]} maxHeight={small ? 220 : 420} label={loop === undefined ? 'A network of four nodes 1 to 4 joined by six directed edges e1 to e6' : `Loop ${F53_LOOPS[loop]}: the edges carrying current are drawn thick, in the direction of flow`}>
      {F53_EDGES.map(([t, h], e) => {
        if (small) {
          const [a, b] = [F53_NODES[t - 1], F53_NODES[h - 1]]
          return <Segment key={e} a={a} b={b} className="stroke-ink-muted" width={1} />
        }
        const [a, b] = shorten(F53_NODES[t - 1], F53_NODES[h - 1])
        return <Arrow key={e} from={a} to={b} series="lib-ink" width={1.75} />
      })}
      {flow.map((f) => {
        const [a, b] = shorten(F53_NODES[f.from - 1], F53_NODES[f.to - 1], 0.2, 0.2)
        return <Arrow key={f.edge} from={a} to={b} series="lib-c3" width={3} />
      })}
      {F53_NODES.map((p, i) => (
        <Dot key={i} at={p} className="fill-ink" r={small ? 4 : 6} />
      ))}
      {F53_NODES.map((p, i) => (
        <PlaneText key={`l${i}`} at={p} anchor="middle" offset={NODE_LABEL_OFFSET[i]} className="fill-ink text-[13px] font-semibold">
          {String(i + 1)}
        </PlaneText>
      ))}
      {small
        ? null
        : F53_EDGE_LABELS.map((p, e) => (
            <PlaneText key={e} at={p} anchor="middle" className="fill-ink-muted text-[12px]">
              {`e${e + 1}`}
            </PlaneText>
          ))}
    </Plane>
  )
}

function F53() {
  return (
    <Fig
      id="f5-3"
      number="5.5"
      title="A network with four nodes and six edges, and its three special solutions as loop currents."
      note="Top: the network, with the direction chosen for each edge. Bottom: the three special solutions of By = 0 found in Worked example 5.7. Each is one unit of current circulating around a loop, flowing against an arrow wherever its component is −1; every current that obeys Kirchhoff's law is a combination of these three."
    >
      <div className="mx-auto max-w-[28rem]">
        <Network />
      </div>
      <div className="mt-6">
        <PanelGrid cols={3}>
          {F53_SPECIALS.map((s, k) => (
            <Panel key={k} title={`s${k + 1} = (${s.map((v) => fmtTrim(v)).join(', ')})`} footer={`loop ${F53_LOOPS[k]}`}>
              <Network small loop={k} />
            </Panel>
          ))}
        </PanelGrid>
      </div>
    </Fig>
  )
}

export function Ch05Visual({ id }: { id: string }) {
  switch (id) {
    case 'f5-1':
      return <F51 />
    case 'i5-1':
      return <I51 />
    case 'i5-2':
      return <I52 />
    case 'f5-2':
      return <F52 />
    case 'f5-3':
      return <F53 />
    default:
      return null
  }
}
