import { useEffect, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid } from '@/components/long-form/chart-kit'
import { ChartPlot, type ChartCtx } from '@/components/library/prob-kit'
import { ActionButton, ButtonRow, StrictSliderField } from '@/components/library/viz-kit'
import { Area, Arr, ChartMarker, ClipBox, DArr, Fig, HRule, Key, Lbl, Panel, PanelGrid, Reading, RectArea, Seg, Trace, VRule, narrow, thin, ticks } from './shared'
import { StackedPlot, Link } from './stack'
import { fixed } from './math-ch02'
import { sampleFn } from './math-ch04'
import {
  BREAK_EVEN,
  DECISION_TEXT,
  F91,
  F92_PROFITS,
  F94,
  F94_M,
  F95_N,
  F96,
  F97,
  I91_DEFAULT,
  I92_DEFAULT,
  N_MAX,
  N_MIN,
  STATUS_TEXT,
  atc,
  atcT,
  avcT,
  cost,
  entryStep,
  firmChoice,
  i91YMax,
  market,
  marketStatus,
  mcT,
  profitAt,
  residualP,
  tangentC,
} from './math-ch09'

const fmtN = (v: number) => String(Number(v.toFixed(4)))
const sg = (v: number, d: number) => fixed(v, d, true)
const tall = (w: number) => Math.round(Math.min(400, Math.max(260, w * 0.72)))
const half = (w: number) => Math.round(Math.min(330, Math.max(240, w * 0.8)))
const q12 = ticks(0, 12, 2)

/* ───────────────────────── f9-1 ───────────────────────── */

