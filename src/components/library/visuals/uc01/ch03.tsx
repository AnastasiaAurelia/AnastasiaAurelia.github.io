import { useMemo, useState } from 'react'
import { ResetButton, Toggle } from '@/components/long-form/chart-kit'
import {
  ActionButton,
  ButtonRow,
  CellMatrix,
  FnPlot,
  LegendItem,
  MatrixCells,
  MatrixInput,
  Plane,
  PlaneText,
  WidthBox,
  fmtTrim,
  usePlane,
  type CellStyle,
  type CellTint,
} from '@/components/library/viz-kit'
import { Fig, LegendList, Lines } from './shared'
import { dInvUEqualsLT, F31_A, F31_L_COLS, F31_LAYERS, F31_U_ROWS, fmtResidual, isSymmetric, LU_DEFAULT, LU_PRESETS, luFactor, luStateAt, stageCostTotal, cubicApprox, costRatio, type PivotRule } from './math-ch03'
import { matMul } from './math-ch02'

/* ───────────────────────── f3-1 ───────────────────────── */

const vec = (v: number[]) => `(${v.map((x) => fmtTrim(x)).join(', ')})`

function F31() {
  const tint = (k: number): (CellTint | null)[][] =>
    Array.from({ length: 3 }, (_, i) =>
      Array.from({ length: 3 }, (_, j) => {
        if (k === 0) return { series: 'lib-c1', opacity: 0.25 } as CellTint
        if (k === 1) return i >= 1 && j >= 1 ? ({ series: 'lib-c2', opacity: 0.25 } as CellTint) : null
        return i === 2 && j === 2 ? ({ series: 'lib-c3', opacity: 0.3 } as CellTint) : null
      }),
    )
  const muted = (k: number): boolean[][] => Array.from({ length: 3 }, (_, i) => Array.from({ length: 3 }, (_, j) => i < k || j < k))
  const x0s = [0, 4, 8]
  return (
    <Fig
      id="f3-1"
      number="3.1"
      title="A = LU as a sum of three layers: each stage of elimination removes one column of L times one row of U."
      note="Each stage of elimination subtracts one layer, a column of multipliers (with a 1 on the pivot row) times the pivot row. The nonzero part of the layers shrinks, so the columns ℓ1, ℓ2, ℓ3 form a lower triangular L and the rows u1, u2, u3 form an upper triangular U; adding the layers back gives A = LU."
    >
      <WidthBox>
        {(width) => {
          const narrow = width < 520
          // One schematic on wide screens; on narrow ones it is split in two planes (layers 1 + 2, then layer 3 = A) so cells stay readable.
          const groups: { x: [number, number]; ks: number[]; showA: boolean; syms: [number, string][] }[] = narrow
            ? [
                { x: [-0.5, 8], ks: [0, 1], showA: false, syms: [[3.5, '+'], [7.5, '+']] },
                { x: [7.5, 15.5], ks: [2], showA: true, syms: [[11.5, '=']] },
              ]
            : [{ x: [-0.5, 15.5], ks: [0, 1, 2], showA: true, syms: [[3.5, '+'], [7.5, '+'], [11.5, '=']] }]
          return (
            <>
              {groups.map((g) => (
                <Plane key={g.ks.join()} bare x={g.x} y={[-1.6, 4.6]} label="A as the sum of three layers: column 1 of L times row 1 of U, plus column 2 of L times row 2 of U, plus column 3 of L times row 3 of U, equal to A">
                  {g.ks.map((k) => (
                    <g key={k}>
                      <MatrixCells values={F31_LAYERS[k]} x0={x0s[k]} yTop={3} tints={tint(k)} muted={muted(k)} />
                      <PlaneText at={[x0s[k] + 1.5, 4.3]} anchor="middle" className="fill-ink text-[12px] font-semibold">{`ℓ${k + 1} u${k + 1}ᵀ`}</PlaneText>
                      {narrow ? null : (
                        <>
                          <PlaneText at={[x0s[k] + 1.5, 3.95]} anchor="middle" className="fill-ink-muted text-[11px]">{`column ${vec(F31_L_COLS[k])}`}</PlaneText>
                          <PlaneText at={[x0s[k] + 1.5, 3.6]} anchor="middle" className="fill-ink-muted text-[11px]">{`times row ${vec(F31_U_ROWS[k])}`}</PlaneText>
                        </>
                      )}
                      <PlaneText at={[x0s[k] + 1.5, -0.6]} anchor="middle" className="fill-ink-muted text-[11px]">{narrow ? `stage ${k + 1}` : `stage ${k + 1} removes`}</PlaneText>
                      <PlaneText at={[x0s[k] + 1.5, -1.05]} anchor="middle" className="fill-ink-muted text-[11px]">{narrow ? `${3 - k} by ${3 - k}` : `layer ${k + 1} (${3 - k} by ${3 - k})`}</PlaneText>
                    </g>
                  ))}
                  {g.showA ? (
                    <>
                      <MatrixCells values={F31_A} x0={12} yTop={3} />
                      <PlaneText at={[13.5, 3.8]} anchor="middle" className="fill-ink text-[12px] font-semibold">A</PlaneText>
                    </>
                  ) : null}
                  {g.syms.map(([x, t]) => (
                    <PlaneText key={x} at={[x, 1.5]} anchor="middle" className="fill-ink text-[16px]" offset={[0, 5]}>{t}</PlaneText>
                  ))}
                </Plane>
              ))}
              {narrow ? (
                <LegendList>
                  {F31_L_COLS.map((c, k) => (
                    <LegendItem key={k} series={(['lib-c1', 'lib-c2', 'lib-c3'] as const)[k]}>
                      {`ℓ${k + 1} u${k + 1}ᵀ: column ${vec(c)} times row ${vec(F31_U_ROWS[k])}`}
                    </LegendItem>
                  ))}
                </LegendList>
              ) : null}
            </>
          )
        }}
      </WidthBox>
    </Fig>
  )
}

