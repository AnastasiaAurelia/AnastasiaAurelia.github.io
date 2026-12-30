import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, niceTicks } from '@/components/long-form/chart-kit'
import { ChartPlot } from '@/components/library/prob-kit'
import { ButtonRow, LegendItem, StrictSliderField, fmt } from '@/components/library/viz-kit'
import { LineKey } from '../uc11/labels'
import { ChartMarker, ClipBox, Fig, HRule, Lbl, Lines, OnOff, Panel, PanelGrid, RectArea, SBar, Seg, Trace, VRule } from './shared'
import { TreeGrid, type Pos, type TreeEdgeSpec, type TreeNodeSpec } from './tree-grid'
import {
  AAA_POINTS,
  CRASH_D,
  HOUSE_DOWN,
  HOUSE_PRICE,
  TRANCHES,
  defaultNeeded,
  equilibrium2,
  fallWaterfall,
  housingLeverage,
  leverageSummary,
  pivotalRevision,
  priceCurve,
  reachable,
  solveCrash,
} from './math-ch11'

type Pt = [number, number]
const f4 = (v: number): string => fmt(v, 4)

/* ───────────────────────── f11-1 ───────────────────────── */

const SEV: number[] = Array.from({ length: 91 }, (_, i) => Math.round((0.1 + i * 0.01) * 100) / 100)
const curveFor = (a: number): Pt[] => SEV.filter((s) => reachable(a, s)).map((s) => [s, defaultNeeded(a, s)])

