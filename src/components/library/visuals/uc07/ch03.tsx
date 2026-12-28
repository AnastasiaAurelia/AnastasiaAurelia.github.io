import { Arrow, LegendItem, Plane, PlaneText, Poly, PolyLine, AngleArc, WidthBox, type Vec2 } from '@/components/library/viz-kit'
import { CLine, FadePoly, Fig, HatchPoly, LegendList, Panel, PanelGrid, SDot } from './shared'
import { tint } from './tint'
import { F31_DELTA, F31_LINES, F33_CORNERS, F34_LEFT_EDGE, F34_RIGHT, F35_PHASE1, F35_PHASE2, F35_REGION } from './math-ch03'
import { P_CORNERS, P_OPT } from './math-ch02'
import { I31, I32 } from './ch03-interactive'

const SERIES4 = ['lib-c1', 'lib-c2', 'lib-c3', 'lib-c4'] as const

/** Shorten the segment a→b at its end by `k` plane units (keeps arrowheads off the corner dots). */
function shorten(a: Vec2, b: Vec2, k: number): Vec2 {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1])
  return L < 1e-9 ? b : [b[0] - ((b[0] - a[0]) / L) * k, b[1] - ((b[1] - a[1]) / L) * k]
}

/* ───────────────────────── f3-1 ───────────────────────── */

function F31() {
  return (
    <Fig
      id="f3-1"
      number="3.1"
      title="The minimum ratio rule: increase the entering variable until the first basic variable reaches zero."
      note="Each line shows one basic variable of the starting tableau of (P) as y = Δ increases and x stays 0. Feasibility requires every line to stay above zero, so the step stops at the first crossing, Δ = 4: the minimum ratio."
    >
      <WidthBox>
        {(width) => {
          const narrow = width < 480
          return (
            <>
              <Plane x={[0, 6]} y={[-2, 16]} equal={false} aspect={0.75} maxHeight={460} tickStep={[1, 2]} axisLabels={['Δ (value of y)', 'basic variable']} label="Values of the basic variables s1 = 10 − 2Δ, s2 = 15 − Δ, s3 = 8 − Δ and s4 = 4 − Δ against the entering variable's step Δ; s4 reaches zero first, at Δ = 4, and for larger Δ the solution is infeasible">
                <HatchPoly pts={[[4, -2], [6, -2], [6, 16], [4, 16]]} series="lib-c4" opacity={0.35} />
                <CLine p={[0, 0]} d={[1, 0]} width={2.75} />
                {F31_LINES.map((l, i) => (
                  <CLine key={l.name} p={[0, l.rhs]} d={[1, -l.slope]} series={SERIES4[i]} width={2.5} label={narrow ? l.name : `${l.name} = ${l.rhs} − ${l.slope === 1 ? '' : l.slope}Δ`} labelAt={0} labelOffset={[6, -7]} />
                ))}
                <CLine p={[F31_DELTA, 0]} d={[0, 1]} series="lib-c4" dash="6 5" width={2} label={narrow ? 'Δmax = 4' : 'Δmax = 4: s4 leaves, y = 4, z = 12'} labelAt={0.96} labelAnchor="end" labelOffset={[-6, 0]} />
                <SDot at={[5, 0]} series="lib-c1" r={5} />
                <PlaneText at={[5, 0]} offset={[8, -8]} className="fill-ink text-[12px]">ratio 5</PlaneText>
                <SDot at={[4, 0]} series="lib-c4" r={6} />
                <PlaneText at={[4, 0]} anchor="end" offset={[-8, 20]} className="fill-ink text-[12px]">{narrow ? 'ratio 4 (min)' : 'ratio 4 (minimum)'}</PlaneText>
                <PlaneText at={[6, 9]} anchor="end" offset={[-4, -8]} series="lib-c2">ratio 15 →</PlaneText>
                <PlaneText at={[6, 2]} anchor="end" offset={[-4, -8]} series="lib-c3">ratio 8 →</PlaneText>
                <PlaneText at={[5, 14]} anchor="middle" className="fill-ink text-[12px]">{narrow ? 's4 < 0' : 'infeasible: s4 < 0'}</PlaneText>
              </Plane>
              <LegendList>
                {F31_LINES.map((l, i) => (
                  <LegendItem key={l.name} series={SERIES4[i]}>
                    {l.name} = {l.rhs} − {l.slope === 1 ? '' : l.slope}Δ: zero at Δ = {l.rhs / l.slope}; at Δ = 4 it is {l.rhs - l.slope * 4}
                  </LegendItem>
                ))}
              </LegendList>
            </>
          )
        }}
      </WidthBox>
    </Fig>
  )
}

