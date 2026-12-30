import { useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, niceTicks } from '@/components/long-form/chart-kit'
import { ChartPlot, type ChartCtx } from '@/components/library/prob-kit'
import { ActionButton, ButtonRow, StrictSliderField, WidthBox } from '@/components/library/viz-kit'
import { Area, Arr, ChartMarker, ClipBox, DArr, Fig, HRule, Key, Lbl, Panel, PanelGrid, Reading, Seg, Trace, VRule, narrow, thin, ticks } from './shared'
import { F31_CURVES, F32, F33_PRICES, I32_DEFAULT, burden, demandLine, elasticClass, f32Panel, f33Q, f33R, porkDemandShift, porkSupplyShift, porkTax, revenueAdvice, type Pt } from './math-ch03'
import { fixed } from './math-ch02'

const sample = (f: (x: number) => number, a: number, b: number, n = 80): Pt[] => Array.from({ length: n + 1 }, (_, i) => [a + ((b - a) * i) / n, f(a + ((b - a) * i) / n)] as Pt)
const sgn = (v: number, digits: number) => fixed(v, digits, true)

/* ───────────────────────── f3-1 ───────────────────────── */

const F31_NOTES = [
  'P 10 → 11: quantity stays 40',
  'P 10 → 11: quantity falls to 38',
  'P 10 → 11: quantity falls to 36.36',
  'P 10 → 11: quantity falls to 32',
  'any price above 10: quantity 0',
]

function F31Panel({ i }: { i: number }) {
  const cv = F31_CURVES[i]
  const inf = i === 4
  return (
    <ChartPlot
      x={[0, 80]}
      y={[0, 20]}
      xTicks={[0, 40, 80]}
      yTicks={[0, 10, 20]}
      xLabel="Q (units)"
      yLabel="P ($)"
      height={(w) => Math.round(Math.min(260, Math.max(220, w * 0.85)))}
      label={`${cv.title} demand through the point (40, 10), elasticity ${cv.elasticity}. A 10 percent price rise from 10 to 11 leaves quantity at ${inf ? '0, since no purchases are made above 10' : F31_NOTES[i].replace('P 10 → 11: quantity ', '')}.`}
    >
      {(c: ChartCtx) => (
        <g>
          <HRule c={c} y={10} x0={0} x1={40} series="muted" />
          <VRule c={c} x={40} y0={0} y1={10} series="muted" />
          <ClipBox c={c}>
            <Trace pts={cv.pts} c={c} series="lib-c1" width={2.75} />
          </ClipBox>
          <ChartMarker c={c} at={[40, 10]} series="lib-c2" size={4.5} />
          <Lbl c={c} at={[40, 10]} dx={8} dy={-8} bold size={11}>
            e1
          </Lbl>
          <DArr c={c} a={[68, 10]} b={[68, 11]} series="lib-ink" width={1.5} />
          {!inf ? <ChartMarker c={c} at={[cv.qAt11, 11]} series="lib-ink" size={3.5} /> : null}
          {!inf ? <HRule c={c} y={11} x0={Math.min(cv.qAt11, 68)} x1={68} series="muted" dotted /> : null}
        </g>
      )}
    </ChartPlot>
  )
}

function F31Fig() {
  return (
    <Fig
      id="f3-1"
      number="3.1"
      title="Five demand curves through the same point, from perfectly inelastic to perfectly elastic."
      note="Each panel shows a demand curve through the same price (10) and quantity (40). The curves differ only in how much the quantity responds to a price change; the flatter the curve, the larger the absolute elasticity."
    >
      <div className="@container">
        <div className="grid grid-cols-1 gap-x-4 gap-y-8 @min-[30rem]:grid-cols-2 @min-[46rem]:grid-cols-3">
          {F31_CURVES.map((cv, i) => (
            <Panel
              key={cv.title}
              title={cv.title}
              footer={
                <>
                  <span className="block font-medium text-ink">E_D = {cv.elasticity}</span>
                  <span className="block">{F31_NOTES[i]}</span>
                  {i === 2 ? <span className="block">unit elastic at every point (a straight line is unit elastic at one point only)</span> : null}
                  {i === 4 ? <span className="block">the symbol ∞ stands for unlimited response, never a number</span> : null}
                </>
              }
            >
              <F31Panel i={i} />
            </Panel>
          ))}
        </div>
      </div>
      <Key
        items={[
          { series: 'lib-c1', text: 'Demand curve' },
          { series: 'lib-c2', text: 'Common point e1 = (40, 10)' },
        ]}
      />
      <p className="mt-2 text-sm text-ink-muted">The short double arrow marks a 10 percent price rise, 10 to 11; the small marker on each curve is the resulting quantity.</p>
    </Fig>
  )
}

/* ───────────────────────── f3-2 ───────────────────────── */

const axes80x20 = { x: [0, 80] as [number, number], y: [0, 20] as [number, number], xTicks: (w: number) => thin(ticks(0, 80, 10), w, 300), yTicks: ticks(0, 20, 5) }

