import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, ResetButton } from '@/components/long-form/chart-kit'
import { ActionButton, Arrow, ButtonRow, DragPoint, FnPlot, LegendItem, Plane, PlaneText, PolyLine, Poly, StrictSliderField, WidthBox, fmt, fmtTrim, type Vec2 } from '@/components/library/viz-kit'
import { CLine, CrossMark, Fig, LegendList, Lines, Panel, PanelGrid, SDot, SelectField } from './shared'
import { tint } from './tint'
import {
  CHORD_FNS,
  CHORD_LAMBDA_DEFAULT,
  DAVID,
  DAVID_DEFAULT,
  DAVID_K_MAX,
  DAVID_POLY,
  DAVID_S_MAX,
  DAYS,
  DEMAND,
  DIET_COST,
  DIET_NAMES,
  DIET_NUTRIENTS,
  DIET_TRIAL,
  F14_MAX3,
  MAX_TRIANGLE,
  SHIFT_PLAN_THIRDS,
  chordTest,
  coverageThirds,
  davidState,
  davidStatusText,
  dietCost,
  dietTotals,
  maxScore,
  shiftCovers,
  thirdsText,
  type RowStatus,
} from './math-ch01'

/* ───────────────────────── f1-1 ───────────────────────── */

function F11() {
  return (
    <Fig
      id="f1-1"
      number="1.1"
      title="Max's feasible region and the best level line of the score 4x + 5y."
      note="Each point is a plan (x tortes, y pies). The shaded triangle holds the plans that fit in 60 minutes. Dashed lines connect plans with equal scores; the last one that still touches the triangle passes through (30, 0)."
    >
      <WidthBox>
        {(width) => {
          const narrow = width < 460
          return (
            <>
              <Plane x={[0, 35]} y={[0, 25]} tickStep={5} axisLabels={['x tortes', 'y pies']} label="Feasible triangle with corners (0, 0), (30, 0) and (0, 20) for 2x + 3y ≤ 60; dashed level lines of 4x + 5y at 60, 90 and 120; the best one touches the triangle only at (30, 0)">
                <Poly pts={MAX_TRIANGLE} series="lib-c1" opacity={0.2} width={1.5} />
                <CLine p={[30, 0]} d={[-3, 2]} width={2.25} />
                {[60, 90, 120].map((z) => (
                  <CLine key={z} p={[z / 4, 0]} d={[5, -4]} series="lib-c2" dash="6 5" width={1.75} label={`z = ${z}`} labelAt={z === 120 ? 0.3 : 0.97} labelOffset={z === 120 ? [8, -8] : [5, -7]} />
                ))}
                <Arrow from={[3, 3]} to={[6.6, 7.5]} series="lib-c4" width={2.5} />
                <PlaneText at={[6.6, 7.5]} series="lib-c4" offset={[8, 4]}>better (4, 5)</PlaneText>
                <SDot at={[10, 10]} series="lib-c1" r={5} />
                <PlaneText at={[10, 10]} anchor="end" offset={[-9, 19]} className="fill-ink text-[12px]">{narrow ? 'z = 90' : 'feasible, z = 90'}</PlaneText>
                <SDot at={[10, 15]} series="lib-c3" r={5} ring />
                <PlaneText at={[10, 15]} offset={[9, 4]} className="fill-ink text-[12px]">infeasible</PlaneText>
                <SDot at={[30, 0]} series="lib-c4" r={8} />
                <PlaneText at={[34.8, 4.6]} anchor="end" className="fill-ink text-[12px]">{narrow ? 'optimum' : 'optimum (30, 0)'}</PlaneText>
                <PlaneText at={[34.8, 3.3]} anchor="end" className="fill-ink text-[12px]">z = 120</PlaneText>
              </Plane>
              <LegendList>
                <LegendItem series="lib-c1">shaded triangle: plans with 2x + 3y ≤ 60 (oven time), x, y ≥ 0</LegendItem>
                <LegendItem series="lib-c2">dashed: equal-score lines 4x + 5y = z</LegendItem>
                <LegendItem series="lib-c1">(10, 10) uses 50 minutes: feasible, z = 90</LegendItem>
                <LegendItem series="lib-c3">(10, 15) needs 65 minutes: infeasible</LegendItem>
                <LegendItem series="lib-c4">optimum (30, 0), z = {maxScore(30, 0)}</LegendItem>
              </LegendList>
            </>
          )
        }}
      </WidthBox>
    </Fig>
  )
}

