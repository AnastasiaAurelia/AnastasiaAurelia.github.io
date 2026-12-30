import { useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid } from '@/components/long-form/chart-kit'
import { ChartPlot, HaloText, type ChartCtx } from '@/components/library/prob-kit'
import { ActionButton, ButtonRow, StrictSliderField } from '@/components/library/viz-kit'
import { money } from '../uc12/shared'
import { SBar } from '../uc11/draw'
import { Area, Arr, ChartMarker, ClipBox, Fig, HRule, Key, Lbl, Reading, Seg, Trace, VRule, narrow, thin, ticks } from './shared'
import { fixed } from './math-ch02'
import { sampleFn } from './math-ch04'
import { niceTicks0 } from './math-ch11'
import {
  F151,
  F152,
  F153,
  F155,
  I151_DEFAULT,
  I152_DEFAULT,
  balanceAxis,
  collegeBreakeven,
  collegeDiff,
  collegePV,
  constrainEarly,
  demandFunds,
  discountedDiff,
  earlyBalance,
  halfValueYears,
  indifferenceCurve,
  irr,
  lateBalance,
  npv,
  pv100,
  savers,
  supplyFunds,
  totalDemandFunds,
  twoPeriod,
  type Pt,
} from './math-ch15'

const fmtN = (v: number) => String(Number(v.toFixed(4)))
const tall = (w: number) => Math.round(Math.min(430, Math.max(280, w * 0.75)))
const sgn = (v: number) => (v > 0.005 ? `+${money(v)}` : money(v))
const kfmt = (v: number) => `${v / 1000}k`

/* ───────────────────────── f15-1 ───────────────────────── */

