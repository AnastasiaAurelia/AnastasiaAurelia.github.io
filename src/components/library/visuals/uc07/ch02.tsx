import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Toggle } from '@/components/long-form/chart-kit'
import { Arrow, ButtonRow, LegendItem, Plane, PlaneText, Poly, PolyLine, RightAngle, StrictSliderField, fmt, fmtTrim, type Vec2 } from '@/components/library/viz-kit'
import { CLine, Fig, HatchPoly, LegendList, Lines, Panel, PanelGrid, SDot } from './shared'
import {
  P_CORNERS,
  P_OPT,
  SHADOW_LO,
  T1,
  T2,
  T_DEFAULT,
  UNBOUNDED_REGION,
  W23_P1,
  W23_P2,
  W23_POINT,
  constraintValues,
  constraintsWithD,
  lerp,
  objectiveOf,
  optimumOf,
  rayPoint,
  regionP,
  segmentInside,
  shadowValid,
  shadowValue,
} from './math-ch02'

const P_LABEL_BASE = 'Feasible polygon of (P) with corners (0, 0), (5, 0), (4, 3), (2, 4) and (0, 4)'

/* ───────────────────────── f2-1 ───────────────────────── */

function F21() {
  const arrows: { from: Vec2; to: Vec2; dashed?: boolean }[] = [
    { from: [3, 3.5], to: [3 - 0.35 * 1, 3.5 - 0.35 * 2] },
    { from: [4.5, 1.5], to: [4.5 - 0.6, 1.5 - 0.2] },
    { from: [1, 4], to: [1, 3.3] },
    { from: [4.5, 3.5], to: [4.5 - 0.4, 3.5 - 0.4], dashed: true },
  ]
  const corners: { p: Vec2; off: Vec2; anchor?: 'start' | 'end' }[] = [
    { p: [0, 0], off: [8, -8] },
    { p: [5, 0], off: [8, -8] },
    { p: [4, 3], off: [9, -9] },
    { p: [2, 4], off: [-8, -10], anchor: 'end' },
    { p: [0, 4], off: [8, 17] },
  ]
  return (
    <Fig
      id="f2-1"
      number="2.1"
      title="The feasible region of (P) is the intersection of five half-planes, and constraint (3) never touches it."
      note="Each point (x, y) is a production plan. Arrows on the lines point to the side each constraint allows. The shaded polygon is where all constraints hold at once; the dashed line x + y = 8 lies outside it."
    >
      <Plane x={[0, 11]} y={[0, 16]} tickStep={1} maxHeight={640} axisLabels={['x', 'y']} label={`${P_LABEL_BASE}; the lines x + 2y = 10, 3x + y = 15 and y = 4, and the dashed redundant line x + y = 8 entirely outside the polygon`}>
        <Poly pts={P_CORNERS} series="lib-c1" opacity={0.22} width={1.75} />
        <HatchPoly pts={[[0, 4], [2, 4], [0, 5]]} series="lib-c4" />
        <PlaneText at={[0, 4.6]} series="lib-c4" offset={[44, -2]}>removed by (4)</PlaneText>
        <CLine p={[10, 0]} d={[-2, 1]} label="(1) x + 2y = 10" labelAt={0.1} labelAnchor="end" labelOffset={[-2, -8]} />
        <CLine p={[5, 0]} d={[-1, 3]} label="(2) 3x + y = 15" labelAt={0.85} labelOffset={[8, 0]} />
        <CLine p={[8, 0]} d={[-1, 1]} series="lib-c3" dash="6 5" label="(3) redundant" labelAt={0.2} labelOffset={[6, -12]} />
        <CLine p={[0, 4]} d={[1, 0]} label="(4) y = 4" labelAt={0.92} labelAnchor="end" labelOffset={[0, -7]} />
        {arrows.map((a, i) => (
          <Arrow key={i} from={a.from} to={a.to} muted dashed={a.dashed} width={2} />
        ))}
        {corners.map((c) => (
          <g key={c.p.join()}>
            <SDot at={c.p} series="lib-c1" r={5} />
            <PlaneText at={c.p} offset={c.off} anchor={c.anchor} className="fill-ink text-[12px]">{`(${c.p[0]}, ${c.p[1]})`}</PlaneText>
          </g>
        ))}
      </Plane>
      <LegendList>
        <li>(1) x + 2y ≤ 10 &nbsp; (2) 3x + y ≤ 15 &nbsp; (3) x + y ≤ 8 &nbsp; (4) y ≤ 4 &nbsp; x, y ≥ 0</li>
        <LegendItem series="lib-c3">(3) is redundant: it lies entirely outside the polygon</LegendItem>
        <LegendItem series="lib-c4">hatched triangle (0, 4), (2, 4), (0, 5): allowed by (1) but removed by (4)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f2-2 ───────────────────────── */

function F22() {
  const levels: { p: number; at: number }[] = [
    { p: 6, at: 0.5 },
    { p: 12, at: 0.5 },
    { p: 16, at: 0.8 },
  ]
  return (
    <Fig
      id="f2-2"
      number="2.2"
      title="Sliding a level line of 2x + 3y across the region until it last touches the corner (4, 3)."
      note="Dashed lines join points with the same value of z = 2x + 3y; they are parallel with slope −2/3. The arrow shows the direction in which z grows. The solid line is the last one that still touches the polygon."
    >
      <Plane x={[0, 8]} y={[0, 7]} tickStep={1} maxHeight={640} axisLabels={['x', 'y']} label="Polygon of (P) with dashed level lines 2x + 3y = 6, 12 and 16, the solid line 2x + 3y = 17 touching the polygon only at (4, 3), and an arrow in the direction (2, 3)">
        <Poly pts={P_CORNERS} series="lib-c1" opacity={0.2} width={1.5} />
        {levels.map((l) => (
          <CLine key={l.p} p={[l.p / 2, 0]} d={[3, -2]} series="lib-c2" dash="6 5" width={1.75} label={`z = ${l.p}`} labelAt={l.at} labelOffset={[6, -7]} />
        ))}
        <CLine p={[8.5, 0]} d={[3, -2]} series="lib-c2" width={3.5} label="z = 17" labelAt={0.2} labelOffset={[6, -9]} />
        <CLine p={[2.5, 0]} d={[3, -2]} opacity={0.45} dash="2 4" width={1.25} />
        <Arrow from={[1, 1]} to={[1 + (2 * 1.5) / Math.sqrt(13), 1 + (3 * 1.5) / Math.sqrt(13)]} series="lib-c4" width={3} label="increasing z" labelOffset={[10, 6]} />
        <RightAngle at={[1, 1]} a={[2, 3]} b={[3, -2]} size={0.3} />
        <SDot at={P_OPT} series="lib-c4" r={8} />
        <PlaneText at={P_OPT} offset={[12, -10]} className="fill-ink text-[13px]">(4, 3)</PlaneText>
      </Plane>
      <LegendList>
        <LegendItem series="lib-c2">dashed: z = 6, 12, 16; solid thick: z = 17, the last level line that touches the polygon (at (4, 3) only)</LegendItem>
        <LegendItem series="lib-c4">arrow along (2, 3), perpendicular to the level lines (right-angle mark)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i2-1 ───────────────────────── */

const D_DEFAULT = 0

function I21() {
  const [t, setT] = useState(T_DEFAULT)
  const [maximise, setMaximise] = useState(true)
  const [D, setD] = useState(D_DEFAULT)
  const reg = useMemo(() => regionP(D), [D])
  const c = useMemo(() => objectiveOf(t), [t])
  const opt = useMemo(() => optimumOf(reg.poly, c, maximise, constraintsWithD(D)), [reg, c, maximise, D])
  const isDefaultObjective = Math.abs(t - T_DEFAULT) < 1e-6 && maximise
  const reset = () => {
    setT(T_DEFAULT)
    setMaximise(true)
    setD(D_DEFAULT)
  }
  const pt = (p: Vec2) => `(${fmt(p[0], 2)}, ${fmt(p[1], 2)})`
  const better: Vec2 = maximise ? c : [-c[0], -c[1]]
  const level = opt && reg.kind !== 'empty' ? opt.corners[0] : null
  return (
    <Fig
      id="i2-1"
      number="2.3"
      kind="Interactive"
      title="Rotate the objective, switch between maximise and minimise, and move the right-hand side of constraint (1)."
      note="The shaded polygon is the feasible region; D shifts constraint (1) parallel to itself. The arrow is the direction in which the objective improves, and the solid line is the best level line that still touches the region. Rotate until the line lies along an edge to see alternative optima."
    >
      <Plane
        x={[0, 11]}
        y={[0, 8]}
        tickStep={1}
        axisLabels={['x', 'y']}
        label={`Region of (P) with constraint (1) shifted by D = ${fmt(D, 1)}; objective ${fmt(c[0], 2)}x + ${fmt(c[1], 2)}y, ${maximise ? 'maximise' : 'minimise'}. ${
          reg.kind === 'empty' ? 'The region is empty.' : opt ? `Optimum at ${opt.corners.map(pt).join(' and ')}.` : ''
        }`}
      >
        {reg.kind === 'polygon' ? <Poly pts={reg.poly} series="lib-c1" opacity={0.2} width={1.75} /> : null}
        <CLine p={[0, (10 + D) / 2]} d={[2, -1]} label="(1)" labelAt={0.12} labelOffset={[6, -8]} />
        <CLine p={[5, 0]} d={[-1, 3]} label="(2)" labelAt={0.85} labelOffset={[8, 0]} />
        <CLine p={[8, 0]} d={[-1, 1]} series={reg.redundant3 ? 'lib-c3' : undefined} dash={reg.redundant3 ? '6 5' : undefined} label={reg.redundant3 ? '(3) redundant' : '(3)'} labelAt={0.2} labelOffset={[6, -10]} />
        <CLine p={[0, 4]} d={[1, 0]} label="(4)" labelAt={0.95} labelAnchor="end" labelOffset={[0, -7]} />
        {reg.kind !== 'empty' ? <Arrow from={[0, 0]} to={better} series="lib-c4" width={3} label={maximise ? 'improve' : 'improve (−c)'} labelOffset={[8, -6]} /> : null}
        {level && opt ? (
          <>
            <CLine p={level} d={[-c[1], c[0]]} series="lib-c2" width={2.25} />
            {opt.corners.length === 2 ? <PolyLine pts={opt.corners} series="lib-c2" width={6} /> : null}
            {opt.corners.map((p) => (
              <SDot key={p.join()} at={p} series="lib-c2" r={6} />
            ))}
          </>
        ) : null}
        {reg.kind === 'point' ? <SDot at={reg.poly[0]} series="lib-c2" r={6} /> : null}
      </Plane>
      <div className="mt-6 space-y-6">
        <ControlGrid max={2}>
          <StrictSliderField name="Objective angle t" label="Objective angle t" value={t} min={0} max={360} step={1} onChange={setT} format={(v) => fmt(v, 2)} unit="degrees" />
          <StrictSliderField name="D" label="Right-hand side change D" value={D} min={-8} max={6} step={0.1} onChange={setD} format={(v) => fmtTrim(v, 1)} unit="units" />
        </ControlGrid>
        <ButtonRow label="Direction and reset">
          <Toggle label="Direction" value={maximise ? 'max' : 'min'} onChange={(v) => setMaximise(v === 'max')} options={[{ value: 'max', label: 'maximise' }, { value: 'min', label: 'minimise' }]} />
          <ResetButton onClick={reset} />
        </ButtonRow>
      </div>
      <Lines>
        <p>Objective z = {fmt(c[0], 3)}x + {fmt(c[1], 3)}y, {maximise ? 'maximise' : 'minimise'}; constraint (1): x + 2y ≤ {fmtTrim(10 + D, 1)}</p>
        {reg.kind === 'empty' ? <p className="font-semibold">infeasible: no point satisfies all constraints</p> : null}
        {reg.kind === 'point' ? <p className="font-semibold">region is the single point (0, 0)</p> : null}
        {opt && reg.kind !== 'empty' ? (
          <>
            <p>Optimal corner{opt.corners.length > 1 ? 's' : ''}: <strong>{opt.corners.map(pt).join(' and ')}</strong></p>
            <p>Objective value: <strong>{fmt(opt.value, 3)}</strong></p>
            <p>{opt.unique ? 'unique optimum' : `alternative optima: whole edge from ${pt(opt.corners[0])} to ${pt(opt.corners[1])}`}</p>
            <p>Tight constraints: {opt.tight.length ? opt.tight.join(', ') : 'none'}</p>
          </>
        ) : null}
        {isDefaultObjective && reg.kind !== 'empty' ? (
          shadowValid(D) ? (
            <p>z = 17 + 1.4 D = <strong>{fmt(shadowValue(D), 3)}</strong> (shadow price 7/5, valid for D in [{SHADOW_LO}, 5/3])</p>
          ) : (
            <p>corner changed: formula no longer applies</p>
          )
        ) : null}
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f2-3 ───────────────────────── */

function F23() {
  return (
    <Fig
      id="f2-3"
      number="2.4"
      title="The four outcomes of a two-variable linear program: infeasible, unbounded, unique optimum, alternative optima."
      note="Arrows show the direction in which the objective improves. In panel B the region is unbounded and the objective can increase forever; a region can be unbounded without the LP being unbounded."
    >
      <PanelGrid cols={2}>
        <Panel title="A · Infeasible">
          <Plane x={[0, 8]} y={[0, 8]} tickStep={1} label="Panel A: the region of (P) lies below the dashed line x + y = 7, while the extra constraint requires x + y at least 9, the solid line; the two half-planes share no point">
            <Poly pts={P_CORNERS} series="lib-c1" opacity={0.12} width={1.25} dashed />
            <CLine p={[0, 7]} d={[1, -1]} series="lib-c3" dash="6 5" label="x + y = 7" labelAt={0.9} labelAnchor="end" labelOffset={[-4, 14]} />
            <CLine p={[0, 9]} d={[1, -1]} series="lib-c3" width={2.5} label="x + y = 9" labelAt={0.75} labelOffset={[8, -6]} />
            <PlaneText at={[6.2, 6.2]} anchor="middle" className="fill-ink text-[12px]">no common point</PlaneText>
          </Plane>
        </Panel>
        <Panel title="B · Unbounded">
          <Plane x={[0, 8]} y={[0, 8]} tickStep={1} label="Panel B: the unbounded region x − y ≤ 2, x, y ≥ 0 with corners (0, 0) and (2, 0); the boundary ray (2 + t, t) and the objective arrow (1, 1) point into the region forever">
            <Poly pts={UNBOUNDED_REGION} series="lib-c1" opacity={0.2} width={0} />
            <CLine p={[2, 0]} d={[1, 1]} width={2} />
            <Arrow from={[6.1, 4.1]} to={[7.6, 5.6]} series="lib-c2" width={3} />
            <Arrow from={[0, 6]} to={[0, 7.7]} series="lib-c2" width={3} />
            {[0, 2, 4].map((s) => (
              <g key={s}>
                <SDot at={rayPoint(s)} series="lib-c2" r={4} />
                <PlaneText at={rayPoint(s)} offset={[8, 16]} className="fill-ink text-[11px]">{`t = ${s}`}</PlaneText>
              </g>
            ))}
            <Arrow from={[1, 2.5]} to={[2.6, 4.1]} series="lib-c4" width={2.75} label="(1, 1)" labelOffset={[6, 14]} />
          </Plane>
        </Panel>
        <Panel title="C · Unique optimum">
          <Plane x={[0, 8]} y={[0, 8]} tickStep={1} label="Panel C: the region of (P), objective arrow (2, 3), the level line 2x + 3y = 17 touching the region only at the optimum (4, 3)">
            <Poly pts={P_CORNERS} series="lib-c1" opacity={0.2} width={1.5} />
            <CLine p={[8.5, 0]} d={[3, -2]} series="lib-c2" dash="6 5" width={1.75} />
            <Arrow from={[0.6, 0.6]} to={[2.2, 3]} series="lib-c4" width={3} label="(2, 3)" labelOffset={[8, 4]} />
            <SDot at={P_OPT} series="lib-c2" r={7} />
            <PlaneText at={P_OPT} offset={[11, -9]} className="fill-ink text-[12px]">(4, 3)</PlaneText>
          </Plane>
        </Panel>
        <Panel title="D · Alternative optima">
          <Plane x={[0, 8]} y={[0, 8]} tickStep={1} label="Panel D: the region of (P) with objective 3x + y; the level line 3x + y = 15 lies along the edge from (5, 0) to (4, 3), so every point of that edge, for example (4.5, 1.5), is optimal">
            <Poly pts={P_CORNERS} series="lib-c1" opacity={0.2} width={1.5} />
            <PolyLine pts={[[5, 0], [4, 3]]} series="lib-c2" width={6} />
            <Arrow from={[1, 1]} to={[3.4, 1.8]} series="lib-c4" width={3} label="(3, 1)" labelOffset={[2, 16]} />
            <SDot at={[4.5, 1.5]} series="lib-c2" r={5} />
            <PlaneText at={[4.5, 1.5]} offset={[10, 4]} className="fill-ink text-[12px]">(4.5, 1.5)</PlaneText>
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c4">objective direction</LegendItem>
        <LegendItem series="lib-c2">optimal point or edge (panel B: the boundary ray along which the objective grows without end)</LegendItem>
        <LegendItem series="lib-c3">panel A: the incompatible lines x + y = 7 (dashed, the most the region allows) and x + y = 9</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f2-4 ───────────────────────── */

function F24() {
  const A: Vec2 = [3, 0]
  const B: Vec2 = [0, 3]
  const parts = segmentInside(A, B)
  // complementary intervals: the part of the segment outside the region
  const outside: [number, number][] = []
  let cur = 0
  for (const [a, b] of parts) {
    if (a > cur + 1e-12) outside.push([cur, a])
    cur = b
  }
  if (cur < 1 - 1e-12) outside.push([cur, 1])
  const vals = constraintValues(W23_POINT)
  return (
    <Fig
      id="f2-4"
      number="2.5"
      title='A convex region and a non-convex region: why "this OR that" cannot be a linear constraint.'
      note="The left segment between two feasible points stays inside the region; the right segment leaves it. Since every LP feasible region is convex, the right-hand region cannot come from linear constraints alone."
    >
      <PanelGrid cols={2}>
        <Panel
          title="Convex"
          footer={`At λ = 1/4 the point (1.75, 2.5) satisfies the four constraints with values ${vals.map((v) => fmtTrim(v, 2)).join(', ')} (limits 10, 15, 8, 4).`}
        >
          <Plane x={[0, 6]} y={[0, 6]} tickStep={1} axisLabels={['x', 'y']} label="Left panel: the polygon of (P) and the segment from p1 = (1, 3) to p2 = (4, 1), entirely inside it; the point at lambda = 1/4 is (1.75, 2.5)">
            <Poly pts={P_CORNERS} series="lib-c1" opacity={0.2} width={1.5} />
            <PolyLine pts={[W23_P1, W23_P2]} series="lib-c2" width={2.5} />
            <SDot at={W23_P1} series="lib-c1" r={5} />
            <SDot at={W23_P2} series="lib-c1" r={5} />
            <PlaneText at={W23_P1} anchor="end" offset={[-8, -4]} className="fill-ink text-[12px]">p1 (1, 3)</PlaneText>
            <PlaneText at={W23_P2} offset={[8, -8]} className="fill-ink text-[12px]">p2 (4, 1)</PlaneText>
            <SDot at={W23_POINT} series="lib-c4" r={5} />
            <PlaneText at={W23_POINT} offset={[8, -9]} className="fill-ink text-[12px]">(1.75, 2.5)</PlaneText>
          </Plane>
        </Panel>
        <Panel title="Not convex" footer="Midpoint (1.5, 1.5): |x1 − x2| = 0 < 2, so it is outside the region although both ends of the segment are inside.">
          <Plane x={[0, 4]} y={[0, 4]} tickStep={1} axisLabels={['x1', 'x2']} label="Right panel: the two triangles where |x1 − x2| is at least 2 inside the box [0, 4]²; the segment from (3, 0) to (0, 3) leaves the region, and its midpoint (1.5, 1.5) lies in the gap">
            <Poly pts={[[0, 0], [4, 0], [4, 4], [0, 4]]} series="lib-ink" opacity={0} width={1} dashed />
            <Poly pts={T1} series="lib-c1" opacity={0.25} width={1.5} />
            <Poly pts={T2} series="lib-c1" opacity={0.25} width={1.5} />
            {outside.map(([a, b]) => (
              <PolyLine key={a} pts={[lerp(A, B, a), lerp(A, B, b)]} series="lib-c2" dashed width={2.5} />
            ))}
            {parts.map(([a, b]) => (
              <PolyLine key={`in${a}`} pts={[lerp(A, B, a), lerp(A, B, b)]} series="lib-c2" width={3} />
            ))}
            <SDot at={A} series="lib-c1" r={5} />
            <SDot at={B} series="lib-c1" r={5} />
            <SDot at={[1.5, 1.5]} series="lib-c4" r={6} />
            <PlaneText at={[1.5, 1.5]} offset={[10, -10]} className="fill-ink text-[12px]">(1.5, 1.5)</PlaneText>
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c2">segment between two points (solid inside the region, dashed outside it)</LegendItem>
        <LegendItem series="lib-c4">tested point: the left one stays feasible, the right one is (1.5, 1.5): |x1 − x2| = 0 &lt; 2</LegendItem>
      </LegendList>
    </Fig>
  )
}

export function Ch02Visual({ id }: { id: string }) {
  switch (id) {
    case 'f2-1':
      return <F21 />
    case 'f2-2':
      return <F22 />
    case 'i2-1':
      return <I21 />
    case 'f2-3':
      return <F23 />
    case 'f2-4':
      return <F24 />
    default:
      return null
  }
}

