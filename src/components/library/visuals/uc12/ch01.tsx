import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid } from '@/components/long-form/chart-kit'
import { ChartPlot } from '@/components/library/prob-kit'
import { LegendItem, StrictSliderField, fmt } from '@/components/library/viz-kit'
import {
  Area,
  ChartMarker,
  Fig,
  Lbl,
  Lines,
  OnOff,
  RectArea,
  Seg,
  Trace,
  VRule,
  HRule,
} from './shared'
import {
  BUYER_VALUES,
  F11_BUYERS,
  F11_FALL,
  MARGIN_DEFAULT,
  MARGIN_RANGE,
  SELLER_COSTS,
  collateral,
  collateralCurve,
  demandStairs,
  gainsPolygon,
  leverage,
  marketAt,
  maxGains,
  priceChangePct,
  roeAfterFall,
  supplyStairs,
} from './math-ch01'

type Pt = [number, number]
const pct0 = (v: number) => `${Math.round(v * 100)}%`
const BUYER_SERIES = ['lib-c2', 'lib-c3', 'lib-c4'] as const

/* ───────────────────────── f1-1 ───────────────────────── */

function F11() {
  const ms = useMemo(() => Array.from({ length: 281 }, (_, i) => 0.02 + i * 0.001), [])
  const top = useMemo<Pt[]>(() => ms.map((m) => [m, leverage(m)]), [ms])
  const bottom = useMemo<Pt[]>(() => ms.map((m) => [m, roeAfterFall(m, F11_FALL) * 100]), [ms])
  const xTicks = [0.03, 0.05, 0.1, 0.15, 0.2, 0.25, 0.3]
  return (
    <Fig
      id="f1-1"
      number="1.1"
      title="Leverage explodes as the down payment shrinks, and small price falls then destroy equity."
      note="Horizontal axis: the margin m (down payment as a fraction of the price). Top: leverage L = 1/m. Bottom: return on equity after a 4% fall in the asset price, −0.04/m, with no interest. A buyer whose margin is below the price fall loses more than all of their own cash."
    >
      <ChartPlot
        x={[0.02, 0.3]}
        y={[0, 50]}
        xTicks={xTicks}
        yTicks={[0, 10, 20, 30, 40, 50]}
        xFormat={pct0}
        yLabel="leverage L = 1/m"
        label="Top panel: leverage L equals one over the margin m for margins from 2 to 30 percent, falling from 50 at 2 percent to 3.3 at 30 percent, with marked points 5 at 20 percent, 10 at 10 percent, 20 at 5 percent and 33.3 at 3 percent"
        height={(w) => Math.min(250, Math.max(190, w * 0.42))}
      >
        {(c) => (
          <g>
            <VRule c={c} x={0.04} series="muted" />
            <Lbl c={c} at={[0.04, 50]} dx={6} dy={14}>margin = price fall</Lbl>
            <Trace pts={top} c={c} series="lib-c1" width={2.5} />
            <ChartMarker c={c} at={[0.05, 20]} series="lib-c1" />
            <Lbl c={c} at={[0.05, 20]} dx={9} dy={-8}>L = 20</Lbl>
            {F11_BUYERS.map((b, i) => (
              <g key={b.name}>
                <ChartMarker c={c} at={[b.m, leverage(b.m)]} series={BUYER_SERIES[i]} shape={i === 0 ? 'circle' : i === 1 ? 'square' : 'diamond'} size={5} title={`${b.name}: margin ${pct0(b.m)}`} />
                <Lbl c={c} at={[b.m, leverage(b.m)]} dx={9} dy={-8} series={BUYER_SERIES[i]}>{`${b.name} L = ${fmt(leverage(b.m), b.m === 0.03 ? 1 : 0)}`}</Lbl>
              </g>
            ))}
          </g>
        )}
      </ChartPlot>
      <div className="mt-6" />
      <ChartPlot
        x={[0.02, 0.3]}
        y={[-200, 0]}
        xTicks={xTicks}
        yTicks={[-200, -150, -100, -50, 0]}
        xFormat={pct0}
        yFormat={(v) => `${v < 0 ? '−' : ''}${Math.abs(v)}%`}
        yLabel="return on equity"
        xLabel="margin m (down payment as a share of the price)"
        label="Bottom panel: return on equity after a 4 percent price fall, minus 0.04 over m, from minus 200 percent at a 2 percent margin to minus 13 percent at 30 percent; minus 20 percent for Alice at 20 percent, minus 40 percent for Ben at 10 percent and minus 133.3 percent for Cara at 3 percent; the region left of the 4 percent margin is below minus 100 percent and shaded as underwater"
        height={(w) => Math.min(290, Math.max(230, w * 0.5))}
      >
        {(c) => (
          <g>
            <RectArea c={c} x0={0.02} x1={0.04} y0={-200} y1={-100} series="lib-c3" opacity={0.18} />
            <HRule c={c} y={-100} series="muted" />
            <Lbl c={c} at={[0.3, -100]} anchor="end" dx={-2} dy={-6}>equity wiped out</Lbl>
            <VRule c={c} x={0.04} series="muted" />
            <Lbl c={c} at={[0.04, 0]} dx={6} dy={14}>margin = price fall</Lbl>
            <Lbl c={c} at={[0.04, -170]} dx={7} dy={4}>← underwater</Lbl>
            <Trace pts={bottom} c={c} series="lib-c1" width={2.5} />
            {F11_BUYERS.map((b, i) => (
              <g key={b.name}>
                <ChartMarker c={c} at={[b.m, roeAfterFall(b.m) * 100]} series={BUYER_SERIES[i]} shape={i === 0 ? 'circle' : i === 1 ? 'square' : 'diamond'} size={5} title={`${b.name}: margin ${pct0(b.m)}`} />
                <Lbl c={c} at={[b.m, roeAfterFall(b.m) * 100]} dx={9} dy={i === 2 ? -9 : 17} series={BUYER_SERIES[i]}>{`${b.name} ${fmt(roeAfterFall(b.m) * 100, b.m === 0.03 ? 1 : 0)}%`}</Lbl>
              </g>
            ))}
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Leverage L = 1/m (top) and return −0.04/m (bottom)</LegendItem>
        {F11_BUYERS.map((b, i) => (
          <LegendItem key={b.name} series={BUYER_SERIES[i]}>{`${b.name}: margin ${pct0(b.m)}`}</LegendItem>
        ))}
        <LegendItem series="lib-c3">Shaded: margin below the 4% fall (underwater)</LegendItem>
      </ul>
    </Fig>
  )
}

/* ───────────────────────── shared market chart (f1-2, i1-2) ───────────────────────── */

const Q_TICKS = [0, 1, 2, 3, 4, 5, 6, 7, 8]
const P_TICKS = [0, 10, 20, 30, 40, 50]

function MarketChart({ price, showGains, label }: { price?: number; showGains: boolean; label: string }) {
  const demand = useMemo(() => demandStairs(BUYER_VALUES), [])
  const supply = useMemo(() => supplyStairs(SELLER_COSTS), [])
  const live = price === undefined ? null : marketAt(price)
  const polyQ = live ? live.volume : 5
  const poly = useMemo(() => gainsPolygon(BUYER_VALUES, SELLER_COSTS, polyQ), [polyQ])
  return (
    <ChartPlot
      x={[0, 8.4]}
      y={[0, 50]}
      xTicks={Q_TICKS}
      yTicks={P_TICKS}
      xLabel="quantity of tickets q"
      yLabel="price ($)"
      label={label}
      height={(w) => Math.min(380, Math.max(280, w * 0.62))}
    >
      {(c) => (
        <g>
          {showGains ? <Area pts={poly} c={c} series="lib-c4" opacity={0.28} /> : null}
          {live === null ? <RectArea c={c} x0={0} x1={5} y0={26} y1={28} series="lib-c3" opacity={0.3} /> : null}
          <Trace pts={demand} c={c} series="lib-c1" width={2.5} />
          <Trace pts={supply} c={c} series="lib-c2" width={2.5} />
          {BUYER_VALUES.map((v, k) => {
            const willing = live ? v >= price! - 1e-9 : k < 5
            return (
              <g key={`b${k}`}>
                {live ? <ChartMarker c={c} at={[k + 0.5, v]} series="lib-c1" shape={willing ? 'circle' : 'ring'} size={4.5} title={`Buyer value ${v}${willing ? ' (willing)' : ''}`} /> : null}
                <Lbl c={c} at={[k + 0.5, v]} anchor="middle" dy={willing ? -9 : 16} series="lib-c1" size={11}>{String(v)}</Lbl>
              </g>
            )
          })}
          {SELLER_COSTS.map((v, k) => {
            const willing = live ? v <= price! + 1e-9 : k < 5
            return (
              <g key={`s${k}`}>
                {live ? <ChartMarker c={c} at={[k + 0.5, v]} series="lib-c2" shape={willing ? 'square' : 'ring'} size={4.5} title={`Seller cost ${v}${willing ? ' (willing)' : ''}`} /> : null}
                <Lbl c={c} at={[k + 0.5, v]} anchor="middle" dy={willing ? 17 : -9} series="lib-c2" size={11}>{String(v)}</Lbl>
              </g>
            )
          })}
          {live === null ? (
            <g>
              <ChartMarker c={c} at={[5, 27]} series="lib-c3" shape="diamond" size={5} title="5 trades" />
              <Lbl c={c} at={[5, 27]} dx={10} dy={-9} bold>5 trades</Lbl>
              <Lbl c={c} at={[2, 33]} anchor="middle" bold>gains from trade = 101</Lbl>
            </g>
          ) : (
            <g>
              <HRule c={c} y={price!} series="lib-c3" dashed={false} width={2} />
              <Lbl c={c} at={[8.4, price!]} anchor="end" dx={-4} dy={price! > 44 ? 15 : -6} series="lib-c3" bold>{`p = ${fmt(price!, 1)}`}</Lbl>
            </g>
          )}
        </g>
      )}
    </ChartPlot>
  )
}

/* ───────────────────────── f1-2 ───────────────────────── */

function F12() {
  return (
    <Fig
      id="f1-2"
      number="1.3"
      title="Demand and supply staircases for the eight-buyer, eight-seller market, and the gains from trade."
      note="Each step is one trader's private number. Demand is the count of buyers willing to pay at least a given price; supply is the count of sellers willing to accept at most that price. Trades happen only while a buyer's value exceeds a seller's cost."
      evidence="FORMAL MODEL"
    >
      <MarketChart showGains label="Demand and supply staircases for eight buyers with values 46, 41, 37, 33, 28, 24, 19 and 15 and eight sellers with costs 8, 12, 17, 21, 26, 31, 35 and 42. The clearing band between prices 26 and 28 extends to five trades; the shaded area between the staircases for the first five units is the total gains from trade, 101." />
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Demand (buyer values)</LegendItem>
        <LegendItem series="lib-c2">Supply (seller costs)</LegendItem>
        <LegendItem series="lib-c3">Clearing prices 26 to 28</LegendItem>
        <LegendItem series="lib-c4">Gains from trade</LegendItem>
      </ul>
      <p className="mt-2 text-sm text-ink-muted">Gains: (46 − 8) + (41 − 12) + (37 − 17) + (33 − 21) + (28 − 26) = 38 + 29 + 20 + 12 + 2 = 101.</p>
    </Fig>
  )
}

/* ───────────────────────── i1-2 ───────────────────────── */

function I12() {
  const [price, setPrice] = useState(20)
  const [gains, setGains] = useState(false)
  const m = useMemo(() => marketAt(price), [price])
  const best = useMemo(() => maxGains(), [])
  const reset = () => {
    setPrice(20)
    setGains(false)
  }
  return (
    <Fig
      id="i1-2"
      number="1.4"
      kind="Interactive"
      title="Try a price in the eight-buyer, eight-seller market."
      note="Each dot is one trader's private value or cost. The price line decides who is willing to trade. The gains shown assume the trades are matched in the best possible way."
    >
      <MarketChart price={price} showGains={gains} label={`Demand and supply staircases with a horizontal price line at ${fmt(price, 1)} dollars: ${m.demand} buyers and ${m.supply} sellers are willing to trade, volume ${m.volume}, best-case gains ${m.gains}`} />
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Buyer values (filled dot = willing)</LegendItem>
        <LegendItem series="lib-c2">Seller costs (filled square = willing)</LegendItem>
        <LegendItem series="lib-c3">Price line</LegendItem>
        <LegendItem series="lib-c4">Gains for the current volume</LegendItem>
      </ul>
      <div className="mt-5">
        <ControlGrid max={2}>
          <StrictSliderField name="Price" message="Price must be between 0 and 50" label="Price p" value={price} min={0} max={50} step={0.5} unit="$" onChange={setPrice} format={(v) => fmt(v, 1)} />
          <div className="flex items-end">
            <OnOff label="Show gains" value={gains} onChange={setGains} />
          </div>
        </ControlGrid>
        <div className="mt-4">
          <ResetButton onClick={reset} />
        </div>
      </div>
      <div className="mt-5">
        <StatGrid cols={3}>
          <Stat label="Buyers willing D" value={String(m.demand)} />
          <Stat label="Sellers willing S" value={String(m.supply)} />
          <Stat label="Volume of trade V" value={String(m.volume)} />
          <Stat label="Excess demand D − S" value={String(m.excess)} sub={m.state} />
          <Stat label="Best-case gains G" value={String(m.gains)} sub={`maximum possible ${best}`} emphasis />
        </StatGrid>
      </div>
      <Lines>
        {m.volume === 0 ? <p>No trade at this price.</p> : null}
        {m.gains === best ? <p>Price {fmt(price, 1)} is inside the clearing band (26 to 28): all {best} of the possible gains are realised.</p> : <p>Price {fmt(price, 1)} is outside the clearing band (26 to 28): {best - m.gains} of the possible gains are left on the table.</p>}
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── i1-1 ───────────────────────── */

function I11() {
  const [m, setM] = useState(MARGIN_DEFAULT)
  const [showL, setShowL] = useState(true)
  const curve = useMemo(() => collateralCurve(), [])
  const s = useMemo(() => collateral(m), [m])
  const change = priceChangePct(m)
  const reset = () => {
    setM(MARGIN_DEFAULT)
    setShowL(true)
  }
  return (
    <Fig
      id="i1-1"
      number="1.2"
      kind="Interactive"
      evidence="SYNTHESIS"
      title="Margin alone can set a price: the toy collateral model."
      note="The horizontal axis is the margin (required down payment as a fraction of the price). The optimists' valuation and cash are fixed; only the margin changes. Price falls only because the margin limits how much they can spend. This is a stylised illustration, not the full collateral-equilibrium model."
    >
      <ChartPlot
        x={[0.02, 0.5]}
        y={[0, 1.1]}
        xTicks={[0.02, 0.1, 0.2, 0.25, 0.3, 0.4, 0.5]}
        yTicks={[0, 0.2, 0.4, 0.6, 0.8, 1]}
        xFormat={pct0}
        yFormat={(v) => fmt(v, 1)}
        xLabel="margin m (fraction of the price)"
        yLabel="price p"
        label={`Price p as a function of the margin m from 2 to 50 percent: flat at 1 up to a margin of 10 percent, falling as 1 over 10 m to the floor 0.4 at 25 percent, flat at 0.4 beyond. The marker is at margin ${fmt(m * 100, 1)} percent, price ${fmt(s.price, 3)}.`}
        height={(w) => Math.min(380, Math.max(260, w * 0.58))}
      >
        {(c) => {
          const narrow = c.width < 520
          const markerRight = m > 0.38
          return (
            <g>
              <RectArea c={c} x0={0.02} x1={0.1} y0={0} y1={1.1} series="lib-c1" opacity={0.1} />
              <RectArea c={c} x0={0.25} x1={0.5} y0={0} y1={1.1} series="lib-c3" opacity={0.1} />
              <Lbl c={c} at={[0.02, 0.08]} dx={4} dy={0} size={11}>{narrow ? 'afford all' : 'optimists afford'}</Lbl>
              {narrow ? null : <Lbl c={c} at={[0.02, 0.08]} dx={4} dy={14} size={11}>everything</Lbl>}
              <Lbl c={c} at={[0.375, 0.08]} anchor="middle" size={11}>{narrow ? 'priced out' : 'optimists priced out'}</Lbl>
              <HRule c={c} y={1} series="muted" />
              <Lbl c={c} at={[0.5, 1]} anchor="end" dx={-4} dy={-6}>optimists&apos; value</Lbl>
              <HRule c={c} y={0.4} series="muted" />
              <Lbl c={c} at={[0.5, 0.4]} anchor="end" dx={-4} dy={15}>{narrow ? 'floor: others' : 'floor: other buyers’ value'}</Lbl>
              <Trace pts={curve} c={c} series="lib-c1" width={2.75} />
              <Seg c={c} a={[m, 0]} b={[m, s.price]} series="lib-c2" dotted />
              <ChartMarker c={c} at={[m, s.price]} series="lib-c2" size={6.5} title={`margin ${fmt(m, 3)}, price ${fmt(s.price, 3)}`} />
              {showL ? (
                <Lbl c={c} at={[m, s.price]} anchor={markerRight ? 'end' : 'start'} dx={markerRight ? -11 : 11} dy={s.price > 0.95 ? 20 : -10} series="lib-c2" bold>{`L = ${fmt(s.leverage, 2)}`}</Lbl>
              ) : null}
            </g>
          )
        }}
      </ChartPlot>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Price p(m) = max&#123;0.4, min&#123;1, 10/(100 m)&#125;&#125;</LegendItem>
        <LegendItem series="lib-c2">Chosen margin</LegendItem>
      </ul>
      <div className="mt-5">
        <ControlGrid max={2}>
          <StrictSliderField name="Margin" message="Margin must be between 2% and 50%" label="Margin m (fraction of the price)" value={m} min={MARGIN_RANGE[0]} max={MARGIN_RANGE[1]} step={0.005} unit="fraction" onChange={setM} format={(v) => fmt(v, 3)} />
          <div className="flex items-end">
            <OnOff label="Show leverage" value={showL} onChange={setShowL} />
          </div>
        </ControlGrid>
        <div className="mt-4">
          <ResetButton onClick={reset} />
        </div>
      </div>
      <div className="mt-5">
        <StatGrid cols={3}>
          <Stat label="Price p" value={fmt(s.price, 3)} emphasis />
          <Stat label="Leverage L = 1/m" value={fmt(s.leverage, 2)} />
          <Stat label="Optimists' spending W/m" value={fmt(s.capacity, 1)} />
          <Stat label="Units held by optimists" value={fmt(s.heldByOptimists, 1)} sub={`other buyers hold ${fmt(s.heldByOthers, 1)}`} />
          <Stat label="Price change from m = 0.10" value={`${change > 0 ? '+' : ''}${fmt(change, 1)}%`} />
        </StatGrid>
      </div>
      <Lines>
        <p>Margin m = {fmt(m * 100, 1)}% of the price.</p>
      </Lines>
    </Fig>
  )
}

export function Ch01Visual({ id }: { id: string }) {
  switch (id) {
    case 'f1-1':
      return <F11 />
    case 'i1-1':
      return <I11 />
    case 'f1-2':
      return <F12 />
    case 'i1-2':
      return <I12 />
    default:
      return null
  }
}