/* ───────────────────────── f3-2 ───────────────────────── */

/** Bars [j, j+1] × [0, j²], j = 1 … 9, with an ink-muted outline. */
function CostBars() {
  const { sx, sy } = usePlane()
  return (
    <g>
      {Array.from({ length: 9 }, (_, i) => i + 1).map((j) => (
        <polygon key={j} points={`${sx(j)},${sy(0)} ${sx(j + 1)},${sy(0)} ${sx(j + 1)},${sy(j * j)} ${sx(j)},${sy(j * j)}`} className="stroke-ink-muted" strokeWidth={1} style={{ fill: 'var(--lib-c1)', fillOpacity: 0.45 }} />
      ))}
    </g>
  )
}

function CurveArea() {
  const { sx, sy } = usePlane()
  const pts = Array.from({ length: 101 }, (_, i) => `${sx(i / 10)},${sy((i / 10) ** 2)}`)
  return <polygon points={`${sx(0)},${sy(0)} ${pts.join(' ')} ${sx(10)},${sy(0)}`} style={{ fill: 'var(--lib-c4)', fillOpacity: 0.12 }} />
}

function F32() {
  const total = stageCostTotal(10)
  const area = cubicApprox(10)
  const ratio = costRatio(10)
  const texts = [`y = x²: area 1000/3 ≈ ${fmtTrim(area, 1)}`, `bars: 1² + 2² + … + 9² = ${total}`, `ratio ${total} / ${fmtTrim(area, 1)} ≈ ${fmtTrim(ratio, 3)}`]
  return (
    <Fig
      id="f3-2"
      number="3.2"
      title="Why elimination costs about n³/3: the stage costs 1², 2², …, 9² fill most of the area under y = x²."
      note={<>Each bar is the cost of one stage of eliminating a 10 by 10 matrix; the bars add up to 285 operations, close to the area 1000/3 under the curve y = x². For n = 100 the ratio of the exact count to n³/3 is already {fmtTrim(costRatio(100), 3)}, and for n = 1000 it is {fmtTrim(costRatio(1000), 4)}.</>}
    >
      <WidthBox>
        {(width) => {
          const narrow = width < 520
          return (
            <>
              <p className="mb-1 text-xs text-ink-muted">Vertical axis: operations</p>
              <Plane equal={false} aspect={0.625} x={[0, 10.6]} y={[0, 105]} tickStep={[1, 20]} label="Bars of height 1, 4, 9, 16, 25, 36, 49, 64 and 81 for stages 1 to 9 of a 10 by 10 elimination, under the curve y = x squared. The bars total 285, the area under the curve is about 333.3, ratio 0.855.">
                <CurveArea />
                <CostBars />
                <FnPlot f={(x) => (x <= 10 ? x * x : NaN)} series="lib-c3" width={2.5} samples={200} />
                {narrow ? null : (
                  <>
                    <PlaneText at={[5.6, 94]}>{texts[0]}</PlaneText>
                    <PlaneText at={[2.2, 60]}>{texts[1]}</PlaneText>
                    <PlaneText at={[2.2, 48]}>{texts[2]}</PlaneText>
                  </>
                )}
              </Plane>
              <p className="mt-1 text-right text-xs text-ink-muted">Horizontal axis: stage size j (rows below the pivot)</p>
              {narrow ? (
                <Lines mono>
                  {texts.map((t) => (
                    <p key={t}>{t}</p>
                  ))}
                </Lines>
              ) : null}
            </>
          )
        }}
      </WidthBox>
    </Fig>
  )
}

/* ───────────────────────── i3-1 ───────────────────────── */

const copyM = (A: number[][]) => A.map((r) => r.slice())
const isIdentity = (P: number[][]) => P.every((r, i) => r.every((v, j) => v === (i === j ? 1 : 0)))

