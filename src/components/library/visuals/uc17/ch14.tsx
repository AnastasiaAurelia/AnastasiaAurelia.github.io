import { useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid } from '@/components/long-form/chart-kit'
import { ChartPlot, type ChartCtx } from '@/components/library/prob-kit'
import { StrictSliderField } from '@/components/library/viz-kit'
import { OnOff } from '../uc12/shared'
import { Area, Arr, ChartMarker, ClipBox, DArr, Fig, HRule, HatchArea, Key, Lbl, Panel, PanelGrid, Reading, Seg, Trace, VRule, narrow, thin, ticks } from './shared'
import { fixed } from './math-ch02'
import { sampleFn } from './math-ch04'
import { niceTicks0 } from './math-ch11'
import {
  F141,
  F142,
  F143,
  F145,
  I141_DEFAULT,
  demandAt,
  employmentCurves,
  laborMarket,
  leftAxisMax,
  longRunL,
  marginalHour,
  meWithFloor,
  mrpAt,
  shortRunL,
  supplyAt,
  supplyWage,
  vmp,
  type Pt,
} from './math-ch14'

const fmtN = (v: number) => String(Number(v.toFixed(4)))
const tall = (w: number) => Math.round(Math.min(430, Math.max(280, w * 0.75)))
const flip = (pts: Pt[]): Pt[] => pts.map(([a, b]) => [b, a] as Pt)

