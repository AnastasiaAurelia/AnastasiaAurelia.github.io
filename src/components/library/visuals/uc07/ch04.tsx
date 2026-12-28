import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, ResetButton } from '@/components/long-form/chart-kit'
import { InlineMath } from '@/components/portable-text/math'
import { ActionButton, Arrow, ButtonRow, LegendItem, Plane, PlaneText, Poly, PolyLine, Ring, StrictSliderField, fmt, fmtTrim, type Vec2 } from '@/components/library/viz-kit'
import { CLine, Fig, LegendList, Lines, SDot } from './shared'
import {
  BAKERY_CORNER,
  BAKERY_DEFAULT,
  F41_BREAKS,
  F41_TANGENT,
  F43_POINTS,
  RHS_KEYS,
  TERN_LIMITS,
  bakeryOptimum,
  bakeryVertices,
  fmtRange,
  objRange,
  orderPolygon,
  rhsRange,
  shadowPrice,
  ternBasic,
  ternDiamond,
  ternGap,
  ternPredicted,
  ternSolve,
  ternSum,
  ternTriangle,
  ternVerdict,
  type Bakery,
  type RhsKey,
  type TernChange,
} from './math-ch04'

/* ───────────────────────── f4-1 ───────────────────────── */

function F41() {
  const bz = 146 / 3
  return (
    <Fig
      id="f4-1"
      number="4.1"
      title="The optimal profit as a function of oven hours is piecewise linear and bends downward, so a shadow price is a local slope."
      note="Horizontal: oven hours available; vertical: best profit in hundreds of dollars, re-optimised at every point. The dashed line is the shadow-price estimate; it is exact only on the shaded interval and is above the true curve elsewhere."
    >
      <Plane
        x={[0, 14]}
        y={[0, 60]}
        equal={false}
        tickStep={[2, 10]}
        axisLabels={['b₁ (oven hours)', 'z']}
        label="Optimal profit z against oven hours b1: a piecewise linear curve through (0, 0), (6, 30), (34/3, 48.67) and (14, 48.67) with slopes 5, 3.5 and 0, and the dashed shadow-price line through the current point (10, 44) which lies above the curve outside 6 to 34/3"
      >
        <Poly pts={[[6, 0], [34 / 3, 0], [34 / 3, 60], [6, 60]]} series="lib-c3" opacity={0.13} width={0} />
        <PolyLine pts={[[2, F41_TANGENT(2)], [14, F41_TANGENT(14)]]} series="lib-c2" width={2} dashed />
        <PolyLine pts={F41_BREAKS} series="lib-c1" width={3.25} />
        <PlaneText at={[6, 0]} anchor="end" offset={[-4, -6]} className="fill-ink-muted text-[11px]">6</PlaneText>
        <PlaneText at={[34 / 3, 0]} offset={[4, -6]} className="fill-ink-muted text-[11px]">11.33</PlaneText>
        <PlaneText at={[8.67, 14]} anchor="middle" series="lib-c3">shadow price 3.5</PlaneText>
        <PlaneText at={[8.67, 14]} anchor="middle" series="lib-c3" offset={[0, 16]}>valid here</PlaneText>
        <PlaneText at={[3, 15]} anchor="end" offset={[-6, 0]} series="lib-c1">slope 5</PlaneText>
        <PlaneText at={[8, 37]} offset={[10, 16]} series="lib-c1">slope 3.5</PlaneText>
        <PlaneText at={[13, bz]} anchor="middle" offset={[0, 18]} series="lib-c1">slope 0</PlaneText>
        <Arrow from={[12, (bz + 51) / 2]} to={[12, 51]} series="lib-c4" width={2} />
        <Arrow from={[12, (bz + 51) / 2]} to={[12, bz]} series="lib-c4" width={2} />
        <PlaneText at={[12, 51]} anchor="end" offset={[-8, -6]} series="lib-c4">estimate too high by 2.33</PlaneText>
        <SDot at={[10, 44]} series="lib-c1" r={6} />
        <PlaneText at={[10, 44]} anchor="end" offset={[-10, -10]} className="fill-ink text-[12px]">now: 10 h, 44</PlaneText>
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">optimal profit z(b₁): slopes 5 on [0, 6], 3.5 on [6, 34/3], 0 on [34/3, 14]</LegendItem>
        <LegendItem series="lib-c2">dashed: shadow-price estimate 44 + 3.5 (b₁ − 10)</LegendItem>
        <LegendItem series="lib-c3">shaded: the interval [6, 34/3 ≈ 11.33] on which the shadow price 3.5 is valid</LegendItem>
        <LegendItem series="lib-c4">at b₁ = 12 the estimate is 51 but the true profit is 48.67</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f4-2 ───────────────────────── */

function F42() {
  const poly: Vec2[] = [[0, 0], [6, 0], [4, 6], [2, 8], [0, 8]]
  const len = 1.5 / Math.hypot(5, 4)
  return (
    <Fig
      id="f4-2"
      number="4.2"
      title="Tilting the profit line: the corner (4, 6) stays optimal until the line becomes parallel to an adjacent edge."
      note="Axes are batches of loaves and rolls. The solid line has profit 5 per loaf batch and 4 per roll batch. Rotating it towards the dashed lines is the same as changing the loaf profit; the optimum stays at (4, 6) between them."
    >
      <Plane
        x={[0, 10]}
        y={[0, 10]}
        tickStep={1}
        axisLabels={['x (loaves)', 'y (rolls)']}
        maxHeight={560}
        label="Feasible polygon with corners (0, 0), (6, 0), (4, 6), (2, 8), (0, 8); the solid profit line 5x + 4y = 44 through the optimum (4, 6) and the two dashed limiting lines 4x + 4y = 40 along the oven edge and 12x + 4y = 72 along the flour edge; hollow circles at (2, 8) and (6, 0) mark the optima when the loaf profit is 3 or 13"
      >
        <Poly pts={poly} series="lib-c1" opacity={0.16} width={1.5} />
        <CLine p={[0, 10]} d={[1, -1]} opacity={0.5} width={1.5} label="oven" labelAt={0.86} labelOffset={[8, -6]} />
        <CLine p={[6, 0]} d={[-1, 3]} opacity={0.5} width={1.5} label="flour" labelAt={0.78} labelOffset={[8, 0]} />
        <CLine p={[0, 8]} d={[1, 0]} opacity={0.5} width={1.5} label="rolls" labelAt={0.9} labelAnchor="end" labelOffset={[0, -7]} />
        <CLine p={[4, 6]} d={[-1, 1]} series="lib-c3" dash="7 5" width={2.5} />
        <CLine p={[4, 6]} d={[-1, 3]} series="lib-c4" dash="7 5" width={2.5} />
        <CLine p={[4, 6]} d={[-4, 5]} series="lib-c2" width={2.75} />
        <Arrow from={[4, 6]} to={[4 + 5 * len, 6 + 4 * len]} series="lib-c2" width={3} />
        <Ring at={[2, 8]} series="lib-c3" r={7} />
        <Ring at={[6, 0]} series="lib-c4" r={7} />
        <SDot at={[4, 6]} series="lib-c2" r={7} />
        <PlaneText at={[4, 6]} offset={[10, 16]} className="fill-ink text-[12px]">(4, 6)</PlaneText>
        <PlaneText at={[2, 8]} offset={[-10, -10]} anchor="end" series="lib-c3">c₁ = 3: (2, 8), 38</PlaneText>
        <PlaneText at={[6, 0]} offset={[0, -14]} anchor="middle" series="lib-c4">c₁ = 13: (6, 0), 78</PlaneText>
        <PlaneText at={[1.5, 8.7]} offset={[0, 0]} series="lib-c3">c₁ = 4</PlaneText>
        <PlaneText at={[5.6, 3.4]} offset={[10, 0]} series="lib-c4">c₁ = 12</PlaneText>
      </Plane>
      <LegendList>
        <LegendItem series="lib-c2">solid: current profit line 5x + 4y = 44 with its gradient arrow (5, 4)</LegendItem>
        <LegendItem series="lib-c3">dashed: c₁ = 4 (4x + 4y = 40) coincides with the oven line x + y = 10</LegendItem>
        <LegendItem series="lib-c4">dashed: c₁ = 12 (12x + 4y = 72) coincides with the flour line 3x + y = 18</LegendItem>
        <li>Hollow circles: the optimum for c₁ = 3 is (2, 8) with z = 38, and for c₁ = 13 it is (6, 0) with z = 78.</li>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i4-1 ───────────────────────── */

const pt2 = (p: Vec2) => `(${fmt(p[0], 2)}, ${fmt(p[1], 2)})`
const f2 = (v: number) => fmt(v, 2)

function priceText(s: ReturnType<typeof shadowPrice>, tie: boolean): string {
  if (tie) return 'not unique at this setting'
  if (s.kind === 'price') return f2(s.value)
  if (s.kind === 'kink') return `kink: left ${f2(s.left)}, right ${f2(s.right)}`
  return `${f2(s.value)} (slope to the right)`
}

function I41() {
  const [p, setP] = useState<Bakery>(BAKERY_DEFAULT)
  const set = (k: keyof Bakery) => (v: number) => setP((q) => ({ ...q, [k]: v }))
  const opt = useMemo(() => bakeryOptimum(p), [p])
  const verts = useMemo(() => bakeryVertices(p), [p])
  const poly = useMemo(() => orderPolygon(verts), [verts])
  const prices = useMemo(() => RHS_KEYS.map((k) => shadowPrice(p, k)), [p])
  const ranges = useMemo(() => RHS_KEYS.map((k) => rhsRange(p, k)), [p])
  const c1r = useMemo(() => objRange(p, 'c1'), [p])
  const c2r = useMemo(() => objRange(p, 'c2'), [p])
  if (opt.kind !== 'optimal') return null
  const tie = opt.ties.length > 1 && !opt.allTie
  const x = opt.x
  const sameCorner = Math.hypot(x[0] - BAKERY_CORNER[0], x[1] - BAKERY_CORNER[1]) < 1e-6
  const anyDegenerate = ranges.some((r) => r?.degenerate)
  const names: [string, string, RhsKey][] = [['Oven hours b₁', 'oven', 'b1'], ['Flour sacks b₂', 'flour', 'b2'], ['Roll limit b₃', 'rolls', 'b3']]
  const zText = f2(opt.z)
  const dir: Vec2 = [-p.c2, p.c1]
  return (
    <Fig
      id="i4-1"
      number="4.3"
      kind="Interactive"
      title="Bakery explorer: change the data and watch the optimum, the profit and the shadow prices."
      note="x and y are batches of loaves and rolls; profits are in hundreds of dollars. Moving a right-hand side slides a constraint line; moving a profit rotates the profit line. The ghost marker remembers the original optimum."
    >
      <Plane
        x={[0, 12]}
        y={[0, 12]}
        tickStep={2}
        axisLabels={['x (loaves)', 'y (rolls)']}
        maxHeight={520}
        label={`Bakery polygon for oven ${fmtTrim(p.b1, 1)}, flour ${fmtTrim(p.b2, 1)}, rolls ${fmtTrim(p.b3, 1)} with profit ${fmtTrim(p.c1, 1)}x + ${fmtTrim(p.c2, 1)}y. ${
          opt.allTie ? 'All feasible points tie.' : tie ? `Tie along the edge from ${pt2(opt.ties[0])} to ${pt2(opt.ties[opt.ties.length - 1])}.` : `Optimum at ${pt2(x)}, profit ${zText}.`
        }`}
      >
        {poly.length >= 3 ? <Poly pts={poly} series="lib-c1" opacity={0.18} width={1.5} /> : <PolyLine pts={poly} series="lib-c1" width={3} />}
        <CLine p={[p.b1, 0]} d={[-1, 1]} opacity={0.6} width={1.5} label="oven" labelAt={0.9} labelOffset={[8, 4]} />
        <CLine p={[p.b2 / 3, 0]} d={[-1, 3]} opacity={0.6} width={1.5} label="flour" labelAt={0.9} labelOffset={[8, 4]} />
        <CLine p={[0, p.b3]} d={[1, 0]} opacity={0.6} width={1.5} label="rolls" labelAt={0.95} labelAnchor="end" labelOffset={[0, -7]} />
        {!opt.allTie ? <CLine p={x} d={dir} series="lib-c2" width={2.25} /> : null}
        {tie ? <PolyLine pts={[opt.ties[0], opt.ties[opt.ties.length - 1]]} series="lib-c2" width={7} /> : null}
        <Ring at={BAKERY_CORNER} series="lib-ink" r={9} width={1} />
        <SDot at={x} series="lib-c2" r={6} />
      </Plane>
      <div className="mt-6 space-y-6">
        <ControlGrid max={2}>
          <StrictSliderField name="Oven hours b1" label="Oven hours b₁" value={p.b1} min={0} max={16} step={0.1} onChange={set('b1')} format={(v) => fmtTrim(v, 1)} unit="hours" />
          <StrictSliderField name="Flour sacks b2" label="Flour sacks b₂" value={p.b2} min={6} max={30} step={0.5} onChange={set('b2')} format={(v) => fmtTrim(v, 1)} unit="sacks" />
          <StrictSliderField name="Roll limit b3" label="Roll limit b₃" value={p.b3} min={0} max={12} step={0.5} onChange={set('b3')} format={(v) => fmtTrim(v, 1)} unit="batches" />
          <StrictSliderField name="Loaf profit c1" label="Loaf profit c₁" value={p.c1} min={0} max={15} step={0.1} onChange={set('c1')} format={(v) => fmtTrim(v, 1)} unit="$100 per batch" />
          <StrictSliderField name="Roll profit c2" label="Roll profit c₂" value={p.c2} min={0} max={10} step={0.1} onChange={set('c2')} format={(v) => fmtTrim(v, 1)} unit="$100 per batch" />
        </ControlGrid>
        <ButtonRow label="Reset">
          <ResetButton onClick={() => setP(BAKERY_DEFAULT)} />
        </ButtonRow>
      </div>
      <Lines>
        {opt.allTie ? (
          <p className="font-semibold">all feasible points tie (profit 0)</p>
        ) : tie ? (
          <p className="font-semibold">
            tie: every point from {pt2(opt.ties[0])} to {pt2(opt.ties[opt.ties.length - 1])} is optimal; showing {pt2(x)}
          </p>
        ) : null}
        <p>Optimal plan (x, y): <strong>{pt2(x)}</strong></p>
        <p>Profit z = {fmtTrim(p.c1, 1)}x + {fmtTrim(p.c2, 1)}y: <strong>{zText}</strong></p>
        <p>{sameCorner ? 'same corner as the original plan' : 'the corner has changed'}</p>
      </Lines>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-0 table-fixed border-collapse text-left text-sm">
          <caption className="sr-only">Shadow prices and allowable ranges</caption>
          <thead>
            <tr className="border-b border-line-strong text-ink-muted">
              <th scope="col" className="w-[28%] py-1 pr-2 font-normal">Quantity</th>
              <th scope="col" className="w-[38%] py-1 pr-2 font-normal">Shadow price</th>
              <th scope="col" className="py-1 font-normal">Allowable range</th>
            </tr>
          </thead>
          <tbody className="align-top text-ink">
            {names.map(([label, , key], i) => (
              <tr key={key} className="border-b border-line">
                <th scope="row" className="py-1 pr-2 font-normal">{label}</th>
                <td className="py-1 pr-2 break-words">{priceText(prices[i], tie || opt.allTie)}</td>
                <td className="py-1 break-words">{ranges[i] ? fmtRange(ranges[i]!.range, f2) : '—'}</td>
              </tr>
            ))}
            <tr className="border-b border-line">
              <th scope="row" className="py-1 pr-2 font-normal">Loaf profit c₁</th>
              <td className="py-1 pr-2 text-ink-muted">—</td>
              <td className="py-1 break-words">{c1r ? fmtRange(c1r, f2) : '—'}</td>
            </tr>
            <tr>
              <th scope="row" className="py-1 pr-2 font-normal">Roll profit c₂</th>
              <td className="py-1 pr-2 text-ink-muted">—</td>
              <td className="py-1 break-words">{c2r ? fmtRange(c2r, f2) : '—'}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-xs leading-snug text-ink-muted">
        Ranges for a right-hand side: the interval on which its shadow price persists (the binding constraints stay binding). Ranges for a profit: the values (the other held fixed) for which the current corner stays optimal.
        {anyDegenerate ? ' Three lines meet at this corner (degenerate), so the right-hand-side ranges depend on which two lines are taken as the basis.' : ''}
      </p>
      <LegendList>
        <LegendItem series="lib-c1">feasible polygon</LegendItem>
        <LegendItem series="lib-c2">profit line through the optimum (thick segment when a whole edge ties)</LegendItem>
        <LegendItem series="lib-ink">thin ring: the original optimum (4, 6)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f4-4 ───────────────────────── */

const RING = (c: 'lib-c1' | 'lib-c2' | 'lib-c3') => ({ boxShadow: `inset 0 0 0 2px var(--${c})`, borderRadius: 3 })

function Th({ children, series }: { children: ReactNode; series: 'lib-c1' | 'lib-c2' | 'lib-c3' | 'lib-ink' }) {
  return (
    <th scope="col" className="break-words px-1 py-1 text-center align-bottom text-[11px] font-semibold leading-tight text-ink [overflow-wrap:anywhere]" style={{ borderBottom: `2px solid var(--${series})` }}>
      {children}
    </th>
  )
}

function Call({ children, series }: { children: ReactNode; series: 'lib-c1' | 'lib-c2' | 'lib-c3' | 'lib-ink' }) {
  return (
    <th scope="col" className="break-words px-1 pb-1 text-center align-bottom text-[11px] font-normal leading-tight [overflow-wrap:anywhere]" style={{ color: `var(--${series})` }}>
      {children}
    </th>
  )
}

function Cell({ children, series, ring, bold }: { children: ReactNode; series?: 'lib-c1' | 'lib-c2' | 'lib-c3'; ring?: 'lib-c1' | 'lib-c2' | 'lib-c3'; bold?: boolean }) {
  return (
    <td className={`px-1 py-1 text-center font-mono text-xs tabular-nums ${bold ? 'font-semibold' : ''}`} style={{ ...(series ? { color: `var(--${series})` } : {}), ...(ring ? RING(ring) : {}) }}>
      {children}
    </td>
  )
}

function F44() {
  const inf = '1E+30'
  return (
    <Fig
      id="f4-4"
      number="4.4"
      title="Anatomy of a sensitivity report: where each column comes from."
      note="This is the report the textbook derives in Sections 4.4 to 4.6. Only the ranges and prices are new information; the profit is not printed and must be computed from the final values."
    >
      <div className="space-y-6">
        <div>
          <p className="label-mono mb-2 text-ink-muted">Variable cells</p>
          <table className="w-full table-fixed border-collapse">
            <caption className="sr-only">Variable cells of the Tern Ceramics sensitivity report</caption>
            <thead>
              <tr>
                <th className="w-[16%]" />
                <Call series="lib-c1"><InlineMath latex="x_B = B^{-1}b" /></Call>
                <Call series="lib-c2"><InlineMath latex="c_j - \pi A_j" /></Call>
                <Call series="lib-ink"><InlineMath latex="c_j" /> (the profit)</Call>
                <Call series="lib-c3" >ratio test on row r of the final tableau (objective)</Call>
                <Call series="lib-c3" >same ratio test</Call>
              </tr>
              <tr>
                <Th series="lib-ink">Variable</Th>
                <Th series="lib-c1">Final value</Th>
                <Th series="lib-c2">Reduced cost</Th>
                <Th series="lib-ink">Objective coefficient</Th>
                <Th series="lib-c3">Allowable increase</Th>
                <Th series="lib-c3">Allowable decrease</Th>
              </tr>
            </thead>
            <tbody className="text-ink">
              {[
                ['Mugs', '8', '0', '6', '2', '2'],
                ['Plates', '0', '−6', '4', '6', inf],
                ['Vases', '8', '0', '4', '3', '1'],
              ].map((r) => (
                <tr key={r[0]} className="border-b border-line">
                  <th scope="row" className="px-1 py-1 text-left text-xs font-normal">{r[0]}</th>
                  <Cell series="lib-c1">{r[1]}</Cell>
                  <Cell series="lib-c2" ring={r[0] === 'Plates' ? 'lib-c2' : undefined} bold={r[0] === 'Plates'}>{r[2]}</Cell>
                  <Cell>{r[3]}</Cell>
                  <Cell series="lib-c3">{r[4]}</Cell>
                  <Cell series="lib-c3">{r[5]}</Cell>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div>
          <p className="label-mono mb-2 text-ink-muted">Constraint cells</p>
          <table className="w-full table-fixed border-collapse">
            <caption className="sr-only">Constraint cells of the Tern Ceramics sensitivity report</caption>
            <thead>
              <tr>
                <th className="w-[16%]" />
                <Call series="lib-c1"><InlineMath latex="Ax" /></Call>
                <Call series="lib-c2"><InlineMath latex="\pi = c_B B^{-1}" /></Call>
                <Call series="lib-ink"><InlineMath latex="b_i" /></Call>
                <Call series="lib-c3">ratio test on column i of <InlineMath latex="B^{-1}" /> (right-hand side)</Call>
                <Call series="lib-c3">same ratio test</Call>
              </tr>
              <tr>
                <Th series="lib-ink">Constraint</Th>
                <Th series="lib-c1">Final value</Th>
                <Th series="lib-c2">Shadow price</Th>
                <Th series="lib-ink">RHS</Th>
                <Th series="lib-c3">Allowable increase</Th>
                <Th series="lib-c3">Allowable decrease</Th>
              </tr>
            </thead>
            <tbody className="text-ink">
              {[
                ['Kiln', '16', '0', '30', inf, '14'],
                ['Glaze', '24', '2.5', '24', '16', '10.667'],
                ['Clay', '40', '0.5', '40', '32', '16'],
              ].map((r) => (
                <tr key={r[0]} className="border-b border-line">
                  <th scope="row" className="px-1 py-1 text-left text-xs font-normal">{r[0]}</th>
                  <Cell series="lib-c1">{r[1]}</Cell>
                  <Cell series="lib-c2" ring={r[0] === 'Glaze' ? 'lib-c2' : undefined} bold={r[0] === 'Glaze'}>{r[2]}</Cell>
                  <Cell>{r[3]}</Cell>
                  <Cell series="lib-c3">{r[4]}</Cell>
                  <Cell series="lib-c3" ring={r[0] === 'Kiln' ? 'lib-c3' : undefined} bold={r[0] === 'Kiln'}>{r[5]}</Cell>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <LegendList>
        <li><span style={{ color: 'var(--lib-c2)' }}>◯ Plates, reduced cost −6</span> → forcing one dozen plates costs 6; also minus the allowable increase (the profit of plates must rise by 6 before they enter the plan).</li>
        <li><span style={{ color: 'var(--lib-c2)' }}>◯ Glaze, shadow price 2.5</span> → one more glazing hour is worth 2.5, for up to 16 more hours.</li>
        <li><span style={{ color: 'var(--lib-c3)' }}>◯ Kiln, allowable decrease 14</span> → equals the slack: the kiln uses 16 of 30 hours.</li>
        <li>1E+30 is the solver's infinity (no limit in that direction).</li>
        <LegendItem series="lib-c1">plan and constraint values</LegendItem>
        <LegendItem series="lib-c2">reduced costs and shadow prices</LegendItem>
        <LegendItem series="lib-c3">allowable ranges</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f4-3 ───────────────────────── */

const TERN_PLANE = { x: [-30, 40] as [number, number], y: [-45, 60] as [number, number] }

function F43() {
  const tri = ternTriangle(0)
  const dia = ternDiamond(0)!
  const colours = { a: 'lib-c2', b: 'lib-c3', c: 'lib-c4' } as const
  return (
    <Fig
      id="f4-3"
      number="4.5"
      title="The 100% rule certifies a diamond of simultaneous changes inside the larger region where the basis really stays feasible."
      note="Each axis is a change in one resource from its current value (glazing hours, clay kg), all else held fixed. Inside the inner diamond the shadow-price prediction is exact; in the shaded triangle outside it the prediction is still exact but the rule cannot prove it; beyond the triangle the prediction is only an upper bound."
    >
      <Plane
        x={TERN_PLANE.x}
        y={TERN_PLANE.y}
        tickStep={10}
        maxHeight={560}
        axisLabels={['g (glaze hours)', 'k (clay kg)']}
        label="Plane of glaze change g and clay change k. A large triangle with corners (−24, −40), (6, 50), (36, 20) where the basis stays feasible contains a smaller four-cornered region with corners (−32/3, 0), (0, 32), (16, 0), (0, −16) certified by the 100% rule. Case (a) at (−5, 8) is inside the small region, case (b) at (−8, −8) is in the triangle only, case (c) at (10, −12) is outside the triangle"
      >
        <Poly pts={tri} series="lib-c1" opacity={0.14} width={1.75} />
        <Poly pts={dia} series="lib-c2" opacity={0.3} width={1.75} />
        <PlaneText at={[-9, 5]} anchor="end" offset={[-14, 0]} series="lib-c1">mugs reach 0</PlaneText>
        <PlaneText at={[6, -10]} offset={[8, 22]} series="lib-c1">vases reach 0</PlaneText>
        <PlaneText at={[21, 35]} offset={[10, -4]} series="lib-c1">kiln slack reaches 0</PlaneText>
        <PlaneText at={[11, 26]} anchor="middle" offset={[0, 0]} series="lib-c1">basis still feasible</PlaneText>
        <PlaneText at={[0, 0]} anchor="middle" offset={[0, -34]} series="lib-c2">certified</PlaneText>
        <PlaneText at={[-32 / 3, 0]} anchor="end" offset={[-6, -6]} className="fill-ink text-[11px]">glaze −32/3</PlaneText>
        <PlaneText at={[16, 0]} offset={[6, -6]} className="fill-ink text-[11px]">glaze +16</PlaneText>
        <PlaneText at={[0, 32]} offset={[8, 4]} className="fill-ink text-[11px]">clay +32</PlaneText>
        <PlaneText at={[0, -16]} offset={[8, 14]} className="fill-ink text-[11px]">clay −16</PlaneText>
        <SDot at={[0, 0]} series="lib-c1" r={5} />
        <PlaneText at={[0, 0]} offset={[8, 16]} className="fill-ink text-[12px]">current plan</PlaneText>
        {F43_POINTS.map((q) => (
          <g key={q.id}>
            <SDot at={[q.g, q.k]} series={colours[q.id]} r={6} />
            <PlaneText at={[q.g, q.k]} offset={[9, -7]} className="fill-ink text-[12px] font-semibold">({q.id})</PlaneText>
          </g>
        ))}
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">light region: basis still feasible (the true region, a triangle)</LegendItem>
        <LegendItem series="lib-c2">darker region: 100% rule certified (|g|/limit + |k|/limit ≤ 1)</LegendItem>
        <li>(a) (−5, 8): sum 0.719, inside the diamond. (b) (−8, −8): sum 1.25, in the triangle only. (c) (10, −12): sum 1.375, outside the triangle.</li>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i4-2 ───────────────────────── */

const CASES: { label: string; g: number; k: number }[] = [
  { label: 'Case (a)', g: -5, k: 8 },
  { label: 'Case (b)', g: -8, k: -8 },
  { label: 'Case (c)', g: 10, k: -12 },
]

const VERDICT_TEXT = {
  certified: 'certified by the 100% rule',
  silent: 'basis still optimal, rule silent',
  changed: 'basis has changed: prediction is an upper bound',
} as const

const VERDICT_SERIES = { certified: 'lib-c2', silent: 'lib-c3', changed: 'lib-c4' } as const

function I42() {
  const [c, setC] = useState<TernChange>({ h: 0, g: 0, k: 0 })
  const sum = ternSum(c)
  const verdict = ternVerdict(c)
  const solved = useMemo(() => ternSolve(c), [c])
  const pred = ternPredicted(c)
  const tri = useMemo(() => ternTriangle(c.h), [c.h])
  const dia = useMemo(() => ternDiamond(c.h), [c.h])
  const series = VERDICT_SERIES[verdict]
  const q = ternBasic(c)
  const barMax = 1.5
  return (
    <Fig
      id="i4-2"
      number="4.6"
      kind="Interactive"
      title="What-if explorer for Tern Ceramics: shadow-price prediction against the re-solved optimum."
      note="Sliders change the right-hand sides of kiln, glaze and clay. The prediction uses only the shadow prices (0, 2.5, 0.5); the re-solved column re-optimises from scratch. The gap is zero while the optimal basis is unchanged and never negative."
    >
      <div className="grid grid-cols-1 gap-6 @min-[34rem]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="min-w-0 @container">
          <Plane
            x={TERN_PLANE.x}
            y={TERN_PLANE.y}
            tickStep={10}
            maxHeight={420}
            axisLabels={['g', 'k']}
            label={`Glaze change g against clay change k for kiln change ${fmtTrim(c.h, 1)}: the triangle where the basis is feasible, the diamond certified by the 100% rule, and the current point (${fmtTrim(c.g, 1)}, ${fmtTrim(c.k, 1)}), ${VERDICT_TEXT[verdict]}`}
          >
            <Poly pts={tri} series="lib-c1" opacity={0.14} width={1.5} />
            {dia ? <Poly pts={dia} series="lib-c2" opacity={0.3} width={1.5} /> : null}
            <SDot at={[0, 0]} series="lib-c1" r={4} ring />
            <SDot at={[c.g, c.k]} series={series} r={7} />
          </Plane>
        </div>
        <div className="min-w-0 space-y-4">
          <div>
            <div className="flex items-baseline justify-between gap-2 text-sm">
              <span className="text-ink-muted">100% sum</span>
              <span className="font-mono tabular-nums text-ink">{fmt(sum, 3)}</span>
            </div>
            <div className="relative mt-1 h-3 rounded-sm bg-line" role="img" aria-label={`100 percent sum ${fmt(sum, 3)} against the limit 1`}>
              <div className="absolute inset-y-0 left-0 rounded-sm" style={{ width: `${(Math.min(sum, barMax) / barMax) * 100}%`, background: `var(--${series})` }} />
              <div className="absolute -inset-y-1 w-0.5 bg-ink" style={{ left: `${(1 / barMax) * 100}%` }} />
            </div>
            <p className="mt-1 text-xs text-ink-muted">the bar's tick marks the value 1</p>
          </div>
          <p className="text-sm font-semibold" style={{ color: `var(--${series})` }} aria-live="polite">{VERDICT_TEXT[verdict]}</p>
        </div>
      </div>
      <div className="mt-6 space-y-6">
        <ControlGrid max={3}>
          <StrictSliderField name="Kiln change h" label="Kiln change h" value={c.h} min={-30} max={30} step={0.5} onChange={(v) => setC((s) => ({ ...s, h: v }))} format={(v) => fmtTrim(v, 1)} unit="hours" />
          <StrictSliderField name="Glaze change g" label="Glaze change g" value={c.g} min={-24} max={40} step={0.5} onChange={(v) => setC((s) => ({ ...s, g: v }))} format={(v) => fmtTrim(v, 1)} unit="hours" />
          <StrictSliderField name="Clay change k" label="Clay change k" value={c.k} min={-40} max={60} step={0.5} onChange={(v) => setC((s) => ({ ...s, k: v }))} format={(v) => fmtTrim(v, 1)} unit="kg" />
        </ControlGrid>
        <ButtonRow label="Cases and reset">
          <ResetButton onClick={() => setC({ h: 0, g: 0, k: 0 })} />
          {CASES.map((cs) => (
            <ActionButton key={cs.label} onClick={() => setC({ h: 0, g: cs.g, k: cs.k })}>
              {cs.label}
            </ActionButton>
          ))}
        </ButtonRow>
      </div>
      {solved.kind === 'optimal' ? (
        <div className="mt-4">
          <table className="w-full table-fixed border-collapse text-sm">
            <caption className="sr-only">Prediction against the re-solved optimum</caption>
            <thead>
              <tr className="border-b border-line-strong text-left text-ink-muted">
                <th scope="col" className="w-[34%] py-1 font-normal" />
                <th scope="col" className="py-1 font-normal">Prediction</th>
                <th scope="col" className="py-1 font-normal">Re-solved</th>
              </tr>
            </thead>
            <tbody className="text-ink">
              <tr className="border-b border-line">
                <th scope="row" className="py-1 text-left font-normal">Profit</th>
                <td className="py-1 font-mono tabular-nums">{fmt(pred, 2)}</td>
                <td className="py-1 font-mono tabular-nums">{fmt(solved.z, 2)}</td>
              </tr>
              <tr>
                <th scope="row" className="py-1 text-left font-normal">Plan (x₁, x₂, x₃)</th>
                <td className="py-1 text-ink-muted">—</td>
                <td className="py-1 font-mono tabular-nums">({fmt(solved.x[0], 2)}, {fmt(solved.x[1], 2)}, {fmt(solved.x[2], 2)})</td>
              </tr>
            </tbody>
          </table>
          <Lines>
            <p>Gap = prediction − re-solved: <strong>{fmt(ternGap(pred, solved.z), 2)}</strong></p>
            {solved.alternatives ? <p>(alternative optima exist)</p> : null}
            <p className="text-ink-muted">
              Basic quantities of the original basis: x₁ = {fmt(q.x1, 2)}, x₃ = {fmt(q.x3, 2)}, kiln slack = {fmt(q.s1, 2)}
              {TERN_LIMITS.kiln.inc === Infinity ? '; kiln allowable increase: unbounded' : ''}.
            </p>
          </Lines>
        </div>
      ) : (
        <p role="status" className="mt-4 text-sm text-accent">infeasible: a right-hand side is negative</p>
      )}
      <LegendList>
        <LegendItem series="lib-c1">light region: basis still feasible; darker region: 100% rule certified</LegendItem>
        <LegendItem series="lib-c2">dot colour: green-tint when the sum is at most 1</LegendItem>
        <LegendItem series="lib-c3">dot colour: only the basis is feasible</LegendItem>
        <LegendItem series="lib-c4">dot colour: the basis has changed</LegendItem>
      </LegendList>
    </Fig>
  )
}

export function Ch04Visual({ id }: { id: string }) {
  switch (id) {
    case 'f4-1':
      return <F41 />
    case 'f4-2':
      return <F42 />
    case 'i4-1':
      return <I41 />
    case 'f4-4':
      return <F44 />
    case 'f4-3':
      return <F43 />
    case 'i4-2':
      return <I42 />
    default:
      return null
  }
}
