import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, Legend, ResetButton, SliderField, Stat, StatGrid, Toggle, lineSwatch, useContainerWidth } from '@/components/long-form/chart-kit'
import { clipLine } from '@/components/library/geometry'
import { ChartPlot, type ChartCtx } from '@/components/library/prob-kit'
import { ActionButton, ButtonRow, Arrow, Dot, Plane, PlaneText, Poly, Segment, type Vec2 } from '@/components/library/viz-kit'
import { Split } from '../uc03/shared'
import { BandRect, Curve, Fig, HaloText, Hint, Panel, PanelGrid, Pt, STROKE, Seg, Status, VLine, boxSw, fx, thousands, tidy, usd, useSvgId } from './shared'
import { ClampNotice, TableBox } from './parts'
import {
  BP_TOL,
  COPPER_MAX,
  JORDAN_A,
  JORDAN_AVAIL,
  JORDAN_BP,
  JORDAN_METALS,
  JORDAN_PROFIT,
  POTTERY_CORNERS,
  POTTERY_DEFAULT,
  POTTERY_LIMITS,
  POTTERY_NAMES,
  UNBOUNDED_POLY,
  clayCurve,
  jordanCurvePoints,
  jordanPiece,
  jordanShadow,
  potteryFrame,
  potteryRows,
  profitAt,
  solveJordan,
  solvePottery,
  type PotteryParams,
  type Row,
} from './math-ch07'

/** Part of the line a·x = b inside [0, xMax] × [0, yMax] as two end points (null when it misses the box). */
function rowSegment(row: Row, xMax: number, yMax: number): [Vec2, Vec2] | null {
  const n2 = row.a[0] ** 2 + row.a[1] ** 2
  return clipLine([(row.a[0] * row.b) / n2, (row.a[1] * row.b) / n2], [-row.a[1], row.a[0]], [0, xMax], [0, yMax])
}

/** Contour p1·x1 + p2·x2 = k clipped to the frame. */
const contour = (p1: number, p2: number, k: number, xMax: number, yMax: number): [Vec2, Vec2] | null => clipLine([k / p1, 0], [p2, -p1], [0, xMax], [0, yMax])

const C2 = STROKE[1]
const C3 = STROKE[2]
const C1 = STROKE[0]

/** Thin / thick segment helper that skips a null clip. */
function Seg2({ s, className, dashed, width }: { s: [Vec2, Vec2] | null; className?: string; dashed?: boolean; width?: number }) {
  return s ? <Segment a={s[0]} b={s[1]} className={className} dashed={dashed} width={width} /> : null
}

/* ───────────────────────── f7-1 ───────────────────────── */

const F71_K = [1260, 1500, 1710, 1900]