function InsetTable({ caption, head, rows }: { caption: string; head: string[]; rows: (string | number)[][] }) {
  return (
    <div className="mt-3 overflow-x-auto">
      <table className="w-full text-left text-sm text-ink-muted">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>
            {head.map((h, i) => (
              <th key={i} className="pr-3 font-medium text-ink">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((v, j) =>
                j === 0 ? (
                  <th key={j} className="pr-3 font-medium text-ink">
                    {v}
                  </th>
                ) : (
                  <td key={j} className="pr-3">
                    {v}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/* ───────────────────────── f14-1 ───────────────────────── */

function F141Fig() {
  return (
    <Fig
      id="f14-1"
      number="14.1"
      title="A bakery hires labor until the value of the marginal product of the last baker equals the wage: 25 baker-hours at $8, 16 at $10."
      note="The curve is the value of the marginal product of the last baker (price 4 times marginal product 10/sqrt(L)). The firm hires up to the point where the curve meets the wage line. A rise in the wage from 8 to 10 reduces hiring from 25 to 16 baker-hours; the curve itself does not move."
    >
      <ChartPlot
        x={[0, 64]}
        y={[0, 20]}
        xTicks={(w) => thin(ticks(0, 64, 8), w, 340)}
        yTicks={ticks(0, 20, 2)}
        xLabel="Labor L (baker-hours per hour)"
        yLabel="Wage w ($ per hour)"
        height={tall}
        label="Value of the marginal product VMP_L = 40/√L falls from (4, 20) through (16, 10), (25, 8) and (36, 6.67) to (64, 5). Dashed wage lines at 8 and 10 meet the curve at L = 25 and L = 16. An arrow from (25, 8) to (16, 10) shows that a higher wage moves the firm up and to the left along the curve. To the left of L = 25 the curve is above the wage 8, so profit still rises."
      >
        {(c: ChartCtx) => {
          const short = narrow(c, 460)
          return (
            <g>
              <Area pts={[...sampleFn(vmp, 4, 25, 40), [25, 8], [4, 8]]} c={c} series="lib-c1" opacity={0.12} />
              <ClipBox c={c}>
                <Trace pts={sampleFn(vmp, 4, 64, 120)} c={c} series="lib-c1" width={3} />
              </ClipBox>
              <HRule c={c} y={8} series="lib-c4" width={1.5} />
              <HRule c={c} y={10} series="lib-c4" width={1.5} />
              <Seg c={c} a={[25, 0]} b={[25, 8]} series="muted" width={1.25} dashed />
              <Seg c={c} a={[16, 0]} b={[16, 10]} series="muted" width={1.25} dashed />
              <Arr c={c} from={[25, 8.6]} to={[16.6, 10.2]} series="lib-c4" width={1.75} />
              <ChartMarker c={c} at={[25, 8]} series="lib-c4" size={5.5} />
              <ChartMarker c={c} at={[16, 10]} series="lib-c4" size={5.5} />
              <Lbl c={c} at={[25, 0]} dx={4} dy={-6} series="lib-c4" bold size={11}>
                L = 25
              </Lbl>
              <Lbl c={c} at={[16, 0]} dx={-4} dy={-6} anchor="end" series="lib-c4" bold size={11}>
                L = 16
              </Lbl>
              <Lbl c={c} at={[64, 8]} dx={-4} dy={14} anchor="end" series="lib-c4" bold size={11}>
                wage 8
              </Lbl>
              <Lbl c={c} at={[64, 10]} dx={-4} dy={-6} anchor="end" series="lib-c4" bold size={11}>
                wage 10
              </Lbl>
              <Lbl c={c} at={[40, 6.667]} dx={4} dy={-12} series="lib-c1" bold size={11}>
                {short ? 'VMP_L' : 'VMP_L = P × MP_L = 40/√L'}
              </Lbl>
              <Lbl c={c} at={[20, 9.3]} dx={6} dy={-8} series="lib-c4" bold size={11}>
                {short ? 'wage up' : 'wage up: move along the curve'}
              </Lbl>
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'VMP_L = P × MP_L = 40/√L; shaded: profit rises while the curve is above the wage line' },
          { series: 'lib-c4', text: 'Dashed wage lines 8 and 10, equilibrium points (25, 8) and (16, 10); arrow: the wage rises, the firm moves up and to the left along the curve' },
        ]}
      />
      <InsetTable
        caption="Bakery hiring at two wages"
        head={['Wage', 'L', 'Output q', 'Revenue', 'Wage bill']}
        rows={F141.rows.map((r) => [`w = ${r.w}`, r.L, r.q, r.revenue, r.wageBill])}
      />
      <Reading
        items={[
          `Marginal check: the 25th hour adds 4 × (q(25) − q(24)) = ${fixed(marginalHour(25), 2)} > 8; the 26th adds ${fixed(marginalHour(26), 2)} < 8.`,
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f14-2 ───────────────────────── */

function F142Fig() {
  const sr = flip(sampleFn(shortRunL, 2, 8, 80))
  const lr = flip(sampleFn(longRunL, 2, 8, 80))
  return (
    <Fig
      id="f14-2"
      number="14.2"
      title="Long-run labor demand responds more to the wage than short-run labor demand because the firm can also change its capital."
      note="Both curves show how many worker-hours the firm hires at each wage, with output price and capital rental rate unchanged. The short-run curve holds capital at 16 units; the long-run curve lets capital adjust to the wage. The curves cross at the starting wage, and the long-run curve is flatter through that point."
    >
      <ChartPlot
        x={[0, 140]}
        y={[0, 8]}
        xTicks={(w) => thin(ticks(0, 140, 20), w, 340)}
        yTicks={ticks(0, 8, 1)}
        xLabel="Labor L (worker-hours)"
        yLabel="Wage w ($ per hour)"
        height={tall}
        label="Short-run labor demand L = 256/w² with capital fixed at 16 (elasticity −2) and long-run labor demand L = 1024/w³ (elasticity −3), both plotted for wages from 2 to 8. They cross at the starting point (16, 4). At the wage 6 the short-run curve is at L = 7.11 and the long-run curve at L = 4.74."
      >
        {(c: ChartCtx) => {
          const short = narrow(c, 460)
          return (
            <g>
              <ClipBox c={c}>
                <Trace pts={sr} c={c} series="lib-c1" width={3} />
                <Trace pts={lr} c={c} series="lib-c3" width={3} />
              </ClipBox>
              <HRule c={c} y={6} x0={0} x1={F142.shortAt6} series="muted" width={1.25} />
              <ChartMarker c={c} at={[F142.start[0], F142.start[1]]} series="lib-c4" size={6} />
              <ChartMarker c={c} at={[F142.shortAt6, 6]} series="lib-c1" size={5} />
              <ChartMarker c={c} at={[F142.longAt6, 6]} series="lib-c3" size={5} />
              <Lbl c={c} at={F142.start} dx={9} dy={-9} series="lib-c4" bold size={11}>
                {short ? 'start' : 'start: w = 4, L = 16, K = 16'}
              </Lbl>
              <Lbl c={c} at={[F142.shortAt6, 6]} dx={8} dy={-8} series="lib-c1" bold size={11}>
                7.11
              </Lbl>
              <Lbl c={c} at={[F142.longAt6, 6]} dx={-8} dy={-8} anchor="end" series="lib-c3" bold size={11}>
                4.74
              </Lbl>
              <Lbl c={c} at={[0, 6]} dx={4} dy={-6} series="muted" bold size={11}>
                w = 6
              </Lbl>
              <Lbl c={c} at={[64, 2]} dx={-6} dy={-8} anchor="end" series="lib-c1" bold size={11}>
                SR
              </Lbl>
              <Lbl c={c} at={[128, 2]} dx={-6} dy={-8} anchor="end" series="lib-c3" bold size={11}>
                LR
              </Lbl>
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'SR: short run, K fixed at 16 (elasticity −2), L = 256/w²' },
          { series: 'lib-c3', text: 'LR: long run, K adjusts (elasticity −3), L = 1024/w³' },
          { series: 'lib-c4', text: 'Starting point w = 4, L = 16, K = 16; dashed line at w = 6' },
        ]}
      />
      <InsetTable
        caption="Wage rise from 4 to 6"
        head={['w from 4 to 6', 'L from', 'L to', 'Change']}
        rows={[
          ['Short run', '16', fixed(F142.shortAt6, 2), `${fixed(F142.shortFall, 1)}%`],
          ['Long run', '16', fixed(F142.longAt6, 2), `${fixed(F142.longFall, 1)}%`],
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f14-3 ───────────────────────── */

function F143Fig() {
  return (
    <Fig
      id="f14-3"
      number="14.3"
      title="A monopsonist hires where marginal expenditure meets the marginal revenue product (12 workers) and pays the wage on the supply curve ($24), well below the competitive $40 and the worker's value of $48."
      note="Follow the dashed vertical line from the crossing of ME and MRP down to the supply curve to read the wage. The gap between the worker's value (48) and the wage (24) is the markdown. Eight workers who are worth more than they would accept are not hired: the shaded triangle."
    >
      <ChartPlot
        x={[0, 40]}
        y={[0, 70]}
        xTicks={(w) => thin(ticks(0, 40, 5), w, 340)}
        yTicks={ticks(0, 70, 10)}
        xLabel="Labor L (workers per hour)"
        yLabel="Wage w ($)"
        height={tall}
        label="Marginal revenue product MRP = 60 − L, supply w = 2L and marginal expenditure ME = 4L. ME meets MRP at (12, 48): the monopsonist hires 12 workers. The wage is read from the supply curve at (12, 24). The competitive outcome is (20, 40). The markdown is the vertical gap of 24 between 48 and 24. The deadweight-loss triangle (12, 48), (12, 24), (20, 40) has area 96."
      >
        {(c: ChartCtx) => {
          const short = narrow(c, 460)
          return (
            <g>
              <Area pts={[[12, 48], [12, 24], [20, 40]]} c={c} series="lib-c3" opacity={0.4} />
              <ClipBox c={c}>
                <Trace pts={[[0, 60], [40, 20]]} c={c} series="lib-c1" width={3} />
                <Trace pts={[[0, 0], [35, 70]]} c={c} series="lib-c2" width={3} />
                <Trace pts={[[0, 0], [17.5, 70]]} c={c} series="lib-c3" width={3} />
              </ClipBox>
              <Seg c={c} a={[12, 0]} b={[12, 48]} series="muted" width={1.25} dashed />
              <Seg c={c} a={[0, 24]} b={[12, 24]} series="muted" width={1.25} dashed />
              <DArr c={c} a={[12, 24]} b={[12, 48]} series="lib-c4" width={1.75} />
              <ChartMarker c={c} at={[12, 48]} shape="ring" series="lib-c3" size={5.5} />
              <ChartMarker c={c} at={[12, 24]} series="lib-c4" size={5.5} />
              <ChartMarker c={c} at={[20, 40]} shape="ring" series="lib-c4" size={5.5} />
              <Lbl c={c} at={[12, 24]} dx={-9} dy={16} anchor="end" series="lib-c4" bold size={11}>
                {short ? 'wage 24' : 'monopsony wage 24'}
              </Lbl>
              <Lbl c={c} at={[20, 40]} dx={9} dy={14} series="lib-c4" bold size={11}>
                {short ? 'competitive' : 'competitive outcome'}
              </Lbl>
              <Lbl c={c} at={[12, 36]} dx={8} dy={4} series="lib-c4" bold size={11}>
                {short ? '24' : 'markdown 24'}
              </Lbl>
              <Lbl c={c} at={[14.5, 41]} dx={0} dy={-3} series="lib-c3" bold size={11}>
                {short ? '96' : 'DWL = 96'}
              </Lbl>
              <Lbl c={c} at={[40, 20]} dx={-4} dy={-8} anchor="end" series="lib-c1" bold size={11}>
                MRP_L
              </Lbl>
              <Lbl c={c} at={[33, 66]} dx={-6} dy={4} anchor="end" series="lib-c2" bold size={11}>
                supply
              </Lbl>
              <Lbl c={c} at={[17.5, 70]} dx={6} dy={14} series="lib-c3" bold size={11}>
                ME
              </Lbl>
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'MRP_L = 60 − L' },
          { series: 'lib-c2', text: 'Supply w = 2L' },
          { series: 'lib-c3', text: 'ME = 4L; hollow point (12, 48): hiring point; shaded triangle: deadweight loss = 96' },
          { series: 'lib-c4', text: 'Filled point (12, 24): monopsony wage; hollow (20, 40): competitive outcome; double arrow: markdown 24' },
        ]}
      />
      <InsetTable
        caption="Competition and monopsony"
        head={['Outcome', 'L', 'Wage', 'Employers', 'Workers']}
        rows={[
          ['Competition', 20, 40, F143.competition.employers, F143.competition.workers],
          ['Monopsony', 12, 24, F143.monopsony.employers, F143.monopsony.workers],
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f14-4 ───────────────────────── */

const L80 = ticks(0, 80, 10)
const W40 = ticks(0, 40, 5)

function F144Fig() {
  return (
    <Fig
      id="f14-4"
      number="14.4"
      title="A $14 minimum wage in a competitive labor market raises the wage but cuts employment from 48 to 44 and creates 12 unemployed workers."
      note="At a wage of 14 firms want 44 thousand worker-hours but 56 thousand are offered; the short side, demand, determines employment. The small triangle is the surplus from trades that would have occurred at the equilibrium wage."
    >
      <ChartPlot
        x={[0, 80]}
        y={[0, 40]}
        xTicks={(w) => thin(L80, w, 340)}
        yTicks={W40}
        xLabel="Labor L (thousand worker-hours)"
        yLabel="Wage w ($ per hour)"
        height={tall}
        label="Demand (MRP) w = 36 − L/2 and supply w = L/4 cross at (48, 12). A minimum wage of 14 gives employment 44 on the demand curve and 56 workers willing to work on the supply curve, so unemployment is 12. The deadweight-loss triangle (44, 14), (44, 11), (48, 12) has area 6. Employers' surplus 484, workers' surplus 374 (576 and 288 before the floor)."
      >
        {(c: ChartCtx) => {
          const short = narrow(c, 460)
          return (
            <g>
              <Area pts={[[44, 14], [44, 11], [48, 12]]} c={c} series="lib-c3" opacity={0.55} />
              <ClipBox c={c}>
                <Trace pts={[[0, 36], [72, 0]]} c={c} series="lib-c1" width={3} />
                <Trace pts={[[0, 0], [80, 20]]} c={c} series="lib-c2" width={3} />
                <HRule c={c} y={14} series="lib-c4" width={1.75} />
              </ClipBox>
              <Seg c={c} a={[44, 0]} b={[44, 14]} series="muted" width={1.25} dashed />
              <Seg c={c} a={[56, 0]} b={[56, 14]} series="muted" width={1.25} dashed />
              <ChartMarker c={c} at={[48, 12]} shape="ring" series="lib-c4" size={5.5} />
              <ChartMarker c={c} at={[44, 14]} series="lib-c4" size={5.5} />
              <ChartMarker c={c} at={[56, 14]} series="lib-c4" size={5.5} />
              <Seg c={c} a={[44, 17]} b={[56, 17]} series="lib-c4" width={1.75} />
              <Seg c={c} a={[44, 16]} b={[44, 18]} series="lib-c4" width={1.75} />
              <Seg c={c} a={[56, 16]} b={[56, 18]} series="lib-c4" width={1.75} />
              <Lbl c={c} at={[50, 17]} dy={-6} anchor="middle" series="lib-c4" bold size={11}>
                {short ? 'U = 12' : 'unemployment 12'}
              </Lbl>
              <Lbl c={c} at={[44, 0]} dx={-4} dy={-6} anchor="end" series="lib-c4" bold size={11}>
                {short ? '44' : 'employment 44'}
              </Lbl>
              <Lbl c={c} at={[56, 0]} dx={4} dy={-6} series="lib-c4" bold size={11}>
                {short ? '56' : 'willing 56'}
              </Lbl>
              <Lbl c={c} at={[48, 12]} dx={8} dy={16} series="lib-c4" bold size={11}>
                {short ? 'no floor' : 'no floor: (48, 12)'}
              </Lbl>
              <Lbl c={c} at={[0, 14]} dx={4} dy={-6} series="lib-c4" bold size={11}>
                {short ? 'floor 14' : 'minimum wage 14'}
              </Lbl>
              <Lbl c={c} at={[28, 29]} dx={0} dy={0} anchor="middle" series="lib-c1" bold size={11}>
                D
              </Lbl>
              <Lbl c={c} at={[80, 20]} dx={-4} dy={14} anchor="end" series="lib-c2" bold size={11}>
                S
              </Lbl>
              <Lbl c={c} at={[20, 25]} dx={0} dy={0} anchor="middle" series="lib-c1" bold size={11}>
                {short ? 'ES 484' : 'employers 484'}
              </Lbl>
              <Lbl c={c} at={[20, 8]} dx={0} dy={0} anchor="middle" series="lib-c2" bold size={11}>
                {short ? 'WS 374' : 'workers 374'}
              </Lbl>
              <Lbl c={c} at={[44, 11]} dx={-8} dy={18} anchor="end" series="lib-c3" bold size={11}>
                DWL 6
              </Lbl>
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Demand (MRP_L) w = 36 − L/2; employers’ surplus 484' },
          { series: 'lib-c2', text: 'Supply w = L/4; workers’ surplus 374' },
          { series: 'lib-c4', text: 'Dashed line: minimum wage 14; hollow point: no floor (48, 12); filled points (44, 14) and (56, 14); bracket: unemployment 12' },
          { series: 'lib-c3', text: 'Shaded triangle: deadweight loss 6 (surpluses before the floor: 576, 288, 0)' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f14-5 ───────────────────────── */

function F145Fig() {
  return (
    <Fig
      id="f14-5"
      number="14.5"
      title="A $14 minimum wage flattens the monopsonist's marginal expenditure curve and raises employment from 36 to 44, though not all the way to the competitive 48."
      note="With a floor, hiring one more worker up to 56 costs just the floor wage, because nobody needs a raise. The firm hires where this flat marginal expenditure meets MRP, at 44. A higher floor up to 18 would also leave employment above the unregulated 36; at 12 it would reach the competitive 48."
    >
      <ChartPlot
        x={[0, 80]}
        y={[0, 40]}
        xTicks={(w) => thin(L80, w, 340)}
        yTicks={W40}
        xLabel="Labor L (thousand worker-hours)"
        yLabel="Wage w ($ per hour)"
        height={tall}
        label="MRP w = 36 − L/2 and supply w = L/4. Without a floor marginal expenditure ME = L/2 (dashed) meets MRP at (36, 18) and the wage is 9. With a floor of 14, marginal expenditure is flat at 14 up to L = 56, jumps to 28 and then follows L/2 up to (72, 36). It meets MRP at (44, 14): employment 44 at the wage 14, short of the competitive (48, 12). No poisoning effect below 56."
      >
        {(c: ChartCtx) => {
          const short = narrow(c, 460)
          return (
            <g>
              <ClipBox c={c}>
                <Trace pts={[[0, 36], [72, 0]]} c={c} series="lib-c1" width={3} />
                <Trace pts={[[0, 0], [80, 20]]} c={c} series="lib-c2" width={3} />
                <Trace pts={[[0, 0], [72, 36]]} c={c} series="lib-c3" width={2} dashed />
                <Trace pts={F145.newMe.slice(0, 2)} c={c} series="lib-c3" width={4} />
                <Trace pts={F145.newMe.slice(1, 3)} c={c} series="lib-c3" width={2} dotted />
                <Trace pts={F145.newMe.slice(2)} c={c} series="lib-c3" width={4} />
              </ClipBox>
              {[[36, 9], [44, 14], [48, 12]].map(([x, y]) => (
                <Seg key={x} c={c} a={[x, 0]} b={[x, y]} series="muted" width={1.25} dashed />
              ))}
              <ChartMarker c={c} at={F145.monopsonyWage} shape="ring" series="lib-c4" size={5.5} />
              <ChartMarker c={c} at={F145.withFloor} series="lib-c4" size={5.5} />
              <ChartMarker c={c} at={F145.competitive} shape="ring" series="lib-c4" size={5.5} />
              <ChartMarker c={c} at={F145.supplyAtFloor} series="lib-c2" size={4} />
              <Lbl c={c} at={[36, 9]} dx={-8} dy={18} anchor="end" series="lib-c4" bold size={11}>
                {short ? '36 at 9' : 'monopsony: 36 at 9'}
              </Lbl>
              <Lbl c={c} at={[44, 14]} dx={-8} dy={-10} anchor="end" series="lib-c4" bold size={11}>
                {short ? '44 at 14' : 'with floor: 44 at 14'}
              </Lbl>
              <Lbl c={c} at={[48, 12]} dx={10} dy={20} series="lib-c4" bold size={11}>
                {short ? '48 at 12' : 'competitive 48 at 12'}
              </Lbl>
              <Lbl c={c} at={[56, 14]} dx={8} dy={-8} series="lib-c2" bold size={11}>
                56
              </Lbl>
              <Lbl c={c} at={[10, 14]} dy={-6} series="lib-c3" bold size={11}>
                {short ? 'no poisoning' : 'no poisoning effect below 56'}
              </Lbl>
              <Lbl c={c} at={[72, 0]} dx={-4} dy={-8} anchor="end" series="lib-c1" bold size={11}>
                MRP_L
              </Lbl>
              <Lbl c={c} at={[80, 20]} dx={-4} dy={14} anchor="end" series="lib-c2" bold size={11}>
                S
              </Lbl>
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'MRP_L' },
          { series: 'lib-c2', text: 'Supply; small marker at (56, 14): supply at the floor' },
          { series: 'lib-c3', text: 'Original ME = L/2 (dashed); new ME with floor 14 (heavy): flat, dotted jump at 56, then L/2' },
          { series: 'lib-c4', text: 'Hollow (36, 9): monopsony; filled (44, 14): with floor; hollow (48, 12): competitive' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i14-1 ───────────────────────── */

function I141Fig() {
  const D = I141_DEFAULT
  const [p, setP] = useState({ ...D })
  const [overlay, setOverlay] = useState(true)
  const { a, b, c, s, wbar } = p
  const m = laborMarket(p)
  const nt = m.noTrade
  const set = (patch: Partial<typeof D>) => setP((q) => ({ ...q, ...patch }))
  const setA = (v: number) => setP((q) => ({ ...q, a: v, c: v <= q.c ? Math.max(0, v - 1) : q.c }))
  const lmax = leftAxisMax(p)
  const wStep = Math.max(1, Math.round(a / 9))
  const wTicks = ticks(0, a, wStep)
  const lTicks = niceTicks0(lmax, 6)
  const rMax = nt ? 10 : Math.max(10, 1.2 * m.Lc)
  const rTicks = niceTicks0(rMax, 5)
  const wb = Math.min(wbar, a)
  const mono = m.mono
  const comp = m.comp
  const dwlPts: Pt[] = nt || mono.L <= 0 || mono.L >= m.Lc ? [] : [[mono.L, mrpAt(p, mono.L)], [mono.L, supplyWage(p, mono.L)], [m.Lc, m.wc]]
  const curve: Pt[] = Array.from({ length: 121 }, (_, i) => {
    const w = (a * i) / 120
    const e = employmentCurves(p, w)
    return [w, e.comp] as Pt
  })
  const curveM: Pt[] = Array.from({ length: 121 }, (_, i) => {
    const w = (a * i) / 120
    return [w, employmentCurves(p, w).mono] as Pt
  })
  const d = (v: number) => (nt ? '—' : fixed(v, 2))
  return (
    <Fig
      id="i14-1"
      number="14.6"
      kind="Interactive"
      title="Set a minimum wage in a competitive market and in a monopsony and see which one it helps: employment, wage, unemployment and surplus update as you move the sliders."
      note="Left: the monopsonist's market, with its marginal expenditure curve; moving the floor changes the flat part of that curve. Right: employment as a function of the floor, for competition and for monopsony. Fixed by the sliders: the demand curve w = a − bL and supply w = c + sL. Surplus assumes the lowest-cost workers get the jobs."
    >
      <ControlGrid>
        <StrictSliderField name="MRP intercept a" label="MRP intercept a ($ per hour)" value={a} min={20} max={80} step={1} unit="$/hr" onChange={setA} format={fmtN} />
        <StrictSliderField name="MRP slope b" label="MRP slope b ($ per hour per thousand worker-hours)" value={b} min={0.1} max={2} step={0.05} unit="" onChange={(v) => set({ b: v })} format={fmtN} />
        <StrictSliderField name="Lowest supply wage c" label="Lowest supply wage c ($ per hour)" value={c} min={0} max={20} step={0.5} unit="$/hr" onChange={(v) => set({ c: v })} format={fmtN} />
        <StrictSliderField name="Supply slope s" label="Supply slope s ($ per hour per thousand worker-hours)" value={s} min={0.05} max={1} step={0.05} unit="" onChange={(v) => set({ s: v })} format={fmtN} />
        <StrictSliderField name="Minimum wage" label="Minimum wage ($ per hour; 0 = none)" value={wbar} min={0} max={80} step={0.5} unit="$/hr" onChange={(v) => set({ wbar: v })} format={fmtN} />
      </ControlGrid>
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
        <OnOff label="Overlay the competitive market with the same floor" value={overlay} onChange={setOverlay} />
        <ResetButton
          onClick={() => {
            setP({ ...D })
            setOverlay(true)
          }}
        />
      </div>
      {nt ? (
        <p aria-live="polite" className="mt-4 text-sm leading-relaxed text-ink">
          No trade: even the first worker is worth less than the lowest wage anyone will accept.
        </p>
      ) : null}
      <div className="mt-5">
        <PanelGrid>
          <Panel title="Labor market under monopsony">
            <ChartPlot
              x={[0, lmax]}
              y={[0, a]}
              xTicks={(w) => thin(lTicks, w, 380)}
              yTicks={wTicks}
              xLabel="Labor L (thousand worker-hours)"
              yLabel="Wage w ($ per hour)"
              height={tall}
              label={
                nt
                  ? 'Labor market: no trade, so only the axes are drawn.'
                  : `Marginal revenue product w = ${fmtN(a)} − ${fmtN(b)}L, supply w = ${fmtN(c)} + ${fmtN(s)}L and marginal expenditure. Competitive point (${fixed(m.Lc, 2)}, ${fixed(m.wc, 2)}); monopsony point without a floor (${fixed(m.Lm, 2)}, ${fixed(m.wm, 2)}). With a floor of ${fmtN(wbar)} the monopsony hires ${fixed(mono.L, 2)} at ${fixed(mono.w, 2)}; deadweight loss ${fixed(mono.DWL, 2)}.`
              }
            >
              {(cx: ChartCtx) => {
                const short = narrow(cx, 380)
                if (nt) return <g />
                return (
                  <g>
                    {dwlPts.length ? <HatchArea c={cx} series="lib-c3" pts={dwlPts} /> : null}
                    <ClipBox c={cx}>
                      <Trace pts={[[0, a], [a / b, 0]]} c={cx} series="lib-c1" width={3} />
                      <Trace pts={[[0, c], [lmax, c + s * lmax]]} c={cx} series="lib-c2" width={3} />
                      <Trace pts={[[0, c], [lmax, c + 2 * s * lmax]]} c={cx} series="lib-c3" width={2} dashed={m.monoBinds && !m.floorAboveA} />
                      {m.monoBinds && !m.floorAboveA ? <Trace pts={meWithFloor(p, lmax)} c={cx} series="lib-c3" width={3.5} /> : null}
                      {wbar > 0 ? <HRule c={cx} y={wbar} series="lib-c4" width={1.5} /> : null}
                    </ClipBox>
                    {overlay && m.compBinds && !m.floorAboveA ? (
                      <g>
                        <Seg c={cx} a={[demandAt(p, wbar), wbar]} b={[supplyAt(p, wbar), wbar]} series="lib-c4" width={4} />
                        <ChartMarker c={cx} at={[demandAt(p, wbar), wbar]} shape="diamond" series="lib-c4" size={5} />
                        <Lbl c={cx} at={[(demandAt(p, wbar) + supplyAt(p, wbar)) / 2, wbar]} dy={-8} anchor="middle" series="lib-c4" bold size={11}>
                          {short ? 'U' : 'unemployment'}
                        </Lbl>
                      </g>
                    ) : null}
                    <ChartMarker c={cx} at={[m.Lc, m.wc]} shape="ring" series="lib-c4" size={5.5} />
                    <ChartMarker c={cx} at={[m.Lm, m.wm]} series="lib-c3" size={5.5} />
                    {m.monoBinds && !m.floorAboveA ? <ChartMarker c={cx} at={[mono.L, mono.w]} series="lib-c4" size={6} /> : null}
                    <Lbl c={cx} at={[m.Lc, m.wc]} dx={9} dy={-8} series="lib-c4" bold size={11}>
                      comp
                    </Lbl>
                    <Lbl c={cx} at={[m.Lm, m.wm]} dx={-9} dy={16} anchor="end" series="lib-c3" bold size={11}>
                      mono
                    </Lbl>
                    <Lbl c={cx} at={[0, a]} dx={6} dy={14} series="lib-c1" bold size={11}>
                      MRP
                    </Lbl>
                  </g>
                )
              }}
            </ChartPlot>
          </Panel>
          <Panel title="Employment against the minimum wage">
            <ChartPlot
              x={[0, a]}
              y={[0, rMax]}
              xTicks={(w) => thin(wTicks, w, 380)}
              yTicks={rTicks}
              xLabel="Minimum wage ($ per hour)"
              yLabel="Employment L"
              height={tall}
              label={nt ? 'Employment against the floor: no trade.' : `Employment against the floor from 0 to ${fmtN(a)}. Competition: ${fixed(m.Lc, 2)} up to the competitive wage ${fixed(m.wc, 2)}, then falling along demand. Monopsony: ${fixed(m.Lm, 2)} up to the monopsony wage ${fixed(m.wm, 2)}, then rising along supply to ${fixed(m.Lc, 2)} at the competitive wage and falling along demand beyond. Largest harmless floor ${fixed(m.wMax, 2)}.`}
            >
              {(cx: ChartCtx) => {
                if (nt) return <g />
                return (
                  <g>
                    <ClipBox c={cx}>
                      <Trace pts={curve} c={cx} series="lib-c1" width={2.75} />
                      <Trace pts={curveM} c={cx} series="lib-c3" width={2.75} />
                      <HRule c={cx} y={m.Lm} series="muted" width={1.25} />
                      <VRule c={cx} x={wb} series="lib-c4" width={1.5} />
                    </ClipBox>
                    <ChartMarker c={cx} at={[m.wMax, 0]} shape="diamond" series="lib-c4" size={5} />
                    <ChartMarker c={cx} at={[wb, comp.L]} series="lib-c1" size={5} />
                    <ChartMarker c={cx} at={[wb, mono.L]} series="lib-c3" size={5} />
                    <Lbl c={cx} at={[a, m.Lm]} dx={-4} dy={-6} anchor="end" series="muted" bold size={11}>
                      L_m
                    </Lbl>
                    <Lbl c={cx} at={[m.wMax, 0]} dx={0} dy={-10} anchor="middle" series="lib-c4" bold size={11}>
                      w_max
                    </Lbl>
                  </g>
                )
              }}
            </ChartPlot>
          </Panel>
        </PanelGrid>
      </div>
      <Key
        items={[
          { series: 'lib-c1', text: 'MRP (demand) and, right, competitive employment' },
          { series: 'lib-c2', text: 'Supply' },
          { series: 'lib-c3', text: 'Marginal expenditure (dashed: without floor; heavy: with a binding floor); monopsony point (filled) and, right, monopsony employment; hatched: deadweight loss' },
          { series: 'lib-c4', text: 'Floor line, competitive point (hollow), outcome with the floor, unemployment bracket; right: current floor (vertical) and w_max (diamond on the axis)' },
        ]}
      />
      {!nt ? (
        <div className="space-y-3">
          <StatGrid cols={3}>
            <Stat label="Competitive L_c" value={fixed(m.Lc, 2)} />
            <Stat label="Competitive w_c" value={fixed(m.wc, 2)} />
            <Stat label="Largest harmless floor w_max = a − b L_m" value={fixed(m.wMax, 2)} />
            <Stat label="Monopsony L_m" value={fixed(m.Lm, 2)} />
            <Stat label="Monopsony w_m" value={fixed(m.wm, 2)} />
            <Stat label="MRP at L_m" value={fixed(m.mrpM, 2)} />
            <Stat label="Supply elasticity ε" value={Number.isFinite(m.eps) ? fixed(m.eps, 2) : 'not defined'} />
            <Stat label="Markdown = 1/ε" value={Number.isFinite(m.markdownPct) ? `${fixed(m.markdownPct, 1)}%` : 'not defined'} />
          </StatGrid>
          <StatGrid cols={3}>
            <Stat label="Competitive with floor: L" value={d(comp.L)} />
            <Stat label="Competitive with floor: w" value={d(comp.w)} />
            <Stat label="Unemployment U" value={d(comp.U)} />
            <Stat label="Monopsony with floor: L" value={d(mono.L)} emphasis />
            <Stat label="Monopsony with floor: w" value={d(mono.w)} />
            <Stat label="Regime" value={mono.regime} />
            <Stat label="Change in monopsony employment L − L_m" value={fixed(m.dL, 2, true)} />
          </StatGrid>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-ink-muted">
              <caption className="sr-only">Surplus with the floor</caption>
              <thead>
                <tr>
                  <th className="pr-3 font-medium text-ink">Surplus with the floor</th>
                  <th className="pr-3 font-medium text-ink">Employers</th>
                  <th className="pr-3 font-medium text-ink">Workers</th>
                  <th className="pr-3 font-medium text-ink">Total</th>
                  <th className="pr-3 font-medium text-ink">Deadweight loss</th>
                </tr>
              </thead>
              <tbody aria-live="polite">
                {(
                  [
                    ['Monopsony', mono],
                    ['Competitive', comp],
                  ] as const
                ).map(([name, o]) => (
                  <tr key={name}>
                    <th className="pr-3 font-medium text-ink">{name}</th>
                    <td className="pr-3">{fixed(o.ES, 2)}</td>
                    <td className="pr-3">{fixed(o.WS, 2)}</td>
                    <td className="pr-3">{fixed(o.total, 2)}</td>
                    <td className="pr-3">{fixed(o.DWL, 2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : null}
      <div aria-live="polite" className="mt-3 space-y-1 text-sm leading-relaxed text-ink-muted">
        {!nt && m.floorAboveA ? <p>No one is hired: the floor is at or above the value of the first worker's marginal product.</p> : null}
        {!nt && !m.floorAboveA && wbar > 0 && m.aboveHarmless ? <p>This floor is above the harmless range: employment is below the unregulated monopsony level.</p> : null}
        {!nt && !m.floorAboveA && wbar > 0 && !m.monoBinds ? <p>The floor does not bind in the monopsony.</p> : null}
        {!nt && !m.floorAboveA && wbar > 0 && !m.compBinds ? <p>The floor does not bind in the competitive market.</p> : null}
      </div>
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch14Visual({ id }: { id: string }) {
  switch (id) {
    case 'f14-1':
      return <F141Fig />
    case 'f14-2':
      return <F142Fig />
    case 'f14-3':
      return <F143Fig />
    case 'f14-4':
      return <F144Fig />
    case 'f14-5':
      return <F145Fig />
    case 'i14-1':
      return <I141Fig />
    default:
      return null
  }
}