function F111Fig() {
  const aaa = curveFor(0.19)
  return (
    <Fig
      id="f11-1"
      number="11.1"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="How many borrowers must default before the triple-A bond loses money depends on how little a foreclosed house sells for."
      note="Each curve shows, for a tranche, the fraction of loans that must default before it starts to lose money. As severity rises the same tranche needs far fewer defaults to be hit. Tranche sizes are the chapter's own example, not the lecture's."
    >
      <ChartPlot
        x={[0.1, 1]}
        y={[0, 1.08]}
        xTicks={(w) => (w < 420 ? [0.1, 0.25, 0.5, 0.75, 1] : [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1])}
        yTicks={[0, 0.2, 0.4, 0.6, 0.8, 1]}
        xFormat={(v) => fmt(v, 2)}
        yFormat={(v) => fmt(v, 1)}
        xLabel="severity s (fraction of a defaulted loan lost)"
        yLabel="default fraction f needed"
        label="Default fraction f needed to reach a tranche against severity s from 0.10 to 1.00, from pool loss f times s equal to the tranche's attachment point. Three curves f = a / s: a = 0.05 (BBB first loss), a = 0.09 (BBB wiped out), a = 0.19 (AAA first loss; below s = 0.19 the AAA cannot be reached and f is shown at 1). On the AAA curve: at severity 0.20 a default fraction of 0.95 is needed, at 0.50 it is 0.38, at 0.75 it is 0.2533. A shaded band between severity 0.20 and 0.75 marks assumed against realised recovery."
        height={(w) => Math.min(440, Math.max(320, w * 0.72))}
      >
        {(c) => (
          <g>
            <RectArea c={c} x0={0.2} y0={0} x1={0.75} y1={1.08} series="muted" opacity={0.12} />
            <Lbl c={c} at={[0.475, 1.08]} anchor="middle" dy={16} size={11}>assumed vs. realised recovery</Lbl>
            <VRule c={c} x={0.2} y0={0} y1={1.08} series="muted" dotted />
            <VRule c={c} x={0.75} y0={0} y1={1.08} series="muted" dotted />
            <Lbl c={c} at={[0.2, 0]} dx={4} dy={-6} size={11}>s = 0.20</Lbl>
            <Lbl c={c} at={[0.75, 0]} dx={4} dy={-6} size={11}>s = 0.75</Lbl>
            <Trace pts={curveFor(0.05)} c={c} series="lib-c1" width={2.5} />
            <Trace pts={curveFor(0.09)} c={c} series="lib-c2" width={2.5} />
            <Trace pts={[[0.1, 1], [0.19, 1]]} c={c} series="lib-c3" width={2.5} dashed />
            <Trace pts={aaa} c={c} series="lib-c3" width={3} />
            <Lbl c={c} at={[0.1, 1]} dx={2} dy={-8} series="lib-c3" size={11}>cannot reach AAA</Lbl>
            {AAA_POINTS.map(([s, f]) => (
              <g key={s}>
                <ChartMarker c={c} at={[s, f]} series="lib-c3" size={5} title={`AAA: s = ${fmt(s, 2)}, f = ${fmt(f, 4)}`} />
                <Lbl c={c} at={[s, f]} dx={10} dy={-9} series="lib-c3" size={12}>{`(${fmt(s, 2)}, ${s === 0.75 ? fmt(f, 4) : fmt(f, 2)})`}</Lbl>
              </g>
            ))}
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
        <LineKey series="lib-c1">BBB first loss, a = 0.05</LineKey>
        <LineKey series="lib-c2">BBB wiped out, a = 0.09</LineKey>
        <LineKey series="lib-c3">AAA first loss, a = 0.19</LineKey>
      </ul>
      <p className="mt-2 text-sm leading-snug text-ink-muted">
        Dotted lines: s = 0.20, houses sell at 80 percent of the loan; s = 0.75, recovery of one quarter, reported for 2009. Tranches by share of principal, bottom to top: {TRANCHES.map((t) => `${t.name} ${fmt((t.to - t.from) * 100, 0)}%`).join(', ')}.
      </p>
    </Fig>
  )
}

/* ───────────────────────── f11-2 and i11-1: marginal buyer ───────────────────────── */

function BuyerChart({ d, L, full }: { d: number; L: number; full?: boolean }) {
  const e = leverageSummary(d, L)
  const e0 = equilibrium2(d, 0)
  const noBorrow = L < 1e-9
  const vAt = (h: number): number => d + (1 - d) * h
  return (
    <ChartPlot
      x={[0, 1]}
      y={[0, 1.08]}
      xTicks={(w) => (w < 400 ? [0, 0.5, 1] : [0, 0.2, 0.4, 0.6, 0.8, 1])}
      yTicks={[0, 0.2, 0.4, 0.6, 0.8, 1]}
      xFormat={(v) => fmt(v, 1)}
      yFormat={(v) => fmt(v, 1)}
      xLabel="agent belief h"
      yLabel="value of Y"
      label={`Valuation line v(h) = ${fmt(d, 2)} + ${fmt(1 - d, 2)} h for agents h from 0 to 1. ${noBorrow ? `With no borrowing the marginal buyer is a = ${f4(e.a)} and the price p = ${f4(e.p)}.` : `With borrowing limit ${fmt(L, 3)} the marginal buyer is a = ${f4(e.a)} and the price p = ${f4(e.p)}; without borrowing a = ${f4(e0.a)} and p = ${f4(e0.p)} (dashed). Buyers' spending power: own gold ${f4(e.spendOwn)} plus loan ${fmt(L, 3)} equals ${f4(e.spending)}, which equals p times a.`} Agents above a buy; agents below a sell and lend.`}
      height={(w) => Math.min(440, Math.max(320, w * 0.76))}
    >
      {(c) => (
        <g>
          <RectArea c={c} x0={0} y0={0} x1={e.a} y1={1.08} series="muted" opacity={0.1} />
          <RectArea c={c} x0={e.a} y0={0} x1={1} y1={1.08} series="lib-c3" opacity={0.14} />
          {!noBorrow ? (
            <>
              <HRule c={c} y={e0.p} series="lib-c2" />
              <VRule c={c} x={e0.a} y0={0} y1={e0.p} series="lib-c2" dotted />
              <ChartMarker c={c} at={[e0.a, e0.p]} series="lib-c2" shape="ring" size={4.5} title={`no borrowing: a = ${f4(e0.a)}, p = ${f4(e0.p)}`} />
            </>
          ) : null}
          <Trace pts={[[0, vAt(0)], [1, vAt(1)]]} c={c} series="lib-c1" width={2.75} />
          <HRule c={c} y={e.p} series="lib-ink" dashed={false} width={1.75} />
          <VRule c={c} x={e.a} y0={0} y1={e.p} series="lib-ink" dotted />
          <ChartMarker c={c} at={[e.a, e.p]} series="lib-ink" size={5} title={`a = ${f4(e.a)}, p = ${f4(e.p)}`} />
          <Lbl c={c} at={[0, e.p]} dx={6} dy={-7} size={12}>{noBorrow ? `p = ${f4(e.p)} (no borrowing)` : `p = ${f4(e.p)} (with borrowing)`}</Lbl>
          {!noBorrow ? <Lbl c={c} at={[0, e0.p]} dx={6} dy={17} series="lib-c2" size={12}>{`p = ${f4(e0.p)} (no borrowing)`}</Lbl> : null}
          {!noBorrow ? <Lbl c={c} at={[e0.a, 0]} dx={-4} dy={-6} anchor="end" series="lib-c2" size={11}>{`a = ${f4(e0.a)}`}</Lbl> : null}
          <Lbl c={c} at={[e.a, 0]} dx={4} dy={-6} size={11}>{`a = ${f4(e.a)}`}</Lbl>
          {full ? (
            <>
              <Lbl c={c} at={[0, vAt(0)]} dx={6} dy={-8} series="lib-c1" size={11}>most pessimistic: {fmt(d, 1)}</Lbl>
              <Lbl c={c} at={[1, 1]} dx={-4} dy={-8} anchor="end" series="lib-c1" size={11}>most optimistic: 1</Lbl>
              <path d={`M${c.sx(e.a)},${c.sy(0.42) - 4} V${c.sy(0.42)} H${c.sx(1)} V${c.sy(0.42) - 4}`} className="fill-none" style={{ stroke: 'var(--lib-c3)' }} strokeWidth={2} />
              <Lbl c={c} at={[(e.a + 1) / 2, 0.42]} anchor="middle" dy={17} series="lib-c3" size={11}>{`own gold 1 − a = ${f4(e.spendOwn)}`}</Lbl>
              <Lbl c={c} at={[(e.a + 1) / 2, 0.42]} anchor="middle" dy={31} series="lib-c3" size={11}>{`+ loan L = ${fmt(L, 1)}`}</Lbl>
              <Lbl c={c} at={[(e.a + 1) / 2, 0.42]} anchor="middle" dy={45} series="lib-c3" size={11}>{`= ${f4(e.spending)} = p × a`}</Lbl>
            </>
          ) : null}
        </g>
      )}
    </ChartPlot>
  )
}

function F112Fig() {
  return (
    <Fig
      id="f11-2"
      number="11.2"
      title="The marginal buyer sits where valuation meets the price, and leverage moves him upward."
      note="Each agent h values the asset at 0.2 + 0.8h. Agents above a buy, those below sell. Borrowing raises the money the buyers can spend, so fewer buyers are needed and the marginal buyer moves right and up."
    >
      <BuyerChart d={0.2} L={0.2} full />
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
        <LineKey series="lib-c1">valuation v(h) = 0.2 + 0.8h</LineKey>
        <LineKey series="lib-ink">price with borrowing (L = 0.2)</LineKey>
        <LineKey series="lib-c2">price with no borrowing</LineKey>
        <LegendItem series="lib-c3">buyers, h above a</LegendItem>
        <li className="flex items-baseline gap-2">
          <span aria-hidden="true" className="inline-block h-2.5 w-3 shrink-0 rounded-[2px] border border-ink-muted bg-line" />
          <span>sellers and lenders, h below a</span>
        </li>
      </ul>
    </Fig>
  )
}

interface LevState {
  L: number
  d: number
  capped: boolean
}
const LEV_DEFAULTS: LevState = { L: 0.2, d: 0.2, capped: false }

function I111Fig() {
  const [s, setS] = useState<LevState>(LEV_DEFAULTS)
  const e = useMemo(() => leverageSummary(s.d, s.L), [s.d, s.L])
  const curve = useMemo(() => priceCurve(s.d), [s.d])
  const noBorrow = s.L < 1e-9
  const pLo = curve[0][1]
  const pHi = curve[curve.length - 1][1]
  const span = Math.max(pHi - pLo, 0.02)
  const yLo = Math.max(0, pLo - span * 0.12)
  const yHi = pHi + span * 0.12
  const yTicks = niceTicks(yLo, yHi, 5).filter((v) => v >= yLo - 1e-9 && v <= yHi + 1e-9)
  const xTicks = niceTicks(0, s.d, 4).filter((v) => v <= s.d + 1e-9)
  return (
    <Fig
      id="i11-1"
      number="11.3"
      kind="Interactive"
      title="Change how much can be borrowed and watch the price of the same asset move."
      note="Same asset, same beliefs. Only the amount lenders allow against collateral changes. The dashed line is the no-borrowing equilibrium. The marginal buyer a and the price rise with L."
    >
      <PanelGrid>
        <Panel title="Marginal buyer and price">
          <BuyerChart d={s.d} L={s.L} />
        </Panel>
        <Panel title="Price against the borrowing limit">
          <ChartPlot
            x={[0, s.d]}
            y={[yLo, yHi]}
            xTicks={xTicks}
            yTicks={yTicks}
            xFormat={(v) => fmt(v, v < 0.1 ? 3 : 2)}
            yFormat={(v) => fmt(v, 3)}
            xLabel="borrowing limit L"
            yLabel="price p"
            label={`Price p against the borrowing limit L from 0 to ${fmt(s.d, 2)} for bad-state payoff ${fmt(s.d, 2)}. The price rises from ${f4(pLo)} at L = 0 to ${f4(pHi)} at L = ${fmt(s.d, 2)}. At the chosen L = ${fmt(s.L, 3)} it is ${f4(e.p)}.`}
            height={(w) => Math.min(440, Math.max(320, w * 0.76))}
          >
            {(c) => (
              <g>
                <ClipBox c={c}>
                  <Trace pts={curve} c={c} series="lib-c1" width={2.75} />
                </ClipBox>
                <VRule c={c} x={s.L} y0={yLo} y1={e.p} series="muted" dotted />
                <HRule c={c} y={e.p} x0={0} x1={s.L} series="muted" dotted />
                <ChartMarker c={c} at={[s.L, e.p]} series="lib-c3" size={6} title={`L = ${fmt(s.L, 3)}, p = ${f4(e.p)}`} />
                <Lbl c={c} at={[s.L, e.p]} dx={s.L > s.d * 0.6 ? -10 : 10} dy={s.L > s.d * 0.6 ? 18 : -10} anchor={s.L > s.d * 0.6 ? 'end' : 'start'} series="lib-c3" size={12}>{`p = ${f4(e.p)}`}</Lbl>
              </g>
            )}
          </ChartPlot>
        </Panel>
      </PanelGrid>
      <div className="mt-4">
        <ControlGrid max={2}>
          <StrictSliderField name="L" label="Borrowing limit L" value={s.L} min={0} max={s.d} step={0.005} unit="gold per Y" onChange={(v) => setS((q) => ({ ...q, L: v, capped: false }))} format={(v) => fmt(v, 3)} hint={`L runs from 0 to the worst-case value d = ${fmt(s.d, 2)}.`} />
          <StrictSliderField
            name="d"
            label="Bad-state payoff d"
            value={s.d}
            min={0.05}
            max={0.6}
            step={0.01}
            onChange={(v) => setS((q) => ({ ...q, d: v, L: Math.min(q.L, v), capped: q.L > v + 1e-9 }))}
            format={(v) => fmt(v, 2)}
          />
        </ControlGrid>
        {s.capped ? (
          <p role="status" className="mt-3 rounded-sm border border-line-strong px-3 py-2 text-sm text-ink">L cannot exceed d: only riskless loans are traded.</p>
        ) : null}
        <ButtonRow label="Reset">
          <ResetButton onClick={() => setS(LEV_DEFAULTS)} />
        </ButtonRow>
      </div>
      <StatGrid cols={3}>
        <Stat label="Marginal buyer a" value={f4(e.a)} />
        <Stat label="Price p" value={f4(e.p)} emphasis />
        <Stat label="Price with no borrowing, p at L = 0" value={f4(e.p0)} />
        <Stat label="Gain from borrowing, p / p(L = 0) − 1" value={`${fmt(100 * e.gain, 1)}%`} />
        <Stat label="Leverage p / (p − L)" value={noBorrow ? '1.000 (no borrowing)' : fmt(e.leverage, 3)} />
        <Stat label="Share of the population that buys, 1 − a" value={`${fmt(100 * e.buyers, 1)}%`} />
      </StatGrid>
      <Lines>
        <p>
          Buyers' spending (1 − a) + L = {f4(e.spending)}; p × a = {f4(e.priceTimesA)}. The two are equal.
        </p>
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f11-3 ───────────────────────── */

const CRASH = solveCrash(CRASH_D)!
const PIVOT = pivotalRevision(0.87, CRASH_D)

function F113Fig() {
  const e = CRASH
  const nodes: TreeNodeSpec[] = [
    {
      id: '0',
      col: 0,
      row: 1.5,
      h: 184,
      series: 'lib-c1',
      group: 'Node 0',
      children: (
        <div className="space-y-0.5 leading-[1.35]">
          <p className="font-semibold">node 0</p>
          <p>price p0 = {f4(e.p0)}</p>
          <p>loan = p_D = {f4(e.pD)} (interest-free, one period)</p>
          <p>buyers h above b = {f4(e.b)} ({fmt(100 * e.wipedOut, 1)}% of the population)</p>
          <p>leverage {fmt(e.leverage0, 2)}</p>
        </div>
      ),
    },
    {
      id: 'U',
      col: 1,
      row: 0,
      h: 74,
      series: 'lib-c1',
      group: 'Node U (after Up)',
      reached: 'Up, probability h',
      children: (
        <div className="space-y-0.5 leading-[1.35]">
          <p className="font-semibold">node U</p>
          <p>price 1, loan 1</p>
        </div>
      ),
    },
    {
      id: 'D',
      col: 1,
      row: 3,
      h: 216,
      series: 'lib-c2',
      group: 'Node D (after Down)',
      reached: 'Down, probability 1 − h',
      children: (
        <div className="space-y-0.5 leading-[1.35]">
          <p className="font-semibold">node D</p>
          <p>price p_D = {f4(e.pD)}</p>
          <p>loan d = {fmt(CRASH_D, 1)}</p>
          <p>marginal buyer c = {f4(e.c)}</p>
          <p>leverage {fmt(e.leverageD, 2)}</p>
          <p className="mt-1 rounded-sm border px-1.5 py-1" style={{ borderColor: 'var(--lib-c2)', background: 'color-mix(in srgb, var(--lib-c2) 28%, var(--color-paper))' }}>
            optimists above b wiped out (equity zero)
          </p>
        </div>
      ),
    },
    { id: 'DU', col: 2, row: 2, h: 56, series: 'lib-c2', group: 'Terminal', reached: 'After D, Up', children: <p className="font-semibold">Y pays 1</p> },
    { id: 'DD', col: 2, row: 4, h: 56, series: 'lib-c2', group: 'Terminal', reached: 'After D, Down', children: <p className="font-semibold">Y pays {fmt(CRASH_D, 1)}</p> },
  ]
  const edges: TreeEdgeSpec[] = [
    { from: '0', to: 'U', series: 'lib-c1', label: <>Up, prob h</>, side: 'above' },
    { from: '0', to: 'D', series: 'lib-c2', label: <>Down, prob 1 − h</>, side: 'above' },
    { from: 'D', to: 'DU', series: 'lib-c2', label: <>Up, prob h</>, side: 'above' },
    { from: 'D', to: 'DD', series: 'lib-c2', label: <>Down, prob 1 − h</>, side: 'below' },
  ]
  const fallArrow = (pos: (id: string) => Pos) => {
    const a = pos('0')
    const b = pos('D')
    const x1 = a.cx + a.w / 2 - 6
    const y1 = a.cy + a.h / 2 + 12
    const x2 = b.cx - b.w / 2 - 6
    const y2 = b.cy - b.h / 2 + 24
    const len = Math.hypot(x2 - x1, y2 - y1)
    const ux = (x2 - x1) / len
    const uy = (y2 - y1) / len
    const hx = x2 - ux * 10
    const hy = y2 - uy * 10
    return (
      <g>
        <line x1={x1} y1={y1} x2={hx} y2={hy} style={{ stroke: 'var(--color-accent)' }} strokeWidth={3} />
        <polygon points={`${x2},${y2} ${hx - uy * 5},${hy + ux * 5} ${hx + uy * 5},${hy - ux * 5}`} style={{ fill: 'var(--color-accent)' }} />
        <text x={a.cx} y={a.cy + a.h / 2 + 22} textAnchor="middle" fontSize={12} fontWeight={600} style={{ fill: 'var(--color-accent)' }} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={4}>
          price fall {f4(e.fall)}
        </text>
        <text x={a.cx} y={a.cy + a.h / 2 + 37} textAnchor="middle" fontSize={12} fontWeight={600} style={{ fill: 'var(--color-accent)' }} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={4}>
          ({fmt(e.fallPct, 1)} percent)
        </text>
      </g>
    )
  }
  return (
    <Fig
      id="f11-3"
      number="11.4"
      title="The three-period tree: the crash node and the equilibrium prices, loans and leverage at each node."
      note="Each agent h thinks each move is Up with probability h. The loan at each node is the worst value the asset can have next period. After the first Down move the leveraged optimists owe exactly what their collateral is worth and are wiped out."
    >
      <TreeGrid
        nodes={nodes}
        edges={edges}
        cols={3}
        rowPx={64}
        boxFrac={0.25}
        extra={fallArrow}
        label={`Event tree. Node 0: price ${f4(e.p0)}, loan ${f4(e.pD)}, buyers above b = ${f4(e.b)}, leverage ${fmt(e.leverage0, 2)}. After Up (probability h) node U: price 1, loan 1. After Down (probability 1 − h) node D: price ${f4(e.pD)}, loan 0.2, marginal buyer c = ${f4(e.c)}, leverage ${fmt(e.leverageD, 2)}, optimists above b wiped out. After D, Up pays 1 and Down pays 0.2. The price falls ${f4(e.fall)} from node 0 to node D, ${fmt(e.fallPct, 1)} percent.`}
      />
      <Lines>
        <p>
          Pivotal agent h = 0.87: values {fmt(PIVOT.v0, 4)} at node 0 and {fmt(PIVOT.vD, 3)} at node D (revision {f4(PIVOT.revision)}).
        </p>
        <p>
          Largest revision of any agent {fmt((1 - CRASH_D) / 4, 1)}; the price falls {f4(e.fall)}, more than any single revision.
        </p>
      </Lines>
      <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">node 0 and the Up branch</LegendItem>
        <LegendItem series="lib-c2">node D and the Down branch</LegendItem>
      </ul>
    </Fig>
  )
}

/* ───────────────────────── f11-5 ───────────────────────── */

function F115Fig() {
  const w = fallWaterfall(CRASH_D)!
  const bars = [
    { x: 1, from: 0.5, to: w.start, series: 'lib-c1' as const, tick: 'p0', top: w.start, text: f4(w.start) },
    ...w.steps.map((s, i) => ({ x: i + 2, from: s.to, to: s.from, series: (['lib-c2', 'lib-c3', 'lib-c4'] as const)[i], tick: `step ${i + 1}`, top: s.from, text: fmt(s.change, 4) })),
    { x: 5, from: 0.5, to: w.end, series: 'lib-c1' as const, tick: 'p_D', top: w.end, text: f4(w.end) },
  ]
  const levels = [w.start, w.steps[0].to, w.steps[1].to, w.end]
  return (
    <Fig
      id="f11-5"
      number="11.5"
      evidence={['SYNTHESIS', 'FORMAL MODEL']}
      title="The 25-point fall in the price, accounted for in three steps."
      note="Each step changes one thing at node D in turn: the news, then the borrowing limit, then the survivors. Changing the order changes the shares but not the total."
    >
      <ChartPlot
        x={[0.4, 5.6]}
        y={[0.5, 1]}
        xTicks={[1, 2, 3, 4, 5]}
        yTicks={[0.5, 0.6, 0.7, 0.8, 0.9, 1]}
        xFormat={(v) => ['', 'p0', 'step 1', 'step 2', 'step 3', 'p_D'][v] ?? ''}
        yFormat={(v) => fmt(v, 1)}
        yLabel="price (axis starts at 0.5)"
        label={`Waterfall of the price fall. Start p0 = ${f4(w.start)}. Step 1, news with leverage and optimists intact: price ${f4(w.steps[0].to)}, change ${fmt(w.steps[0].change, 4)}, ${fmt(w.steps[0].share, 1)} percent of the fall. Step 2, leverage collapses: price ${f4(w.steps[1].to)}, change ${fmt(w.steps[1].change, 4)}, ${fmt(w.steps[1].share, 1)} percent. Step 3, optimists wiped out: price ${f4(w.steps[2].to)}, change ${fmt(w.steps[2].change, 4)}, ${fmt(w.steps[2].share, 1)} percent. End p_D = ${f4(w.end)}. Total change ${fmt(-w.total, 4)}.`}
        height={(wd) => Math.min(430, Math.max(300, wd * 0.7))}
      >
        {(c) => (
          <g>
            {[0, 1, 2, 3].map((i) => (
              <Seg key={i} c={c} a={[i + 1.35, levels[i]]} b={[i + 1.65, levels[i]]} series="muted" dashed />
            ))}
            {bars.map((b) => (
              <SBar key={b.x} c={c} x={b.x} w={0.7} from={b.from} to={b.to} series={b.series} title={b.tick} />
            ))}
            {bars.map((b, i) => (
              <g key={`t${b.x}`}>
                <Lbl c={c} at={[b.x, b.top]} anchor="middle" dy={i > 0 && i < 4 ? -24 : -8} size={12} bold>{b.text}</Lbl>
                {i > 0 && i < 4 ? <Lbl c={c} at={[b.x, b.top]} anchor="middle" dy={-9} size={11}>{`${fmt(w.steps[i - 1].share, 1)}%`}</Lbl> : null}
              </g>
            ))}
          </g>
        )}
      </ChartPlot>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[22rem] border-collapse text-sm tabular-nums">
          <caption className="sr-only">The three steps: what changes, the price afterwards, the change and its share of the fall</caption>
          <thead>
            <tr className="border-b border-line-strong text-ink-muted">
              <th scope="col" className="py-1 pr-2 text-left font-normal">Step</th>
              <th scope="col" className="py-1 pr-2 text-right font-normal">Price after</th>
              <th scope="col" className="py-1 pr-2 text-right font-normal">Change</th>
              <th scope="col" className="py-1 text-right font-normal">Share of fall</th>
            </tr>
          </thead>
          <tbody>
            {w.steps.map((s, i) => (
              <tr key={s.label} className="border-b border-line">
                <th scope="row" className="py-1 pr-2 text-left font-normal">
                  {i + 1}. {s.label}
                  <span className="block text-xs text-ink-muted">{['b = 1, L = 0.6932', 'L = 0.2, b = 1', 'L = 0.2, b = 0.8699'][i]}</span>
                </th>
                <td className="py-1 pr-2 text-right">{f4(s.to)}</td>
                <td className="py-1 pr-2 text-right">{fmt(s.change, 4)}</td>
                <td className="py-1 text-right">{fmt(s.share, 1)}%</td>
              </tr>
            ))}
            <tr>
              <th scope="row" className="py-1 pr-2 text-left font-normal">Total</th>
              <td className="py-1 pr-2 text-right">{f4(w.end)}</td>
              <td className="py-1 pr-2 text-right">{fmt(-w.total, 4)}</td>
              <td className="py-1 text-right">100%</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-xs leading-snug text-ink-muted">Order-dependent accounting; author's illustration, not from the lecture. Node D market: p c = b − c + L b with p = 0.2 + 0.8c.</p>
    </Fig>
  )
}

/* ───────────────────────── i11-2 ───────────────────────── */

function I112Fig() {
  const [d, setD] = useState(CRASH_D)
  const [show, setShow] = useState(true)
  const e = useMemo(() => solveCrash(d), [d])
  const yMax = e ? Math.max(1.2, Math.ceil(Math.max(e.B(1), 1.05) * 10) / 10) : 1.2
  const curves = useMemo(() => {
    if (!e) return null
    const g = Array.from({ length: 101 }, (_, i) => i / 100)
    return {
      unlevered: g.map((h): Pt => [h, e.strategies(h).unlevered]),
      buy: g.map((h): Pt => [h, e.B(h)]),
      wait: g.map((h): Pt => [h, e.W(h)]),
    }
  }, [e])
  return (
    <Fig
      id="i11-2"
      number="11.6"
      kind="Interactive"
      title="Solve the three-period economy for any worst case and watch the crash grow."
      note="Agents differ only in the probability h they give to each move being Up. Lenders lend the worst value the asset can have next period. Lowering d makes the bad node scarier: loans shrink, optimists are crushed and the price falls by more than anyone's own revision."
    >
      <div>
        <ControlGrid max={1}>
          <StrictSliderField name="d" label="Bad-state payoff d" value={d} min={0.02} max={0.6} step={0.01} onChange={setD} format={(v) => fmt(v, 2)} />
        </ControlGrid>
        <div className="mt-4">
          <OnOff label="Show the four strategies" value={show} onChange={setShow} />
        </div>
        <ButtonRow label="Reset">
          <ResetButton
            onClick={() => {
              setD(CRASH_D)
              setShow(true)
            }}
          />
        </ButtonRow>
      </div>
      {!e || !curves ? (
        <p role="status" className="mt-4 rounded-sm border border-line-strong px-3 py-2 text-sm text-ink">No equilibrium of this type found for this d.</p>
      ) : (
        <>
          <div className="mt-4">
            <PanelGrid>
              <Panel title="Price at the start and at the bottom">
                <ChartPlot
                  x={[0, 3]}
                  y={[0, 1.05]}
                  xTicks={[1, 2]}
                  yTicks={[0, 0.2, 0.4, 0.6, 0.8, 1]}
                  xFormat={(v) => (v === 1 ? 'p0 (node 0)' : 'p_D (node D)')}
                  yFormat={(v) => fmt(v, 1)}
                  label={`Two bars: the price at node 0, p0 = ${f4(e.p0)}, and at node D, p_D = ${f4(e.pD)}. The fall is ${f4(e.fall)}, ${fmt(e.fallPct, 1)} percent of p0.`}
                  height={(w) => Math.min(440, Math.max(300, w * 0.8))}
                >
                  {(c) => (
                    <g>
                      <SBar c={c} x={1} w={0.7} to={e.p0} series="lib-c1" title={`p0 = ${f4(e.p0)}`} />
                      <SBar c={c} x={2} w={0.7} to={e.pD} series="lib-c2" title={`p_D = ${f4(e.pD)}`} />
                      <Seg c={c} a={[1.35, e.p0]} b={[2.9, e.p0]} series="muted" dashed />
                      <Seg c={c} a={[2.55, e.p0]} b={[2.55, e.pD]} series="lib-c3" width={3} />
                      <Lbl c={c} at={[1, e.p0]} anchor="middle" dy={-8} bold size={12}>{f4(e.p0)}</Lbl>
                      <Lbl c={c} at={[2, e.pD]} anchor="middle" dy={-8} bold size={12}>{f4(e.pD)}</Lbl>
                      <Lbl c={c} at={[2.55, (e.p0 + e.pD) / 2]} dx={-5} anchor="end" series="lib-c3" size={12}>{`fall ${f4(e.fall)}`}</Lbl>
                    </g>
                  )}
                </ChartPlot>
              </Panel>
              <Panel title="Expected return of each strategy, by belief h">
                <ChartPlot
                  x={[0, 1]}
                  y={[0, yMax]}
                  xTicks={(w) => (w < 400 ? [0, 0.5, 1] : [0, 0.2, 0.4, 0.6, 0.8, 1])}
                  yTicks={niceTicks(0, yMax, 6).filter((v) => v <= yMax + 1e-9)}
                  xFormat={(v) => fmt(v, 1)}
                  yFormat={(v) => fmt(v, 1)}
                  xLabel="agent belief h"
                  yLabel="expected gross return"
                  label={`Expected gross return of four strategies against belief h. Agents below c = ${f4(e.c)} are sellers and lenders, those from c to b = ${f4(e.b)} are cautious optimists who wait, those above b are leveraged optimists who buy now. ${show ? 'Curves: hold gold (1), unlevered buy, buy now with leverage, and wait for the crash.' : 'The four return curves are hidden.'}`}
                  height={(w) => Math.min(440, Math.max(300, w * 0.8))}
                >
                  {(c) => (
                    <g>
                      <RectArea c={c} x0={0} y0={0} x1={e.c} y1={yMax} series="muted" opacity={0.12} />
                      <RectArea c={c} x0={e.c} y0={0} x1={e.b} y1={yMax} series="lib-c4" opacity={0.14} />
                      <RectArea c={c} x0={e.b} y0={0} x1={1} y1={yMax} series="lib-c2" opacity={0.14} />
                      <VRule c={c} x={e.c} series="muted" />
                      <VRule c={c} x={e.b} series="muted" />
                      <Lbl c={c} at={[e.c, yMax]} dx={-4} dy={15} anchor="end" size={11}>{`c = ${f4(e.c)}`}</Lbl>
                      <Lbl c={c} at={[e.b, yMax]} dx={-4} dy={15} anchor="end" size={11}>{`b = ${f4(e.b)}`}</Lbl>
                      {show ? (
                        <ClipBox c={c}>
                          <HRule c={c} y={1} series="lib-ink" width={1.75} />
                          <Trace pts={curves.unlevered} c={c} series="lib-c1" width={2.25} />
                          <Trace pts={curves.buy} c={c} series="lib-c2" width={2.5} />
                          <Trace pts={curves.wait} c={c} series="lib-c3" width={2.5} />
                        </ClipBox>
                      ) : null}
                    </g>
                  )}
                </ChartPlot>
                <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
                  {show ? (
                    <>
                      <LineKey series="lib-ink" style="dashed">hold gold (1)</LineKey>
                      <LineKey series="lib-c1">unlevered buy</LineKey>
                      <LineKey series="lib-c2">buy now, levered (B)</LineKey>
                      <LineKey series="lib-c3">wait for the crash (W)</LineKey>
                    </>
                  ) : null}
                  <LegendItem series="lib-c2">leveraged optimists, h above b</LegendItem>
                  <LegendItem series="lib-c4">cautious optimists, c to b</LegendItem>
                  <li className="flex items-baseline gap-2">
                    <span aria-hidden="true" className="inline-block h-2.5 w-3 shrink-0 rounded-[2px] border border-ink-muted bg-line" />
                    <span>sellers and lenders, h below c</span>
                  </li>
                </ul>
              </Panel>
            </PanelGrid>
          </div>
          <StatGrid cols={3}>
            <Stat label="Marginal buyer at the start, b" value={f4(e.b)} />
            <Stat label="Marginal buyer at the bottom, c" value={f4(e.c)} />
            <Stat label="Price p0" value={f4(e.p0)} />
            <Stat label="Price p_D" value={f4(e.pD)} />
            <Stat label="Price fall p0 − p_D" value={`${f4(e.fall)} (${fmt(e.fallPct, 1)}% of p0)`} emphasis />
            <Stat label="Leverage at node 0 and at node D" value={`${fmt(e.leverage0, 2)} and ${fmt(e.leverageD, 2)}`} />
            <Stat label="Fraction wiped out, 1 − b" value={`${fmt(100 * e.wipedOut, 1)}%`} />
            <Stat label="Largest revision of any single agent, (1 − d)/4" value={f4(e.largestRevision)} />
            <Stat label="Overshoot ratio, fall ÷ largest revision" value={fmt(e.overshoot, 3)} />
          </StatGrid>
        </>
      )}
    </Fig>
  )
}

/* ───────────────────────── f11-4 ───────────────────────── */

function F114Fig() {
  const lev: Pt[] = HOUSE_DOWN.map((q) => [q.year, housingLeverage(q.down)])
  const xTicks = (w: number): number[] => (w < 420 ? [2000, 2002, 2004, 2006, 2008] : [2000, 2001, 2002, 2003, 2004, 2005, 2006, 2007, 2008])
  const band = (c: Parameters<typeof RectArea>[0]['c'], top: number) => <RectArea c={c} x0={2006} y0={0} x1={2007} y1={top} series="muted" opacity={0.14} />
  return (
    <Fig
      id="f11-4"
      number="11.7"
      evidence="SYNTHESIS"
      title="Housing leverage and house prices at the dates quoted in the lecture."
      note="Only the numbers quoted in the lecture are plotted, joined by straight lines for readability. Leverage is 1 divided by the down-payment fraction. The lecturer's own estimates are from loan-level data on non-government mortgages."
    >
      <div className="space-y-6">
        <Panel title="A. Shiller national house price index">
          <ChartPlot
            x={[1999.5, 2009]}
            y={[80, 200]}
            xTicks={xTicks}
            yTicks={[80, 100, 120, 140, 160, 180, 200]}
            xFormat={(v) => String(v)}
            yLabel="index (2000 = 100)"
            label="House price index at the two quoted dates: 100 in 2000 and 190 in 2006, a rise of 90 percent, joined by a dashed straight line. Lecture values only; the peak was in mid 2006."
            height={(w) => Math.min(300, Math.max(230, w * 0.46))}
          >
            {(c) => (
              <g>
                {band(c, 200)}
                <Trace pts={HOUSE_PRICE} c={c} series="lib-c1" width={2.25} dashed />
                {HOUSE_PRICE.map(([x, y]) => (
                  <g key={x}>
                    <ChartMarker c={c} at={[x, y]} series="lib-c1" size={5} title={`${x}: ${y}`} />
                    <Lbl c={c} at={[x, y]} dx={x === 2000 ? 10 : -10} dy={x === 2000 ? 16 : 16} anchor={x === 2000 ? 'start' : 'end'} series="lib-c1" size={12}>{String(y)}</Lbl>
                  </g>
                ))}
                <Lbl c={c} at={[2000, 200]} dx={6} dy={17} size={11}>lecture values only; peak mid 2006</Lbl>
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="B. Leverage on a house, 1 / down payment">
          <ChartPlot
            x={[1999.5, 2009]}
            y={[0, 40]}
            xTicks={xTicks}
            yTicks={[0, 10, 20, 30, 40]}
            xFormat={(v) => String(v)}
            yLabel="leverage"
            label="Leverage, one divided by the down payment, at the quoted dates: 7.14 in 2000 from 14 percent down, 33.3 in 2006 from 3 percent down, and 4.0 in 2007 from 25 percent down, joined by dashed straight lines between the quoted points only. The band from 2006 to 2007 marks the leverage collapse. The 2007 date is approximate."
            height={(w) => Math.min(320, Math.max(240, w * 0.5))}
          >
            {(c) => (
              <g>
                {band(c, 40)}
                <Lbl c={c} at={[2006.5, 40]} anchor="middle" dy={16} size={11}>leverage collapses</Lbl>
                <Trace pts={lev} c={c} series="lib-c2" width={2.25} dashed />
                {HOUSE_DOWN.map((q) => (
                  <g key={q.year}>
                    <ChartMarker c={c} at={[q.year, housingLeverage(q.down)]} series="lib-c2" size={5} title={`${q.year}: ${fmt(housingLeverage(q.down), 2)} (${q.down}% down)`} />
                    <Lbl c={c} at={[q.year, housingLeverage(q.down)]} dx={q.year === 2006 ? -10 : 10} dy={q.year === 2006 ? 4 : q.year === 2000 ? -10 : -6} anchor={q.year === 2006 ? 'end' : 'start'} series="lib-c2" size={12}>
                      {`${fmt(housingLeverage(q.down), q.down === 25 ? 1 : q.down === 3 ? 1 : 1)} (${q.down}% down)`}
                    </Lbl>
                  </g>
                ))}
              </g>
            )}
          </ChartPlot>
        </Panel>
      </div>
      <p className="mt-3 text-xs leading-snug text-ink-muted">
        Straight lines join the quoted points only; no data between them are shown. The 2007 point is the lecture's "25 percent down" demanded after the crash; the exact year is approximate. The shaded band marks 2006 to 2007, when leverage collapses.
      </p>
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch11Visual({ id }: { id: string }) {
  switch (id) {
    case 'f11-1':
      return <F111Fig />
    case 'f11-2':
      return <F112Fig />
    case 'i11-1':
      return <I111Fig />
    case 'f11-3':
      return <F113Fig />
    case 'f11-5':
      return <F115Fig />
    case 'i11-2':
      return <I112Fig />
    case 'f11-4':
      return <F114Fig />
    default:
      return null
  }
}
