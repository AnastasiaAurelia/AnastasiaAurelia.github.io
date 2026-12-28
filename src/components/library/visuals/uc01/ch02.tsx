import { useMemo, useState } from 'react'
import { ResetButton } from '@/components/long-form/chart-kit'
import {
  ActionButton,
  Arrow,
  ButtonRow,
  CellMatrix,
  Dot,
  LegendItem,
  MatrixCells,
  MatrixInput,
  Plane,
  PlaneText,
  SeriesLine,
  WidthBox,
  fmt,
  fmtTrim,
  type CellStyle,
  type CellTint,
  type Vec2,
} from '@/components/library/viz-kit'
import { Fig, LegendList, Lines, Panel, PanelGrid } from './shared'
import { ELIM_DEFAULT, ELIM_PRESETS, elimFamily, eliminationRun, elimStateAt, F22_A, F22_AB, F22_B, matMul, maxAbsDiff, rankOneLayer, type M3 } from './math-ch02'

/* ───────────────────────── f2-1 ───────────────────────── */

function F21() {
  const lines = [0, 1, 2, 3].map((l) => {
    const e = elimFamily(l)
    return { l, d: [-e.b, e.a] as Vec2 }
  })
  return (
    <Fig
      id="f2-1"
      number="2.1"
      title="An elimination step in the row picture: the second line turns about the solution until x disappears."
      note="The solid c2 line is the original second equation; subtracting ℓ = 1, 2, 3 times the first equation produces the dashed lines and finally the horizontal c3 line 5y = 10. Every line passes through the solution (1, 2), because a combination of two true equations is still true there; elimination changes the equations, never the solution."
    >
      <WidthBox>
        {(width) => {
          const narrow = width < 520
          return (
            <>
              <Plane x={[-1, 4]} y={[-1, 5]} tickStep={1} label="Row picture of 2x + y = 4 and 6x + 8y = 22. Subtracting ℓ = 1, 2, 3 times the first equation from the second turns the second line about the solution (1, 2) until it is the horizontal line 5y = 10">
                <SeriesLine p={[1, 2]} d={[-1, 2]} series="lib-c1" width={2.25} />
                {lines.slice(1, 3).map(({ l, d }) => (
                  <SeriesLine key={l} p={[1, 2]} d={d} muted dashed width={1.25} />
                ))}
                <SeriesLine p={[1, 2]} d={lines[0].d} series="lib-c2" width={2.25} />
                <SeriesLine p={[1, 2]} d={lines[3].d} series="lib-c3" width={2.5} />
                <PlaneText at={[0.12, 3.6]} series="lib-c1" offset={[8, 0]}>{narrow ? 'row 1' : 'row 1: 2x + y = 4'}</PlaneText>
                <PlaneText at={[3.95, -0.55]} series="lib-c2" anchor="end">{narrow ? 'row 2' : 'row 2: 6x + 8y = 22'}</PlaneText>
                <PlaneText at={[-0.95, 2.914]} className="fill-ink-muted text-[11px]" offset={[0, 15]}>ℓ = 1</PlaneText>
                <PlaneText at={[-0.95, 2.533]} className="fill-ink-muted text-[11px]" offset={[0, 15]}>ℓ = 2</PlaneText>
                <PlaneText at={[3.95, 2.15]} series="lib-c3" anchor="end" offset={[0, -6]}>{narrow ? 'ℓ = 3: 5y = 10' : 'after elimination (ℓ = 3): 5y = 10'}</PlaneText>
                <Dot at={[1, 2]} r={5} className="fill-ink" />
                <PlaneText at={[1, 2]} anchor="end" offset={[-9, 19]}>(1, 2)</PlaneText>
              </Plane>
              {narrow ? (
                <LegendList>
                  <LegendItem series="lib-c1">row 1: 2x + y = 4</LegendItem>
                  <LegendItem series="lib-c2">row 2: 6x + 8y = 22</LegendItem>
                  <LegendItem series="lib-c3">after elimination (ℓ = 3): 5y = 10</LegendItem>
                </LegendList>
              ) : null}
            </>
          )
        }}
      </WidthBox>
    </Fig>
  )
}

/* ───────────────────────── i2-1 ───────────────────────── */

