import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Toggle } from '@/components/long-form/chart-kit'
import { InlineMath } from '@/components/portable-text/math'
import {
  ActionButton,
  Arrow,
  ButtonRow,
  DragPoint,
  Dot,
  LegendItem,
  MatrixInput,
  ParamPlot,
  Plane,
  PlaneText,
  Poly,
  Segment,
  SeriesLine,
  StrictSliderField,
  WidthBox,
  fmt,
  fmtTrim,
  type Vec2,
} from '@/components/library/viz-kit'
import { Fig, LegendList, Lines, Panel, PanelGrid } from './shared'
import { analyzeCombination, analyzeSystem, combine, lawOfCosines, parallelDistance, projectOnLine, rowLine, SYSTEM_DEFAULT, SYSTEM_PRESETS, type Mat2 } from './math-ch01'

/* ───────────────────────── f1-1 ───────────────────────── */

function F11() {
  return (
    <Fig
      id="f1-1"
      number="1.1"
      title="Adding vectors head to tail, and scaling a vector along its line."
      note="Left: going along v and then along (a copy of) w ends at the same point as going along w and then v; that point is v + w = (4, 3). Right: multiplying v = (3, 1) by any number c keeps cv on the dashed line through the origin; negative c lands on the opposite side."
    >
      <PanelGrid>
        <Panel title="Addition">
          <Plane x={[-1, 5]} y={[-1, 4]} tickStep={1} maxHeight={340} label="Vectors v = (3, 1) and w = (1, 2) and their sum v + w = (4, 3) as the diagonal of a parallelogram">
            <Poly pts={[[0, 0], [3, 1], [4, 3], [1, 2]]} series="lib-c3" opacity={0.08} width={0.5} />
            <Arrow from={[3, 1]} to={[4, 3]} series="lib-c2" dashed width={2} />
            <Arrow from={[1, 2]} to={[4, 3]} series="lib-c1" dashed width={2} />
            <Arrow to={[3, 1]} series="lib-c1" label="v" labelOffset={[6, 16]} />
            <Arrow to={[1, 2]} series="lib-c2" label="w" labelOffset={[-16, -4]} />
            <Arrow to={[4, 3]} series="lib-c3" width={3} label="v + w = (4, 3)" labelOffset={[-108, -10]} />
          </Plane>
        </Panel>
        <Panel title="Scalar multiples">
          <Plane x={[-4, 7]} y={[-2, 3]} tickStep={1} maxHeight={340} label="The line y = x/3 through the origin with the multiples −v, 0v, 0.5v, v and 2v of v = (3, 1)">
            <SeriesLine p={[0, 0]} d={[3, 1]} muted dashed width={1.5} />
            <Arrow to={[3, 1]} series="lib-c1" label="v" labelOffset={[6, -9]} />
            {([[-3, -1], [0, 0], [1.5, 0.5], [6, 2]] as Vec2[]).map((p) => (
              <Dot key={p.join()} at={p} className="fill-[var(--lib-c4)]" />
            ))}
            <PlaneText at={[-3, -1]} anchor="end" offset={[-6, 20]}>−v</PlaneText>
            <PlaneText at={[0, 0]} anchor="end" offset={[-10, -32]}>0v = 0</PlaneText>
            <PlaneText at={[1.5, 0.5]} anchor="end" offset={[-8, -14]}>0.5v</PlaneText>
            <PlaneText at={[6, 2]} anchor="middle" offset={[0, 22]}>2v</PlaneText>
          </Plane>
        </Panel>
      </PanelGrid>
    </Fig>
  )
}

/* ───────────────────────── i1-1 ───────────────────────── */

const COMBO_DEFAULT = { v: [3, 1] as Vec2, w: [1, 2] as Vec2, c: 2, d: 1, b: [7, 4] as Vec2, grid: true, target: true }

/** Label beside a point; `side` 'auto' flips to the left of the point near the right edge so it is never clipped. */
function SideLabel({ at, series, dy, side = 'auto', children }: { at: Vec2; series: 'lib-c1' | 'lib-c2' | 'lib-c3' | 'lib-c4'; dy: number; side?: 'auto' | 'left' | 'right'; children: string }) {
  const flip = side === 'left' || (side === 'auto' && at[0] > 6.5)
  return (
    <PlaneText at={at} series={series} anchor={flip ? 'end' : 'start'} offset={[flip ? -12 : 12, dy]}>
      {children}
    </PlaneText>
  )
}

