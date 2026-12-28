import { useMemo, useState, type ReactNode } from 'react'
import { ResetButton, Toggle } from '@/components/long-form/chart-kit'
import {
  ActionButton,
  AngleArc,
  Arrow,
  ButtonRow,
  CellGrid,
  DragPoint,
  Dot,
  LegendItem,
  Plane,
  WidthBox,
  PlaneText,
  Poly,
  PolyLine,
  RightAngle,
  Segment,
  SeriesLine,
  fmt,
  type TextCell,
  type Vec2,
} from '@/components/library/viz-kit'
import { Fig, LegendList, Lines, Panel, PanelGrid } from './shared'
import {
  A103,
  cramer,
  eliminationShears,
  footOnLine,
  I101,
  I101_PRESETS,
  orientationMessage,
  permutationTerms,
  placeColumn,
  signedArea,
  tridiagonalDeterminants,
  TRIDIAGONAL_FAMILIES,
} from './math-ch10'

const onOff = [
  { value: 'on', label: 'On' },
  { value: 'off', label: 'Off' },
]

/** Number inside a formula: negatives in parentheses so "− −1.00" never appears. */
const par = (v: number, d = 2): string => (v < 0 ? `(${fmt(v, d)})` : fmt(v, d))

/* ───────────────────────── f10-1 ───────────────────────── */

