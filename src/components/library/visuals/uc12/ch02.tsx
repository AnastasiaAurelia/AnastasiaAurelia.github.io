import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, niceTicks } from '@/components/long-form/chart-kit'
import { ChartPlot } from '@/components/library/prob-kit'
import { ActionButton, ButtonRow, LegendItem, StrictSliderField, fmt } from '@/components/library/viz-kit'
import { Arr, Area, ChartMarker, ClipBox, EqualWrap, Fig, HRule, Inactive, Lbl, Lines, OnOff, Panel, PanelGrid, SBar, Seg, Trace, VRule, equalHeight, equalMaxWidth, signed } from './shared'
import { demandStairs, gainsPolygon, supplyStairs } from './math-ch01'
import {
  AUCTION_DEFAULTS,
  AUCTION_LAMBDA_DEFAULT,
  AUCTION_P_DEFAULT,
  AUCTION_P_RANGE,
  F23,
  F23_K,
  F23_OPT,
  F24_EQ,
  F24_SUPPLY,
  MARGINAL_BARS,
  NINTH_BUYER_DEFAULT,
  SMOOTH_MU,
  SMOOTH_U,
  TICKET_BUYERS,
  TICKET_SELLERS,
  TOTAL_UTILITY_POINTS,
  aggregateDemand,
  auctionDemands,
  cdCurve,
  clearWord,
  equilibriumFraction,
  equilibriumPrice,
  excessDemandX,
  f23Curve,
  isCycling,
  tatonnementStep,
  ticketMarket,
  totals,
  xA,
  xB,
  type AuctionParams,
  type TicketMarket,
} from './math-ch02'

type Pt = [number, number]
const sample = (f: (x: number) => number, a: number, b: number, n = 200): Pt[] => Array.from({ length: n + 1 }, (_, i) => [a + ((b - a) * i) / n, f(a + ((b - a) * i) / n)] as Pt)
const num = (v: number) => (Number.isInteger(v) ? String(v) : fmt(v, 1))

/* ───────────────────────── ticket staircase chart (f2-1, i2-1) ───────────────────────── */

function TicketChart({ m, nBuyers, label }: { m: TicketMarket; nBuyers: number; label: string }) {
  const demand = useMemo(() => demandStairs(m.r), [m.r])
  const supply = useMemo(() => supplyStairs(m.c), [m.c])
  const poly = useMemo(() => gainsPolygon(m.r, m.c, m.q), [m.r, m.c, m.q])
  const xMax = Math.max(nBuyers, m.c.length) + 0.5
  return (
    <ChartPlot
      x={[0, xMax]}
      y={[0, 60]}
      xTicks={Array.from({ length: Math.floor(xMax) + 1 }, (_, i) => i)}
      yTicks={[0, 10, 20, 30, 40, 50, 60]}
      xLabel="number of tickets"
      yLabel="price (dollars)"
      label={label}
      height={(w) => Math.min(400, Math.max(290, w * 0.64))}
    >
      {(c) => (
        <g>
          <Area pts={poly} c={c} series="lib-c4" opacity={0.2} />
          <Trace pts={demand} c={c} series="lib-c1" width={2.5} />
          <Trace pts={supply} c={c} series="lib-c2" width={2.5} />
          {m.r.map((v, k) => {
            const traded = k < m.q
            const marginalOut = k === m.q
            if (!traded && !marginalOut) return null
            return (
              <Lbl key={`b${k}`} c={c} at={[k + 0.5, v]} anchor="middle" dy={marginalOut ? 16 : -7} series="lib-c1" size={11}>
                {marginalOut ? `${num(v)} marginal` : num(v)}
              </Lbl>
            )
          })}
          {m.c.map((v, k) => {
            const traded = k < m.q
            const marginalOut = k === m.q
            if (!traded && !marginalOut) return null
            return (
              <Lbl key={`s${k}`} c={c} at={[k + 0.5, v]} anchor="middle" dy={marginalOut ? -7 : 16} series="lib-c2" size={11}>
                {marginalOut ? `${num(v)} marginal` : num(v)}
              </Lbl>
            )
          })}
          {m.q > 0 ? <Lbl c={c} at={[m.q / 2, (m.r[0] + m.c[0]) / 2 + 3]} anchor="middle" dy={-2} bold>{`gains from trade = ${num(m.gain)}`}</Lbl> : null}
          <Seg c={c} a={[m.q, m.lo]} b={[m.q, m.hi]} series="lib-c3" width={m.hi > m.lo ? 5 : 2} />
          <ChartMarker c={c} at={[m.q, m.lo]} series="lib-c3" size={3.5} />
          <ChartMarker c={c} at={[m.q, m.hi]} series="lib-c3" size={3.5} />
          <Lbl c={c} at={[m.q, (m.lo + m.hi) / 2]} anchor="end" dx={-9} dy={4} series="lib-c3" bold>
            {m.hi > m.lo ? `clearing prices ${num(m.lo)}–${num(m.hi)}` : `clearing price ${num(m.lo)}`}
          </Lbl>
        </g>
      )}
    </ChartPlot>
  )
}

/* ───────────────────────── f2-1 ───────────────────────── */

