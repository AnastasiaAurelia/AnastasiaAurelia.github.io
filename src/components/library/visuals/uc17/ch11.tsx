import { useRef, useState, type PointerEvent } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, Toggle } from '@/components/long-form/chart-kit'
import { ChartPlot, type ChartCtx } from '@/components/library/prob-kit'
import { StrictSliderField } from '@/components/library/viz-kit'
import { Area, ChartMarker, ClipBox, DArr, Fig, HRule, HatchArea, Key, Lbl, Panel, PanelGrid, Reading, SBar, Seg, Trace, VRule, YBracket, EqualWrap, equalHeight, equalMaxWidth, narrow, thin, ticks } from './shared'
import { StackedPlot, Link } from './stack'
import { fixed } from './math-ch02'
import { sampleFn } from './math-ch04'
import {
  BOX,
  F114,
  F116,
  FLAG_TEXT,
  I111_DEFAULT,
  I112_DEFAULT,
  I112_MARKS,
  I112_MAX,
  POLICIES,
  annY,
  bobY,
  budgetY,
  contractY,
  lens,
  niceMax,
  niceTicks0,
  outcome,
  taxBuyerPrice,
  taxDwl,
  taxQ,
  taxRevenue,
  taxSellerPrice,
  welfareM,
  type Market,
  type Policy,
} from './math-ch11'

const fmtN = (v: number) => String(Number(v.toFixed(4)))
const sg = (v: number, d: number) => fixed(v, d, true)
const tall = (w: number) => Math.round(Math.min(420, Math.max(270, w * 0.72)))
const half = (w: number) => Math.round(Math.min(340, Math.max(250, w * 0.9)))

/* ───────────────────────── f11-1 ───────────────────────── */