/* ───────────────────────── f3-2 ───────────────────────── */

function PathArrows({ pts, series, dashed, width, stepLabels, offsets }: { pts: Vec2[]; series: 'lib-c2' | 'lib-c3'; dashed?: boolean; width: number; stepLabels: string[]; offsets: Vec2[] }) {
  return (
    <>
      {pts.slice(0, -1).map((a, i) => {
        const b = pts[i + 1]
        const mid: Vec2 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
        return (
          <g key={i}>
            <Arrow from={a} to={shorten(a, b, 0.22)} series={series} dashed={dashed} width={width} />
            <PlaneText at={mid} series={series} offset={offsets[i]}>{stepLabels[i]}</PlaneText>
          </g>
        )
      })}
    </>
  )
}

function F32() {
  const A: Vec2[] = [[0, 0], [0, 4], [2, 4], [4, 3]]
  const B: Vec2[] = [[0, 0], [5, 0], [4, 3]]
  return (
    <Fig
      id="f3-2"
      number="3.2"
      title="The simplex method on (P) walks along edges from the origin to the optimum (4, 3)."
      note="The shaded polygon is the feasible region of (P) from Chapter 2. Arrows show the corners visited by two entering rules; the numbers are objective values. Both walks follow edges and stop at (4, 3), where every reduced cost is nonpositive."
    >
      <Plane x={[0, 7]} y={[0, 6]} tickStep={1} maxHeight={620} axisLabels={['x', 'y']} label="Polygon of (P) with the path of the largest coefficient rule (0, 0), (0, 4), (2, 4), (4, 3) with z = 0, 12, 16, 17 and the path of the smallest index rule (0, 0), (5, 0), (4, 3) with z = 0, 10, 17">
        <Poly pts={P_CORNERS} series="lib-c1" opacity={0.2} width={1.5} />
        <CLine p={[10, 0]} d={[-2, 1]} label="(1) x + 2y = 10" labelAt={0.92} labelOffset={[6, -6]} />
        <CLine p={[5, 0]} d={[-1, 3]} label="(2) 3x + y = 15" labelAt={0.9} labelOffset={[8, 0]} />
        <CLine p={[8, 0]} d={[-1, 1]} opacity={0.4} dash="6 5" label="(3) x + y = 8, redundant" labelAt={0.9} labelAnchor="end" labelOffset={[-6, -4]} />
        <CLine p={[0, 4]} d={[1, 0]} label="(4) y = 4" labelAt={0.95} labelAnchor="end" labelOffset={[0, -7]} />
        <CLine p={[8.5, 0]} d={[3, -2]} series="lib-c4" dash="4 4" width={1.5} />
        <PathArrows pts={A} series="lib-c2" width={3} stepLabels={['1', '2', '3']} offsets={[[-13, 4], [0, 18], [10, 16]]} />
        <PathArrows pts={B} series="lib-c3" dashed width={2} stepLabels={['1', '2']} offsets={[[0, -9], [14, 4]]} />
        {[[0, 0, 'z = 0'], [0, 4, 'z = 12'], [2, 4, 'z = 16'], [5, 0, 'z = 10']].map(([x, y, t]) => (
          <g key={`${x},${y}`}>
            <SDot at={[x as number, y as number]} series={x === 5 ? 'lib-c3' : 'lib-c2'} r={5} />
            <PlaneText at={[x as number, y as number]} offset={x === 0 && y === 0 ? [8, -8] : x === 0 ? [8, -9] : x === 2 ? [0, -11] : [9, -9]} anchor={x === 2 ? 'middle' : 'start'} className="fill-ink text-[12px]">{t as string}</PlaneText>
          </g>
        ))}
        <SDot at={P_OPT} series="lib-c4" r={8} />
        <PlaneText at={P_OPT} offset={[13, -9]} className="fill-ink text-[12px]">z = 17</PlaneText>
      </Plane>
      <LegendList>
        <LegendItem series="lib-c2">largest coefficient rule (3 pivots): (0, 0) → (0, 4) → (2, 4) → (4, 3), z = 0, 12, 16, 17</LegendItem>
        <LegendItem series="lib-c3">smallest index rule (2 pivots): (0, 0) → (5, 0) → (4, 3), z = 0, 10, 17</LegendItem>
        <LegendItem series="lib-c4">dashed level line 2x + 3y = 17 through (4, 3)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f3-3 ───────────────────────── */

function F33() {
  const [O, OPT, TOP] = [F33_CORNERS[0], F33_CORNERS[2], F33_CORNERS[3]]
  return (
    <Fig
      id="f3-3"
      number="3.4"
      title="A degenerate corner: three boundary lines meet at (0, 4), and a degenerate pivot changes the basis without moving."
      note="The corner (0, 4) lies on three boundary lines, while two determine it. Pivot 2 replaces the description “x = 0 and y = 4” by “y = 4 and x + 2y = 8” without moving; pivot 3 then follows the edge x + 2y = 8 to the optimum."
    >
      <Plane x={[0, 6]} y={[0, 5]} tickStep={1} maxHeight={560} axisLabels={['x', 'y']} label="Region of Worked example 3.6 with corners (0, 0), (5, 0), (4.4, 1.8) and (0, 4); three lines meet at (0, 4); the path goes (0, 0) to (0, 4), loops there in a degenerate pivot, then follows x + 2y = 8 to (4.4, 1.8)">
        <Poly pts={F33_CORNERS} series="lib-c1" opacity={0.2} width={1.5} />
        <CLine p={[0, 0]} d={[0, 1]} width={3.25} label="x = 0" labelAt={0.55} labelOffset={[8, 0]} />
        <CLine p={[0, 4]} d={[1, 0]} label="y = 4" labelAt={0.9} labelAnchor="end" labelOffset={[0, -7]} />
        <CLine p={[0, 4]} d={[2, -1]} label="x + 2y = 8" labelAt={0.62} labelOffset={[4, -10]} />
        <CLine p={[5, 0]} d={[-1, 3]} label="3x + y = 15" labelAt={0.55} labelOffset={[8, 0]} />
        {/* short bars along the line pairs used by each basis */}
        <PolyLine pts={[[0, 3.15], [0, 3.8]]} series="lib-c2" width={6} />
        <PolyLine pts={[[0.1, 4], [0.5, 4]]} series="lib-c2" width={6} />
        <PolyLine pts={[[0.6, 4], [1.0, 4]]} series="lib-c4" width={6} />
        <PolyLine pts={[[0.2, 3.9], [0.8, 3.6]]} series="lib-c4" width={6} />
        <Arrow from={O} to={shorten(O, TOP, 0.2)} series="lib-c2" width={3} />
        <PlaneText at={[0, 2]} series="lib-c2" offset={[-14, 4]}>1</PlaneText>
        <Arrow from={shorten(OPT, TOP, 0.45)} to={shorten(TOP, OPT, 0.22)} series="lib-c2" width={3} />
        <PlaneText at={[2.2, 2.9]} series="lib-c2" offset={[12, -6]}>3</PlaneText>
        <AngleArc at={[0.42, 4.42]} from={(150 * Math.PI) / 180} sweep={(-290 * Math.PI) / 180} r={0.3} series="lib-c3" width={2.5} />
        <PlaneText at={[0.8, 4.55]} series="lib-c3" offset={[6, -2]}>pivot 2: degenerate, Δ = 0</PlaneText>
        <SDot at={TOP} series="lib-c3" r={7} />
        <SDot at={O} series="lib-c2" r={5} />
        <PlaneText at={O} offset={[8, -8]} className="fill-ink text-[12px]">z = 0</PlaneText>
        <PlaneText at={TOP} offset={[-8, 18]} anchor="end" className="fill-ink text-[12px]">z = 12</PlaneText>
        <SDot at={OPT} series="lib-c4" r={8} />
        <PlaneText at={OPT} offset={[12, -10]} className="fill-ink text-[12px]">z = 14.2</PlaneText>
      </Plane>
      <LegendList>
        <LegendItem series="lib-c2">path: pivot 1 (0, 0) → (0, 4), z = 12; pivot 3 (0, 4) → (4.4, 1.8), z = 71/5 = 14.2</LegendItem>
        <LegendItem series="lib-c3">pivot 2 loops at (0, 4): Δ = 0, same point, same z</LegendItem>
        <li className="flex flex-wrap items-baseline gap-x-2">
          <span>Basis lines at (0, 4):</span>
          <span className="rounded-sm px-1.5" style={tint('lib-c2', 40)}>after pivot 1: nonbasic {'{x, s1}'} = lines x = 0, y = 4</span>
          <span className="rounded-sm px-1.5" style={tint('lib-c4', 40)}>after pivot 2: nonbasic {'{s1, s2}'} = lines y = 4, x + 2y = 8</span>
        </li>
      </LegendList>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[22rem] border-collapse text-sm">
          <caption className="sr-only">Bases at the degenerate corner (0, 4)</caption>
          <thead>
            <tr className="label-mono text-left text-ink-muted">
              <th scope="col" className="py-1 pr-3 font-normal">After</th>
              <th scope="col" className="px-2 py-1 font-normal">Nonbasic</th>
              <th scope="col" className="px-2 py-1 font-normal">Boundary lines used</th>
            </tr>
          </thead>
          <tbody>
            <tr style={tint('lib-c2', 22)}>
              <td className="py-1 pl-1 pr-3">pivot 1</td>
              <td className="px-2 py-1 font-mono">{'{x, s1}'}</td>
              <td className="px-2 py-1">x = 0 and y = 4</td>
            </tr>
            <tr style={tint('lib-c4', 22)}>
              <td className="py-1 pl-1 pr-3">pivot 2</td>
              <td className="px-2 py-1 font-mono">{'{s1, s2}'}</td>
              <td className="px-2 py-1">y = 4 and x + 2y = 8</td>
            </tr>
          </tbody>
        </table>
      </div>
    </Fig>
  )
}

/* ───────────────────────── f3-4 ───────────────────────── */

function F34() {
  return (
    <Fig
      id="f3-4"
      number="3.6"
      title="Alternative optima: an optimal edge (left) and an optimal ray (right)."
      note="In both panels the objective cannot exceed the solid level line. On the left it meets the region in a whole edge, so every point between (2, 4) and (4, 3) is optimal; on the right it meets the region in a ray starting at (0, 2), although the optimal value 2 is finite."
    >
      <PanelGrid cols={2}>
        <Panel title="Optimal edge · maximise x + 2y">
          <Plane x={[0, 7]} y={[0, 6]} tickStep={1} label="Left panel: polygon of (P) with level lines x + 2y = 4 and 8 dashed and the optimal level x + 2y = 10 solid through (2, 4) and (4, 3); the edge between those corners is optimal, z = 10">
            <Poly pts={P_CORNERS} series="lib-c1" opacity={0.2} width={1.5} />
            <CLine p={[4, 0]} d={[2, -1]} series="lib-c2" dash="6 5" label="z = 4" labelAt={0.1} labelOffset={[6, -6]} />
            <CLine p={[8, 0]} d={[2, -1]} series="lib-c2" dash="6 5" label="z = 8" labelAt={0.1} labelOffset={[6, -6]} />
            <CLine p={[10, 0]} d={[2, -1]} series="lib-c2" width={2.25} />
            <PolyLine pts={F34_LEFT_EDGE} series="lib-c4" width={6} />
            <SDot at={F34_LEFT_EDGE[0]} series="lib-c4" r={6} />
            <SDot at={F34_LEFT_EDGE[1]} series="lib-c4" r={6} />
            <PlaneText at={F34_LEFT_EDGE[0]} anchor="end" offset={[-9, -9]} className="fill-ink text-[12px]">(2, 4)</PlaneText>
            <PlaneText at={F34_LEFT_EDGE[1]} offset={[10, -6]} className="fill-ink text-[12px]">(4, 3)</PlaneText>
            <PlaneText at={[5.6, 4.5]} series="lib-c4" anchor="middle">optimal edge, z = 10</PlaneText>
            <Arrow from={[0.5, 0.5]} to={[1.2, 1.9]} series="lib-c3" width={2.75} label="(1, 2)" labelOffset={[6, 6]} />
          </Plane>
        </Panel>
        <Panel title="Optimal ray · maximise −x + y">
          <Plane x={[0, 8]} y={[0, 8]} tickStep={1} label="Right panel: the unbounded region −x + y ≤ 2, x − 2y ≤ 2, x, y ≥ 0 with corners (0, 0), (2, 0) and (0, 2); level lines −x + y = 0 and 1 dashed; the optimal level −x + y = 2 coincides with the boundary ray from (0, 2) in direction (1, 1), z = 2">
            <FadePoly pts={F34_RIGHT} series="lib-c1" opacity={0.2} />
            <CLine p={[2, 0]} d={[2, 1]} width={2} />
            <CLine p={[0, 0]} d={[1, 1]} series="lib-c2" dash="6 5" label="z = 0" labelAt={0.8} labelOffset={[8, 12]} />
            <CLine p={[0, 1]} d={[1, 1]} series="lib-c2" dash="6 5" label="z = 1" labelAt={0.62} labelOffset={[8, 12]} />
            <PolyLine pts={[[0, 2], [5.6, 7.6]]} series="lib-c4" width={6} />
            <Arrow from={[5.2, 7.2]} to={[6, 8]} series="lib-c4" width={3} />
            <Arrow from={[6.4, 2.2]} to={[7.6, 2.8]} muted width={2} />
            <SDot at={[0, 2]} series="lib-c4" r={6} />
            <PlaneText at={[0, 2]} offset={[10, -10]} className="fill-ink text-[12px]">(0, 2)</PlaneText>
            <PlaneText at={[1.4, 5.1]} series="lib-c4" anchor="start" offset={[-2, -2]}>optimal ray, z = 2</PlaneText>
            <Arrow from={[6, 4.2]} to={[5, 5.2]} series="lib-c3" width={2.75} label="(−1, 1)" labelOffset={[-4, 18]} />
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c2">dashed: level lines of the objective</LegendItem>
        <LegendItem series="lib-c4">optimal edge from (2, 4) to (4, 3) = (2 + 2Δ, 4 − Δ), 0 ≤ Δ ≤ 1; optimal ray (Δ, 2 + Δ), Δ ≥ 0</LegendItem>
        <LegendItem series="lib-c3">arrows: the improving direction of z</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f3-5 ───────────────────────── */

function F35() {
  const p1 = F35_PHASE1.map((q) => q.p)
  const p2 = F35_PHASE2.map((q) => q.p)
  return (
    <Fig
      id="f3-5"
      number="3.7"
      title="Phase I reaches the feasible region from the infeasible origin; Phase II then optimizes inside it."
      note="The origin violates constraints (1) and (2). Phase I pivots until both artificials are zero, reaching the corner (1.6, 1.2); Phase II continues along the boundary to the optimum (6, 0) with z = 12."
    >
      <Plane x={[0, 7]} y={[0, 7]} tickStep={1} maxHeight={620} axisLabels={['x1', 'x2']} label="Region of Worked example 3.9 with corners (1.6, 1.2), (4, 0), (6, 0) and (0, 6); Phase I goes from the infeasible origin to (2, 0), also infeasible, then to (1.6, 1.2); Phase II goes to (4, 0) and the optimum (6, 0) with z = 12">
        <Poly pts={F35_REGION} series="lib-c1" opacity={0.2} width={1.5} />
        <CLine p={[4, 0]} d={[-2, 1]} label="(1) x1 + 2x2 ≥ 4" labelAt={0.9} labelOffset={[6, -6]} />
        <CLine p={[2, 0]} d={[-1, 3]} label="(2) 3x1 + x2 ≥ 6" labelAt={0.95} labelOffset={[8, 4]} />
        <CLine p={[6, 0]} d={[-1, 1]} label="(3) x1 + x2 ≤ 6" labelAt={0.8} labelOffset={[8, 0]} />
        <CLine p={[6, 0]} d={[1, -2]} series="lib-c4" dash="4 4" width={1.75} />
        <PathArrows pts={p1} series="lib-c3" dashed width={2.25} stepLabels={['', '']} offsets={[[0, 0], [0, 0]]} />
        <PathArrows pts={p2} series="lib-c2" width={3} stepLabels={['', '']} offsets={[[0, 0], [0, 0]]} />
        {F35_PHASE1.map((q, i) => (
          <g key={i}>
            <SDot at={q.p} series="lib-c3" r={5} ring={i < 2} />
          </g>
        ))}
        <PlaneText at={[0, 0]} offset={[8, -26]} className="fill-ink text-[12px]">w = −10</PlaneText>
        <PlaneText at={[0, 0]} offset={[8, -11]} className="fill-ink text-[12px]">a = (4, 6)</PlaneText>
        <PlaneText at={[2, 0]} offset={[6, -9]} className="fill-ink text-[12px]">w = −2</PlaneText>
        <PlaneText at={[2, 0]} offset={[-4, -24]} anchor="middle" className="fill-ink text-[12px]">infeasible: a1 = 2</PlaneText>
        <PlaneText at={[1.6, 1.2]} offset={[-9, -9]} anchor="end" className="fill-ink text-[12px]">w = 0</PlaneText>
        <SDot at={[1.6, 1.2]} series="lib-c2" r={5} />
        <PlaneText at={[1.6, 1.2]} offset={[10, 18]} className="fill-ink text-[12px]">z = 4.4</PlaneText>
        <SDot at={[4, 0]} series="lib-c2" r={5} />
        <PlaneText at={[4, 0]} offset={[0, -10]} anchor="middle" className="fill-ink text-[12px]">z = 8</PlaneText>
        <SDot at={[6, 0]} series="lib-c4" r={8} />
        <PlaneText at={[6.9, 0]} offset={[0, -14]} anchor="end" className="fill-ink text-[12px]">(6, 0)</PlaneText>
        <PlaneText at={[6.9, 0]} offset={[0, -28]} anchor="end" className="fill-ink text-[12px]">z = 12</PlaneText>
      </Plane>
      <LegendList>
        <LegendItem series="lib-c3">Phase I (infeasible points, w = −sum of artificials): (0, 0) w = −10 with artificials (a1, a2) = (4, 6), (2, 0) w = −2, (1.6, 1.2) w = 0</LegendItem>
        <LegendItem series="lib-c2">Phase II (feasible corners, z = 2x1 + x2): (1.6, 1.2) z = 22/5 = 4.4, (4, 0) z = 8, (6, 0) z = 12</LegendItem>
        <LegendItem series="lib-c4">dashed: level line 2x1 + x2 = 12 through the optimum</LegendItem>
      </LegendList>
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
    case 'f3-3':
      return <F33 />
    case 'i3-2':
      return <I32 />
    case 'f3-4':
      return <F34 />
    case 'f3-5':
      return <F35 />
    default:
      return null
  }
}

