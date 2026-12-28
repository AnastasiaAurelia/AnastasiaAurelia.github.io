import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, ResetButton, SliderField } from '@/components/long-form/chart-kit'
import {
  Arrow,
  ButtonRow,
  CellGrid,
  Dot,
  DragPoint,
  FnPlot,
  LegendItem,
  MatrixInput,
  ParamPlot,
  Plane,
  PlaneText,
  Poly,
  Segment,
  WidthBox,
  SeriesLine,
  StrictSliderField,
  fmt,
  fmtTrim,
  usePlane,
  type TextCell,
  type Vec2,
} from '@/components/library/viz-kit'
import { Fig, LegendList, Lines, Panel, PanelGrid } from './shared'
import type { M2 } from './linalg'
import {
  F152_WINDOW,
  F154,
  I151_DEFAULT_M,
  I151_PRESETS,
  I152_PRESETS,
  POINTS_152,
  blockCounts,
  blockRanges,
  figure151,
  fourthRootsOfEps,
  jordanMatrix,
  parabolaD,
  parseBlocks,
  rankSequence,
  similarity,
  verdict152,
  type MatrixInfo,
} from './math-ch15'

const SUP: Record<string, string> = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' }
const sup = (n: number): string => String(n).replace(/\d/g, (d) => SUP[d])
const useCompact = (): boolean => usePlane().width < 460
const SELECT_CLASS = 'rounded-sm border border-line-strong bg-paper px-2 py-1.5 text-sm text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-focus'

/* ───────────────────────── f15-1 ───────────────────────── */

const X_WIN: [number, number] = [-4, 13]
const Y_WIN: [number, number] = [-1.5, 8.5]

function Arrows151({ coords }: { coords: boolean }) {
  const compact = useCompact()
  return (
    <>
      <Arrow to={[3, 1]} series="lib-c1" width={3} label="x" labelOffset={[-4, -10]} />
      <Arrow to={[11, 7]} series="lib-c2" width={3} label="Ax" labelOffset={[-22, -8]} />
      {coords ? null : (
        <>
          <PlaneText at={[3, 1]} anchor="start" offset={[8, 18]} className="fill-ink text-[12px]">{compact ? '(3, 1)' : 'x = (3, 1)'}</PlaneText>
          <PlaneText at={[11, 7]} anchor="end" offset={[-8, 22]} className="fill-ink text-[12px]">{compact ? '(11, 7)' : 'Ax = (11, 7)'}</PlaneText>
        </>
      )}
    </>
  )
}