function F151Fig() {
  return (
    <Fig
      id="f15-1"
      number="15.1"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="The capital market: households' saving meets firms' demand for funds at an interest rate of 4 percent."
      note="The pool of financial capital is filled by household saving (S) and drawn down by firms' investment (D). At 4 percent the two flows match at $80 billion a year; above it savers offer more than firms want, below it firms want more than savers offer. The numbers are an illustrative example."
    >
      <ChartPlot
        x={[0, 200]}
        y={[0, 12]}
        xTicks={(w) => thin(ticks(0, 200, 20), w, 420)}
        yTicks={ticks(0, 12, 1)}
        xLabel="Funds Q (billions of dollars per year)"
        yLabel="Interest rate i (%)"
        height={tall}
        label="Demand for funds Q = 120 − 10i from (120, 0) to (0, 12) and supply of funds Q = 20i from (0, 0) to (200, 10) cross at e = (80, 4): the interest rate is 4 percent and 80 billion dollars a year are lent. At i = 8 demand is 40 and supply 160, an excess of saving of 120, so the rate falls. At i = 2 demand is 100 and supply 40, an excess demand of 60, so the rate rises."
      >
        {(c: ChartCtx) => {
          const short = narrow(c, 460)
          return (
            <g>
              <ClipBox c={c}>
                <Trace pts={[[120, 0], [0, 12]]} c={c} series="lib-c1" width={3} />
                <Trace pts={[[0, 0], [200, 10]]} c={c} series="lib-c2" width={3} />
              </ClipBox>
              <Seg c={c} a={[80, 0]} b={[80, 4]} series="muted" width={1.25} dashed />
              <Seg c={c} a={[0, 4]} b={[80, 4]} series="muted" width={1.25} dashed />
              <Seg c={c} a={[40, 8]} b={[160, 8]} series="lib-c4" width={1.75} dashed />
              <Seg c={c} a={[40, 2]} b={[100, 2]} series="lib-c4" width={1.75} dashed />
              <Arr c={c} from={[8, 7.6]} to={[8, 4.5]} series="lib-c4" width={1.75} />
              <Arr c={c} from={[8, 2.4]} to={[8, 3.5]} series="lib-c4" width={1.75} />
              <ChartMarker c={c} at={F151.eq} series="lib-c4" size={6} />
              <Lbl c={c} at={F151.eq} dx={9} dy={-9} series="lib-c4" bold size={11}>
                {short ? 'e: 4%, 80' : 'e: i* = 4%, K = 80'}
              </Lbl>
              <Lbl c={c} at={[100, 8]} dy={-7} anchor="middle" series="lib-c4" bold size={11}>
                {short ? 'excess saving' : 'excess saving: rate falls'}
              </Lbl>
              <Lbl c={c} at={[70, 2]} dy={16} anchor="middle" series="lib-c4" bold size={11}>
                {short ? 'excess demand' : 'excess demand: rate rises'}
              </Lbl>
              <Lbl c={c} at={[0, 12]} dx={8} dy={14} series="lib-c1" bold size={11}>
                D
              </Lbl>
              <Lbl c={c} at={[200, 10]} dx={-6} dy={14} anchor="end" series="lib-c2" bold size={11}>
                S
              </Lbl>
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: "D: firms' demand for funds (investment), Q = 120 − 10i" },
          { series: 'lib-c2', text: "S: households' saving, Q = 20i" },
          { series: 'lib-c4', text: 'e: i* = 4%, K = 80 (dashed drops to both axes); dashed segments at i = 8 (saving exceeds demand by 120) and i = 2 (demand exceeds saving by 60); arrows point towards 4%' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i15-1 ───────────────────────── */

function I151Fig() {
  const D = I151_DEFAULT
  const [p, setP] = useState({ ...D })
  const [reduced, setReduced] = useState(false)
  const { A, rate, E, H } = p
  const r = savers(p)
  const i = rate / 100
  const years = Array.from({ length: H + 1 }, (_, t) => t)
  const early: Pt[] = years.map((t) => [t, earlyBalance(A, i, E, t)])
  const late: Pt[] = years.map((t) => [t, lateBalance(A, i, E, t)])
  const ax = balanceAxis(Math.max(r.finalEarly, r.finalLate))
  const xt = ticks(0, H, H > 30 ? 5 : 5).filter((t) => t <= H)
  const be = r.breakeven
  const topEarly = r.finalEarly >= r.finalLate
  return (
    <Fig
      id="i15-1"
      number="15.2"
      kind="Interactive"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="The early saver and the late saver: compounding rewards saving early."
      note="Both savers put $2,000 a year into an account earning the same rate; the early saver for the first 10 years only, the late saver for the last 30. The early saver's balance keeps curving upward after she stops because interest is earned on interest. Change the rate to see where contributions stop mattering more than time."
    >
      <ControlGrid>
        <StrictSliderField name="Annual deposit A" label="Annual deposit A" value={A} min={500} max={10000} step={100} unit="$" onChange={(v) => { setReduced(false); setP({ ...p, A: v }) }} format={fmtN} />
        <StrictSliderField name="Interest rate" label="Interest rate" value={rate} min={0} max={12} step={0.1} unit="%" onChange={(v) => { setReduced(false); setP({ ...p, rate: v }) }} format={fmtN} />
        <StrictSliderField name="Early years E" label="Early years E" value={E} min={1} max={H - 1} step={1} unit="years" onChange={(v) => { setReduced(false); setP({ ...p, E: Math.round(v) }) }} format={fmtN} />
        <StrictSliderField
          name="Horizon H"
          label="Horizon H"
          value={H}
          min={20}
          max={50}
          step={1}
          unit="years"
          onChange={(v) => {
            const h = Math.round(v)
            const k = constrainEarly(E, h)
            setReduced(k.reduced)
            setP({ ...p, H: h, E: k.E })
          }}
          format={fmtN}
        />
      </ControlGrid>
      <div className="mt-4">
        <ResetButton
          onClick={() => {
            setReduced(false)
            setP({ ...D })
          }}
        />
      </div>
      {reduced ? (
        <p aria-live="polite" className="mt-3 text-sm leading-relaxed text-ink-muted">
          Early years reduced to keep the late saver in the race.
        </p>
      ) : null}
      <div className="mt-5">
        <ChartPlot
          x={[0, H]}
          y={[0, ax.max]}
          xTicks={(w) => thin(xt, w, 380)}
          yTicks={ax.ticks}
          yFormat={(v) => (v === 0 ? '0' : `${v / 1000}k`)}
          xLabel="Years since starting work (age = 25 + years)"
          yLabel="Balance ($)"
          padBottom={20}
          padRight={20}
          height={(w) => tall(w) + 20}
          label={`Balance of the early saver (deposits in years 1 to ${E}) and the late saver (deposits in years ${E + 1} to ${H}) at ${fmtN(rate)} percent interest, ${money(A, 0)} dollars a year. At year ${H} the early saver has ${money(r.finalEarly)} and the late saver ${money(r.finalLate)}.`}
        >
          {(c: ChartCtx) => {
            const short = narrow(c, 460)
            return (
              <g>
                <rect x={c.sx(0)} y={c.box.b + 22} width={c.sx(E) - c.sx(0)} height={7} style={{ fill: 'var(--lib-c1)', fillOpacity: 0.45 }} />
                <rect x={c.sx(E)} y={c.box.b + 31} width={c.sx(H) - c.sx(E)} height={7} style={{ fill: 'var(--lib-c2)', fillOpacity: 0.45 }} />
                <ClipBox c={c}>
                  <Trace pts={early} c={c} series="lib-c1" width={3} />
                  <Trace pts={late} c={c} series="lib-c2" width={3} />
                </ClipBox>
                <VRule c={c} x={E} series="lib-c4" width={1.5} />
                <ChartMarker c={c} at={[H, r.finalEarly]} series="lib-c1" size={5} />
                <ChartMarker c={c} at={[H, r.finalLate]} series="lib-c2" size={5} />
                <Lbl c={c} at={[E, ax.max]} dx={5} dy={14} series="lib-c4" bold size={11}>
                  {short ? 'stops / starts' : 'early saver stops, late saver starts'}
                </Lbl>
                <Lbl c={c} at={[H, r.finalEarly]} dx={-8} dy={topEarly ? -9 : 17} anchor="end" series="lib-c1" bold size={11}>
                  {money(r.finalEarly, 0)}
                </Lbl>
                <Lbl c={c} at={[H, r.finalLate]} dx={-8} dy={topEarly ? 17 : -9} anchor="end" series="lib-c2" bold size={11}>
                  {money(r.finalLate, 0)}
                </Lbl>
              </g>
            )
          }}
        </ChartPlot>
      </div>
      <Key
        items={[
          { series: 'lib-c1', text: `Early saver: deposits in years 1 to ${E} (upper band under the axis), then none` },
          { series: 'lib-c2', text: `Late saver: deposits in years ${E + 1} to ${H} (lower band under the axis)` },
          { series: 'lib-c4', text: 'Vertical dashed line at t = E; end-of-horizon balances are labelled at t = H' },
        ]}
      />
      <div className="mt-3 overflow-x-auto">
        <table className="w-full text-left text-sm text-ink-muted">
          <caption className="sr-only">Deposits and final balances of the two savers</caption>
          <thead>
            <tr>
              <th className="pr-3 font-medium text-ink">Saver</th>
              <th className="pr-3 font-medium text-ink">Deposit years</th>
              <th className="pr-3 font-medium text-ink">Contributes</th>
              <th className="pr-3 font-medium text-ink">Final balance</th>
            </tr>
          </thead>
          <tbody aria-live="polite">
            <tr>
              <th className="pr-3 font-medium text-ink">Early</th>
              <td className="pr-3">1–{E}</td>
              <td className="pr-3">{money(r.contribEarly)}</td>
              <td className="pr-3">{money(r.finalEarly)}</td>
            </tr>
            <tr>
              <th className="pr-3 font-medium text-ink">Late</th>
              <td className="pr-3">{E + 1}–{H}</td>
              <td className="pr-3">{money(r.contribLate)}</td>
              <td className="pr-3">{money(r.finalLate)}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <StatGrid cols={3}>
        <Stat label="Early saver contributes" value={money(r.contribEarly)} />
        <Stat label="Late saver contributes" value={money(r.contribLate)} />
        <Stat label="Difference (early minus late)" value={money(r.diff)} emphasis />
        <Stat label="Early saver at retirement" value={money(r.finalEarly)} />
        <Stat label="Late saver at retirement" value={money(r.finalLate)} />
        <Stat
          label="Break-even interest rate"
          value={be.rate !== null ? `${fixed(be.rate, 2)}%` : 'none'}
          sub={be.reason === 'early-wins' ? 'early saver wins at every positive rate' : be.reason === 'none-below-50' ? 'none below 50%' : undefined}
        />
      </StatGrid>
      <p aria-live="polite" className="mt-3 text-sm leading-relaxed text-ink-muted">
        {be.reason === 'early-wins'
          ? 'Break-even rate: none (early saver wins at every positive rate)'
          : be.reason === 'none-below-50'
            ? 'Break-even rate: none below 50% (the late saver wins at every rate in that range)'
            : `Break-even rate: ${fixed(be.rate ?? 0, 2)}%`}
      </p>
    </Fig>
  )
}

/* ───────────────────────── f15-2 ───────────────────────── */

function F152Fig() {
  const series = ['lib-c1', 'lib-c2', 'lib-c3'] as const
  return (
    <Fig
      id="f15-2"
      number="15.3"
      title="The present value of $100 falls with delay, and falls faster at higher interest rates."
      note="Each curve shows what $100 received t years from now is worth today. At 2 percent, $100 in thirty years is worth $55.21; at 10 percent it is worth $5.73. The further away a payment, the more its value depends on the interest rate."
    >
      <ChartPlot
        x={[0, 40]}
        y={[0, 100]}
        xTicks={(w) => thin(ticks(0, 40, 5), w, 340)}
        yTicks={ticks(0, 100, 10)}
        xLabel="Years until payment t"
        yLabel="Present value ($)"
        padRight={30}
        height={tall}
        label="Present value of 100 dollars 100/(1+i)^t for i = 2, 5 and 10 percent over 0 to 40 years. At 10 years: 82.03, 61.39 and 38.55. At 30 years: 55.21, 23.14 and 5.73. At 40 years: 45.29, 14.20 and 2.21. The half-value line PV = 50 is crossed at 35.0, 14.2 and 7.3 years."
      >
        {(c: ChartCtx) => {
          const short = narrow(c, 420)
          return (
            <g>
              <ClipBox c={c}>
                {F152.rates.map((i, k) => (
                  <Trace key={i} pts={sampleFn((t) => pv100(i, t), 0, 40, 160)} c={c} series={series[k]} width={3} />
                ))}
              </ClipBox>
              <VRule c={c} x={10} series="lib-c4" width={1.25} />
              <VRule c={c} x={30} series="lib-c4" width={1.25} />
              <HRule c={c} y={50} series="muted" width={1.25} />
              {[10, 30].map((t) =>
                F152.rates.map((i, k) => (
                  <g key={`${t}${k}`}>
                    <ChartMarker c={c} at={[t, pv100(i, t)]} series={series[k]} size={4} />
                    <Lbl c={c} at={[t, pv100(i, t)]} dx={t === 10 ? 7 : 7} dy={t === 30 && k === 0 ? -8 : 4} series={series[k]} bold size={11}>
                      {fixed(pv100(i, t), 2)}
                    </Lbl>
                  </g>
                )),
              )}
              {F152.rates.map((i, k) => (
                <g key={`h${k}`}>
                  <ChartMarker c={c} at={[halfValueYears(i), 50]} shape="ring" series={series[k]} size={4} />
                  <Lbl c={c} at={[halfValueYears(i), 50]} dy={-9} anchor={k === 2 ? 'end' : 'middle'} dx={k === 2 ? -3 : 0} series={series[k]} bold size={11}>
                    {fixed(halfValueYears(i), 1)}
                  </Lbl>
                </g>
              ))}
              <Lbl c={c} at={[40, 50]} dx={-2} dy={-8} anchor="end" series="muted" bold size={11}>
                {short ? '½' : 'half value'}
              </Lbl>
              {F152.rates.map((i, k) => (
                <Lbl key={`e${k}`} c={c} at={[40, pv100(i, 40)]} dx={5} dy={4} series={series[k]} bold size={11}>
                  {`${Math.round(i * 100)}%`}
                </Lbl>
              ))}
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: '2%: PV(10) = 82.03, PV(30) = 55.21, PV(40) = 45.29' },
          { series: 'lib-c2', text: '5%: PV(10) = 61.39, PV(30) = 23.14, PV(40) = 14.20' },
          { series: 'lib-c3', text: '10%: PV(10) = 38.55, PV(30) = 5.73, PV(40) = 2.21' },
          { series: 'lib-c4', text: 'Dashed verticals at t = 10 and 30; hollow dots on the half-value line PV = 50: crossings at 35.0, 14.2 and 7.3 years' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f15-3 ───────────────────────── */

function F153Fig() {
  const rate = irr() * 100
  const pts: Pt[] = Array.from({ length: 201 }, (_, k) => [k / 10, npv(k / 1000)] as Pt)
  const above = [...pts.filter(([x]) => x <= rate), [rate, 0] as Pt]
  const below = [[rate, 0] as Pt, ...pts.filter(([x]) => x >= rate)]
  return (
    <Fig
      id="f15-3"
      number="15.4"
      title="The bakery oven's NPV profile crosses zero at its internal rate of return, about 11.84 percent."
      note="The curve is the oven's net present value at each interest rate: $12,000 now, $3,000 a year for five years, and $2,000 resale. It falls as the interest rate rises because the returns come later than the cost. It crosses zero at the internal rate of return."
    >
      <ChartPlot
        x={[0, 20]}
        y={[-2500, 5500]}
        xTicks={(w) => thin(ticks(0, 20, 2), w, 340)}
        yTicks={ticks(-2000, 5000, 1000)}
        yFormat={(v) => (v < 0 ? `−${Math.abs(v) / 1000}k` : `${v / 1000}k`)}
        xLabel="Interest rate i (%)"
        yLabel="NPV ($)"
        height={tall}
        label="Net present value of the bakery oven against the interest rate from 0 to 20 percent: 5,000 at 0, 2,999.32 at 4, 2,131.61 at 6, 1,339.30 at 8, 614.20 at 10, −50.82 at 12, −662.02 at 14 and −2,224.41 at 20. The curve crosses zero at the internal rate of return, 11.84 percent. Above zero (to the left) invest; below zero (to the right) do not invest."
      >
        {(c: ChartCtx) => {
          const short = narrow(c, 460)
          return (
            <g>
              <Area pts={above.concat([[0, 0]])} c={c} series="lib-c1" opacity={0.3} />
              <Area pts={below.concat([[20, 0]])} c={c} series="lib-c2" opacity={0.3} />
              <ClipBox c={c}>
                <Trace pts={pts} c={c} series="lib-c3" width={3} />
              </ClipBox>
              <HRule c={c} y={0} series="lib-c4" dashed={false} width={1.75} />
              {F153.marks.map((i) => (
                <ChartMarker key={i} c={c} at={[i, npv(i / 100)]} series="lib-c3" size={3.5} />
              ))}
              <ChartMarker c={c} at={[rate, 0]} series="lib-c4" size={6} />
              <Lbl c={c} at={[rate, 0]} dx={8} dy={-9} series="lib-c4" bold size={11}>
                {`IRR = ${fixed(rate, 2)}%`}
              </Lbl>
              <Lbl c={c} at={[6, npv(0.06)]} dx={8} dy={-6} series="lib-c3" bold size={11}>
                {short ? '2,132' : 'NPV = 2,131.61'}
              </Lbl>
              <Lbl c={c} at={[10, npv(0.1)]} dx={8} dy={-6} series="lib-c3" bold size={11}>
                {short ? '614' : '614.20'}
              </Lbl>
              <Lbl c={c} at={[12, npv(0.12)]} dx={8} dy={20} series="lib-c3" bold size={11}>
                {short ? '−51' : '−50.82'}
              </Lbl>
              <Lbl c={c} at={[0.4, 1000]} series="lib-c1" bold size={11}>
                {short ? 'invest' : 'invest (NPV > 0)'}
              </Lbl>
              <Lbl c={c} at={[14.5, -300]} series="lib-c2" bold size={11}>
                {short ? 'no' : 'do not invest'}
              </Lbl>
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c3', text: 'NPV(i) = −12,000 + 3,000 (1 − (1 + i)^−5)/i + 2,000/(1 + i)^5; marked at 0, 4, 6, 8, 10, 12, 14 and 20 percent' },
          { series: 'lib-c4', text: 'Zero line and the internal rate of return, 11.84%' },
          { series: 'lib-c1', text: 'Shaded above zero: invest (NPV > 0)' },
          { series: 'lib-c2', text: 'Shaded below zero: do not invest' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f15-4 ───────────────────────── */

function F154Fig() {
  const p5 = collegePV(0.05)
  const p8 = collegePV(0.08)
  const ts = Array.from({ length: 52 }, (_, t) => t)
  const step = (i: number): Pt[] => ts.flatMap((t) => [[18 + t, discountedDiff(i, t)], [19 + t, discountedDiff(i, t)]] as Pt[])
  return (
    <Fig
      id="f15-4"
      number="15.5"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="College as an investment: large early costs, long but distant benefits."
      note="Bars show how much more (or less) the college path earns each year in this simplified example: $30,000 less for four years (tuition plus forgone earnings), then $10,000 more for 48 years. The lines show what each year's difference is worth today at 5 and 8 percent. Early costs barely shrink; distant benefits shrink a lot."
    >
      <ChartPlot
        x={[18, 70]}
        y={[-32000, 12000]}
        xTicks={(w) => thin(ticks(18, 70, 4), w, 400)}
        yTicks={ticks(-32000, 12000, 4000)}
        yFormat={(v) => (v < 0 ? `−${Math.abs(v) / 1000}k` : kfmt(v))}
        xLabel="Age"
        yLabel="Yearly difference ($)"
        height={tall}
        label="Yearly difference in net income, college path minus high-school path, from age 18 to 69: minus 30,000 for ages 18 to 21 and plus 10,000 for ages 22 to 69 (light bars). Two step lines show the same differences discounted to today at 5 percent and 8 percent. At age 40 the discounted benefit is 3,418.50 at 5 percent and 1,839.41 at 8 percent."
      >
        {(c: ChartCtx) => (
          <g>
            {ts.map((t) => (
              <SBar key={t} c={c} x={18.5 + t} w={0.9} to={collegeDiff(t)} series="muted" opacity={0.3} />
            ))}
            <ClipBox c={c}>
              <Trace pts={step(0.05)} c={c} series="lib-c1" width={2.5} />
              <Trace pts={step(0.08)} c={c} series="lib-c2" width={2.5} />
            </ClipBox>
            <HRule c={c} y={0} series="lib-c4" dashed={false} width={1.5} />
            <Lbl c={c} at={[19, -15000]} series="muted" bold size={11}>
              Cost
            </Lbl>
            <Lbl c={c} at={[44, 5000]} anchor="middle" series="muted" bold size={11}>
              Benefit
            </Lbl>
            <Lbl c={c} at={[40, discountedDiff(0.05, 22)]} dx={0} dy={-8} anchor="middle" series="lib-c1" bold size={11}>
              {fixed(discountedDiff(0.05, 22), 2)}
            </Lbl>
            <Lbl c={c} at={[40, discountedDiff(0.08, 22)]} dx={0} dy={-8} anchor="middle" series="lib-c2" bold size={11}>
              {fixed(discountedDiff(0.08, 22), 2)}
            </Lbl>
          </g>
        )}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-ink', text: 'Light bars: undiscounted yearly difference (−30,000 at ages 18–21, +10,000 at ages 22–69)' },
          { series: 'lib-c1', text: 'Discounted at 5%' },
          { series: 'lib-c2', text: 'Discounted at 8%' },
          { series: 'lib-c4', text: 'Zero line' },
        ]}
      />
      <div className="mt-3 overflow-x-auto">
        <table className="w-full text-left text-sm text-ink-muted">
          <caption className="sr-only">Present values of costs and benefits of college</caption>
          <thead>
            <tr>
              <th className="pr-3 font-medium text-ink">Rate</th>
              <th className="pr-3 font-medium text-ink">PV costs</th>
              <th className="pr-3 font-medium text-ink">PV benefits</th>
              <th className="pr-3 font-medium text-ink">NPV</th>
            </tr>
          </thead>
          <tbody>
            {(
              [
                ['i = 5%', p5],
                ['i = 8%', p8],
              ] as const
            ).map(([name, v]) => (
              <tr key={name}>
                <th className="pr-3 font-medium text-ink">{name}</th>
                <td className="pr-3">{money(v.costs)}</td>
                <td className="pr-3">{money(v.benefits)}</td>
                <td className="pr-3">{money(v.npv)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-1 text-sm text-ink-muted">Break-even rate {fixed(collegeBreakeven(), 2)}%.</p>
      </div>
      <Reading items={['At age 40 (t = 22) a $10,000 benefit is worth 3,418.50 at 5% and 1,839.41 at 8%.']} />
    </Fig>
  )
}

/* ───────────────────────── i15-2 ───────────────────────── */

function I152Fig() {
  const D = I152_DEFAULT
  const [p, setP] = useState({ ...D })
  const r = twoPeriod(p)
  const none = r.noIncome
  const i0 = p.i0 / 100
  const i1 = p.i1 / 100
  const xMax = none ? 1 : 1.05 * Math.max(r.W0, r.W1)
  const yMax = none ? 1 : 1.05 * Math.max((1 + i0) * r.W0, (1 + i1) * r.W1)
  const xTk = niceTicks0(xMax, 6)
  const yTk = niceTicks0(yMax, 6)
  const curveA = none ? [] : indifferenceCurve(r.A.c1, r.A.c2, p.sigma, xMax / 200, xMax)
  const curveB = none ? [] : indifferenceCurve(r.B.c1, r.B.c2, p.sigma, xMax / 200, xMax)
  const set = (patch: Partial<typeof D>) => setP((q) => ({ ...q, ...patch }))
  const borrower = r.status === 'borrower'
  const verdict =
    r.equalRates
      ? 'Rates equal: no change.'
      : borrower
        ? p.i1 > p.i0
          ? 'borrower: both effects reduce c1'
          : 'borrower: both effects raise c1'
        : r.verdict === 'substitution'
          ? 'substitution effect dominates: saving rises'
          : r.verdict === 'income'
            ? 'income effect dominates: saving falls'
            : 'effects cancel: saving unchanged'
  return (
    <Fig
      id="i15-2"
      number="15.6"
      kind="Interactive"
      evidence="FORMAL MODEL"
      title="A higher interest rate: substitution and income effects on saving."
      note="Lines are budget constraints before (c1) and after (c2) the interest rate rises, pivoting around the endowment point. A is the original choice, B the new one, and C the choice the consumer would make at the new rate if compensated to stay on the original indifference curve. A to C is the substitution effect, C to B the income effect."
    >
      <ControlGrid>
        <StrictSliderField name="Income now y1" label="Income now y1" value={p.y1} min={0} max={100000} step={1000} unit="$" onChange={(v) => set({ y1: v })} format={fmtN} />
        <StrictSliderField name="Income next period y2" label="Income next period y2" value={p.y2} min={0} max={100000} step={1000} unit="$" onChange={(v) => set({ y2: v })} format={fmtN} />
        <StrictSliderField name="Base rate i0" label="Base rate i0" value={p.i0} min={0} max={30} step={0.5} unit="%" onChange={(v) => set({ i0: v })} format={fmtN} />
        <StrictSliderField name="New rate i1" label="New rate i1" value={p.i1} min={0} max={30} step={0.5} unit="%" onChange={(v) => set({ i1: v })} format={fmtN} />
        <StrictSliderField name="Elasticity of intertemporal substitution sigma" label="Elasticity of intertemporal substitution σ" value={p.sigma} min={0.2} max={3} step={0.05} unit="" onChange={(v) => set({ sigma: v })} format={fmtN} />
      </ControlGrid>
      <ButtonRow label="Presets">
        <ActionButton onClick={() => set({ sigma: 2 })}>substitution dominates</ActionButton>
        <ActionButton onClick={() => set({ sigma: 0.5 })}>income dominates</ActionButton>
        <ResetButton onClick={() => setP({ ...D })} />
      </ButtonRow>
      {none ? (
        <p aria-live="polite" className="mt-4 text-sm leading-relaxed text-ink">
          No income: nothing to allocate.
        </p>
      ) : null}
      <div className="mt-5">
        <ChartPlot
          x={[0, xMax]}
          y={[0, yMax]}
          xTicks={(w) => thin(xTk, w, 420)}
          yTicks={yTk}
          yFormat={(v) => (v === 0 ? '0' : `${v / 1000}k`)}
          xFormat={(v) => (v === 0 ? '0' : `${v / 1000}k`)}
          xLabel="Consumption now c1 ($)"
          yLabel="Consumption next period c2 ($)"
          height={tall}
          label={
            none
              ? 'Budget lines and indifference curves: no income, so nothing is drawn.'
              : `Budget lines at ${fmtN(p.i0)} percent and ${fmtN(p.i1)} percent through the endowment (${money(p.y1, 0)}, ${money(p.y2, 0)}). Original bundle A (${money(r.A.c1)}, ${money(r.A.c2)}), new bundle B (${money(r.B.c1)}, ${money(r.B.c2)}), compensated bundle C (${money(r.C.c1)}, ${money(r.C.c2)}). Substitution effect on c1 ${sgn(r.substitution)}; income effect ${sgn(r.income)}.`
          }
        >
          {(c: ChartCtx) => {
            if (none) return <g />
            const short = narrow(c, 440)
            const ay = yMax * 0.04
            const by = yMax * 0.09
            return (
              <g>
                <ClipBox c={c}>
                  <Trace pts={curveA} c={c} series="lib-c1" width={1.5} />
                  <Trace pts={curveB} c={c} series="lib-c2" width={1.5} />
                  <Trace pts={[[0, (1 + i0) * r.W0], [r.W0, 0]]} c={c} series="lib-c1" width={3} />
                  <Trace pts={[[0, (1 + i1) * r.W1], [r.W1, 0]]} c={c} series="lib-c2" width={3} />
                  <Trace
                    pts={[[0, r.C.c2 + (1 + i1) * r.C.c1], [r.C.c1 + r.C.c2 / (1 + i1), 0]]}
                    c={c}
                    series="lib-c3"
                    width={2}
                    dashed
                  />
                </ClipBox>
                <ChartMarker c={c} at={[p.y1, p.y2]} shape="diamond" series="lib-c4" size={5} />
                <ChartMarker c={c} at={[r.A.c1, r.A.c2]} series="lib-c1" size={5.5} />
                <ChartMarker c={c} at={[r.B.c1, r.B.c2]} series="lib-c2" size={5.5} />
                <ChartMarker c={c} at={[r.C.c1, r.C.c2]} series="lib-c3" size={5.5} />
                <Lbl c={c} at={[p.y1, p.y2]} dx={8} dy={-8} series="lib-c4" bold size={11}>
                  {short ? 'E' : 'endowment'}
                </Lbl>
                <Lbl c={c} at={[r.A.c1, r.A.c2]} dx={-8} dy={-8} anchor="end" series="lib-c1" bold size={11}>
                  A
                </Lbl>
                <Lbl c={c} at={[r.B.c1, r.B.c2]} dx={8} dy={-8} series="lib-c2" bold size={11}>
                  B
                </Lbl>
                <Lbl c={c} at={[r.C.c1, r.C.c2]} dx={-8} dy={16} anchor="end" series="lib-c3" bold size={11}>
                  C
                </Lbl>
                <Arr c={c} from={[r.A.c1, ay]} to={[r.C.c1, ay]} series="lib-c3" width={2} />
                <Arr c={c} from={[r.C.c1, by]} to={[r.B.c1, by]} series="lib-c4" width={2} />
                <Lbl c={c} at={[Math.min(r.A.c1, r.C.c1), ay]} dx={-4} dy={-4} anchor="end" series="lib-c3" bold size={11}>
                  {short ? 'subst.' : 'substitution effect'}
                </Lbl>
                <Lbl c={c} at={[Math.max(r.C.c1, r.B.c1), by]} dx={5} dy={-3} series="lib-c4" bold size={11}>
                  {short ? 'income' : 'income effect'}
                </Lbl>
              </g>
            )
          }}
        </ChartPlot>
      </div>
      <Key
        items={[
          { series: 'lib-c1', text: 'Original budget line, indifference curve through A' },
          { series: 'lib-c2', text: 'New budget line, indifference curve through B' },
          { series: 'lib-c3', text: 'Compensated budget line (dashed, parallel to the new one) through C; arrow A to C along the c1 axis: substitution effect' },
          { series: 'lib-c4', text: 'Endowment (diamond); arrow C to B along the c1 axis: income effect' },
        ]}
      />
      {!none ? (
        <StatGrid cols={3}>
          <Stat label="W at base rate" value={money(r.W0)} />
          <Stat label="W at new rate" value={money(r.W1)} />
          <Stat label="Compensated c1" value={money(r.C.c1)} />
          <Stat label="c1, c2, saving at base rate" value={`${money(r.A.c1)}, ${money(r.A.c2)}, ${money(r.A.saving)}`} />
          <Stat label="c1, c2, saving at new rate" value={`${money(r.B.c1)}, ${money(r.B.c2)}, ${money(r.B.saving)}`} />
          <Stat label="Substitution effect on c1" value={sgn(r.substitution)} />
          <Stat label="Income effect on c1" value={sgn(r.income)} />
          <Stat label="Change in saving" value={money(r.dSaving)} emphasis />
          <Stat label="Status" value={r.status} />
        </StatGrid>
      ) : null}
      {!none ? (
        <p aria-live="polite" className="mt-3 text-sm leading-relaxed text-ink-muted">
          {verdict}
        </p>
      ) : null}
    </Fig>
  )
}

/* ───────────────────────── f15-5 ───────────────────────── */

function F155Fig() {
  return (
    <Fig
      id="f15-5"
      number="15.7"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="Government borrowing raises the interest rate and crowds out private investment."
      note="The government's borrowing shifts total demand for loanable funds to the right by $15 billion. The interest rate rises from 4 to 4.5 percent; households save $10 billion more, and private investment falls by $5 billion. Illustrative linear example."
    >
      <ChartPlot
        x={[0, 200]}
        y={[0, 14]}
        xTicks={(w) => thin(ticks(0, 200, 20), w, 420)}
        yTicks={ticks(0, 14, 1)}
        xLabel="Funds Q (billions of dollars per year)"
        yLabel="Interest rate i (%)"
        padBottom={20}
        height={(w) => tall(w) + 20}
        label="Supply Q = 20i, private demand Q = 120 − 10i and total demand with government borrowing G = 15, Q = 135 − 10i. The original equilibrium E0 = (80, 4) moves to E1 = (90, 4.5). Private investment at the new rate is F = (75, 4.5). Government borrowing 15 spans 75 to 90; crowded-out investment is 5 (75 to 80) and extra saving is 10 (80 to 90)."
      >
        {(c: ChartCtx) => {
          const short = narrow(c, 460)
          const by = c.box.b + 24
          const x = (v: number) => c.sx(v)
          const bracket = (a: number, b: number, y: number, series: string) => (
            <g>
              <line x1={x(a)} x2={x(b)} y1={y} y2={y} strokeWidth={2} style={{ stroke: series }} />
              <line x1={x(a)} x2={x(a)} y1={y - 4} y2={y + 4} strokeWidth={2} style={{ stroke: series }} />
              <line x1={x(b)} x2={x(b)} y1={y - 4} y2={y + 4} strokeWidth={2} style={{ stroke: series }} />
            </g>
          )
          return (
            <g>
              <ClipBox c={c}>
                <Trace pts={[[0, 0], [200, 10]]} c={c} series="lib-c2" width={3} />
                <Trace pts={[[120, 0], [0, 12]]} c={c} series="lib-c1" width={3} />
                <Trace pts={[[135, 0], [0, 13.5]]} c={c} series="lib-c3" width={3} dashed />
              </ClipBox>
              <Seg c={c} a={[0, 4.5]} b={[90, 4.5]} series="muted" width={1.25} dashed />
              <Seg c={c} a={[80, 0]} b={[80, 4]} series="muted" width={1.25} dashed />
              <Seg c={c} a={[0, 4]} b={[80, 4]} series="muted" width={1.25} dashed />
              <Seg c={c} a={[90, 0]} b={[90, 4.5]} series="muted" width={1.25} dashed />
              <Seg c={c} a={[75, 0]} b={[75, 4.5]} series="muted" width={1.25} dashed />
              <ChartMarker c={c} at={F155.E0} series="lib-c4" size={5.5} />
              <ChartMarker c={c} at={F155.E1} series="lib-c4" size={5.5} />
              <ChartMarker c={c} at={F155.F} series="lib-c1" size={5} />
              {bracket(75, 90, by + 14, 'var(--color-ink-muted)')}
              {bracket(75, 80, by, 'var(--lib-c1)')}
              {bracket(80, 90, by, 'var(--lib-c2)')}
              <HaloText x={x(75) - 6} y={by + 4} anchor="end" series="lib-c1" size={11} bold>
                {short ? '5' : 'crowded out 5'}
              </HaloText>
              <HaloText x={x(90) + 6} y={by + 4} series="lib-c2" size={11} bold>
                {short ? '10' : 'extra saving 10'}
              </HaloText>
              <HaloText x={x(90) + 6} y={by + 18} series="muted" size={11} bold>
                {short ? '15' : 'government borrowing 15'}
              </HaloText>
              <Lbl c={c} at={F155.E0} dx={-9} dy={14} anchor="end" series="lib-c4" bold size={11}>
                E0
              </Lbl>
              <Lbl c={c} at={F155.E1} dx={9} dy={-6} series="lib-c4" bold size={11}>
                E1
              </Lbl>
              <Lbl c={c} at={F155.F} dx={-9} dy={-8} anchor="end" series="lib-c1" bold size={11}>
                F
              </Lbl>
              <Lbl c={c} at={[0, 4.5]} dx={4} dy={-6} series="muted" bold size={11}>
                4.5
              </Lbl>
              <Lbl c={c} at={[170, 8.5]} dx={0} dy={0} series="lib-c2" bold size={11}>
                S
              </Lbl>
              <Lbl c={c} at={[10, 11]} dx={4} dy={0} series="lib-c1" bold size={11}>
                D
              </Lbl>
              <Lbl c={c} at={[10, 12.3]} dx={10} dy={-4} series="lib-c3" bold size={11}>
                {short ? 'D + G' : 'D + G (G = 15)'}
              </Lbl>
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c2', text: 'Supply Q = 20i' },
          { series: 'lib-c1', text: 'Private demand D: Q = 120 − 10i; F = (75, 4.5): private investment at the new rate' },
          { series: 'lib-c3', text: 'Total demand D + G with G = 15: Q = 135 − 10i (dashed)' },
          { series: 'lib-c4', text: 'E0 = (80, 4) and E1 = (90, 4.5). Brackets under the axis: crowded-out investment 5 (75 to 80), extra saving 10 (80 to 90), government borrowing 15 (75 to 90)' },
        ]}
      />
      <Reading items={[`Check: demand at 4.5 percent is ${demandFunds(4.5)}, total demand ${totalDemandFunds(4.5)}, supply ${supplyFunds(4.5)}.`]} />
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch15Visual({ id }: { id: string }) {
  switch (id) {
    case 'f15-1':
      return <F151Fig />
    case 'i15-1':
      return <I151Fig />
    case 'f15-2':
      return <F152Fig />
    case 'f15-3':
      return <F153Fig />
    case 'f15-4':
      return <F154Fig />
    case 'i15-2':
      return <I152Fig />
    case 'f15-5':
      return <F155Fig />
    default:
      return null
  }
}