const copyM = (A: number[][]) => A.map((r) => r.slice())

function I21() {
  const [A, setA] = useState<M3>(copyM(ELIM_DEFAULT.A))
  const [b, setB] = useState<number[]>(ELIM_DEFAULT.b.slice())
  const [s, setS] = useState(0)
  const run = useMemo(() => eliminationRun(A, b), [A, b])
  const S = run.steps.length
  const state = elimStateAt(run, s)
  const step = state.step
  const finished = s >= S
  const aug = useMemo(() => A.map((row, i) => [...row, b[i]]), [A, b])
  const mismatch = maxAbsDiff(matMul(state.M, aug), state.W)
  const load = (nextA: M3, nextB: number[]) => {
    setA(copyM(nextA))
    setB(nextB.slice())
    setS(0)
  }
  const wStyle = (i: number, j: number): CellStyle | undefined => {
    const st: CellStyle = {}
    if (step?.changedRows.includes(i)) {
      st.tint = 'lib-c3'
      st.opacity = 0.3
    } else if (step?.pivotRow === i) {
      st.tint = 'lib-c1'
      st.opacity = 0.2
    }
    if (j < 3 && i === j && i < state.fixedPivots) st.outline = 'lib-c1'
    return st
  }
  const stepMatrixStyle = (i: number, j: number): CellStyle | undefined => {
    if (!step || !step.matrix) return undefined
    if (step.kind === 'eliminate') return i === step.i - 1 && j === step.k - 1 ? { tint: 'lib-c2', opacity: 0.4 } : undefined
    const id = i === j ? 1 : 0
    return step.matrix[i][j] !== id || step.changedRows.includes(i) ? { tint: 'lib-c2', opacity: 0.35 } : undefined
  }
  const solved = run.solution && finished
  const ax = run.solution ? A.map((row) => row.reduce((acc, a, j) => acc + a * run.solution![j], 0)) : null
  return (
    <Fig
      id="i2-1"
      number="2.2"
      kind="Interactive"
      title="Step-through elimination on a 3 by 3 system: see each E_ij (or exchange P_ij), its multiplier, and the running product."
      note="Each click applies one elimination matrix E_ij (or one exchange P_ij) on the left of the augmented matrix [A b]. The running product M collects all steps, and M·[A b] always equals the current matrix; for the chapter's example M ends as E = [[1, 0, 0], [−2, 1, 0], [5, −2, 1]]. Try the presets to see a temporary failure (an exchange rescues elimination) and a permanent failure (no pivot is available: A is singular)."
    >
      <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
        <MatrixInput label="A" value={A} onChange={(m) => load(m, b)} />
        <MatrixInput label="b" value={b.map((x) => [x])} onChange={(m) => load(A, m.map((r) => r[0]))} />
      </div>
      <ButtonRow label="Presets">
        {ELIM_PRESETS.map((p) => (
          <ActionButton key={p.label} onClick={() => load(p.A, p.b)}>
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
        <ResetButton onClick={() => load(ELIM_DEFAULT.A, ELIM_DEFAULT.b)} />
      </ButtonRow>

      <div className="@container mt-6">
        <div className="grid grid-cols-1 gap-x-8 gap-y-6 @min-[34rem]:grid-cols-2">
          <CellMatrix m={state.W} divider={3} label="Current augmented matrix [A b]" caption="current matrix [A | b]" cellStyle={wStyle} />
          <div className="space-y-4">
            {step?.matrix ? <CellMatrix m={step.matrix} label={step.kind === 'exchange' ? 'Exchange matrix' : 'Elimination matrix'} caption={step.kind === 'exchange' ? `step matrix P${step.k}${step.r}` : `step matrix E${step.i}${step.k}`} cellStyle={stepMatrixStyle} /> : <p className="text-sm text-ink-muted">{step?.kind === 'back' ? 'Back substitution: no step matrix.' : 'No step applied yet.'}</p>}
            <CellMatrix m={state.M} label="Running product M" caption="running product M" />
          </div>
        </div>
      </div>

      <Lines>
        <p className="font-semibold">
          Step {s} of {S}
        </p>
        {step ? (
          <p>
            {step.text}
            {step.kind === 'eliminate' && step.ell !== undefined ? <span className="font-mono"> (ℓ{step.i}{step.k} = {fmt(step.ell, 3)})</span> : null}
            {step.note ? ` — ${step.note}` : ''}
          </p>
        ) : (
          <p>Start: the augmented matrix [A b]. Press “Next step”.</p>
        )}
        {step?.equation ? <p className="font-mono">{step.equation}</p> : null}
        <p>
          Pivots so far: {state.pivots.length ? state.pivots.map((p) => fmt(p, 3)).join(', ') : '—'}
          {state.pivots.length === 3 ? <> · product of pivots = {fmt(state.pivots.reduce((a, c) => a * c, 1), 3)} (this is ± the determinant, Chapter 10)</> : null}
        </p>
        <p>Multipliers so far: {state.multipliers.length ? state.multipliers.map((m) => `ℓ${m.i}${m.k} = ${fmtTrim(m.ell)}`).join(', ') : '—'}</p>
        <p>{mismatch < 1e-9 ? 'M·[A b] = current matrix: ✓' : `M·[A b] ≠ current matrix: mismatch ${fmtTrim(mismatch, 6)}`}</p>
        {finished && run.failure ? (
          <>
            <p className="font-semibold text-accent">{run.failure.message}</p>
            {run.failure.consequence ? <p>{run.failure.consequence}</p> : null}
          </>
        ) : null}
        {solved && ax ? (
          <p>
            Solution x = ({run.solution!.map((x) => fmt(x, 3)).join(', ')}); check A x = ({ax.map((x) => fmt(x, 3)).join(', ')})
          </p>
        ) : null}
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f2-2 ───────────────────────── */

const tintGrid = (rows: number, cols: number, f: (i: number, j: number) => CellTint | null): (CellTint | null)[][] => Array.from({ length: rows }, (_, i) => Array.from({ length: cols }, (_, j) => f(i, j)))

function ProductPanel({ title, mode, text }: { title: string; mode: 'entries' | 'columns' | 'rows'; text: string }) {
  const a: CellTint = { series: 'lib-c1', opacity: mode === 'columns' ? 0.12 : 0.25 }
  const tA = tintGrid(3, 2, (i) => (mode === 'columns' ? a : (mode === 'entries' && i === 1) || (mode === 'rows' && i === 2) ? a : null))
  const tB = tintGrid(2, 3, (_, j) => (mode === 'rows' ? { series: 'lib-c2', opacity: 0.12 } : (mode === 'entries' && j === 2) || (mode === 'columns' && j === 1) ? { series: 'lib-c2', opacity: 0.25 } : null))
  const tAB = tintGrid(3, 3, (i, j) => (mode === 'entries' ? (i === 1 && j === 2 ? { series: 'lib-c3', opacity: 0.35 } : null) : mode === 'columns' ? (j === 1 ? { series: 'lib-c3', opacity: 0.25 } : null) : i === 2 ? { series: 'lib-c3', opacity: 0.25 } : null))
  return (
    <Panel title={title} footer={<span className="font-mono text-xs [overflow-wrap:anywhere]">{text}</span>}>
      <Plane bare x={[-0.5, 6.5]} y={[-0.5, 6]} maxHeight={330} label={`Product AB drawn as three grids: A at the left, B above, AB at the lower right. ${text}`}>
        <MatrixCells values={F22_A} x0={0} yTop={3} tints={tA} />
        <MatrixCells values={F22_B} x0={3} yTop={5.5} tints={tB} />
        <MatrixCells values={F22_AB} x0={3} yTop={3} tints={tAB} />
        <PlaneText at={[1, 3.3]} anchor="middle" className="fill-ink-muted text-[12px]">A</PlaneText>
        <PlaneText at={[4.5, 5.8]} anchor="middle" className="fill-ink-muted text-[12px]">B</PlaneText>
        <PlaneText at={[4.5, -0.3]} anchor="middle" className="fill-ink-muted text-[12px]">AB</PlaneText>
      </Plane>
    </Panel>
  )
}

function F22() {
  const l1 = rankOneLayer(F22_A, F22_B, 0)
  const l2 = rankOneLayer(F22_A, F22_B, 1)
  const t = (series: 'lib-c1' | 'lib-c2' | 'lib-c3') => tintGrid(3, 3, () => ({ series, opacity: 0.2 }))
  return (
    <Fig
      id="f2-2"
      number="2.3"
      title="Four ways to multiply the same two matrices: by entries, by columns, by rows, and by columns times rows."
      note="The same product AB, organised four ways. Highlighted pieces of A (c1) and B (c2) produce the highlighted part of AB (c3): one entry from a row and a column, one column of AB from the columns of A, one row of AB from the rows of B, and the whole of AB as the sum of two rank-one layers."
    >
      <PanelGrid>
        <ProductPanel title="1. Entries" mode="entries" text="(AB)23 = 0·1 + 1·(−2) = −2" />
        <ProductPanel title="2. Columns" mode="columns" text="column 2 of AB = 0·(1, 0, 3) + 3·(2, 1, −1) = (6, 3, −3)" />
        <ProductPanel title="3. Rows" mode="rows" text="row 3 of AB = 3·[2 0 1] − 1·[1 3 −2] = [5 −3 5]" />
        <Panel title="4. Columns times rows" footer={<span className="font-mono text-xs [overflow-wrap:anywhere]">column 1 of A × row 1 of B + column 2 of A × row 2 of B = AB</span>}>
          <WidthBox>
            {(width) =>
              // In a very narrow panel three 3×3 grids side by side get cells too small for their entries: stack them.
              width < 260 ? (
                <Plane bare x={[-0.5, 3.5]} y={[-0.3, 14.2]} maxHeight={470} label="AB as the sum of two rank-one layers, stacked: column 1 of A times row 1 of B, plus column 2 of A times row 2 of B, equals AB">
                  <MatrixCells values={l1} x0={0} yTop={13.4} tints={tintGrid(3, 3, () => ({ series: 'lib-c1', opacity: 0.2 }))} />
                  <MatrixCells values={l2} x0={0} yTop={8.2} tints={tintGrid(3, 3, () => ({ series: 'lib-c2', opacity: 0.2 }))} />
                  <MatrixCells values={F22_AB} x0={0} yTop={3} tints={t('lib-c3')} />
                  <PlaneText at={[1.5, 9.6]} anchor="middle" className="fill-ink text-[16px]" offset={[0, 5]}>+</PlaneText>
                  <PlaneText at={[1.5, 4.4]} anchor="middle" className="fill-ink text-[16px]" offset={[0, 5]}>=</PlaneText>
                  <PlaneText at={[1.5, 13.65]} anchor="middle" className="fill-ink-muted text-[11px]">layer 1</PlaneText>
                  <PlaneText at={[1.5, 8.45]} anchor="middle" className="fill-ink-muted text-[11px]">layer 2</PlaneText>
                  <PlaneText at={[1.5, 3.25]} anchor="middle" className="fill-ink-muted text-[11px]">AB</PlaneText>
                </Plane>
              ) : (
                <Plane bare x={[-0.5, 11.5]} y={[-0.5, 3.8]} maxHeight={330} label="AB as the sum of two rank-one layers: column 1 of A times row 1 of B, plus column 2 of A times row 2 of B">
                  <MatrixCells values={l1} x0={0} yTop={3} tints={tintGrid(3, 3, () => ({ series: 'lib-c1', opacity: 0.2 }))} />
                  <MatrixCells values={l2} x0={4} yTop={3} tints={tintGrid(3, 3, () => ({ series: 'lib-c2', opacity: 0.2 }))} />
                  <MatrixCells values={F22_AB} x0={8} yTop={3} tints={t('lib-c3')} />
                  <PlaneText at={[3.5, 1.5]} anchor="middle" className="fill-ink text-[16px]" offset={[0, 5]}>+</PlaneText>
                  <PlaneText at={[7.5, 1.5]} anchor="middle" className="fill-ink text-[16px]" offset={[0, 5]}>=</PlaneText>
                  <PlaneText at={[1.5, 3.2]} anchor="middle" className="fill-ink-muted text-[11px]">layer 1</PlaneText>
                  <PlaneText at={[5.5, 3.2]} anchor="middle" className="fill-ink-muted text-[11px]">layer 2</PlaneText>
                  <PlaneText at={[9.5, 3.2]} anchor="middle" className="fill-ink-muted text-[11px]">AB</PlaneText>
                </Plane>
              )
            }
          </WidthBox>
        </Panel>
      </PanelGrid>
    </Fig>
  )
}

/* ───────────────────────── f2-3 ───────────────────────── */

function F23() {
  const n: Vec2 = [-1 / Math.sqrt(10), 3 / Math.sqrt(10)]
  const o = 0.12
  const out0: Vec2 = [n[0] * o, n[1] * o]
  const out1: Vec2 = [6 + n[0] * o, 2 + n[1] * o]
  const back0: Vec2 = [6 - n[0] * o, 2 - n[1] * o]
  const back1: Vec2 = [-n[0] * o, -n[1] * o]
  return (
    <Fig
      id="f2-3"
      number="2.4"
      title="Why A = [[3, 6], [1, 2]] has no inverse: its columns lie on one line, and a nonzero combination of them returns to zero."
      note="Every combination of the columns of A stays on the dashed line, so no matrix B can make AB = I: the columns of I (the c3 dots) are off the line. The thin path out along 2·col1 and back along −col2 ends at the origin, which is the equation A(2, −1) = 0 with a nonzero vector, the second reason A has no inverse."
    >
      <WidthBox>
        {(width) => {
          const narrow = width < 520
          return (
            <>
              <Plane x={[-1, 7]} y={[-1.5, 3]} tickStep={1} label="Columns col 1 = (3, 1) and col 2 = (6, 2) of A on the line y = x/3. The path 2·col1 out and −col2 back returns to the origin. The columns e1 = (1, 0) and e2 = (0, 1) of the identity are off the line.">
                <SeriesLine p={[0, 0]} d={[3, 1]} series="lib-c4" dashed width={2} />
                {narrow ? null : <PlaneText at={[6.95, 2.8]} anchor="end" series="lib-c4">all combinations of the columns (y = x/3)</PlaneText>}
                <Arrow to={[6, 2]} series="lib-c2" width={2} />
                <Arrow to={[3, 1]} series="lib-c1" width={3} />
                <PlaneText at={[6.3, 1.5]} anchor="middle" series="lib-c2">{narrow ? 'col 2' : 'col 2 = (6, 2)'}</PlaneText>
                <PlaneText at={[3.4, 0.45]} anchor="middle" series="lib-c1">{narrow ? 'col 1' : 'col 1 = (3, 1)'}</PlaneText>
                <Arrow from={out0} to={out1} series="lib-ink" width={1.5} />
                <Arrow from={back0} to={back1} series="lib-ink" width={1.5} />
                {narrow ? null : <PlaneText at={[4.2, 2.1]} anchor="middle" className="fill-ink text-[13px]">2·col1 − col2 = 0</PlaneText>}
                <Dot at={[1, 0]} r={5} className="fill-[var(--lib-c3)]" />
                <Dot at={[0, 1]} r={5} className="fill-[var(--lib-c3)]" />
                <PlaneText at={[1, 0]} offset={[8, 32]}>{narrow ? 'e1' : 'e1 = column 1 of I'}</PlaneText>
                <PlaneText at={[0, 1]} offset={[9, -2]}>{narrow ? 'e2' : 'e2 = column 2 of I'}</PlaneText>
              </Plane>
              {narrow ? (
                <LegendList>
                  <LegendItem series="lib-ink">2·col1 − col2 = 0: out along 2·col1, back along −col2</LegendItem>
                  <LegendItem series="lib-c4">all combinations of the columns (y = x/3)</LegendItem>
                  <LegendItem series="lib-c3">e1 = column 1 of I, e2 = column 2 of I</LegendItem>
                </LegendList>
              ) : null}
            </>
          )
        }}
      </WidthBox>
    </Fig>
  )
}

export function Ch02Visual({ id }: { id: string }) {
  switch (id) {
    case 'f2-1':
      return <F21 />
    case 'i2-1':
      return <I21 />
    case 'f2-2':
      return <F22 />
    case 'f2-3':
      return <F23 />
    default:
      return null
  }
}

