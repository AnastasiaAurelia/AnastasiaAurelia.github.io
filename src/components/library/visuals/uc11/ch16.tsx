import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, Toggle, niceTicks } from '@/components/long-form/chart-kit'
import { ButtonRow, LegendItem, StrictSliderField, fmt } from '@/components/library/viz-kit'
import { ChartPlot, HaloText, seriesColour, type ChartCtx } from '@/components/library/prob-kit'
import { Fig, Lines, Panel, PanelGrid, money } from './shared'
import { Area, ClipBox, HRule, Trace, VRule, sample } from './chart'
import { ChartMarker } from './bars'
import { SBar, VBracket } from './draw'
import { LineKey } from './labels'
import {
  ASKS,
  ASK_DEPTH,
  BIDS,
  BID_DEPTH,
  F161,
  F163,
  I161_DEFAULT,
  I162_DEFAULT,
  MID,
  askQuote,
  bidQuote,
  breakEvenSpread,
  eventLoss,
  futuresLoss,
  hedge,
  staircase,
  walkBook,
  type Side,
} from './math-ch16'

const range = (a: number, b: number) => `Allowed range: ${a} to ${b}`
const usd = (v: number) => `${v < 0 ? '−' : ''}$${money(Math.abs(v), 0)}`
const mil = (v: number) => (Math.abs(v) < 5e3 ? '0.00' : `${v > 0 ? '+' : '−'}${(Math.abs(v) / 1e6).toFixed(2)}`)
const int = (v: number) => money(v, 0)

/* ───────────── f16-1 ───────────── */

function F161Fig() {
  const h = hedge(F161.L, F161.p, F161.N)
  const groups = [
    { name: 'Event occurs', vals: [h.exposureEvent, h.contractsEvent, h.event] },
    { name: 'No event', vals: [h.exposureNo, h.contractsNo, h.noEvent] },
  ]
  const series = ['lib-c1', 'lib-c2', 'lib-c3'] as const
  const ticks = [-6, -5, -4, -3, -2, -1, 0, 1, 2, 3].map((v) => v * 1e6)
  return (
    <Fig
      id="f16-1"
      number="16.1"
      evidence="FORMAL MODEL"
      title="A full hedge turns two very different outcomes into one equal, certain loss."
      note="Bars show profit and loss in millions of dollars in each of the two outcomes. The exposure is a $5 million loss if the event occurs. Buying 5 million Yes contracts at 0.45 costs $2.25 million, and the total is the same in both outcomes."
    >
      <ChartPlot
        x={[0, 2]}
        y={[-6e6, 3e6]}
        xTicks={[0.5, 1.5]}
        xFormat={(v) => (v < 1 ? 'Event occurs' : 'No event')}
        yTicks={ticks}
        yFormat={(v) => String(v / 1e6)}
        yLabel="profit and loss ($ millions)"
        padRight={92}
        height={(w) => Math.min(380, Math.max(300, w * 0.7))}
        label="Grouped bars of profit and loss in millions of dollars. If the event occurs: exposure alone minus 5.00, Yes contracts alone plus 2.75, total minus 2.25. If no event: exposure alone 0.00, contracts alone minus 2.25, total minus 2.25. The range of the exposure alone is 5.00; the range of the total is 0."
      >
        {(c: ChartCtx) => {
          const narrow = c.width < 440
          return (
            <g>
              <HRule c={c} y={0} series="muted" dashed={false} width={1.25} />
              {groups.map((g, gi) =>
                g.vals.map((v, si) => {
                  const x = gi + 0.5 + (si - 1) * 0.29
                  const lab = mil(v)
                  const extra = narrow && si === 2 && gi === 1 ? 13 : 0
                  const y = v >= 0 ? c.sy(v) - 5 : c.sy(v) + 14 + extra
                  return (
                    <g key={`${gi}-${si}`}>
                      <SBar c={c} x={x} w={0.26} to={v} series={series[si]} title={`${g.name}: ${lab} million`} />
                      <HaloText x={c.sx(x)} y={Math.abs(v) < 5e3 ? c.sy(0) - 5 : y} anchor="middle" size={11}>{lab}</HaloText>
                    </g>
                  )
                }),
              )}
              <VBracket x={c.box.r + 10} y1={c.sy(0)} y2={c.sy(-5e6)} dir={1} series="lib-ink" />
              <HaloText x={c.box.r + 20} y={(c.sy(0) + c.sy(-5e6)) / 2 + 4} size={11}>range 5.00</HaloText>
              <VBracket x={c.box.r + 10} y1={c.sy(-2.25e6) - 3} y2={c.sy(-2.25e6) + 3} dir={1} series="lib-ink" />
              <HaloText x={c.box.r + 20} y={c.sy(-2.25e6) + 4} size={11}>range 0</HaloText>
            </g>
          )
        }}
      </ChartPlot>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">exposure alone: −$5.00 million if the event occurs, 0 otherwise</LegendItem>
        <LegendItem series="lib-c2">Yes contracts alone (N = 5,000,000 at p = 0.45): +2.75 or −2.25</LegendItem>
        <LegendItem series="lib-c3">total: −2.25 in both outcomes, the certain cost Lp</LegendItem>
      </ul>
    </Fig>
  )
}