function I31() {
  const [A, setA] = useState<number[][]>(copyM(LU_DEFAULT))
  const [rule, setRule] = useState<PivotRule>('course')
  const [s, setS] = useState(0)
  const run = useMemo(() => luFactor(A, rule), [A, rule])
  const S = run.steps.length
  const state = luStateAt(run, s)
  const step = state.step
  const finished = s >= S
  const edit = (m: number[][]) => {
    setA(m)
    setS(0)
  }
  const elimDone = run.steps.slice(0, s).filter((t) => t.kind === 'eliminate').length
  const finishedRows = step ? step.finishedRows : 0
  const cell = (i: number, j: number): CellStyle | undefined => {
    const st: CellStyle = {}
    if (j < i) {
      if (j < elimDone) {
        st.tint = 'lib-c2'
        st.opacity = 0.25
        st.italic = true
      } else st.muted = true
    } else if (i >= finishedRows) st.muted = true
    if (step?.exchangedRows.includes(i)) {
      st.tint = 'lib-c4'
      st.opacity = 0.25
    }
    if (i === j && i < state.pivots.length) st.outline = 'lib-c1'
    return st
  }
  const done = finished && run.outcome !== 'stopped'
  const sym = isSymmetric(A)
  const ok = done && run.residual !== null && run.residual < 1e-9
  const PA = run.P ? matMul(run.P, A) : null
  const threePivots = run.outcome === 'done'
  return (
    <Fig
      id="i3-1"
      number="3.3"
      kind="Interactive"
      title="LU explorer: factor a 3 by 3 matrix stage by stage and see when a row exchange forces PA = LU."
      note="Each step either exchanges two rows or eliminates one column; multipliers are stored below the diagonal in the same array, so when the run ends the array holds L (below) and U (on and above the diagonal), and the row order gives P with PA = LU. The toggle switches from the course rule (exchange only for a zero pivot) to the software rule (always take the largest available pivot), which exchanges rows more often."
    >
      <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
        <MatrixInput label="A" value={A} onChange={edit} />
        <Toggle
          label="Pivot rule"
          value={rule}
          onChange={(x) => {
            setRule(x as PivotRule)
            setS(0)
          }}
          options={[
            { value: 'course', label: 'exchange only when the pivot is 0 (course)' },
            { value: 'largest', label: 'largest available pivot (software)' },
          ]}
        />
      </div>
      <ButtonRow label="Presets">
        {LU_PRESETS.map((p) => (
          <ActionButton key={p.label} onClick={() => edit(copyM(p.A))}>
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
        <ResetButton
          onClick={() => {
            setA(copyM(LU_DEFAULT))
            setRule('course')
            setS(0)
          }}
        />
      </ButtonRow>

      <div className="mt-6">
        <CellMatrix m={state.W} label="Working array: U on and above the diagonal, multipliers below" caption="working array (U on/above the diagonal, multipliers below)" cellStyle={cell} />
        <p className="mt-2 text-sm text-ink-muted">rows of A in order ({state.perm.join(', ')})</p>
      </div>

      <Lines>
        <p className="font-semibold">
          Step {s} of {S}
        </p>
        <p>{step ? step.text : 'Start: the matrix A. Press “Next step”.'}</p>
        <p>
          Pivots so far: {state.pivots.length ? state.pivots.map((p) => fmtTrim(p)).join(', ') : '—'} · row exchanges used: {state.exchanges}
        </p>
        {finished && run.outcome === 'stopped' ? <p className="font-semibold text-accent">{`No nonzero pivot is available in column ${run.stoppedColumn}, so A is singular. Elimination stops here (Chapter 5 continues past such a column).`}</p> : null}
        {finished && run.outcome === 'zero-last-pivot' ? <p className="font-semibold text-accent">The last pivot is 0: PA = LU still holds, but U has a zero on its diagonal, so A is singular.</p> : null}
        {done && run.product !== null && run.det !== null ? (
          <>
            <p>product of pivots = {fmtTrim(run.product)}</p>
            <p>
              det A = (−1)^{run.s} × product = {fmtTrim(run.det)} (Chapter 10)
            </p>
            <p>
              check: largest entry of |PA − LU| = {fmtResidual(run.residual ?? NaN)} {ok ? '✓' : ''}
            </p>
          </>
        ) : null}
        {done && threePivots && sym && run.L && run.U && run.P ? (
          <>
            <p>{isIdentity(run.P) && dInvUEqualsLT(run.L, run.U) ? 'D⁻¹U = Lᵀ ✓' : 'D⁻¹U ≠ Lᵀ'}</p>
            {PA && !isSymmetric(PA) ? <p>PA is not symmetric</p> : null}
          </>
        ) : null}
      </Lines>

      {done && run.P && run.L && run.U ? (
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-4">
          <CellMatrix m={run.P} label="P" caption="P" />
          <CellMatrix m={A} label="A" caption="A" />
          <span className="text-ink">=</span>
          <CellMatrix m={run.L} label="L" caption="L" />
          <CellMatrix m={run.U} label="U" caption="U" />
          <p className="basis-full text-sm font-semibold text-ink">PA = LU</p>
        </div>
      ) : null}
    </Fig>
  )
}

export function Ch03Visual({ id }: { id: string }) {
  switch (id) {
    case 'f3-1':
      return <F31 />
    case 'f3-2':
      return <F32 />
    case 'i3-1':
      return <I31 />
    default:
      return null
  }
}