/* ───────────────────────── David's plane (f1-2, i1-1) ───────────────────────── */

const DAVID_LINES: { name: string; p: Vec2; d: Vec2; dash?: string; series?: 'lib-c3'; at: number; off: Vec2; anchor?: 'start' | 'end'; short: string }[] = [
  { name: 'gathering', p: [50, 0], d: [-3, 2], at: 0.55, off: [8, -8], short: 'gath.' },
  { name: 'smoothing', p: [0, 30], d: [2, -1], dash: '9 4', at: 0.7, off: [6, -8], short: 'smooth.' },
  { name: 'delivery (redundant)', p: [0, 50], d: [1, -1], dash: '2 4', series: 'lib-c3', at: 0.08, off: [6, -4], short: 'deliv.' },
  { name: 'kit demand', p: [40, 0], d: [0, 1], dash: '10 3 2 3', at: 0.9, off: [6, 4], short: 'kits' },
  { name: 'shield demand', p: [0, 30], d: [1, 0], dash: '3 3', at: 0.85, off: [0, -6], anchor: 'end', short: 'shields' },
]

function DavidLines({ narrow }: { narrow: boolean }) {
  return (
    <>
      {DAVID_LINES.map((l) => (
        <CLine key={l.name} p={l.p} d={l.d} series={l.series} dash={l.dash} width={1.9} label={narrow ? l.short : l.name} labelAt={l.at} labelOffset={l.off} labelAnchor={l.anchor} />
      ))}
    </>
  )
}

const DAVID_LABEL = 'Feasible polygon of David\u2019s Tool Corporation with corners (0, 0), (40, 0), (40, 20/3), (20, 20) and (0, 30), the five constraint lines, and the delivery line outside it'

function F12() {
  const corners: { p: Vec2; text: string; off: Vec2; anchor?: 'start' | 'end' }[] = [
    { p: [0, 0], text: '0', off: [8, -8] },
    { p: [40, 0], text: '120', off: [-8, -8], anchor: 'end' },
    { p: [40, 20 / 3], text: '153.33', off: [8, -4] },
    { p: [0, 30], text: '150', off: [8, -12] },
  ]
  return (
    <Fig
      id="f1-2"
      number="1.2"
      title="David's Tool Corporation: five constraints, the feasible region and the optimum (20, 20)."
      note="Each point is a production plan. The shaded polygon holds the plans that satisfy all five constraints plus K, S ≥ 0. The delivery line K + S = 50 never touches the polygon, so removing it changes nothing."
    >
      <WidthBox>
        {(width) => {
          const narrow = width < 480
          return (
            <>
              <Plane x={[0, 55]} y={[0, 40]} tickStep={5} axisLabels={['K kits', 'S shields']} label={DAVID_LABEL}>
                <Poly pts={DAVID_POLY} series="lib-c1" opacity={0.2} width={1.5} />
                <DavidLines narrow={narrow} />
                <CLine p={[20, 20]} d={[5, -3]} series="lib-c2" dash="6 5" width={1.75} />
                {corners.map((c) => (
                  <g key={c.text}>
                    <SDot at={c.p} series="lib-c1" r={4} />
                    <PlaneText at={c.p} offset={c.off} anchor={c.anchor} className="fill-ink text-[12px]">{c.text}</PlaneText>
                  </g>
                ))}
                <SDot at={[20, 20]} series="lib-c4" r={8} />
                <PlaneText at={[20, 20]} offset={[11, -5]} className="fill-ink text-[12px]">160</PlaneText>
              </Plane>
              <LegendList>
                <li>Corner labels are the profit 3K + 5S: (0, 0) → 0, (40, 0) → 120, (40, 6.67) → 153.33, (20, 20) → 160, (0, 30) → 150.</li>
                <LegendItem series="lib-c2">dashed: the profit level line 3K + 5S = 160, touching the polygon only at (20, 20)</LegendItem>
                <LegendItem series="lib-c3">dotted: delivery K + S = 50, entirely outside the polygon (redundant)</LegendItem>
              </LegendList>
            </>
          )
        }}
      </WidthBox>
    </Fig>
  )
}