function F111Fig() {
  return (
    <Fig
      id="f11-1"
      number="11.1"
      title="A price rise from $100 to $110 shrinks consumer surplus by a thin triangle of dropouts and a tall rectangle of buyers who stay."
      note="Each point on the demand line is one person's willingness to pay. Raising the price from $100 to $110 removes persons 91 to 100 (small triangle) and takes $10 more from each of the 90 who remain (rectangle). The straight line is an assumption: the lecture states only the two points."
    >
      <ChartPlot
        x={[0, 200]}
        y={[0, 200]}
        xTicks={(w) => thin(ticks(0, 200, 50), w, 300)}
        yTicks={ticks(0, 200, 50)}
        xLabel="Person (ranked by willingness to pay)"
        yLabel="Price and value ($)"
        height={tall}
        label="Demand line D(q) = 200 − q through person 90 at $110 and person 100 at $100. Region 1, consumer surplus at $110, triangle with vertices (0, 110), (90, 110), (0, 200), area 4050. Region 2, rectangle from (0, 100) to (90, 110), the extra paid by buyers who stay, area 900. Region 3, triangle (90, 110), (100, 100), (90, 100), the dropouts' lost surplus, area 50. Together 4050 + 900 + 50 = 5000, the consumer surplus at $100."
      >
        {(c: ChartCtx) => {
          const short = narrow(c, 460)
          return (
            <g>
              <Area pts={[[0, 110], [90, 110], [0, 200]]} c={c} series="lib-c1" opacity={0.3} />
              <Area pts={[[0, 100], [90, 100], [90, 110], [0, 110]]} c={c} series="lib-c4" opacity={0.4} />
              <Area pts={[[90, 110], [100, 100], [90, 100]]} c={c} series="lib-c3" opacity={0.55} />
              <HRule c={c} y={100} series="lib-c3" width={1.25} />
              <HRule c={c} y={110} series="lib-c3" width={1.25} />
              <Trace pts={[[0, 200], [200, 0]]} c={c} series="lib-c1" width={2.75} />
              <ChartMarker c={c} at={[90, 110]} series="lib-c4" size={5} />
              <ChartMarker c={c} at={[100, 100]} series="lib-c4" size={5} />
              <Lbl c={c} at={[5, 175]} series="lib-c1" bold size={11}>
                {short ? 'CS 4050' : 'CS at $110: 4050'}
              </Lbl>
              <Lbl c={c} at={[0, 100]} dx={4} dy={30} series="lib-c4" bold size={11}>
                {short ? 'stay: 900' : 'paid extra by those who stay: 900'}
              </Lbl>
              <Lbl c={c} at={[100, 100]} dx={8} dy={46} series="lib-c3" bold size={11}>
                {short ? 'out: 50' : "dropouts' lost surplus: 50"}
              </Lbl>
              <Lbl c={c} at={[200, 110]} dx={-4} dy={-6} anchor="end" series="lib-c3" bold size={11}>
                $110
              </Lbl>
              <Lbl c={c} at={[0, 100]} dx={4} dy={14} series="lib-c3" bold size={11}>
                $100
              </Lbl>
              <Lbl c={c} at={[90, 110]} dx={-8} dy={-8} anchor="end" series="lib-c4" bold size={11}>
                {short ? '90' : 'person 90'}
              </Lbl>
              <Lbl c={c} at={[100, 100]} dx={8} dy={14} series="lib-c4" bold size={11}>
                {short ? '100' : 'person 100'}
              </Lbl>
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Demand line; shaded triangle: consumer surplus at $110 = 4050' },
          { series: 'lib-c4', text: 'Rectangle: the extra $10 paid by each of the 90 who stay = 900' },
          { series: 'lib-c3', text: "Small triangle: dropouts' lost surplus = 50. Dashed lines: the prices $100 and $110" },
        ]}
      />
      <Reading items={['The original consumer surplus at $100 is the triangle (0, 100), (100, 100), (0, 200) = 5000 = 4050 + 900 + 50.']} />
    </Fig>
  )
}

/* ───────────────────────── f11-2 ───────────────────────── */

function F112Fig() {
  return (
    <Fig
      id="f11-2"
      number="11.2"
      title="In market M the two surplus triangles sit on either side of the price, and together they fill the region between demand and supply."
      note="Demand is willingness to pay and supply is marginal cost. Total surplus 96 + 144 = 240 is the area between the two curves up to the equilibrium quantity 24; the price only decides how that area is split."
    >
      <ChartPlot
        x={[0, 40]}
        y={[0, 24]}
        xTicks={(w) => thin(ticks(0, 40, 10), w, 300)}
        yTicks={ticks(0, 24, 4)}
        xLabel="Quantity Q"
        yLabel="Price ($)"
        height={tall}
        label="Market M: demand from (0, 20) to (40, 6.67) and supply from (0, 0) to (40, 20) meet at the equilibrium (24, 12). The consumer surplus triangle (0, 20), (24, 12), (0, 12) has area 96 and the producer surplus triangle (0, 0), (24, 12), (0, 12) has area 144. A dashed price line P = 12 runs to Q = 24. A bracket on the price axis from 12 to 20 marks 8, buyer 1's willingness to pay minus the price."
      >
        {(c: ChartCtx) => {
          const short = narrow(c, 460)
          return (
            <g>
              <Area pts={[[0, 20], [24, 12], [0, 12]]} c={c} series="lib-c1" opacity={0.3} />
              <Area pts={[[0, 0], [24, 12], [0, 12]]} c={c} series="lib-c2" opacity={0.3} />
              <ClipBox c={c}>
                <Trace pts={[[0, 20], [40, 20 - 40 / 3]]} c={c} series="lib-c1" width={2.75} />
                <Trace pts={[[0, 0], [40, 20]]} c={c} series="lib-c2" width={2.75} />
              </ClipBox>
              <Seg c={c} a={[0, 12]} b={[24, 12]} series="lib-c3" width={1.5} dashed />
              <ChartMarker c={c} at={[24, 12]} series="lib-c4" size={6} />
              <YBracket c={c} y1={12} y2={20} dx={5} />
              <Lbl c={c} at={[0, 16]} dx={14} dy={4} bold size={11}>
                8
              </Lbl>
              <Lbl c={c} at={[7, 14.6]} series="lib-c1" bold size={11}>
                {short ? 'CS 96' : 'consumer surplus 96'}
              </Lbl>
              <Lbl c={c} at={[5, 7.8]} series="lib-c2" bold size={11}>
                {short ? 'PS 144' : 'producer surplus 144'}
              </Lbl>
              <Lbl c={c} at={[24, 12]} dx={9} dy={16} series="lib-c4" bold size={11}>
                {short ? 'E' : '(24, 12)'}
              </Lbl>
              <Lbl c={c} at={[40, 12]} dx={-4} dy={-6} anchor="end" series="lib-c3" bold size={11}>
                P = 12
              </Lbl>
              <Lbl c={c} at={[40, 20 - 40 / 3]} dx={-4} dy={-8} anchor="end" series="lib-c1" bold size={11}>
                D
              </Lbl>
              <Lbl c={c} at={[40, 20]} dx={-4} dy={14} anchor="end" series="lib-c2" bold size={11}>
                S
              </Lbl>
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Demand D (P = 20 − Q/3); shaded: consumer surplus 96' },
          { series: 'lib-c2', text: 'Supply S (P = Q/2); shaded: producer surplus 144' },
          { series: 'lib-c3', text: 'Dashed: the price P = 12 up to Q = 24' },
          { series: 'lib-c4', text: 'E = (24, 12): the marginal buyer and seller, zero surplus' },
        ]}
      />
      <Reading items={['Bracket on the price axis: 8 = 20 − 12, the willingness to pay of buyer 1 minus the price.']} />
    </Fig>
  )
}

/* ───────────────────────── f11-3 ───────────────────────── */

const F113_QS = [12, 15, 18, 24, 30]
const F113_LOSS = [60, 33.75, 15, 0, 15]

function F113Fig() {
  return (
    <Fig
      id="f11-3"
      number="11.3"
      title="Total surplus in market M climbs to its maximum at the equilibrium quantity and falls on both sides, and the loss grows with the square of the distance."
      note="Top: the gain from trading the Q-th unit, which is positive before 24 and negative after. Bottom: running total of those gains. The curve is flat near its peak, so small distortions cost little."
    >
      <StackedPlot
        x={[0, 36]}
        xTicks={(w) => thin(ticks(0, 36, 6), w, 300)}
        xLabel="Quantity Q"
        panels={[
          { y: [-10, 20], yTicks: ticks(-10, 20, 10), yLabel: 'D − S ($)' },
          { y: [0, 260], yTicks: ticks(0, 240, 40), yLabel: 'Total surplus W' },
        ]}
        heights={(w) => [Math.round(Math.min(190, Math.max(150, w * 0.33))), Math.round(Math.min(260, Math.max(200, w * 0.45)))]}
        label="Two stacked panels sharing the quantity axis. Top: the gain from the Q-th unit, D(Q) − S(Q) = 20 − 5Q/6, falling from 20 at Q = 0 through zero at Q = 24 to −10 at Q = 36; the area from 0 to 24 is 240 and the negative area from 24 to 30 is 15. Bottom: total surplus W(Q) = 20Q − 5Q²/12, with points (0, 0), (12, 180), (15, 206.25), (18, 225), (24, 240) and (30, 225); the loss from the maximum is 60, 33.75, 15, 0 and 15 at Q = 12, 15, 18, 24 and 30."
      >
        {([top, bot]) => {
          const short = narrow(top, 460)
          return (
            <g>
              <Area pts={[[0, 0], [0, 20], [24, 0]]} c={top} series="lib-c1" opacity={0.3} />
              <Area pts={[[24, 0], [30, -5], [30, 0]]} c={top} series="lib-c3" opacity={0.4} />
              <Seg c={top} a={[0, 0]} b={[36, 0]} series="muted" width={1.25} />
              <Trace pts={[[0, 20], [36, -10]]} c={top} series="lib-c1" width={2.75} />
              <Lbl c={top} at={[3, 8]} series="lib-c1" bold size={11}>
                {short ? '240' : 'total 240'}
              </Lbl>
              <Lbl c={top} at={[30, -5]} dx={-4} dy={14} anchor="end" series="lib-c3" bold size={11}>
                {short ? '−15' : 'negative part −15'}
              </Lbl>
              <Lbl c={top} at={[36, -10]} dx={-4} dy={-8} anchor="end" series="lib-c1" bold size={11}>
                D − S
              </Lbl>
              {F113_QS.map((q) => (
                <Link key={q} a={[q, -10]} ca={top} b={[q, 0]} cb={bot} series="muted" dotted width={1} />
              ))}
              <HRule c={bot} y={240} series="lib-c3" width={1.5} />
              <Trace pts={sampleFn(welfareM, 0, 36, 120)} c={bot} series="lib-c2" width={2.75} />
              {[0, ...F113_QS].map((q) => (
                <ChartMarker key={q} c={bot} at={[q, welfareM(q)]} series="lib-c4" size={5} />
              ))}
              <Lbl c={bot} at={[0, 240]} dx={4} dy={-6} series="lib-c3" bold size={11}>
                max 240
              </Lbl>
              {!short
                ? F113_QS.map((q, i) => (
                    <Lbl key={q} c={bot} at={[q, welfareM(q)]} dy={22 + (i % 2) * 16} anchor="middle" series="lib-c4" bold size={11}>
                      {`−${F113_LOSS[i]}`.replace('−0', '0')}
                    </Lbl>
                  ))
                : null}
            </g>
          )
        }}
      </StackedPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Top: gain from the Q-th unit D − S = 20 − 5Q/6; shaded area to Q = 24 is 240' },
          { series: 'lib-c3', text: 'Negative gain from Q = 24 to 30 (area 15); dashed: the maximum surplus 240' },
          { series: 'lib-c2', text: 'Bottom: total surplus W(Q) = 20Q − 5Q²/12; marked points at Q = 0, 12, 15, 18, 24, 30' },
        ]}
      />
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-0 text-left text-sm text-ink-muted">
          <caption className="sr-only">Total surplus and the loss from the maximum at the marked quantities</caption>
          <thead>
            <tr>
              <th className="pr-3 font-medium text-ink">Q</th>
              {[12, 15, 18, 24, 30].map((q) => (
                <th key={q} className="pr-3 font-medium text-ink">
                  {q}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <th className="pr-3 font-medium text-ink">W(Q)</th>
              {F113_QS.map((q) => (
                <td key={q} className="pr-3">
                  {fixed(welfareM(q), 2).replace(/\.00$/, '')}
                </td>
              ))}
            </tr>
            <tr>
              <th className="pr-3 font-medium text-ink">Loss</th>
              {F113_LOSS.map((l, i) => (
                <td key={i} className="pr-3">
                  {l}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </Fig>
  )
}

/* ───────────────────────── f11-4 ───────────────────────── */

function ControlPanel({ kind }: { kind: 'floor' | 'ceiling' }) {
  const floor = kind === 'floor'
  const d = floor ? F114.floor : F114.ceiling
  const p = d.p
  return (
    <Panel
      title={floor ? 'Price floor at 15' : 'Price ceiling at 9'}
      footer={
        <p className="text-sm text-ink-muted">
          ΔCS, ΔPS, ΔW = {sg(d.dCS, 2).replace(/\.00$/, '')}, {sg(d.dPS, 2)}, {sg(d.dW, 2)}
        </p>
      }
    >
      <ChartPlot
        x={[0, 40]}
        y={[0, 24]}
        xTicks={(w) => thin(ticks(0, 40, 10), w, 300)}
        yTicks={ticks(0, 24, 4)}
        xLabel="Quantity Q"
        yLabel="Price ($)"
        height={half}
        label={
          floor
            ? 'Market M with a price floor at 15. Quantity demanded at 15 is 15 and quantity supplied is 30, so 15 units are unsold. Consumer surplus triangle 37.5; producer surplus trapezoid (0, 0), (0, 15), (15, 15), (15, 7.5) of area 168.75, including the hatched transfer rectangle (0, 12) to (15, 15) of area 45; deadweight loss triangle (15, 7.5), (15, 15), (24, 12) of area 33.75. Changes: consumer surplus −58.5, producer surplus +24.75, total −33.75.'
            : 'Market M with a price ceiling at 9. Quantity supplied at 9 is 18 and quantity demanded is 33, so 15 units of demand are unmet. Consumer surplus trapezoid (0, 20), (18, 14), (18, 9), (0, 9) of area 144, including the hatched transfer rectangle (0, 9) to (18, 12) of area 54; producer surplus triangle (0, 0), (18, 9), (0, 9) of area 81; deadweight loss triangle (18, 9), (18, 14), (24, 12) of area 15. Changes: consumer surplus +48, producer surplus −63, total −15.'
        }
      >
        {(c: ChartCtx) => {
          const short = narrow(c, 460)
          return (
            <g>
              {floor ? (
                <g>
                  <Area pts={[[0, 20], [15, 15], [0, 15]]} c={c} series="lib-c1" opacity={0.3} />
                  <Area pts={[[0, 0], [0, 15], [15, 15], [15, 7.5]]} c={c} series="lib-c2" opacity={0.3} />
                  <HatchArea c={c} series="lib-c4" pts={[[0, 12], [15, 12], [15, 15], [0, 15]]} />
                  <Area pts={[[15, 7.5], [15, 15], [24, 12]]} c={c} series="lib-c3" opacity={0.5} />
                </g>
              ) : (
                <g>
                  <Area pts={[[0, 20], [18, 14], [18, 9], [0, 9]]} c={c} series="lib-c1" opacity={0.3} />
                  <Area pts={[[0, 0], [18, 9], [0, 9]]} c={c} series="lib-c2" opacity={0.3} />
                  <HatchArea c={c} series="lib-c4" pts={[[0, 9], [18, 9], [18, 12], [0, 12]]} />
                  <Area pts={[[18, 9], [18, 14], [24, 12]]} c={c} series="lib-c3" opacity={0.5} />
                </g>
              )}
              <ClipBox c={c}>
                <Trace pts={[[0, 20], [40, 20 - 40 / 3]]} c={c} series="lib-c1" width={2.5} />
                <Trace pts={[[0, 0], [40, 20]]} c={c} series="lib-c2" width={2.5} />
              </ClipBox>
              <HRule c={c} y={p} series="lib-c3" width={1.5} dashed={false} />
              <ChartMarker c={c} at={[24, 12]} shape="ring" series="lib-ink" size={5} />
              {floor ? (
                <g>
                  <ChartMarker c={c} at={[15, 15]} series="lib-c1" size={5} />
                  <ChartMarker c={c} at={[30, 15]} series="lib-c2" size={5} />
                  <DArr c={c} a={[15, 17]} b={[30, 17]} series="lib-c3" width={1.5} />
                  <Lbl c={c} at={[22.5, 17]} dy={-6} anchor="middle" series="lib-c3" bold size={11}>
                    {short ? 'unsold 15' : 'unsold: 15 units'}
                  </Lbl>
                  <Lbl c={c} at={[1, 17.8]} series="lib-c1" bold size={11}>
                    {short ? '37.5' : 'CS 37.5'}
                  </Lbl>
                  <Lbl c={c} at={[2, 5]} series="lib-c2" bold size={11}>
                    {short ? '168.75' : 'PS 168.75'}
                  </Lbl>
                  <Lbl c={c} at={[7.5, 13.5]} anchor="middle" series="lib-c4" bold size={11}>
                    45
                  </Lbl>
                  <Lbl c={c} at={[17.5, 11.6]} anchor="middle" series="lib-c3" bold size={11}>
                    33.75
                  </Lbl>
                  <Lbl c={c} at={[40, 15]} dx={-4} dy={14} anchor="end" series="lib-c3" bold size={11}>
                    floor 15
                  </Lbl>
                </g>
              ) : (
                <g>
                  <ChartMarker c={c} at={[18, 9]} series="lib-c2" size={5} />
                  <ChartMarker c={c} at={[33, 9]} series="lib-c1" size={5} />
                  <DArr c={c} a={[18, 6.5]} b={[33, 6.5]} series="lib-c3" width={1.5} />
                  <Lbl c={c} at={[25.5, 6.5]} dy={16} anchor="middle" series="lib-c3" bold size={11}>
                    {short ? 'unmet 15' : 'unmet demand: 15 units'}
                  </Lbl>
                  <Lbl c={c} at={[1, 17.5]} series="lib-c1" bold size={11}>
                    {short ? '144' : 'CS 144'}
                  </Lbl>
                  <Lbl c={c} at={[2, 3.5]} series="lib-c2" bold size={11}>
                    {short ? '81' : 'PS 81'}
                  </Lbl>
                  <Lbl c={c} at={[9, 10.5]} anchor="middle" series="lib-c4" bold size={11}>
                    54
                  </Lbl>
                  <Lbl c={c} at={[20.2, 11.4]} dx={0} series="lib-c3" bold size={11}>
                    15
                  </Lbl>
                  <Lbl c={c} at={[40, 9]} dx={-4} dy={-6} anchor="end" series="lib-c3" bold size={11}>
                    ceiling 9
                  </Lbl>
                </g>
              )}
            </g>
          )
        }}
      </ChartPlot>
    </Panel>
  )
}

function F114Fig() {
  return (
    <Fig
      id="f11-4"
      number="11.4"
      title="A price floor of 15 and a price ceiling of 9 in market M each shrink trade to the short side and leave a triangle of lost surplus."
      note="At a controlled price only the short side of the market trades. The loser of the transfer loses more than the winner gains, and the difference is the shaded triangle. Assumes the best case for rationing: buyers with the highest value and sellers with the lowest cost trade."
    >
      <PanelGrid>
        <ControlPanel kind="floor" />
        <ControlPanel kind="ceiling" />
      </PanelGrid>
      <Key
        items={[
          { series: 'lib-c1', text: 'Demand and consumer surplus (CS)' },
          { series: 'lib-c2', text: 'Supply and producer surplus (PS)' },
          { series: 'lib-c4', text: 'Hatched: the transfer between buyers and sellers (floor 45 to sellers; ceiling 54 to buyers)' },
          { series: 'lib-c3', text: 'Solid line: the controlled price; shaded triangle: deadweight loss (33.75 and 15). Hollow dot: the free-market equilibrium (24, 12)' },
        ]}
      />
      <Reading
        items={[
          'Floor at 15: buyers want 15 units, sellers offer 30; 15 units go unsold. CS 37.5, PS 168.75, transfer 45, loss 33.75.',
          'Ceiling at 9: sellers offer 18 units, buyers want 33; 15 units of demand go unmet. CS 144, PS 81, transfer 54, loss 15.',
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f11-5 ───────────────────────── */

function F115Fig() {
  return (
    <Fig
      id="f11-5"
      number="11.5"
      title="A tax of 5 per unit drives a wedge between the price buyers pay and the price sellers keep, and the wedge triangle is the deadweight loss."
      note="The wedge is the gap between the marginal buyer's value and the marginal seller's cost at the taxed quantity. The same picture results whichever side the law taxes. Slopes decide who bears more."
    >
      <ChartPlot
        x={[0, 36]}
        y={[0, 24]}
        xTicks={(w) => thin(ticks(0, 36, 6), w, 300)}
        yTicks={ticks(0, 24, 4)}
        xLabel="Quantity Q"
        yLabel="Price ($)"
        height={tall}
        label="Market M with a tax of 5 per unit. The taxed quantity is 18: buyers pay 14 on the demand curve and sellers keep 9 on the supply curve. Consumer surplus triangle (0, 20), (18, 14), (0, 14) of area 54; producer surplus triangle (0, 0), (18, 9), (0, 9) of area 81; tax revenue rectangle (0, 9) to (18, 14) of area 90; deadweight loss triangle (18, 9), (18, 14), (24, 12) of area 15. Brackets on the price axis: 12 to 14 buyers bear 2, 9 to 12 sellers bear 3, 9 to 14 tax 5."
      >
        {(c: ChartCtx) => {
          const short = narrow(c, 460)
          return (
            <g>
              <Area pts={[[0, 20], [18, 14], [0, 14]]} c={c} series="lib-c1" opacity={0.3} />
              <Area pts={[[0, 0], [18, 9], [0, 9]]} c={c} series="lib-c2" opacity={0.3} />
              <Area pts={[[0, 9], [18, 9], [18, 14], [0, 14]]} c={c} series="lib-c4" opacity={0.3} />
              <Area pts={[[18, 9], [18, 14], [24, 12]]} c={c} series="lib-c3" opacity={0.5} />
              <ClipBox c={c}>
                <Trace pts={[[0, 20], [36, 8]]} c={c} series="lib-c1" width={2.5} />
                <Trace pts={[[0, 0], [36, 18]]} c={c} series="lib-c2" width={2.5} />
              </ClipBox>
              <Seg c={c} a={[0, 12]} b={[24, 12]} series="lib-c3" width={1.25} dashed />
              <Seg c={c} a={[18, 0]} b={[18, 14]} series="lib-c3" width={1.25} dashed />
              <ChartMarker c={c} at={[18, 14]} series="lib-c1" size={5} />
              <ChartMarker c={c} at={[18, 9]} series="lib-c2" size={5} />
              <ChartMarker c={c} at={[24, 12]} shape="ring" series="lib-ink" size={5} />
              <YBracket c={c} y1={12} y2={14} dx={5} />
              <YBracket c={c} y1={9} y2={12} dx={5} />
              <YBracket c={c} y1={9} y2={14} dx={28} />
              <Lbl c={c} at={[0, 13]} dx={15} dy={4} bold size={11}>
                2
              </Lbl>
              <Lbl c={c} at={[0, 10.5]} dx={15} dy={4} bold size={11}>
                3
              </Lbl>
              <Lbl c={c} at={[0, 11.5]} dx={38} dy={4} bold size={11}>
                5
              </Lbl>
              <Lbl c={c} at={[6, 17.2]} dx={10} series="lib-c1" bold size={11}>
                {short ? '54' : 'CS 54'}
              </Lbl>
              <Lbl c={c} at={[6, 4.5]} dx={10} series="lib-c2" bold size={11}>
                {short ? '81' : 'PS 81'}
              </Lbl>
              <Lbl c={c} at={[11.5, 11.5]} dx={14} dy={4} anchor="middle" series="lib-c4" bold size={11}>
                {short ? '90' : 'revenue 90'}
              </Lbl>
              <Lbl c={c} at={[20.5, 15.4]} series="lib-c3" bold size={11}>
                {short ? '15' : 'DWL 15'}
              </Lbl>
              <Lbl c={c} at={[18, 14]} dx={6} dy={-8} series="lib-c1" bold size={11}>
                14
              </Lbl>
              <Lbl c={c} at={[18, 9]} dx={6} dy={16} series="lib-c2" bold size={11}>
                9
              </Lbl>
              <Lbl c={c} at={[36, 12]} dx={-4} dy={-6} anchor="end" series="lib-c3" bold size={11}>
                old price 12
              </Lbl>
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Demand; consumer surplus 54' },
          { series: 'lib-c2', text: 'Supply; producer surplus 81' },
          { series: 'lib-c4', text: 'Government revenue 5 × 18 = 90' },
          { series: 'lib-c3', text: 'Deadweight loss 15 (wedge triangle); dashed: old price 12 and taxed quantity 18' },
        ]}
      />
      <Reading
        items={[
          'Brackets on the price axis: 2 = 14 − 12 (buyers bear 2), 3 = 12 − 9 (sellers bear 3), 5 = 14 − 9 (the tax).',
          'After-tax welfare: 54 + 81 + 90 = 225 against 240 before the tax, a loss of 15.',
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i11-1 ───────────────────────── */

const POLICY_NAME: Record<Policy, string> = { ceiling: 'Price ceiling', floor: 'Price floor', tax: 'Unit tax', subsidy: 'Unit subsidy', quota: 'Quota' }
const LEVEL_UNIT: Record<Policy, string> = { ceiling: 'dollars per unit', floor: 'dollars per unit', tax: 'dollars per unit', subsidy: 'dollars per unit', quota: 'units' }

function I111Fig() {
  const D = I111_DEFAULT
  const [s, setS] = useState<{ policy: Policy; level: number; a: number; b: number; c0: number; c: number }>({ ...D })
  const m: Market = { a: s.a, b: s.b, c0: s.c0, c: s.c }
  const o = outcome(m, s.policy, s.level)
  const eff = outcome(m, 'tax', 0)
  const qMax = niceMax(Math.max(1.45 * o.qStar, o.Q * 1.1))
  const pMax = niceMax(Math.max(s.a * 1.05, ['ceiling', 'floor'].includes(s.policy) ? s.level * 1.05 : 0))
  const flagText = FLAG_TEXT[o.flag]
  const levelLabel = `Level x (${POLICY_NAME[s.policy].toLowerCase()})`
  const priceType = s.policy === 'ceiling' || s.policy === 'floor'
  const barVals = [
    { name: 'CS', before: eff.cs, after: o.cs, series: 'lib-c1' as const },
    { name: 'PS', before: eff.ps, after: o.ps, series: 'lib-c2' as const },
    { name: 'Gov', before: 0, after: o.gov, series: 'lib-c4' as const },
    { name: 'W', before: eff.w, after: o.w, series: 'lib-ink' as const },
  ]
  const bMax = niceMax(Math.max(1, ...barVals.map((v) => Math.max(v.before, v.after))) * 1.05)
  const bMin = Math.min(0, ...barVals.map((v) => v.after))
  const bLo = bMin < 0 ? -niceMax(-bMin * 1.05) : 0
  const bTicks = niceTicks0(bMax, 5)
  const bAll = bLo < 0 ? [...niceTicks0(-bLo, 3).map((v) => -v).filter((v) => v < 0), ...bTicks] : bTicks
  const showReg = o.Q > 0
  return (
    <Fig
      id="i11-1"
      number="11.6"
      kind="Interactive"
      title="Choose a policy and its strength in a linear market and see who gains, who loses and what is lost."
      note="Each policy moves the traded quantity away from the efficient quantity. Consumer and producer surplus are areas; transfers change them, the shaded triangle is lost. The binding-control results assume the best case for rationing."
    >
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <span className="text-sm text-ink">Policy</span>
        <Toggle label="Policy" value={s.policy} onChange={(v) => setS({ ...s, policy: v as Policy })} options={POLICIES.map((p) => ({ value: p, label: p }))} />
      </div>
      <div className="mt-4">
        <ControlGrid>
          <StrictSliderField name="Level x" label={levelLabel} value={s.level} min={0} max={24} step={0.5} unit={LEVEL_UNIT[s.policy]} onChange={(v) => setS({ ...s, level: v })} format={fmtN} />
          <StrictSliderField name="Demand intercept a" label="Demand intercept a" value={s.a} min={12} max={30} step={1} unit="dollars" onChange={(v) => setS({ ...s, a: v })} format={fmtN} />
          <StrictSliderField name="Demand slope b" label="Demand slope b" value={Number(s.b.toFixed(2))} min={0.1} max={1} step={0.01} unit="dollars per unit" onChange={(v) => setS({ ...s, b: v })} format={(v) => fixed(v, 2)} />
          <StrictSliderField name="Supply intercept c0" label="Supply intercept c0" value={s.c0} min={0} max={8} step={0.5} unit="dollars" onChange={(v) => setS({ ...s, c0: v })} format={fmtN} />
          <StrictSliderField name="Supply slope c" label="Supply slope c" value={s.c} min={0.1} max={1} step={0.01} unit="dollars per unit" onChange={(v) => setS({ ...s, c: v })} format={(v) => fixed(v, 2)} />
        </ControlGrid>
      </div>
      <div className="mt-4">
        <ResetButton onClick={() => setS({ ...D })} />
      </div>
      <div className="mt-5">
        <ChartPlot
          x={[0, qMax]}
          y={[0, pMax]}
          xTicks={(w) => thin(niceTicks0(qMax, 6), w, 330)}
          yTicks={niceTicks0(pMax, 6)}
          xLabel="Quantity Q"
          yLabel="Price ($)"
          height={tall}
          label={`Linear market with demand P = ${fmtN(s.a)} − ${fixed(s.b, 2)}Q and supply P = ${fmtN(s.c0)} + ${fixed(s.c, 2)}Q. Policy: ${POLICY_NAME[s.policy].toLowerCase()} at ${fmtN(s.level)}. Traded quantity ${fixed(o.Q, 2)}, consumer surplus ${fixed(o.cs, 2)}, producer surplus ${fixed(o.ps, 2)}, deadweight loss ${fixed(o.dwl, 2)}.${flagText ? ` ${flagText}.` : ''}`}
        >
          {(c: ChartCtx) => {
            const short = narrow(c, 460)
            const bindingLine = priceType && o.flag === 'none'
            return (
              <g>
                {showReg ? (
                  <g>
                    <Area pts={[[0, s.a], [o.Q, o.dQ], [o.Q, o.pBuy], [0, o.pBuy]]} c={c} series="lib-c1" opacity={0.3} />
                    <Area pts={[[0, s.c0], [0, o.pSell], [o.Q, o.pSell], [o.Q, o.sQ]]} c={c} series="lib-c2" opacity={0.3} />
                    {s.policy === 'tax' || s.policy === 'quota' ? <Area pts={[[0, o.sQ], [o.Q, o.sQ], [o.Q, o.dQ], [0, o.dQ]]} c={c} series="lib-c4" opacity={0.35} /> : null}
                    {s.policy === 'subsidy' ? <HatchArea c={c} series="lib-c4" pts={[[0, o.dQ], [o.Q, o.dQ], [o.Q, o.sQ], [0, o.sQ]]} /> : null}
                  </g>
                ) : null}
                {o.dwl > 1e-9 ? <Area pts={[[o.Q, o.dQ], [o.Q, o.sQ], [o.qStar, o.pStar]]} c={c} series="lib-c3" opacity={0.5} /> : null}
                <ClipBox c={c}>
                  <Trace pts={[[0, s.a], [s.a / s.b, 0]]} c={c} series="lib-c1" width={2.5} />
                  <Trace pts={[[0, s.c0], [qMax, s.c0 + s.c * qMax]]} c={c} series="lib-c2" width={2.5} />
                  {bindingLine ? <HRule c={c} y={s.level} series="lib-c3" dashed={false} width={2} /> : null}
                  {s.policy === 'quota' && o.flag === 'none' ? <VRule c={c} x={o.Q} series="lib-c3" dashed={false} width={2} /> : null}
                  {(s.policy === 'tax' || s.policy === 'subsidy') && o.flag === 'none' ? <VRule c={c} x={o.Q} y0={Math.min(o.sQ, o.dQ)} y1={Math.max(o.sQ, o.dQ)} series="lib-c3" dashed={false} width={3} /> : null}
                </ClipBox>
                <ChartMarker c={c} at={[o.qStar, o.pStar]} shape="ring" series="lib-ink" size={5} />
                {showReg ? <ChartMarker c={c} at={[o.Q, o.dQ]} series="lib-c1" size={5} /> : null}
                {showReg ? <ChartMarker c={c} at={[o.Q, o.sQ]} series="lib-c2" size={5} /> : null}
                <Lbl c={c} at={[Math.min(s.a / s.b, qMax), Math.max(0, s.a - s.b * Math.min(s.a / s.b, qMax))]} dx={-4} dy={-8} anchor="end" series="lib-c1" bold size={11}>
                  D
                </Lbl>
                <Lbl c={c} at={[qMax, s.c0 + s.c * qMax]} dx={-4} dy={14} anchor="end" series="lib-c2" bold size={11}>
                  S
                </Lbl>
                <Lbl c={c} at={[o.qStar, o.pStar]} dx={8} dy={18} series="lib-ink" bold size={11}>
                  {short ? 'Q*' : 'efficient'}
                </Lbl>
                {bindingLine ? (
                  <Lbl c={c} at={[qMax, s.level]} dx={-4} dy={-7} anchor="end" series="lib-c3" bold size={11}>
                    {s.policy}
                  </Lbl>
                ) : null}
                {o.dwl > 1e-9 && !short ? (
                  <Lbl c={c} at={[o.qStar, o.pStar]} dx={8} dy={-8} series="lib-c3" bold size={11}>
                    {`DWL ${fixed(o.dwl, 2)}`}
                  </Lbl>
                ) : null}
              </g>
            )
          }}
        </ChartPlot>
      </div>
      <Key
        items={[
          { series: 'lib-c1', text: 'Demand and consumer surplus' },
          { series: 'lib-c2', text: 'Supply and producer surplus' },
          { series: 'lib-c3', text: 'The policy (price line, wedge or quota line) and the deadweight loss triangle' },
          { series: 'lib-c4', text: 'Tax revenue, licence rent, or (hatched) subsidy cost. Hollow dot: the efficient point' },
        ]}
      />
      <div className="mt-5">
        <ChartPlot
          x={[0.4, 4.6]}
          y={[bLo, bMax]}
          xTicks={[1, 2, 3, 4]}
          yTicks={bAll}
          xFormat={(v) => ['CS', 'PS', 'Gov', 'W'][Math.round(v) - 1] ?? ''}
          yLabel="Dollars"
          height={(w) => Math.round(Math.min(260, Math.max(200, w * 0.45)))}
          label={`Before and after: consumer surplus ${fixed(eff.cs, 2)} to ${fixed(o.cs, 2)}; producer surplus ${fixed(eff.ps, 2)} to ${fixed(o.ps, 2)}; government ${fixed(0, 2)} to ${sg(o.gov, 2)}; total welfare ${fixed(eff.w, 2)} to ${fixed(o.w, 2)}.`}
        >
          {(c: ChartCtx) => (
            <g>
              <Seg c={c} a={[0.4, 0]} b={[4.6, 0]} series="muted" width={1.25} />
              {barVals.map((v, i) => (
                <g key={v.name}>
                  <SBar c={c} x={i + 1 - 0.2} w={0.34} to={v.before} series={v.series} opacity={0.3} title={`${v.name} before: ${fixed(v.before, 2)}`} />
                  <SBar c={c} x={i + 1 + 0.2} w={0.34} to={v.after} series={v.series} opacity={0.9} title={`${v.name} after: ${fixed(v.after, 2)}`} />
                </g>
              ))}
            </g>
          )}
        </ChartPlot>
        <p className="mt-1 text-sm text-ink-muted">Light bars: the market without the policy. Dark bars: with the policy.</p>
      </div>
      <StatGrid cols={3}>
        <Stat label="Quantity traded Q" value={fixed(o.Q, 2)} />
        <Stat label={priceType ? 'Price buyers pay (controlled)' : 'Price buyers pay D(Q)'} value={fixed(o.pBuy, 2)} />
        <Stat label={priceType ? 'Price sellers receive (controlled)' : 'Price sellers receive S(Q)'} value={fixed(o.pSell, 2)} />
        <Stat label="Consumer surplus" value={fixed(o.cs, 2)} />
        <Stat label="Producer surplus" value={fixed(o.ps, 2)} />
        <Stat label="Government revenue − cost" value={sg(o.gov, 2)} />
        <Stat label="Total welfare W" value={fixed(o.w, 2)} />
        <Stat label="Deadweight loss" value={fixed(o.dwl, 2)} emphasis />
        <Stat label="Share of tax borne by buyers" value={s.policy === 'tax' ? fixed(o.buyerShare ?? 0, 2) : '—'} sub={s.policy === 'tax' ? 'b / (b + c)' : 'tax only'} />
      </StatGrid>
      <div aria-live="polite" className="mt-3 space-y-1 text-sm leading-relaxed text-ink-muted">
        {flagText ? <p>{flagText}.</p> : null}
        {o.flag === 'not-binding' ? <p>Efficient values shown: DWL 0.00.</p> : null}
        {s.policy === 'quota' && o.flag === 'none' ? <p>Licence rent {fixed(o.rent, 2)} is included in producer surplus.</p> : null}
        {(s.policy === 'ceiling' || s.policy === 'floor') && o.flag === 'none' ? <p>Best case for rationing: the units traded go to the highest-value buyers and the lowest-cost sellers.</p> : null}
      </div>
    </Fig>
  )
}

/* ───────────────────────── i11-2 ───────────────────────── */

function DragLayer({ c, lo, hi, step, onChange }: { c: ChartCtx; lo: number; hi: number; step: number; onChange: (v: number) => void }) {
  const drag = useRef(false)
  const at = (e: PointerEvent<SVGRectElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    if (r.width <= 0) return
    const f = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width))
    onChange(Math.round((lo + f * (hi - lo)) / step) * step)
  }
  return (
    <rect
      x={c.box.l}
      y={c.box.t}
      width={c.box.r - c.box.l}
      height={c.box.b - c.box.t}
      fill="transparent"
      style={{ cursor: 'ew-resize', touchAction: 'none' }}
      onPointerDown={(e) => {
        drag.current = true
        e.currentTarget.setPointerCapture?.(e.pointerId)
        at(e)
      }}
      onPointerMove={(e) => {
        if (drag.current) at(e)
      }}
      onPointerUp={() => {
        drag.current = false
      }}
      onPointerCancel={() => {
        drag.current = false
      }}
    />
  )
}

function I112Fig() {
  const [t, setT] = useState<number>(I112_DEFAULT.t)
  const Q = taxQ(t)
  const R = taxRevenue(t)
  const dwl = taxDwl(t)
  const ratio = t === 0 ? 'n/a (no tax)' : R === 0 ? 'n/a' : fixed(dwl / R, 2)
  return (
    <Fig
      id="i11-2"
      number="11.7"
      kind="Interactive"
      title="Raise the tax rate and watch revenue rise and then fall while the deadweight loss keeps accelerating."
      note="Revenue is the rectangle t times Q; the loss is the triangle that is half of t times the lost quantity. The loss rises with the square of t, so the last dollars of tax are the most expensive."
    >
      <ControlGrid max={1}>
        <StrictSliderField name="Tax t" label="Tax t" value={t} min={0} max={I112_MAX} step={0.5} unit="dollars per unit" onChange={setT} format={fmtN} />
      </ControlGrid>
      <div className="mt-4">
        <ResetButton onClick={() => setT(I112_DEFAULT.t)} />
      </div>
      <div className="mt-5">
        <ChartPlot
          x={[0, 20]}
          y={[0, 250]}
          xTicks={ticks(0, 20, 5)}
          yTicks={ticks(0, 240, 40)}
          xLabel="Tax per unit t ($)"
          yLabel="Revenue and loss ($)"
          height={tall}
          label={`Tax revenue R(t) = t(24 − 1.2t), a hump with its peak 120 at t = 10 and zero at t = 20, and deadweight loss 0.6t², rising to 240 at t = 20. Marked points: t = 5 revenue 90 loss 15; t = 10 revenue 120 loss 60; t = 15 revenue 90 loss 135; t = 20 revenue 0 loss 240. Chosen t = ${fmtN(t)}: revenue ${fixed(R, 2)}, loss ${fixed(dwl, 2)}. Drag across the chart to change t.`}
        >
          {(c: ChartCtx) => {
            const short = narrow(c, 460)
            return (
              <g>
                <HRule c={c} y={120} series="lib-c3" width={1.25} />
                <ClipBox c={c}>
                  <Trace pts={sampleFn(taxRevenue, 0, 20, 100)} c={c} series="lib-c4" width={2.75} />
                  <Trace pts={sampleFn(taxDwl, 0, 20, 100)} c={c} series="lib-c3" width={2.75} />
                </ClipBox>
                {I112_MARKS.map((p) => (
                  <g key={p.t}>
                    <ChartMarker c={c} at={[p.t, p.R]} series="lib-c4" size={3.5} />
                    <ChartMarker c={c} at={[p.t, p.dwl]} series="lib-c3" size={3.5} />
                  </g>
                ))}
                <VRule c={c} x={t} dashed={false} series="lib-ink" width={1.75} />
                <ChartMarker c={c} at={[t, R]} series="lib-c4" size={6.5} />
                <ChartMarker c={c} at={[t, dwl]} series="lib-c3" size={6.5} />
                <Lbl c={c} at={[0, 120]} dx={6} dy={-6} series="lib-c3" bold size={11}>
                  {short ? 'max 120' : 'maximum revenue 120'}
                </Lbl>
                <Lbl c={c} at={[10, 120]} dx={0} dy={-26} anchor="middle" series="lib-c4" bold size={11}>
                  revenue
                </Lbl>
                <Lbl c={c} at={[20, 240]} dx={-8} dy={14} anchor="end" series="lib-c3" bold size={11}>
                  loss
                </Lbl>
                <DragLayer c={c} lo={0} hi={I112_MAX} step={0.5} onChange={setT} />
              </g>
            )
          }}
        </ChartPlot>
      </div>
      <Key
        items={[
          { series: 'lib-c4', text: 'Tax revenue R(t) = t(24 − 1.2t); dashed: the maximum 120 at t = 10' },
          { series: 'lib-c3', text: 'Deadweight loss 0.6t²' },
          { series: 'lib-ink', text: 'Vertical line: the chosen t (drag across the chart or use the slider)' },
        ]}
      />
      <StatGrid cols={3}>
        <Stat label="Quantity Q = 24 − 1.2t" value={fixed(Q, 2)} />
        <Stat label="Buyers' price 12 + 0.4t" value={fixed(taxBuyerPrice(t), 2)} />
        <Stat label="Sellers' price 12 − 0.6t" value={fixed(taxSellerPrice(t), 2)} />
        <Stat label="Revenue t × Q" value={fixed(R, 2)} />
        <Stat label="Deadweight loss 0.6t²" value={fixed(dwl, 2)} emphasis />
        <Stat label="Loss ÷ revenue" value={ratio} />
      </StatGrid>
      <div aria-live="polite" className="mt-3 space-y-1 text-sm leading-relaxed text-ink-muted">
        {t >= I112_MAX ? <p>No trade survives: no unit is worth more to a buyer than its cost plus the tax.</p> : null}
        {t > 10 ? <p>Past the revenue peak: a lower tax would raise more.</p> : null}
      </div>
    </Fig>
  )
}

/* ───────────────────────── f11-6 ───────────────────────── */

function F116Fig() {
  const lensPts = lens()
  return (
    <Fig
      id="f11-6"
      number="11.8"
      title="In the Edgeworth box Ann and Bob start at the corners with utility zero, and trade at the price ratio moves them onto the contract curve."
      note="Every point in the box is a split of the totals 8 of x and 6 of y. Where the two indifference curves are tangent no trade helps both, and those points form the contract curve. The utilities and endowments are author-chosen."
    >
      <EqualWrap maxWidth={equalMaxWidth(BOX.w, BOX.h, 330, 76)}>
        <ChartPlot
          x={[0, BOX.w]}
          y={[0, BOX.h]}
          xTicks={ticks(0, 8, 1)}
          yTicks={ticks(0, 6, 1)}
          xLabel="Good x held by Ann (Bob holds the rest)"
          yLabel="Good y held by Ann"
          height={equalHeight(BOX.w, BOX.h, 76, 60)}
          label="Edgeworth box 8 wide (good x) and 6 high (good y). Ann's origin is the bottom-left corner and Bob's the top-right. The endowment is the bottom-right corner (8, 0): Ann holds all the x. The contract curve y = 6x/(16 − x) runs from (0, 0) to (8, 6) through (4, 2). The budget line with price ratio 2 passes through the endowment, the competitive equilibrium (4, 2) and (0, 4). Ann's indifference curves xy = 8 (through the equilibrium) and xy = 12 (through (6, 2)); Bob's through the equilibrium and through (6, 2). The point (6, 2), where Ann has utility 12 and Bob 32, helps both; the lens between the two curves through it shows the remaining mutual gains."
        >
          {(c: ChartCtx) => (
            <g>
              <Area pts={lensPts} c={c} series="lib-c4" opacity={0.25} />
              <Seg c={c} a={[0, 6]} b={[8, 6]} series="muted" width={1.25} />
              <Seg c={c} a={[8, 0]} b={[8, 6]} series="muted" width={1.25} />
              <ClipBox c={c}>
                <Trace pts={sampleFn(contractY, 0, 8, 80)} c={c} series="lib-c3" width={2.25} />
                <Trace pts={[[0, budgetY(0)], [8, 0]]} c={c} series="lib-c4" width={2} />
                <Trace pts={sampleFn((x) => annY(x, 8), 8 / 6, 8, 100)} c={c} series="lib-c1" width={2.5} />
                <Trace pts={sampleFn((x) => annY(x, 12), 2, 8, 100)} c={c} series="lib-c1" width={2} dashed />
                <Trace pts={sampleFn((x) => bobY(x, 64), 0, 8 - 64 / 36, 100)} c={c} series="lib-c2" width={2.5} />
                <Trace pts={sampleFn((x) => bobY(x, 32), 0, 8 - 32 / 36, 100)} c={c} series="lib-c2" width={2} dashed />
              </ClipBox>
              <ChartMarker c={c} at={F116.endowment} shape="square" series="lib-ink" size={5} />
              <ChartMarker c={c} at={F116.eq} series="lib-c4" size={6} />
              <ChartMarker c={c} at={F116.trade} shape="diamond" series="lib-c4" size={6} />
              <Lbl c={c} at={F116.endowment} dx={-8} dy={-8} anchor="end" bold size={11}>
                endowment
              </Lbl>
              <Lbl c={c} at={F116.eq} dx={-9} dy={-8} anchor="end" series="lib-c4" bold size={11}>
                E
              </Lbl>
              <Lbl c={c} at={F116.trade} dx={9} dy={-8} series="lib-c4" bold size={11}>
                T
              </Lbl>
              <Lbl c={c} at={[0, 0]} dx={6} dy={-6} bold size={11}>
                Ann
              </Lbl>
              <Lbl c={c} at={[8, 6]} dx={-6} dy={14} anchor="end" bold size={11}>
                Bob
              </Lbl>
            </g>
          )}
        </ChartPlot>
      </EqualWrap>
      <Key
        items={[
          { series: 'lib-c3', text: 'Contract curve y = 6x/(16 − x), where the two marginal rates of substitution are equal' },
          { series: 'lib-c4', text: 'Budget line (price of x is 1, price of y is 2) through the endowment; shaded lens: trades that still help both from T' },
          { series: 'lib-c1', text: "Ann's indifference curves xy = 8 (solid, through E) and xy = 12 (dashed, through T)" },
          { series: 'lib-c2', text: "Bob's indifference curves through E (solid) and through T (dashed)" },
        ]}
      />
      <Reading
        items={[
          'Endowment: Ann holds (8, 0), Bob holds (0, 6); each has utility zero.',
          'E, the competitive equilibrium: Ann (4, 2), Bob (4, 4), on the contract curve.',
          'T = (6, 2): both gain (U_A = 12, U_B = 32) but the marginal rates of substitution differ, 1/3 versus 1, so further gains remain.',
        ]}
      />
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
    case 'f11-3':
      return <F113Fig />
    case 'f11-4':
      return <F114Fig />
    case 'f11-5':
      return <F115Fig />
    case 'i11-1':
      return <I111Fig />
    case 'i11-2':
      return <I112Fig />
    case 'f11-6':
      return <F116Fig />
    default:
      return null
  }
}