function F101() {
  const { terms, det } = useMemo(() => permutationTerms(A103), [])
  const sum = terms.map((t, i) => (i === 0 ? `${t.product}` : `${t.sign > 0 ? '+' : '−'} ${t.product}`)).join(' ')
  return (
    <Fig
      id="f10-1"
      number="10.1"
      title="The six terms of a 3 by 3 determinant: each term takes one entry from every row and every column."
      note="Each grid is one term of the big formula for A = [[2, 1, 3], [1, 4, 1], [0, 2, 5]]: the shaded cells are the three entries multiplied together, one in every row and every column. The c1 panels are even permutations and enter with a plus sign, the c2 panels are odd and enter with a minus sign; the six signed products add to det A = 37."
    >
      <div className="@container">
        <div className="grid grid-cols-1 gap-x-4 gap-y-6 @min-[24rem]:grid-cols-2 @min-[48rem]:grid-cols-3">
          {terms.map((t) => {
            const series = t.sign > 0 ? 'lib-c1' : 'lib-c2'
            const cells: TextCell[][] = [0, 1, 2].map((i) =>
              [0, 1, 2].map((j): TextCell => {
                const marked = t.sigma[i] === j + 1
                return marked ? { text: String(A103[i][j]), tint: series, opacity: 0.35, outline: series } : { text: String(A103[i][j]), muted: true }
              }),
            )
            const name = t.sigma.map((c, i) => `a${i + 1}${c}`).join(' ')
            const prod = t.entries.join('·')
            const sigmaText = `σ = (${t.sigma.join(', ')})`
            return (
              <div key={t.sigma.join('')} className="min-w-0">
                <p className="text-center text-3xl font-semibold leading-none" style={{ color: `var(--${series})` }} aria-hidden="true">
                  {t.sign > 0 ? '+' : '−'}
                </p>
                <Plane
                  bare
                  x={[-0.05, 3.05]}
                  y={[-0.05, 3.05]}
                  maxHeight={230}
                  label={`3 by 3 grid of the matrix with the entries ${t.entries.join(', ')} marked, one in each row and column: permutation ${sigmaText}, ${t.inversions} inversion${t.inversions === 1 ? '' : 's'}, sign ${t.sign > 0 ? 'plus' : 'minus'}`}
                >
                  <CellGrid cells={cells} x0={0} yTop={3} font={14} />
                </Plane>
                <p className="mt-1 text-center font-mono text-sm leading-snug text-ink">
                  {sigmaText}: {t.sign > 0 ? '+' : '−'} {name} = {t.sign > 0 ? '' : '−'}
                  {prod} = {t.value === 0 ? '0' : t.value}
                </p>
                <p className="text-center text-xs text-ink-muted">N = {t.inversions} inversion{t.inversions === 1 ? '' : 's'}</p>
              </div>
            )
          })}
        </div>
      </div>
      <Lines mono>
        <p>
          Sum: {sum} = {det} = det A
        </p>
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f10-2 ───────────────────────── */

const DOT_FILL = ['fill-[var(--lib-c1)]', 'fill-[var(--lib-c2)]', 'fill-[var(--lib-c3)]'] as const
const N_VALUES = Array.from({ length: 12 }, (_, i) => i + 1)

function F102() {
  const data = useMemo(() => TRIDIAGONAL_FAMILIES.map((f) => ({ ...f, values: tridiagonalDeterminants(f.a, f.bc, 12) })), [])
  const series = ['lib-c1', 'lib-c2', 'lib-c3'] as const
  const ranges: [number, number][] = [
    [-1.5, 1.5],
    [0, 14],
    [0, 240],
  ]
  const steps = [1, 2, 40]
  return (
    <Fig
      id="f10-2"
      number="10.2"
      title="Three tridiagonal families, one kind of recurrence: periodic, linear and Fibonacci growth."
      note={'Each dot is the determinant of an n by n tridiagonal matrix with constant diagonals. Cofactors give the same kind of rule in all three panels, "the next value is a combination of the previous two", yet the all-ones family cycles forever with period 6, the second-difference matrix grows by exactly 1 each time, and the Fibonacci family grows faster and faster. Chapter 11 explains the difference through eigenvalues.'}
    >
      <div className="space-y-6">
        {data.map((f, k) => {
          const pts: Vec2[] = f.values.map((v, i) => [N_VALUES[i], v])
          return (
            <Panel key={f.id} title={f.title}>
              <Plane
                equal={false}
                aspect={0.4}
                maxHeight={230}
                x={[0.5, 12.5]}
                y={ranges[k]}
                tickStep={[1, steps[k]]}
                axisLabels={k === 2 ? ['n', 'D_n'] : undefined}
                label={`Determinant D_n for n = 1 to 12 in the ${f.title.split(':')[0]} family: ${f.values.join(', ')}`}
              >
                <PolyLine pts={pts} series={series[k]} width={1} opacity={0.5} />
                {pts.map((p) => (
                  <Dot key={p[0]} at={p} r={4} className={DOT_FILL[k]} />
                ))}
                {k === 0 ? (
                  <>
                    <Segment a={[1, 1.2]} b={[6, 1.2]} className="stroke-ink" width={1.5} />
                    <Segment a={[1, 1.2]} b={[1, 1.1]} className="stroke-ink" width={1.5} />
                    <Segment a={[6, 1.2]} b={[6, 1.1]} className="stroke-ink" width={1.5} />
                    <PlaneText at={[3.5, 1.2]} anchor="middle" offset={[0, -6]}>
                      period 6
                    </PlaneText>
                  </>
                ) : null}
                {k === 1 ? (
                  <PlaneText at={[9.5, 8.2]} anchor="start" offset={[0, 0]}>
                    D_n = n + 1
                  </PlaneText>
                ) : null}
                {k === 2 ? (
                  <PlaneText at={[12, 233]} anchor="end" offset={[-9, 4]}>
                    233
                  </PlaneText>
                ) : null}
              </Plane>
            </Panel>
          )
        })}
      </div>
      <LegendList>
        {data.map((f, k) => (
          <LegendItem key={f.id} series={series[k]}>
            D₁ … D₁₂ = {f.values.join(', ')}
          </LegendItem>
        ))}
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f10-3 ───────────────────────── */

function F103() {
  const r = useMemo(() => cramer(), [])
  return (
    <Fig
      id="f10-3"
      number="10.3"
      title="Cramer's rule as a ratio of areas: replacing a1 by b multiplies the parallelogram's area by x1."
      note="The c1 parallelogram has sides a1 and a2 (the columns of A); the c3 parallelogram has sides b and a2 (the columns of B1). Doubling a1 doubles the area, and adding a2 to the doubled side only slides it along a2, which keeps base and height. So the area ratio 10/5 is exactly x1 = 2, which is Cramer's rule in pictures."
    >
      <WidthBox>
        {(w) => {
          const tiny = w < 300 // very narrow: short labels, the lines below carry the full statements
          return (
      <Plane
        x={[-0.5, 7]}
        y={[-0.5, 8.5]}
        tickStep={1}
        maxHeight={520}
        label="Plane with the columns a1 = (2, 1) and a2 = (1, 3), the right side b = (5, 5) = 2a1 + a2, and three parallelograms: sides a1 and a2 with area 5 = det A, sides 2a1 and a2 with area 10, and sides b and a2 with area 10 = det B1; the last is the middle one slid along a2"
      >
        <Poly pts={r.PB} series="lib-c3" opacity={0.18} width={2} />
        <Poly pts={r.P2} series="lib-c2" opacity={0} width={1.75} dashed />
        <Poly pts={r.PA} series="lib-c1" opacity={0.3} width={1.5} />
        <Arrow from={r.slideFrom} to={r.slideTo} muted dashed width={1.75} />
        <Arrow to={CRAMERa1} series="lib-c1" width={2.5} />
        <Arrow to={CRAMERa2} series="lib-c2" width={2.5} />
        <Arrow to={CRAMERb} series="lib-ink" width={2.5} />
        <PlaneText at={[1.5, 2]} series="lib-c1" anchor="middle" offset={[0, 4]}>{tiny ? 'area 5' : 'area 5 = det A'}</PlaneText>
        <PlaneText at={[2, 1]} series="lib-c1" anchor="start" offset={[8, 16]}>{tiny ? 'a1' : 'a1 = (2, 1)'}</PlaneText>
        <PlaneText at={[1, 3]} series="lib-c2" anchor="end" offset={[-8, -6]}>{tiny ? 'a2' : 'a2 = (1, 3)'}</PlaneText>
        <PlaneText at={[5, 5]} className="fill-ink text-[13px] font-semibold" anchor="end" offset={[-10, -6]}>{tiny ? 'b' : 'b = (5, 5) = 2a1 + a2'}</PlaneText>
        <PlaneText at={[3.2, 4.4]} series="lib-c3" anchor="middle" offset={[0, 0]}>{tiny ? 'area 10' : 'area 10 = det B1'}</PlaneText>
        {tiny ? null : <PlaneText at={[6.95, 1.5]} series="lib-c2" anchor="end">sides 2a1 and a2: area 10</PlaneText>}
        {tiny ? null : <PlaneText at={[4.6, 3.1]} className="fill-ink-muted text-[12px]" anchor="start" offset={[4, 0]}>slide along a2</PlaneText>}
        {tiny ? null : <PlaneText at={[6.95, 0.6]} className="fill-ink text-[13px] font-semibold" anchor="end">x1 = det B1 / det A = 10 / 5 = 2</PlaneText>}
      </Plane>
          )
        }}
      </WidthBox>
      <Lines mono>
        <p>det A = 2·3 − 1·1 = {r.detA}; det B1 = 5·3 − 1·5 = {r.detB1}; det B2 = 2·5 − 5·1 = {r.detB2}</p>
        <p>x1 = {r.detB1} / {r.detA} = {r.x1}, x2 = {r.detB2} / {r.detA} = {r.x2}, so b = {r.x1}·a1 + {r.x2}·a2</p>
        <p className="font-sans text-xs text-ink-muted">Dashed c2 outline: the intermediate parallelogram with sides 2a1 and a2. The dashed grey arrow from (4, 2) to (5, 5) is the slide along a2.</p>
      </Lines>
    </Fig>
  )
}
const CRAMERa1: Vec2 = [2, 1]
const CRAMERa2: Vec2 = [1, 3]
const CRAMERb: Vec2 = [5, 5]

/* ───────────────────────── f10-4 ───────────────────────── */

function ShearPanel({ k, e }: { k: 0 | 1 | 2; e: ReturnType<typeof eliminationShears> }) {
  const poly = [e.P1, e.P2, e.P3][k]
  const a: Vec2 = k === 2 ? e.r1b : e.r1
  const b: Vec2 = k === 0 ? e.r2 : e.r2b
  const pt = (v: Vec2) => `(${v.map((x) => (Math.abs(x - 5 / 3) < 1e-9 ? '5/3' : fmt(x, 0))).join(', ')})`
  const centroid: Vec2 = [(poly[0][0] + poly[2][0]) / 2, (poly[0][1] + poly[2][1]) / 2]
  const titles = ['rows (3, 1) and (1, 2)', 'row 2 − (1/3) row 1 = (0, 5/3)', 'row 1 − (3/5) new row 2 = (3, 0)']
  const labels = [
    'Plane with the parallelogram spanned by the rows (3, 1) and (1, 2), area 5',
    'Plane with the parallelogram spanned by (3, 1) and (0, 5/3) after subtracting one third of row 1 from row 2: the second side slid along the direction of row 1, area still 5',
    'Plane with the rectangle spanned by (3, 0) and (0, 5/3) after subtracting three fifths of the new row 2 from row 1: sides 3 and 5/3, area 5',
  ]
  return (
    <Panel
      title={titles[k]}
      footer={
        k === 0 ? (
          <p className="font-mono">
            base |r1| = √10 ≈ {fmt(e.baseLen, 3)}, height 5/√10 ≈ {fmt(e.height, 3)}
          </p>
        ) : k === 1 ? (
          <p>slide: the tip of row 2 moves along the dashed line (direction of row 1)</p>
        ) : (
          <p>slide: the tip of row 1 moves down the dashed vertical line</p>
        )
      }
    >
      <Plane x={[-0.5, 4.5]} y={[-0.5, 3.5]} tickStep={1} maxHeight={260} label={labels[k]}>
        <Poly pts={poly} series="lib-c3" opacity={0.25} width={2} />
        {k === 0 ? (
          <>
            <Segment a={e.foot} b={e.r2} dashed className="stroke-ink-muted" width={1.25} />
            <RightAngle at={e.foot} a={[-e.r1[0], -e.r1[1]]} b={[e.r2[0] - e.foot[0], e.r2[1] - e.foot[1]]} size={0.15} />
          </>
        ) : null}
        {k === 1 ? (
          <>
            <Segment a={[e.r2[0] - 0.6 * e.r1[0], e.r2[1] - 0.6 * e.r1[1]]} b={[e.r2[0] + 0.6 * e.r1[0], e.r2[1] + 0.6 * e.r1[1]]} dashed className="stroke-ink-muted" width={1.25} />
            <Arrow to={e.r2} muted dashed width={1.5} />
          </>
        ) : null}
        {k === 2 ? (
          <>
            <Segment a={[3, -0.3]} b={[3, 1.3]} dashed className="stroke-ink-muted" width={1.25} />
            <Arrow to={e.r1} muted dashed width={1.5} />
          </>
        ) : null}
        <Arrow to={a} series="lib-c1" width={2.5} />
        <Arrow to={b} series="lib-c2" width={2.5} />
        <PlaneText at={a} series="lib-c1" anchor="start" offset={k === 2 ? [8, 16] : [8, 16]}>{pt(a)}</PlaneText>
        <PlaneText at={b} series="lib-c2" anchor={k === 0 ? 'start' : 'end'} offset={k === 0 ? [8, -6] : [-8, -4]}>{pt(b)}</PlaneText>
        <PlaneText at={centroid} anchor="middle" className="fill-ink text-[14px] font-semibold" offset={[0, 5]}>area = 5</PlaneText>
        {k === 2 ? (
          <>
            <PlaneText at={[1.5, 0]} anchor="middle" className="fill-ink text-[12px]" offset={[0, 16]}>|d1| = 3</PlaneText>
            <PlaneText at={[0, 5 / 6]} anchor="start" className="fill-ink text-[12px]" offset={[6, 0]}>|d2| = 5/3</PlaneText>
          </>
        ) : null}
      </Plane>
    </Panel>
  )
}

function F104() {
  const e = useMemo(() => eliminationShears(), [])
  return (
    <Fig
      id="f10-4"
      number="10.4"
      title="Elimination is a sequence of shears: the parallelogram keeps its area until it becomes a rectangle."
      note="Panel 1 is the parallelogram spanned by the rows (3, 1) and (1, 2). Each elimination step slides one side along the direction of the other (dashed guide), so the base and the height, and hence the area 5, never change. The last panel is a rectangle with sides 3 and 5/3, the pivots, and its area 3 · 5/3 = 5 is the determinant."
    >
      <PanelGrid cols={3}>
        <ShearPanel k={0} e={e} />
        <ShearPanel k={1} e={e} />
        <ShearPanel k={2} e={e} />
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">row 1 (side arrow)</LegendItem>
        <LegendItem series="lib-c2">row 2 (side arrow)</LegendItem>
        <LegendItem series="lib-c3">the current parallelogram; areas {e.areas.map((a) => fmt(a, 2)).join(', ')}</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i10-1 ───────────────────────── */

function I101View() {
  const [a1, setA1] = useState<Vec2>(I101.defaults.a1)
  const [a2, setA2] = useState<Vec2>(I101.defaults.a2)
  const [snap, setSnap] = useState(true)
  const [bh, setBh] = useState(false)
  const [rows, setRows] = useState(false)
  const m = useMemo(() => signedArea(a1, a2), [a1, a2])
  const [p, q] = a1
  const [r, s] = a2
  const snapOn = (on: boolean) => {
    setSnap(on)
    if (on) {
      setA1((v) => placeColumn(v, true))
      setA2((v) => placeColumn(v, true))
    }
  }
  const reset = () => {
    setA1(I101.defaults.a1)
    setA2(I101.defaults.a2)
    setSnap(true)
    setBh(false)
    setRows(false)
  }
  const colour = m.det > 0 ? 'lib-c1' : 'lib-c2'
  const foot = footOnLine(a1, a2)
  const step = snap ? I101.snapStep : 0.1
  const grid = snap ? I101.snapStep : 0.01
  const lab = (tip: Vec2, text: string, series: 'lib-c1' | 'lib-c2') => (
    <PlaneText at={tip} series={series} anchor={tip[0] > 1.5 ? 'end' : 'start'} offset={[tip[0] > 1.5 ? -10 : 10, tip[1] > 3.6 ? 18 : -8]}>
      {text}
    </PlaneText>
  )
  const ang = m.angleDeg === null ? null : (m.angleDeg * Math.PI) / 180
  const parallel = m.orientation === 'parallel' || m.orientation === 'a1-zero' || m.orientation === 'a2-zero'
  const orientText = orientationMessage(m.orientation)
  const detText = `${par(p)}·${par(s)} − ${par(r)}·${par(q)} = ${fmt(m.det)}`
  return (
    <Fig
      id="i10-1"
      number="10.5"
      kind="Interactive"
      title="The determinant as signed area: drag the two columns of a 2 by 2 matrix."
      note="The two arrows are the columns of A. The shaded parallelogram has area |det A|; its colour shows the sign: c1 when turning from a1 to a2 is counterclockwise (det > 0), c2 when it is clockwise (det < 0). Drag a2 across the line of a1 and the determinant passes through 0 exactly when the columns are parallel, the singular case. The optional row parallelogram has a different shape but always the same area, because det Aᵀ = det A."
    >
      <ButtonRow label="Presets">
        {I101_PRESETS.map((pr) => (
          <ActionButton
            key={pr.id}
            onClick={() => {
              setA1(pr.a1)
              setA2(pr.a2)
              if (pr.rows) setRows(true)
            }}
          >
            {pr.label}
          </ActionButton>
        ))}
      </ButtonRow>
      <div className="mt-4">
        <Plane
          x={I101.domain}
          y={I101.domain}
          tickStep={1}
          maxHeight={480}
          label={`Plane with the columns a1 = (${fmt(p, 1)}, ${fmt(q, 1)}) and a2 = (${fmt(r, 1)}, ${fmt(s, 1)}) and the parallelogram they span. det A = ${fmt(m.det)}, area ${fmt(m.area)}. ${orientText}`}
        >
          {m.det === 0 ? (
            m.columnParallelogram.map((v, i, all) => <Segment key={i} a={v} b={all[(i + 1) % 4]} className="stroke-ink-muted" width={1.5} />)
          ) : (
            <Poly pts={m.columnParallelogram} series={colour} opacity={0.3} width={1.5} />
          )}
          {rows ? <Poly pts={m.rowParallelogram} series="lib-c3" opacity={0} width={1.75} dashed /> : null}
          {rows ? <PlaneText at={m.rowParallelogram[2]} series="lib-c3" anchor="start" offset={[8, -6]}>rows</PlaneText> : null}
          {bh && !(m.orientation === 'a1-zero') ? <SeriesLine p={[0, 0]} d={a1} series="lib-c4" dashed width={1.75} /> : null}
          {bh && foot && (m.height ?? 0) > 1e-6 ? (
            <>
              <Segment a={foot} b={a2} dashed className="stroke-ink" width={1.5} />
              <PlaneText at={[(foot[0] + a2[0]) / 2, (foot[1] + a2[1]) / 2]} anchor="start" offset={[8, 4]}>height</PlaneText>
            </>
          ) : null}
          {ang !== null ? <AngleArc from={Math.atan2(q, p)} sweep={ang} r={0.8} series={m.det === 0 ? 'lib-ink' : colour} width={2} /> : null}
          <Arrow to={a1} series="lib-c1" width={3} />
          <Arrow to={a2} series="lib-c2" width={3} />
          {lab(a1, `a1 = (${fmt(p, 1)}, ${fmt(q, 1)})`, 'lib-c1')}
          {lab(a2, `a2 = (${fmt(r, 1)}, ${fmt(s, 1)})`, 'lib-c2')}
          <DragPoint at={a2} onChange={setA2} label="Tip of a2" series="lib-c2" snap={grid} step={step} />
          <DragPoint at={a1} onChange={setA1} label="Tip of a1" series="lib-c1" snap={grid} step={step} />
        </Plane>
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
        <span className="flex items-center gap-2 text-sm text-ink-muted">
          Snap to grid (0.5)
          <Toggle label="Snap to grid" options={onOff} value={snap ? 'on' : 'off'} onChange={(x) => snapOn(x === 'on')} />
        </span>
        <span className="flex items-center gap-2 text-sm text-ink-muted">
          Show base and height
          <Toggle label="Show base and height" options={onOff} value={bh ? 'on' : 'off'} onChange={(x) => setBh(x === 'on')} />
        </span>
        <span className="flex items-center gap-2 text-sm text-ink-muted">
          Show row parallelogram
          <Toggle label="Show row parallelogram" options={onOff} value={rows ? 'on' : 'off'} onChange={(x) => setRows(x === 'on')} />
        </span>
        <ResetButton onClick={reset} />
      </div>
      <Lines>
        <p className="font-mono">A = [[{fmt(p)}, {fmt(r)}], [{fmt(q)}, {fmt(s)}]]</p>
        <p className="font-mono break-words">det A = p·s − r·q = {detText}</p>
        <p className="font-mono">Area of the parallelogram = |det A| = {fmt(m.area)}</p>
        <p className={parallel ? 'font-semibold text-accent' : 'font-semibold'}>{orientText}</p>
        {bh ? (
          <p className="font-mono break-words">
            {m.height === null
              ? 'base |a1| = 0.00, height = — (a1 is the zero vector)'
              : `base |a1| = ${fmt(m.base)}, height = ${fmt(m.height)}, base × height = ${fmt(m.base * m.height)}`}
          </p>
        ) : null}
        <p className="font-mono">Turn from a1 to a2: {m.angleDeg === null ? '—' : `${fmt(m.angleDeg, 1)}°`}</p>
        {rows ? <p className="font-mono">row parallelogram area = {fmt(m.rowArea)}</p> : null}
      </Lines>
    </Fig>
  )
}

export function Ch10Visual({ id }: { id: string }): ReactNode {
  switch (id) {
    case 'f10-1':
      return <F101 />
    case 'f10-2':
      return <F102 />
    case 'f10-3':
      return <F103 />
    case 'f10-4':
      return <F104 />
    case 'i10-1':
      return <I101View />
    default:
      return null
  }
}
