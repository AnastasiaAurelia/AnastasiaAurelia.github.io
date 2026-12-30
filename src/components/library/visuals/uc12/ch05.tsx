import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, niceTicks } from '@/components/long-form/chart-kit'
import { ChartPlot } from '@/components/library/prob-kit'
import { ActionButton, ButtonRow, LegendItem, StrictSliderField, fmt } from '@/components/library/viz-kit'
import { sample } from '../uc11/chart'
import { Arr, Area, ChartMarker, ClipBox, Fig, HRule, Lbl, Lines, Panel, PanelGrid, SBar, Trace, VRule, money, signed } from './shared'
import {
  F52_PRICE,
  F54_CASH,
  I51_DEFAULT_COUPONS,
  I51_DEFAULT_PRICES,
  I51_DEFAULT_Q,
  MORTGAGE_DEFAULTS,
  annuityFactor,
  bisectDecreasing,
  bondValue,
  dynamicPv,
  loanMatchingPayment,
  mortgage,
  permanentCut,
  premiumBond,
  solveMarket,
  streamValue,
  zeroProfit,
  type MortgageParams,
} from './math-ch05'

type Pt = [number, number]
const pc = (v: number | null, d = 3) => (v === null ? '—' : `${fmt(v * 100, d)}%`)

/* ───────────────────────── f5-1 ───────────────────────── */