function F21() {
  const m = useMemo(() => ticketMarket(TICKET_BUYERS, TICKET_SELLERS), [])
  return (
    <Fig
      id="f2-1"
      number="2.1"
      title="Supply and demand staircases for an eight-buyer, eight-seller ticket market."
      note="Each step of the demand curve is one buyer's reservation price; each step of the supply curve is one seller's. Four tickets trade, and any price from 24 to 28 equates demand and supply; the shaded area is the total gain from trade, which does not depend on where in that interval the price falls."
    >
      <TicketChart m={m} nBuyers={8} label="Demand staircase with buyer reservation prices 50, 42, 37, 31, 24, 18, 12 and 9 and supply staircase with seller costs 5, 11, 16, 22, 28, 35, 40 and 46. Four tickets trade; every price from 24 to 28 clears the market. The shaded area between the staircases for the first four tickets is the total gain from trade, 106." />
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Demand (buyers&apos; reservation prices)</LegendItem>
        <LegendItem series="lib-c2">Supply (sellers&apos; costs)</LegendItem>
        <LegendItem series="lib-c3">Clearing prices 24–28 (thick segment at 4 tickets)</LegendItem>
        <LegendItem series="lib-c4">Gains from trade = 160 − 54 = 106</LegendItem>
      </ul>
    </Fig>
  )
}

/* ───────────────────────── i2-1 ───────────────────────── */

function I21() {
  const [buyers, setBuyers] = useState<number[]>([...TICKET_BUYERS])
  const [sellers, setSellers] = useState<number[]>([...TICKET_SELLERS])
  const [ninth, setNinth] = useState(false)
  const [ninthValue, setNinthValue] = useState(NINTH_BUYER_DEFAULT)
  const allBuyers = useMemo(() => (ninth ? [...buyers, ninthValue] : buyers), [buyers, ninth, ninthValue])
  const m = useMemo(() => ticketMarket(allBuyers, sellers), [allBuyers, sellers])
  const reset = () => {
    setBuyers([...TICKET_BUYERS])
    setSellers([...TICKET_SELLERS])
    setNinth(false)
    setNinthValue(NINTH_BUYER_DEFAULT)
  }
  const status = (rows: TicketMarket['buyerRows'], index: number) => {
    const r = rows.find((t) => t.index === index)!
    return `${r.trades ? 'trades' : 'does not trade'}${r.marginal ? ' (marginal)' : ''}`
  }
  const total = sellers.length
  const interval = m.hi > m.lo ? `Clearing prices: from ${num(m.lo)} to ${num(m.hi)}` : `Clearing price: ${num(m.lo)} (unique)`
  const setAt = (list: number[], set: (v: number[]) => void, i: number) => (v: number) => set(list.map((x, k) => (k === i ? v : x)))
  return (
    <Fig
      id="i2-1"
      number="2.2"
      kind="Interactive"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="A ticket market you can rearrange: which valuations move the price?"
      note="Drag any valuation and watch the clearing interval. The price is pinned by the marginal traders, the last buyer and seller in and the first buyer and seller out; the top buyer and the bottom seller can move freely without changing it."
    >
      <TicketChart m={m} nBuyers={allBuyers.length} label={`Demand and supply staircases recomputed live: ${m.q} tickets trade, clearing prices ${num(m.lo)} to ${num(m.hi)}, total gain from trade ${num(m.gain)}`} />
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Demand (buyers)</LegendItem>
        <LegendItem series="lib-c2">Supply (sellers)</LegendItem>
        <LegendItem series="lib-c3">Clearing interval at the traded quantity</LegendItem>
      </ul>
      <div className="mt-5">
        <StatGrid cols={4}>
          <Stat label="Tickets traded q" value={String(m.q)} />
          <Stat label={m.hi > m.lo ? 'Clearing prices' : 'Clearing price'} value={m.hi > m.lo ? `${num(m.lo)} to ${num(m.hi)}` : `${num(m.lo)} (unique)`} emphasis />
          <Stat label="Gain from trade G" value={`$${num(m.gain)}`} />
          <Stat label="Top-8 check" value={m.topCheck ? '✓' : '✗'} sub={`the ticket holders are the ${total} highest valuations`} />
        </StatGrid>
      </div>
      <Lines>
        <p>{interval}</p>
        {m.q === 0 ? <p>No trade: every buyer values a ticket below every seller. Any price from r₍₁₎ = {num(m.lo)} to c₍₁₎ = {num(m.hi)} clears the market (nobody wants to trade).</p> : null}
        {m.q === total ? <p>All eight tickets trade.</p> : null}
        {m.topCheck ? <p>Top-8 check: the ticket holders are the 8 highest valuations ✓</p> : null}
      </Lines>
      <p className="label-mono mt-5 text-ink-muted">Valuations (dollars)</p>
      <div className="mt-2 flex flex-wrap gap-1.5" role="list" aria-label="All valuations sorted from highest to lowest; filled chips are the ticket holders after trade">
        {m.chips.map((chip, i) => (
          <span
            key={i}
            role="listitem"
            title={`${chip.side === 'buyer' ? 'buyer' : 'seller'} ${chip.value}${chip.holder ? ', holds a ticket after trade' : ''}`}
            className="rounded-sm border-2 px-2 py-0.5 text-sm"
            style={{ borderColor: `var(--${chip.side === 'buyer' ? 'lib-c1' : 'lib-c2'})`, background: chip.holder ? `var(--${chip.side === 'buyer' ? 'lib-c1' : 'lib-c2'})` : 'transparent', color: chip.holder ? 'var(--color-paper)' : 'var(--color-ink)' }}
          >
            {num(chip.value)}
            <span className="sr-only">{chip.holder ? ' holder' : ''}</span>
          </span>
        ))}
      </div>
      <p className="mt-1 text-sm text-ink-muted">Chip colour matches the chart (buyers like demand, sellers like supply); filled chips hold a ticket after trade.</p>
      <div className="mt-5 space-y-6">
        <div>
          <p className="label-mono mb-3 text-ink-muted">Buyers&apos; values</p>
          <ControlGrid max={2}>
            {buyers.map((v, i) => (
              <StrictSliderField key={i} name={`Buyer ${i + 1}`} label={`Buyer b${i + 1} value`} value={v} min={0} max={60} step={1} unit="$" hint={status(m.buyerRows, i)} onChange={setAt(buyers, setBuyers, i)} format={(x) => `$${x}`} />
            ))}
          </ControlGrid>
        </div>
        <div>
          <p className="label-mono mb-3 text-ink-muted">Sellers&apos; values</p>
          <ControlGrid max={2}>
            {sellers.map((v, i) => (
              <StrictSliderField key={i} name={`Seller ${i + 1}`} label={`Seller s${i + 1} value`} value={v} min={0} max={60} step={1} unit="$" hint={status(m.sellerRows, i)} onChange={setAt(sellers, setSellers, i)} format={(x) => `$${x}`} />
            ))}
          </ControlGrid>
        </div>
        <div className="space-y-4">
          <OnOff label="Add a 9th buyer" value={ninth} onChange={setNinth} />
          {ninth ? (
            <ControlGrid max={2}>
              <StrictSliderField name="Buyer 9" label="Buyer b9 value" value={ninthValue} min={0} max={60} step={1} unit="$" hint={status(m.buyerRows, buyers.length)} onChange={setNinthValue} format={(x) => `$${x}`} />
            </ControlGrid>
          ) : null}
        </div>
        <ResetButton onClick={reset} />
      </div>
    </Fig>
  )
}