/* ───────────── i16-2 ───────────── */

function I162Fig() {
  const [st, setSt] = useState(I162_DEFAULT)
  const set = (p: Partial<typeof I162_DEFAULT>) => setSt((s) => ({ ...s, ...p }))
  const { L, p, N } = st
  const h = hedge(L, p, N)
  const lo = Math.min(h.event, h.noEvent, 0)
  const hi = Math.max(h.event, h.noEvent, 0)
  const pad = Math.max(0.1 * (hi - lo), 1e5)
  const yr: [number, number] = [lo - pad, hi + pad]
  const status =
    h.status === 'none'
      ? 'No exposure to hedge'
      : h.status === 'perfect'
        ? 'Perfect hedge'
        : h.status === 'partial'
          ? `Partial hedge: ${int(-h.gap)} contracts short of a perfect hedge`
          : 'Over-hedged: you now gain if the event occurs'
  return (
    <Fig
      id="i16-2"
      number="16.2"
      kind="Interactive"
      evidence="FORMAL MODEL"
      title="Hedge a yes-or-no exposure with Yes contracts."
      note="The bars show the two possible outcomes after the hedge. The hedge does not remove the cost of the contracts, it only equalises the two outcomes."
    >
      <ChartPlot
        x={[0, 2]}
        y={yr}
        xTicks={[0.5, 1.5]}
        xFormat={(v) => (v < 1 ? 'Event occurs' : 'No event')}
        yTicks={niceTicks(yr[0], yr[1], 6)}
        yFormat={(v) => `${fmt(v / 1e6, 1)}`}
        yLabel="profit and loss ($ millions)"
        height={(w) => Math.min(360, Math.max(260, w * 0.6))}
        label={`Two bars of profit and loss after buying ${int(N)} Yes contracts at ${fmt(p, 2)} against a ${int(L)} dollar exposure: ${usd(h.event)} if the event occurs and ${usd(h.noEvent)} if it does not. ${status}.`}
      >
        {(c: ChartCtx) => (
          <g>
            <HRule c={c} y={0} series="muted" dashed={false} width={1.25} />
            <SBar c={c} x={0.5} w={0.5} to={h.event} series="lib-c1" title={`event: ${usd(h.event)}`} />
            <SBar c={c} x={1.5} w={0.5} to={h.noEvent} series="lib-c2" title={`no event: ${usd(h.noEvent)}`} />
            <HaloText x={c.sx(0.5)} y={h.event >= 0 ? c.sy(h.event) - 6 : c.sy(h.event) + 15} anchor="middle" size={11.5}>{usd(h.event)}</HaloText>
            <HaloText x={c.sx(1.5)} y={h.noEvent >= 0 ? c.sy(h.noEvent) - 6 : c.sy(h.noEvent) + 15} anchor="middle" size={11.5}>{usd(h.noEvent)}</HaloText>
            {h.status !== 'none' ? (
              c.box.r - c.box.l < 380 ? (
                <>
                  <HaloText x={c.box.r - 4} y={c.box.t + 14} anchor="end" size={11}>perfect hedge at</HaloText>
                  <HaloText x={c.box.r - 4} y={c.box.t + 28} anchor="end" size={11}>N = L = {int(L)}</HaloText>
                </>
              ) : (
                <HaloText x={c.box.r - 4} y={c.box.t + 14} anchor="end" size={11}>perfect hedge at N = L = {int(L)}</HaloText>
              )
            ) : null}
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">If the event occurs: −L + N(1 − p)</LegendItem>
        <LegendItem series="lib-c2">If no event: −Np</LegendItem>
      </ul>
      <div className="mt-5">
        <ControlGrid max={2}>
          <StrictSliderField name="L" message={range(0, 10000000)} label="Exposure L (loss if the event occurs, in dollars)" value={L} min={0} max={10_000_000} step={100_000} format={(v) => `$${int(v)}`} onChange={(v) => set({ L: v })} />
          <StrictSliderField name="p" message={range(0.01, 0.99)} label="Contract price p" value={p} min={0.01} max={0.99} step={0.01} unit="dollars" format={(v) => fmt(v, 2)} onChange={(v) => set({ p: v })} />
          <StrictSliderField name="N" message={range(0, 10000000)} label="Contracts N" value={N} min={0} max={10_000_000} step={100_000} format={(v) => int(v)} onChange={(v) => set({ N: v })} />
        </ControlGrid>
        <ButtonRow>
          <ResetButton onClick={() => setSt(I162_DEFAULT)} />
        </ButtonRow>
      </div>
      <Lines>
        <p role="status">{status}</p>
        {h.status === 'over' ? <p role="status">N exceeds L by {int(h.gap)} contracts; the range readout below stays non-negative.</p> : null}
      </Lines>
      <div className="mt-3" aria-live="polite">
        <StatGrid cols={2}>
          <Stat label="Result if the event occurs" value={usd(h.event)} />
          <Stat label="Result if no event" value={usd(h.noEvent)} />
          <Stat label="Range |L − N|" value={usd(h.range)} />
          <Stat label="Cost of the contracts Np" value={usd(h.cost)} />
        </StatGrid>
      </div>
    </Fig>
  )
}

/* ───────────── i16-1 ───────────── */

function I161Fig() {
  const [st, setSt] = useState(I161_DEFAULT)
  const set = (p: Partial<typeof I161_DEFAULT>) => setSt((s) => ({ ...s, ...p }))
  const { side, size } = st
  const w = useMemo(() => walkBook(side, size), [side, size])
  const stairs = useMemo(() => staircase(side), [side])
  const dir = side === 'buy' ? 1 : -1
  const book = side === 'buy' ? ASKS : BIDS
  // Signed horizontal layout: asks to the right of 0, bids to the left.
  const bars = useMemo(() => {
    const out: { price: number; from: number; to: number; filled: number; ask: boolean }[] = []
    let cum = 0
    for (const l of ASKS) {
      out.push({ price: l.price, from: cum, to: cum + l.size, filled: 0, ask: true })
      cum += l.size
    }
    cum = 0
    for (const l of BIDS) {
      out.push({ price: l.price, from: -cum, to: -(cum + l.size), filled: 0, ask: false })
      cum += l.size
    }
    return out
  }, [])
  const filledLevels = bars.filter((b) => b.ask === (side === 'buy')).map((b, i) => ({ ...b, filled: w.perLevel[i] }))
  const worst = w.filled > 0 ? book[w.levelsUsed - 1].price : null
  const yr: [number, number] = [0.49, 0.56]
  // The marginal-price staircase, cut at the filled size.
  const walked: [number, number][] = useMemo(() => {
    const pts: [number, number][] = []
    for (const [x, y] of stairs) {
      if (x < w.filled) pts.push([dir * x, y])
      else {
        pts.push([dir * w.filled, y])
        break
      }
    }
    return w.filled > 0 ? pts : []
  }, [stairs, w.filled, dir])
  const noOrder = size === 0
  return (
    <Fig
      id="i16-1"
      number="16.3"
      kind="Interactive"
      evidence="FORMAL MODEL"
      title="Walk the order book: how the average price rises with the size of your order."
      note="The staircase shows the price of each additional contract. The average fill price is between the best price and the worst level reached. The book is fixed; only the order changes."
    >
      <ChartPlot
        x={[-1.4e6, 2.1e6]}
        y={yr}
        xTicks={(wd) => (wd < 440 ? [-1e6, 0, 1e6, 2e6] : [-1e6, -5e5, 0, 5e5, 1e6, 1.5e6, 2e6])}
        xFormat={(v) => (v === 0 ? '0' : `${v < 0 ? 'bid ' : ''}${(Math.abs(v) / 1e6).toFixed(1)}M`)}
        yTicks={[0.5, 0.52, 0.54, 0.56]}
        yFormat={(v) => fmt(v, 2)}
        xLabel="contracts from the best price (bids to the left, asks to the right)"
        yLabel="price"
        height={(wd) => Math.min(400, Math.max(280, wd * 0.62))}
        label={`Depth chart of the fixed Yes book: asks 0.52 for 400,000, 0.53 for 600,000 and 0.55 for 1,000,000 to the right, bids 0.51 for 500,000 and 0.50 for 800,000 to the left. A ${side} order of ${int(size)} contracts ${noOrder ? 'is empty' : `fills ${int(w.filled)} at an average price of ${w.average === null ? 'none' : fmt(w.average, 4)} using ${w.levelsUsed} level${w.levelsUsed === 1 ? '' : 's'}`}.`}
      >
        {(c: ChartCtx) => (
          <g>
            <ClipBox c={c}>
              {bars.map((b) => (
                <rect key={`${b.ask}${b.price}`} x={c.sx(Math.min(b.from, b.to))} y={c.sy(b.price)} width={Math.abs(c.sx(b.to) - c.sx(b.from))} height={c.sy(yr[0]) - c.sy(b.price)} style={{ fill: seriesColour(b.ask ? 'lib-c1' : 'lib-c2'), fillOpacity: 0.28, stroke: seriesColour(b.ask ? 'lib-c1' : 'lib-c2') }} strokeWidth={1.25} />
              ))}
              {filledLevels.map((b) =>
                b.filled > 0 ? (
                  <rect key={`f${b.price}`} x={c.sx(Math.min(b.from, b.from + dir * b.filled))} y={c.sy(b.price)} width={Math.abs(c.sx(b.from + dir * b.filled) - c.sx(b.from))} height={c.sy(yr[0]) - c.sy(b.price)} style={{ fill: seriesColour('lib-c3'), fillOpacity: 0.7 }} />
                ) : null,
              )}
              <HRule c={c} y={MID} series="muted" dotted dashed={false} width={1.25} />
              <VRule c={c} x={0} series="muted" dashed={false} width={1} />
              <Trace pts={walked} c={c} series="lib-ink" width={2.5} />
              {w.average !== null ? <HRule c={c} y={w.average} series="lib-c4" width={2} /> : null}
            </ClipBox>
            {bars.map((b) => (
              <HaloText key={`t${b.ask}${b.price}`} x={c.sx((b.from + b.to) / 2)} y={c.sy(b.price) - 5} anchor="middle" size={11}>{fmt(b.price, 2)}</HaloText>
            ))}
            <HaloText x={c.box.l + 4} y={c.sy(MID) - 4} size={11}>mid 0.515</HaloText>
            {w.average !== null ? <HaloText x={c.box.r - 4} y={c.sy(w.average) + 14} anchor="end" series="lib-c4" size={11}>average {fmt(w.average, 4)}</HaloText> : null}
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Asks (sellers), price per level and size</LegendItem>
        <LegendItem series="lib-c2">Bids (buyers)</LegendItem>
        <LegendItem series="lib-c3">Part of the book your order fills</LegendItem>
        <LineKey style="solid">Staircase: price of each additional contract</LineKey>
        <LineKey series="lib-c4">Average fill price</LineKey>
        <LineKey style="dotted">Mid price 0.515</LineKey>
      </ul>
      <div className="mt-5">
        <ControlGrid max={2}>
          <div>
            <p className="mb-2 text-sm text-ink">Side</p>
            <Toggle label="Side" options={[{ value: 'buy', label: 'Buy' }, { value: 'sell', label: 'Sell' }]} value={side} onChange={(v) => set({ side: v as Side })} />
          </div>
          <StrictSliderField name="Order size" message={range(0, 3000000)} label="Order size" value={size} min={0} max={3_000_000} step={50_000} format={(v) => int(v)} onChange={(v) => set({ size: v })} />
        </ControlGrid>
        <ButtonRow>
          <ResetButton onClick={() => setSt(I161_DEFAULT)} />
        </ButtonRow>
      </div>
      <Lines>
        {noOrder ? <p role="status">No order</p> : null}
        {w.partial ? <p role="status">Only {int(w.available)} contracts available; partial fill</p> : null}
      </Lines>
      <div className="mt-3" aria-live="polite">
        <StatGrid cols={3}>
          <Stat label="Contracts filled" value={int(w.filled)} />
          <Stat label={side === 'buy' ? 'Cost' : 'Proceeds'} value={`$${int(w.cost)}`} />
          <Stat label="Average price" value={w.average === null ? '—' : fmt(w.average, 4)} />
          <Stat label={`Slippage vs best ${side === 'buy' ? 'ask' : 'bid'}`} value={w.slipBest === null ? '—' : fmt(w.slipBest, 4)} />
          <Stat label="Slippage vs mid" value={w.slipMid === null ? '—' : fmt(w.slipMid, 4)} />
          <Stat label="Levels used" value={String(w.levelsUsed)} sub={worst === null ? undefined : `worst level ${fmt(worst, 2)}`} />
        </StatGrid>
      </div>
      <p className="mt-2 text-xs text-ink-muted">Book depth: asks {int(ASK_DEPTH)}, bids {int(BID_DEPTH)} contracts.</p>
    </Fig>
  )
}

/* ───────────── f16-3 ───────────── */

function F163Fig() {
  const { margin, eventPrice, markerX } = F163
  const futures = useMemo(() => sample(futuresLoss, 0, 20, 20), [])
  const evt = useMemo(() => sample(eventLoss, 0, 60, 120), [])
  const tri: [number, number][] = [
    [margin, margin],
    [20, margin],
    [20, 20],
  ]
  const tick20 = [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20]
  return (
    <Fig
      id="f16-3"
      number="16.4"
      evidence="FORMAL MODEL"
      title="A margined futures position can lose more than its deposit; a fully collateralised event contract cannot."
      note="Left: a futures position with a 10 percent deposit, loss as a share of notional. Right: a Yes contract bought at 0.40, whose price can only fall to zero, so its loss cannot exceed 0.40 of the payout."
    >
      <PanelGrid>
        <Panel title="Futures with a 10% deposit">
          <ChartPlot x={[0, 20]} y={[0, 20]} xTicks={(wd) => (wd < 380 ? [0, 4, 8, 12, 16, 20] : tick20)} yTicks={tick20} xLabel="Adverse move, as % of notional" yLabel="Loss, as % of notional" height={(wd) => Math.min(360, Math.max(260, wd * 0.9))} label="Loss of a futures position as a percentage of notional against the adverse move, a 45-degree line. A dashed horizontal line marks the 10 percent margin deposit; above it, beyond a 10 percent move, the shaded shortfall grows. At a 12 percent move the loss is 12 percent, 2 percentage points above the deposit: 120,000 dollars lost against a 100,000 dollar deposit on 1,000,000.">
            {(c: ChartCtx) => (
              <g>
                <Area pts={tri} c={c} series="lib-c1" opacity={0.2} />
                <HRule c={c} y={margin} series="lib-c3" width={1.75} />
                <Trace pts={futures} c={c} series="lib-c1" width={2.5} />
                <VRule c={c} x={markerX} y0={0} y1={markerX} series="muted" dotted dashed={false} width={1.25} />
                <ChartMarker c={c} at={[markerX, markerX]} series="lib-c1" size={5} title="move 12%: loss 12%, shortfall 2%" />
                <HaloText x={c.sx(0.5)} y={c.sy(margin) - 5} series="lib-c3" size={11}>margin deposit 10%</HaloText>
                <HaloText x={c.sx(17.4)} y={c.sy(13.3)} anchor="middle" size={11}>shortfall</HaloText>
                <HaloText x={c.sx(markerX) - 8} y={c.sy(markerX) - 8} anchor="end" size={11}>x = 12: loss 12</HaloText>
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Event contract bought at 0.40">
          <ChartPlot x={[0, 60]} y={[0, 60]} xTicks={[0, 10, 20, 30, 40, 50, 60]} yTicks={[0, 10, 20, 30, 40, 50, 60]} xLabel="Adverse move, as % of notional" yLabel="Loss, as % of notional" height={(wd) => Math.min(360, Math.max(260, wd * 0.9))} label="Loss of a fully collateralised Yes contract bought at 0.40 per dollar of payout: equal to the adverse move up to 40 percent, then flat at 40 percent. The maximum loss equals the deposit, 40 percent.">
            {(c: ChartCtx) => (
              <g>
                <HRule c={c} y={eventPrice} series="lib-c3" width={1.25} />
                <ClipBox c={c}>
                  <Trace pts={evt} c={c} series="lib-c2" width={2.5} />
                </ClipBox>
                <HaloText x={c.sx(1)} y={c.sy(eventPrice) - 8} size={11}>maximum loss = deposit = 40%</HaloText>
              </g>
            )}
          </ChartPlot>
        </Panel>
      </PanelGrid>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Futures loss y = x; the shaded area is the loss beyond the deposit</LegendItem>
        <LegendItem series="lib-c2">Event contract loss y = min(x, 40)</LegendItem>
        <LegendItem series="lib-c3">Deposit lines: 10% (futures) and 40% (event contract)</LegendItem>
        <li>Marker at x = 12: loss 12, shortfall 2 ($120,000 loss vs $100,000 deposit on $1,000,000).</li>
      </ul>
    </Fig>
  )
}

/* ───────────── f16-4 ───────────── */

function F164Fig() {
  const v1 = 0.5
  const v2 = 0.3
  const line = useMemo(() => sample((a) => breakEvenSpread(v1, a), 0, 0.5, 100), [])
  const curve = useMemo(() => sample((a) => breakEvenSpread(v2, a), 0, 0.5, 200), [])
  const s2 = breakEvenSpread(v2, 0.2)
  const s2small = breakEvenSpread(v2, 0.01)
  const ticks = [0, 0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.5]
  return (
    <Fig
      id="f16-4"
      number="16.5"
      evidence="FORMAL MODEL"
      title="The spread a market maker needs grows with the fraction of informed traders."
      note="Each point is the spread at which a market maker facing a fraction α of fully informed traders breaks even. The model ignores inventory, fees and learning from trades."
    >
      <ChartPlot x={[0, 0.5]} y={[0, 0.5]} xTicks={(wd) => (wd < 420 ? [0, 0.1, 0.2, 0.3, 0.4, 0.5] : ticks)} yTicks={ticks.filter((_, i) => i % 2 === 0)} xFormat={(v) => fmt(v, 2)} yFormat={(v) => fmt(v, 1)} xLabel="informed fraction α" yLabel="break-even spread" height={(wd) => Math.min(400, Math.max(280, wd * 0.8))} label={`Break-even spread against the informed fraction α from 0 to 0.5. With prior one half the spread equals α, a straight line; marked at α = 0.01 (a 1-cent spread) and α = 0.04 (4 cents). With prior 0.3 the spread is smaller, ${fmt(s2small, 4)} at α = 0.01 and ${fmt(s2, 4)} = 35/207 at α = 0.2. Both curves pass through the origin.`}>
        {(c: ChartCtx) => (
          <g>
            <Trace pts={line} c={c} series="lib-c1" width={2.5} />
            <Trace pts={curve} c={c} series="lib-c2" width={2.5} />
            <line x1={c.sx(0.01)} x2={c.sx(0.01)} y1={c.sy(0.01) - 6} y2={c.sy(0.3) + 4} style={{ stroke: 'var(--color-ink-muted)' }} strokeWidth={1} />
            <line x1={c.sx(0.04)} x2={c.sx(0.04)} y1={c.sy(0.04) - 6} y2={c.sy(0.24) + 4} style={{ stroke: 'var(--color-ink-muted)' }} strokeWidth={1} />
            <ChartMarker c={c} at={[0.01, 0.01]} series="lib-c1" size={4.5} title="α = 0.01: spread 0.01" />
            <ChartMarker c={c} at={[0.04, 0.04]} series="lib-c1" size={4.5} title="α = 0.04: spread 0.04" />
            <ChartMarker c={c} at={[0.2, s2]} series="lib-c2" shape="diamond" size={4.5} title="α = 0.2, v = 0.3: spread 35/207" />
            <HaloText x={c.sx(0.01) + 5} y={c.sy(0.3)} size={11}>1-cent spread: 1% informed</HaloText>
            <HaloText x={c.sx(0.04) + 5} y={c.sy(0.24)} size={11}>4 cents</HaloText>
            <HaloText x={c.sx(0.2) + 9} y={c.sy(s2) + 16} series="lib-c2" size={11}>35/207</HaloText>
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">prior v = 0.5: a − b = α</LegendItem>
        <LegendItem series="lib-c2">prior v = 0.3: a(α) − b(α); {fmt(s2small, 4)} at α = 0.01, {fmt(s2, 4)} at α = 0.2 (a = {fmt(askQuote(v2, 0.2), 4)}, b = {fmt(bidQuote(v2, 0.2), 4)})</LegendItem>
      </ul>
    </Fig>
  )
}

/* ───────────── f16-2 ───────────── */

function Box({ series, title, children }: { series?: 'lib-c1' | 'lib-c2' | 'lib-c3' | 'lib-c4'; title: string; children?: ReactNode }) {
  return (
    <div className="min-w-0 rounded-sm border-2 px-3 py-2 text-center text-sm leading-snug text-ink" style={{ borderColor: series ? `var(--${series})` : 'var(--color-ink-muted)', background: series ? `color-mix(in srgb, var(--${series}) 10%, transparent)` : undefined }}>
      <p className="font-semibold">{title}</p>
      {children ? <p className="mt-0.5 text-xs text-ink-muted [overflow-wrap:anywhere]">{children}</p> : null}
    </div>
  )
}

function Flow({ children, dashed }: { children: ReactNode; dashed?: boolean }) {
  return (
    <p className={`my-1 text-center text-xs leading-snug text-ink-muted ${dashed ? 'italic' : ''}`}>
      {children}
    </p>
  )
}

function F162Fig() {
  return (
    <Fig
      id="f16-2"
      number="16.6"
      evidence="SYNTHESIS"
      title="The actors of an event exchange and what flows between them."
      note="Boxes are actors and arrows are flows of orders, cash or permission. Only the actors and flows that the lecture mentions are drawn."
    >
      <div className="@container" role="img" aria-label="Diagram in five layers. At the top the regulator (CFTC) gives approval to list to the exchange. The exchange holds the order book and matching, and market makers quote on it with two-sided quotes. Matched trades go down to the clearinghouse. Brokers (Schwab, Robinhood, Fidelity, planned integrations) and the exchange's own site kalshi.com send orders up to the exchange. Participants, retail and institutions, send orders through brokers and the site, post cash collateral (dashed) to the clearinghouse and receive settlement back.">
        <div className="mx-auto max-w-[44rem]">
          <Box title="Regulator (CFTC)" />
          <Flow>↓ approval to list</Flow>
          <div className="grid grid-cols-1 items-center gap-2 @min-[34rem]:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
            <Box series="lib-c1" title="Exchange">order book and matching</Box>
            <p className="text-center text-xs leading-snug text-ink-muted">⇄ two-sided quotes</p>
            <Box series="lib-c2" title="Market makers" />
          </div>
          <Flow>↓ matched trades</Flow>
          <Box series="lib-c1" title="Clearinghouse">holds collateral and settles</Box>
          <Flow>↑ orders, from brokers and the site to the exchange</Flow>
          <div className="grid grid-cols-1 gap-2 @min-[34rem]:grid-cols-2">
            <Box series="lib-c3" title="Brokers">Schwab, Robinhood, Fidelity (planned integrations)</Box>
            <Box series="lib-c3" title="Exchange site">kalshi.com</Box>
          </div>
          <Flow>↑ orders</Flow>
          <div className="grid grid-cols-1 gap-2 @min-[34rem]:grid-cols-2">
            <Box series="lib-c4" title="Retail" />
            <Box series="lib-c4" title="Institutions" />
          </div>
          <Flow dashed>┄ cash collateral: participants → clearinghouse (dashed)</Flow>
          <Flow>↩ settlement: clearinghouse → participants</Flow>
        </div>
      </div>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Exchange and clearinghouse</LegendItem>
        <LegendItem series="lib-c2">Market makers</LegendItem>
        <LegendItem series="lib-c3">Brokers and the exchange's own site</LegendItem>
        <LegendItem series="lib-c4">Participants</LegendItem>
        <li>Schematic from Lecture 20; not Kalshi's internal design.</li>
      </ul>
    </Fig>
  )
}

export function Ch16Visual({ id }: { id: string }) {
  switch (id) {
    case 'f16-1':
      return <F161Fig />
    case 'i16-2':
      return <I162Fig />
    case 'i16-1':
      return <I161Fig />
    case 'f16-3':
      return <F163Fig />
    case 'f16-4':
      return <F164Fig />
    case 'f16-2':
      return <F162Fig />
    default:
      return null
  }
}