function F51Fig() {
  const curve = useMemo(() => sample((r) => permanentCut(r / 100), 0, 15, 150), [])
  const shade = useMemo<Pt[]>(() => [...curve, [15, 100], [0, 100]], [curve])
  return (
    <Fig
      id="f5-1"
      number="5.1"
      title="The permanent annual cut that covers a temporary shock is always smaller than the shock."
      note="Each point on the curve is the level cut, forever, with the same present value as 100 a year for 10 years at the real rate shown. The cut is the interest on the present value loss, so it is always a fraction 1 − (1 + r)⁻¹⁰ of the annual shock."
    >
      <ChartPlot
        x={[0, 15]}
        y={[0, 100]}
        xTicks={[0, 2.5, 5, 7.5, 10, 12.5, 15]}
        yTicks={[0, 20, 40, 60, 80, 100]}
        xFormat={(v) => `${v}%`}
        xLabel="real rate r"
        yLabel="permanent cut x (millions a year)"
        label="The permanent annual cut x(r) = 100 (1 − (1 + r)^−10) rising from 0 at r = 0 to 75.28 at r = 15 percent, always below the dashed line at 100. Marked points: 25.59 at r = 3 percent and 38.61 at r = 5 percent. The gap between the curve and 100 is shaded."
        height={(w) => Math.min(400, Math.max(290, w * 0.68))}
      >
        {(c) => (
          <g>
            <Area pts={shade} c={c} series="lib-ink" opacity={0.08} />
            <HRule c={c} y={100} series="muted" />
            <Trace pts={curve} c={c} series="lib-c1" width={3} />
            <ChartMarker c={c} at={[3, permanentCut(0.03)]} series="lib-c2" size={5.5} title="r = 3%: cut 25.59" />
            <ChartMarker c={c} at={[5, permanentCut(0.05)]} series="lib-c3" size={5.5} title="r = 5%: cut 38.61" />
            <Lbl c={c} at={[3, permanentCut(0.03)]} dx={8} dy={20} series="lib-c2" size={11}>r = 3%: cut 25.59</Lbl>
            <Lbl c={c} at={[5, permanentCut(0.05)]} dx={10} dy={14} series="lib-c3" size={11}>r = 5%: cut 38.61</Lbl>
            <Lbl c={c} at={[15, 100]} anchor="end" dx={-4} dy={15} size={11}>the shock, 100 a year for 10 years</Lbl>
            <Lbl c={c} at={[8, 86]} anchor="middle" size={11}>burden pushed onto</Lbl>
            <Lbl c={c} at={[8, 86]} anchor="middle" dy={13} size={11}>the infinite future</Lbl>
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Cut x(r) = 100 (1 − (1 + r)⁻¹⁰): 0 at 0%, 61.45 at 10%, 75.28 at 15%</LegendItem>
        <LegendItem series="lib-c2">r = 3%: cut 25.59</LegendItem>
        <LegendItem series="lib-c3">r = 5%: cut 38.61</LegendItem>
      </ul>
    </Fig>
  )
}

/* ───────────────────────── f5-2 ───────────────────────── */

const Y_PRICE = bisectDecreasing(bondValue, F52_PRICE, -0.5, 1)!
const H_CLIP_Y = (4 + Math.sqrt(52)) / 6 - 1 // 1/(1+y) = (4 + √52)/6 at h = 4 → the curve leaves the top here, y = −0.4648

function F52Fig() {
  const g = useMemo(() => sample((y) => bondValue(y / 100), 0, 12, 120), [])
  const h = useMemo(() => sample((y) => streamValue(y), -0.5, 4, 220), [])
  const yPrice = Y_PRICE * 100
  return (
    <Fig
      id="f5-2"
      number="5.2"
      title="A bond has one yield; the cash flows 1, −4, 3 have two."
      note="Left: the discounted value of the bond's payments falls steadily as the trial rate y rises, so it equals the price 105 at exactly one rate. Right: the net present value of payments 1, −4, 3 is a curve that touches zero at 0% and at 200%, so “the” yield is ambiguous."
    >
      <PanelGrid>
        <Panel title="Positive payments: one yield">
          <ChartPlot
            x={[0, 12]}
            y={[60, 180]}
            xTicks={[0, 2, 4, 6, 8, 10, 12]}
            yTicks={[60, 80, 100, 120, 140, 160, 180]}
            xFormat={(v) => `${v}%`}
            xLabel="trial rate y"
            yLabel="present value"
            label={`Present value of a 10-year bond paying 7 a year and 107 at the end, against the trial rate y from 0 to 12 percent: 170 at 0, 107.36 at 6 percent, 100 at 7 percent, 71.7 at 12 percent. A line at the price 105 crosses it once, at the yield ${fmt(yPrice, 2)} percent.`}
            height={(w) => Math.min(340, Math.max(250, w * 0.8))}
          >
            {(c) => (
              <g>
                <Trace pts={g} c={c} series="lib-c1" width={2.75} />
                <HRule c={c} y={F52_PRICE} series="muted" />
                <VRule c={c} x={yPrice} y0={60} y1={F52_PRICE} series="lib-c3" dashed={false} dotted width={1.5} />
                <ChartMarker c={c} at={[yPrice, F52_PRICE]} series="lib-c3" size={5.5} title="yield 6.31%" />
                <ChartMarker c={c} at={[7, 100]} series="lib-c4" shape="diamond" size={5.5} title="par at coupon rate 7%" />
                <Lbl c={c} at={[yPrice, F52_PRICE]} anchor="end" dx={-10} dy={-10} series="lib-c3" size={11}>yield 6.31%</Lbl>
                <Lbl c={c} at={[7, 100]} dx={10} dy={20} series="lib-c4" size={11}>par at coupon 7%</Lbl>
                <Lbl c={c} at={[12, F52_PRICE]} anchor="end" dx={-4} dy={-6} size={11}>price 105</Lbl>
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Payments 1, −4, 3: two yields">
          <ChartPlot
            x={[-0.5, 4]}
            y={[-1, 4]}
            xTicks={(w) => (w < 380 ? [-0.5, 0, 1, 2, 3, 4] : [-0.5, 0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4])}
            yTicks={[-1, 0, 1, 2, 3, 4]}
            xFormat={(v) => `${fmt(v * 100, 0)}%`}
            xLabel="trial rate y"
            yLabel="net present value"
            label="Net present value h(y) = 1 − 4/(1+y) + 3/(1+y)² of the payments 1, −4, 3 against the trial rate from −50 percent to 400 percent. It starts above the top of the chart near −50 percent, touches zero at 0 percent, dips to a minimum of −1/3 at 50 percent and returns to zero at 200 percent."
            height={(w) => Math.min(340, Math.max(250, w * 0.8))}
          >
            {(c) => (
              <g>
                <ClipBox c={c}>
                  <HRule c={c} y={0} series="muted" dashed={false} width={1.25} />
                  <Trace pts={h} c={c} series="lib-c2" width={2.75} />
                </ClipBox>
                <Arr c={c} from={[H_CLIP_Y, 3.55]} to={[H_CLIP_Y, 4]} series="lib-c2" />
                <ChartMarker c={c} at={[0, 0]} series="lib-c3" size={5.5} title="yield 0%" />
                <ChartMarker c={c} at={[2, 0]} series="lib-c3" size={5.5} title="yield 200%" />
                <Lbl c={c} at={[0, 0]} dx={10} dy={-10} series="lib-c3" size={11}>yield 0%</Lbl>
                <Lbl c={c} at={[2, 0]} anchor="middle" dy={-12} series="lib-c3" size={11}>yield 200%</Lbl>
                <Lbl c={c} at={[0.5, streamValue(0.5)]} anchor="middle" dy={18} size={11}>minimum −1/3</Lbl>
              </g>
            )}
          </ChartPlot>
        </Panel>
      </PanelGrid>
    </Fig>
  )
}

/* ───────────────────────── i5-1 ───────────────────────── */

interface I51State {
  coupons: number[]
  prices: number[]
  q: number
}
const I51_DEFAULT: I51State = { coupons: I51_DEFAULT_COUPONS, prices: I51_DEFAULT_PRICES, q: I51_DEFAULT_Q }

function I51Fig() {
  const [st, setSt] = useState<I51State>(I51_DEFAULT)
  const m = useMemo(() => solveMarket(st.coupons, st.prices), [st.coupons, st.prices])
  const setAt = (key: 'coupons' | 'prices', i: number) => (v: number) => setSt((s) => ({ ...s, [key]: s[key].map((x, k) => (k === i ? v : x)) }))
  const ns = [1, 2, 3, 4, 5]
  const series = (vals: (number | null)[]): Pt[] => vals.map((v, i) => (v === null ? null : ([i + 1, v * 100] as Pt))).filter((p): p is Pt => p !== null)
  const yPts = series(m.y)
  const sPts = m.negativeZero ? [] : series(m.s)
  const fPts = m.negativeZero ? [] : series(m.f)
  const all = [...yPts, ...sPts, ...fPts].map((p) => p[1])
  const lo = Math.min(-2, ...(all.length ? [Math.floor(Math.min(...all) - 1)] : [0]))
  const hi = Math.max(15, ...(all.length ? [Math.ceil(Math.max(...all) + 1)] : [0]))
  const yt = niceTicks(lo, hi, 6)
  const neg = m.f.map((v, i) => (v !== null && v < 0 ? i + 1 : 0)).filter(Boolean)
  const status = m.negativeZero
    ? 'negative zero price: the bond prices admit arbitrage'
    : m.increasing.length
      ? 'zero prices increase with maturity: arbitrage with cash in a drawer (Section 5.4)'
      : 'No arbitrage: zero prices fall with maturity, so every forward rate is positive.'
  const pi3 = m.pi[2]
  const profit = zeroProfit(st.q, pi3)
  return (
    <Fig
      id="i5-1"
      number="5.3"
      kind="Interactive"
      title="Solve the five-bond market for zero prices, spot rates and forward rates."
      note="The table solves M π = P one maturity at a time. The graph shows the newspaper yield, the spot rate and the forward rate for each maturity; edit prices to see how the three curves and any arbitrage warning respond."
    >
      <ChartPlot
        x={[0.7, 5.3]}
        y={[yt[0], yt[yt.length - 1]]}
        xTicks={ns}
        yTicks={yt}
        xFormat={(v) => `${v}`}
        yFormat={(v) => `${fmt(v, 0)}%`}
        xLabel="maturity n (years)"
        yLabel="percent per year"
        label={`Coupon yield, spot rate and forward rate against maturity 1 to 5. Coupon yields ${m.y.map((v) => pc(v)).join(', ')}; spot rates ${m.s.map((v) => pc(v)).join(', ')}; forward rates ${m.f.map((v) => pc(v)).join(', ')}.`}
        height={(w) => Math.min(380, Math.max(270, w * 0.66))}
      >
        {(c) => (
          <g>
            <HRule c={c} y={0} series="muted" dashed={false} width={1} />
            <Trace pts={yPts} c={c} series="lib-c1" width={2.5} />
            <Trace pts={sPts} c={c} series="lib-c2" width={2.5} />
            <Trace pts={fPts} c={c} series="lib-c3" width={2.5} />
            {yPts.map((p) => (
              <ChartMarker key={`y${p[0]}`} c={c} at={p} series="lib-c1" shape="square" size={3.5} />
            ))}
            {sPts.map((p) => (
              <ChartMarker key={`s${p[0]}`} c={c} at={p} series="lib-c2" size={4} />
            ))}
            {fPts.map((p) => (
              <ChartMarker key={`f${p[0]}`} c={c} at={p} series={p[1] < 0 ? 'lib-c4' : 'lib-c3'} shape={p[1] < 0 ? 'cross' : 'diamond'} size={p[1] < 0 ? 6 : 4} />
            ))}
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Coupon yield y_n</LegendItem>
        <LegendItem series="lib-c2">Spot rate s_n</LegendItem>
        <LegendItem series="lib-c3">Forward rate f_(n−1)</LegendItem>
      </ul>
      <p className="mt-3 rounded-sm border border-line-strong px-3 py-2 text-sm text-ink" role="status">
        {status}
        {neg.length ? ` (negative forward rate at maturity ${neg.join(', ')}, marked with a cross)` : ''}
      </p>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[34rem] border-collapse text-sm tabular-nums">
          <caption className="sr-only">Coupon, price, zero price, coupon yield, spot rate and forward rate for each maturity</caption>
          <thead>
            <tr className="border-b border-line-strong text-left text-ink-muted">
              {['n', 'coupon', 'price', 'π_n', 'y_n', 's_n', 'f_(n−1)'].map((h, i) => (
                <th key={h} scope="col" className={`py-1 font-normal ${i === 0 ? 'pr-3' : 'pl-3 text-right'}`}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ns.map((n, i) => (
              <tr key={n} className="border-b border-line">
                <th scope="row" className="py-1 pr-3 text-left font-normal">{n}</th>
                <td className="py-1 pl-3 text-right">{fmt(st.coupons[i], 1)}</td>
                <td className="py-1 pl-3 text-right">{fmt(st.prices[i], 2)}</td>
                <td className="py-1 pl-3 text-right">{fmt(m.pi[i], 6)}</td>
                <td className="py-1 pl-3 text-right">{m.y[i] === null ? 'no yield in [−50%, 100%]' : pc(m.y[i])}</td>
                <td className="py-1 pl-3 text-right">{pc(m.s[i])}</td>
                <td className="py-1 pl-3 text-right">{pc(m.f[i])}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-5">
        <ControlGrid max={3}>
          {ns.map((n, i) => (
            <StrictSliderField key={`c${n}`} name={`Coupon c${n}`} label={`Coupon c_${n} (per 100 face)`} value={st.coupons[i]} min={0} max={20} step={0.1} unit="dollars" onChange={setAt('coupons', i)} format={(v) => fmt(v, 1)} />
          ))}
          {ns.map((n, i) => (
            <StrictSliderField key={`p${n}`} name={`Price P${n}`} label={`Price P_${n} (per 100 face)`} value={st.prices[i]} min={80} max={130} step={0.01} unit="dollars" onChange={setAt('prices', i)} format={(v) => fmt(v, 2)} />
          ))}
          <StrictSliderField name="Zero price q" label="Quoted price q of a 3-year zero (pays 1)" value={st.q} min={0.5} max={1.2} step={0.0001} onChange={(v) => setSt((s) => ({ ...s, q: v }))} format={(v) => fmt(v, 4)} />
        </ControlGrid>
        <div className="mt-4">
          <ResetButton onClick={() => setSt(I51_DEFAULT)} />
        </div>
      </div>
      <div className="mt-5">
        <StatGrid cols={3}>
          {ns.map((n, i) => (
            <Stat key={n} label={`π_${n}`} value={fmt(m.pi[i], 6)} sub={`s ${pc(m.s[i])} · y ${m.y[i] === null ? 'none' : pc(m.y[i])} · f ${pc(m.f[i])}`} />
          ))}
          <Stat
            label="3-year zero at q: profit per 1,000,000"
            value={Number.isFinite(profit) ? (profit >= 0 ? `+${money(profit, 2)}` : money(Math.abs(profit), 2)) : '—'}
            sub={!(pi3 > 0) ? 'no zero price for maturity 3' : profit >= 0 ? 'sell the promise at q, buy it back through the bonds' : 'buy the promise: profit'}
            emphasis
          />
        </StatGrid>
      </div>
    </Fig>
  )
}

/* ───────────────────────── f5-3 ───────────────────────── */

function F53Fig() {
  const m = useMemo(() => solveMarket(I51_DEFAULT_COUPONS, I51_DEFAULT_PRICES), [])
  const yPts = m.y.map((v, i) => [i + 1, v! * 100] as Pt)
  const sPts = m.s.map((v, i) => [i + 1, v! * 100] as Pt)
  const fSeg = m.f.map((v, i) => [[i, v! * 100] as Pt, [i + 1, v! * 100] as Pt])
  return (
    <Fig
      id="f5-3"
      number="5.4"
      title="Forward rates rise much faster than coupon yields and spot rates on an upward-sloping curve."
      note="Each forward rate is the rate fixed today for one year, from date n−1 to date n. The spot rate for maturity n is the geometric average of the forward rates up to n, so a rising average forces the latest forward rate above it."
    >
      <ChartPlot
        x={[0, 5.3]}
        y={[0, 10]}
        xTicks={[1, 2, 3, 4, 5]}
        yTicks={[0, 2, 4, 6, 8, 10]}
        xFormat={(v) => `${v}`}
        yFormat={(v) => `${v}%`}
        xLabel="maturity n (years)"
        yLabel="percent per year"
        label="Coupon yield, spot rate and forward rate for maturities 1 to 5. Coupon yield 0.899, 1.897, 2.894, 3.890, 4.885 percent; spot 0.899, 1.907, 2.935, 3.995, 5.102 percent; forward 0.899, 2.925, 5.022, 7.241, 9.650 percent, each drawn as a flat step over its year. At n = 3 the forward rate 5.02 percent is above the spot rate 2.94 percent."
        height={(w) => Math.min(400, Math.max(290, w * 0.68))}
      >
        {(c) => (
          <g>
            <VRule c={c} x={3} y0={0} y1={10} series="muted" dashed={false} dotted width={1.75} />
            <Trace pts={yPts} c={c} series="lib-c1" width={2.5} dashed />
            <Trace pts={sPts} c={c} series="lib-c2" width={2.5} />
            {fSeg.map((s, i) => (
              <Trace key={i} pts={s} c={c} series="lib-c3" width={3.25} />
            ))}
            {yPts.map((p) => (
              <ChartMarker key={`y${p[0]}`} c={c} at={p} series="lib-c1" shape="square" size={3.5} />
            ))}
            {sPts.map((p) => (
              <ChartMarker key={`s${p[0]}`} c={c} at={p} series="lib-c2" size={4} />
            ))}
            {fSeg.map((s, i) => (
              <ChartMarker key={`f${i}`} c={c} at={s[1]} series="lib-c3" shape="diamond" size={4} />
            ))}
            <Lbl c={c} at={[3, 9]} anchor="end" dx={-8} size={11} bold>f₂ = 5.02% above</Lbl>
            <Lbl c={c} at={[3, 9]} anchor="end" dx={-8} dy={14} size={11} bold>s₃ = 2.94%</Lbl>
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Coupon yield y_n (dashed)</LegendItem>
        <LegendItem series="lib-c2">Spot rate s_n</LegendItem>
        <LegendItem series="lib-c3">Forward rate f_(n−1), flat over the year from n−1 to n</LegendItem>
      </ul>
    </Fig>
  )
}

/* ───────────────────────── f5-4 ───────────────────────── */

function F54Fig() {
  const f = useMemo(() => solveMarket(I51_DEFAULT_COUPONS, I51_DEFAULT_PRICES).f as number[], [])
  const pv = useMemo(() => dynamicPv(F54_CASH, f), [f])
  const solid = pv.slice(0, 5).map((v, t) => [t, v] as Pt)
  const dashed: Pt[] = [[4, pv[4]], [5, 0]]
  return (
    <Fig
      id="f5-4"
      number="5.5"
      title="The dynamic present value of the 5-year bond falls, then rises, as the forward rates climb."
      note="Each point is the value, just after the payment at that date, of the payments still to come. The values are computed from the right: PV₄ = 105/(1 + f₄), PV₃ = (5 + PV₄)/(1 + f₃), and so on back to the market price 100.5 at date 0."
    >
      <ChartPlot
        x={[-0.3, 5.3]}
        y={[0, 110]}
        xTicks={[0, 1, 2, 3, 4, 5]}
        yTicks={[0, 20, 40, 60, 80, 100]}
        xFormat={(v) => `t = ${v}`}
        xLabel="date t"
        yLabel="value"
        label={`Dynamic present value of the 5-year bond after each payment: ${pv.map((v, t) => `PV${t} = ${fmt(v, 2)}`).join(', ')}. The values fall from 100.50 to 93.96 and then rise to 95.76 before dropping to zero after the last payment; they are computed backwards from t = 5.`}
        height={(w) => Math.min(380, Math.max(280, w * 0.62))}
      >
        {(c) => (
          <g>
            <Trace pts={solid} c={c} series="lib-c1" width={2.75} />
            <Trace pts={dashed} c={c} series="lib-c1" width={2.5} dashed />
            {pv.map((v, t) => (
              <g key={t}>
                <ChartMarker c={c} at={[t, v]} series="lib-c1" size={4.5} />
                <Lbl c={c} at={[t, v]} anchor={t === 5 ? 'end' : 'middle'} dx={t === 5 ? -8 : 0} dy={t === 5 ? -8 : -10} size={11}>{fmt(v, 2)}</Lbl>
              </g>
            ))}
            <Arr c={c} from={[4.7, 14]} to={[0.1, 14]} series="muted" />
            <Lbl c={c} at={[2.4, 14]} anchor="middle" dy={-8} size={11}>computed backwards</Lbl>
          </g>
        )}
      </ChartPlot>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[24rem] border-collapse text-sm tabular-nums">
          <caption className="sr-only">Cash flow and forward rate at each date</caption>
          <thead>
            <tr className="border-b border-line-strong text-ink-muted">
              <th scope="col" className="py-1 pr-3 text-left font-normal">date t</th>
              {[0, 1, 2, 3, 4, 5].map((t) => (
                <th key={t} scope="col" className="py-1 pl-3 text-right font-normal">{t}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-line">
              <th scope="row" className="py-1 pr-3 text-left font-normal">cash flow C_t</th>
              <td className="py-1 pl-3 text-right">—</td>
              {F54_CASH.map((v, i) => (
                <td key={i} className="py-1 pl-3 text-right">{v}</td>
              ))}
            </tr>
            <tr className="border-b border-line">
              <th scope="row" className="py-1 pr-3 text-left font-normal">forward f_t</th>
              {f.map((v, i) => (
                <td key={i} className="py-1 pl-3 text-right">{fmt(v * 100, 3)}%</td>
              ))}
              <td className="py-1 pl-3 text-right">—</td>
            </tr>
          </tbody>
        </table>
      </div>
    </Fig>
  )
}

/* ───────────────────────── f5-5 ───────────────────────── */

function F55Fig() {
  const { rows } = useMemo(() => premiumBond(), [])
  return (
    <Fig
      id="f5-5"
      number="5.6"
      title="A premium bond's cash yield looks high, but its fall in value brings the return back to the market rate."
      note="Each bar splits the year's return into the part paid in cash (above zero) and the part lost because the bond is worth less (below zero). The two always add up to 6%, so the premium bond's high cash yield is not an extra return."
    >
      <ChartPlot
        x={[0.4, 4.6]}
        y={[-3, 9]}
        xTicks={[1, 2, 3, 4]}
        yTicks={[-3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9]}
        xFormat={(v) => `year ${v}`}
        yFormat={(v) => `${v}%`}
        yLabel="return on PV at the start of the year"
        label={`Each year's return on a 5-year 8 percent bond at a flat 6 percent forward rate, split into cash and value change: year 1 cash ${fmt(rows[0].cash, 3)} and value ${fmt(rows[0].value, 3)}, year 2 ${fmt(rows[1].cash, 3)} and ${fmt(rows[1].value, 3)}, year 3 ${fmt(rows[2].cash, 3)} and ${fmt(rows[2].value, 3)}, year 4 ${fmt(rows[3].cash, 3)} and ${fmt(rows[3].value, 3)}. Each pair sums to 6 percent.`}
        height={(w) => Math.min(400, Math.max(290, w * 0.68))}
      >
        {(c) => (
          <g>
            <HRule c={c} y={0} series="muted" dashed={false} width={1.25} />
            <HRule c={c} y={6} series="lib-c3" width={2} dashed={false} />
            {rows.map((r) => (
              <g key={r.year}>
                <SBar c={c} x={r.year} w={0.5} to={r.cash} series="lib-c1" title={`year ${r.year}: cash ${fmt(r.cash, 3)}%`} />
                <SBar c={c} x={r.year} w={0.5} to={r.value} series="lib-c2" title={`year ${r.year}: value ${fmt(r.value, 3)}%`} />
                <ChartMarker c={c} at={[r.year, r.total]} series="lib-c3" size={4.5} title={`total ${fmt(r.total, 3)}%`} />
                <Lbl c={c} at={[r.year, r.cash]} anchor="middle" dy={-6} size={11}>{fmt(r.cash, 3)}</Lbl>
                <Lbl c={c} at={[r.year, r.value]} anchor="middle" dy={14} size={11}>{fmt(r.value, 3)}</Lbl>
              </g>
            ))}
            <Lbl c={c} at={[4.6, 6]} anchor="end" dx={-4} dy={-12} series="lib-c3" size={11} bold>total return = market rate 6%</Lbl>
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Cash part: coupon 8 / PV at the start of the year</LegendItem>
        <LegendItem series="lib-c2">Value part: change in PV / PV at the start of the year</LegendItem>
        <LegendItem series="lib-c3">Total return, 6.000 every year</LegendItem>
      </ul>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[22rem] border-collapse text-sm tabular-nums">
          <caption className="sr-only">Value at the start of each year and the split of the return</caption>
          <thead>
            <tr className="border-b border-line-strong text-ink-muted">
              {['year', 'PV at start', 'cash %', 'value %', 'total %'].map((h, i) => (
                <th key={h} scope="col" className={`py-1 font-normal ${i === 0 ? 'pr-3 text-left' : 'pl-3 text-right'}`}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.year} className="border-b border-line">
                <th scope="row" className="py-1 pr-3 text-left font-normal">{r.year}</th>
                <td className="py-1 pl-3 text-right">{fmt(r.pvPrev, 4)}</td>
                <td className="py-1 pl-3 text-right">{fmt(r.cash, 3)}</td>
                <td className="py-1 pl-3 text-right">{fmt(r.value, 3)}</td>
                <td className="py-1 pl-3 text-right">{fmt(r.total, 3)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Fig>
  )
}

/* ───────────────────────── i5-2 ───────────────────────── */

const I52_T_DEFAULT = 5

function I52Fig() {
  const [prm, setPrm] = useState<MortgageParams>(MORTGAGE_DEFAULTS)
  const [pay, setPay] = useState<number | null>(null) // null: follow the loan-matching payment p*
  const [tStar, setTStar] = useState(I52_T_DEFAULT)
  const pStar = loanMatchingPayment(prm)
  const p = pay ?? pStar
  const mg = useMemo(() => mortgage(prm, p), [prm, p])
  const t = Math.min(tStar, prm.N)
  const set = (k: keyof MortgageParams) => (v: number) => setPrm((s) => ({ ...s, [k]: v }))
  const reset = () => {
    setPrm(MORTGAGE_DEFAULTS)
    setPay(null)
    setTStar(I52_T_DEFAULT)
  }
  const bal = useMemo(() => mg.balance.map((b, i) => [i, b] as Pt), [mg])
  const yMax = Math.max(prm.L, mg.B0, 1) * 1.1
  const byt = niceTicks(0, yMax, 5)
  const pMax = Math.max(p, ...mg.interest, 1) * 1.1
  const pt = niceTicks(0, pMax, 4)
  const rate = prm.ratePct / 100
  const sMin = Math.min(1, p)
  const sMax = Math.max(100, p)
  const years = Array.from({ length: prm.N }, (_, i) => i + 1)
  const xTicks = (w: number): number[] => niceTicks(0, prm.N, w < 420 ? 4 : 8).map((v) => Math.round(v))
  return (
    <Fig
      id="i5-2"
      number="5.7"
      kind="Interactive"
      title="Backward induction on a level-payment mortgage: balance, interest and principal year by year."
      note="The balance at each date is the present value of the payments still to come, found by working backwards from zero at the last date. Change the payment away from p* and the balance at date 0 no longer equals the loan."
    >
      {mg.growing ? <p className="mb-3 rounded-sm border border-line-strong px-3 py-2 text-sm text-ink" role="status">payment does not cover the interest: the balance grows</p> : null}
      {mg.mismatch ? <p className="mb-3 rounded-sm border border-line-strong px-3 py-2 text-sm text-ink" role="status">present value of payments is not equal to the loan: the bank would not lend this amount</p> : null}
      <p className="label-mono mb-2 text-ink-muted">Balance B_t (present value of the payments still to come)</p>
      <ChartPlot
        x={[0, prm.N]}
        y={[0, byt[byt.length - 1]]}
        xTicks={xTicks}
        yTicks={byt}
        yFormat={(v) => fmt(v, v % 1 ? 1 : 0)}
        yLabel="balance"
        label={`Balance of the level-payment loan at each date t = 0 to ${prm.N}: B₀ = ${fmt(mg.B0, 4)} falling to 0 at the end, and B_${t} = ${fmt(mg.balance[t], 4)} at the chosen date t = ${t}.`}
        height={(w) => Math.min(300, Math.max(220, w * 0.5))}
      >
        {(c) => (
          <g>
            <HRule c={c} y={prm.L} series="muted" />
            <VRule c={c} x={t} series="muted" dotted dashed={false} />
            <Trace pts={bal} c={c} series={mg.growing ? 'lib-c4' : 'lib-c1'} width={2.75} />
            <ChartMarker c={c} at={[t, mg.balance[t]]} series="lib-c3" size={5} title={`B_${t}`} />
            <Lbl c={c} at={[prm.N, prm.L]} anchor="end" dx={-4} dy={-6} size={11}>loan L = {fmt(prm.L, 0)}</Lbl>
            <Lbl c={c} at={[t, mg.balance[t]]} anchor={t > prm.N * 0.6 ? 'end' : 'start'} dx={t > prm.N * 0.6 ? -10 : 10} dy={-10} series="lib-c3" size={11} bold>{`t* = ${t}: ${fmt(mg.balance[t], 2)}`}</Lbl>
          </g>
        )}
      </ChartPlot>
      <p className="label-mono mb-2 mt-5 text-ink-muted">Interest and principal in each year</p>
      <ChartPlot
        x={[0.4, prm.N + 0.6]}
        y={[0, pt[pt.length - 1]]}
        xTicks={xTicks}
        yTicks={pt}
        yFormat={(v) => fmt(v, v % 1 ? 1 : 0)}
        xLabel="year t"
        yLabel="payment"
        label={`Each year's payment ${fmt(p, 4)} split into interest (rising share early on) and principal repaid, for years 1 to ${prm.N}.`}
        height={(w) => Math.min(260, Math.max(200, w * 0.42))}
      >
        {(c) => (
          <g>
            {years.map((y) => (
              <g key={y}>
                <SBar c={c} x={y} w={0.8} from={0} to={mg.interest[y - 1]} series="lib-c2" title={`year ${y}: interest ${fmt(mg.interest[y - 1], 4)}`} minH={0} />
                <SBar c={c} x={y} w={0.8} from={mg.interest[y - 1]} to={p} series="lib-c3" title={`year ${y}: principal ${fmt(mg.principal[y - 1], 4)}`} minH={0} />
              </g>
            ))}
            {t >= 1 ? <VRule c={c} x={t} series="muted" dotted dashed={false} /> : null}
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Balance B_t</LegendItem>
        <LegendItem series="lib-c2">Interest r B_(t−1)</LegendItem>
        <LegendItem series="lib-c3">Principal repaid p − r B_(t−1)</LegendItem>
      </ul>
      <div className="mt-5">
        <ControlGrid max={2}>
          <StrictSliderField name="Loan L" label="Loan L" value={prm.L} min={10} max={500} step={1} unit="units" onChange={set('L')} format={(v) => fmt(v, 0)} />
          <StrictSliderField name="Rate r" label="Rate r" value={prm.ratePct} min={0} max={15} step={0.1} unit="% per year" onChange={set('ratePct')} format={(v) => fmt(v, 1)} />
          <StrictSliderField name="Term N" label="Term N" value={prm.N} min={1} max={40} step={1} unit="years" onChange={set('N')} format={(v) => fmt(v, 0)} />
          <StrictSliderField name="Payment p" label="Payment p" value={p} min={sMin} max={sMax} step={0.0001} unit="per year" onChange={(v) => setPay(v)} format={(v) => fmt(v, 4)} />
          <StrictSliderField name="Year to leave the mortgage" label="Year to leave the mortgage t*" value={t} min={0} max={prm.N} step={1} unit="years" onChange={setTStar} format={(v) => fmt(v, 0)} />
        </ControlGrid>
        <ButtonRow label="Mortgage actions">
          <ActionButton onClick={() => setPay(null)}>Set payment to p*</ActionButton>
          <ResetButton onClick={reset} />
        </ButtonRow>
      </div>
      <div className="mt-5">
        <StatGrid cols={3}>
          <Stat label="B₀ = p a_N" value={fmt(mg.B0, 4)} emphasis />
          <Stat label={`B_${t} (amount to leave at t* = ${t})`} value={fmt(mg.balance[t], 4)} />
          <Stat label="Loan-matching payment p*" value={fmt(pStar, 4)} />
          <Stat label={t >= 1 ? `Interest in year ${t}` : 'Interest at t* = 0'} value={t >= 1 ? fmt(mg.interest[t - 1], 4) : '—'} sub={t >= 1 ? undefined : 'no payment at date 0'} />
          <Stat label={t >= 1 ? `Principal in year ${t}` : 'Principal at t* = 0'} value={t >= 1 ? fmt(mg.principal[t - 1], 4) : '—'} />
          <Stat label="Gap B₀ − L" value={signed(mg.gap, 4)} />
        </StatGrid>
      </div>
      <Lines>
        <p>With r = {fmt(prm.ratePct, 1)}%: a_{prm.N} = {fmt(annuityFactor(rate, prm.N), 4)}, so p* = L / a_{prm.N} = {fmt(pStar, 4)}.</p>
      </Lines>
    </Fig>
  )
}

export function Ch05Visual({ id }: { id: string }): ReactNode {
  switch (id) {
    case 'f5-1':
      return <F51Fig />
    case 'f5-2':
      return <F52Fig />
    case 'i5-1':
      return <I51Fig />
    case 'f5-3':
      return <F53Fig />
    case 'f5-4':
      return <F54Fig />
    case 'f5-5':
      return <F55Fig />
    case 'i5-2':
      return <I52Fig />
    default:
      return null
  }
}
