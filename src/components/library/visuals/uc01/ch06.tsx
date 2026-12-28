import { useMemo, useState } from 'react'
import { ResetButton, Toggle } from '@/components/long-form/chart-kit'
import {
  ActionButton,
  Arrow,
  ButtonRow,
  CellGrid,
  DragPoint,
  Dot,
  LegendItem,
  Plane,
  PlaneText,
  Poly,
  Ring,
  RightAngle,
  Segment,
  SeriesLine,
  WidthBox,
  fmt,
  fmtTrim,
  usePlane,
  type TextCell,
  type Vec2,
} from '@/components/library/viz-kit'
import { Fig, LegendList, Lines, Panel, PanelGrid } from './shared'
import {
  analyzeBasis,
  analyzeFour,
  BASIS_DEFAULT,
  BASIS_PRESETS,
  clipRay,
  F61,
  F63_A,
  F63_LAYERS,
  FOUR_DEFAULT,
  FOUR_PRESETS,
  fmtCoord,
  snapClamp,
  snapHalf,
} from './math-ch06'

const C4 = 'fill-[var(--lib-c4)]'
const C3 = 'fill-[var(--lib-c3)]'
const C1 = 'fill-[var(--lib-c1)]'
const C2 = 'fill-[var(--lib-c2)]'

const pair = (v: Vec2) => `(${fmt(v[0])}, ${fmt(v[1])})`
const onOff = [
  { value: 'on', label: 'On' },
  { value: 'off', label: 'Off' },
]

/* ───────────────────────── f6-1 ───────────────────────── */

function SkewGrid({ v1, v2, range, opacity = 0.35 }: { v1: Vec2; v2: Vec2; range: number; opacity?: number }) {
  const ks = Array.from({ length: 2 * range + 1 }, (_, i) => i - range)
  return (
    <>
      {ks.map((k) => (
        <SeriesLine key={`a${k}`} p={[k * v2[0], k * v2[1]]} d={v1} muted width={0.75} opacity={opacity} />
      ))}
      {ks.map((k) => (
        <SeriesLine key={`b${k}`} p={[k * v1[0], k * v1[1]]} d={v2} muted width={0.75} opacity={opacity} />
      ))}
    </>
  )
}

