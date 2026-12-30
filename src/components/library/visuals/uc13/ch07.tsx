import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, Toggle } from '@/components/long-form/chart-kit'
import { ChartPlot, seriesColour, type ChartCtx } from '@/components/library/prob-kit'
import { StrictSliderField } from '@/components/library/viz-kit'
import { HBracket, NoteBox, VBracket } from '../uc11/draw'
import { ChartMarker, ClipBox, Fig, HRule, KeyList, Lbl, Lines, RectArea, Trace, VRule, num, pctText } from './shared'
import { ActionButton, CatLabels, MarkList, StackedBars, isWide } from './draw'
import {
  APEX,
  APEX_DEFAULT,
  BASE_STEPS,
  BAD_IF_HONEST,
  D_POOL,
  D_STAR,
  F71,
  PAYOUT_DEFAULT,
  PAYOUT_PERFECT,
  POOLED,
  VARIATION_STEPS,
  apex,
  badIfCopies,
  goodIfBelievedGood,
  payoutRoutes,
  payoutValues,
  priceSplit,
  type ApexInput,
  type PayoutInput,
  type Route,
} from './math-ch07'

const halo = { paintOrder: 'stroke', stroke: 'var(--color-paper)' } as const
const pct = (x: number): string => `${Number((x * 100).toFixed(1))}%`

/* ───────────────────────── f7-1 ───────────────────────── */