/* ───────────────────────── i1-1 ───────────────────────── */

const STATUS_SERIES: Record<RowStatus, 'lib-c1' | 'lib-c2' | 'lib-c3'> = { slack: 'lib-c1', tight: 'lib-c2', violated: 'lib-c3' }
const STATUS_WORD: Record<RowStatus, string> = { slack: 'slack', tight: 'tight', violated: 'violated' }

function I11() {
  const [K, setK] = useState(DAVID_DEFAULT[0])
  const [S, setS] = useState(DAVID_DEFAULT[1])
  const st = useMemo(() => davidState(K, S), [K, S])
  const reset = () => {
    setK(DAVID_DEFAULT[0])
    setS(DAVID_DEFAULT[1])
  }
  return (
    <Fig
      id="i1-1"
      number="1.3"
      kind="Interactive"
      title="Try to beat 160 shekels: choose kits and shields and watch every constraint."
      note="Drag the point or use the sliders. Constraint rows turn orange when they are tight and red when violated. The best feasible plan has profit 160."
    >
      <WidthBox>
        {(width) => {
          const narrow = width < 480
          return (
            <Plane x={[0, 55]} y={[0, 40]} tickStep={5} axisLabels={['K kits', 'S shields']} label={`${DAVID_LABEL}. Current plan K = ${fmt(K, 1)}, S = ${fmt(S, 1)}: ${davidStatusText(st)}`}>
              <Poly pts={DAVID_POLY} series="lib-c1" opacity={0.2} width={1.5} />
              <DavidLines narrow={narrow} />
              <CLine p={[K, S]} d={[5, -3]} series="lib-c2" dash="6 5" width={1.75} />
              {st.feasible ? null : <CrossMark at={[K, S]} series="lib-c3" size={11} />}
              <DragPoint at={[K, S]} onChange={([k, s]) => (setK(k), setS(s))} label="Plan (K, S)" series={st.feasible ? 'lib-c4' : 'lib-c3'} snap={0.5} step={0.5} shiftFactor={10} />
            </Plane>
          )
        }}
      </WidthBox>
      <div className="mt-6">
        <ControlGrid max={2}>
          <StrictSliderField name="K" label="Kits K" value={K} min={0} max={DAVID_K_MAX} step={0.5} onChange={setK} format={(v) => fmtTrim(v, 1)} unit="kits" />
          <StrictSliderField name="S" label="Shields S" value={S} min={0} max={DAVID_S_MAX} step={0.5} onChange={setS} format={(v) => fmtTrim(v, 1)} unit="shields" />
        </ControlGrid>
      </div>
      <ButtonRow label="Plan actions">
        <ActionButton
          onClick={() => {
            setK(20)
            setS(20)
          }}
        >
          Go to optimum
        </ActionButton>
        <ResetButton onClick={reset} />
      </ButtonRow>
      <Lines>
        <p>
          Profit 3K + 5S = <strong>{fmt(st.profit, 1)}</strong> shekels. {davidStatusText(st)}.
        </p>
        <p>Gap to best known (160): {st.gap === null ? 'n/a' : fmt(st.gap, 1)}</p>
      </Lines>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[18rem] border-collapse text-sm">
          <caption className="sr-only">Constraints at the current plan: used, limit and slack</caption>
          <thead>
            <tr className="label-mono text-left text-ink-muted">
              <th scope="col" className="py-1 pr-2 font-normal">Constraint</th>
              <th scope="col" className="px-2 py-1 text-right font-normal">Used</th>
              <th scope="col" className="px-2 py-1 text-right font-normal">Limit</th>
              <th scope="col" className="px-2 py-1 text-right font-normal">Slack</th>
              <th scope="col" className="px-2 py-1 font-normal">State</th>
            </tr>
          </thead>
          <tbody>
            {st.rows.map((r, i) => (
              <tr key={DAVID[i].name} style={tint(STATUS_SERIES[r.status], 22)}>
                <th scope="row" className="py-1 pl-1 pr-2 text-left font-normal text-ink">{DAVID[i].name}</th>
                <td className="px-2 py-1 text-right font-mono tabular-nums">{fmt(r.used, 1)}</td>
                <td className="px-2 py-1 text-right font-mono tabular-nums">{fmt(r.limit, 1)}</td>
                <td className="px-2 py-1 text-right font-mono tabular-nums">{fmt(r.slack, 1)}</td>
                <td className="px-2 py-1 text-ink-muted">{STATUS_WORD[r.status]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Fig>
  )
}

/* ───────────────────────── f1-3 ───────────────────────── */

const MON_BORDER = '2px solid var(--lib-c2)'

function F13() {
  const cell = 'px-1 py-1 text-center font-mono text-[12px] tabular-nums'
  const monStyle = (extra: { top?: boolean; bottom?: boolean } = {}) => ({
    borderLeft: MON_BORDER,
    borderRight: MON_BORDER,
    ...(extra.top ? { borderTop: MON_BORDER } : {}),
    ...(extra.bottom ? { borderBottom: MON_BORDER } : {}),
  })
  return (
    <Fig
      id="f1-3"
      number="1.4"
      title="Seven five-day shifts covering the week: each column of the grid is one demand constraint."
      note="Row j is the shift that starts on day j and works five days in a row, wrapping from Sunday to Monday. Reading down a column lists the shifts that cover that day. The coverage row shows the optimal plan using 67/3 workers."
    >
      <div className="overflow-x-auto">
        <table className="w-full min-w-[19rem] border-separate border-spacing-[2px] text-sm" aria-label="Shift coverage grid: rows are shifts x1 to x7, columns are days Monday to Sunday">
          <thead>
            <tr>
              <th scope="col" className="text-left font-normal text-ink-muted"><span className="sr-only">Shift</span></th>
              {DAYS.map((d, t) => (
                <th key={d} scope="col" className={`${cell} font-semibold text-ink`} style={t === 0 ? monStyle({ top: true }) : undefined}>{d}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: 7 }, (_, j0) => (
              <tr key={j0}>
                <th scope="row" className="pr-2 text-left font-mono text-[12px] font-normal text-ink">x{j0 + 1} <span className="text-ink-muted">({DAYS[j0]})</span></th>
                {DAYS.map((d, t) => {
                  const on = shiftCovers(j0 + 1, t + 1)
                  return (
                    <td key={d} className={cell} style={{ ...(on ? tint('lib-c1', 55) : { background: 'color-mix(in srgb, var(--color-ink-muted) 10%, transparent)' }), ...(t === 0 ? monStyle() : {}) }}>
                      {on ? <span aria-label="works">1</span> : <span className="text-[11px] text-ink-muted" aria-label="off">off</span>}
                    </td>
                  )
                })}
              </tr>
            ))}
            <tr>
              <th scope="row" className="pr-2 pt-1 text-left font-mono text-[12px] font-normal text-ink-muted">demand ≥</th>
              {DEMAND.map((v, t) => (
                <td key={t} className={`${cell} font-semibold`} style={t === 0 ? monStyle() : undefined}>{v}</td>
              ))}
            </tr>
            <tr>
              <th scope="row" className="pr-2 text-left font-mono text-[12px] font-normal text-ink-muted">coverage</th>
              {DAYS.map((d, t) => {
                const thirds = coverageThirds(t + 1)
                const tight = thirds === DEMAND[t] * 3
                return (
                  <td key={d} className={cell} style={{ ...tint(tight ? 'lib-c2' : 'lib-c1', tight ? 45 : 35), ...(t === 0 ? monStyle({ bottom: true }) : {}) }}>
                    <span className="block">{thirdsText(thirds)}</span>
                    {thirds % 3 !== 0 ? <span className="block text-[11px] text-ink-muted">{fmt(thirds / 3, 2)}</span> : null}
                  </td>
                )
              })}
            </tr>
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm text-ink" style={{ borderLeft: MON_BORDER, paddingLeft: '0.5rem' }}>
        Mon: x1 + x4 + x5 + x6 + x7 ≥ 17
      </p>
      <LegendList>
        <LegendItem series="lib-c1">filled cell: the shift works that day; “off” marks the two days off of each shift</LegendItem>
        <LegendItem series="lib-c2">coverage equals demand: Mon, Wed, Thu, Sat, Sun (tight)</LegendItem>
        <LegendItem series="lib-c1">coverage above demand: Tue 44/3 ≈ 14.67 against 13, Fri 19 against 14 (slack)</LegendItem>
        <li>Optimal plan x = (19/3, 5, 1/3, 22/3, 0, 10/3, 0): total {SHIFT_PLAN_THIRDS.reduce<number>((a, b) => a + b, 0)}/3 = 67/3 workers. Each column and each row has exactly five filled cells.</li>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f1-4 ───────────────────────── */

function ChordPanel({ title, verdict, children, x, y, label }: { title: string; verdict: string; children: ReactNode; x: [number, number]; y: [number, number]; label: string }) {
  return (
    <Panel title={title} footer={<span className="font-semibold text-ink">{verdict}</span>}>
      <Plane x={x} y={y} equal={false} aspect={0.8} label={label}>
        {children}
      </Plane>
    </Panel>
  )
}

function F14() {
  return (
    <Fig
      id="f1-4"
      number="1.5"
      title="Chords of three functions: a convex curve, a non-convex curve and the maximum of three lines."
      note="In each panel the straight segment is a chord joining two points of the curve. The convexity inequality compares the height of the curve with the height of the chord at the same position."
    >
      <PanelGrid cols={3}>
        <ChordPanel title="f(x) = x²" verdict="convex" x={[-1, 6]} y={[0, 36]} label="Graph of x squared on −1 to 6 with the chord from (1, 1) to (5, 25); at x = 3 the curve is at 9 and the chord at 13, so the curve is below the chord">
          <FnPlot f={(x) => x * x} series="lib-c1" />
          <PolyLine pts={[[1, 1], [5, 25]]} series="lib-c2" width={2.25} />
          <SDot at={[3, 9]} series="lib-c4" r={5} />
          <SDot at={[3, 13]} series="lib-c3" r={5} />
          <PlaneText at={[3, 9]} anchor="start" offset={[9, 14]} className="fill-ink text-[12px]">9</PlaneText>
          <PlaneText at={[3, 13]} anchor="end" offset={[-9, -6]} className="fill-ink text-[12px]">13</PlaneText>
        </ChordPanel>
        <ChordPanel title="g(x) = x³" verdict="not convex" x={[-3, 3]} y={[-27, 27]} label="Graph of x cubed on −3 to 3 with the chord from (−2, −8) to (0, 0); at x = −1 the curve is at −1 and the chord at −4, so the curve is above the chord">
          <FnPlot f={(x) => x * x * x} series="lib-c1" />
          <PolyLine pts={[[-2, -8], [0, 0]]} series="lib-c2" width={2.25} />
          <SDot at={[-1, -1]} series="lib-c4" r={5} />
          <SDot at={[-1, -4]} series="lib-c3" r={5} />
          <PlaneText at={[-1, -1]} anchor="end" offset={[-9, -6]} className="fill-ink text-[12px]">−1</PlaneText>
          <PlaneText at={[-1, -4]} anchor="start" offset={[9, 16]} className="fill-ink text-[12px]">−4</PlaneText>
        </ChordPanel>
        <ChordPanel title="k(x) = max{x, 2x − 3, 5 − x}" verdict="convex" x={[0, 6]} y={[0, 8]} label="The maximum of the three lines x, 2x − 3 and 5 − x on 0 to 6 with the chord from (1, 4) to (5, 7); at x = 3 the curve is at 3 and the chord at 5.5, so the curve stays below the chord">
          <CLine p={[0, 0]} d={[1, 1]} dash="2 3" width={1.25} opacity={0.6} />
          <CLine p={[0, -3]} d={[1, 2]} dash="2 3" width={1.25} opacity={0.6} />
          <CLine p={[0, 5]} d={[1, -1]} dash="2 3" width={1.25} opacity={0.6} />
          <FnPlot f={F14_MAX3} series="lib-c1" width={3.5} />
          <PolyLine pts={[[1, 4], [5, 7]]} series="lib-c2" width={2.25} />
          <SDot at={[3, 3]} series="lib-c4" r={5} />
          <SDot at={[3, 5.5]} series="lib-c3" r={5} />
          <PlaneText at={[3, 3]} anchor="start" offset={[9, 16]} className="fill-ink text-[12px]">3</PlaneText>
          <PlaneText at={[3, 5.5]} anchor="end" offset={[-9, -6]} className="fill-ink text-[12px]">5.5</PlaneText>
        </ChordPanel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">curve</LegendItem>
        <LegendItem series="lib-c2">chord</LegendItem>
        <LegendItem series="lib-c4">curve value at the midpoint</LegendItem>
        <LegendItem series="lib-c3">chord value at the midpoint</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i1-2 ───────────────────────── */

function yRange(fnIdx: number): [number, number] {
  const fn = CHORD_FNS[fnIdx]
  let lo = Infinity
  let hi = -Infinity
  for (let i = 0; i <= 200; i++) {
    const v = fn.f(fn.lo + ((fn.hi - fn.lo) * i) / 200)
    lo = Math.min(lo, v)
    hi = Math.max(hi, v)
  }
  const m = (hi - lo) * 0.1 || 1
  return [lo - m, hi + m]
}

function I12() {
  const [fid, setFid] = useState('1')
  const fn = CHORD_FNS[Number(fid) - 1]
  const [x, setX] = useState(fn.x0)
  const [y, setY] = useState(fn.y0)
  const [lambda, setLambda] = useState(CHORD_LAMBDA_DEFAULT)
  const res = useMemo(() => chordTest(fn, x, y, lambda), [fn, x, y, lambda])
  const yr = useMemo(() => yRange(Number(fid) - 1), [fid])
  const pick = (v: string) => {
    const f = CHORD_FNS[Number(v) - 1]
    setFid(v)
    setX(f.x0)
    setY(f.y0)
  }
  const reset = () => {
    pick('1')
    setLambda(CHORD_LAMBDA_DEFAULT)
  }
  const fx = fn.f(x)
  const fy = fn.f(y)
  return (
    <Fig
      id="i1-2"
      number="1.6"
      kind="Interactive"
      title="Test the chord inequality yourself."
      note="Move the two points and lambda. The vertical segment compares the curve with the chord at w. A single failure of the inequality is enough to show that a function is not convex, but passing for chosen points proves nothing."
    >
      <Plane x={[fn.lo, fn.hi]} y={yr} equal={false} aspect={0.55} label={`Graph of ${fn.label} with the chord from (${fmt(x, 1)}, ${fmt(fx, 2)}) to (${fmt(y, 1)}, ${fmt(fy, 2)}); at w = ${fmt(res.w, 4)} the curve is at ${fmt(res.fw, 4)} and the chord at ${fmt(res.chord, 4)}`}>
        <FnPlot f={fn.f} series="lib-c1" samples={400} />
        <PolyLine pts={[[x, fx], [y, fy]]} series="lib-c2" width={2.25} />
        <PolyLine pts={[[res.w, res.fw], [res.w, res.chord]]} series="lib-c3" width={3} />
        <SDot at={[x, fx]} series="lib-c1" r={5} />
        <SDot at={[y, fy]} series="lib-c1" r={5} />
        <SDot at={[res.w, res.fw]} series="lib-c4" r={5} />
        <SDot at={[res.w, res.chord]} series="lib-c3" r={5} />
      </Plane>
      <div className="mt-6 space-y-6">
        <SelectField label="Function" value={fid} onChange={pick} options={CHORD_FNS.map((f) => ({ value: String(f.id), label: f.label }))} />
        <ControlGrid max={3}>
          <StrictSliderField key={`x${fid}`} name="x" label="x" value={x} min={fn.lo} max={fn.hi} step={0.1} onChange={setX} format={(v) => fmtTrim(v, 1)} />
          <StrictSliderField key={`y${fid}`} name="y" label="y" value={y} min={fn.lo} max={fn.hi} step={0.1} onChange={setY} format={(v) => fmtTrim(v, 1)} />
          <StrictSliderField name="lambda" label="lambda" value={lambda} min={0} max={1} step={0.05} onChange={setLambda} format={(v) => fmtTrim(v, 2)} />
        </ControlGrid>
      </div>
      <ButtonRow label="Actions">
        <ResetButton onClick={reset} />
      </ButtonRow>
      <Lines>
        <p>w = λx + (1 − λ)y = <strong>{fmt(res.w, 4)}</strong></p>
        <p>f(w) = <strong>{fmt(res.fw, 4)}</strong>, chord height λf(x) + (1 − λ)f(y) = <strong>{fmt(res.chord, 4)}</strong></p>
        <p className="font-semibold">{res.holds ? 'inequality holds' : 'inequality FAILS: f is not convex'}</p>
        {res.coincide ? <p>x and y are equal: the inequality is an equality</p> : null}
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f1-5 ───────────────────────── */

type Kind = 'label' | 'head' | 'change' | 'target' | 'total' | 'data' | 'sym'

function F15() {
  const totals = dietTotals()
  const rows: Record<number, Record<string, { t: string; k: Kind }>> = {
    1: { A: { t: 'DECISION VARIABLES', k: 'label' } },
    2: { A: { t: '', k: 'head' }, B: { t: DIET_NAMES[0], k: 'head' }, C: { t: DIET_NAMES[1], k: 'head' }, D: { t: DIET_NAMES[2], k: 'head' }, E: { t: DIET_NAMES[3], k: 'head' } },
    3: { A: { t: 'Servings', k: 'label' }, ...Object.fromEntries(DIET_TRIAL.map((v, i) => ['BCDE'[i], { t: String(v), k: 'change' as Kind }])) },
    5: { A: { t: 'OBJECTIVE', k: 'label' } },
    8: { A: { t: 'Cost (cents)', k: 'label' }, ...Object.fromEntries(DIET_COST.map((v, i) => ['BCDE'[i], { t: String(v), k: 'data' as Kind }])) },
    10: { A: { t: 'Total cost', k: 'label' }, B: { t: String(dietCost()), k: 'target' } },
    12: { A: { t: 'CONSTRAINTS', k: 'label' } },
    13: { F: { t: 'Total', k: 'head' }, H: { t: 'Required', k: 'head' } },
  }
  DIET_NUTRIENTS.forEach((n, i) => {
    rows[14 + i] = {
      A: { t: n.name, k: 'label' },
      ...Object.fromEntries(n.per.map((v, j) => ['BCDE'[j], { t: String(v), k: 'data' as Kind }])),
      F: { t: String(totals[i]), k: 'total' },
      G: { t: '≥', k: 'sym' },
      H: { t: String(n.need), k: 'data' },
    }
  })
  const style = (k: Kind) => {
    if (k === 'change') return tint('lib-c1', 45)
    if (k === 'target') return tint('lib-c4', 45)
    if (k === 'total') return tint('lib-c2', 40)
    if (k === 'data') return { background: 'color-mix(in srgb, var(--color-ink-muted) 12%, transparent)' }
    return undefined
  }
  const cols = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']
  return (
    <Fig
      id="f1-5"
      number="1.7"
      synthesis
      title="A diet LP laid out in a spreadsheet: changing cells, target cell and constraint cells."
      note="The highlighted row 3 holds the decision variables Solver may change; B10 is the objective; F14:F17 are constraint totals compared with the required amounts in H14:H17. The trial plan shown is feasible and costs 410 cents."
    >
      <div className="@container">
        <div className="grid grid-cols-1 gap-6 @min-[44rem]:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[20rem] border-collapse font-mono text-[12px]" aria-label="Spreadsheet with columns A to H and rows 1 to 17: decision variables in row 3, objective in B10, constraints in rows 14 to 17">
              <thead>
                <tr>
                  <th scope="col" className="w-6 border border-line bg-paper px-1 py-0.5 text-ink-muted"><span className="sr-only">Row</span></th>
                  {cols.map((c) => (
                    <th key={c} scope="col" className="border border-line px-1 py-0.5 font-normal text-ink-muted">{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {Array.from({ length: 17 }, (_, i) => i + 1).map((r) => (
                  <tr key={r}>
                    <th scope="row" className="border border-line px-1 py-0.5 text-right font-normal text-ink-muted">{r}</th>
                    {cols.map((c) => {
                      const cell = rows[r]?.[c]
                      return (
                        <td key={c} className={`border border-line px-1 py-0.5 ${cell?.k === 'label' || cell?.k === 'head' ? 'whitespace-nowrap font-semibold text-ink' : 'text-right text-ink'} ${cell?.k === 'sym' ? 'text-center' : ''}`} style={cell ? style(cell.k) : undefined}>
                          {cell?.t ?? ''}
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="min-w-0 text-sm leading-relaxed text-ink">
            <p className="label-mono mb-2 text-ink-muted">Solver fields</p>
            <ul className="space-y-2">
              <li className="flex items-baseline gap-2"><span aria-hidden="true" className="inline-block h-2.5 w-2.5 shrink-0 rounded-[2px]" style={{ background: 'var(--lib-c4)' }} />Set Objective: <span className="font-mono">B10</span></li>
              <li>To: Min</li>
              <li className="flex items-baseline gap-2"><span aria-hidden="true" className="inline-block h-2.5 w-2.5 shrink-0 rounded-[2px]" style={{ background: 'var(--lib-c1)' }} />By Changing Variable Cells: <span className="font-mono">B3:E3</span></li>
              <li className="flex items-baseline gap-2"><span aria-hidden="true" className="inline-block h-2.5 w-2.5 shrink-0 rounded-[2px]" style={{ background: 'var(--lib-c2)' }} />Subject to: <span className="font-mono">F14:F17 &gt;= H14:H17</span></li>
              <li>Make Unconstrained Variables Non-Negative: ticked</li>
              <li>Method: Simplex LP</li>
            </ul>
            <p className="label-mono mb-2 mt-5 text-ink-muted">Formulas</p>
            <ul className="space-y-1 font-mono text-[12px]">
              <li>B10 = SUMPRODUCT(B3:E3, B8:E8) → {dietCost()}</li>
              <li>F14 = SUMPRODUCT($B$3:$E$3, B14:E14) → {totals[0]}</li>
              <li className="text-ink-muted">copied down: F15:F17 → {totals.slice(1).join(', ')}</li>
            </ul>
          </div>
        </div>
      </div>
      <LegendList>
        <LegendItem series="lib-c1">changing cells B3:E3 (trial servings 2, 1, 1, 1)</LegendItem>
        <LegendItem series="lib-c4">target cell B10</LegendItem>
        <LegendItem series="lib-c2">constraint totals F14:F17</LegendItem>
      </LegendList>
    </Fig>
  )
}

export function Ch01Visual({ id }: { id: string }) {
  switch (id) {
    case 'f1-1':
      return <F11 />
    case 'f1-2':
      return <F12 />
    case 'i1-1':
      return <I11 />
    case 'f1-3':
      return <F13 />
    case 'f1-4':
      return <F14 />
    case 'i1-2':
      return <I12 />
    case 'f1-5':
      return <F15 />
    default:
      return null
  }
}