function I11() {
  const [v, setV] = useState<Vec2>(COMBO_DEFAULT.v)
  const [w, setW] = useState<Vec2>(COMBO_DEFAULT.w)
  const [b, setB] = useState<Vec2>(COMBO_DEFAULT.b)
  const [c, setC] = useState(COMBO_DEFAULT.c)
  const [d, setD] = useState(COMBO_DEFAULT.d)
  const [grid, setGrid] = useState(COMBO_DEFAULT.grid)
  const [target, setTarget] = useState(COMBO_DEFAULT.target)
  const res = useMemo(() => analyzeCombination({ v, w, c, d, b, showTarget: target }), [v, w, c, d, b, target])
  const cv = combine(c, v, 0, w)
  const gridLines = useMemo(() => {
    if (res.mode !== 'plane') return []
    const ks = Array.from({ length: 17 }, (_, i) => i - 8)
    return ks.flatMap((k) => [
      { key: `a${k}`, p: [k * w[0], k * w[1]] as Vec2, dir: v },
      { key: `b${k}`, p: [k * v[0], k * v[1]] as Vec2, dir: w },
    ])
  }, [res.mode, v, w])
  const reset = () => {
    setV(COMBO_DEFAULT.v)
    setW(COMBO_DEFAULT.w)
    setB(COMBO_DEFAULT.b)
    setC(COMBO_DEFAULT.c)
    setD(COMBO_DEFAULT.d)
    setGrid(true)
    setTarget(true)
  }
  const onOff = [
    { value: 'on', label: 'On' },
    { value: 'off', label: 'Off' },
  ]
  return (
    <Fig
      id="i1-1"
      number="1.2"
      kind="Interactive"
      title="Linear-combination explorer: build cv + dw and see what all combinations fill."
      note="Drag the tips of v and w, or move the sliders for c and d. The thick arrow is cv + dw, built head to tail from cv and dw. The readout D = v1w2 − v2w1 decides everything: D ≠ 0 means every target can be reached in exactly one way; D = 0 means all combinations stay on one line."
    >
      <Plane x={[-8, 8]} y={[-8, 8]} tickStep={2} label={`Plane with v = (${fmt(v[0], 1)}, ${fmt(v[1], 1)}), w = (${fmt(w[0], 1)}, ${fmt(w[1], 1)}) and the combination cv + dw = (${fmt(res.r[0])}, ${fmt(res.r[1])})`}>
        {grid && res.mode === 'plane'
          ? gridLines.map((l) => <SeriesLine key={l.key} p={l.p} d={l.dir} muted width={1} opacity={0.25} />)
          : null}
        {res.mode === 'line' && res.lineDir ? <SeriesLine p={[0, 0]} d={res.lineDir} series="lib-c4" width={2.5} label="all combinations" labelAt={0.75} labelOffset={[8, -10]} /> : null}
        <Arrow to={v} series="lib-c1" />
        <Arrow to={w} series="lib-c2" />
        <Arrow to={cv} series="lib-c1" dashed width={2} />
        <Arrow from={cv} to={res.r} series="lib-c2" dashed width={2} />
        <Arrow to={res.r} series="lib-c3" width={3.5} />
        <SideLabel at={v} series="lib-c1" dy={18}>v</SideLabel>
        <SideLabel at={w} series="lib-c2" dy={-10}>w</SideLabel>
        <SideLabel at={res.r} series="lib-c3" dy={-12} side="left">cv + dw</SideLabel>
        {target ? <Dot at={b} className="fill-[var(--lib-c4)]" r={5} /> : null}
        {target ? <SideLabel at={b} series="lib-c4" dy={20}>b</SideLabel> : null}
        {target ? <DragPoint at={b} onChange={setB} label="Target b" series="lib-c4" snap={0.5} step={0.5} /> : null}
        <DragPoint at={w} onChange={setW} label="Tip of w" series="lib-c2" snap={0.5} step={0.5} />
        <DragPoint at={v} onChange={setV} label="Tip of v" series="lib-c1" snap={0.5} step={0.5} />
      </Plane>
      <div className="mt-5">
        <ControlGrid max={2}>
          <StrictSliderField name="c" label="c (multiplier of v)" value={c} min={-3} max={3} step={0.1} onChange={setC} format={(x) => fmt(x, 1)} />
          <StrictSliderField name="d" label="d (multiplier of w)" value={d} min={-3} max={3} step={0.1} onChange={setD} format={(x) => fmt(x, 1)} />
        </ControlGrid>
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
        <span className="flex items-center gap-2 text-sm text-ink-muted">
          Show combination grid
          <Toggle label="Show combination grid" options={onOff} value={grid ? 'on' : 'off'} onChange={(x) => setGrid(x === 'on')} />
        </span>
        <span className="flex items-center gap-2 text-sm text-ink-muted">
          Show target b
          <Toggle label="Show target b" options={onOff} value={target ? 'on' : 'off'} onChange={(x) => setTarget(x === 'on')} />
        </span>
        <ResetButton onClick={reset} />
      </div>
      <Lines>
        <p>
          <InlineMath latex={`v = (${fmt(v[0], 1)}, ${fmt(v[1], 1)}),\\; w = (${fmt(w[0], 1)}, ${fmt(w[1], 1)})`} />
          {target ? <InlineMath latex={`,\\; b = (${fmt(b[0], 1)}, ${fmt(b[1], 1)})`} /> : null}
        </p>
        <p>
          <InlineMath latex={`cv + dw = (${fmt(res.r[0])},\\; ${fmt(res.r[1])})`} />
        </p>
        <p>
          <InlineMath latex={`D = v_1 w_2 - v_2 w_1 = ${fmt(res.D)}`} />
        </p>
        <p>{res.status}</p>
        {target && res.mode === 'plane' && res.star ? (
          <p>
            To reach b exactly: c = {fmt(res.star.c)}, d = {fmt(res.star.d)}
            {res.outsideSlider ? ' (outside the slider range)' : ''}
          </p>
        ) : null}
        {target && res.reached ? <p>Target reached.</p> : null}
        {target && res.mode !== 'plane' && res.targetLine ? <p>{res.targetLine}</p> : null}
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f1-2 ───────────────────────── */

function F12() {
  const L = lawOfCosines([4, 1], [1, 3])
  const eqLines = ['v·w = 7', '‖v‖² = 17, ‖w‖² = 10', '‖v − w‖² = 13 = 17 + 10 − 2·7']
  return (
    <Fig
      id="f1-2"
      number="1.3"
      title="The dot product measures the angle: the law of cosines for v = (4, 1) and w = (1, 3)."
      note={<>The dashed side is v − w = (3, −2). Its squared length 13 equals 17 + 10 − 2·7, exactly as the law of cosines predicts when v·w = ‖v‖‖w‖cos θ; here cos θ = 7/√170 ≈ {fmt(L.cosTheta, 3)} and θ ≈ {fmt(L.thetaDeg, 1)}°. If the angle were 90°, the dot product would be 0 and the dashed side would satisfy Pythagoras.</>}
    >
      <WidthBox>
        {(width) => (
          <>
            <Plane x={[-0.5, 4.5]} y={[-0.5, 3.5]} tickStep={1} label="Vectors v = (4, 1) and w = (1, 3) from the origin, the dashed third side v − w = (3, −2), and the angle θ ≈ 57.5° between v and w">
              <Arrow to={[4, 1]} series="lib-c1" label="v = (4, 1)" labelOffset={[-46, 36]} />
              <Arrow to={[1, 3]} series="lib-c2" label="w = (1, 3)" labelOffset={[8, -2]} />
              <Arrow from={[1, 3]} to={[4, 1]} series="lib-c3" dashed width={2.25} />
              <PlaneText at={[2.5, 2]} series="lib-c3" offset={[10, -6]}>v − w</PlaneText>
              <ParamPlot p={(t) => [0.8 * Math.cos(t), 0.8 * Math.sin(t)]} t={[L.alpha, L.beta]} series="lib-ink" width={1.75} />
              <PlaneText at={[0.95, 0.75]} offset={[0, 0]}>θ ≈ {fmt(L.thetaDeg, 1)}°</PlaneText>
              {width >= 560
                ? eqLines.map((t, i) => <PlaneText key={t} at={[2.55, 3.38]} offset={[0, i * 17]}>{t}</PlaneText>)
                : null}
            </Plane>
            {width < 560 ? (
              <Lines mono>
                {eqLines.map((t) => (
                  <p key={t}>{t}</p>
                ))}
              </Lines>
            ) : null}
          </>
        )}
      </WidthBox>
    </Fig>
  )
}

/* ───────────────────────── f1-3 ───────────────────────── */

function F13() {
  const dist = parallelDistance([1, 2], 4, 1.5)
  return (
    <Fig
      id="f1-3"
      number="1.4"
      title="The row picture of two equations: one point, no point, or a whole line."
      note={<>Each equation of a 2 by 2 system is a line. In (a) the lines x + 2y = 4 and 3x + y = 7 cross at (2, 1). In (b) the second line 2x + 4y = 3 is parallel to the first, so no point satisfies both. In (c) the second equation is the first one doubled, so the two lines coincide.</>}
    >
      <PanelGrid cols={3}>
        <Panel title="(a) one solution">
          <Plane x={[-1, 5]} y={[-1, 4]} tickStep={1} maxHeight={300} label="Lines x + 2y = 4 and 3x + y = 7 crossing at the point (2, 1)">
            <SeriesLine p={[0, 2]} d={[2, -1]} series="lib-c1" label="x + 2y = 4" labelAt={0.62} labelOffset={[2, -9]} />
            <SeriesLine p={[1, 4]} d={[1, -3]} series="lib-c2" label="3x + y = 7" labelAt={0.3} labelOffset={[8, 4]} />
            <Dot at={[2, 1]} className="fill-[var(--lib-c3)]" r={5} label="(2, 1)" labelOffset={[7, -8]} />
          </Plane>
        </Panel>
        <Panel title="(b) no solution">
          <Plane x={[-1, 5]} y={[-1, 4]} tickStep={1} maxHeight={300} label={`Parallel lines x + 2y = 4 and 2x + 4y = 3, a distance ${fmt(dist, 3)} apart: no common point`}>
            <SeriesLine p={[0, 2]} d={[2, -1]} series="lib-c1" label="x + 2y = 4" labelAt={0.62} labelOffset={[2, -9]} />
            <SeriesLine p={[0, 0.75]} d={[2, -1]} series="lib-c2" label="2x + 4y = 3" labelAt={0.3} labelOffset={[6, -8]} />
            <PlaneText at={[3.4, 2.8]} className="fill-ink-muted text-[12px]" anchor="middle">no common point</PlaneText>
          </Plane>
        </Panel>
        <Panel title="(c) infinitely many solutions">
          <Plane x={[-1, 5]} y={[-1, 4]} tickStep={1} maxHeight={300} label="The lines x + 2y = 4 and 2x + 4y = 8 coincide: every point of the line is a solution">
            <SeriesLine p={[0, 2]} d={[2, -1]} series="lib-c1" label="x + 2y = 4" labelAt={0.62} labelOffset={[2, -9]} />
            <SeriesLine p={[0, 2]} d={[2, -1]} series="lib-c2" dashed width={2} label="2x + 4y = 8" labelAt={0.25} labelOffset={[6, -8]} />
            <PlaneText at={[0.2, 3.5]} className="fill-ink-muted text-[12px]">every point of the line</PlaneText>
            <PlaneText at={[0.2, 3.1]} className="fill-ink-muted text-[12px]">is a solution</PlaneText>
          </Plane>
        </Panel>
      </PanelGrid>
    </Fig>
  )
}

/* ───────────────────────── i1-2 ───────────────────────── */

type Pic = 'row' | 'col'

function I12() {
  const [A, setA] = useState<number[][]>(SYSTEM_DEFAULT.A.map((r) => r.slice()))
  const [b, setB] = useState<number[]>(SYSTEM_DEFAULT.b.slice())
  const [pic, setPic] = useState<Pic>('row')
  const Am = A as unknown as Mat2
  const bv: Vec2 = [b[0], b[1]]
  const sys = useMemo(() => analyzeSystem(Am, bv), [A, b]) // eslint-disable-line react-hooks/exhaustive-deps
  const col1: Vec2 = [A[0][0], A[1][0]]
  const col2: Vec2 = [A[0][1], A[1][1]]
  const load = (p: { A: Mat2; b: Vec2 }) => {
    setA(p.A.map((r) => r.slice()))
    setB(p.b.slice())
  }
  const reset = () => {
    load(SYSTEM_DEFAULT)
    setPic('row')
  }
  const rows = [0, 1].map((i) => rowLine(A[i][0], A[i][1], b[i]))
  const label = pic === 'row'
    ? `Row picture: line 1 is ${fmtTrim(A[0][0])}x + ${fmtTrim(A[0][1])}y = ${fmtTrim(b[0])} and line 2 is ${fmtTrim(A[1][0])}x + ${fmtTrim(A[1][1])}y = ${fmtTrim(b[1])}`
    : `Column picture: column 1 = (${fmtTrim(col1[0])}, ${fmtTrim(col1[1])}), column 2 = (${fmtTrim(col2[0])}, ${fmtTrim(col2[1])}), target b = (${fmtTrim(b[0])}, ${fmtTrim(b[1])})`
  const sol = sys.solution
  return (
    <Fig
      id="i1-2"
      number="1.5"
      kind="Interactive"
      title="One system, two pictures: switch between the row picture and the column picture of a 2 by 2 system."
      note="The same two equations, read two ways. In the row picture each equation is a line and the solution is their crossing point. In the column picture the solution numbers x and y are the stretching factors that make x·(column 1) + y·(column 2) land exactly on b. Try the presets: when the lines become parallel, the two columns fall onto one line at the same moment."
    >
      <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
        <MatrixInput label="A" value={A} onChange={setA} />
        <MatrixInput label="b" value={[[b[0]], [b[1]]]} onChange={(m) => setB([m[0][0], m[1][0]])} />
        <Toggle
          label="Picture"
          value={pic}
          onChange={(x) => setPic(x as Pic)}
          options={[
            { value: 'row', label: 'Row picture' },
            { value: 'col', label: 'Column picture' },
          ]}
        />
      </div>
      <ButtonRow label="Presets">
        <ActionButton onClick={() => load(SYSTEM_PRESETS.unique)}>Unique</ActionButton>
        <ActionButton onClick={() => load(SYSTEM_PRESETS.parallel)}>Parallel</ActionButton>
        <ActionButton onClick={() => load(SYSTEM_PRESETS.same)}>Same line</ActionButton>
        <ResetButton onClick={reset} />
      </ButtonRow>
      <div className="mt-4">
        <Plane x={[-8, 8]} y={[-8, 8]} tickStep={2} label={label}>
          {pic === 'row' ? (
            <>
              {rows[0] && sys.rowDrawn[0] ? <SeriesLine p={rows[0].p} d={rows[0].d} series="lib-c1" label="row 1" labelAt={0.8} labelOffset={[6, -8]} /> : null}
              {rows[1] && sys.rowDrawn[1] ? <SeriesLine p={rows[1].p} d={rows[1].d} series="lib-c2" label="row 2" labelAt={0.2} labelOffset={[6, -8]} /> : null}
              {sol ? <Dot at={sol} className="fill-[var(--lib-c3)]" r={5} label={`(${fmtTrim(sol[0], 2)}, ${fmtTrim(sol[1], 2)})`} labelOffset={[8, -8]} /> : null}
            </>
          ) : (
            <ColumnPicture sys={sys} col1={col1} col2={col2} b={bv} />
          )}
        </Plane>
      </div>
      <Lines>
        <p>
          <InlineMath latex={`D = a_{11}a_{22} - a_{12}a_{21} = ${fmt(sys.D)}`} />
        </p>
        {sys.kind === 'unique' && sol ? (
          <p>
            Exactly one solution: x = {fmt(sol[0])}, y = {fmt(sol[1])}
            {pic === 'col' && sys.check ? <>; check: x·col1 + y·col2 = ({fmt(sys.check[0])}, {fmt(sys.check[1])})</> : null}
          </p>
        ) : null}
        <p>{sys.status}</p>
        {sys.rowNotes.map((n) => (
          <p key={n}>{n}</p>
        ))}
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">{pic === 'row' ? 'row 1' : `column 1 = (${fmtTrim(col1[0])}, ${fmtTrim(col1[1])})`}</LegendItem>
        <LegendItem series="lib-c2">{pic === 'row' ? 'row 2' : `column 2 = (${fmtTrim(col2[0])}, ${fmtTrim(col2[1])})`}</LegendItem>
        <LegendItem series="lib-c3">{pic === 'row' ? 'solution point' : `b = (${fmtTrim(b[0])}, ${fmtTrim(b[1])})`}</LegendItem>
      </LegendList>
    </Fig>
  )
}

function ColumnPicture({ sys, col1, col2, b }: { sys: ReturnType<typeof analyzeSystem>; col1: Vec2; col2: Vec2; b: Vec2 }) {
  const sol = sys.solution
  const tip1: Vec2 | null = sol ? [sol[0] * col1[0], sol[0] * col1[1]] : null
  return (
    <>
      {sys.kind !== 'unique' && sys.columnLineDir ? <SeriesLine p={[0, 0]} d={sys.columnLineDir} series="lib-c4" width={2.5} label="all combinations of the columns" labelAt={0.1} labelOffset={[10, -4]} /> : null}
      {sys.kind === 'unique' && tip1 && sol ? (
        <>
          <Arrow to={tip1} series="lib-c1" dashed width={2} />
          <Arrow from={tip1} to={b} series="lib-c2" dashed width={2} />
        </>
      ) : null}
      <Arrow to={col1} series="lib-c1" label="col 1" labelOffset={[8, 14]} />
      <Arrow to={col2} series="lib-c2" label="col 2" labelOffset={[-40, -8]} />
      <Arrow to={b} series="lib-c3" width={3.5} label="b" labelOffset={[8, -10]} />
    </>
  )
}

/* ───────────────────────── f1-4 ───────────────────────── */

function F14() {
  const gap = projectOnLine([1, 3], [2, 1])
  return (
    <Fig
      id="f1-4"
      number="1.6"
      title="A singular 2 by 2 matrix: its columns lie on one line, so only targets on that line can be built."
      note={<>The second column is twice the first, so every combination of the columns lies on the line y = x/2. The target (6, 3) lies on it and can be built as 3·col1, or col1 + col2, or in infinitely many other ways; the target (1, 3) sits a distance √5 off the line and no combination reaches it.</>}
    >
      <WidthBox>
        {(width) => {
          const narrow = width < 520
          return (
            <>
              <Plane x={[-2, 8]} y={[-1, 5]} tickStep={1} label={`Columns col 1 = (2, 1) and col 2 = (4, 2) of A on the line y = x/2. The target (6, 3) is on the line; the target (1, 3) is a distance ${fmt(gap.gap, 3)} off it`}>
                <SeriesLine p={[0, 0]} d={[2, 1]} series="lib-c4" width={2} />
                {narrow ? null : <PlaneText at={[7.9, 4.35]} anchor="end" series="lib-c4">all combinations x·col1 + y·col2</PlaneText>}
                <Arrow to={[4, 2]} series="lib-c2" dashed width={2} label={narrow ? 'col 2' : 'col 2 = (4, 2)'} labelOffset={[6, 24]} />
                <Arrow to={[2, 1]} series="lib-c1" width={3.5} label={narrow ? 'col 1' : 'col 1 = (2, 1)'} labelOffset={narrow ? [8, 22] : [-52, 38]} />
                <Segment a={[1, 3]} b={gap.foot} dashed />
                <PlaneText at={[1.5, 2]} className="fill-ink-muted text-[12px]" offset={[8, 4]}>gap √5</PlaneText>
                <Dot at={[6, 3]} className="fill-[var(--lib-c3)]" r={5} />
                <Dot at={[1, 3]} className="fill-[var(--lib-c3)]" r={5} />
                <PlaneText at={[6, 3]} anchor="end" offset={[-10, -12]}>{narrow ? 'b' : 'b = (6, 3): reachable'}</PlaneText>
                <PlaneText at={[1, 3]} anchor="middle" offset={[0, -12]}>{narrow ? 'b′' : "b' = (1, 3): unreachable"}</PlaneText>
              </Plane>
              {narrow ? (
                <LegendList>
                  <LegendItem series="lib-c4">all combinations x·col1 + y·col2</LegendItem>
                  <LegendItem series="lib-c3">b = (6, 3): reachable; b′ = (1, 3): unreachable</LegendItem>
                </LegendList>
              ) : null}
            </>
          )
        }}
      </WidthBox>
    </Fig>
  )
}

export function Ch01Visual({ id }: { id: string }) {
  switch (id) {
    case 'f1-1':
      return <F11 />
    case 'i1-1':
      return <I11 />
    case 'f1-2':
      return <F12 />
    case 'f1-3':
      return <F13 />
    case 'i1-2':
      return <I12 />
    case 'f1-4':
      return <F14 />
    default:
      return null
  }
}