function F71Fig() {
  const a = priceSplit(F71.a.d1, F71.a.p1, F71.r)
  const b = priceSplit(F71.b.d1, F71.b.p1, F71.r)
  const shift = b.pvD - a.pvD
  return (
    <Fig
      id="f7-1"
      number="7.1"
      title="Raising next year's dividend from $6 to $9 only moves value between the two slices of Marlow's $50 price."
      note="Each bar is Marlow's share price today, split into the present value of next year's dividend and of the ex-dividend price. The $3 extra dividend is financed by new shares, which cut the ex-dividend price from $50 to $47. The two bars have the same total."
    >
      <StackedBars
        y={[0, 60]}
        yTicks={[0, 10, 20, 30, 40, 50, 60]}
        yLabel="Price per share ($)"
        label={`Two stacked bars of the price today at a required return of 12 percent. Policy A, dividend 6: PV of dividend ${num(a.pvD, 3)} plus PV of ex-dividend price ${num(a.pvP, 3)} equals ${num(a.total, 3)}. Policy B, dividend 9: ${num(b.pvD, 3)} plus ${num(b.pvP, 3)} equals ${num(b.total, 3)}. A dashed line at 50 marks the common price. The dividend slice rises by ${num(shift, 3)} and the price slice falls by the same amount.`}
        bars={[
          { label: 'A: D1 = 6, P1 = 50', segs: [{ value: a.pvD, series: 'lib-c1' }, { value: a.pvP, series: 'lib-c2' }] },
          { label: 'B: D1 = 9, P1 = 47', segs: [{ value: b.pvD, series: 'lib-c1' }, { value: b.pvP, series: 'lib-c2' }] },
        ]}
        overlay={(c: ChartCtx) => (
          <g>
            <HRule c={c} y={50} series="lib-ink" dashed width={1.25} />
            {isWide(c) ? (
              <>
                <Lbl c={c} at={[0.5, 50]} dy={-6} anchor="middle" bold>
                  P0 = $50 under both policies
                </Lbl>
                <VBracket x={c.sx(0.5)} y1={c.sy(a.pvD)} y2={c.sy(b.pvD)} dir={1} series="lib-ink" />
                <Lbl c={c} at={[0.5, 6.7]} dx={11} dy={-3}>
                  +2.679
                </Lbl>
                <Lbl c={c} at={[0.5, 6.7]} dx={11} dy={11}>
                  −2.679
                </Lbl>
              </>
            ) : null}
          </g>
        )}
      />
      <KeyList
        items={[
          { series: 'lib-c1', text: 'PV(D1) = D1 / 1.12, the dividend slice' },
          { series: 'lib-c2', text: 'PV(P1) = P1 / 1.12, the ex-dividend price slice' },
        ]}
      />
      <MarkList
        items={[
          'Dashed line at 50: P0 = $50 under both policies.',
          `Bracket between the bars at the height of the dividend slices: the dividend slice gains +${num(shift, 3)}; the price slice, measured from the same boundary, loses −${num(shift, 3)}.`,
          `Policy A: ${num(a.pvD, 3)} + ${num(a.pvP, 3)} = ${num(a.total, 3)}. Policy B: ${num(b.pvD, 3)} + ${num(b.pvP, 3)} = ${num(b.total, 3)}.`,
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f7-2 ───────────────────────── */

function F72Fig() {
  const routes = payoutRoutes()
  const gap = routes[0].kept - routes[2].kept
  const narrowH = (w: number) => Math.min(340, Math.max(260, w * 0.8))
  return (
    <Fig
      id="f7-2"
      number="7.2"
      title="Of $100 of pre-tax corporate income, an investor keeps $60 through interest, $56 through a repurchase and $42 through a dividend."
      note="Each bar splits $100 of pre-tax income into what the investor keeps and the two taxes. Interest is deducted before corporate tax. A repurchase is taxed as a capital gain and a dividend as ordinary income. Rates are illustrative."
    >
      <ChartPlot
        x={[0, 100]}
        y={[-0.9, 2.9]}
        xTicks={(w) => (w < 400 ? [0, 20, 40, 60, 80, 100] : [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100])}
        yTicks={[]}
        xLabel="dollars out of $100 of pre-tax income"
        label="Three horizontal bars, each totalling 100 dollars of pre-tax income. Interest: investor keeps 60, personal tax 40, corporate tax 0. Repurchase: keeps 56, personal tax 14, corporate tax 30. Dividend: keeps 42, personal tax 28, corporate tax 30. The gap between the kept amounts of interest and dividend is 18."
        height={narrowH}
      >
        {(c: ChartCtx) => (
          <g>
            {routes.map((r, i) => {
              const y = 2 - i
              const segs = [
                { v: r.kept, series: 'lib-c1' as const },
                { v: r.personalTax, series: 'lib-c3' as const },
                { v: r.corporateTax, series: 'lib-c4' as const },
              ]
              let at = 0
              return (
                <g key={r.name}>
                  <text x={c.box.l + 2} y={c.sy(y + 0.38) - 4} fontSize={12} fontWeight={600} style={{ fill: 'var(--color-ink)' }}>
                    {r.name}
                  </text>
                  {segs.map((s, k) => {
                    const x0 = at
                    at += s.v
                    if (s.v <= 0) return null
                    const l = c.sx(x0)
                    const rr = c.sx(at)
                    return (
                      <g key={k}>
                        <rect x={l} y={c.sy(y + 0.3)} width={rr - l} height={c.sy(y - 0.3) - c.sy(y + 0.3)} style={{ fill: seriesColour(s.series), fillOpacity: 0.85, stroke: seriesColour(s.series) }} strokeWidth={1.25} />
                        <text x={(l + rr) / 2} y={c.sy(y) + 4} textAnchor="middle" fontSize={11} fontWeight={600} {...halo} strokeWidth={3.5} style={{ fill: 'var(--color-ink)' }}>
                          {num(s.v, 0)}
                        </text>
                      </g>
                    )
                  })}
                </g>
              )
            })}
            <HBracket x1={c.sx(routes[2].kept)} x2={c.sx(routes[0].kept)} y={c.sy(-0.45)} dir={-1} series="lib-ink" />
            <text x={(c.sx(routes[2].kept) + c.sx(routes[0].kept)) / 2} y={c.sy(-0.45) + 18} textAnchor="middle" fontSize={12} fontWeight={600} {...halo} strokeWidth={4} style={{ fill: 'var(--color-ink)' }}>
              gap {num(gap, 0)}
            </text>
          </g>
        )}
      </ChartPlot>
      <KeyList
        items={[
          { series: 'lib-c1', text: 'Kept by the investor' },
          { series: 'lib-c3', text: 'Personal tax' },
          { series: 'lib-c4', text: 'Corporate tax' },
        ]}
      />
      <MarkList
        items={[
          'Interest: kept 60, personal tax 40, corporate tax 0 (no segment).',
          'Repurchase: kept 56 = 100 × 0.70 × 0.80, personal tax 14, corporate tax 30.',
          'Dividend: kept 42 = 100 × 0.70 × 0.60, personal tax 28, corporate tax 30. Gap between interest and dividend: 18.',
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f7-3 ───────────────────────── */

const sampleLine = (f: (x: number) => number, a: number, b: number): [number, number][] => [[a, f(a)], [b, f(b)]]

function F73Fig() {
  return (
    <Fig
      id="f7-3"
      number="7.3"
      title="A dividend of at least $50 is too costly for the bad firm to copy but still pays for the good firm, up to $100."
      note="The horizontal axis is the dividend a firm pays. The lines show what each type would be worth after paying and being taken for good. Below $50 the bad firm gains by copying, so the dividend proves nothing. Above $100 even the good firm would rather be pooled."
    >
      <ChartPlot
        x={[0, 160]}
        y={[60, 130]}
        xTicks={(w) => (w < 400 ? [0, 40, 80, 120, 160] : [0, 20, 40, 60, 80, 100, 120, 140, 160])}
        yTicks={[60, 70, 80, 90, 100, 110, 120, 130]}
        xLabel="Dividend per share d ($)"
        yLabel="Net value per share ($)"
        label="Net value per share against the dividend d from 0 to 160. The good firm if believed good falls from 120 to 88 (120 minus 0.2 d). The bad firm if it copies and is believed good falls from 120 to 60 at d = 75 and below (120 minus 0.8 d). The bad firm if it does not pay and is believed bad earns 80. The pooled price is 100. The separating range is d from 50 to 100: at d = 50 the bad firm is indifferent and the good firm earns 110; beyond 100 the good firm prefers pooling."
        height={(w) => Math.min(430, Math.max(330, w * 0.8))}
      >
        {(c: ChartCtx) => {
          const wide = isWide(c)
          return (
            <g>
              <RectArea c={c} x0={D_STAR} x1={D_POOL} y0={60} y1={130} series="lib-c1" opacity={0.12} />
              <ClipBox c={c}>
                <HRule c={c} y={POOLED} series="muted" dashed width={1.75} />
                <HRule c={c} y={BAD_IF_HONEST} series="lib-c3" dashed={false} width={2.5} />
                <Trace pts={sampleLine(goodIfBelievedGood, 0, 160)} c={c} series="lib-c1" width={3} />
                <Trace pts={sampleLine(badIfCopies, 0, 150)} c={c} series="lib-c4" width={3} />
              </ClipBox>
              <VRule c={c} x={D_STAR} series="lib-ink" dashed width={1.25} />
              <VRule c={c} x={D_POOL} series="lib-ink" dashed width={1.25} />
              <ChartMarker c={c} at={[D_STAR, goodIfBelievedGood(D_STAR)]} series="lib-c1" size={5.5} />
              <ChartMarker c={c} at={[D_STAR, BAD_IF_HONEST]} series="lib-c4" size={4.5} />
              {wide ? (
                <g>
                  <Lbl c={c} at={[D_STAR, 126]} dx={-5} anchor="end" bold>
                    d* = 50
                  </Lbl>
                  <Lbl c={c} at={[D_POOL, 126]} dx={5} bold>
                    d = 100
                  </Lbl>
                  <Lbl c={c} at={[75, 64]} anchor="middle" bold>
                    separating range
                  </Lbl>
                  <Lbl c={c} at={[D_STAR, goodIfBelievedGood(D_STAR)]} dx={-9} dy={-8} anchor="end" bold>
                    110
                  </Lbl>
                </g>
              ) : null}
            </g>
          )
        }}
      </ChartPlot>
      <KeyList
        items={[
          { series: 'lib-c1', text: 'Good firm if believed good: 120 − 0.2 d' },
          { series: 'lib-c4', text: 'Bad firm if it copies: 120 − 0.8 d (clipped at 60)' },
          { series: 'lib-c3', text: 'Bad firm if it does not pay: 80' },
          { series: 'muted', text: 'Dashed grey: pooled price 100' },
          { series: 'lib-c1', opacity: 0.3, text: 'Separating range, 50 ≤ d < 100' },
        ]}
      />
      <MarkList
        items={[
          'd* = 50: the bad firm’s copying line meets 80 (120 − 0.8 × 50 = 80), so it is indifferent. The good firm earns 110 there (dot).',
          'd = 100: the good firm’s line meets the pooled price 100, so beyond 100 even the good firm prefers pooling.',
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f7-4 ───────────────────────── */

const stepPath = (steps: [number, number][]): [number, number][] => {
  const pts: [number, number][] = [[24, 0]]
  let q = 0
  for (const [p, v] of steps) {
    pts.push([p, q], [p, v])
    q = v
  }
  pts.push([28, q])
  return pts
}

function F74Fig() {
  return (
    <Fig
      id="f7-4"
      number="7.5"
      title="A Dutch auction buys 200,000 shares at the lowest price that fills the order: $26."
      note="Each step shows how many shares are offered at or below that price. The firm moves up the curve until it has the 200,000 shares it wants. If fewer shares are offered at $26, the price moves up to $27."
    >
      <ChartPlot
        x={[24, 28]}
        y={[0, 300]}
        xTicks={[24, 25, 26, 27, 28]}
        yTicks={[0, 50, 100, 150, 200, 250, 300]}
        xFormat={(v) => `$${v}`}
        xLabel="Price ($ per share)"
        yLabel="Shares tendered (thousands)"
        label="Cumulative shares tendered at or below each price, in thousands. Baseline: 0 below $25, 50 from $25, 200 from $26, 280 from $27. A dashed line at 200 marks the 200,000 shares sought and a vertical line at $26 marks the price paid. Variation: 50 at $25, 150 at $26, 230 at $27, so the order is filled only in the $27 step, pro rata on the last tranche."
        height={(w) => Math.min(420, Math.max(320, w * 0.8))}
      >
        {(c: ChartCtx) => {
          const wide = isWide(c)
          return (
            <g>
              <HRule c={c} y={200} series="muted" dashed width={1.5} />
              <VRule c={c} x={26} y0={0} y1={200} series="lib-c4" dashed width={1.75} />
              <VRule c={c} x={27} y0={0} y1={230} series="lib-c4" dashed width={1.25} />
              <Trace pts={stepPath(VARIATION_STEPS)} c={c} series="lib-c2" width={2.5} dashed opacity={0.8} />
              <Trace pts={stepPath(BASE_STEPS)} c={c} series="lib-c1" width={3.5} />
              <ChartMarker c={c} at={[26, 200]} series="lib-c4" size={6} />
              {wide ? (
                <g>
                  <Lbl c={c} at={[24.05, 200]} dy={-6} bold>
                    shares sought: 200,000
                  </Lbl>
                  <Lbl c={c} at={[26, 20]} dx={-5} anchor="end" bold>
                    price paid: $26
                  </Lbl>
                  <Lbl c={c} at={[27, 20]} dx={5} bold>
                    variation: $27
                  </Lbl>
                </g>
              ) : null}
            </g>
          )
        }}
      </ChartPlot>
      <KeyList
        items={[
          { series: 'lib-c1', text: 'Baseline: 50 at $25, 200 at $26, 280 at $27' },
          { series: 'lib-c2', text: 'Variation (dashed): 50, 150, 230' },
          { series: 'muted', text: 'Dashed grey: shares sought, 200,000' },
          { series: 'lib-c4', text: 'Price lines: $26 (baseline) and $27 (variation)' },
        ]}
      />
      <MarkList items={['Variation: $27, pro rata on the last tranche, because only 150 are offered at $26.']} />
      <NoteBox>Baseline cost 200,000 × 26 = $5.2 million; fixed price at $28 would cost $5.6 million.</NoteBox>
    </Fig>
  )
}

/* ───────────────────────── i7-1 ───────────────────────── */

const ROUTE_SERIES: Record<Route, 'lib-c1' | 'lib-c2' | 'lib-c3'> = { Dividend: 'lib-c1', Repurchase: 'lib-c2', Retain: 'lib-c3' }

function I71Fig() {
  const [p, setP] = useState<PayoutInput>(PAYOUT_DEFAULT)
  const set = (k: keyof PayoutInput) => (x: number) => setP((s) => ({ ...s, [k]: x }))
  const o = useMemo(() => payoutValues(p), [p])
  const vals: [Route, number][] = [['Dividend', o.dividend], ['Repurchase', o.repurchase], ['Retain', o.retain]]
  const money = (v: number) => `$${num(v, 2)}`
  return (
    <Fig
      id="i7-1"
      number="7.4"
      kind="Interactive"
      title="Which way of returning $100 of excess cash leaves shareholders with the most?"
      note="Each bar is what shareholders keep, after personal tax, from $100 of excess cash. Dividends are taxed at τ_d, repurchases and retained cash at τ_g, and managers waste the fraction w of whatever stays in the firm. Cash returned by repurchase always beats cash retained when w is above zero."
    >
      <ChartPlot
        x={[-0.6, 2.6]}
        y={[0, 110]}
        xTicks={[]}
        yTicks={[0, 20, 40, 60, 80, 100]}
        yLabel="Kept by shareholders ($)"
        padBottom={14}
        label={`Three bars of what shareholders keep from 100 dollars of excess cash: dividend ${num(o.dividend, 2)}, repurchase ${num(o.repurchase, 2)}, retain ${num(o.retain, 2)}. ${o.allEqual ? 'All routes are equal.' : `Winner: ${o.winner}.`} A dashed line at 100 marks the pre-tax value of the cash.`}
        height={(w) => Math.min(380, Math.max(280, w * 0.7))}
      >
        {(c: ChartCtx) => (
          <g>
            <HRule c={c} y={100} series="muted" dashed width={1.25} />
            {vals.map(([name, v], i) => {
              const l = c.sx(i - 0.3)
              const r = c.sx(i + 0.3)
              const lead = o.leaders.includes(name)
              return (
                <g key={name}>
                  <rect x={l} y={c.sy(v)} width={r - l} height={Math.max(0, c.sy(0) - c.sy(v))} style={{ fill: seriesColour(ROUTE_SERIES[name]), fillOpacity: 0.85, stroke: lead ? 'var(--color-ink)' : seriesColour(ROUTE_SERIES[name]) }} strokeWidth={lead ? 3.5 : 1.25} />
                  <text x={(l + r) / 2} y={c.sy(v) - 6} textAnchor="middle" fontSize={12} fontWeight={600} {...halo} strokeWidth={3.5} style={{ fill: 'var(--color-ink)' }}>
                    {num(v, 2)}
                  </text>
                </g>
              )
            })}
            <CatLabels c={c} labels={['Dividend', 'Repurchase', 'Retain']} />
          </g>
        )}
      </ChartPlot>
      <KeyList
        items={[
          { series: 'lib-c1', text: 'Dividend: 100 (1 − τ_d)' },
          { series: 'lib-c2', text: 'Repurchase: 100 (1 − τ_g)' },
          { series: 'lib-c3', text: 'Retain: 100 (1 − w)(1 − τ_g)' },
          { series: 'muted', text: 'Dashed: pre-tax value of the cash, 100. Bold outline: the winning bar.' },
        ]}
      />
      <div className="mt-5 space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <ActionButton onClick={() => setP(PAYOUT_PERFECT)}>Perfect markets</ActionButton>
          <ResetButton onClick={() => setP(PAYOUT_DEFAULT)} />
        </div>
        <ControlGrid max={3}>
          <StrictSliderField name="Dividend tax rate" label="Personal tax on dividends τ_d" value={p.td} min={0} max={0.6} step={0.01} inputScale={100} unit="%" format={pct} onChange={set('td')} />
          <StrictSliderField name="Capital-gains tax rate" label="Personal tax on capital gains τ_g" value={p.tg} min={0} max={0.4} step={0.01} inputScale={100} unit="%" format={pct} onChange={set('tg')} />
          <StrictSliderField name="Waste fraction" label="Fraction of retained cash wasted w" value={p.w} min={0} max={0.6} step={0.01} inputScale={100} unit="%" format={pct} onChange={set('w')} />
        </ControlGrid>
      </div>
      <Lines>
        {o.allEqual ? <p>All routes equal: payout form is irrelevant</p> : null}
        {o.wStar < 0 ? <p>Dividend beats retention even with no waste (w* below 0)</p> : null}
      </Lines>
      <div className="mt-4">
        <StatGrid cols={3}>
          <Stat label="Dividend" value={money(o.dividend)} />
          <Stat label="Repurchase" value={money(o.repurchase)} />
          <Stat label="Retain" value={money(o.retain)} />
          <Stat label="Winner" value={o.winner} emphasis />
          <Stat label="Threshold w* = 1 − (1 − τ_d)/(1 − τ_g)" value={`${num(o.wStar * 100, 1)}%`} />
        </StatGrid>
      </div>
    </Fig>
  )
}

/* ───────────────────────── i7-2 ───────────────────────── */

function I72Fig() {
  const [p, setP] = useState<ApexInput>(APEX_DEFAULT)
  const set = (k: 'g' | 'm' | 'c') => (x: number) => setP((s) => ({ ...s, [k]: x }))
  const o = useMemo(() => apex(p), [p])
  const m1 = (v: number) => num(v, 1)
  const span = Math.max(100, Math.abs(o.need) * 1.25)
  const rows: [string, string, string, string][] = [
    ['Cash', m1(o.cash), 'Payables', m1(o.payables)],
    ['Other assets', m1(o.otherAssets), 'Debt (plug)', m1(o.debt)],
    ['', '', 'Net worth', m1(o.netWorth)],
    ['Total assets', m1(o.assets), 'Total liabilities and net worth', m1(o.payables + o.debt + o.netWorth)],
  ]
  return (
    <Fig
      id="i7-2"
      number="7.6"
      kind="Interactive"
      title="Apex's 1993 funding need under a constant payout ratio and under a fixed dollar dividend."
      note="The table is Apex's 1993 balance sheet built from 1992 using the exam's assumptions. Switching the toggle changes only how the dividend is set. The funding need is the change in the debt plug."
    >
      <div className="mt-1 overflow-x-auto">
        <table className="w-full min-w-[17rem] border-collapse text-sm tabular-nums" aria-label="Apex 1993 balance sheet, millions of dollars">
          <caption className="label-mono pb-2 text-left text-ink-muted">1993 balance sheet ($ millions)</caption>
          <tbody>
            {rows.map(([a, av, b, bv], i) => (
              <tr key={i} className={`border-b border-line ${i === rows.length - 1 ? 'font-semibold' : ''}`}>
                <th scope="row" className="py-1 pr-2 text-left font-medium">
                  {a}
                </th>
                <td className="py-1 pr-4 text-right">{av}</td>
                <th scope="row" className="py-1 pr-2 text-left font-medium">
                  {b}
                </th>
                <td className="py-1 text-right">{bv}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-4">
        <ChartPlot
          x={[-1, 1]}
          y={[-span, span]}
          xTicks={[]}
          yTicks={[-span, -span / 2, 0, span / 2, span].map((v) => Math.round(v))}
          yLabel="Funding need ($ millions)"
          padBottom={0}
          label={`Funding need ${m1(o.need)} million dollars: ${o.need < 0 ? 'a surplus' : 'outside funds are needed'}.`}
          height={() => 200}
        >
          {(c: ChartCtx) => (
            <g>
              <HRule c={c} y={0} series="muted" dashed={false} width={1} />
              <rect x={c.sx(-0.35)} y={Math.min(c.sy(0), c.sy(o.need))} width={c.sx(0.35) - c.sx(-0.35)} height={Math.abs(c.sy(o.need) - c.sy(0))} style={{ fill: seriesColour(o.need > 0 ? 'lib-c4' : 'lib-c1'), fillOpacity: 0.85 }} />
              <text x={c.sx(0)} y={o.need >= 0 ? c.sy(o.need) - 6 : c.sy(o.need) + 15} textAnchor="middle" fontSize={12} fontWeight={600} {...halo} strokeWidth={3.5} style={{ fill: 'var(--color-ink)' }}>
                {m1(o.need)}
              </text>
            </g>
          )}
        </ChartPlot>
        <KeyList
          items={[
            { series: 'lib-c4', text: 'Positive funding need' },
            { series: 'lib-c1', text: 'Negative funding need (surplus)' },
          ]}
        />
      </div>
      <div className="mt-5 space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <Toggle
            label="Dividend rule"
            value={p.rule}
            options={[
              { value: 'ratio', label: 'Constant payout ratio' },
              { value: 'fixed', label: 'Fixed dollar dividend' },
            ]}
            onChange={(v) => setP((s) => ({ ...s, rule: v as ApexInput['rule'] }))}
          />
          <ResetButton onClick={() => setP(APEX_DEFAULT)} />
        </div>
        <ControlGrid max={3}>
          <StrictSliderField name="Sales growth" label="Sales growth g" value={p.g} min={0} max={0.25} step={0.005} inputScale={100} unit="%" format={pct} onChange={set('g')} />
          <StrictSliderField name="Net margin" label="Net margin m" value={p.m} min={0.03} max={0.15} step={0.001} inputScale={100} unit="%" format={pct} onChange={set('m')} />
          <StrictSliderField name="Cash growth" label="Cash growth c" value={p.c} min={0} max={0.25} step={0.005} inputScale={100} unit="%" format={pct} onChange={set('c')} />
        </ControlGrid>
      </div>
      <Lines>
        {o.need < 0 ? <p>Surplus of {m1(-o.need)}: no outside funds needed</p> : <p>Outside funds needed: {m1(o.need)}</p>}
        {o.debt < 0 ? <p>Debt would be repaid; surplus added to cash</p> : null}
        {o.retained < 0 ? <p>Dividends exceed earnings: net worth falls</p> : null}
        <p>Balance check: {o.balanced ? 'balanced' : 'not balanced'} (total assets {m1(o.assets)} = payables + debt + net worth)</p>
      </Lines>
      <div className="mt-4">
        <StatGrid cols={3}>
          <Stat label="Net income" value={m1(o.netIncome)} />
          <Stat label="Dividends" value={m1(o.dividends)} />
          <Stat label="Payout ratio" value={pctText(o.payout, 1)} />
          <Stat label="Retained earnings" value={m1(o.retained)} />
          <Stat label="Net worth" value={m1(o.netWorth)} />
          <Stat label="Total assets" value={m1(o.assets)} />
          <Stat label="Payables" value={m1(o.payables)} />
          <Stat label="Debt plug" value={m1(o.debt)} />
          <Stat label={`Funding need (debt plug − ${APEX.debt})`} value={m1(o.need)} emphasis />
        </StatGrid>
      </div>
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
    case 'i7-1':
      return <I71Fig />
    case 'f7-4':
      return <F74Fig />
    case 'i7-2':
      return <I72Fig />
    default:
      return null
  }
}