function ShockPanel({ kind }: { kind: 'steep' | 'flat' }) {
  const p = f32Panel(kind)
  const dem: Pt[] = kind === 'steep' ? [[20, 20], [60, 0]] : [[0, 15], [80, 5]]
  return (
    <ChartPlot
      {...axes80x20}
      xLabel="Q"
      yLabel="P ($)"
      height={(w) => Math.round(Math.min(340, Math.max(250, w * 0.85)))}
      label={`${kind === 'steep' ? 'Steep' : 'Flat'} demand with supply shifting up by 3. Before: e1 at quantity 40, price 10. After: e2 at quantity ${p.e2.q}, price ${p.e2.p}. Price rises by ${p.dP} and quantity falls by ${-p.dQ}, ${-p.pctQ} percent.`}
    >
      {(c: ChartCtx) => (
        <g>
          <ClipBox c={c}>
            <Trace pts={dem} c={c} series="lib-c1" width={2.75} />
            <Trace pts={[[0, 0], [80, 20]]} c={c} series="lib-c3" width={2.5} />
            <Trace pts={[[0, 3], [80, 23]]} c={c} series="lib-c4" width={2.5} dashed />
          </ClipBox>
          <HRule c={c} y={p.e1.p} x0={0} x1={p.e1.q} series="muted" />
          <HRule c={c} y={p.e2.p} x0={0} x1={p.e2.q} series="muted" />
          <DArr c={c} a={[40, 10]} b={[40, 13]} series="lib-ink" width={1.5} />
          <Lbl c={c} at={[40, 13]} dx={6} dy={-6} size={11} bold>
            shock +3
          </Lbl>
          <ChartMarker c={c} at={[p.e1.q, p.e1.p]} series="lib-ink" size={4.5} />
          <ChartMarker c={c} at={[p.e2.q, p.e2.p]} series="lib-c2" size={4.5} />
          <Lbl c={c} at={[p.e1.q, p.e1.p]} dx={8} dy={16} bold size={11}>
            e1
          </Lbl>
          <Lbl c={c} at={[p.e2.q, p.e2.p]} dx={-8} dy={-6} anchor="end" bold size={11}>
            e2
          </Lbl>
        </g>
      )}
    </ChartPlot>
  )
}

function F32Fig() {
  const s = f32Panel('steep')
  const f = f32Panel('flat')
  return (
    <Fig
      id="f3-2"
      number="3.2"
      title="The same cost shock raises the price a lot against steep demand and the quantity falls a lot against flat demand."
      note="The supply curve shifts up by 3 in both panels. Steep demand passes most of the shock into the price; flat demand passes it into the quantity. The share of the shock that appears in the price is E_S / (E_S + |E_D|), here 2/3 and 1/3."
    >
      <PanelGrid>
        <Panel
          title="Steep demand (E_D = −0.5)"
          footer={
            <span className="font-medium text-ink">
              price +{s.dP}, quantity −{-s.dQ} (−{-s.pctQ}%)
            </span>
          }
        >
          <ShockPanel kind="steep" />
        </Panel>
        <Panel
          title="Flat demand (E_D = −2)"
          footer={
            <span className="font-medium text-ink">
              price +{f.dP}, quantity −{-f.dQ} (−{-f.pctQ}%)
            </span>
          }
        >
          <ShockPanel kind="flat" />
        </Panel>
      </PanelGrid>
      <Key
        items={[
          { series: 'lib-c1', text: 'Demand' },
          { series: 'lib-c3', text: 'Supply before' },
          { series: 'lib-c4', text: 'Supply after (dashed)' },
        ]}
      />
      <Reading items={[`Cost shock +${F32.shock}: the vertical double arrow at Q = 40 runs from S0 (P = 10) to S1 (P = 13).`, 'e1 = (40, 10) in both panels; e2 = (36, 12) on the left and (32, 11) on the right; grey dashed lines run from each to the price axis.']} />
    </Fig>
  )
}

/* ───────────────────────── f3-3 ───────────────────────── */

const eText = (p: number) => fixed(-(2 * p) / f33Q(p), 2)

