import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton } from '@/components/long-form/chart-kit'
import {
  ActionButton,
  Arrow,
  ButtonRow,
  DragPoint,
  Dot,
  LegendItem,
  Plane,
  PlaneText,
  Poly,
  PolyLine,
  RightAngle,
  Segment,
  SeriesLine,
  StrictSliderField,
  WidthBox,
  fmt,
  usePlane,
  type Vec2,
} from '@/components/library/viz-kit'
import { CircArrow, CurvedArrow, NodeCircle, StraightArrow } from './graph-parts'
import { Fig, LegendList, Lines, Panel, PanelGrid } from './shared'
import {
  clampFitPoint,
  G81,
  G82,
  F82_PATCH,
  FIT_DEFAULT,
  FIT_MAX,
  FIT_MIN,
  FIT_WINDOW,
  fitLine,
  fitOrigin,
  newPoint,
  PROJ_DEFAULT,
  PROJ_LIMIT,
  PROJ_PRESETS,
  projection,
  projMessage,
  projectOntoPlane,
  TEAM_EDGES,
  TEAM_POS,
  teamRatings,
  trialLine,
  view3,
} from './math-ch08'

const pair = (v: number[], d = 2): string => `(${v.map((x) => fmt(x, d)).join(', ')})`
const useCompact = (): boolean => usePlane().width < 460

/* ───────────────────────── f8-1 ───────────────────────── */

function F81Drawing({ stacked, tiny = false }: { stacked: boolean; /** very narrow: space names only (dimensions are in the caption) */ tiny?: boolean }) {
  // Wide: two panels side by side on one canvas. Stacked: the right panel moves under the left one.
  const L = (p: Vec2): Vec2 => (stacked ? [p[0], p[1] + 7.4] : p)
  const R = (p: Vec2): Vec2 => (stacked ? [p[0] - 6.8, p[1]] : p)
  const oL = L(G81.oL)
  const oR = R(G81.oR)
  const bow = stacked ? -1.2 : 1.3
  return (
    <>
      <Poly pts={G81.rowFloor.map(L)} series="lib-c2" opacity={0.15} width={1.5} />
      <Poly pts={G81.colFloor.map(R)} series="lib-c2" opacity={0.15} width={1.5} />
      <Segment a={oL} b={L([3.1, 6.0])} className="stroke-ink-muted" width={2} />
      <Segment a={oL} b={L([3.1, 0.9])} className="stroke-ink-muted" width={2} dashed />
      <Segment a={oR} b={R([9.9, 6.0])} className="stroke-ink-muted" width={2} />
      <Segment a={oR} b={R([9.9, 0.9])} className="stroke-ink-muted" width={2} dashed />
      <Segment a={L(G81.xr)} b={L(G81.x)} dashed className="stroke-ink-muted" width={1} />
      <Segment a={L(G81.xn)} b={L(G81.x)} dashed className="stroke-ink-muted" width={1} />
      <Arrow from={oL} to={L(G81.xr)} series="lib-c3" width={2.5} />
      <Arrow from={oL} to={L(G81.xn)} series="lib-c4" width={2.5} />
      <Arrow from={oL} to={L(G81.x)} series="lib-c1" width={2.5} />
      <Arrow from={oR} to={R(G81.ax)} series="lib-c3" width={2.5} />
      <RightAngle at={oL} a={[1, 0]} b={[0, 1]} size={0.25} />
      <RightAngle at={oR} a={[1, 0]} b={[0, 1]} size={0.25} />
      <CurvedArrow from={L(G81.xr)} to={R(G81.ax)} bow={bow} label="Axᵣ = Ax" labelOffset={stacked ? [18, 4] : [0, 16]} anchor={stacked ? 'start' : 'middle'} />
      <CurvedArrow from={L(G81.x)} to={R(G81.ax)} bow={-bow * 0.6} label="Ax" labelOffset={stacked ? [-14, 4] : [0, -8]} anchor={stacked ? 'end' : 'middle'} />
      <CurvedArrow from={L(G81.xn)} to={oR} bow={bow * 1.4} label="Axₙ = 0" labelOffset={stacked ? [20, -6] : [0, -8]} anchor={stacked ? 'start' : 'middle'} />
      <PlaneText at={L(G81.xr)} series="lib-c3" offset={[8, 16]}>xᵣ</PlaneText>
      <PlaneText at={L(G81.xn)} series="lib-c4" anchor="end" offset={[-8, 4]}>xₙ</PlaneText>
      <PlaneText at={L(G81.x)} series="lib-c1" offset={[8, -6]}>x</PlaneText>
      <PlaneText at={R(G81.ax)} series="lib-c3" offset={[8, 16]}>Ax</PlaneText>
      <PlaneText at={L([1.0, 1.25])} anchor="start" offset={[0, 0]} className="fill-ink text-[12px]">{tiny ? 'C(Aᵀ)' : 'row space C(Aᵀ), dimension r'}</PlaneText>
      <PlaneText at={L([3.1, 6.3])} anchor="middle" className="fill-ink text-[12px]">{tiny ? 'N(A)' : 'nullspace N(A), dimension n − r'}</PlaneText>
      <PlaneText at={R([7.5, 1.25])} anchor="start" className="fill-ink text-[12px]">{tiny ? 'C(A)' : 'column space C(A), dimension r'}</PlaneText>
      <PlaneText at={R([9.9, 6.3])} anchor="middle" className="fill-ink text-[12px]">{tiny ? 'N(Aᵀ)' : 'left nullspace N(Aᵀ), dimension m − r'}</PlaneText>
      <PlaneText at={L([3.1, 6.8])} anchor="middle" className="fill-ink text-[14px] font-semibold">Rⁿ</PlaneText>
      <PlaneText at={R([9.9, 6.8])} anchor="middle" className="fill-ink text-[14px] font-semibold">Rᵐ</PlaneText>
    </>
  )
}