function F151() {
  const r = useMemo(() => figure151(), [])
  return (
    <Fig
      id="f15-1"
      number="15.1"
      title="One linear map, two coordinate systems: A on the square grid and B = M⁻¹AM on the slanted grid."
      note="Both panels show the same arrows: the input x and its image Ax. On the left their coordinates are read on the square grid, giving A; on the right they are read on the slanted grid built from m₁ = (1, 0) and m₂ = (2, 1), giving B = M⁻¹AM. The output lies 3 steps backwards along m₁ and 7 steps along m₂, which is where the −4 and the 6 in B come from."
    >
      <div className="space-y-8">
        <Panel title="standard basis: matrix A = [[3, 2], [1, 4]]" footer={<p>x = (3, 1) ↦ Ax = (11, 7).</p>}>
          <Plane x={X_WIN} y={Y_WIN} grid={false} tickStep={1} maxHeight={340} label="Square grid with the input arrow x = (3, 1) and its image Ax = (11, 7) under A = [[3, 2], [1, 4]]">
            {Array.from({ length: 18 }, (_, i) => <SeriesLine key={`v${i}`} p={[X_WIN[0] + i, 0]} d={[0, 1]} series="lib-c3" width={1} opacity={0.4} />)}
            {Array.from({ length: 11 }, (_, j) => <SeriesLine key={`h${j}`} p={[0, Y_WIN[0] + 0.5 + j]} d={[1, 0]} series="lib-c3" width={1} opacity={0.4} />)}
            <Arrows151 coords={false} />
          </Plane>
        </Panel>
        <Panel title={`basis m1, m2: matrix B = M⁻¹AM = [[${r.B[0][0]}, ${r.B[0][1]}], [${r.B[1][0]}, ${r.B[1][1]}]]`} footer={<p>In the new coordinates x = (1, 1) ↦ B(1, 1) = (−3, 7), and M(−3, 7) = (11, 7).</p>}>
          <WidthBox>
          {(w) => {
            const tiny = w < 300 // very narrow: fewer annotations, taller plane (the legend carries the rest)
            return (
          <Plane x={X_WIN} y={Y_WIN} bare equal={!tiny} aspect={0.95} maxHeight={340} label="Slanted grid built from m1 = (1, 0) and m2 = (2, 1). The same arrows x = (3, 1) and Ax = (11, 7) are reached by dashed coordinate paths: x is 1 step along m1 then 1 along m2; Ax is 3 steps back along m1 then 7 along m2">
            {Array.from({ length: 34 }, (_, i) => <SeriesLine key={`s${i}`} p={[-20 + i, 0]} d={[2, 1]} series="lib-c3" width={1} opacity={0.45} />)}
            {Array.from({ length: 10 }, (_, i) => <SeriesLine key={`t${i}`} p={[0, -1 + i]} d={[1, 0]} series="lib-c3" width={1} opacity={0.45} />)}
            <Segment a={[X_WIN[0], 0]} b={[X_WIN[1], 0]} className="stroke-ink-muted" width={1.25} />
            {(tiny ? [] : [-3, 0, 3, 6, 9, 12]).map((k) => (
              <PlaneText key={k} at={[k, 0]} anchor="middle" offset={[0, 16]} className="fill-ink-muted text-[11px]">{`y1 = ${fmtTrim(k)}`}</PlaneText>
            ))}
            {(tiny ? [] : [1, 2, 3, 4]).map((j) => (
              <PlaneText key={j} at={[2 * j, j]} anchor="end" offset={[-8, -6]} className="fill-ink-muted text-[11px]">{`y2 = ${j}`}</PlaneText>
            ))}
            <Segment a={[0, 0]} b={[1, 0]} className="stroke-[var(--lib-c4)]" dashed width={2.5} />
            <Segment a={[1, 0]} b={[3, 1]} className="stroke-[var(--lib-c4)]" dashed width={2.5} />
            <Segment a={[0, 0]} b={[-3, 0]} className="stroke-[var(--lib-c4)]" dashed width={2.5} />
            <Segment a={[-3, 0]} b={[11, 7]} className="stroke-[var(--lib-c4)]" dashed width={2.5} />
            <PlaneText at={[-1.5, 0]} anchor="middle" offset={[0, -8]} series="lib-c4">−3 m1</PlaneText>
            <PlaneText at={[4, 3.5]} anchor="start" offset={[8, 14]} series="lib-c4">+7 m2</PlaneText>
            <Arrows151 coords />
            {tiny ? null : <PlaneText at={[3, 1]} anchor="start" offset={[8, 18]} className="fill-ink text-[12px]">new coords (1, 1)</PlaneText>}
            {tiny ? null : <PlaneText at={[11, 7]} anchor="end" offset={[-8, 22]} className="fill-ink text-[12px]">new coords (−3, 7)</PlaneText>}
            <Arrow to={[1, 0]} series="lib-ink" width={3.5} label={tiny ? 'm1' : 'm1 = (1, 0)'} labelOffset={tiny ? [-4, 18] : [-70, 20]} />
            <Arrow to={[2, 1]} series="lib-ink" width={3.5} label={tiny ? 'm2' : 'm2 = (2, 1)'} labelOffset={tiny ? [-26, 4] : [-90, 4]} />
          </Plane>
            )
          }}
          </WidthBox>
        </Panel>
      </div>
      <LegendList>
        <LegendItem series="lib-c1">input arrow x = (3, 1) = 1·m1 + 1·m2</LegendItem>
        <LegendItem series="lib-c2">output arrow Ax = (11, 7) = −3·m1 + 7·m2</LegendItem>
        <LegendItem series="lib-c4">coordinate paths along the slanted grid (dashed)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f15-2 ───────────────────────── */

const PARABOLA: Vec2[] = Array.from({ length: 201 }, (_, i) => {
  const T = F152_WINDOW.T[0] + ((F152_WINDOW.T[1] - F152_WINDOW.T[0]) * i) / 200
  return [T, parabolaD(T)]
})

function SplitDot({ at }: { at: Vec2 }) {
  const { sx, sy } = usePlane()
  const cx = sx(at[0])
  const cy = sy(at[1])
  const r = 8
  return (
    <g>
      <path d={`M${cx - r},${cy} A${r},${r} 0 0 1 ${cx + r},${cy} Z`} style={{ fill: 'var(--lib-c4)' }} />
      <path d={`M${cx - r},${cy} A${r},${r} 0 0 0 ${cx + r},${cy} Z`} className="fill-ink" />
      <circle cx={cx} cy={cy} r={r} className="fill-none stroke-paper" strokeWidth={1.5} />
    </g>
  )
}

function F152Drawing() {
  const compact = useCompact()
  const tiny = usePlane().width < 260 // very narrow: region names only
  const [p1, p2, p3, p4] = POINTS_152
  return (
    <>
      <Poly pts={[...PARABOLA, [12, -6], [-2, -6]]} series="lib-c1" opacity={0.07} width={0} />
      <Poly pts={[...PARABOLA, [12, 36], [-2, 36]]} series="lib-c3" opacity={0.08} width={0} />
      <FnPlot f={parabolaD} series="lib-c4" width={2.5} samples={200} />
      <PlaneText at={[8, 16]} anchor="start" offset={[-34, -18]} className="fill-ink text-[12px]">D = T²/4</PlaneText>
      <PlaneText at={[11.8, -4.6]} anchor="end" className="fill-ink-muted text-[12px]">{tiny ? 'real' : compact ? 'real, distinct' : 'real, distinct eigenvalues'}</PlaneText>
      {tiny ? null : <PlaneText at={[11.8, -2.2]} anchor="end" className="fill-ink-muted text-[12px]">one family per point</PlaneText>}
      <PlaneText at={[-1.8, 34]} anchor="start" className="fill-ink-muted text-[12px]">{tiny ? 'complex' : compact ? 'complex eigenvalues' : 'complex eigenvalues: one family per point'}</PlaneText>
      <Dot at={[p1.T, p1.D]} r={6} label={compact ? '' : '[[3, 2], [1, 4]]: λ = 5, 2'} labelOffset={[10, 4]} />
      <Dot at={[p3.T, p3.D]} r={6} label={compact ? '' : '[[1, −2], [1, 3]]: λ = 2 ± i'} labelOffset={[-10, -12]} />
      <Dot at={[p4.T, p4.D]} r={6} label={compact ? '' : '[[1, 2], [2, 1]]: λ = 3, −1'} labelOffset={[10, 4]} />
      <SplitDot at={[p2.T, p2.D]} />
      {compact ? null : (
        <>
          <PlaneText at={[p2.T, p2.D]} anchor="end" offset={[-14, -4]} className="fill-ink text-[12px]">λ = 5 twice: {'{5I}'} alone</PlaneText>
          <PlaneText at={[p2.T, p2.D]} anchor="end" offset={[-14, 12]} className="fill-ink text-[12px]">and the family of [[5, 1], [0, 5]]</PlaneText>
        </>
      )}
    </>
  )
}

function F152() {
  return (
    <Fig
      id="f15-2"
      number="15.2"
      title="A map of all 2 by 2 families: trace on one axis, determinant on the other."
      note="Every 2 by 2 matrix has a characteristic polynomial λ² − Tλ + D, so its eigenvalues are fixed by its trace T and determinant D. Off the parabola D = T²/4 the eigenvalues are distinct and all matrices at one point are similar. On the parabola the eigenvalue repeats and the point splits into two families: λI by itself, and every other matrix, which is similar to the Jordan block [[λ, 1], [0, λ]]."
    >
      <Plane x={F152_WINDOW.T} y={F152_WINDOW.D} equal={false} aspect={0.75} tickStep={[2, 4]} maxHeight={520} axisLabels={['trace T = λ1 + λ2', 'determinant D = λ1 λ2']} label="Trace–determinant plane with the parabola D = T²/4. Below it, real distinct eigenvalues; above it, complex eigenvalues. Marked points: (7, 10) for A = [[3, 2], [1, 4]]; (4, 5) for [[1, −2], [1, 3]]; (2, −3) for [[1, 2], [2, 1]]; and (10, 25) on the parabola, where λ = 5 twice and two families meet">
        <F152Drawing />
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">below the parabola: real, distinct eigenvalues: one family per point</LegendItem>
        <LegendItem series="lib-c3">above the parabola: complex eigenvalues: one family per point</LegendItem>
        <LegendItem series="lib-c4">on the parabola: repeated eigenvalue: two families per point</LegendItem>
        <li>(10, 25): λ = 5 twice; {'{5I}'} alone, and the family of J₂(5) = [[5, 1], [0, 5]], which contains [[6, 1], [−1, 4]] and [[5, 100], [0, 5]].</li>
        <li>(2, −3) also holds [[3, 6], [0, −1]] (Exercises 2–3).</li>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i15-1 ───────────────────────── */

const cmpMat = (a: M2, b: M2): boolean => a.every((r, i) => r.every((v, j) => v === b[i][j]))

function eigenText(info: MatrixInfo): string {
  const e = info.eig
  if (e.kind === 'complex') return `${fmtTrim(e.re, 3)} ± ${fmtTrim(e.im, 3)}i`
  if (e.kind === 'repeated') return `${fmtTrim(e.values[0], 3)} (repeated: λ = T/2)`
  return e.values.map((v) => fmtTrim(v, 3)).join(', ')
}

function dirText(info: MatrixInfo): ReactNode {
  if (info.scalar) return `every direction is an eigenvector (2 independent)`
  if (info.eig.kind === 'complex') return 'no real eigenvectors'
  return info.lines.map((l) => `${fmt(l.deg)}° (λ = ${fmtTrim(l.lambda, 3)})`).join('; ')
}

function EigenLines({ info, dashed }: { info: MatrixInfo; dashed: boolean }) {
  return (
    <>
      {info.lines.map((l) => (
        <SeriesLine key={l.role} p={[0, 0]} d={l.vec} series={l.role === 'larger' ? 'lib-c1' : l.role === 'smaller' ? 'lib-c2' : 'lib-c4'} dashed={dashed} width={dashed ? 2 : 2.75} />
      ))}
    </>
  )
}

function I151() {
  const [A, setA] = useState<M2>(I151_PRESETS[0].A)
  const [M, setM] = useState<M2>(I151_DEFAULT_M)
  const sim = useMemo(() => similarity(A, M), [A, M])
  const presetId = I151_PRESETS.find((p) => cmpMat(p.A, A))?.id ?? 'custom'
  const reset = () => {
    setA(I151_PRESETS[0].A)
    setM(I151_DEFAULT_M)
  }
  const setEntry = (i: 0 | 1, j: 0 | 1, v: number) => setM((m) => (i === 0 ? (j === 0 ? [[v, m[0][1]], m[1]] : [[m[0][0], v], m[1]]) : j === 0 ? [m[0], [v, m[1][1]]] : [m[0], [m[1][0], v]]))
  const MSG = 'basis entries must lie between −5 and 5'
  const mf = (i: 0 | 1, j: 0 | 1, name: string) => (
    <StrictSliderField key={name} name="entries" message={MSG} label={name} value={M[i][j]} min={-5} max={5} step={0.5} onChange={(v) => setEntry(i, j, v)} format={(x) => fmt(x, 1)} />
  )
  const m1: Vec2 = [M[0][0], M[1][0]]
  const m2: Vec2 = [M[0][1], M[1][1]]
  const setM1 = (p: Vec2) => setM((m) => [[p[0], m[0][1]], [p[1], m[1][1]]])
  const setM2 = (p: Vec2) => setM((m) => [[m[0][0], p[0]], [m[1][0], p[1]]])
  const iA = sim.infoA
  const iB = sim.infoB
  const B = sim.B
  const dash = '—'
  return (
    <Fig
      id="i15-1"
      number="15.3"
      kind="Interactive"
      title="Similarity explorer: choose M and watch B = M⁻¹AM change while its eigenvalues stay put."
      note="Choose a matrix A and a basis M (drag the two arrows or type entries). The explorer computes B = M⁻¹AM. Its entries and eigenvector directions move, but trace, determinant, eigenvalues and the eigenvector count do not; with A = 5I nothing moves at all."
    >
      <div className="flex flex-wrap items-end gap-x-6 gap-y-4">
        <label className="grid gap-1 text-sm text-ink">
          <span>Matrix A (preset)</span>
          <select
            className={SELECT_CLASS}
            value={presetId}
            onChange={(e) => {
              const p = I151_PRESETS.find((q) => q.id === e.target.value)
              if (p) setA(p.A)
            }}
          >
            {presetId === 'custom' ? <option value="custom">custom entries</option> : null}
            {I151_PRESETS.map((p) => (
              <option key={p.id} value={p.id}>{p.label}</option>
            ))}
          </select>
        </label>
        <MatrixInput label="A" value={A} onChange={(n) => setA([[n[0][0], n[0][1]], [n[1][0], n[1][1]]])} min={-10} max={10} message="Entries must be between −10 and 10." invalidMessage="Enter a number between −10 and 10." />
      </div>
      <div className="mt-5">
        <ControlGrid max={2}>
          {mf(0, 0, 'M entry m11')}
          {mf(0, 1, 'M entry m12')}
          {mf(1, 0, 'M entry m21')}
          {mf(1, 1, 'M entry m22')}
        </ControlGrid>
      </div>
      <ButtonRow label="Reset">
        <ResetButton onClick={reset} />
      </ButtonRow>
      <div className="mt-5">
        <Plane x={[-4, 4]} y={[-4, 4]} tickStep={1} maxHeight={460} label={`Plane with the basis arrows m1 = (${fmt(m1[0], 1)}, ${fmt(m1[1], 1)}) and m2 = (${fmt(m2[0], 1)}, ${fmt(m2[1], 1)}), the dashed eigenvector lines of A and the solid eigenvector lines of B`}>
          <EigenLines info={iA} dashed />
          {iB ? <EigenLines info={iB} dashed={false} /> : null}
          <Arrow to={m1} series="lib-ink" width={3} label="m1" labelOffset={[8, -8]} />
          <Arrow to={m2} series="lib-ink" width={3} label="m2" labelOffset={[8, -8]} />
          <DragPoint at={m1} onChange={setM1} label="Tip of m1" series="lib-c3" snap={0.5} step={0.5} shiftFactor={2} />
          <DragPoint at={m2} onChange={setM2} label="Tip of m2" series="lib-c3" snap={0.5} step={0.5} shiftFactor={2} />
        </Plane>
      </div>
      <LegendList>
        <LegendItem series="lib-c1">eigenvector line, larger real eigenvalue (A dashed, B solid)</LegendItem>
        <LegendItem series="lib-c2">eigenvector line, smaller real eigenvalue</LegendItem>
        <LegendItem series="lib-c4">the single eigenvector line of a repeated eigenvalue</LegendItem>
        {iA.scalar ? <li>A = λI: every direction is an eigenvector, so no lines are drawn.</li> : null}
        {iA.eig.kind === 'complex' ? <li>A has complex eigenvalues: there are no real eigenvector lines.</li> : null}
      </LegendList>
      <Lines>
        {sim.singular ? (
          <p className="font-semibold text-accent">M is singular (det M = 0): its columns are not a basis, M⁻¹ does not exist and B cannot be formed</p>
        ) : (
          <p className="font-semibold">B is similar to A: same trace, determinant and eigenvalues</p>
        )}
        <p className="font-mono">det M = {fmt(sim.detM, 3)}</p>
        <p className="font-mono">B = M⁻¹AM = {B ? `[[${fmtTrim(B[0][0])}, ${fmtTrim(B[0][1])}], [${fmtTrim(B[1][0])}, ${fmtTrim(B[1][1])}]]` : dash}</p>
        {iA.scalar ? <p>{`${fmtTrim(iA.eig.values[0])}I is alone in its family: M⁻¹(${fmtTrim(iA.eig.values[0])}I)M = ${fmtTrim(iA.eig.values[0])}I for every M`}</p> : null}
        {iA.eig.kind === 'repeated' && !iA.scalar ? <p>repeated eigenvalue: only one independent eigenvector</p> : null}
      </Lines>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[20rem] border-collapse text-sm">
          <thead>
            <tr className="border-b border-line-strong text-left text-ink-muted">
              <th className="py-1 pr-3 font-normal" />
              <th className="py-1 pr-3 font-normal">A</th>
              <th className="py-1 font-normal">B</th>
            </tr>
          </thead>
          <tbody aria-live="polite" className="align-top">
            <tr className="border-b border-line">
              <th scope="row" className="py-1 pr-3 text-left font-normal text-ink-muted">trace</th>
              <td className="py-1 pr-3 font-mono">{fmtTrim(iA.T, 3)}</td>
              <td className={`py-1 font-mono ${iB ? '' : 'text-ink-muted'}`}>{iB ? fmtTrim(iB.T, 3) : dash}</td>
            </tr>
            <tr className="border-b border-line">
              <th scope="row" className="py-1 pr-3 text-left font-normal text-ink-muted">determinant</th>
              <td className="py-1 pr-3 font-mono">{fmtTrim(iA.D, 3)}</td>
              <td className={`py-1 font-mono ${iB ? '' : 'text-ink-muted'}`}>{iB ? fmtTrim(iB.D, 3) : dash}</td>
            </tr>
            <tr className="border-b border-line">
              <th scope="row" className="py-1 pr-3 text-left font-normal text-ink-muted">eigenvalues</th>
              <td className="py-1 pr-3 font-mono">{eigenText(iA)}</td>
              <td className={`py-1 font-mono ${iB ? '' : 'text-ink-muted'}`}>{iB ? eigenText(iB) : dash}</td>
            </tr>
            <tr className="border-b border-line">
              <th scope="row" className="py-1 pr-3 text-left font-normal text-ink-muted">independent eigenvectors</th>
              <td className="py-1 pr-3 font-mono">{iA.independent}</td>
              <td className={`py-1 font-mono ${iB ? '' : 'text-ink-muted'}`}>{iB ? iB.independent : dash}</td>
            </tr>
            <tr>
              <th scope="row" className="py-1 pr-3 text-left font-normal text-ink-muted">eigenvector directions</th>
              <td className="py-1 pr-3 font-mono">{dirText(iA)}</td>
              <td className={`py-1 font-mono ${iB ? '' : 'text-ink-muted'}`}>{iB ? dirText(iB) : dash}</td>
            </tr>
          </tbody>
        </table>
      </div>
      {iB && sim.consistent !== null ? <p className="mt-2 text-sm text-ink-muted">Check: M⁻¹ times each eigenvector of A is an eigenvector of B — {sim.consistent ? '✓ consistent' : '✗ not consistent'}.</p> : null}
    </Fig>
  )
}

/* ───────────────────────── f15-3 ───────────────────────── */

function JordanMatrixPlane({ blocks, series, label }: { blocks: number[]; series: 'lib-c1' | 'lib-c2'; label: string }) {
  const J = jordanMatrix(blocks, 0)
  const cells: TextCell[][] = J.map((row) => row.map((v) => (v === 1 ? { text: '1', bold: true, color: 'lib-ink' as const } : { text: '0', muted: true })))
  const ranges = blockRanges(blocks)
  return (
    <Plane x={[-0.3, 4.3]} y={[-0.3, 4.3]} bare maxHeight={200} label={label}>
      <CellGrid cells={cells} x0={0} yTop={4} font={13} />
      {ranges.map(([s, e], k) => (
        <Poly key={k} pts={[[s, 4 - s], [e, 4 - s], [e, 4 - e], [s, 4 - e]]} series={series} opacity={0.1} width={3} />
      ))}
    </Plane>
  )
}

function ChainNode({ at, text, eig }: { at: Vec2; text: string; eig?: boolean }) {
  const { sx, sy } = usePlane()
  const zero = text === '0'
  return (
    <g>
      <circle cx={sx(at[0])} cy={sy(at[1])} r={14} style={eig ? { fill: 'var(--lib-c4)', fillOpacity: 0.85 } : undefined} className={eig ? 'stroke-paper' : zero ? 'fill-paper stroke-ink-muted' : 'fill-paper stroke-ink'} strokeWidth={1.75} />
      <text x={sx(at[0])} y={sy(at[1]) + 4} textAnchor="middle" className={`text-[12px] ${eig ? 'fill-paper font-semibold' : zero ? 'fill-ink-muted' : 'fill-ink'}`}>{text}</text>
      {eig ? <text x={sx(at[0])} y={sy(at[1]) + 32} textAnchor="middle" className="fill-ink text-[11px]">eigenvector</text> : null}
    </g>
  )
}

function ChainDiagram({ rows, label }: { rows: { nodes: string[]; eigIndex: number }[]; label: string }) {
  return (
    <Plane x={[0, 5]} y={[0, 3.2]} bare maxHeight={170} label={label}>
      {rows.map((row, ri) => {
        const y = 2.4 - ri * 1.5
        return (
          <g key={ri}>
            {row.nodes.slice(0, -1).map((_, k) => (
              <g key={k}>
                <Arrow from={[0.7 + k * 1.4 + 0.3, y]} to={[0.7 + (k + 1) * 1.4 - 0.3, y]} series="lib-ink" width={1.75} label="N" labelOffset={[-18, -8]} />
              </g>
            ))}
            {row.nodes.map((t, k) => (
              <ChainNode key={k} at={[0.7 + k * 1.4, y]} text={t} eig={k === row.eigIndex} />
            ))}
          </g>
        )
      })}
    </Plane>
  )
}

function RankTable({ blocks, diff }: { blocks: number[]; diff: number[] }) {
  const r = rankSequence(blocks, 4)
  const c = blockCounts(blocks, 4)
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[15rem] border-collapse text-center font-mono text-sm">
        <thead>
          <tr className="border-b border-line-strong text-ink-muted">
            <th className="py-1 pr-2 text-left font-normal">m</th>
            {[0, 1, 2, 3, 4].map((m) => (
              <th key={m} className="py-1 font-normal" style={diff.includes(m) ? { background: 'color-mix(in srgb, var(--lib-c4) 28%, transparent)' } : undefined}>{m}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr className="border-b border-line">
            <th scope="row" className="py-1 pr-2 text-left font-sans font-normal text-ink-muted">rank Nᵐ</th>
            {r.map((v, m) => (
              <td key={m} className="py-1" style={diff.includes(m) ? { background: 'color-mix(in srgb, var(--lib-c4) 28%, transparent)' } : undefined}>{v}</td>
            ))}
          </tr>
          <tr>
            <th scope="row" className="py-1 pr-2 text-left font-sans font-normal text-ink-muted">blocks of size ≥ m</th>
            <td className="py-1 text-ink-muted">—</td>
            {c.map((v, i) => (
              <td key={i} className="py-1" style={diff.includes(i + 1) ? { background: 'color-mix(in srgb, var(--lib-c4) 28%, transparent)' } : undefined}>{v}</td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  )
}

function F153() {
  const v = useMemo(() => verdict152([3, 1], [2, 2], 4), [])
  return (
    <Fig
      id="f15-3"
      number="15.4"
      title="Two matrices with the same eigenvalues and the same eigenvector count, told apart by their chains."
      note="Each arrow is one multiplication by the matrix; every chain ends in exactly one eigenvector, so both matrices have two eigenvectors. Squaring moves two steps at once: the chain of length 3 in K survives (rank K² = 1), the chains of length 2 in J do not (J² = 0). Equal eigenvalues and equal eigenvector counts, different ranks of powers: not similar."
    >
      <PanelGrid>
        <Panel title="K: blocks 3 + 1">
          <JordanMatrixPlane blocks={[3, 1]} series="lib-c1" label="The 4 by 4 matrix K with Jordan blocks of sizes 3 and 1 outlined: ones at positions (1, 2) and (2, 3), zeros elsewhere" />
          <ChainDiagram label="Chains of K: e3 to e2 to e1 to 0, and e4 to 0. The eigenvectors are e1 and e4" rows={[{ nodes: ['e3', 'e2', 'e1', '0'], eigIndex: 2 }, { nodes: ['e4', '0'], eigIndex: 0 }]} />
          <RankTable blocks={[3, 1]} diff={v.diffColumns} />
        </Panel>
        <Panel title="J: blocks 2 + 2">
          <JordanMatrixPlane blocks={[2, 2]} series="lib-c2" label="The 4 by 4 matrix J with Jordan blocks of sizes 2 and 2 outlined: ones at positions (1, 2) and (3, 4), zeros elsewhere" />
          <ChainDiagram label="Chains of J: e2 to e1 to 0, and e4 to e3 to 0. The eigenvectors are e1 and e3" rows={[{ nodes: ['e2', 'e1', '0'], eigIndex: 1 }, { nodes: ['e4', 'e3', '0'], eigIndex: 1 }]} />
          <RankTable blocks={[2, 2]} diff={v.diffColumns} />
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c4">eigenvector (last vector before 0); the highlighted column m = 2 is where the panels differ: rank K² = 1 versus rank J² = 0</LegendItem>
        <li>N is the matrix itself (all eigenvalues are 0), so an arrow labelled N is one multiplication by it.</li>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i15-2 ───────────────────────── */

function JordanDisplay({ blocks, lambda, series, title }: { blocks: number[]; lambda: number; series: 'lib-c1' | 'lib-c2'; title: string }) {
  const n = blocks.reduce((s, k) => s + k, 0)
  const ranges = blockRanges(blocks)
  const J = jordanMatrix(blocks, lambda)
  const blockOf = (i: number) => ranges.find(([s, e]) => i >= s && i < e)
  return (
    <div className="min-w-0">
      <p className="label-mono mb-2 text-ink-muted">{title}</p>
      <div role="img" aria-label={`${title}: Jordan blocks of sizes ${blocks.join(', ')} with eigenvalue ${fmtTrim(lambda)}`} className="inline-grid gap-0" style={{ gridTemplateColumns: `repeat(${n}, minmax(2.1rem, 2.6rem))` }}>
        {J.flatMap((row, i) =>
          row.map((v, j) => {
            const bi = blockOf(i)
            const bj = blockOf(j)
            const inBlock = bi && bj && bi[0] === bj[0]
            const shadows: string[] = []
            if (inBlock && bi) {
              const c = `var(--${series})`
              if (i === bi[0]) shadows.push(`inset 0 2px 0 0 ${c}`)
              if (i === bi[1] - 1) shadows.push(`inset 0 -2px 0 0 ${c}`)
              if (j === bi[0]) shadows.push(`inset 2px 0 0 0 ${c}`)
              if (j === bi[1] - 1) shadows.push(`inset -2px 0 0 0 ${c}`)
            }
            const isOne = j === i + 1 && inBlock
            return (
              <span key={`${i},${j}`} style={{ boxShadow: shadows.join(',') || undefined }} className={`px-1 py-1 text-center font-mono text-sm tabular-nums ${isOne ? 'font-bold text-ink' : i === j ? 'text-ink' : 'text-ink-muted'}`}>
                {fmtTrim(v)}
              </span>
            )
          }),
        )}
      </div>
    </div>
  )
}

const hl = (on: boolean) => (on ? { background: 'color-mix(in srgb, var(--lib-c4) 28%, transparent)' } : undefined)

function I152() {
  const D = I152_PRESETS[0]
  const [n, setN] = useState(D.n)
  const [lam, setLam] = useState(D.lambda)
  const [t1, setT1] = useState(D.b1)
  const [t2, setT2] = useState(D.b2)
  const [good1, setGood1] = useState<number[]>([3, 1])
  const [good2, setGood2] = useState<number[]>([2, 2])
  const p1 = parseBlocks(t1)
  const p2 = parseBlocks(t2)
  const edit = (which: 1 | 2, text: string) => {
    const p = parseBlocks(text)
    if (which === 1) {
      setT1(text)
      if (p.ok) setGood1(p.sizes)
    } else {
      setT2(text)
      if (p.ok) setGood2(p.sizes)
    }
  }
  const apply = (id: string) => {
    const p = I152_PRESETS.find((q) => q.id === id)
    if (!p) return
    setN(p.n)
    setLam(p.lambda)
    setT1(p.b1)
    setT2(p.b2)
    setGood1(p.b1.split(',').map(Number))
    setGood2(p.b2.split(',').map(Number))
  }
  const reset = () => apply('a')
  const presetId = I152_PRESETS.find((p) => p.n === n && p.lambda === lam && p.b1 === t1 && p.b2 === t2)?.id ?? 'custom'
  const shown1 = p1.ok ? p1.sizes : good1
  const shown2 = p2.ok ? p2.sizes : good2
  const sum1 = p1.ok ? p1.sizes.reduce((s, k) => s + k, 0) : null
  const sum2 = p2.ok ? p2.sizes.reduce((s, k) => s + k, 0) : null
  const msg = (ok: boolean, sum: number | null): string | null => (!ok ? 'block sizes must be positive whole numbers' : sum !== n ? `block sizes add up to ${sum}, but n = ${n}` : null)
  const m1 = msg(p1.ok, sum1)
  const m2 = msg(p2.ok, sum2)
  const ready = !m1 && !m2
  const v = ready ? verdict152(shown1, shown2, n) : null
  const diff = v?.diffColumns ?? []
  const lamText = fmtTrim(lam)
  let verdictText = ''
  if (v) {
    if (v.similar) verdictText = 'Similar: same block sizes'
    else {
      const fd = v.firstDiff
      verdictText = `Not similar: same eigenvalue ${lamText} (${n} times)${v.eig1 === v.eig2 ? ', same number of eigenvectors' : `, different number of eigenvectors (${v.eig1} versus ${v.eig2})`}${fd ? `, but rank (J − λI)${sup(fd.m)} differs: ${fd.a} versus ${fd.b}` : ''}`
    }
  }
  const ms = Array.from({ length: n + 1 }, (_, m) => m)
  const cnt = (blocks: number[]) => blockCounts(blocks, n)
  return (
    <Fig
      id="i15-2"
      number="15.5"
      kind="Interactive"
      title="Jordan block builder: are these two Jordan matrices similar?"
      note="Each matrix is built from Jordan blocks with the same eigenvalue λ. The number of blocks is the number of eigenvectors, but only the full list of block sizes decides similarity; the table of ranks of powers of J − λI reads that list off. Try to find the smallest n at which two different lists have the same number of blocks."
    >
      <div className="flex flex-wrap items-end gap-x-6 gap-y-3">
        <label className="grid gap-1 text-sm text-ink">
          <span>Preset</span>
          <select className={SELECT_CLASS} value={presetId} onChange={(e) => apply(e.target.value)}>
            {presetId === 'custom' ? <option value="custom">custom</option> : null}
            {I152_PRESETS.map((p) => (
              <option key={p.id} value={p.id}>{p.label}</option>
            ))}
          </select>
        </label>
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-5">
        <ControlGrid max={2}>
          <SliderField label="Size n" value={n} min={1} max={8} step={1} onChange={(x) => setN(Math.round(x))} format={(x) => String(x)} />
          <SliderField label="Eigenvalue λ (shared)" value={lam} min={-3} max={3} step={0.5} onChange={setLam} format={(x) => fmt(x, 1)} />
        </ControlGrid>
      </div>
      <div className="@container mt-5">
        <div className="grid grid-cols-1 gap-5 @min-[34rem]:grid-cols-2">
          {([[1, t1, m1, 'lib-c1'], [2, t2, m2, 'lib-c2']] as const).map(([which, text, message, series]) => (
            <label key={which} className="grid gap-1 text-sm text-ink">
              <span>
                Matrix {which} block sizes (comma-separated)
              </span>
              <input
                type="text"
                value={text}
                inputMode="numeric"
                aria-invalid={message ? true : undefined}
                aria-describedby={`uc01-i152-msg${which}`}
                onChange={(e) => edit(which, e.target.value)}
                className="lib-matrix-cell text-left font-mono"
                style={{ borderColor: `var(--${series})` }}
              />
              <span id={`uc01-i152-msg${which}`} role="status" aria-live="polite" className={message ? 'text-xs text-accent' : 'sr-only'}>{message ?? 'valid'}</span>
            </label>
          ))}
        </div>
      </div>
      <div className="mt-5">
        <PanelGrid>
          <JordanDisplay blocks={shown1} lambda={lam} series="lib-c1" title="matrix 1" />
          <JordanDisplay blocks={shown2} lambda={lam} series="lib-c2" title="matrix 2" />
        </PanelGrid>
      </div>
      {ready && v ? (
        <>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[22rem] border-collapse text-center font-mono text-sm">
              <thead>
                <tr className="border-b border-line-strong text-ink-muted">
                  <th className="py-1 pr-2 text-left font-sans font-normal">m</th>
                  {ms.map((m) => (
                    <th key={m} className="px-1 py-1 font-normal" style={hl(diff.includes(m))}>{m}</th>
                  ))}
                </tr>
              </thead>
              <tbody aria-live="polite">
                <tr className="border-b border-line">
                  <th scope="row" className="py-1 pr-2 text-left font-sans font-normal" style={{ color: 'var(--lib-c1)' }}>rank (J₁ − λI)ᵐ</th>
                  {v.r1.map((x, m) => <td key={m} style={hl(diff.includes(m))}>{x}</td>)}
                </tr>
                <tr className="border-b border-line">
                  <th scope="row" className="py-1 pr-2 text-left font-sans font-normal" style={{ color: 'var(--lib-c2)' }}>rank (J₂ − λI)ᵐ</th>
                  {v.r2.map((x, m) => <td key={m} style={hl(diff.includes(m))}>{x}</td>)}
                </tr>
                <tr className="border-b border-line">
                  <th scope="row" className="py-1 pr-2 text-left font-sans font-normal text-ink-muted">blocks ≥ m (matrix 1)</th>
                  <td className="text-ink-muted">—</td>
                  {cnt(shown1).map((x, i) => <td key={i} style={hl(diff.includes(i + 1))}>{x}</td>)}
                </tr>
                <tr>
                  <th scope="row" className="py-1 pr-2 text-left font-sans font-normal text-ink-muted">blocks ≥ m (matrix 2)</th>
                  <td className="text-ink-muted">—</td>
                  {cnt(shown2).map((x, i) => <td key={i} style={hl(diff.includes(i + 1))}>{x}</td>)}
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-3 rounded-sm border border-line-strong px-4 py-2 text-base font-semibold text-ink" aria-live="polite">{verdictText}</p>
          <Lines>
            <p>eigenvectors (number of blocks): matrix 1 has {v.eig1}, matrix 2 has {v.eig2}</p>
          </Lines>
        </>
      ) : (
        <p className="mt-5 rounded-sm border border-line-strong px-4 py-2 text-sm text-ink-muted" role="status" aria-live="polite">No verdict until both block lists are valid and add up to n = {n}.</p>
      )}
      <LegendList>
        <LegendItem series="lib-c1">matrix 1: block outlines; bold 1s are the entries above the diagonal inside a block</LegendItem>
        <LegendItem series="lib-c2">matrix 2</LegendItem>
        <LegendItem series="lib-c4">columns of the rank table where the two rank rows differ</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f15-4 ───────────────────────── */

function F154Fig() {
  const rings = useMemo(() => F154.map((f) => ({ ...f, pts: fourthRootsOfEps(f.eps) })), [])
  return (
    <Fig
      id="f15-4"
      number="15.6"
      title="A tiny change in one entry of a 4 by 4 Jordan block moves all four eigenvalues far away."
      note="The exact matrix J₄(0) has the single eigenvalue 0. Changing one entry by ε spreads the eigenvalues to the four points ε^(1/4)·{1, i, −1, −i}: a change of 10⁻⁸ moves them by 10⁻², a million times more. Rounding errors in a computer are of size about 10⁻¹⁶, which is why software avoids computing Jordan forms."
    >
      <Plane x={[-0.12, 0.12]} y={[-0.12, 0.12]} tickStep={0.02} maxHeight={520} axisLabels={['real part', 'imaginary part']} label="Complex plane from −0.12 to 0.12 on both axes. The origin is the eigenvalue 0 of the exact Jordan block. A small dashed circle of radius 0.01 carries four eigenvalues for ε = 10⁻⁸ and a larger dashed circle of radius 0.1 carries four eigenvalues for ε = 10⁻⁴, at 1, i, −1 and −i times the radius">
        {rings.map((r) => (
          <g key={r.eps}>
            <ParamPlot p={(t) => [r.radius * Math.cos(t), r.radius * Math.sin(t)]} t={[0, 2 * Math.PI]} series={r.series} dashed width={1.75} />
            {r.pts.map((p, i) => (
              <Dot key={i} at={p} className={r.series === 'lib-c1' ? 'fill-[var(--lib-c1)]' : 'fill-[var(--lib-c2)]'} r={5} />
            ))}
          </g>
        ))}
        <Dot at={[0, 0]} className="fill-ink" r={6} />
      </Plane>
      <LegendList>
        <li className="flex items-baseline gap-2"><span aria-hidden="true" className="inline-block h-2.5 w-2.5 rounded-full bg-ink" />ε = 0: λ = 0 four times (one Jordan block)</li>
        {rings.map((r) => (
          <LegendItem key={r.eps} series={r.series}>{r.label}</LegendItem>
        ))}
      </LegendList>
      <div className="mt-3 overflow-x-auto">
        <table className="min-w-[12rem] border-collapse text-sm">
          <thead>
            <tr className="border-b border-line-strong text-left text-ink-muted">
              <th className="py-1 pr-6 font-normal">ε</th>
              <th className="py-1 font-normal">ε^(1/4)</th>
            </tr>
          </thead>
          <tbody className="font-mono">
            <tr className="border-b border-line"><td className="py-1 pr-6">10⁻⁸</td><td>0.01</td></tr>
            <tr><td className="py-1 pr-6">10⁻⁴</td><td>0.1</td></tr>
          </tbody>
        </table>
      </div>
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch15Visual({ id }: { id: string }) {
  switch (id) {
    case 'f15-1':
      return <F151 />
    case 'f15-2':
      return <F152 />
    case 'i15-1':
      return <I151 />
    case 'f15-3':
      return <F153 />
    case 'i15-2':
      return <I152 />
    case 'f15-4':
      return <F154Fig />
    default:
      return null
  }
}