function F33Fig() {
  const q12 = (w: number) => Math.round(Math.min(260, Math.max(210, w * 0.5)))
  const xs = { x: [0, 24] as [number, number], xTicks: ticks(0, 24, 4) }
  return (
    <Fig
      id="f3-3"
      number="3.3"
      title="Revenue rises with a falling price while demand is elastic and peaks where elasticity is minus one."
      note="Both panels use the same quantity axis. Moving right means a lower price. In the elastic part a lower price raises revenue; in the inelastic part it lowers revenue; at the midpoint (Q = 12, P = 6) revenue is at its maximum of 72."
    >
      <ChartPlot
        {...xs}
        y={[0, 12]}
        yTicks={ticks(0, 12, 3)}
        yLabel="Price P ($)"
        height={q12}
        label="Top panel: demand line Q = 24 − 2P from (0, 12) to (24, 0). The part above price 6, quantity below 12, is elastic (absolute elasticity above 1); the part below is inelastic. Dots at prices 1, 3, 6, 9 and 11 have elasticity −0.09, −0.33, −1.00, −3.00 and −11.00. The endpoints are open circles because elasticity is undefined at Q = 0 and zero at P = 0."
      >
        {(c: ChartCtx) => {
          const short = narrow(c, 400)
          return (
            <g>
              <Area pts={[[0, 12], [12, 6], [12, 0], [0, 0]]} c={c} series="lib-c1" opacity={0.15} />
              <Area pts={[[12, 6], [24, 0], [12, 0]]} c={c} series="lib-c2" opacity={0.15} />
              <Trace pts={[[0, 12], [24, 0]]} c={c} series="lib-c1" width={2.75} />
              <VRule c={c} x={12} y0={0} y1={12} series="muted" dotted />
              {F33_PRICES.map((p) => (
                <g key={p}>
                  <ChartMarker c={c} at={[f33Q(p), p]} series="lib-c2" size={4} />
                  <Lbl c={c} at={[f33Q(p), p]} dx={p === 6 ? -8 : 8} dy={p === 6 ? 16 : -7} anchor={p === 6 ? 'end' : 'start'} size={11} bold>
                    {eText(p)}
                  </Lbl>
                </g>
              ))}
              <ChartMarker c={c} at={[0, 12]} shape="ring" series="lib-ink" size={4.5} />
              <ChartMarker c={c} at={[24, 0]} shape="ring" series="lib-ink" size={4.5} />
              <Lbl c={c} at={[0, 12]} dx={8} dy={4} size={11}>
                not defined
              </Lbl>
              <Lbl c={c} at={[24, 0]} dx={-8} dy={-8} anchor="end" size={11}>
                zero
              </Lbl>
              <Lbl c={c} at={[2, 3]} dx={4} series="lib-c1" bold size={11}>
                {short ? 'elastic' : 'elastic, |E_D| > 1'}
              </Lbl>
              <Lbl c={c} at={[22, 3]} dx={-4} anchor="end" series="lib-c2" bold size={11}>
                {short ? 'inelastic' : 'inelastic, |E_D| < 1'}
              </Lbl>
            </g>
          )
        }}
      </ChartPlot>
      <ChartPlot
        {...xs}
        y={[0, 80]}
        yTicks={ticks(0, 80, 20)}
        xLabel="Quantity Q"
        yLabel="Revenue R ($)"
        height={q12}
        label="Bottom panel: revenue R = Q(24 − Q)/2 against quantity from 0 to 24. It rises to a maximum of 72 at Q = 12, where price is 6 and elasticity is −1, then falls. Dots at prices 1, 3, 6, 9 and 11 are at (22, 22), (18, 54), (12, 72), (6, 54) and (2, 22)."
      >
        {(c: ChartCtx) => (
          <g>
            <Trace pts={sample(f33R, 0, 24)} c={c} series="lib-c3" width={2.75} />
            <VRule c={c} x={12} y0={0} y1={80} series="muted" dotted />
            {F33_PRICES.map((p) => (
              <g key={p}>
                <ChartMarker c={c} at={[f33Q(p), f33R(f33Q(p))]} series="lib-c2" size={p === 6 ? 5.5 : 4} />
                <Lbl c={c} at={[f33Q(p), f33R(f33Q(p))]} dx={p === 6 ? 8 : p > 6 ? -8 : 8} dy={p === 6 ? -8 : p > 6 ? 16 : 16} anchor={p <= 6 ? 'start' : 'end'} size={11} bold>
                  {`P=${p}`}
                </Lbl>
              </g>
            ))}
            <Lbl c={c} at={[12, 72]} dx={-8} dy={-8} anchor="end" size={11} bold>
              max R = 72
            </Lbl>
          </g>
        )}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Demand line; elastic part (shaded)' },
          { series: 'lib-c2', text: 'Inelastic part (shaded); the five price dots' },
          { series: 'lib-c3', text: 'Revenue curve' },
        ]}
      />
      <Reading
        items={[
          `Prices 1, 3, 6, 9, 11 give E_D = ${F33_PRICES.map(eText).join(', ')}; quantities 22, 18, 12, 6, 2; revenues 22, 54, 72, 54, 22.`,
          'The endpoints are open circles: E_D is not defined at Q = 0 and zero at P = 0.',
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i3-1 ───────────────────────── */

const I31_DEFAULT = { a: 24, b: 2, p: 3 }

function I31Fig() {
  const [a, setA] = useState(I31_DEFAULT.a)
  const [b, setB] = useState(I31_DEFAULT.b)
  const [pRaw, setP] = useState(I31_DEFAULT.p)
  const choke = a / b
  const p = Math.min(pRaw, choke)
  const d = demandLine(a, b, p)
  const cls = elasticClass(d.elasticity)
  const atChoke = d.q === 0
  const reset = () => {
    setA(I31_DEFAULT.a)
    setB(I31_DEFAULT.b)
    setP(I31_DEFAULT.p)
  }
  const band = a * 0.035
  const maxR = d.maxRevenue
  const qTicks = niceTicks(0, a, 6)
  const pTicks = niceTicks(0, choke, 5)
  return (
    <Fig
      id="i3-1"
      number="3.4"
      kind="Interactive"
      title="Slide the price along a straight demand line and watch elasticity and revenue."
      note="The dot moves along the demand line Q = a − bP. Elasticity is large near the top, minus one at the midpoint and small near the bottom; revenue (the shaded rectangle) is largest at the midpoint."
    >
      <ControlGrid>
        <StrictSliderField name="Max quantity a" label="Max quantity a" value={a} min={10} max={60} step={1} unit="units" onChange={setA} format={(v) => String(v)} />
        <StrictSliderField name="Slope b" label="Slope b" value={b} min={0.5} max={6} step={0.5} onChange={setB} format={(v) => v.toFixed(1)} />
        {choke > 0.1 ? (
          <StrictSliderField name="Price P" label="Price P ($)" value={p} min={0} max={choke} step={0.1} unit="$" onChange={(v) => setP(Math.min(v, choke))} format={(v) => v.toFixed(2)} />
        ) : (
          <p className="text-sm text-ink-muted">The choke price a/b is too small for the price slider.</p>
        )}
      </ControlGrid>
      <ButtonRow>
        <ResetButton onClick={reset} />
        <ActionButton onClick={() => setP(d.maxPrice)}>Go to maximum revenue</ActionButton>
        <ActionButton onClick={() => setP(choke)}>Go to choke price</ActionButton>
      </ButtonRow>
      <div className="@container mt-6">
        <div className="grid grid-cols-1 gap-6 @min-[44rem]:grid-cols-[3fr_2fr]">
          <ChartPlot
            x={[0, a]}
            y={[0, choke]}
            xTicks={qTicks}
            yTicks={pTicks}
            xLabel="Quantity Q"
            yLabel="Price P ($)"
            height={(w) => Math.round(Math.min(380, Math.max(260, w * 0.75)))}
            label={`Demand line Q = ${a} − ${b}P from price 0 to the choke price ${fixed(choke, 2)}. The dot is at price ${fixed(p, 2)}, quantity ${fixed(d.q, 2)}; revenue is ${fixed(d.revenue, 2)}. The revenue-maximising price is ${fixed(d.maxPrice, 2)}. The dot is ${cls}.`}
          >
            {(c: ChartCtx) => (
              <g>
                <Area pts={[[0, d.maxPrice], [band, d.maxPrice], [band, choke], [0, choke]]} c={c} series="lib-c1" opacity={0.3} />
                <Area pts={[[0, 0], [band, 0], [band, d.maxPrice], [0, d.maxPrice]]} c={c} series="lib-c2" opacity={0.3} />
                <Area pts={[[0, 0], [d.q, 0], [d.q, p], [0, p]]} c={c} series="lib-c3" opacity={0.25} />
                <Trace pts={[[a, 0], [0, choke]]} c={c} series="lib-c1" width={2.75} />
                <HRule c={c} y={d.maxPrice} x0={0} x1={a} series="muted" />
                <ChartMarker c={c} at={[d.q, p]} series="lib-c2" size={6} />
                <Lbl c={c} at={[d.q, p]} dx={10} dy={-8} bold size={12}>
                  {cls === 'undefined' ? 'choke price' : cls}
                </Lbl>
              </g>
            )}
          </ChartPlot>
          <ChartPlot
            x={[0, choke]}
            y={[0, maxR * 1.1]}
            xTicks={niceTicks(0, choke, 4)}
            yTicks={niceTicks(0, maxR * 1.1, 4)}
            xLabel="Price P ($)"
            yLabel="Revenue R ($)"
            height={(w) => Math.round(Math.min(380, Math.max(250, w * 0.85)))}
            label={`Revenue R = P(a − bP) against price. It is zero at price 0 and at the choke price and peaks at price ${fixed(d.maxPrice, 2)} with revenue ${fixed(maxR, 2)}. The dot is at price ${fixed(p, 2)}, revenue ${fixed(d.revenue, 2)}.`}
          >
            {(c: ChartCtx) => (
              <g>
                <Trace pts={sample((x) => x * (a - b * x), 0, choke)} c={c} series="lib-c3" width={2.75} />
                <VRule c={c} x={d.maxPrice} y0={0} y1={maxR} series="muted" />
                <ChartMarker c={c} at={[d.maxPrice, maxR]} shape="diamond" series="lib-ink" size={5} />
                <Lbl c={c} at={[d.maxPrice, maxR]} dx={8} dy={-6} size={11} bold>
                  max
                </Lbl>
                <ChartMarker c={c} at={[p, d.revenue]} series="lib-c2" size={5.5} />
              </g>
            )}
          </ChartPlot>
        </div>
      </div>
      <Key
        items={[
          { series: 'lib-c1', text: 'Demand line; elastic zone (P above a/(2b))' },
          { series: 'lib-c2', text: 'The dot; inelastic zone' },
          { series: 'lib-c3', text: 'Revenue rectangle and curve' },
        ]}
      />
      <StatGrid cols={3}>
        <Stat label="Quantity Q = a − bP" value={fixed(d.q, 2)} />
        <Stat label="Elasticity E_D = −bP/Q" value={d.elasticity === null ? 'not defined' : fixed(d.elasticity, 2)} sub={cls === 'undefined' ? undefined : cls} emphasis />
        <Stat label="Revenue R = PQ" value={fixed(d.revenue, 2)} />
        <Stat label="dR/dP = Q(1 + E_D)" value={fixed(d.dRdP, 2)} sub={revenueAdvice(d.dRdP)} />
        <Stat label="Revenue-maximising price a/(2b)" value={fixed(d.maxPrice, 2)} sub={`maximum revenue a²/(4b) = ${fixed(d.maxRevenue, 2)}`} />
        <Stat label="Choke price a/b" value={fixed(choke, 2)} />
      </StatGrid>
      <div aria-live="polite" className="mt-3 space-y-1 text-sm leading-relaxed text-ink-muted">
        {p === 0 ? <p>price is zero: revenue is zero</p> : null}
        {atChoke ? <p>Q = 0: elasticity not defined (price is at the choke price)</p> : null}
        <p>
          Currently {cls === 'undefined' ? 'at the choke price' : cls}; {revenueAdvice(d.dRdP)}.
        </p>
      </div>
    </Fig>
  )
}

/* ───────────────────────── f3-4 ───────────────────────── */

const porkAxes = { x: [0, 300] as [number, number], y: [0, 8] as [number, number], xTicks: (w: number) => thin(ticks(0, 300, 50), w, 340), yTicks: ticks(0, 8, 1) }

function F34Fig() {
  const t = porkTax()
  return (
    <Fig
      id="f3-4"
      number="3.5"
      title="The pork tax of Lecture 3: buyers pay 4.00, sellers keep 2.95, and the government collects 216.3 million dollars."
      note="The tax shifts supply up by 1.05. The price paid by buyers rises by 0.70 and the price received by sellers falls by 0.35, so buyers bear two thirds because demand is less elastic (−0.3) than supply (0.6). The shaded rectangle is the tax revenue; the grey triangle is the trades that no longer happen."
      evidence="SYNTHESIS"
    >
      <ChartPlot
        {...porkAxes}
        xLabel="Quantity Q (million kg per year)"
        yLabel="Price P ($ per kg)"
        height={(w) => Math.round(Math.min(400, Math.max(280, w * 0.7)))}
        label="Pork market with a tax of 1.05 per kg. Demand Q = 286 − 20P and supply before tax Q = 88 + 40P cross at e1, quantity 220, price 3.30. The tax shifts supply up by 1.05; the new equilibrium e2 is at quantity 206, price 4.00. Sellers keep 2.95. The rectangle from quantity 0 to 206 between 2.95 and 4.00 is tax revenue, 216.3. The thin triangle (206, 2.95), (206, 4.00), (220, 3.30) is lost trades. Buyers' price rises by 0.70, two thirds of the tax; sellers' price falls by 0.35, one third."
      >
        {(c: ChartCtx) => {
          const short = narrow(c, 440)
          return (
            <g>
              <Area pts={[[0, t.sellersPrice], [206, t.sellersPrice], [206, 4], [0, 4]]} c={c} series="lib-c2" opacity={0.2} />
              <Area pts={[[206, t.sellersPrice], [206, 4], [220, 3.3]]} c={c} series="muted" opacity={0.45} />
              <ClipBox c={c}>
                <Trace pts={[[0, 14.3], [300, 14.3 - 15]]} c={c} series="lib-c1" width={2.75} />
                <Trace pts={[[88, 0], [300, 5.3]]} c={c} series="lib-c3" width={2.5} />
                <Trace pts={[[88, 1.05], [300, 6.35]]} c={c} series="lib-c4" width={2.5} dashed />
              </ClipBox>
              <HRule c={c} y={3.3} x0={0} x1={220} series="muted" />
              <HRule c={c} y={4} x0={0} x1={206} series="muted" />
              <HRule c={c} y={t.sellersPrice} x0={0} x1={206} series="muted" />
              <VRule c={c} x={206} y0={0} y1={t.sellersPrice} series="muted" />
              <DArr c={c} a={[206, t.sellersPrice]} b={[206, 4]} series="lib-ink" width={1.75} />
              <Lbl c={c} at={[206, 4]} dx={-8} dy={-8} anchor="end" bold size={11}>
                {short ? 'tax 1.05' : 'tax 1.05'}
              </Lbl>
              <Lbl c={c} at={[125, 3.5]} anchor="middle" series="lib-c2" bold size={11}>
                {short ? 'revenue 216.3' : 'tax revenue = 1.05 × 206 = 216.3'}
              </Lbl>
              <DArr c={c} a={[8, 3.3]} b={[8, 4]} series="lib-c1" width={1.5} />
              <DArr c={c} a={[8, t.sellersPrice]} b={[8, 3.3]} series="lib-c3" width={1.5} />
              <Lbl c={c} at={[8, 3.65]} dx={7} dy={4} series="lib-c1" bold size={11}>
                {short ? '0.70' : '0.70 (2/3)'}
              </Lbl>
              <Lbl c={c} at={[8, 3.12]} dx={7} dy={4} series="lib-c3" bold size={11}>
                {short ? '0.35' : '0.35 (1/3)'}
              </Lbl>
              <ChartMarker c={c} at={[220, 3.3]} series="lib-ink" size={4.5} />
              <ChartMarker c={c} at={[206, 4]} series="lib-c4" size={4.5} />
              <ChartMarker c={c} at={[206, t.sellersPrice]} series="lib-c3" size={4.5} />
              <Lbl c={c} at={[220, 3.3]} dx={8} dy={4} bold size={11}>
                e1
              </Lbl>
              <Lbl c={c} at={[206, 4]} dx={8} dy={-8} bold size={11}>
                e2
              </Lbl>
              <Lbl c={c} at={[206, t.sellersPrice]} dx={-8} dy={16} anchor="end" bold size={11}>
                {short ? '2.95' : 'sellers 2.95'}
              </Lbl>
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Demand D' },
          { series: 'lib-c3', text: 'Supply before tax S1' },
          { series: 'lib-c4', text: 'Supply after tax S2 (dashed)' },
          { series: 'lib-c2', text: 'Tax revenue' },
        ]}
      />
      <Reading
        items={[
          "e1 = (220, 3.30) on D and S1; e2 = (206, 4.00) on D and S2; sellers' price point (206, 2.95) on S1.",
          "Bracket from 3.30 to 4.00 on the price axis: buyers' share 0.70 (2/3). Bracket from 2.95 to 3.30: sellers' share 0.35 (1/3).",
          'Vertical double arrow at Q = 206 from 2.95 to 4.00: tax 1.05. Grey triangle: lost trades.',
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f3-5 ───────────────────────── */

function ShiftPanel({ kind }: { kind: 'demand' | 'supply' }) {
  const d = kind === 'demand'
  const r = d ? porkDemandShift() : porkSupplyShift()
  return (
    <ChartPlot
      {...porkAxes}
      xLabel="Q (million kg per year)"
      yLabel="P ($ per kg)"
      height={(w) => Math.round(Math.min(340, Math.max(250, w * 0.8)))}
      label={
        d
          ? 'Left panel: demand shifts right from Q = 286 − 20P to Q = 326 − 20P. The market slides along supply Q = 88 + 40P from e1 (220, 3.30) to e2 prime (246.67, 3.97). Price up 20.2 percent, quantity up 12.1 percent, ratio plus 0.60: the supply elasticity.'
          : 'Right panel: supply shifts up by the tax 1.05, from Q = 88 + 40P to Q = 46 + 40P. The market slides along demand Q = 286 − 20P from e1 (220, 3.30) to e2 (206, 4.00). Price up 21.2 percent, quantity down 6.4 percent, ratio minus 0.30: the demand elasticity.'
      }
    >
      {(c: ChartCtx) => (
        <g>
          <ClipBox c={c}>
            <Trace pts={[[0, 14.3], [300, -0.7]]} c={c} series="lib-c1" width={d ? 2 : 4.5} />
            <Trace pts={[[88, 0], [300, 5.3]]} c={c} series="lib-c3" width={d ? 4.5 : 2} />
            {d ? <Trace pts={[[0, 16.3], [300, 1.3]]} c={c} series="lib-c1" width={2.25} dashed /> : <Trace pts={[[46, 0], [300, 6.35]]} c={c} series="lib-c4" width={2.25} dashed />}
          </ClipBox>
          <Seg c={c} a={[r.e1.q, r.e1.p]} b={[r.e2.q, r.e2.p]} series={d ? 'lib-c3' : 'lib-c1'} width={5.5} />
          {d ? <Arr c={c} from={[166, 6]} to={[206, 6]} series="lib-ink" width={2} /> : <Arr c={c} from={[272, 4.6]} to={[230, 4.6]} series="lib-ink" width={2} />}
          <ChartMarker c={c} at={[r.e1.q, r.e1.p]} series="lib-ink" size={4.5} />
          <ChartMarker c={c} at={[r.e2.q, r.e2.p]} series="lib-c2" size={4.5} />
          <Lbl c={c} at={[r.e1.q, r.e1.p]} dx={d ? 8 : 8} dy={d ? 18 : 16} bold size={11}>
            e1
          </Lbl>
          <Lbl c={c} at={[r.e2.q, r.e2.p]} dx={d ? 8 : -8} dy={d ? -8 : -8} anchor={d ? 'start' : 'end'} bold size={11}>
            {d ? "e2'" : 'e2'}
          </Lbl>
          <Lbl c={c} at={[10, 7.4]} dx={0} series="lib-c1" bold size={11}>
            D0
          </Lbl>
          <Lbl c={c} at={[292, 5.1]} dx={0} dy={-6} anchor="end" series="lib-c3" bold size={11}>
            S0
          </Lbl>
          <Lbl c={c} at={d ? [40, 8] : [292, 6.2]} dx={d ? 6 : 0} dy={d ? 0 : -6} anchor={d ? 'start' : 'end'} series={d ? 'lib-c1' : 'lib-c4'} bold size={11}>
            {d ? 'D1' : 'S1'}
          </Lbl>
        </g>
      )}
    </ChartPlot>
  )
}

function F35Fig() {
  const dm = porkDemandShift()
  const sp = porkSupplyShift()
  return (
    <Fig
      id="f3-5"
      number="3.6"
      title="A demand shift traces out supply; a supply shift traces out demand."
      note="Left: demand shifts right and the market slides along the supply curve, so price and quantity rise together and the ratio measures supply. Right: supply shifts left and the market slides along the demand curve, so the ratio measures demand. The curves are straight lines built from the lecture's numbers."
      evidence="SYNTHESIS"
    >
      <PanelGrid>
        <Panel
          title="Demand shifts: the market moves along supply"
          footer={
            <span className="font-medium text-ink">
              price +{dm.pctP.toFixed(1)}%, quantity +{dm.pctQ.toFixed(1)}%, ratio +{dm.ratio.toFixed(2)} = supply elasticity
            </span>
          }
        >
          <ShiftPanel kind="demand" />
        </Panel>
        <Panel
          title="Supply shifts: the market moves along demand"
          footer={
            <span className="font-medium text-ink">
              price +{sp.pctP.toFixed(1)}%, quantity {sgn(sp.pctQ, 1)}%, ratio {sgn(sp.ratio, 2)} = demand elasticity
            </span>
          }
        >
          <ShiftPanel kind="supply" />
        </Panel>
      </PanelGrid>
      <Key
        items={[
          { series: 'lib-c1', text: 'Demand (D1 dashed)' },
          { series: 'lib-c3', text: 'Supply S0' },
          { series: 'lib-c4', text: 'Supply S1 after the tax (dashed)' },
          { series: 'lib-c2', text: 'New equilibrium' },
        ]}
      />
      <p className="mt-2 text-sm text-ink-muted">The thick segment from e1 to the new equilibrium lies along the curve the market moved along; the arrow shows the direction of the shift.</p>
    </Fig>
  )
}

/* ───────────────────────── i3-2 ───────────────────────── */

const pct1 = (v: number) => `${fixed(v, 1)} percent`
const pct2 = (v: number, signed = false) => `${fixed(v, 2, signed)} percent`

/** A split bar of total length tau: buyers' part then sellers' part, in a measured-width SVG. */
function SplitBar({ tau, sB, ok }: { tau: number; sB: number; ok: boolean }) {
  return (
    <WidthBox initial={320}>
      {(w) => {
        const W = Math.max(220, w)
        const pad = 6
        const iw = W - 2 * pad
        const bw = ok ? iw : 0
        const xB = bw * sB
        return (
          <svg width={W} height={74} viewBox={`0 0 ${W} 74`} role="img" aria-label={ok ? `Tax of ${tau} percent of the price split into a buyers' part of ${fixed(sB * tau, 2)} percent and a sellers' part of ${fixed((1 - sB) * tau, 2)} percent.` : 'The tax split is not determined.'} className="block max-w-full select-none">
            <text x={pad} y={14} fontSize={12} className="fill-ink-muted">
              Tax = {tau}% of the initial price
            </text>
            {ok ? (
              <g>
                <rect x={pad} y={22} width={xB} height={26} style={{ fill: 'var(--lib-c1)', fillOpacity: 0.85 }} />
                <rect x={pad + xB} y={22} width={bw - xB} height={26} style={{ fill: 'var(--lib-c3)', fillOpacity: 0.85 }} />
                <text x={pad + xB / 2} y={65} fontSize={11} textAnchor="middle" className="fill-ink">
                  {xB > 70 ? `buyers ${fixed(sB * tau, 2)}%` : xB > 30 ? `${fixed(sB * tau, 1)}%` : ''}
                </text>
                <text x={pad + xB + (bw - xB) / 2} y={65} fontSize={11} textAnchor="middle" className="fill-ink">
                  {bw - xB > 70 ? `sellers ${fixed((1 - sB) * tau, 2)}%` : bw - xB > 30 ? `${fixed((1 - sB) * tau, 1)}%` : ''}
                </text>
              </g>
            ) : (
              <rect x={pad} y={22} width={iw} height={26} className="fill-none stroke-line" strokeDasharray="4 3" />
            )}
          </svg>
        )
      }}
    </WidthBox>
  )
}

/** Straight demand/supply of slopes −10|E_D| and +10 E_S through (100, 10); infinite = horizontal, 0 = vertical. */
function curvePts(kind: 'd' | 's', e: number, inf: boolean, dP = 0): Pt[] {
  if (inf) return [[0, 10 + dP], [200, 10 + dP]]
  if (e === 0) return [[100, -5], [100, 25]]
  const s = (kind === 'd' ? -1 : 1) / (10 * e)
  return [[0, 10 + dP - 100 * s], [200, 10 + dP + 100 * s]]
}

function I32Fig() {
  const [ed, setEd] = useState<number>(I32_DEFAULT.ed)
  const [es, setEs] = useState<number>(I32_DEFAULT.es)
  const [tau, setTau] = useState<number>(I32_DEFAULT.tau)
  const [dInf, setDInf] = useState(false)
  const [sInf, setSInf] = useState(false)
  const r = burden(ed, es, tau, dInf, sInf)
  const ok = r.status === 'ok'
  const determined = r.status === 'ok' || r.status === 'collapse'
  const reset = () => {
    setEd(I32_DEFAULT.ed)
    setEs(I32_DEFAULT.es)
    setTau(I32_DEFAULT.tau)
    setDInf(false)
    setSInf(false)
  }
  const dTax = (tau / 100) * 10
  const pB = 10 * (1 + (determined ? r.sB : 0.5) * (tau / 100))
  const pS = 10 * (1 - (determined ? r.sS : 0.5) * (tau / 100))
  const q2 = ok ? 100 * (1 + r.dQ / 100) : 100
  const message =
    r.status === 'both-inelastic'
      ? 'Both sides are perfectly inelastic: the quantity does not change and the split is not determined by elasticities'
      : r.status === 'both-elastic'
        ? 'Both curves are horizontal: no equilibrium after the tax'
        : r.status === 'collapse'
          ? 'The quantity change reaches −100 percent or more: a tax this large relative to these elasticities is outside what the small-tax formula describes, so the quantity and revenue are not shown.'
          : null
  return (
    <Fig
      id="i3-2"
      number="3.7"
      kind="Interactive"
      title="Who bears a tax? Move the elasticities and watch the burden shift."
      note="A small per-unit tax equal to a fraction of the price is shared in proportion to the other side's elasticity: buyers pay E_S / (E_S + |E_D|) of it. This is exact for straight-line curves and an approximation otherwise."
    >
      <ControlGrid>
        <StrictSliderField name="Absolute demand elasticity" label="Absolute demand elasticity |E_D|" value={ed} min={0} max={10} step={0.05} onChange={setEd} format={(v) => v.toFixed(2)} />
        <StrictSliderField name="Supply elasticity" label="Supply elasticity E_S" value={es} min={0} max={10} step={0.05} onChange={setEs} format={(v) => v.toFixed(2)} />
        <StrictSliderField name="Tax" label="Tax as a percentage of the initial price" value={tau} min={0} max={30} step={1} unit="%" onChange={setTau} format={(v) => String(v)} />
      </ControlGrid>
      <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-ink">
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={dInf} onChange={(e) => setDInf(e.target.checked)} className="h-4 w-4" />
          demand perfectly elastic
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={sInf} onChange={(e) => setSInf(e.target.checked)} className="h-4 w-4" />
          supply perfectly elastic
        </label>
        <ResetButton onClick={reset} />
      </div>
      <div className="@container mt-6">
        <div className="grid grid-cols-1 gap-6 @min-[44rem]:grid-cols-2">
          <div className="min-w-0">
            <SplitBar tau={tau} sB={ok || r.status === 'collapse' ? r.sB : 0} ok={determined} />
            <p className="mt-2 text-sm text-ink-muted">{determined ? 'Left part: buyers; right part: sellers' : 'The split is not determined'}; total length = the tax.</p>
          </div>
          <ChartPlot
            x={[0, 200]}
            y={[0, 20]}
            xTicks={(w) => thin(ticks(0, 200, 50), w, 300)}
            yTicks={ticks(0, 20, 5)}
            xLabel="Quantity Q (schematic)"
            yLabel="Price P"
            height={(w) => Math.round(Math.min(340, Math.max(250, w * 0.85)))}
            label={ok ? `Schematic market through quantity 100, price 10. After the tax the quantity is ${fixed(q2, 1)}, buyers pay ${fixed(pB, 2)} and sellers receive ${fixed(pS, 2)}.` : 'Schematic market; the after-tax result is not shown for these settings.'}
          >
            {(c: ChartCtx) => (
              <g>
                <ClipBox c={c}>
                  <Trace pts={curvePts('d', ed, dInf)} c={c} series="lib-c1" width={2.75} />
                  <Trace pts={curvePts('s', es, sInf)} c={c} series="lib-c3" width={2.5} />
                  {determined ? <Trace pts={curvePts('s', es, sInf, dTax)} c={c} series="lib-c4" width={2.5} dashed /> : null}
                </ClipBox>
                <ChartMarker c={c} at={[100, 10]} series="lib-ink" size={4.5} />
                {ok ? (
                  <g>
                    <Area pts={[[0, pS], [q2, pS], [q2, pB], [0, pB]]} c={c} series="lib-c2" opacity={0.22} />
                    <HRule c={c} y={pB} x0={0} x1={q2} series="muted" />
                    <HRule c={c} y={pS} x0={0} x1={q2} series="muted" />
                    <DArr c={c} a={[q2, pS]} b={[q2, pB]} series="lib-ink" width={1.75} />
                    <ChartMarker c={c} at={[q2, pB]} series="lib-c1" size={4} />
                    <ChartMarker c={c} at={[q2, pS]} series="lib-c3" size={4} />
                  </g>
                ) : null}
                <Lbl c={c} at={[100, 10]} dx={8} dy={16} size={11} bold>
                  before
                </Lbl>
              </g>
            )}
          </ChartPlot>
        </div>
      </div>
      <Key
        items={[
          { series: 'lib-c1', text: 'Demand (slope −10|E_D| quantity per dollar)' },
          { series: 'lib-c3', text: 'Supply before (slope +10 E_S)' },
          { series: 'lib-c4', text: 'Supply after the tax (dashed)' },
          { series: 'lib-c2', text: 'Tax revenue rectangle' },
        ]}
      />
      {message ? (
        <p role="status" className="mt-4 rounded-sm border border-line-strong px-4 py-3 text-sm text-ink">
          {message}
        </p>
      ) : null}
      {determined ? (
        <StatGrid cols={3}>
          <Stat label="Buyers' share" value={pct1(r.sB * 100)} emphasis />
          <Stat label="Sellers' share" value={pct1(r.sS * 100)} emphasis />
          <Stat label="Change in buyers' price" value={pct2(r.dPb, true)} />
          <Stat label="Change in sellers' price" value={pct2(r.dPs, true)} />
          {ok ? <Stat label="Change in quantity" value={pct2(r.dQ, true)} /> : null}
          {ok ? <Stat label="Tax revenue, % of initial spending" value={pct2(r.revenuePct)} /> : null}
        </StatGrid>
      ) : null}
    </Fig>
  )
}

export function Ch03Visual({ id }: { id: string }) {
  switch (id) {
    case 'f3-1':
      return <F31Fig />
    case 'f3-2':
      return <F32Fig />
    case 'f3-3':
      return <F33Fig />
    case 'i3-1':
      return <I31Fig />
    case 'f3-4':
      return <F34Fig />
    case 'f3-5':
      return <F35Fig />
    case 'i3-2':
      return <I32Fig />
    default:
      return null
  }
}