function F71Fig() {
  const P = POTTERY_DEFAULT
  // Narrow column (phone / high zoom): the in-plot value labels cannot all fit, so only the best corner is labelled
  // in the plane; contour levels and corner profits stay available in the legend and the hint below.
  const [boxRef, boxW] = useContainerWidth()
  const compact = boxW < 440
  const rows = potteryRows(P)
  const profits = POTTERY_CORNERS.map((v) => profitAt(P, v))
  return (
    <Fig
      id="f7-1"
      number="7.1"
      title="The pottery's feasible region, its five corners, and the profit contour that touches the region last."
      note="Each constraint is a half-plane; the feasible region is where all of them hold. The dashed lines all have the same slope; the profit rises as they move up and to the right, and the last corner they touch is the optimum."
    >
      <div ref={boxRef}>
      <Plane
        x={[0, 75]}
        y={[0, 45]}
        tickStep={[15, 5]}
        axisLabels={['x₁ mugs per week', 'x₂ bowls per week']}
        label={`The pottery's feasible region with corners ${POTTERY_CORNERS.map((v, i) => `(${v[0]}, ${v[1]}) earning ${profits[i]}`).join(', ')}. Clay, labour and rack lines bound it. Dashed profit contours for 1260, 1500, 1710 and 1900 all have slope minus five sixths; the best corner is (45, 10) with profit 1710.`}
      >
        <Poly pts={POTTERY_CORNERS} series="lib-c1" opacity={0.16} width={0} />
        {F71_K.map((k) => {
          const s = contour(30, 36, k, 75, 45)
          return k === 1710 ? <Seg2 key={k} s={s} className={C1} dashed width={2.5} /> : <Seg2 key={k} s={s} className={C3} dashed width={1.25} />
        })}
        {rows.map((r, i) => (
          <Seg2 key={POTTERY_NAMES[i]} s={rowSegment(r, 75, 45)} className={C2} width={2} />
        ))}
        <Segment a={[0, 0]} b={[45, 0]} className={C2} width={0} />
        {F71_K.filter((k) => !compact || k === 1710).map((k) => (
          <PlaneText key={k} at={[(k - 1080) / 30, 30]} offset={[4, -4]} className="fill-ink-muted text-[11px]">
            {`k = ${k}`}
          </PlaneText>
        ))}
        <PlaneText at={[40, 40 / 3]} offset={[5, -4]} series="lib-c2">
          clay
        </PlaneText>
        <PlaneText at={[58, 6]} offset={[4, -4]} series="lib-c2">
          labour
        </PlaneText>
        <PlaneText at={[45, 25]} offset={[5, 0]} series="lib-c2">
          rack
        </PlaneText>
        {POTTERY_CORNERS.map((v, i) => (i === 2 ? null : <Dot key={i} at={v} className="fill-ink" r={4} label={compact ? undefined : `(${v[0]}, ${v[1]}): ${profits[i]}`} labelOffset={[8, -6]} />))}
        <Dot at={[45, 10]} className="fill-[var(--lib-c1)]" r={7} />
        <PlaneText at={[45, 10]} offset={[-11, 17]} anchor="end" series="lib-c1">
          best: 1710
        </PlaneText>
        <PlaneText at={[45, 10]} offset={[-11, 32]} anchor="end" className="fill-ink text-[12px]">
          (45, 10)
        </PlaneText>
        <Arrow from={[52, 22]} to={[58, 29.2]} series="lib-c1" width={2.5} />
        {compact ? null : (
          <PlaneText at={[58, 29.2]} offset={[-8, -8]} anchor="end" series="lib-c1">
            profit rises
          </PlaneText>
        )}
      </Plane>
      </div>
      <Legend
        items={[
          { swatch: boxSw(0, true), label: 'feasible region' },
          { swatch: lineSwatch(C2), label: 'constraint lines: clay, labour, rack' },
          { swatch: lineSwatch(C3, '6 4'), label: 'profit contours 30x₁ + 36x₂ = k' },
          { swatch: lineSwatch(C1, '6 4'), label: 'contour through the best corner' },
        ]}
      />
      <Hint>Profit at the corners: (0, 0) earns 0, (45, 0) earns 1350, (45, 10) earns 1710, (30, 20) earns 1620, (0, 35) earns 1260 dollars per week. The labour line is not touched at the best corner.</Hint>
    </Fig>
  )
}

/* ───────────────────────── f7-2 ───────────────────────── */

type Role = 'text' | 'dec' | 'data' | 'calc' | 'sym'
interface Cell {
  v: ReactNode
  role: Role
}

const roleStyle = (role: Role) => {
  if (role === 'dec') return { outline: '2.5px solid var(--lib-c1)', outlineOffset: '-2px' }
  if (role === 'calc') return { outline: '2.5px solid var(--lib-c2)', outlineOffset: '-2px' }
  if (role === 'data') return { background: 'color-mix(in srgb, var(--lib-c3) 28%, var(--color-paper))' }
  return undefined
}