function F61Fig() {
  const plane = { x: [-1.5, 4.5] as [number, number], y: [-2, 3] as [number, number], tickStep: 1, maxHeight: 280 }
  const n = Math.hypot(...F61.v)
  const off: Vec2 = [(-0.12 * F61.v[1]) / n, (0.12 * F61.v[0]) / n]
  return (
    <Fig
      id="f6-1"
      number="6.1"
      title="Dependent and independent vectors in the plane."
      note="Panels 1 to 3 show dependent lists: in each, a combination with coefficients not all zero returns to the origin (in panel 3, walk along v1, back along v2 and back along v3). Panel 4 shows an independent pair: their combinations form a grid covering the plane, and only the zero combination lands on the origin."
    >
      <PanelGrid>
        <Panel title="v and 2v: dependent" footer={<LegendList><LegendItem series="lib-c2">2·v − 1·(2v) = 0</LegendItem></LegendList>}>
          <Plane {...plane} label="The vector v = (2, 1) and its multiple 2v = (4, 2) lie along the same line, so the pair is dependent">
            <Arrow to={F61.v} series="lib-c1" width={3} label="v" labelOffset={[-6, 20]} />
            <Arrow from={off} to={[F61.v2[0] + off[0], F61.v2[1] + off[1]]} series="lib-c2" width={1.5} label="2v" labelOffset={[8, -8]} />
          </Plane>
        </Panel>
        <Panel title="v and 0: dependent" footer={<LegendList><LegendItem series="lib-c4">0·v + 5·0 = 0</LegendItem></LegendList>}>
          <Plane {...plane} label="The vector v = (2, 1) and the zero vector, which is the origin; a list containing 0 is dependent">
            <Arrow to={F61.v} series="lib-c1" label="v" labelOffset={[8, 16]} />
            <Dot at={[0, 0]} className={C4} r={6} label="0" labelOffset={[-14, 22]} />
          </Plane>
        </Panel>
        <Panel title="three vectors in the plane: dependent" footer={<LegendList><LegendItem series="lib-c3">v1 − v2 − v3 = 0: walk along v1, back along v2 (−v2), back along v3 (−v3).</LegendItem></LegendList>}>
          <Plane {...plane} label="Three vectors v1 = (2, 1), v2 = (1, 2) and v3 = (1, −1) = v1 − v2; the dashed closed path goes along v1, then −v2, then −v3 back to the origin">
            <Arrow from={[2, 1]} to={[1, -1]} series="lib-c2" dashed width={2} />
            <Arrow from={[1, -1]} to={[0, 0]} series="lib-c3" dashed width={2} />
            <Arrow to={F61.w1} series="lib-c1" width={2} dashed={false} label="v1" labelOffset={[8, 14]} />
            <Arrow to={F61.w2} series="lib-c2" label="v2" labelOffset={[8, -6]} />
            <Arrow to={F61.w3} series="lib-c3" label="v3" labelOffset={[8, 16]} />
            <PlaneText at={[1.5, 0]} series="lib-c2" offset={[10, 2]}>−v2</PlaneText>
            <PlaneText at={[0.5, -0.5]} series="lib-c3" anchor="end" offset={[-6, 14]}>−v3</PlaneText>
          </Plane>
        </Panel>
        <Panel title="two directions: independent" footer={<LegendList><LegendItem series="lib-c1">c v1 + d v2 = 0 only for c = d = 0 (det = 2·2 − 1·1 = 3 ≠ 0).</LegendItem></LegendList>}>
          <Plane {...plane} label="Two vectors v1 = (2, 1) and v2 = (1, 2) in different directions with the skew grid of their integer combinations; only the zero combination lands on the origin">
            <SkewGrid v1={F61.w1} v2={F61.w2} range={2} />
            <Arrow to={F61.w1} series="lib-c1" label="v1" labelOffset={[8, 16]} />
            <Arrow to={F61.w2} series="lib-c2" label="v2" labelOffset={[-22, -2]} />
          </Plane>
        </Panel>
      </PanelGrid>
    </Fig>
  )
}

/* ───────────────────────── i6-1 ───────────────────────── */