/* ───────────────────────── f2-2 ───────────────────────── */

function F22() {
  const smoothU = useMemo(() => sample(SMOOTH_U, 0, 120), [])
  const smoothMU = useMemo(() => sample(SMOOTH_MU, 0, 120), [])
  const slopes = [44, 40, 36, 0]
  return (
    <Fig
      id="f2-2"
      number="2.3"
      title="Total utility and marginal utility, from a three-ticket buyer to a smooth concave function."
      note="Left: total utility of a buyer who values a first, second and third ticket at 44, 40 and 36, and (inset) the smooth concave u(x) = 100x − x²/2. Right: the corresponding marginal utilities; at any price, the buyer purchases the units whose marginal utility exceeds the price."
    >
      <PanelGrid>
        <Panel title="Total utility" footer="Inset: u(x) = 100x − x²/2, a smooth concave utility; it peaks at x = 100 (satiation).">
          <ChartPlot
            x={[0, 4]}
            y={[0, 130]}
            xTicks={[0, 1, 2, 3, 4]}
            yTicks={[0, 40, 80, 120]}
            xLabel="tickets x"
            yLabel="utility"
            label="Total utility of a buyer with marginal values 44, 40 and 36: points 0, 44, 84, 120 and 120 at 0 to 4 tickets joined by straight segments with slopes 44, 40, 36 and 0"
            height={(w) => Math.min(280, Math.max(220, w * 0.7))}
          >
            {(c) => (
              <g>
                <Trace pts={TOTAL_UTILITY_POINTS} c={c} series="lib-c1" width={2.5} />
                {TOTAL_UTILITY_POINTS.map((p) => (
                  <ChartMarker key={p[0]} c={c} at={p} series="lib-c1" size={4.5} />
                ))}
                {slopes.map((s, i) => (
                  <Lbl key={i} c={c} at={[i + 0.5, (TOTAL_UTILITY_POINTS[i][1] + TOTAL_UTILITY_POINTS[i + 1][1]) / 2]} anchor="middle" dy={i === 3 ? -9 : 17} dx={i === 3 ? 0 : 8} series="lib-c1" size={11}>{`slope ${s}`}</Lbl>
                ))}
              </g>
            )}
          </ChartPlot>
          <div className="mt-4" />
          <ChartPlot
            x={[0, 120]}
            y={[0, 5200]}
            xTicks={[0, 20, 40, 60, 80, 100, 120]}
            yTicks={[0, 1000, 2000, 3000, 4000, 5000]}
            xLabel="tickets x (inset)"
            yLabel="utility"
            label="Inset: the smooth concave utility u of x equals 100 x minus x squared over 2 on 0 to 120 tickets, rising to its maximum 5000 at x = 100 and falling after it"
            height={(w) => Math.min(230, Math.max(180, w * 0.5))}
          >
            {(c) => (
              <g>
                <Trace pts={smoothU} c={c} series="lib-c2" width={2.5} />
                <VRule c={c} x={100} series="muted" />
                <ChartMarker c={c} at={[100, 5000]} series="lib-c2" shape="diamond" size={4.5} />
                <Lbl c={c} at={[100, 5000]} anchor="end" dx={-10} dy={4} series="lib-c2" bold>satiation (100, 5000)</Lbl>
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Marginal utility" footer="Inset: u′(x) = 100 − x, falling linearly and crossing zero at x = 100.">
          <ChartPlot
            x={[0, 4]}
            y={[0, 50]}
            xTicks={[0, 1, 2, 3, 4]}
            yTicks={[0, 10, 20, 30, 40, 50]}
            xLabel="tickets x"
            yLabel="marginal utility ($/ticket)"
            label="Marginal utility bars of height 44, 40 and 36 for the first, second and third ticket, with a dashed price line at 42: only the first bar is above it, so the buyer buys one ticket"
            height={(w) => Math.min(280, Math.max(240, w * 0.7))}
          >
            {(c) => (
              <g>
                {MARGINAL_BARS.map((v, i) => (
                  <g key={i}>
                    <SBar c={c} x={i + 0.5} w={0.9} to={v} series="lib-c1" opacity={v > 42 ? 0.85 : 0.35} title={`Ticket ${i + 1}: marginal utility ${v}`} />
                    <Lbl c={c} at={[i + 0.5, v]} anchor="middle" dy={-6} series="lib-c1" size={11}>{String(v)}</Lbl>
                  </g>
                ))}
                <HRule c={c} y={42} series="lib-c3" width={2} />
                <Lbl c={c} at={[4, 42]} anchor="end" dx={-4} dy={-7} series="lib-c3" bold>price 42: buy 1</Lbl>
              </g>
            )}
          </ChartPlot>
          <div className="mt-4" />
          <ChartPlot
            x={[0, 120]}
            y={[-20, 100]}
            xTicks={[0, 20, 40, 60, 80, 100, 120]}
            yTicks={[-20, 0, 20, 40, 60, 80, 100]}
            xLabel="tickets x (inset)"
            yLabel="marginal utility"
            label="Inset: the marginal utility 100 minus x, a straight line falling from 100 at x = 0 to minus 20 at x = 120 and crossing zero at x = 100"
            height={(w) => Math.min(230, Math.max(180, w * 0.5))}
          >
            {(c) => (
              <g>
                <HRule c={c} y={0} series="muted" dashed={false} width={1} />
                <Trace pts={smoothMU} c={c} series="lib-c2" width={2.5} />
                <ChartMarker c={c} at={[100, 0]} series="lib-c2" shape="diamond" size={4.5} />
                <Lbl c={c} at={[100, 0]} anchor="end" dx={-10} dy={-9} series="lib-c2" bold>zero at x = 100</Lbl>
              </g>
            )}
          </ChartPlot>
        </Panel>
      </PanelGrid>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Discrete three-ticket buyer</LegendItem>
        <LegendItem series="lib-c2">Smooth concave utility (insets)</LegendItem>
        <LegendItem series="lib-c3">Price line (dashed)</LegendItem>
      </ul>
    </Fig>
  )
}

/* ───────────────────────── f2-3 ───────────────────────── */

function F23Fig() {
  const k0 = useMemo(() => sample(f23Curve(F23_K.endowment), 0.8, 12), [])
  const k1 = useMemo(() => sample(f23Curve(F23_K.chosen), 0.8, 12), [])
  const k2 = useMemo(() => sample(f23Curve(F23_K.unreachable), 0.8, 12), [])
  const budget: Pt[] = [[0, 22], [11, 0]]
  return (
    <Fig
      id="f2-3"
      number="2.4"
      title="The best affordable bundle: an indifference curve tangent to the budget line."
      note="The agent with endowment (6, 10) faces prices (2, 1). Her chosen bundle is where the highest attainable indifference curve touches the budget line; there the marginal rate of substitution y/(2x) equals the price ratio 2."
    >
      <ChartPlot
        x={[0, 12]}
        y={[0, 24]}
        xTicks={[0, 2, 4, 6, 8, 10, 12]}
        yTicks={[0, 4, 8, 12, 16, 20, 24]}
        xLabel="good X"
        yLabel="good Y"
        label="Budget line 2x plus y equals 22 and three indifference curves x y squared equal to 600 through the endowment (6, 10), 788.7 tangent to the line at (11/3, 44/3), and 1100 above the line and unaffordable. An arrow from the endowment to the tangent point shows selling 7/3 units of X and buying 14/3 units of Y."
        height={(w) => Math.min(420, Math.max(300, w * 0.7))}
      >
        {(c) => (
          <g>
            <ClipBox c={c}>
              <Trace pts={k2} c={c} series="lib-c4" width={2.25} dotted />
              <Trace pts={k0} c={c} series="lib-c2" width={2.25} dashed />
              <Trace pts={budget} c={c} series="lib-c1" width={2.5} />
              <Trace pts={k1} c={c} series="lib-c3" width={3.5} />
            </ClipBox>
            <Arr c={c} from={F23.endowment} to={F23_OPT} series="muted" />
            <Lbl c={c} at={[(F23.endowment[0] + F23_OPT[0]) / 2, (F23.endowment[1] + F23_OPT[1]) / 2]} dx={9} dy={-4} size={11}>sell 7/3 X, buy 14/3 Y</Lbl>
            <ChartMarker c={c} at={F23.endowment} series="lib-ink" shape="ring" size={5.5} />
            <Lbl c={c} at={F23.endowment} anchor="end" dx={-9} dy={18} bold>endowment e</Lbl>
            <ChartMarker c={c} at={F23_OPT} series="lib-c3" size={6} />
            <Lbl c={c} at={F23_OPT} anchor="end" dx={-9} dy={-9} bold>(11/3, 44/3)</Lbl>
            <Lbl c={c} at={[9.5, 3]} dx={8} dy={4} series="lib-c1" size={11}>2x + y = 22</Lbl>
            <Lbl c={c} at={[9, f23Curve(F23_K.endowment)(9)]} dx={0} dy={16} anchor="middle" series="lib-c2" size={11}>through endowment</Lbl>
            <Lbl c={c} at={[8, f23Curve(F23_K.chosen)(8)]} dx={0} dy={-8} anchor="middle" series="lib-c3" size={11} bold>tangent: chosen bundle</Lbl>
            <Lbl c={c} at={[6.5, f23Curve(F23_K.unreachable)(6.5)]} dx={0} dy={-8} anchor="middle" series="lib-c4" size={11}>unaffordable</Lbl>
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Budget line 2x + y = 22</LegendItem>
        <LegendItem series="lib-c2">x·y² = 600, through the endowment (dashed)</LegendItem>
        <LegendItem series="lib-c3">x·y² = 21296/27 ≈ 788.74, tangent (thick)</LegendItem>
        <LegendItem series="lib-c4">x·y² = 1100, unaffordable (dotted)</LegendItem>
      </ul>
      <p className="mt-2 text-sm text-ink-muted">Tangency check: the slope of x·y² = K at (11/3, 44/3) is −y/(2x) = −2, the slope of the budget line.</p>
    </Fig>
  )
}

/* ───────────────────────── f2-4 ───────────────────────── */

function F24() {
  const A = useMemo<Pt[]>(() => [[xA(0), 0], [0, 60]], [])
  const B = useMemo<Pt[]>(() => [[xB(0), 0], [0, 40]], [])
  const agg = useMemo<Pt[]>(() => [[aggregateDemand(0), 0], [aggregateDemand(40), 40], [0, 60]], [])
  return (
    <Fig
      id="f2-4"
      number="2.5"
      title="Individual demands, aggregate demand and fixed supply in a quasi-linear exchange economy."
      note="Each agent demands X until her marginal utility α − x falls to the price. Adding the demands horizontally gives aggregate demand, which meets the fixed supply of 60 units at p_x/p_y = 20; there A holds 40 units and B holds 20."
    >
      <ChartPlot
        x={[0, 105]}
        y={[0, 65]}
        xTicks={[0, 20, 40, 60, 80, 100]}
        yTicks={[0, 10, 20, 30, 40, 50, 60]}
        xLabel="quantity of X"
        yLabel="price of X (units of Y)"
        label="Demand of agent A, x equals 60 minus p, demand of agent B, x equals 40 minus p, their sum, with a kink at quantity 20 and price 40, and a vertical supply line at quantity 60. The equilibrium is at quantity 60 and price 20, where A holds 40 and B holds 20."
        height={(w) => Math.min(420, Math.max(300, w * 0.68))}
      >
        {(c) => (
          <g>
            <Trace pts={A} c={c} series="lib-c1" width={1.75} />
            <Trace pts={B} c={c} series="lib-c2" width={1.75} />
            <Trace pts={agg} c={c} series="lib-c3" width={3.5} />
            <Seg c={c} a={[F24_SUPPLY, 0]} b={[F24_SUPPLY, 65]} series="lib-c4" width={3} />
            <Seg c={c} a={[0, F24_EQ[1]]} b={F24_EQ} series="muted" dashed />
            <Seg c={c} a={[F24_EQ[0], 0]} b={F24_EQ} series="muted" dashed />
            <ChartMarker c={c} at={[20, 20]} series="lib-c2" size={4.5} />
            <ChartMarker c={c} at={[40, 20]} series="lib-c1" size={4.5} />
            <ChartMarker c={c} at={F24_EQ} series="lib-ink" size={6} />
            <Lbl c={c} at={[20, 20]} anchor="middle" dy={-9} series="lib-c2" size={11}>x^B = 20</Lbl>
            <Lbl c={c} at={[40, 20]} anchor="middle" dy={-9} series="lib-c1" size={11}>x^A = 40</Lbl>
            <Lbl c={c} at={F24_EQ} dx={9} dy={18} bold>equilibrium (60, 20)</Lbl>
            <ChartMarker c={c} at={[20, 40]} series="lib-c3" shape="diamond" size={4.5} />
            <Lbl c={c} at={[20, 40]} dx={10} dy={-8} size={11}>B drops out above p = 40</Lbl>
            <Lbl c={c} at={[2, 58]} dx={0} dy={-6} series="lib-c1" size={11}>x^A</Lbl>
            <Lbl c={c} at={[2, 38]} dx={0} dy={-6} series="lib-c2" size={11}>x^B</Lbl>
            <Lbl c={c} at={[92, 8]} dx={0} dy={-8} anchor="middle" series="lib-c3" size={11}>aggregate</Lbl>
            <Lbl c={c} at={[60, 58]} dx={7} dy={0} series="lib-c4" size={11}>supply = 60</Lbl>
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">A: x^A(p) = max(60 − p, 0)</LegendItem>
        <LegendItem series="lib-c2">B: x^B(p) = max(40 − p, 0)</LegendItem>
        <LegendItem series="lib-c3">Aggregate: 100 − 2p up to p = 40, then 60 − p</LegendItem>
        <LegendItem series="lib-c4">Fixed supply: 60 units</LegendItem>
      </ul>
    </Fig>
  )
}

/* ───────────────────────── i2-2 ───────────────────────── */

const tickStep = (E: number) => (E <= 6 ? 1 : E <= 12 ? 2 : 5)
const ticksUpTo = (E: number) => {
  const s = tickStep(E)
  const out: number[] = []
  for (let v = 0; v <= E + 1e-9; v += s) out.push(Number(v.toFixed(6)))
  return out
}

interface Run {
  p: number
  hist: number[]
  iter: number
  last: number | null
}
const freshRun = (p: number): Run => ({ p, hist: [p], iter: 0, last: null })

function I22() {
  const [a, setA] = useState<AuctionParams>(AUCTION_DEFAULTS)
  const [lambda, setLambda] = useState(AUCTION_LAMBDA_DEFAULT)
  const [run, setRun] = useState<Run>(freshRun(AUCTION_P_DEFAULT))
  const [note, setNote] = useState<string | null>(null)
  const p = run.p
  const { Ex, Ey } = totals(a)
  const noX = Ex <= 0
  const noY = !noX && Ey <= 0
  const degenerate = noX || noY
  const d = useMemo(() => auctionDemands(a, p), [a, p])
  const pStar = useMemo(() => equilibriumPrice(a), [a])
  const frac = useMemo(() => equilibriumFraction(a), [a])
  const inRange = pStar !== null && pStar >= AUCTION_P_RANGE[0] - 1e-9 && pStar <= AUCTION_P_RANGE[1] + 1e-9
  const cycling = !degenerate && isCycling(a, run.hist)
  const nextStep = tatonnementStep(a, run.p, lambda)
  const setParam = (key: keyof AuctionParams) => (v: number) => {
    setA((prev) => ({ ...prev, [key]: v }))
    setRun((r) => freshRun(r.p))
    setNote(null)
  }
  const setPrice = (v: number) => {
    setRun(freshRun(v))
    setNote(null)
  }
  const step = (count: number) => {
    let cur = run
    let msg: string | null = null
    for (let i = 0; i < count; i++) {
      const r = tatonnementStep(a, cur.p, lambda)
      if (!r.ok) {
        msg = `Step would leave the price range (p would be ${fmt(r.wouldBe, 3)}); reduce λ`
        break
      }
      cur = { p: r.p, hist: [...cur.hist, r.p], iter: cur.iter + 1, last: r.step }
    }
    setRun(cur)
    setNote(msg)
  }
  const reset = () => {
    setA(AUCTION_DEFAULTS)
    setLambda(AUCTION_LAMBDA_DEFAULT)
    setRun(freshRun(AUCTION_P_DEFAULT))
    setNote(null)
  }
  const coincide = !degenerate && Math.abs(d.zx) < 0.0005 && Math.abs(d.zy) < 0.0005
  const cPt: Pt = [d.xC, d.yC]
  const dPt: Pt = [Ex - d.xD, Ey - d.yD]
  const cCurve = useMemo(() => (degenerate ? null : cdCurve(a.aC, d.xC, d.yC)), [a.aC, d.xC, d.yC, degenerate])
  const dCurveFn = useMemo(() => (degenerate ? null : cdCurve(a.aD, d.xD, d.yD)), [a.aD, d.xD, d.yD, degenerate])
  const cPts = useMemo(() => (cCurve ? sample(cCurve, Math.max(Ex * 0.02, 0.01), Ex * 1.05, 160) : []), [cCurve, Ex])
  const dPts = useMemo(() => {
    if (!dCurveFn) return []
    // D's curve in C's coordinates: (Ex − x', Ey − y'(x')).
    return sample((x) => x, Math.max(Ex * 0.02, 0.01), Ex * 1.05, 160).map(([x]) => [Ex - x, Ey - dCurveFn(x)] as Pt)
  }, [dCurveFn, Ex, Ey])
  const pad = Math.max(Ex, Ey) * 0.08 + 0.1
  const bx: [number, number] = [-pad, Ex + pad]
  const by: [number, number] = [-pad, Ey + pad]
  const spanX = bx[1] - bx[0]
  const spanY = by[1] - by[0]
  const D0 = (1 - a.aC) * a.eCx + (1 - a.aD) * a.eDx
  const ym = Math.max(1.3 * D0 + 0.5, 1)
  const zCurve = useMemo(() => sample((q) => excessDemandX(a, q), AUCTION_P_RANGE[0], AUCTION_P_RANGE[1], 240), [a])
  const wordOf = (z: number) => (clearWord(z) === 'clears' ? 'clears' : clearWord(z))
  const lines = (
    <>
      <p>Excess demand z<sub>x</sub> = {signed(d.zx, 3)} ({wordOf(d.zx)}); z<sub>y</sub> = {signed(d.zy, 3)} ({wordOf(d.zy)}).</p>
      <p>Walras check p·z<sub>x</sub> + z<sub>y</sub> = {fmt(d.walras, 3)}</p>
    </>
  )
  return (
    <Fig
      id="i2-2"
      number="2.6"
      kind="Interactive"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="Be the auctioneer: announce a price and watch demands, excess demand and Walras's law in a Cobb–Douglas economy."
      note="The box has width equal to total X and height equal to total Y; any point in it is a way to split the goods between C and D. At an arbitrary price the two agents' wishes do not match, but the value of total excess demand is always zero; at the equilibrium price their demanded points coincide."
    >
      {noX ? <p className="rounded-sm border border-line-strong px-3 py-2 text-sm text-ink" role="status">There is no X in this economy, so its price is not determined.</p> : null}
      {noY ? <p className="rounded-sm border border-line-strong px-3 py-2 text-sm text-ink" role="status">There is no Y in this economy; choose X as numeraire instead.</p> : null}
      {!degenerate ? (
        <PanelGrid>
          <Panel title="Edgeworth box" footer={d.wC <= 0 || d.wD <= 0 ? <>{d.wC <= 0 ? 'C has nothing to trade (zero wealth): her point is her origin. ' : ''}{d.wD <= 0 ? 'D has nothing to trade (zero wealth): her point is her origin.' : ''}</> : undefined}>
            <EqualWrap maxWidth={equalMaxWidth(spanX, spanY, 400)}>
              <ChartPlot
                x={bx}
                y={by}
                xTicks={ticksUpTo(Ex)}
                yTicks={ticksUpTo(Ey)}
                xLabel="C's X (D's X is measured from the right)"
                yLabel="C's Y"
                label={`Edgeworth box of width ${fmt(Ex, 1)} and height ${fmt(Ey, 1)}. At price ${fmt(p, 2)} the budget line passes through the endowment; C demands (${fmt(d.xC, 3)}, ${fmt(d.yC, 3)}) and D demands (${fmt(d.xD, 3)}, ${fmt(d.yD, 3)}) in her own coordinates${coincide ? '; the two demanded points coincide, so markets clear' : ''}.`}
                height={equalHeight(spanX, spanY, 108, 60)}
              >
                {(c) => (
                  <g>
                    <Trace pts={[[0, 0], [Ex, 0], [Ex, Ey], [0, Ey], [0, 0]]} c={c} series="muted" width={1.5} />
                    <ClipBox c={c}>
                      {cPts.length ? <Trace pts={cPts} c={c} series="lib-c1" width={1.25} opacity={0.5} /> : null}
                      {dPts.length ? <Trace pts={dPts} c={c} series="lib-c2" width={1.25} opacity={0.5} /> : null}
                      <Trace pts={[[-pad, a.eCy + p * (a.eCx + pad)], [Ex + pad, a.eCy - p * (Ex + pad - a.eCx)]]} c={c} series="lib-c3" width={2} />
                    </ClipBox>
                    <ChartMarker c={c} at={[a.eCx, a.eCy]} series="lib-ink" shape="square" size={4.5} title="endowment" />
                    {coincide ? (
                      <g>
                        <ChartMarker c={c} at={cPt} series="lib-c1" size={5} />
                        <ChartMarker c={c} at={cPt} series="lib-c3" shape="ring" size={10} />
                        <Lbl c={c} at={cPt} dx={14} dy={-10} bold>markets clear</Lbl>
                      </g>
                    ) : (
                      <g>
                        <ChartMarker c={c} at={cPt} series="lib-c1" size={5.5} title="C's demanded point" />
                        <ChartMarker c={c} at={dPt} series="lib-c2" shape="square" size={5} title="D's demanded point (in C's coordinates)" />
                        <Lbl c={c} at={cPt} dx={9} dy={-8} series="lib-c1" size={11} bold>C</Lbl>
                        <Lbl c={c} at={dPt} dx={9} dy={-8} series="lib-c2" size={11} bold>D</Lbl>
                      </g>
                    )}
                    <Lbl c={c} at={[a.eCx, a.eCy]} dx={-7} dy={16} anchor="end" size={11}>endowment</Lbl>
                    <Lbl c={c} at={[0, 0]} dx={4} dy={-7} size={11}>C&apos;s origin</Lbl>
                    <Lbl c={c} at={[Ex, Ey]} anchor="end" dx={-4} dy={14} size={11}>D&apos;s origin</Lbl>
                  </g>
                )}
              </ChartPlot>
            </EqualWrap>
          </Panel>
          <Panel title="Excess demand for X">
            <ChartPlot
              x={AUCTION_P_RANGE}
              y={[-ym, ym]}
              xTicks={[0.05, 1, 2, 3, 4, 5]}
              yTicks={niceTicks(-ym, ym, 5)}
              xFormat={(v) => (v === 0.05 ? '0.05' : String(v))}
              yFormat={(v) => fmt(v, v === Math.round(v) ? 0 : 1)}
              xLabel="announced price p (units of Y per X)"
              yLabel="excess demand z_x"
              label={`Excess demand for X as a function of the announced price from 0.05 to 5: positive below the equilibrium price${pStar !== null ? ` ${fmt(pStar, 4)}` : ''} and negative above. The current price is ${fmt(p, 2)}.`}
              height={(w) => Math.min(380, Math.max(260, w * 0.66))}
            >
              {(c) => (
                <g>
                  <HRule c={c} y={0} series="muted" dashed={false} width={1} />
                  <ClipBox c={c}>
                    <Trace pts={zCurve} c={c} series="lib-c1" width={2.5} />
                  </ClipBox>
                  <VRule c={c} x={p} series="lib-c3" dashed={false} width={2} />
                  {Math.abs(d.zx) <= ym ? <ChartMarker c={c} at={[p, d.zx]} series="lib-c3" size={5} /> : null}
                  {pStar !== null && inRange ? (
                    <g>
                      <ChartMarker c={c} at={[pStar, 0]} series="lib-c4" shape="diamond" size={5.5} title="equilibrium price" />
                      <Lbl c={c} at={[pStar, 0]} dx={9} dy={-10} series="lib-c4" bold>{`p* = ${fmt(pStar, 3)}`}</Lbl>
                    </g>
                  ) : null}
                </g>
              )}
            </ChartPlot>
          </Panel>
        </PanelGrid>
      ) : null}
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">C (circle): demanded bundle and indifference curve</LegendItem>
        <LegendItem series="lib-c2">D (square): demanded bundle in C&apos;s coordinates</LegendItem>
        <LegendItem series="lib-c3">Budget line through the endowment / current price</LegendItem>
        <LegendItem series="lib-c4">Equilibrium price p*</LegendItem>
      </ul>
      <div className="mt-5">
        <Inactive off={degenerate}>
          <ControlGrid max={3}>
            <StrictSliderField name="Price" label="Announced price p (units of Y per X)" value={p} min={AUCTION_P_RANGE[0]} max={AUCTION_P_RANGE[1]} step={0.01} onChange={setPrice} format={(v) => fmt(v, 2)} />
            <StrictSliderField name="Step size λ" label="Step size λ" value={lambda} min={0.05} max={1} step={0.05} onChange={setLambda} format={(v) => fmt(v, 2)} />
          </ControlGrid>
        </Inactive>
        <div className="mt-6">
          <ControlGrid max={3}>
            <StrictSliderField name="a_C" label="C's taste for X, a_C" value={a.aC} min={0.05} max={0.95} step={0.05} onChange={setParam('aC')} format={(v) => fmt(v, 2)} />
            <StrictSliderField name="a_D" label="D's taste for X, a_D" value={a.aD} min={0.05} max={0.95} step={0.05} onChange={setParam('aD')} format={(v) => fmt(v, 2)} />
            <StrictSliderField name="e_C,x" label="C's endowment of X" value={a.eCx} min={0} max={10} step={0.5} onChange={setParam('eCx')} format={(v) => fmt(v, 1)} />
            <StrictSliderField name="e_C,y" label="C's endowment of Y" value={a.eCy} min={0} max={10} step={0.5} onChange={setParam('eCy')} format={(v) => fmt(v, 1)} />
            <StrictSliderField name="e_D,x" label="D's endowment of X" value={a.eDx} min={0} max={10} step={0.5} onChange={setParam('eDx')} format={(v) => fmt(v, 1)} />
            <StrictSliderField name="e_D,y" label="D's endowment of Y" value={a.eDy} min={0} max={10} step={0.5} onChange={setParam('eDy')} format={(v) => fmt(v, 1)} />
          </ControlGrid>
        </div>
        <ButtonRow label="Auctioneer actions">
          <ActionButton disabled={degenerate} onClick={() => step(1)}>Tâtonnement step</ActionButton>
          <ActionButton disabled={degenerate} onClick={() => step(10)}>Run 10 steps</ActionButton>
          <ActionButton
            disabled={degenerate || pStar === null || !inRange}
            onClick={() => {
              if (pStar !== null) setPrice(Number(pStar.toFixed(6)))
            }}
          >
            Jump to equilibrium
          </ActionButton>
          <ResetButton onClick={reset} />
        </ButtonRow>
      </div>
      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[20rem] border-collapse text-sm">
          <caption className="sr-only">Wealth and demanded bundle of each agent at the announced price</caption>
          <thead>
            <tr className="border-b border-line-strong text-left text-ink-muted">
              <th scope="col" className="py-1 pr-3 font-normal">Agent</th>
              <th scope="col" className="py-1 pr-3 font-normal">Wealth w</th>
              <th scope="col" className="py-1 pr-3 font-normal">X demanded</th>
              <th scope="col" className="py-1 font-normal">Y demanded</th>
            </tr>
          </thead>
          <tbody aria-live="polite">
            <tr className="border-b border-line">
              <th scope="row" className="py-1 pr-3 text-left font-normal">C</th>
              <td className="pr-3">w<sup>C</sup> = {fmt(d.wC, 3)}</td>
              <td className="pr-3">x<sup>C</sup> = {fmt(d.xC, 3)}</td>
              <td>y<sup>C</sup> = {fmt(d.yC, 3)}</td>
            </tr>
            <tr>
              <th scope="row" className="py-1 pr-3 text-left font-normal">D</th>
              <td className="pr-3">w<sup>D</sup> = {fmt(d.wD, 3)}</td>
              <td className="pr-3">x<sup>D</sup> = {fmt(d.xD, 3)}</td>
              <td>y<sup>D</sup> = {fmt(d.yD, 3)}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <Lines>
        {lines}
        <p>
          {noX ? 'Equilibrium price p*: not determined (no X).' : noY ? 'Equilibrium price p*: not determined (no Y; choose X as numeraire).' : pStar === null ? 'Equilibrium price p*: not defined.' : <>Equilibrium price p* = {fmt(pStar, 4)}{frac ? ` (= ${frac})` : ''}{inRange ? '' : ' — outside slider range'}</>}
        </p>
        <p>Iteration {run.iter}; last λ·z<sub>x</sub> = {run.last === null ? '—' : signed(run.last, 4)}</p>
        {!degenerate ? (
          <p>
            {nextStep.ok
              ? `Next step with λ = ${fmt(lambda, 2)}: p moves by ${signed(nextStep.step, 4)} to ${fmt(nextStep.p, 4)}.`
              : `Next step with λ = ${fmt(lambda, 2)} would leave the price range (p would be ${fmt(nextStep.wouldBe, 3)}); reduce λ.`}
          </p>
        ) : null}
        {cycling ? <p>Price is cycling: it has returned to an earlier value (to 4 decimals) without clearing the market. Try a smaller λ.</p> : null}
        {note ? <p role="status">{note}</p> : null}
      </Lines>
    </Fig>
  )
}

export function Ch02Visual({ id }: { id: string }) {
  switch (id) {
    case 'f2-1':
      return <F21 />
    case 'i2-1':
      return <I21 />
    case 'f2-2':
      return <F22 />
    case 'f2-3':
      return <F23Fig />
    case 'f2-4':
      return <F24 />
    case 'i2-2':
      return <I22 />
    default:
      return null
  }
}