function F72Fig() {
  const sol = useMemo(() => solveJordan(400), [])
  const t = (v: ReactNode): Cell => ({ v, role: 'text' })
  const grid: Cell[][] = useMemo(() => {
    const e: Cell = t('')
    const num = (v: number, d = 2) => fx(v, d)
    const reqRow = (i: number): Cell[] => [
      t(JORDAN_METALS[i]),
      ...JORDAN_A[i].map((a): Cell => ({ v: num(a), role: 'data' })),
      { v: num(sol.used[i]), role: 'calc' },
      { v: '≤', role: 'sym' },
      { v: String(JORDAN_AVAIL[i]), role: 'data' },
    ]
    return [
      [t(''), t('W'), t('X'), t('Y'), t('Z'), e, e, e],
      [t('Tons made'), ...sol.plan.map((p): Cell => ({ v: num(p), role: 'dec' })), e, e, e],
      [t('Earnings ($ per ton)'), ...JORDAN_PROFIT.map((p): Cell => ({ v: String(p), role: 'data' })), e, e, e],
      [t('Metal per ton of alloy'), e, e, e, e, t('Used'), t(''), t('Available')],
      reqRow(0),
      reqRow(1),
      reqRow(2),
      [e, e, e, e, e, e, e, e],
      [t('Contribution ($)'), { v: `$${fx(sol.z, 2).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`, role: 'calc' }, e, e, e, e, e, e],
    ]
  }, [sol])
  const rowNo = [2, 3, 4, 5, 6, 7, 8, 9, 10]
  const letters = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']
  return (
    <Fig
      id="f7-2"
      number="7.2"
      title="How the Jordan Alloy model is laid out on a spreadsheet."
      note="Colours show the role of each cell. Only the decision cells are changed by the solver; everything else is calculated from them. The values shown are the optimal ones."
      evidence={['SYNTHESIS', 'FORMAL MODEL']}
    >
      <Split
        side={
          <div className="rounded-md border border-line p-3 text-sm leading-relaxed text-ink">
            <p className="label-mono mb-2 text-ink-muted">Solver settings</p>
            <dl className="space-y-1">
              {[
                ['Set objective', 'B10'],
                ['To', 'Max'],
                ['By changing', 'B3:E3'],
                ['Subject to', 'F6:F8 <= H6:H8'],
                ['Unconstrained variables', 'non-negative'],
                ['Method', 'Simplex LP'],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-ink-muted">{k}</dt>
                  <dd className="font-mono [overflow-wrap:anywhere]">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        }
      >
        <TableBox label="Jordan Alloy spreadsheet layout">
          <table className="w-full min-w-[34rem] border-collapse text-left font-mono text-xs text-ink" aria-label="Spreadsheet grid, columns A to H, rows 2 to 10">
            <thead>
              <tr className="text-ink-muted">
                <th className="w-6 px-1 py-1 font-normal" />
                {letters.map((l) => (
                  <th key={l} className="border border-line px-2 py-1 text-center font-normal">
                    {l}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {grid.map((r, i) => (
                <tr key={rowNo[i]}>
                  <th className="px-1 py-1 text-right font-normal text-ink-muted">{rowNo[i]}</th>
                  {r.map((c, j) => (
                    <td key={j} className={`border border-line px-2 py-1.5 ${j === 0 ? 'font-sans' : 'text-right'} ${c.role === 'text' && j > 0 ? 'text-ink-muted' : ''}`} style={roleStyle(c.role)}>
                      {c.v}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </TableBox>
      </Split>
      <Legend
        items={[
          { swatch: <span className="block h-3 w-5 rounded-[2px]" style={{ outline: '2.5px solid var(--lib-c1)', outlineOffset: '-2px' }} />, label: 'decision cells (B3:E3), changed by the solver' },
          { swatch: boxSw(2, true), label: 'data cells (earnings, requirements, availability)' },
          { swatch: <span className="block h-3 w-5 rounded-[2px]" style={{ outline: '2.5px solid var(--lib-c2)', outlineOffset: '-2px' }} />, label: 'calculated cells (F6:F8, B10)' },
        ]}
      />
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink">
        <li>
          <span aria-hidden="true">↑ </span>
          <strong className="font-semibold">changing cells</strong> B3:E3 — the plan, in tons.
        </li>
        <li>
          <span aria-hidden="true">← </span>
          <strong className="font-semibold">constraint:</strong> F6:F8 {'<='} H6:H8, with F6 = SUMPRODUCT(B6:E6, $B$3:$E$3), and so on down the column.
        </li>
        <li>
          <span aria-hidden="true">↑ </span>
          <strong className="font-semibold">objective:</strong> maximise B10 = SUMPRODUCT(B4:E4, B3:E3).
        </li>
      </ul>
    </Fig>
  )
}

/* ───────────────────────── f7-3 ───────────────────────── */

function F73Fig() {
  const pid = useSvgId()
  const sol = useMemo(() => solveJordan(400), [])
  const shadow = useMemo(() => jordanShadow(400), [])
  const rows = JORDAN_METALS.map((name, i) => ({ name, avail: JORDAN_AVAIL[i], used: sol.used[i], idle: Math.max(0, sol.slack[i]), binding: sol.slack[i] < 1e-6, price: shadow[i] }))
  return (
    <Fig
      id="f7-3"
      number="7.3"
      title="Which metals limit the Jordan Alloy plan, and what each is worth."
      note="Bars show metal used against metal available. A bar that is full is binding and has a positive price; the hatched part is idle capacity, which is worth nothing at the margin."
    >
      <ChartPlot
        x={[0, 850]}
        y={[0, 3]}
        xTicks={(w) => (w < 420 ? [0, 200, 400, 600, 800] : [0, 100, 200, 300, 400, 500, 600, 700, 800])}
        yTicks={[]}
        xLabel="Tons per month"
        height={() => 420}
        label={`Metal used against metal available at the optimum: ${rows.map((r) => `${r.name} ${r.used.toFixed(2)} of ${r.avail} tons, ${r.binding ? 'binding' : `idle ${r.idle.toFixed(2)}`}, shadow price ${r.price.toFixed(2)} dollars per extra ton`).join('; ')}.`}
      >
        {(c: ChartCtx) => (
          <g>
            <defs>
              <pattern id={`${pid}-hatch`} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <line x1="0" y1="0" x2="0" y2="7" style={{ stroke: 'var(--lib-c3)' }} strokeWidth={2.5} />
              </pattern>
            </defs>
            {rows.map((r, i) => {
              const top = c.sy(3 - i)
              const h = c.sy(2 - i) - top
              const by = top + h * 0.3
              const bh = 30
              const x0 = c.sx(0)
              return (
                <g key={r.name}>
                  <HaloText x={x0 + 2} y={top + h * 0.3 - 8} size={12} bold>
                    {`${r.name}: used ${fx(r.used, 2)} of ${r.avail}`}
                  </HaloText>
                  <rect x={x0} y={by} width={c.sx(r.avail) - x0} height={bh} style={{ fill: 'var(--lib-c3)', fillOpacity: 0.3, stroke: r.binding ? 'var(--lib-c2)' : 'none' }} strokeWidth={r.binding ? 2.5 : 0} />
                  {r.idle > 1e-6 ? <rect x={c.sx(r.used)} y={by} width={c.sx(r.avail) - c.sx(r.used)} height={bh} style={{ fill: `url(#${pid}-hatch)`, fillOpacity: 0.85 }} /> : null}
                  <rect x={x0} y={by} width={c.sx(r.used) - x0} height={bh} style={{ fill: 'var(--lib-c1)', stroke: r.binding ? 'var(--lib-c2)' : 'none' }} strokeWidth={r.binding ? 2.5 : 0} />
                  <HaloText x={x0 + 2} y={by + bh + 18} size={12} series={r.binding ? 'lib-c2' : undefined}>
                    {r.binding ? 'full: binding' : `idle ${fx(r.idle, 2)}`}
                  </HaloText>
                  <HaloText x={x0 + 2} y={by + bh + 36} size={12} bold>
                    {`shadow price $${fx(r.price, 2)} per extra ton`}
                  </HaloText>
                </g>
              )
            })}
          </g>
        )}
      </ChartPlot>
      <Legend
        items={[
          { swatch: boxSw(0), label: 'metal used' },
          { swatch: boxSw(2, true), label: 'metal available' },
          { swatch: <span className="block h-3 w-5 rounded-[2px]" style={{ background: 'repeating-linear-gradient(45deg, var(--lib-c3) 0 2px, transparent 2px 5px)' }} />, label: 'idle (hatched)' },
          { swatch: <span className="block h-3 w-5 rounded-[2px]" style={{ outline: '2.5px solid var(--lib-c2)', outlineOffset: '-2px' }} />, label: 'binding (full)' },
        ]}
      />
      <Hint>
        Exact values: aluminum used 14800/31 = {fx(sol.used[0], 2)} (idle {fx(sol.slack[0], 2)}), copper 400 and magnesium 800 are used up. Shadow prices per extra ton per month: 0, 9770/31 = {fx(shadow[1], 2)}, 960/31 = {fx(shadow[2], 2)}.
      </Hint>
    </Fig>
  )
}

/* ───────────────────────── f7-4 ───────────────────────── */

const POTTERY_FRAME_LABEL = 'axes x₁ and x₂ from 0 to 75 and 0 to 45'

function F74Fig() {
  const P = POTTERY_DEFAULT
  const region = POTTERY_CORNERS
  const PB: PotteryParams = { ...P, p2: 60 }
  const axes: [string, string] = ['x₁', 'x₂']
  return (
    <Fig
      id="f7-4"
      number="7.6"
      title="The four possible fates of a linear program."
      note="Panels A and B differ only in the profit of a bowl. In C no point satisfies all constraints; in D the region has no far boundary in the direction the objective improves."
    >
      <PanelGrid cols={4}>
        <Panel title="A. Unique optimum: maximise 30x₁ + 36x₂">
          <Plane x={[0, 75]} y={[0, 45]} tickStep={[25, 15]} axisLabels={axes} label={`Panel A, ${POTTERY_FRAME_LABEL}: the pottery region with the unique optimum (45, 10) and the contour 30 x1 + 36 x2 = 1710 touching it at that corner only.`}>
            <Poly pts={region} series="lib-c1" opacity={0.16} width={1.5} />
            <Seg2 s={contour(30, 36, 1710, 75, 45)} className={C3} dashed width={1.5} />
            <Dot at={[45, 10]} className="fill-[var(--lib-c1)]" r={6} />
            <PlaneText at={[45, 10]} offset={[-8, 18]} anchor="end" series="lib-c1">
              (45, 10)
            </PlaneText>
          </Plane>
        </Panel>
        <Panel title="B. Alternative optima: maximise 30x₁ + 60x₂">
          <Plane x={[0, 75]} y={[0, 45]} tickStep={[25, 15]} axisLabels={axes} label={`Panel B, ${POTTERY_FRAME_LABEL}: the same region with objective 30 x1 + 60 x2. The contour at 2100 coincides with the labour edge from (30, 20) to (0, 35), so every point of that edge is optimal.`}>
            <Poly pts={region} series="lib-c1" opacity={0.16} width={1.5} />
            <Seg2 s={contour(PB.p1, PB.p2, 2100, 75, 45)} className={C3} dashed width={1.5} />
            <Segment a={[30, 20]} b={[0, 35]} className={C1} width={5} />
            <Dot at={[30, 20]} className="fill-[var(--lib-c1)]" r={4.5} />
            <Dot at={[0, 35]} className="fill-[var(--lib-c1)]" r={4.5} />
            <PlaneText at={[3, 9]} series="lib-c1">
              whole edge is optimal
            </PlaneText>
          </Plane>
        </Panel>
        <Panel title="C. Infeasible: x₁ + x₂ ≥ 5 and x₁ + x₂ ≤ 3">
          <Plane x={[0, 6]} y={[0, 6]} tickStep={1} axisLabels={axes} label="Panel C, axes x1 and x2 from 0 to 6: the half-plane x1 + x2 at least 5 (red) and the half-plane x1 + x2 at most 3 (orange) do not overlap, so there is no feasible point.">
            <Poly
              pts={[
                [5, 0],
                [6, 0],
                [6, 6],
                [0, 6],
                [0, 5],
              ]}
              series="lib-c4"
              opacity={0.2}
              width={1.5}
            />
            <Poly
              pts={[
                [0, 0],
                [3, 0],
                [0, 3],
              ]}
              series="lib-c2"
              opacity={0.2}
              width={1.5}
            />
            <PlaneText at={[2, 2]} anchor="middle" className="fill-ink text-[13px] font-semibold">
              no feasible point
            </PlaneText>
          </Plane>
        </Panel>
        <Panel title="D. Unbounded: maximise x₁ + x₂ with x₁ − x₂ ≤ 1">
          <Plane x={[0, 6]} y={[0, 6]} tickStep={1} axisLabels={axes} label="Panel D, axes x1 and x2 from 0 to 6: the region x1 minus x2 at most 1 with x1 and x2 non-negative extends without bound along the line x1 = x2 + 1. Contours x1 + x2 = 2, 4 and 6 are crossed in turn; the objective increases without limit.">
            <Poly pts={UNBOUNDED_POLY} series="lib-c1" opacity={0.16} width={1.5} />
            {[2, 4, 6].map((k) => (
              <Seg2 key={k} s={contour(1, 1, k, 6, 6)} className={C3} dashed width={1.5} />
            ))}
            <Segment a={[1, 0]} b={[6, 5]} className={C2} width={2} />
            <Arrow from={[1.4, 2.4]} to={[2.8, 3.8]} series="lib-c1" width={2.5} />
            <PlaneText at={[0.2, 5.5]} series="lib-c1">
              objective increases
            </PlaneText>
            <PlaneText at={[0.2, 4.9]} series="lib-c1">
              without limit
            </PlaneText>
          </Plane>
        </Panel>
      </PanelGrid>
      <Legend
        items={[
          { swatch: boxSw(0, true), label: 'feasible region' },
          { swatch: lineSwatch(C3, '6 4'), label: 'objective contours' },
          { swatch: lineSwatch(C1), label: 'optimal points and edge' },
          { swatch: boxSw(3, true), label: 'x₁ + x₂ ≥ 5 (panel C)' },
          { swatch: boxSw(1, true), label: 'x₁ + x₂ ≤ 3 (panel C)' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i7-1 ───────────────────────── */

const STATUS_LABEL = ['Clay', 'Labour', 'Rack']

function I71Fig() {
  const [s, setS] = useState<PotteryParams>(POTTERY_DEFAULT)
  const set = (k: keyof PotteryParams) => (v: number) => setS((cur) => ({ ...cur, [k]: v }))
  const r = useMemo(() => solvePottery(s), [s])
  const frame = useMemo(() => potteryFrame(r.vertices), [r])
  const curve = useMemo(() => clayCurve(s), [s])
  const zTop = curve[curve.length - 1][1]
  const yTicks = tidy(0, zTop * 1.05, 4)
  const rows = potteryRows(s)
  const edge = r.alternative ? ([r.ties[0], r.ties[r.ties.length - 1]] as [Vec2, Vec2]) : null
  const lim = POTTERY_LIMITS
  const field = (k: keyof PotteryParams, label: string, unit: string, step: number, decimals = 0) => (
    <ClampNotice min={lim[k][0]} max={lim[k][1]}>
      <SliderField label={label} value={s[k]} min={lim[k][0]} max={lim[k][1]} step={step} onChange={set(k)} format={(v) => fx(v, decimals)} unit={unit} />
    </ClampNotice>
  )
  return (
    <Fig
      id="i7-1"
      number="7.5"
      kind="Interactive"
      title="Move a limit or a price and watch the best corner and the shadow prices."
      note="The shaded region is every plan that respects all three limits; the dot is the most profitable one. Raising a limit that is binding increases profit at the rate shown as its shadow price, but only until another constraint becomes binding."
    >
      <ControlGrid>
        {field('C', 'Clay availability C (units per week)', 'units', 0.5, 1)}
        {field('L', 'Labour availability L (hours per week)', 'hours', 0.5, 1)}
        {field('M', 'Rack limit M (mugs per week)', 'mugs', 0.5, 1)}
        {field('p1', 'Profit per mug p₁', 'dollars', 1)}
        {field('p2', 'Profit per bowl p₂', 'dollars', 1)}
      </ControlGrid>
      <div className="mt-3">
        <ResetButton onClick={() => setS(POTTERY_DEFAULT)} />
      </div>
      {r.alternative ? <Status>Alternative optima: every point on this edge earns the same</Status> : null}
      {r.degenerate ? <Status>degenerate corner: shadow prices may differ on each side</Status> : null}
      <div className="@container mt-4">
        <div className="grid grid-cols-1 gap-6 @min-[56rem]:grid-cols-2">
          <Panel title="Feasible region, constraint lines and best corner">
            <Plane
              x={[0, frame.x]}
              y={[0, frame.y]}
              tickStep={[15, 5]}
              axisLabels={['x₁ mugs', 'x₂ bowls']}
              label={`Feasible region of the pottery model with clay ${s.C}, labour ${s.L}, rack ${s.M}, profit ${s.p1} per mug and ${s.p2} per bowl. The best plan is ${fx(r.plan[0], 2)} mugs and ${fx(r.plan[1], 2)} bowls earning ${fx(r.z, 2)}${r.alternative ? ', one of several optimal plans along an edge' : ''}.`}
            >
              <Poly pts={r.vertices} series="lib-c1" opacity={0.16} width={1.5} />
              {rows.map((row, i) => (
                <Seg2 key={POTTERY_NAMES[i]} s={rowSegment(row, frame.x, frame.y)} className={C2} width={2} />
              ))}
              <Seg2 s={contour(s.p1, s.p2, r.z, frame.x, frame.y)} className={C3} dashed width={1.75} />
              {edge ? <Segment a={edge[0]} b={edge[1]} className={C1} width={5} /> : null}
              {r.vertices.map((v, i) => (
                <Dot key={i} at={v} className="fill-ink" r={2.5} />
              ))}
              <Dot at={r.plan} className="fill-[var(--lib-c1)]" r={7} />
            </Plane>
          </Panel>
          <Panel title="Optimal profit against clay availability C">
            <ChartPlot
              x={[0, 160]}
              y={[0, yTicks[yTicks.length - 1] ?? zTop]}
              xTicks={[0, 40, 80, 120, 160]}
              yTicks={yTicks}
              yFormat={thousands}
              xLabel="Clay availability C (units per week)"
              yLabel="Optimal profit ($ per week)"
              height={(w) => Math.round(Math.min(380, Math.max(260, w * 0.62)))}
              label={`Optimal weekly profit against clay availability from 0 to 160 at the other current settings. At C = ${s.C} the profit is ${fx(r.z, 2)}.`}
            >
              {(c: ChartCtx) => (
                <g>
                  <Curve c={c} pts={curve} series="lib-c1" width={2.5} />
                  <VLine c={c} x={s.C} dash="3 3" width={1} />
                  <Pt c={c} x={s.C} y={r.z} series="lib-c1" r={6} />
                </g>
              )}
            </ChartPlot>
          </Panel>
        </div>
      </div>
      <div className="mt-4">
        <StatGrid cols={2}>
          <Stat label="Optimal plan (x₁, x₂)" value={`(${fx(r.plan[0], 2)}, ${fx(r.plan[1], 2)})`} sub={r.alternative ? '(one of several optimal plans)' : undefined} emphasis />
          <Stat label="Optimal profit ($ per week)" value={fx(r.z, 2)} emphasis />
        </StatGrid>
      </div>
      <div className="mt-3">
        <TableBox label="Slack and shadow price of each constraint">
          <table className="w-full min-w-[24rem] text-left text-sm text-ink">
            <thead>
              <tr className="label-mono text-ink-muted">
                <th className="py-1 pr-3 font-normal">Constraint</th>
                <th className="py-1 pr-3 text-right font-normal">Slack</th>
                <th className="py-1 pr-3 text-right font-normal">Shadow price</th>
                <th className="py-1 font-normal">Status</th>
              </tr>
            </thead>
            <tbody className="font-mono">
              {STATUS_LABEL.map((name, i) => (
                <tr key={name} className="border-t border-line">
                  <td className="py-1 pr-3 font-sans">{name}</td>
                  <td className="py-1 pr-3 text-right">{fx(r.slack[i], 2)}</td>
                  <td className="py-1 pr-3 text-right">{r.shadow[i] === null ? 'not unique' : fx(r.shadow[i] as number, 2)}</td>
                  <td className="py-1 font-sans">{r.binding[i] ? 'binding' : 'not binding'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </TableBox>
      </div>
      <Legend
        items={[
          { swatch: boxSw(0, true), label: 'feasible region' },
          { swatch: lineSwatch(C2), label: 'clay, labour and rack lines' },
          { swatch: lineSwatch(C3, '6 4'), label: 'profit contour through the best corner' },
          { swatch: boxSw(0), label: 'best corner' },
        ]}
      />
      <Hint>The axes grow beyond 75 × 45 only when the region itself does. Shadow price = (z(b + 0.01) − z(b)) / 0.01 for each right-hand side b, rounded to two decimals.</Hint>
    </Fig>
  )
}

/* ───────────────────────── i7-2 ───────────────────────── */

const fmtRange = (lo: number, hi: number) => (Number.isFinite(hi) ? `[${fx(lo, 2)}, ${fx(hi, 2)}]` : `${fx(lo, 2)} and above (no upper limit)`)

function I72Fig() {
  const [t, setT] = useState(400)
  const [tangent, setTangent] = useState(true)
  const sol = useMemo(() => solveJordan(t), [t])
  const jp = jordanPiece(t)
  const curve = useMemo(() => jordanCurvePoints(), [])
  const tan = tangent ? clipLine([t, sol.z], [1, jp.slopeRight], [0, COPPER_MAX], [0, 260000]) : null
  const msgs: string[] = []
  if (t <= BP_TOL) msgs.push('no copper: nothing can be made')
  if (jp.breakpoint) msgs.push('breakpoint: the shadow price changes here')
  if (!jp.breakpoint && jp.k === 3) msgs.push('copper is no longer scarce: magnesium limits the plan')
  const slopeText = jp.slopeLeft !== null ? `left ${fx(jp.slopeLeft, 2)}, right ${fx(jp.slopeRight, 2)}` : fx(jp.slopeRight, 2)
  const goto = (v: number, label: string) => (
    <ActionButton key={label} onClick={() => setT(v)} pressed={Math.abs(t - v) <= BP_TOL}>
      {`t = ${label}`}
    </ActionButton>
  )
  return (
    <Fig
      id="i7-2"
      number="7.4"
      kind="Interactive"
      title="How much is extra copper worth, and for how long does the price hold?"
      note="The curve shows the best monthly contribution for each copper availability, with aluminum and magnesium fixed. Its slope is the shadow price; the slopes fall as copper becomes less scarce, which is the diminishing return proved in Section 7.9."
    >
      <ControlGrid>
        <ClampNotice min={0} max={COPPER_MAX}>
          <SliderField label="Copper availability t" value={t} min={0} max={COPPER_MAX} step={1} onChange={setT} format={(v) => fx(v, Number.isInteger(v) ? 0 : 2)} unit="tons per month" />
        </ClampNotice>
      </ControlGrid>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <Toggle label="Show tangent" value={tangent ? 'on' : 'off'} onChange={(v) => setTangent(v === 'on')} options={[{ value: 'on', label: 'On' }, { value: 'off', label: 'Off' }]} />
        <ResetButton
          onClick={() => {
            setT(400)
            setTangent(true)
          }}
        />
      </div>
      <p className="mt-3 text-sm text-ink-muted">Jump to a breakpoint:</p>
      <ButtonRow label="Breakpoints of the curve">
        {goto(JORDAN_BP[1], '150')}
        {goto(JORDAN_BP[2], '219.05')}
        {goto(JORDAN_BP[3], '711.11')}
      </ButtonRow>
      {msgs.map((m) => (
        <Status key={m}>{m}</Status>
      ))}
      <div className="@container mt-4">
        <div className="grid grid-cols-1 gap-4 @min-[48rem]:grid-cols-[minmax(0,1fr)_12rem]">
          <ChartPlot
            x={[0, COPPER_MAX]}
            y={[0, 260000]}
            xTicks={(w) => (w < 420 ? [0, 400, 800, 1200] : [0, 200, 400, 600, 800, 1000, 1200])}
            yTicks={[0, 50000, 100000, 150000, 200000, 250000]}
            yFormat={thousands}
            xLabel="Copper availability t (tons per month)"
            yLabel="Contribution z(t) ($ per month)"
            height={(w) => Math.round(Math.min(400, Math.max(280, w * 0.66)))}
            label={`Optimal monthly contribution against copper availability: straight pieces with breakpoints at 150, 219.05 and 711.11 tons and slopes 470, 337.59, 315.16 and 0. At t = ${fx(t, 2)} the contribution is ${fx(sol.z, 2)} and the slope to the right is ${fx(jp.slopeRight, 2)}.`}
          >
            {(c: ChartCtx) => (
              <g>
                <BandRect c={c} x={[jp.lo, Math.min(jp.hi, COPPER_MAX)]} series="lib-c3" opacity={0.2} />
                {JORDAN_BP.slice(1).map((b) => (
                  <VLine key={b} c={c} x={b} dash="2 3" width={1} />
                ))}
                <Curve c={c} pts={curve} series="lib-c1" width={2.75} />
                {tan ? <Seg c={c} a={tan[0]} b={tan[1]} series="lib-c2" width={2} /> : null}
                <Pt c={c} x={t} y={sol.z} series="lib-c1" r={6} />
              </g>
            )}
          </ChartPlot>
          <div>
            <p className="label-mono mb-1 text-ink-muted">Plan (tons per month)</p>
            <table className="w-full text-left text-sm text-ink" aria-label="Optimal plan W, X, Y, Z">
              <tbody className="font-mono">
                {['W', 'X', 'Y', 'Z'].map((name, i) => (
                  <tr key={name} className="border-t border-line first:border-t-0">
                    <td className="py-1 pr-3 font-sans">{name}</td>
                    <td className="py-1 text-right">{fx(sol.plan[i], 2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <Legend
        items={[
          { swatch: lineSwatch(C1), label: 'z(t), best contribution' },
          { swatch: lineSwatch(C2), label: 'tangent: slope = shadow price' },
          { swatch: lineSwatch('stroke-ink-muted', '2 3'), label: 'breakpoints' },
          { swatch: boxSw(2, true), label: 'range where the current slope holds' },
        ]}
      />
      <div className="mt-4">
        <StatGrid cols={3}>
          <Stat label="Optimal contribution z(t)" value={usd(sol.z, 2)} emphasis />
          <Stat label="Shadow price of copper ($ per ton)" value={slopeText} emphasis />
          <Stat label="Range of validity [lo, hi]" value={fmtRange(jp.lo, jp.hi)} />
          <Stat label="Aluminum slack (tons)" value={fx(sol.slack[0], 2)} />
          <Stat label="Magnesium slack (tons)" value={fx(sol.slack[2], 2)} />
        </StatGrid>
      </div>
      <Hint>Aluminum 600 and magnesium 800 tons per month are fixed. At a breakpoint the shadow price is the slope to the right of t; the slope to the left is shown as well.</Hint>
    </Fig>
  )
}

export function Ch07Visual({ id }: { id: string }) {
  switch (id) {
    case 'f7-1':
      return <F71Fig />
    case 'f7-2':
      return <F72Fig />
    case 'f7-3':
      return <F73Fig />
    case 'f7-4':
      return <F74Fig />
    case 'i7-1':
      return <I71Fig />
    case 'i7-2':
      return <I72Fig />
    default:
      return null
  }
}