function I61() {
  const [v1, setV1] = useState<Vec2>(BASIS_DEFAULT.v1)
  const [v2, setV2] = useState<Vec2>(BASIS_DEFAULT.v2)
  const [b, setB] = useState<Vec2>(BASIS_DEFAULT.b)
  const [snap, setSnap] = useState(true)
  const a = useMemo(() => analyzeBasis(v1, v2, b), [v1, v2, b])
  const step = snap ? 0.5 : 0.1
  const put = (set: (p: Vec2) => void) => (p: Vec2) => set(snap ? snapHalf(p) : p)
  const load = (i: number) => {
    const p = BASIS_PRESETS[i]
    setV1(p.v1)
    setV2(p.v2)
    setB(p.b)
  }
  const reset = () => {
    load(0)
    setSnap(true)
  }
  const changeSnap = (on: boolean) => {
    setSnap(on)
    if (on) {
      setV1((p) => snapHalf(p))
      setV2((p) => snapHalf(p))
      setB((p) => snapHalf(p))
    }
  }
  const path = a.mode === 'basis' ? a.c : a.mode === 'line' ? a.cp : null
  const mid: Vec2 | null = path ? [path[0] * v1[0], path[0] * v1[1]] : null
  const spanText = a.mode === 'point' ? 'the span is {0}' : a.p ? `the span is the line through (${fmt(a.p[0])}, ${fmt(a.p[1])})` : ''
  return (
    <Fig
      id="i6-1"
      number="6.2"
      kind="Interactive"
      title="Basis explorer: choose v1 and v2, and find the coordinates of b."
      note="Drag v1 and v2. While they point in different directions, their combinations form a grid that covers the plane, and the target b has exactly one pair of coordinates (the dashed path). When they line up, the grid collapses to a line: b then has no coordinates at all, or infinitely many."
    >
      <ButtonRow label="Presets">
        {BASIS_PRESETS.map((p, i) => (
          <ActionButton key={p.label} onClick={() => load(i)}>
            {p.label}
          </ActionButton>
        ))}
      </ButtonRow>
      <div className="mt-4">
        <Plane x={[-8, 8]} y={[-8, 8]} tickStep={1} maxHeight={480} label={`Plane with v1 = ${pair(v1)}, v2 = ${pair(v2)} and the target b = ${pair(b)}. ${a.mode === 'basis' ? `The vectors are independent and b has coordinates c1 = ${fmtCoord(a.c![0])}, c2 = ${fmtCoord(a.c![1])}.` : a.hasCoords ? 'The vectors are dependent; b lies on their span and has infinitely many coordinate pairs.' : 'The vectors are dependent and b is not in their span, so it has no coordinates.'}`}>
          {a.mode === 'basis' ? <SkewGrid v1={v1} v2={v2} range={8} opacity={0.3} /> : null}
          {a.mode === 'line' && a.p ? <SeriesLine p={[0, 0]} d={a.p} series="lib-c1" width={2.5} /> : null}
          {a.mode === 'point' ? <Dot at={[0, 0]} className={C1} r={5} /> : null}
          {path && mid ? (
            <>
              <Arrow to={mid} series="lib-c1" dashed width={2} />
              {Math.abs(path[1]) > 1e-9 ? <Arrow from={mid} to={b} series="lib-c2" dashed width={2} /> : null}
            </>
          ) : null}
          <Arrow to={v1} series="lib-c1" width={3} label="v1" labelOffset={[8, 16]} />
          <Arrow to={v2} series="lib-c2" width={3} label="v2" labelOffset={[-22, -6]} />
          {a.hasCoords ? <Dot at={b} className={C3} r={5} label="b" labelOffset={[10, -10]} /> : <Ring at={b} series="lib-c4" r={7} label="b" labelOffset={[11, -10]} />}
          <DragPoint at={b} onChange={put(setB)} label="Target b" series={a.hasCoords ? 'lib-c3' : 'lib-c4'} snap={step} step={0.5} />
          <DragPoint at={v2} onChange={put(setV2)} label="Tip of v2" series="lib-c2" snap={step} step={0.5} />
          <DragPoint at={v1} onChange={put(setV1)} label="Tip of v1" series="lib-c1" snap={step} step={0.5} />
        </Plane>
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
        <span className="flex items-center gap-2 text-sm text-ink-muted">
          Snap to the half-integer grid
          <Toggle label="Snap to the half-integer grid" options={onOff} value={snap ? 'on' : 'off'} onChange={(x) => changeSnap(x === 'on')} />
        </span>
        <ResetButton onClick={reset} />
      </div>
      <Lines>
        <p>
          v1 = {pair(v1)}, v2 = {pair(v2)}, b = {pair(b)}
        </p>
        {a.mode === 'basis' ? (
          <p className="font-semibold">det [v1 v2] = {fmt(a.D)} → independent: v1, v2 is a basis of R²</p>
        ) : (
          <p className="font-semibold">
            det = {fmt(a.D)} → dependent: {spanText}
          </p>
        )}
        {a.mode === 'basis' && a.c ? (
          <>
            <p>
              coordinates of b: c1 = {fmtCoord(a.c[0])}, c2 = {fmtCoord(a.c[1])}
            </p>
            <p>
              check: c1·v1 + c2·v2 = ({fmtCoord(a.c[0] * v1[0] + a.c[1] * v2[0])}, {fmtCoord(a.c[0] * v1[1] + a.c[1] * v2[1])})
            </p>
            {a.nearlyDependent ? <p className="text-accent">nearly dependent: small changes in b cause large changes in the coordinates</p> : null}
          </>
        ) : null}
        {a.mode === 'line' && a.hasCoords && a.cp && a.s ? (
          <p>
            b is in the span, but its coordinates are not unique: (c1, c2) = ({fmtCoord(a.cp[0])}, {fmtCoord(a.cp[1])}) + λ·({fmtCoord(a.s[0])}, {fmtCoord(a.s[1])})
          </p>
        ) : null}
        {a.mode === 'point' && a.hasCoords ? <p>b = 0 is in the span {'{0}'}: every pair (c1, c2) works, so the coordinates are not unique.</p> : null}
        {a.mode !== 'basis' && !a.hasCoords ? <p className="font-semibold text-accent">b is not in the span: no coordinates</p> : null}
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f6-2 ───────────────────────── */

const DIAMOND = (cx: number, cy: number, sx: number, sy: number): Vec2[] => [[cx, cy], [cx + sx * -2, cy + sy * 2], [cx, cy + sy * 4], [cx + sx * 2, cy + sy * 2]]

function Diamond({ pts, series }: { pts: Vec2[]; series: 'lib-c1' | 'lib-c2' }) {
  return (
    <>
      <Poly pts={pts} series={series} opacity={0.2} width={0} />
      <Poly pts={pts} series="lib-ink" opacity={0} width={1.5} />
    </>
  )
}

const SPACES = [
  { name: 'row space C(Aᵀ)', short: 'C(Aᵀ)', dim: 'dimension r (here 2)', at: [4, 2] as Vec2 },
  { name: 'nullspace N(A)', short: 'N(A)', dim: 'dimension n − r (here 2)', at: [4, -2] as Vec2 },
  { name: 'column space C(A)', short: 'C(A)', dim: 'dimension r (here 2)', at: [12, 2] as Vec2 },
  { name: 'left nullspace N(Aᵀ)', short: 'N(Aᵀ)', dim: 'dimension m − r (here 1)', at: [12, -2] as Vec2 },
]

function F62() {
  return (
    <Fig
      id="f6-2"
      number="6.3"
      title="The big picture: the four fundamental subspaces and their dimensions."
      note="Left, the input space Rⁿ holds the row space and the nullspace; right, the output space Rᵐ holds the column space and the left nullspace. The dimensions r and n − r add to n, and r and m − r add to m. The numbers in brackets are those of the chapter's 3 by 4 example of rank 2. Chapter 8 adds that each pair is perpendicular."
    >
      <WidthBox>
        {(width) => {
          const wide = width >= 560
          return (
            <>
              <Plane bare x={[-0.5, 16.5]} y={[-5.4, 5.6]} maxHeight={420} label="The input space Rⁿ with the row space (dimension r) and the nullspace (dimension n − r) meeting at the origin, and the output space Rᵐ with the column space (dimension r) and the left nullspace (dimension m − r); A carries the row space onto the column space and the nullspace to 0. Example: m = 3, n = 4, r = 2.">
                <Diamond pts={DIAMOND(4, 0, 1, 1)} series="lib-c1" />
                <Diamond pts={DIAMOND(4, 0, 1, -1)} series="lib-c2" />
                <Diamond pts={DIAMOND(12, 0, 1, 1)} series="lib-c1" />
                <Diamond pts={DIAMOND(12, 0, 1, -1)} series="lib-c2" />
                <Dot at={[4, 0]} className="fill-ink" r={4} label="0" labelOffset={[-14, 4]} />
                <Dot at={[12, 0]} className="fill-ink" r={4} label="0" labelOffset={[-14, 4]} />
                <PlaneText at={[4, 5.1]} anchor="middle" className="fill-ink text-[13px] font-semibold">Rⁿ (here R⁴)</PlaneText>
                <PlaneText at={[12, 5.1]} anchor="middle" className="fill-ink text-[13px] font-semibold">Rᵐ (here R³)</PlaneText>
                <Arrow from={[5.2, 2.4]} to={[10.8, 2.4]} series="lib-ink" width={1.5} label="A" labelOffset={[-4, -8]} />
                <Arrow from={[5.2, -2.4]} to={[11.8, -0.15]} series="lib-ink" width={1.5} label="A" labelOffset={[-12, -10]} />
                {SPACES.map((s) => (
                  <g key={s.short}>
                    <PlaneText at={[s.at[0], s.at[1] + 0.3]} anchor="middle" className="fill-ink text-[12px]">{wide ? s.name : s.short}</PlaneText>
                    {wide ? <PlaneText at={[s.at[0], s.at[1] - 0.3]} anchor="middle" className="fill-ink-muted text-[12px]">{s.dim}</PlaneText> : null}
                  </g>
                ))}
                {wide ? (
                  <>
                    <PlaneText at={[8, 3]} anchor="middle" className="fill-ink-muted text-[12px]">row space → column space</PlaneText>
                    <PlaneText at={[8, -1.5]} anchor="middle" className="fill-ink-muted text-[12px]">nullspace → 0</PlaneText>
                    <PlaneText at={[8, -5]} anchor="middle" className="fill-ink text-[13px]">r + (n − r) = n   and   r + (m − r) = m</PlaneText>
                  </>
                ) : null}
              </Plane>
              {wide ? null : (
                <Lines>
                  {SPACES.map((s) => (
                    <p key={s.short}>
                      {s.name}: {s.dim}
                    </p>
                  ))}
                  <p>A carries the row space onto the column space, and the nullspace to 0.</p>
                  <p>r + (n − r) = n and r + (m − r) = m</p>
                </Lines>
              )}
            </>
          )
        }}
      </WidthBox>
    </Fig>
  )
}

/* ───────────────────────── i6-2 ───────────────────────── */

function I62() {
  const [u, setU] = useState<Vec2>(FOUR_DEFAULT.u)
  const [v, setV] = useState<Vec2>(FOUR_DEFAULT.v)
  const [x, setX] = useState<Vec2>(FOUR_DEFAULT.x)
  const [y, setY] = useState<Vec2>(FOUR_DEFAULT.y)
  const [decomp, setDecomp] = useState(true)
  const f = useMemo(() => analyzeFour(u, v, x, y), [u, v, x, y])
  const rank0 = f.rank === 0
  const axClip = clipRay(f.Ax, 12)
  const load = (i: number) => {
    const p = FOUR_PRESETS[i]
    setU(p.u)
    setV(p.v)
    setX(p.x)
    setY(p.y)
  }
  const reset = () => {
    load(0)
    setDecomp(true)
  }
  const sq = [[-6, -6], [6, -6], [6, 6], [-6, 6]] as Vec2[]
  const sq2 = [[-12, -12], [12, -12], [12, 12], [-12, 12]] as Vec2[]
  return (
    <Fig
      id="i6-2"
      number="6.4"
      kind="Interactive"
      title="Four-subspaces explorer for a 2 by 2 matrix of rank one, A = u vᵀ."
      note="Left: the input plane, where the row space (multiples of v) and the nullspace meet at a right angle; the input x splits into a row-space part and a nullspace part. Right: the output plane, with the column space (multiples of u) and the left nullspace. Whatever x is, Ax lands on the column-space line, and the nullspace part of x contributes nothing."
    >
      <ButtonRow label="Presets">
        {FOUR_PRESETS.map((p, i) => (
          <ActionButton key={p.label} onClick={() => load(i)}>
            {p.label}
          </ActionButton>
        ))}
        <span className="flex items-center gap-2 pl-2 text-sm text-ink-muted">
          Show the decomposition x = x_r + x_n
          <Toggle label="Show the decomposition" options={onOff} value={decomp ? 'on' : 'off'} onChange={(t) => setDecomp(t === 'on')} />
        </span>
        <ResetButton onClick={reset} />
      </ButtonRow>
      <div className="mt-4">
        <PanelGrid>
          <Panel title="Inputs R²">
            <Plane x={[-6, 6]} y={[-6, 6]} tickStep={1} maxHeight={380} label={`Input plane with the row space along v = ${pair(v)}, the nullspace perpendicular to it, and the input x = ${pair(x)}`}>
              {rank0 ? (
                <>
                  <Poly pts={sq} series="lib-c2" opacity={0.08} width={0} />
                  <Dot at={[0, 0]} className={C1} r={4} />
                  <PlaneText at={[-5.8, 5.2]} className="fill-ink text-[12px]">N(A) = R²</PlaneText>
                </>
              ) : (
                <>
                  <SeriesLine p={[0, 0]} d={v} series="lib-c1" width={2.5} label="row space" labelAt={0.86} labelOffset={[-6, -8]} labelAnchor="end" />
                  <SeriesLine p={[0, 0]} d={f.vPerp} series="lib-c2" width={2.5} label="nullspace" labelAt={0.12} labelOffset={[8, -8]} />
                  <RightAngle a={v} b={f.vPerp} size={0.4} />
                </>
              )}
              {decomp && f.xr && f.xn ? (
                <>
                  <Segment a={x} b={f.xr} dashed className="stroke-ink-muted" width={1.25} />
                  <Segment a={x} b={f.xn} dashed className="stroke-ink-muted" width={1.25} />
                  <Dot at={f.xr} className={C1} r={4} label="x_r" labelOffset={[8, 16]} />
                  <Dot at={f.xn} className={C2} r={4} label="x_n" labelOffset={[8, -8]} />
                </>
              ) : null}
              <Arrow to={v} series="lib-c1" width={2} label="v" labelOffset={[8, 14]} />
              <Dot at={x} className={C3} r={6} label="x" labelOffset={[10, -10]} />
              <DragPoint at={x} onChange={(p) => setX(snapClamp(p, 6))} label="Input x" series="lib-c3" snap={0.5} step={0.5} />
              <DragPoint at={v} onChange={(p) => setV(snapClamp(p, 4))} label="Tip of v" series="lib-c1" snap={0.5} step={0.5} />
            </Plane>
          </Panel>
          <Panel title="Outputs R²">
            <Plane x={[-12, 12]} y={[-12, 12]} tickStep={2} maxHeight={380} label={`Output plane with the column space along u = ${pair(u)}, the left nullspace perpendicular to it, the image Ax = ${pair(f.Ax)} and the point y = ${pair(y)}${f.yInLeftNull ? ', which lies in the left nullspace' : ''}`}>
              {rank0 ? (
                <>
                  <Poly pts={sq2} series="lib-c2" opacity={0.08} width={0} />
                  <Dot at={[0, 0]} className={C1} r={4} />
                  <PlaneText at={[-11.6, 10.4]} className="fill-ink text-[12px]">N(Aᵀ) = R²</PlaneText>
                </>
              ) : (
                <>
                  <SeriesLine p={[0, 0]} d={u} series="lib-c1" width={2.5} label="column space" labelAt={0.9} labelOffset={[-6, -8]} labelAnchor="end" />
                  <SeriesLine p={[0, 0]} d={f.uPerp} series="lib-c2" width={2.5} label="left nullspace" labelAt={0.1} labelOffset={[8, -8]} />
                  <RightAngle a={u} b={f.uPerp} size={0.8} />
                  <Dot at={axClip.p} className={C3} r={6} label="Ax" labelOffset={[10, -10]} />
                </>
              )}
              <Arrow to={u} series="lib-c1" width={2} label="u" labelOffset={[8, 14]} />
              {f.yInLeftNull ? <Dot at={y} className={C4} r={6} label="y" labelOffset={[10, 16]} /> : <Ring at={y} series="lib-c4" r={6} label="y" labelOffset={[10, 16]} />}
              <DragPoint at={y} onChange={(p) => setY(snapClamp(p, 12))} label="Output point y" series="lib-c4" snap={0.5} step={0.5} />
              <DragPoint at={u} onChange={(p) => setU(snapClamp(p, 4))} label="Tip of u" series="lib-c1" snap={0.5} step={0.5} />
            </Plane>
          </Panel>
        </PanelGrid>
      </div>
      <Lines>
        <p>
          A = u vᵀ = [[{fmtTrim(f.A[0][0])}, {fmtTrim(f.A[0][1])}], [{fmtTrim(f.A[1][0])}, {fmtTrim(f.A[1][1])}]] · rank {f.rank}
        </p>
        {rank0 ? (
          <>
            <p>u or v is zero, so A = 0: row space {'{0}'}, nullspace R² (0 + 2 = 2 = n); column space {'{0}'}, left nullspace R² (0 + 2 = 2 = m)</p>
            <p>A x = (0.00, 0.00) for every x; no decomposition is drawn</p>
          </>
        ) : (
          <>
            <p>dimensions: row space 1, nullspace 1 (1 + 1 = 2 = n); column space 1, left nullspace 1 (1 + 1 = 2 = m)</p>
            <p>
              bases: row space v = {`(${fmtTrim(v[0])}, ${fmtTrim(v[1])})`}; nullspace {`(${fmtTrim(f.vPerp[0])}, ${fmtTrim(f.vPerp[1])})`}; column space u = {`(${fmtTrim(u[0])}, ${fmtTrim(u[1])})`}; left nullspace {`(${fmtTrim(f.uPerp[0])}, ${fmtTrim(f.uPerp[1])})`}
            </p>
            <p>
              A x = (v·x) u = {fmtTrim(f.vx)} · ({fmtTrim(u[0])}, {fmtTrim(u[1])}) = {pair(f.Ax)}
              {axClip.outside ? ' (outside the view)' : ''}
            </p>
            {decomp && f.xr && f.xn && f.AxN ? (
              <p>
                x_r = {pair(f.xr)}, x_n = {pair(f.xn)}, A x_n = {pair(f.AxN)}
              </p>
            ) : null}
          </>
        )}
        <p>{f.yInLeftNull ? `u·y = ${fmt(f.uy)} → y is in the left nullspace (Aᵀy = 0)` : `u·y = ${fmt(f.uy)} → Aᵀy = ${pair(f.ATy)}`}</p>
        <p className="text-ink-muted">check: v·v⊥ = 0 and u·u⊥ = 0 (perpendicular, Chapter 8)</p>
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f6-3 ───────────────────────── */

/** Left/right half tints for the cells of A where both layers contribute (drawn under the grid). */
function HalfTints({ x0, yTop }: { x0: number; yTop: number }) {
  const { sx, sy } = usePlane()
  return (
    <g>
      {F63_A.map((row, i) =>
        row.map((_, j) => {
          const a = F63_LAYERS[0][i][j] !== 0
          const b = F63_LAYERS[1][i][j] !== 0
          const left = sx(x0 + j)
          const right = sx(x0 + j + 1)
          const top = sy(yTop - i)
          const bottom = sy(yTop - i - 1)
          const mid = (left + right) / 2
          if (a && b)
            return (
              <g key={`${i},${j}`}>
                <rect x={left} y={top} width={mid - left} height={bottom - top} style={{ fill: 'var(--lib-c1)', fillOpacity: 0.25 }} />
                <rect x={mid} y={top} width={right - mid} height={bottom - top} style={{ fill: 'var(--lib-c2)', fillOpacity: 0.25 }} />
              </g>
            )
          return null
        }),
      )}
    </g>
  )
}

const layerCells = (layer: number[][], series: 'lib-c1' | 'lib-c2'): TextCell[][] =>
  layer.map((row) => row.map((v) => (v === 0 ? { text: '0', muted: true } : { text: String(v), tint: series, opacity: 0.25 })))

const aCells = (): TextCell[][] =>
  F63_A.map((row, i) =>
    row.map((v, j) => {
      const a = F63_LAYERS[0][i][j] !== 0
      const b = F63_LAYERS[1][i][j] !== 0
      if (a && b) return { text: String(v) }
      return { text: String(v), tint: a ? ('lib-c1' as const) : ('lib-c2' as const), opacity: 0.12 }
    }),
  )

function F63() {
  const caps = [
    ['(1, 3, 4) × (1, 2, 0, 2)', 'rank 1'],
    ['(2, 8, 10) × (0, 0, 1, 1)', 'rank 1'],
    ['A (rank 2)', '= C R0'],
  ]
  const xs = [0, 5.5, 11]
  return (
    <Fig
      id="f6-3"
      number="6.5"
      title="A rank-2 matrix is the sum of two rank-one layers: column of C times row of R0."
      note="The running example A splits into two layers. The first is the pivot column (1, 3, 4) times the first row of R; the second is the pivot column (2, 8, 10) times the second row of R. Each layer has rank one; their sum rebuilds A, and no single rank-one matrix could, because A has rank 2."
    >
      <WidthBox>
        {(width) => {
          const wide = width >= 520
          // Very narrow: three 4-column grids side by side are too small for their entries, so stack them.
          const stack = width < 240
          const pos = stack ? [{ x0: 0, yTop: 11.4 }, { x0: 0, yTop: 7.2 }, { x0: 0, yTop: 3 }] : [{ x0: xs[0], yTop: 3 }, { x0: xs[1], yTop: 3 }, { x0: xs[2], yTop: 3 }]
          return (
            <>
              <Plane bare x={stack ? [-0.5, 4.5] : [-0.5, 15.5]} y={stack ? [-0.3, 11.9] : [-1.8, 3.6]} maxHeight={stack ? 440 : 260} label="The matrix A = [[1, 2, 2, 4], [3, 6, 8, 14], [4, 8, 10, 18]] as the sum of two rank-one layers: (1, 3, 4) times (1, 2, 0, 2), plus (2, 8, 10) times (0, 0, 1, 1)">
                <HalfTints x0={pos[2].x0} yTop={pos[2].yTop} />
                <CellGrid cells={layerCells(F63_LAYERS[0], 'lib-c1')} x0={pos[0].x0} yTop={pos[0].yTop} />
                <CellGrid cells={layerCells(F63_LAYERS[1], 'lib-c2')} x0={pos[1].x0} yTop={pos[1].yTop} />
                <CellGrid cells={aCells()} x0={pos[2].x0} yTop={pos[2].yTop} />
                <PlaneText at={stack ? [2, 7.8] : [4.75, 1.5]} anchor="middle" offset={[0, 6]} className="fill-ink text-[18px]">+</PlaneText>
                <PlaneText at={stack ? [2, 3.6] : [10.25, 1.5]} anchor="middle" offset={[0, 6]} className="fill-ink text-[18px]">=</PlaneText>
                {wide
                  ? caps.map((c, i) => (
                      <g key={i}>
                        <PlaneText at={[xs[i] + 2, -0.6]} anchor="middle" className="fill-ink text-[12px]">{c[0]}</PlaneText>
                        <PlaneText at={[xs[i] + 2, -1.3]} anchor="middle" className="fill-ink-muted text-[12px]">{c[1]}</PlaneText>
                      </g>
                    ))
                  : null}
              </Plane>
              {wide ? null : (
                <LegendList>
                  <LegendItem series="lib-c1">layer 1: (1, 3, 4) × (1, 2, 0, 2), rank 1</LegendItem>
                  <LegendItem series="lib-c2">layer 2: (2, 8, 10) × (0, 0, 1, 1), rank 1</LegendItem>
                  <LegendItem series="lib-ink">A (rank 2) = C R0</LegendItem>
                </LegendList>
              )}
            </>
          )
        }}
      </WidthBox>
    </Fig>
  )
}

export function Ch06Visual({ id }: { id: string }) {
  switch (id) {
    case 'f6-1':
      return <F61Fig />
    case 'i6-1':
      return <I61 />
    case 'f6-2':
      return <F62 />
    case 'i6-2':
      return <I62 />
    case 'f6-3':
      return <F63 />
    default:
      return null
  }
}