function F81() {
  return (
    <Fig
      id="f8-1"
      number="8.1"
      title="The big picture with right angles: the row space and nullspace are perpendicular in Rⁿ, the column space and left nullspace in Rᵐ."
      note="In each space the plane and the line meet at a right angle and together fill the space (dimensions r + (n − r) = n and r + (m − r) = m). The nullspace part of x is sent to zero, so Ax = A xᵣ: only the row space part reaches the column space. The drawing is schematic; Worked example 8.1 gives a matrix with exactly these dimensions."
    >
      <WidthBox>
        {(w) => {
          const stacked = w < 560
          return (
            <Plane x={[0, stacked ? 6.6 : 13]} y={[0, stacked ? 14.4 : 7.4]} bare maxHeight={stacked ? 640 : 420} label="Schematic for n = m = 3 and r = 2. Left, R to the n: the row space as a plane and the nullspace as a perpendicular line; the vector x is the sum of its row space part and its nullspace part. Right, R to the m: the column space as a plane and the left nullspace as a perpendicular line. Dashed arrows show that A sends the row space part and x to the same vector Ax, and sends the nullspace part to zero">
              <F81Drawing stacked={stacked} tiny={w < 300} />
            </Plane>
          )
        }}
      </WidthBox>
      <LegendList>
        <LegendItem series="lib-c2">row space and column space (planes, dimension r)</LegendItem>
        <LegendItem series="lib-c1">x = xᵣ + xₙ</LegendItem>
        <LegendItem series="lib-c3">xᵣ and Ax (the row space part reaches the column space)</LegendItem>
        <LegendItem series="lib-c4">xₙ (the nullspace part is sent to 0)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i8-1 ───────────────────────── */

function I81() {
  const [a, setA] = useState<Vec2>(PROJ_DEFAULT.a)
  const [b, setB] = useState<Vec2>(PROJ_DEFAULT.b)
  const [showQ, setShowQ] = useState(false)
  const [showAngle, setShowAngle] = useState(false)
  const r = useMemo(() => projection(a, b), [a, b])
  const msg = projMessage(r.kase)
  const bad = r.kase === 'a-zero'
  const reset = () => {
    setA(PROJ_DEFAULT.a)
    setB(PROJ_DEFAULT.b)
    setShowQ(false)
    setShowAngle(false)
  }
  const set = (p: { a: Vec2; b: Vec2 }) => {
    setA(p.a)
    setB(p.b)
  }
  const MSG = 'coordinates must lie between −4 and 4'
  const bl = Math.hypot(b[0], b[1])
  // Angle arc between a and b.
  const thA = Math.atan2(a[1], a[0])
  const thB = Math.atan2(b[1], b[0])
  let dth = thB - thA
  while (dth > Math.PI) dth -= 2 * Math.PI
  while (dth < -Math.PI) dth += 2 * Math.PI
  const arcPts: Vec2[] = Array.from({ length: 25 }, (_, i) => [0.7 * Math.cos(thA + (dth * i) / 24), 0.7 * Math.sin(thA + (dth * i) / 24)])
  const bis = thA + dth / 2
  const field = (name: string, label: string, v: number, on: (x: number) => void) => (
    <StrictSliderField key={name} name="coordinates" message={MSG} label={label} value={v} min={-PROJ_LIMIT} max={PROJ_LIMIT} step={0.1} onChange={on} format={(x) => fmt(x, 1)} />
  )
  return (
    <Fig
      id="i8-1"
      number="8.2"
      kind="Interactive"
      title="Projection explorer: drag b and the direction a, and watch p, the perpendicular error e, and the projection matrix."
      note="The line through a is fixed by its direction only: stretch or reverse a and p and P stay put while x̂ compensates. The error e always meets the line at a right angle (aᵀe = 0), so ‖p‖² + ‖e‖² = ‖b‖². The perpendicular projection I − P sends b to e."
    >
      <Plane x={[-4, 4]} y={[-4, 4]} tickStep={1} maxHeight={480} label={bad ? 'Plane with vectors a (nearly zero, so no line is defined) and b' : `Plane with the line through a = ${pair(a)}, the vector b = ${pair(b)}, its projection p = ${pair(r.p)} on the line and the perpendicular error e = ${pair(r.e)}`}>
        {bad ? null : (
          <>
            <SeriesLine p={[0, 0]} d={a} series="lib-c2" width={2} />
            {showQ ? <SeriesLine p={[0, 0]} d={[-a[1], a[0]]} muted dashed width={1.5} /> : null}
            {showQ ? <Arrow to={r.e} series="lib-c4" dashed width={2} /> : null}
          </>
        )}
        {bad ? null : <Arrow to={r.p} series="lib-c3" width={3} label="p" labelOffset={[8, 16]} />}
        <Arrow to={a} series="lib-c2" width={1.75} label="a" labelOffset={[8, -8]} />
        <Arrow to={b} series="lib-c1" width={2.5} label="b" labelOffset={[8, -8]} />
        {bad ? null : <Segment a={r.p} b={b} className="stroke-[var(--lib-c4)]" width={2.5} />}
        {bad || !r.showMarker ? null : <RightAngle at={r.p} a={[-a[0], -a[1]]} b={r.e} size={0.25} />}
        {showAngle && !bad && r.kase !== 'b-zero' ? (
          <>
            <PolyLine pts={arcPts} series="lib-ink" width={1.5} />
            <PlaneText at={[1.1 * Math.cos(bis), 1.1 * Math.sin(bis)]} anchor={Math.cos(bis) >= 0 ? 'start' : 'end'} className="fill-ink text-[12px]" offset={[Math.cos(bis) >= 0 ? 4 : -4, 4]}>
              ‖b‖ |cos θ| = ‖p‖
            </PlaneText>
          </>
        ) : null}
        <DragPoint at={b} onChange={setB} label="Tip of b" series="lib-c1" snap={0.1} step={0.1} shiftFactor={10} />
        <DragPoint at={a} onChange={setA} label="Tip of a" series="lib-c2" snap={0.1} step={0.1} shiftFactor={10} />
      </Plane>
      <div className="mt-5">
        <ControlGrid max={2}>
          {field('b1', 'b1', b[0], (x) => setB([x, b[1]]))}
          {field('b2', 'b2', b[1], (x) => setB([b[0], x]))}
          {field('a1', 'a1', a[0], (x) => setA([x, a[1]]))}
          {field('a2', 'a2', a[1], (x) => setA([a[0], x]))}
        </ControlGrid>
      </div>
      <ButtonRow label="Toggles and presets">
        <ActionButton pressed={showQ} onClick={() => setShowQ((v) => !v)}>show I − P</ActionButton>
        <ActionButton pressed={showAngle} onClick={() => setShowAngle((v) => !v)}>show angle</ActionButton>
        <ActionButton onClick={() => set(PROJ_PRESETS.stretch)}>stretch a</ActionButton>
        <ActionButton onClick={() => set(PROJ_PRESETS.reverse)}>reverse a</ActionButton>
        <ActionButton onClick={() => set(PROJ_PRESETS.perpendicular)}>b perpendicular</ActionButton>
        <ResetButton onClick={reset} />
      </ButtonRow>
      <Lines mono>
        {msg ? <p className={bad ? 'font-sans font-semibold text-accent' : 'font-sans font-semibold'}>{msg}</p> : null}
        <p>aᵀb = {fmt(r.aTb)}, aᵀa = {fmt(r.aTa)}</p>
        <p>x̂ = aᵀb / aᵀa = {fmt(r.xhat, 3)}</p>
        <p>p = x̂ a = {bad ? '—' : pair(r.p)}</p>
        <p>e = b − p = {bad ? '—' : pair(r.e)}</p>
        <p>aᵀe = {fmt(r.aTe)}</p>
        <p>‖b‖² = {fmt(r.bb)} = ‖p‖² + ‖e‖² = {fmt(r.pp)} + {fmt(r.ee)}</p>
        <p className="break-words">P = {bad ? '—' : `[[${fmt(r.P[0][0], 3)}, ${fmt(r.P[0][1], 3)}], [${fmt(r.P[1][0], 3)}, ${fmt(r.P[1][1], 3)}]]`}</p>
        <p>trace P = {bad ? '—' : '1.000'}, rank {bad ? '—' : '1'}</p>
        {showAngle ? (
          <p>θ = {bad || r.kase === 'b-zero' ? '—' : `${fmt(r.thetaDeg, 1)}°`}, ‖b‖ |cos θ| = {bad || r.kase === 'b-zero' ? '—' : fmt(bl * Math.abs(r.cos))}</p>
        ) : null}
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f8-2 ───────────────────────── */

function F82Drawing() {
  const compact = useCompact()
  const O: Vec2 = [0, 0]
  const A1 = view3(G82.a1)
  const A2 = view3(G82.a2)
  const P = view3([1, 2, 1])
  const B = view3(G82.b)
  return (
    <>
      <Poly pts={F82_PATCH} series="lib-c2" opacity={0.15} width={1.5} />
      <Segment a={A1} b={P} dashed className="stroke-ink-muted" width={1.25} />
      <Segment a={A2} b={P} dashed className="stroke-ink-muted" width={1.25} />
      <Arrow from={O} to={A1} series="lib-c2" width={2.5} />
      <Arrow from={O} to={A2} series="lib-c2" width={2.5} />
      <Arrow from={O} to={B} series="lib-c1" width={2.5} />
      <Arrow from={O} to={P} series="lib-c3" width={2.5} />
      <Segment a={P} b={B} className="stroke-[var(--lib-c4)]" width={3} />
      <RightAngle at={P} a={[-1, 0]} b={[0, 1]} size={0.25} />
      <PlaneText at={A1} series="lib-c2" anchor="middle" offset={[0, 18]}>{compact ? 'a₁' : 'a1 = (1, 1, 0)'}</PlaneText>
      <PlaneText at={A2} series="lib-c2" anchor="end" offset={[-8, -6]}>{compact ? 'a₂' : 'a2 = (0, 1, 1)'}</PlaneText>
      <PlaneText at={P} series="lib-c3" offset={[10, 18]}>{compact ? 'p' : 'p = a1 + a2 = (1, 2, 1)'}</PlaneText>
      <PlaneText at={B} series="lib-c1" offset={[10, 4]}>{compact ? 'b' : 'b = (3, 0, 3)'}</PlaneText>
      <PlaneText at={[P[0], (P[1] + B[1]) / 2]} series="lib-c4" offset={[10, 4]}>{compact ? 'e' : 'e = (2, −2, 2) = 2n'}</PlaneText>
    </>
  )
}

function F82() {
  const r = useMemo(() => projectOntoPlane(G82.a1, G82.a2, G82.b), [])
  return (
    <Fig
      id="f8-2"
      number="8.3"
      title="Worked example 8.4 drawn in perspective: b = (3, 0, 3), its projection p = (1, 2, 1) onto the plane of a1 = (1, 1, 0) and a2 = (0, 1, 1), and the perpendicular error e = (2, −2, 2)."
      note="The tilted parallelogram is part of the plane C(A). The projection p is reached by going 1 unit along a1 and 1 unit along a2; the error e is perpendicular to the plane (drawn vertical) and has squared length 12, so 18 = 6 + 12."
    >
      <Plane x={[-1.6, 4.2]} y={[-0.8, 4.2]} bare maxHeight={460} label="Perspective drawing: the plane spanned by a1 = (1, 1, 0) and a2 = (0, 1, 1) is a tilted parallelogram; b = (3, 0, 3) sits above it, its projection p = a1 + a2 = (1, 2, 1) lies in the plane, and the error e = (2, −2, 2) rises vertically from p to b with a right-angle marker">
        <F82Drawing />
      </Plane>
      <Lines>
        <p className="font-mono">AᵀA x̂ = Aᵀb: [[{r.gram[0][0]}, {r.gram[0][1]}], [{r.gram[1][0]}, {r.gram[1][1]}]] x̂ = ({r.rhs[0]}, {r.rhs[1]}), x̂ = ({fmt(r.xhat[0], 0)}, {fmt(r.xhat[1], 0)})</p>
        <p className="font-mono">‖b‖² = {r.bb} = {r.pp} + {r.ee}</p>
        <LegendList>
          <LegendItem series="lib-c2">a1 = (1, 1, 0) and a2 = (0, 1, 1) span the plane</LegendItem>
          <LegendItem series="lib-c1">b = (3, 0, 3)</LegendItem>
          <LegendItem series="lib-c3">p = a1 + a2 = (1, 2, 1)</LegendItem>
          <LegendItem series="lib-c4">e = (2, −2, 2) = 2n with n = (1, −1, 1)</LegendItem>
        </LegendList>
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f8-3 ───────────────────────── */

const E_LABELS = ['e₁ = +1/2', 'e₂ = −1/2', 'e₃ = −1/2', 'e₄ = +1/2']

function F83Data() {
  const compact = useCompact()
  const f = useMemo(() => fitLine(FIT_DEFAULT), [])
  return (
    <>
      <SeriesLine p={[0, 0.5]} d={[1, 1]} series="lib-c3" width={2.25} />
      {FIT_DEFAULT.map(([t, b], i) => (
        <g key={i}>
          <Segment a={[t, f.p[i]]} b={[t, b]} className="stroke-[var(--lib-c4)]" width={2.5} />
          <Dot at={[t, f.p[i]]} className="fill-paper stroke-[var(--lib-c3)] stroke-2" r={5} />
          <Dot at={[t, b]} className="fill-[var(--lib-c1)]" r={5} />
          <PlaneText at={[t, (b + f.p[i]) / 2]} series="lib-c4" anchor="start" offset={[8, 4]}>{compact ? (f.e[i] > 0 ? '+½' : '−½') : E_LABELS[i]}</PlaneText>
        </g>
      ))}
      <Segment a={[f.centre[0] - 0.1, f.centre[1]]} b={[f.centre[0] + 0.1, f.centre[1]]} className="stroke-ink" width={1.75} />
      <Segment a={[f.centre[0], f.centre[1] - 0.1]} b={[f.centre[0], f.centre[1] + 0.1]} className="stroke-ink" width={1.75} />
    </>
  )
}

function F83() {
  return (
    <Fig
      id="f8-3"
      number="8.4"
      title="Two pictures of one least squares problem: the data with the best line b = 1/2 + t, and the vectors b, p and e in R⁴."
      note="Left: the best line misses the four points by the vertical errors ±1/2, whose squares add up to 1, the smallest possible. Right: the same numbers as vectors: b = p + e, with p in the column space and e perpendicular to it (drawn schematically). The coefficients 1/2 and 1 of the line are the combination of the columns that gives p."
    >
      <PanelGrid>
        <Panel title="The data" footer={<p>(t̄, b̄) = (1.5, 2) lies on the line (the cross).</p>}>
          <Plane x={[-0.5, 3.6]} y={[-0.5, 4.6]} tickStep={1} maxHeight={380} axisLabels={['t', 'b']} label="Data points (0, 1), (1, 1), (2, 2), (3, 4) with the best line b = 0.5 + t, vertical errors +1/2, −1/2, −1/2, +1/2 and the centre of mass (1.5, 2) on the line">
            <F83Data />
          </Plane>
        </Panel>
        <Panel
          title="The vectors (schematic)"
          footer={
            <LegendList>
              <LegendItem series="lib-c1">b = (1, 1, 2, 4)</LegendItem>
              <LegendItem series="lib-c3">p = (1/2, 3/2, 5/2, 7/2)</LegendItem>
              <LegendItem series="lib-c4">e = (1/2, −1/2, −1/2, 1/2)</LegendItem>
              <LegendItem series="lib-c2">C(A) = combinations of (1, 1, 1, 1) and (0, 1, 2, 3)</LegendItem>
              <li className="font-mono">‖b‖² = 22 = ‖p‖² + ‖e‖² = 21 + 1</li>
            </LegendList>
          }
        >
          <Plane x={[0, 5.5]} y={[0, 5]} bare maxHeight={380} label="Schematic of R⁴: the column space C(A) drawn as a plane, the vector b above it, its projection p in the plane and the error e from p up to b with a right-angle marker">
            <Poly pts={[[0.3, 0.6], [3.9, 0.6], [4.9, 2.2], [1.3, 2.2]]} series="lib-c2" opacity={0.15} width={1.5} />
            <Arrow from={[1.4, 1.2]} to={[3.4, 4.2]} series="lib-c1" width={2.5} label="b" labelOffset={[8, -4]} />
            <Arrow from={[1.4, 1.2]} to={[3.4, 1.6]} series="lib-c3" width={2.5} label="p" labelOffset={[8, 16]} />
            <Segment a={[3.4, 1.6]} b={[3.4, 4.2]} className="stroke-[var(--lib-c4)]" width={3} />
            <RightAngle at={[3.4, 1.6]} a={[-1, 0]} b={[0, 1]} size={0.25} />
            <PlaneText at={[3.4, 2.9]} series="lib-c4" offset={[8, 4]}>e</PlaneText>
            <Dot at={[1.4, 1.2]} className="fill-ink" r={3.5} label="O" labelOffset={[-12, 16]} />
            <PlaneText at={[4.9, 2.2]} anchor="end" offset={[-4, -8]} className="fill-ink-muted text-[12px]">C(A)</PlaneText>
          </Plane>
        </Panel>
      </PanelGrid>
    </Fig>
  )
}

/* ───────────────────────── i8-2 ───────────────────────── */

function I82() {
  const [pts, setPts] = useState<Vec2[]>(FIT_DEFAULT)
  const [squares, setSquares] = useState(false)
  const [trial, setTrial] = useState(false)
  const [origin, setOrigin] = useState(false)
  const [cTr, setCTr] = useState(0)
  const [dTr, setDTr] = useState(1)
  const fit = useMemo(() => fitLine(pts), [pts])
  const o = useMemo(() => fitOrigin(pts), [pts])
  const tr = useMemo(() => (fit.singular ? null : trialLine(pts, fit, cTr, dTr)), [pts, fit, cTr, dTr])
  const reset = () => {
    setPts(FIT_DEFAULT)
    setSquares(false)
    setTrial(false)
    setOrigin(false)
    setCTr(0)
    setDTr(1)
  }
  const move = (i: number, q: Vec2) => setPts((p) => p.map((v, j) => (j === i ? clampFitPoint(q) : v)))
  const showTrial = trial && !origin
  const modelOk = origin ? !o.degenerate : !fit.singular
  const lineP: Vec2 = origin ? [0, 0] : [0, fit.C]
  const slope = origin ? o.D : fit.D
  const errs = origin ? o.e : fit.e
  const fitted = pts.map((q, i) => q[1] - errs[i])
  const sseNow = origin ? o.sse : fit.sse
  const [tb, bb] = fit.centre
  const onLine = !origin && !fit.singular && Math.abs(fit.C + fit.D * tb - bb) < 1e-9
  return (
    <Fig
      id="i8-2"
      number="8.5"
      kind="Interactive"
      title="Least squares line fitter: drag 3 to 6 data points and watch the best line, its errors and the normal equations; then try to beat it."
      note="Drag the points: the best line passes through the centre of mass and its errors always satisfy Σ eᵢ = 0 and Σ tᵢ eᵢ = 0, the two normal equations. With “show squares” the sum of squares is a total area. A trial line can never do better: its excess is exactly ‖A(x̂ − x)‖²."
    >
      <Plane x={FIT_WINDOW.t} y={FIT_WINDOW.b} tickStep={1} maxHeight={520} axisLabels={['t', 'b']} label={`Plot of ${pts.length} data points with ${origin ? 'the best line through the origin' : 'the best line'}${modelOk ? '' : ' undefined for these points'}; vertical error segments are drawn from the line to each point`}>
        {modelOk && squares
          ? pts.map((q, i) => {
              const s = Math.abs(errs[i])
              return <Poly key={`sq${i}`} pts={[[q[0], fitted[i]], [q[0], q[1]], [q[0] + s, q[1]], [q[0] + s, fitted[i]]]} series="lib-c4" opacity={0.2} width={0} />
            })
          : null}
        {modelOk ? <SeriesLine p={lineP} d={[1, slope]} series="lib-c3" width={2.5} label={origin ? 'model b = Dt' : undefined} labelAt={0.78} labelOffset={[0, -10]} /> : null}
        {modelOk ? pts.map((q, i) => <Segment key={`e${i}`} a={[q[0], fitted[i]]} b={q} className="stroke-[var(--lib-c4)]" width={2} />) : null}
        {showTrial ? <SeriesLine p={[0, cTr]} d={[1, dTr]} dashed width={1.75} /> : null}
        {showTrial ? pts.map((q, i) => <Segment key={`t${i}`} a={[q[0], cTr + dTr * q[0]]} b={q} dashed className="stroke-ink-muted" width={1.25} />) : null}
        {fit.centre.every(Number.isFinite) ? (
          <>
            <Segment a={[tb - 0.15, bb]} b={[tb + 0.15, bb]} className="stroke-ink" width={1.75} />
            <Segment a={[tb, bb - 0.15]} b={[tb, bb + 0.15]} className="stroke-ink" width={1.75} />
          </>
        ) : null}
        {pts.map((q, i) => (
          <DragPoint key={i} at={q} onChange={(p) => move(i, p)} label={`Data point ${i + 1}`} series="lib-c1" snap={0.1} step={0.1} shiftFactor={10} />
        ))}
      </Plane>
      <ButtonRow label="Data and options">
        <ActionButton disabled={pts.length >= FIT_MAX} onClick={() => setPts((p) => [...p, newPoint(p)])}>Add point</ActionButton>
        <ActionButton disabled={pts.length <= FIT_MIN} onClick={() => setPts((p) => p.slice(0, -1))}>Remove last point</ActionButton>
        <ActionButton pressed={squares} onClick={() => setSquares((v) => !v)}>show squares</ActionButton>
        <ActionButton pressed={trial && !origin} disabled={origin} onClick={() => setTrial((v) => !v)}>trial line</ActionButton>
        <ActionButton pressed={origin} onClick={() => setOrigin((v) => !v)}>through the origin only</ActionButton>
        <ResetButton onClick={reset} />
      </ButtonRow>
      {showTrial ? (
        <div className="mt-4">
          <ControlGrid max={2}>
            <StrictSliderField name="C_tr" message="C_tr must be between −3 and 5" label="C_tr" value={cTr} min={-3} max={5} step={0.1} onChange={setCTr} format={(x) => fmt(x, 1)} />
            <StrictSliderField name="D_tr" message="D_tr must be between −2 and 3" label="D_tr" value={dTr} min={-2} max={3} step={0.05} onChange={setDTr} format={(x) => fmt(x, 2)} />
          </ControlGrid>
        </div>
      ) : null}
      <Lines mono>
        {origin ? (
          o.degenerate ? (
            <p className="font-sans font-semibold text-accent">All t are 0: the model b = Dt predicts 0 at every point, and D is not determined.</p>
          ) : null
        ) : fit.singular ? (
          <p className="font-sans font-semibold text-accent">All points have the same t. The columns (1, …, 1) and (t₁, …, tₘ) are dependent, so AᵀA is singular: every line through (t̄, b̄) fits equally well, and there is no unique best line.</p>
        ) : fit.exact ? (
          <p className="font-sans font-semibold">All points lie on one line: b is in the column space and e = 0.</p>
        ) : null}
        {!origin ? (
          <>
            <p className="break-words">[[{fmt(fit.S0)}, {fmt(fit.S1)}], [{fmt(fit.S1)}, {fmt(fit.S2)}]] [C; D] = [{fmt(fit.T0)}; {fmt(fit.T1)}]</p>
            <p>det = S0 S2 − S1² = {fmt(fit.det)}</p>
            <p>best line: b = {fmt(fit.C, 3)} + {fmt(fit.D, 3)} t</p>
          </>
        ) : (
          <p>D̂ = Σ tb / Σ t² = {fmt(o.D, 3)}</p>
        )}
        <p className="break-words">errors e = {modelOk ? pair(errs) : '—'}</p>
        <p>Σ eᵢ = {modelOk ? fmt(origin ? o.sumE : fit.sumE) : '—'}</p>
        <p>Σ tᵢ eᵢ = {modelOk ? fmt(origin ? o.sumTE : fit.sumTE) : '—'}</p>
        <p>sum of squares = {modelOk ? fmt(sseNow, 3) : '—'}</p>
        <p>centre of mass (t̄, b̄) = ({fmt(tb)}, {fmt(bb)}){!origin && !fit.singular ? (onLine ? ' — on the line ✓' : '') : ''}</p>
        {showTrial && tr ? (
          <>
            <p>trial sum of squares = {fmt(tr.sse, 3)}</p>
            <p>gap = trial − best = {fmt(tr.gap, 3)}</p>
            <p>‖A(x̂ − x)‖² = {fmt(tr.check, 3)}</p>
          </>
        ) : null}
        {showTrial && !tr ? <p>trial: — (no unique best line)</p> : null}
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f8-4 ───────────────────────── */

const TEAM_TEXT = [
  { margin: '3', pred: '7/3', err: '+2/3' },
  { margin: '1', pred: '1/3', err: '+2/3' },
  { margin: '2', pred: '8/3', err: '−2/3' },
]
const RATING = ['x₁ = 0', 'x₂ = 7/3', 'x₃ = 8/3']
const CENTRED = ['(−5/3)', '(2/3)', '(1)']

function F84Drawing() {
  const compact = useCompact()
  const t = useMemo(() => teamRatings(), [])
  return (
    <>
      {TEAM_EDGES.map(([s, e], k) => (
        <StraightArrow key={k} from={TEAM_POS[s - 1]} to={TEAM_POS[e - 1]} r0={0.25} r1={0.25} width={2} />
      ))}
      <CircArrow at={t.centroid} radius={0.55} colour="lib-c4" width={2.5} label="e" />
      {/* edge labels */}
      {compact ? (
        <>
          <PlaneText at={[2, 0]} series="lib-c4" anchor="middle" offset={[0, 16]}>+2/3</PlaneText>
          <PlaneText at={[3.2, 1.6]} series="lib-c4" anchor="start" offset={[4, 4]}>+2/3</PlaneText>
          <PlaneText at={[0.8, 1.6]} series="lib-c4" anchor="end" offset={[-4, 4]}>−2/3</PlaneText>
        </>
      ) : (
        <>
          <PlaneText at={[2, 0]} anchor="middle" offset={[0, 18]}>margin {TEAM_TEXT[0].margin} · predicted {TEAM_TEXT[0].pred} · error <tspan style={{ fill: 'var(--lib-c4)' }}>{TEAM_TEXT[0].err}</tspan></PlaneText>
          {[1, 2].map((k) => {
            const right = k === 1
            const base: Vec2 = right ? [3.15, 1.75] : [0.85, 1.75]
            return (
              <g key={k}>
                <PlaneText at={base} anchor={right ? 'start' : 'end'} offset={[right ? 6 : -6, -12]}>margin {TEAM_TEXT[k].margin}</PlaneText>
                <PlaneText at={base} anchor={right ? 'start' : 'end'} offset={[right ? 6 : -6, 3]}>predicted {TEAM_TEXT[k].pred}</PlaneText>
                <PlaneText at={base} anchor={right ? 'start' : 'end'} offset={[right ? 6 : -6, 18]}>error <tspan style={{ fill: 'var(--lib-c4)' }}>{TEAM_TEXT[k].err}</tspan></PlaneText>
              </g>
            )
          })}
        </>
      )}
      {TEAM_POS.map((p, j) => (
        <g key={j}>
          <NodeCircle at={p} label={String(j + 1)} r={0.25} />
          <PlaneText at={p} series="lib-c3" anchor={j === 0 ? 'end' : j === 1 ? 'start' : 'middle'} offset={j === 0 ? [-18, 4] : j === 1 ? [18, 4] : [0, -22]}>{RATING[j]}</PlaneText>
          <PlaneText at={p} anchor={j === 0 ? 'end' : j === 1 ? 'start' : 'middle'} className="fill-ink-muted text-[11px]" offset={j === 0 ? [-18, 20] : j === 1 ? [18, 20] : [0, -8]}>{CENTRED[j]}</PlaneText>
        </g>
      ))}
    </>
  )
}

function F84() {
  const t = useMemo(() => teamRatings(), [])
  return (
    <Fig
      id="f8-4"
      number="8.6"
      title="Least squares on a graph: the best ratings for three teams, and the leftover error circulating around the loop."
      note="Each arrow points from the loser to the winner. The margins around the loop are inconsistent by 3 + 1 − 2 = 2 points; least squares spreads this equally, 2/3 per game, so the error vector is a loop current, an element of N(Aᵀ)."
    >
      <Plane x={[-1.2, 5.2]} y={[-0.9, 4.0]} bare maxHeight={440} label="Three teams: 1 at the lower left, 2 at the lower right, 3 at the top. Arrows from loser to winner: 1 to 2 with margin 3, 2 to 3 with margin 1, 1 to 3 with margin 2. Best ratings x = (0, 7/3, 8/3); the errors 2/3, 2/3, −2/3 circulate counter-clockwise around the loop">
        <F84Drawing />
      </Plane>
      <Lines>
        <p className="font-mono">e = (2/3)(1, 1, −1) = {pair(t.e, 3)}</p>
        <p className="font-mono">sum of squares 4/3 = {fmt(t.sse, 3)}</p>
        <LegendList>
          <li>1 → 2: margin 3 · predicted 7/3 · error +2/3</li>
          <li>2 → 3: margin 1 · predicted 1/3 · error +2/3</li>
          <li>1 → 3: margin 2 · predicted 8/3 · error −2/3</li>
          <li>ratings with team 1 grounded: x = (0, 7/3, 8/3); centred to add to zero: (−5/3, 2/3, 1)</li>
        </LegendList>
      </Lines>
    </Fig>
  )
}

export function Ch08Visual({ id }: { id: string }) {
  switch (id) {
    case 'f8-1':
      return <F81 />
    case 'i8-1':
      return <I81 />
    case 'f8-2':
      return <F82 />
    case 'f8-3':
      return <F83 />
    case 'i8-2':
      return <I82 />
    case 'f8-4':
      return <F84 />
    default:
      return null
  }
}