function F91Fig() {
  return (
    <Fig
      id="f9-1"
      number="9.1"
      title="One firm faces a nearly flat demand curve even though the market demand is steep."
      note="Left: the market. Right: one of the 12 identical firms, whose demand is the market demand minus the quantity the other 11 firms supply at each price. Note the different horizontal scales (market Q to 120, firm q to 12). The more identical firms there are, the closer the right-hand line comes to a horizontal line at the market price."
    >
      <PanelGrid>
        <Panel title="Market (Q to 120)">
          <ChartPlot
            x={[0, 120]}
            y={[0, 18]}
            xTicks={(w) => thin(ticks(0, 120, 20), w, 300)}
            yTicks={ticks(0, 18, 3)}
            xLabel="Market quantity Q"
            yLabel="Price p ($)"
            height={half}
            label="Market: demand Q = 108 − 6p from (0, 18) to (108, 0); supply Q = 12p from (0, 0) to (108, 9); equilibrium E = (72, 6). The elasticity of market demand at E is −0.5. A dashed line marks the price 6."
          >
            {(c: ChartCtx) => {
              const short = narrow(c, 440)
              return (
                <g>
                  <HRule c={c} y={6} series="lib-c3" width={1.5} />
                  <ClipBox c={c}>
                    <Trace pts={[[0, 18], [108, 0]]} c={c} series="lib-c2" width={2.75} />
                    <Trace pts={[[0, 0], [108, 9]]} c={c} series="lib-c1" width={2.75} />
                  </ClipBox>
                  <ChartMarker c={c} at={F91.E} series="lib-c4" size={5.5} />
                  <Lbl c={c} at={F91.E} dx={10} dy={-9} series="lib-c4" bold size={11}>
                    {short ? 'ε = −0.5' : 'market: elasticity of demand −0.5'}
                  </Lbl>
                  <Lbl c={c} at={[10, 15]} dx={4} series="lib-c2" bold size={11}>
                    D
                  </Lbl>
                  <Lbl c={c} at={[96, 8]} dx={-4} dy={-8} anchor="end" series="lib-c1" bold size={11}>
                    S
                  </Lbl>
                </g>
              )
            }}
          </ChartPlot>
        </Panel>
        <Panel title="One firm (q to 12)">
          <ChartPlot
            x={[0, 12]}
            y={[0, 9]}
            xTicks={q12}
            yTicks={ticks(0, 9, 1)}
            xLabel="Firm quantity q"
            yLabel="Price p ($)"
            height={half}
            label="One firm: residual demand q = 108 − 17p, from (0, 6.353) to (12, 5.647), nearly flat, with elasticity −17 at the price 6. A dashed horizontal line marks the going price p = 6. Point F = (6, 6): the firm sells 6 units."
          >
            {(c: ChartCtx) => {
              const short = narrow(c, 440)
              return (
                <g>
                  <HRule c={c} y={6} series="lib-c3" width={1.5} />
                  <ClipBox c={c}>
                    <Trace pts={[[0, residualP(0)], [12, residualP(12)]]} c={c} series="lib-c2" width={2.75} />
                  </ClipBox>
                  <ChartMarker c={c} at={F91.F} series="lib-c4" size={5.5} />
                  <Lbl c={c} at={[12, residualP(12)]} dx={-4} dy={-20} anchor="end" series="lib-c2" bold size={11}>
                    {short ? 'ε = −17' : 'residual demand, elasticity −17'}
                  </Lbl>
                  <Lbl c={c} at={[12, 6]} dx={-4} dy={-6} anchor="end" series="lib-c3" bold size={11}>
                    {short ? 'p = 6' : 'going price p = 6'}
                  </Lbl>
                  <Lbl c={c} at={F91.F} dx={0} dy={22} anchor="middle" series="lib-c4" bold size={11}>
                    {short ? '6 units' : 'firm sells 6 units'}
                  </Lbl>
                </g>
              )
            }}
          </ChartPlot>
        </Panel>
      </PanelGrid>
      <Key
        items={[
          { series: 'lib-c2', text: 'Market demand D: Q = 108 − 6p (left); residual demand D_r: q = 108 − 17p (right)' },
          { series: 'lib-c1', text: 'Market supply S: Q = 12p' },
          { series: 'lib-c3', text: 'The going price p = 6 (dashed in both panels)' },
          { series: 'lib-c4', text: 'E: market equilibrium (72, 6); F: the firm sells 6 units' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f9-2 ───────────────────────── */

function F92Fig() {
  return (
    <Fig
      id="f9-2"
      number="9.2"
      title="Profit is the largest vertical gap between revenue and cost, reached where the slopes match."
      note="Top: total revenue and total cost of the firm when the price is 8. Bottom: profit, the difference between them. Profit peaks at q = 8 where cost has become as steep as revenue (marginal cost equals the price); beyond that, each extra unit costs more than 8 and profit falls."
    >
      <StackedPlot
        x={[0, 12]}
        xTicks={(w) => thin(ticks(0, 12, 1), w, 380)}
        xLabel="Output q"
        panels={[
          { y: [0, 100], yTicks: ticks(0, 100, 20), yLabel: 'Dollars' },
          { y: [-20, 16], yTicks: ticks(-20, 16, 4), yLabel: 'Profit ($)' },
        ]}
        heights={(w) => [Math.round(Math.min(250, Math.max(190, w * 0.42))), Math.round(Math.min(220, Math.max(170, w * 0.36)))]}
        label="Two stacked panels. Top: total revenue R = 8q from (0, 0) to (12, 96) and total cost C = 18 + q²/2 from (0, 18) to (12, 90). At q = 8, R = 64 and C = 50, a gap of 14, and a dashed tangent to C with slope 8 parallel to R. Bottom: profit 8q − 18 − q²/2 with values −18, −4, 6, 12, 14, 12, 6 at q = 0, 2, 4, 6, 8, 10, 12; break-even at q = 2.71 and maximum 14 at q = 8."
      >
        {([top, bot]) => {
          const short = narrow(top, 440)
          return (
            <g>
              <ClipBox c={top}>
                <Trace pts={[[0, 0], [12, 96]]} c={top} series="lib-c2" width={2.75} />
                <Trace pts={sampleFn(cost, 0, 12, 100)} c={top} series="lib-c3" width={2.75} />
                <Trace pts={[[4, tangentC(4)], [12, tangentC(12)]]} c={top} series="lib-c3" width={1.5} dashed />
              </ClipBox>
              <DArr c={top} a={[8, 50]} b={[8, 64]} series="lib-c4" width={2} />
              <Lbl c={top} at={[8, 57]} dx={-8} anchor="end" series="lib-c4" bold size={11}>
                profit 14
              </Lbl>
              <Lbl c={top} at={[12, 96]} dx={-6} dy={14} anchor="end" series="lib-c2" bold size={11}>
                R = 8q
              </Lbl>
              <Lbl c={top} at={[2, cost(2)]} dx={8} dy={-16} series="lib-c3" bold size={11}>
                C
              </Lbl>
              <Lbl c={top} at={[10.4, tangentC(10.4)]} dx={4} dy={22} anchor="end" series="lib-c3" bold size={11}>
                {short ? 'slope 8' : 'slope 8 = MC'}
              </Lbl>
              <Link a={[8, 0]} ca={top} b={[8, 14]} cb={bot} series="muted" dashed width={1} />
              <Seg c={bot} a={[0, 0]} b={[12, 0]} series="muted" width={1.25} />
              <ClipBox c={bot}>
                <Trace pts={sampleFn((q) => profitAt(8, q), 0, 12, 100)} c={bot} series="lib-c4" width={2.75} />
              </ClipBox>
              {F92_PROFITS.map(([q, v]) => (
                <ChartMarker key={q} c={bot} at={[q, v]} series="lib-c4" size={3} />
              ))}
              <ChartMarker c={bot} at={[8, 14]} series="lib-c4" size={6} />
              <ChartMarker c={bot} at={[BREAK_EVEN, 0]} shape="ring" series="lib-ink" size={5.5} />
              <Lbl c={bot} at={[8, 14]} dx={-9} dy={-4} anchor="end" bold size={11}>
                {short ? 'max 14' : 'q = 8, profit 14'}
              </Lbl>
              <Lbl c={bot} at={[BREAK_EVEN, 0]} dx={8} dy={20} bold size={11}>
                {short ? 'q = 2.71' : 'break-even q = 2.71'}
              </Lbl>
            </g>
          )
        }}
      </StackedPlot>
      <Key
        items={[
          { series: 'lib-c2', text: 'Total revenue R = 8q' },
          { series: 'lib-c3', text: 'Total cost C = 18 + q²/2; dashed: its tangent at q = 8, slope 8 = MC' },
          { series: 'lib-c4', text: 'Profit 8q − 18 − q²/2; the gap at q = 8 is 14' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f9-3 ───────────────────────── */

function F93Fig() {
  return (
    <Fig
      id="f9-3"
      number="9.3"
      title="Profit is a rectangle: output times the gap between price and average total cost."
      note="The price is 8 and the firm produces where the price line meets marginal cost, q = 8. The shaded rectangle (width q, height p minus ATC) is profit. The dashed rectangle for one more unit is wider but shorter and has a smaller area."
    >
      <ChartPlot
        x={[0, 12]}
        y={[0, 12]}
        xTicks={q12}
        yTicks={q12}
        xLabel="Output q"
        yLabel="Dollars per unit"
        height={(w) => Math.round(Math.min(440, Math.max(280, w * 0.78)))}
        label="Curves MC = q, AVC = q/2 and ATC = 18/q + q/2 (minimum 6 at q = 6), with the price line p = 8. The shaded rectangle with corners (0, 6.25), (8, 6.25), (8, 8), (0, 8) has area 8 × 1.75 = 14. A dashed rectangle for q = 9 with corners (0, 6.5), (9, 6.5), (9, 8), (0, 8) has area 13.5."
      >
        {(c: ChartCtx) => {
          const short = narrow(c, 440)
          return (
            <g>
              <RectArea c={c} x0={0} y0={atc(8)} x1={8} y1={8} series="lib-c4" opacity={0.28} />
              <Trace pts={[[0, 8], [0, atc(9)], [9, atc(9)], [9, 8]]} c={c} series="lib-c4" width={2} dashed />
              <ClipBox c={c}>
                <Trace pts={[[0, 0], [12, 12]]} c={c} series="lib-c1" width={2.75} />
                <Trace pts={[[0, 0], [12, 6]]} c={c} series="lib-c3" width={2} dashed />
                <Trace pts={sampleFn(atc, 1.61, 12, 140)} c={c} series="lib-c3" width={2.75} />
              </ClipBox>
              <HRule c={c} y={8} series="lib-c2" width={1.75} />
              <ChartMarker c={c} at={[8, 8]} series="lib-c1" size={5.5} />
              <Lbl c={c} at={[0, 8]} dx={6} dy={-6} series="lib-c2" bold size={11}>
                p = 8
              </Lbl>
              <Lbl c={c} at={[12, 12]} dx={-8} dy={14} anchor="end" series="lib-c1" bold size={11}>
                MC
              </Lbl>
              <Lbl c={c} at={[12, 6]} dx={-4} dy={14} anchor="end" series="lib-c3" bold size={11}>
                AVC
              </Lbl>
              <Lbl c={c} at={[2.4, atc(2.4)]} dx={8} dy={-2} series="lib-c3" bold size={11}>
                ATC
              </Lbl>
              <Lbl c={c} at={[4, 7.1]} dx={0} dy={4} anchor="middle" series="lib-c4" bold size={11}>
                {short ? 'profit 14' : 'profit = 8 × 1.75 = 14'}
              </Lbl>
              <Lbl c={c} at={[12, 8]} dx={-4} dy={-8} anchor="end" series="lib-c4" bold size={11}>
                {short ? 'q = 9: 13.5' : 'q = 9: 9 × 1.5 = 13.5'}
              </Lbl>
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Marginal cost MC = q' },
          { series: 'lib-c3', text: 'ATC = 18/q + q/2 (minimum 6 at q = 6); AVC = q/2 (dashed)' },
          { series: 'lib-c2', text: 'Price line p = 8' },
          { series: 'lib-c4', text: 'Shaded: profit at q = 8 (area 14). Dashed outline: q = 9 (area 13.5)' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f9-4 ───────────────────────── */

const quadMC = (q: number): number => mcT(q)
const quadAVC = (q: number): number => avcT(q)

function F94Fig() {
  const pts = F94.prices.map((p) => {
    const q = 2 + Math.sqrt((p - 3) / 3)
    return { p, q }
  })
  return (
    <Fig
      id="f9-4"
      number="9.4"
      title="The shutdown rule: the firm produces only when the price reaches the minimum of average variable cost."
      note="Three regions of price. Below 6 (minimum of AVC) the firm closes and loses only its fixed cost. Between 6 and about 9.10 (minimum of ATC) it produces but loses money, less than the fixed cost. Above 9.10 it earns a profit."
    >
      <ChartPlot
        x={[0, 6]}
        y={[0, 20]}
        xTicks={ticks(0, 6, 1)}
        yTicks={ticks(0, 20, 2)}
        xLabel="Output q"
        yLabel="Dollars per unit"
        height={(w) => Math.round(Math.min(460, Math.max(300, w * 0.85)))}
        label="Firm with C(q) = q³ − 6q² + 15q + 10. Marginal cost 3q² − 12q + 15 (minimum 3 at q = 2), average variable cost q² − 6q + 15 (minimum 6 at q = 3) and average total cost 10/q + q² − 6q + 15 (minimum about 9.10 at q = 3.426). The supply curve is marginal cost above the shutdown point S = (3, 6), plus the vertical segment on the price axis from 0 to 6. Marginal cost below q = 2 is falling and is not a profit maximum. A shaded band between prices 6 and 9.10 marks operating at a loss. Price lines at 5, 6, 7 and 15."
      >
        {(c: ChartCtx) => {
          const short = narrow(c, 440)
          return (
            <g>
              <Area pts={[[0, 6], [6, 6], [6, F94_M[1]], [0, F94_M[1]]]} c={c} series="lib-c4" opacity={0.1} />
              <ClipBox c={c}>
                {F94.prices.map((p) => (
                  <Seg key={p} c={c} a={[0, p]} b={[6, p]} series="lib-c2" width={1.25} dashed />
                ))}
                <Trace pts={sampleFn(quadAVC, 0, 6, 100)} c={c} series="lib-c3" width={2} />
                <Trace pts={sampleFn((q) => atcT(q, 10), 1, 6, 100)} c={c} series="lib-c3" width={2.25} opacity={0.65} />
                <Trace pts={sampleFn(quadMC, 0, 2, 40)} c={c} series="muted" width={1.25} opacity={0.8} />
                <Trace pts={sampleFn(quadMC, 2, 3, 40)} c={c} series="lib-c1" width={2} />
                <Trace pts={sampleFn(quadMC, 3, 6, 80)} c={c} series="lib-c1" width={4} />
                <Seg c={c} a={[0, 0]} b={[0, 6]} series="lib-c1" width={4} />
              </ClipBox>
              {pts.map(({ p, q }) => (
                <g key={p}>
                  <ChartMarker c={c} at={[q, p]} shape={p === 5 ? 'ring' : 'circle'} series="lib-c2" size={4.5} />
                  <Lbl c={c} at={[6, p]} dx={-4} dy={-6} anchor="end" series="lib-c2" bold size={11}>
                    {`p = ${p}`}
                  </Lbl>
                </g>
              ))}
              <ChartMarker c={c} at={F94.S} series="lib-c4" size={6} />
              <ChartMarker c={c} at={F94_M} series="lib-c4" size={6} />
              <Lbl c={c} at={F94.S} dx={-9} dy={18} anchor="end" series="lib-c4" bold size={11}>
                {short ? 'S' : 'shutdown S'}
              </Lbl>
              <Lbl c={c} at={F94_M} dx={-9} dy={-9} anchor="end" series="lib-c4" bold size={11}>
                {short ? 'M' : 'min ATC M'}
              </Lbl>
              <Lbl c={c} at={[0, 8]} dx={8} dy={4} series="lib-c4" bold size={11}>
                {short ? 'loss' : 'operate at a loss'}
              </Lbl>
              <Lbl c={c} at={[0.4, mcT(0.4)]} dx={8} dy={0} size={11}>
                {short ? 'MC falling' : 'not a profit maximum (MC falling)'}
              </Lbl>
              <Lbl c={c} at={[5.5, quadMC(5.5)]} dx={-8} dy={4} anchor="end" series="lib-c1" bold size={11}>
                MC
              </Lbl>
              <Lbl c={c} at={[5.5, quadAVC(5.5)]} dx={-8} dy={20} anchor="end" series="lib-c3" bold size={11}>
                AVC
              </Lbl>
              <Lbl c={c} at={[5.6, atcT(5.6, 10)]} dx={-4} dy={-10} anchor="end" series="lib-c3" bold size={11}>
                ATC
              </Lbl>
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Marginal cost; the supply curve is the thick part (q ≥ 3, p ≥ 6) plus the thick vertical segment on the price axis from 0 to 6' },
          { series: 'lib-c3', text: 'AVC (darker) and ATC (lighter); fixed cost 10' },
          { series: 'lib-c2', text: 'Price lines p = 5, 6, 7, 15 and the output chosen (hollow dot: shut down)' },
          { series: 'lib-c4', text: 'S = (3, 6) where MC = AVC; M = (3.43, 9.10), minimum of ATC; shaded band: operate at a loss' },
          { series: 'lib-ink', text: 'Thin grey: MC below q = 2 is falling, not a profit maximum' },
        ]}
      />
      <Reading
        items={[
          'p = 5: MC meets at q = 2.82, not supplied — shut down: loss 12.91 > 10.',
          'p = 6: indifferent — loss 10 either way.',
          'p = 7: q = 3.15 — operate at a loss of 6.92.',
          'p = 15: q = 4 — profit 22.',
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i9-1 ───────────────────────── */

function FirmPlot({ p, F, t, yMax, children }: { p: number; F: number; t: number; yMax: number; children?: never }) {
  void children
  const r = firmChoice(p, F, t)
  const yStep = yMax > 60 ? 20 : 10
  return (
    <ChartPlot
      x={[0, 8]}
      y={[0, yMax]}
      xTicks={ticks(0, 8, 1)}
      yTicks={ticks(0, Math.floor(yMax / yStep) * yStep, yStep)}
      xLabel="Output q"
      yLabel="Dollars per unit"
      height={(w) => Math.round(Math.min(460, Math.max(290, w * 0.8)))}
      label={`Cost curves with tax ${fixed(t, 2)}: marginal cost 3q² − 12q + 15 + t, average variable cost (minimum ${fixed(6 + t, 2)} at q = 3) and average total cost with fixed cost ${F}. Price line at ${fixed(p, 2)}. ${r.q > 0 ? `Chosen output q* = ${fixed(r.q, 2)}; decision: ${DECISION_TEXT[r.decision]}.` : 'The price is below the lowest marginal cost: no output.'}`}
    >
      {(c: ChartCtx) => {
        const short = narrow(c, 440)
        return (
          <g>
            {r.q > 0 && r.atcAtQ !== null ? <RectArea c={c} x0={0} y0={r.atcAtQ} x1={r.q} y1={p} series={p >= r.atcAtQ ? 'lib-c3' : 'lib-c1'} opacity={0.3} /> : null}
            <ClipBox c={c}>
              <Trace pts={sampleFn((q) => atcT(q, F, t), 0.5, 8, 120)} c={c} series="lib-c3" width={2.25} opacity={0.65} />
              <Trace pts={sampleFn((q) => avcT(q, t), 0, 8, 100)} c={c} series="lib-c3" width={2.25} />
              <Trace pts={sampleFn((q) => mcT(q, t), 0, 8, 100)} c={c} series="lib-c1" width={2} />
              <Trace pts={sampleFn((q) => mcT(q, t), 3, 8, 80)} c={c} series="lib-c1" width={4} />
              <HRule c={c} y={p} series="lib-c2" dashed={false} width={2} />
            </ClipBox>
            <Lbl c={c} at={[8, p]} dx={-4} dy={-7} anchor="end" series="lib-c2" bold size={11}>
              {`p = ${fixed(p, 2)}`}
            </Lbl>
            <Lbl c={c} at={[7.4, mcT(7.4, t)]} dx={-6} dy={14} anchor="end" series="lib-c1" bold size={11}>
              {short ? 'MC' : 'MC + t'}
            </Lbl>
            <Lbl c={c} at={[7.5, avcT(7.5, t)]} dx={-6} dy={14} anchor="end" series="lib-c3" bold size={11}>
              AVC
            </Lbl>
            <Lbl c={c} at={[7.9, atcT(7.9, F, t)]} dx={-2} dy={-8} anchor="end" series="lib-c3" bold size={11}>
              ATC
            </Lbl>
            {r.q > 0 ? (
              <g>
                <VRule c={c} x={r.q} y0={0} y1={p} series="muted" dotted />
                <ChartMarker c={c} at={[r.q, p]} series="lib-c2" size={6} />
                <Lbl c={c} at={[r.q, 0]} dy={-8} dx={-4} anchor="end" series="lib-c2" bold size={11}>
                  {`q* = ${fixed(r.q, 2)}`}
                </Lbl>
              </g>
            ) : null}
          </g>
        )
      }}
    </ChartPlot>
  )
}

function I91Fig() {
  const [s, setS] = useState<{ p: number; F: number; t: number }>({ ...I91_DEFAULT })
  const r = firmChoice(s.p, s.F, s.t)
  const yMax = i91YMax(s.p, s.t)
  return (
    <Fig
      id="i9-1"
      number="9.5"
      kind="Interactive"
      title="Choose the output: set the price, the fixed cost and a per-unit tax, and watch the shutdown rule."
      note="The firm's cost function is a cubic with a minimum average variable cost of 6. Fixed cost F shifts profit but never changes the chosen output; the tax shifts the cost curves up by t and lowers the output."
    >
      <ControlGrid>
        <StrictSliderField name="Price p" label="Price p" value={s.p} min={0} max={30} step={0.5} unit="dollars per unit" onChange={(v) => setS({ ...s, p: v })} format={fmtN} />
        <StrictSliderField name="Fixed cost F" label="Fixed cost F" value={s.F} min={0} max={40} step={1} unit="dollars" onChange={(v) => setS({ ...s, F: v })} format={fmtN} />
        <StrictSliderField name="Per-unit tax t" label="Per-unit tax t" value={s.t} min={0} max={6} step={0.25} unit="dollars per unit" onChange={(v) => setS({ ...s, t: v })} format={fmtN} />
      </ControlGrid>
      <div className="mt-4">
        <ResetButton onClick={() => setS({ ...I91_DEFAULT })} />
      </div>
      <div className="mt-5">
        <FirmPlot p={s.p} F={s.F} t={s.t} yMax={yMax} />
      </div>
      <Key
        items={[
          { series: 'lib-c1', text: 'Marginal cost with tax, MC + t (thick above the shutdown point)' },
          { series: 'lib-c3', text: 'AVC (darker) and ATC (lighter); the filled rectangle is profit (green) or loss (red)' },
          { series: 'lib-c2', text: 'Price line and the chosen output' },
        ]}
      />
      <StatGrid cols={3}>
        <Stat label="Output q*" value={fixed(r.q, 2)} />
        <Stat label="Profit if it produces" value={r.produce === null ? '—' : sg(r.produce, 2)} />
        <Stat label="Profit if it shuts down" value={sg(r.shutdown, 2)} sub="equals −F" />
        <Stat label="Decision" value={DECISION_TEXT[r.decision]} emphasis />
        <Stat label="Shutdown price" value={`6 + t = ${fixed(r.shutdownPrice, 2)}`} />
      </StatGrid>
      <div aria-live="polite" className="mt-3 space-y-1 text-sm leading-relaxed text-ink-muted">
        {r.decision === 'below-min-mc' ? <p>The price net of the tax is below the lowest marginal cost (3): no output and no profit rectangle.</p> : null}
        {r.q > 8 ? <p>q* is beyond the plotted output range.</p> : null}
      </div>
    </Fig>
  )
}

/* ───────────────────────── f9-5 ───────────────────────── */

function F95Fig() {
  return (
    <Fig
      id="f9-5"
      number="9.6"
      title="Industry supply is the horizontal sum of firm supplies, and it flattens as firms are added."
      note="Each firm has marginal cost equal to q, so a single firm supplies q = p. With N identical firms the market supplies Q = Np: at a given price, the quantities add. The slope of the curve in this drawing is 1/N, so more firms make supply flatter."
    >
      <ChartPlot
        x={[0, 72]}
        y={[0, 12]}
        xTicks={(w) => thin(ticks(0, 72, 12), w, 300)}
        yTicks={q12}
        xLabel="Market quantity Q"
        yLabel="Price p ($)"
        height={tall}
        label="Industry supply curves p = Q/N for N = 1, 2, 3 and 6, straight lines from the origin to (12, 12), (24, 12), (36, 12) and (72, 12), getting flatter. A dashed price line at p = 6 meets them at Q = 6, 12, 18 and 36."
      >
        {(c: ChartCtx) => {
          const short = narrow(c, 440)
          return (
            <g>
              <HRule c={c} y={6} series="lib-c2" width={1.75} />
              {F95_N.map((N, i) => (
                <g key={N}>
                  <Trace pts={[[0, 0], [12 * N, 12]]} c={c} series="lib-c1" width={2.5} opacity={0.35 + i * 0.22} />
                  <Lbl c={c} at={[12 * N, 12]} dx={N === 6 ? -6 : 8} dy={14} anchor={N === 6 ? 'end' : 'start'} series="lib-c1" bold size={11}>
                    {N === 1 ? (short ? 'N = 1' : 'N = 1 (one firm)') : `N = ${N}`}
                  </Lbl>
                  <ChartMarker c={c} at={[6 * N, 6]} series="lib-c4" size={5} />
                  <Lbl c={c} at={[6 * N, 6]} dx={0} dy={-10} anchor="middle" series="lib-c4" bold size={11}>
                    {String(6 * N)}
                  </Lbl>
                </g>
              ))}
              <Lbl c={c} at={[72, 6]} dx={-4} dy={16} anchor="end" series="lib-c2" bold size={11}>
                p = 6
              </Lbl>
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Industry supply p = Q/N for N = 1, 2, 3, 6 (darker = more firms)' },
          { series: 'lib-c2', text: 'Price line p = 6 (dashed)' },
          { series: 'lib-c4', text: 'Quantities at p = 6: Q = 6, 12, 18, 36' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i9-2 ───────────────────────── */

function ProfitRect({ c, p, q }: { c: ChartCtx; p: number; q: number }) {
  const a = atc(q)
  return <RectArea c={c} x0={0} y0={a} x1={q} y1={p} series={p >= a ? 'lib-c3' : 'lib-c1'} opacity={0.3} />
}

function I92Fig() {
  const D = I92_DEFAULT
  const [s, setS] = useState<{ A: number; N: number }>({ ...D })
  const [running, setRunning] = useState(false)
  const m = market(s.A, s.N)
  const status = marketStatus(s.A, s.N)

  useEffect(() => {
    if (!running) return
    const id = setTimeout(() => {
      const step = entryStep(s.A, s.N)
      if (step === 0) setRunning(false)
      else setS((v) => ({ ...v, N: v.N + step }))
    }, 500)
    return () => clearTimeout(id)
  }, [running, s.A, s.N])

  const setN = (n: number) => {
    setRunning(false)
    setS((v) => ({ ...v, N: Math.min(N_MAX, Math.max(N_MIN, Math.round(n))) }))
  }
  const off = m.q > 20 || m.p > 20
  return (
    <Fig
      id="i9-2"
      number="9.7"
      kind="Interactive"
      title="Add or remove firms and watch entry and exit drive profit to zero."
      note="Supply is the sum of the firms' marginal cost curves (Q = Np) and demand is Q = A − 6p. When profit is positive entry shifts supply out; when negative, exit shifts it in. The long-run price is 6 for every A; only the number of firms depends on demand."
    >
      <ControlGrid max={2}>
        <StrictSliderField name="Demand intercept A" label="Demand intercept A" value={s.A} min={60} max={180} step={1} unit="units of quantity" onChange={(v) => setS({ ...s, A: v })} format={fmtN} />
        <StrictSliderField name="Number of firms N" label="Number of firms N" value={s.N} min={N_MIN} max={N_MAX} step={1} unit="firms" onChange={(v) => setN(v)} format={fmtN} />
      </ControlGrid>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <ButtonRow label="Entry and exit">
          <ActionButton onClick={() => setN(s.N + 1)} disabled={s.N >= N_MAX}>
            Add a firm
          </ActionButton>
          <ActionButton onClick={() => setN(s.N - 1)} disabled={s.N <= N_MIN}>
            Remove a firm
          </ActionButton>
          <ActionButton onClick={() => setRunning((r) => !r)} pressed={running}>
            {running ? 'Stop entry and exit' : 'Run entry and exit'}
          </ActionButton>
        </ButtonRow>
        <ResetButton
          onClick={() => {
            setRunning(false)
            setS({ ...D })
          }}
        />
      </div>
      <div className="mt-5">
        <PanelGrid>
          <Panel title="Market">
            <ChartPlot
              x={[0, 200]}
              y={[0, 30]}
              xTicks={(w) => thin(ticks(0, 200, 50), w, 300)}
              yTicks={ticks(0, 30, 10)}
              xLabel="Market quantity Q"
              yLabel="Price p ($)"
              height={half}
              label={`Market: demand p = (${s.A} − Q)/6, supply p = Q/${s.N}, equilibrium price ${fixed(m.p, 2)} and quantity ${fixed(m.Q, 1)}. A dashed line marks the minimum average cost, 6.`}
            >
              {(c: ChartCtx) => {
                const short = narrow(c, 440)
                return (
                  <g>
                    <HRule c={c} y={6} series="lib-c3" width={1.5} />
                    <ClipBox c={c}>
                      <Trace pts={[[0, s.A / 6], [s.A, 0]]} c={c} series="lib-c2" width={2.75} />
                      <Trace pts={[[0, 0], [200, 200 / s.N]]} c={c} series="lib-c1" width={2.75} />
                    </ClipBox>
                    <ChartMarker c={c} at={[m.Q, m.p]} series="lib-c4" size={6} />
                    <Lbl c={c} at={[200, 6]} dx={-4} dy={14} anchor="end" series="lib-c3" bold size={11}>
                      {short ? 'min AC' : 'minimum average cost'}
                    </Lbl>
                    <Lbl c={c} at={[m.Q, m.p]} dx={m.Q > 150 ? -9 : 9} dy={-9} anchor={m.Q > 150 ? 'end' : 'start'} series="lib-c4" bold size={11}>
                      {`p = ${fixed(m.p, 2)}`}
                    </Lbl>
                    <Lbl c={c} at={[0, s.A / 6]} dx={8} dy={14} series="lib-c2" bold size={11}>
                      D
                    </Lbl>
                    <Lbl c={c} at={[Math.min(200, 28 * s.N), Math.min(28, 200 / s.N * Math.min(1, 28 / (200 / s.N)))]} dx={-6} dy={14} anchor="end" series="lib-c1" bold size={11}>
                      S
                    </Lbl>
                  </g>
                )
              }}
            </ChartPlot>
          </Panel>
          <Panel title="One firm">
            <ChartPlot
              x={[0, 20]}
              y={[0, 20]}
              xTicks={(w) => thin(ticks(0, 20, 4), w, 300)}
              yTicks={ticks(0, 20, 5)}
              xLabel="Firm quantity q"
              yLabel="Dollars per unit"
              height={half}
              label={`One firm: MC = q, ATC = 18/q + q/2, price ${fixed(m.p, 2)}, output ${fixed(m.q, 2)}, profit per firm ${fixed(m.profit, 2)}.`}
            >
              {(c: ChartCtx) => (
                <g>
                  {m.q <= 20 && m.p <= 20 ? <ProfitRect c={c} p={m.p} q={m.q} /> : null}
                  <ClipBox c={c}>
                    <Trace pts={[[0, 0], [20, 20]]} c={c} series="lib-c1" width={2.5} />
                    <Trace pts={sampleFn(atc, 1.6, 20, 140)} c={c} series="lib-c3" width={2.5} />
                    <HRule c={c} y={m.p} series="lib-c2" dashed={false} width={2} />
                  </ClipBox>
                  {!off ? <ChartMarker c={c} at={[m.q, m.p]} series="lib-c4" size={5.5} /> : null}
                  <Lbl c={c} at={[20, 20]} dx={-6} dy={14} anchor="end" series="lib-c1" bold size={11}>
                    MC
                  </Lbl>
                  <Lbl c={c} at={[20, atc(20)]} dx={-4} dy={20} anchor="end" series="lib-c3" bold size={11}>
                    ATC
                  </Lbl>
                </g>
              )}
            </ChartPlot>
          </Panel>
        </PanelGrid>
      </div>
      <Key
        items={[
          { series: 'lib-c2', text: 'Demand p = (A − Q)/6 (market); price line (firm)' },
          { series: 'lib-c1', text: 'Supply p = Q/N (market); MC = q (firm)' },
          { series: 'lib-c3', text: 'Minimum average cost 6 (dashed); ATC = 18/q + q/2; filled rectangle: profit (green) or loss (red)' },
          { series: 'lib-c4', text: 'Equilibrium' },
        ]}
      />
      <StatGrid cols={3}>
        <Stat label="Price p" value={fixed(m.p, 2)} />
        <Stat label="Market output Q" value={fixed(m.Q, 1)} />
        <Stat label="Output per firm q" value={fixed(m.q, 2)} />
        <Stat label="Profit per firm" value={sg(m.profit, 2)} emphasis />
        <Stat label="Status" value={STATUS_TEXT[status]} emphasis />
      </StatGrid>
      <div aria-live="polite" className="mt-3 space-y-1 text-sm leading-relaxed text-ink-muted">
        {s.N === 1 ? <p>one firm: the price-taking assumption is not reasonable here</p> : null}
        {off ? <p>The firm&rsquo;s point is off the plotted area (q or p above 20); the readouts are exact.</p> : null}
      </div>
    </Fig>
  )
}

/* ───────────────────────── f9-6 ───────────────────────── */

function F96Fig() {
  const A1 = F96.Aprime
  const B1 = F96.Bprime
  return (
    <Fig
      id="f9-6"
      number="9.8"
      title="An increase in demand: profit first, then entry, then back to zero profit with more firms."
      note="Lower-case q is one firm, upper-case Q is the market. Demand rises from D1 to D2. Immediately (12 firms) the price rises from 6 to 8 and each firm earns a profit of 14. Entry of 6 more firms shifts supply out until the price is again 6, where profit is zero and each firm again produces 6."
    >
      <PanelGrid>
        <Panel title="One firm (q)">
          <ChartPlot
            x={[0, 12]}
            y={[0, 12]}
            xTicks={q12}
            yTicks={q12}
            xLabel="Firm quantity q"
            yLabel="Dollars per unit"
            height={half}
            label="One firm: MC = q and ATC = 18/q + q/2. Price lines p = 6 and p = 8. A' = (6, 6) at the minimum of ATC and B' = (8, 8) on MC; the shaded profit rectangle at p = 8 has corners (0, 6.25), (8, 6.25), (8, 8), (0, 8) and area 14. Arrows go from A' to B' and back to A'."
          >
            {(c: ChartCtx) => {
              const short = narrow(c, 440)
              return (
                <g>
                  <RectArea c={c} x0={0} y0={atc(8)} x1={8} y1={8} series="lib-c4" opacity={0.28} />
                  <HRule c={c} y={6} series="lib-c2" width={1.25} />
                  <HRule c={c} y={8} series="lib-c2" width={1.25} />
                  <ClipBox c={c}>
                    <Trace pts={[[0, 0], [12, 12]]} c={c} series="lib-c1" width={2.75} />
                    <Trace pts={sampleFn(atc, 1.6, 12, 120)} c={c} series="lib-c3" width={2.5} />
                  </ClipBox>
                  <Arr c={c} from={[A1[0] - 0.4, A1[1] + 0.15]} to={[B1[0] - 0.7, B1[1] - 0.2]} series="lib-c4" width={2} />
                  <Arr c={c} from={[B1[0] + 0.5, B1[1] - 0.45]} to={[A1[0] + 0.55, A1[1] + 0.35]} series="lib-c4" width={2} />
                  <ChartMarker c={c} at={A1} series="lib-c4" size={5.5} />
                  <ChartMarker c={c} at={B1} series="lib-c4" size={5.5} />
                  <Lbl c={c} at={A1} dx={-9} dy={16} anchor="end" bold size={11}>
                    A′
                  </Lbl>
                  <Lbl c={c} at={B1} dx={9} dy={-8} bold size={11}>
                    B′
                  </Lbl>
                  <Lbl c={c} at={[12, 12]} dx={-6} dy={14} anchor="end" series="lib-c1" bold size={11}>
                    MC
                  </Lbl>
                  <Lbl c={c} at={[2.3, atc(2.3)]} dx={8} dy={-2} series="lib-c3" bold size={11}>
                    ATC
                  </Lbl>
                  <Lbl c={c} at={[0, 8]} dx={6} dy={-6} series="lib-c2" bold size={11}>
                    {short ? '8' : 'p = 8'}
                  </Lbl>
                  <Lbl c={c} at={[0, 6]} dx={6} dy={14} series="lib-c2" bold size={11}>
                    {short ? '6' : 'p = 6'}
                  </Lbl>
                </g>
              )
            }}
          </ChartPlot>
        </Panel>
        <Panel title="Market (Q)">
          <ChartPlot
            x={[0, 150]}
            y={[0, 24]}
            xTicks={(w) => thin(ticks(0, 150, 25), w, 330)}
            yTicks={ticks(0, 24, 4)}
            xLabel="Market quantity Q"
            yLabel="Price p ($)"
            height={half}
            label="Market: demand D1 p = 18 − Q/6 and D2 p = 24 − Q/6; short-run supply with 12 firms p = Q/12 and supply after entry with 18 firms p = Q/18. A = (72, 6) where D1 meets S12; B = (96, 8) where D2 meets S12; C = (108, 6) where D2 meets S18. Arrow A to B: short run, the price rises; B to C: entry, the price falls back."
          >
            {(c: ChartCtx) => {
              const short = narrow(c, 440)
              return (
                <g>
                  <ClipBox c={c}>
                    <Trace pts={[[0, 18], [108, 0]]} c={c} series="lib-c2" width={2.5} opacity={0.6} dashed />
                    <Trace pts={[[0, 24], [144, 0]]} c={c} series="lib-c2" width={2.75} />
                    <Trace pts={[[0, 0], [144, 12]]} c={c} series="lib-c1" width={2.75} />
                    <Trace pts={[[0, 0], [144, 8]]} c={c} series="lib-c1" width={2.25} opacity={0.6} />
                  </ClipBox>
                  <Arr c={c} from={[F96.A[0] + 2, F96.A[1] + 0.3]} to={[F96.B[0] - 2, F96.B[1] - 0.3]} series="lib-c4" width={2} />
                  <Arr c={c} from={[F96.B[0] + 2, F96.B[1] - 0.4]} to={[F96.C[0] - 2, F96.C[1] + 0.4]} series="lib-c4" width={2} />
                  {[['A', F96.A], ['B', F96.B], ['C', F96.C]].map(([n, p]) => (
                    <g key={n as string}>
                      <ChartMarker c={c} at={p as [number, number]} series="lib-c4" size={5.5} />
                      <Lbl c={c} at={p as [number, number]} dx={n === 'A' ? -9 : 9} dy={n === 'A' ? 16 : n === 'B' ? -9 : 16} anchor={n === 'A' ? 'end' : 'start'} bold size={11}>
                        {n as string}
                      </Lbl>
                    </g>
                  ))}
                  <Lbl c={c} at={[18, 21]} dx={-4} dy={-6} series="lib-c2" bold size={11}>
                    D2
                  </Lbl>
                  <Lbl c={c} at={[30, 13]} dx={8} dy={-4} series="lib-c2" bold size={11}>
                    D1
                  </Lbl>
                  <Lbl c={c} at={[144, 12]} dx={-4} dy={-8} anchor="end" series="lib-c1" bold size={11}>
                    {short ? 'S12' : 'S (N = 12)'}
                  </Lbl>
                  <Lbl c={c} at={[144, 8]} dx={-4} dy={16} anchor="end" series="lib-c1" bold size={11}>
                    {short ? 'S18' : 'S (N = 18)'}
                  </Lbl>
                </g>
              )
            }}
          </ChartPlot>
        </Panel>
      </PanelGrid>
      <Key
        items={[
          { series: 'lib-c2', text: 'Demand D1 (dashed, lighter) and D2' },
          { series: 'lib-c1', text: 'MC (firm); supply with 12 firms and with 18 firms (market, lighter)' },
          { series: 'lib-c4', text: 'Points and arrows: A → B (short run: price rises), B → C (entry: price falls back); firm A′ → B′ → A′; shaded: profit 14 at p = 8' },
        ]}
      />
      <Reading items={['A = (72, 6), B = (96, 8), C = (108, 6) in the market; A′ = (6, 6) and B′ = (8, 8) for one firm.']} />
    </Fig>
  )
}

/* ───────────────────────── f9-7 ───────────────────────── */

function F97Panel({ kind }: { kind: 'constant' | 'increasing' | 'decreasing' }) {
  const d = F97[kind]
  const qMax = kind === 'constant' ? 120 : F97[kind].qMax
  const sup = d.supply
  return (
    <ChartPlot
      x={[0, 120]}
      y={[0, 18]}
      xTicks={(w) => thin(ticks(0, 120, 20), w, 260)}
      yTicks={ticks(0, 18, 3)}
      xLabel="Industry quantity Q"
      yLabel="Price p ($)"
      height={(w) => Math.round(Math.min(300, Math.max(230, w * 0.95)))}
      label={`${kind} cost industry: demand p = 18 − Q/6 and long-run supply; equilibrium at Q = ${d.eq[0]}, p = ${d.eq[1]} with ${d.firms} firms.`}
    >
      {(c: ChartCtx) => (
        <g>
          <ClipBox c={c}>
            <Trace pts={[[0, F97.demand(0)], [108, 0]]} c={c} series="lib-c2" width={2.5} />
            <Trace pts={[[0, sup(0)], [qMax, sup(qMax)]]} c={c} series="lib-c1" width={2.75} />
          </ClipBox>
          <VRule c={c} x={d.eq[0]} y0={0} y1={d.eq[1]} series="muted" dotted />
          <HRule c={c} y={d.eq[1]} x0={0} x1={d.eq[0]} series="muted" dotted />
          <ChartMarker c={c} at={d.eq} series="lib-c4" size={5.5} />
          <Lbl c={c} at={d.eq} dx={8} dy={-8} series="lib-c4" bold size={11}>
            {`(${d.eq[0]}, ${d.eq[1]})`}
          </Lbl>
          <Lbl c={c} at={[6, 17]} dx={4} dy={4} series="lib-c2" bold size={11}>
            D
          </Lbl>
          <Lbl c={c} at={[qMax, sup(qMax)]} dx={-4} dy={kind === 'decreasing' ? 16 : -8} anchor="end" series="lib-c1" bold size={11}>
            LRS
          </Lbl>
        </g>
      )}
    </ChartPlot>
  )
}

function F97Fig() {
  return (
    <Fig
      id="f9-7"
      number="9.9"
      title="Three long-run supply curves: constant, increasing and decreasing cost industries."
      note="Each long-run supply curve is the minimum average cost of the typical firm at each industry size. In (a) input prices do not change as the industry grows; in (b) they rise (for example because the industry bids up wages), in (c) they fall. Panels (b) and (c) are an author-built stylized illustration."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
    >
      <PanelGrid cols={3}>
        <Panel title="(a) constant cost" footer="Long-run supply p = 6. Equilibrium p = 6, Q = 72, 12 firms of output 6.">
          <F97Panel kind="constant" />
        </Panel>
        <Panel title="(b) increasing cost" footer="Long-run supply p = 6 + Q/12. Equilibrium p = 10, Q = 48, 8 firms.">
          <F97Panel kind="increasing" />
        </Panel>
        <Panel title="(c) decreasing cost" footer="Long-run supply p = 6 − Q/24. Equilibrium p = 2, Q = 96, 16 firms.">
          <F97Panel kind="decreasing" />
        </Panel>
      </PanelGrid>
      <Key
        items={[
          { series: 'lib-c2', text: 'Demand D: p = 18 − Q/6' },
          { series: 'lib-c1', text: 'Long-run industry supply (LRS)' },
          { series: 'lib-c4', text: 'Equilibrium (Q, p)' },
        ]}
      />
    </Fig>
  )
}

export function Ch09Visual({ id }: { id: string }) {
  switch (id) {
    case 'f9-1':
      return <F91Fig />
    case 'f9-2':
      return <F92Fig />
    case 'f9-3':
      return <F93Fig />
    case 'f9-4':
      return <F94Fig />
    case 'i9-1':
      return <I91Fig />
    case 'f9-5':
      return <F95Fig />
    case 'i9-2':
      return <I92Fig />
    case 'f9-6':
      return <F96Fig />
    case 'f9-7':
      return <F97Fig />
    default:
      return null
  }
}
