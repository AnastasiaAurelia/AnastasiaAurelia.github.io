import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid } from '@/components/long-form/chart-kit'
import { InlineMath } from '@/components/portable-text/math'
import { Arrow, Dot, LegendItem, Plane, PlaneText, PolyLine, Ring, Segment, StrictSliderField, WidthBox, fmt, type Vec2 } from '@/components/library/viz-kit'
import { Curve, HLine, TickGrid } from '@/components/library/plot-kit'
import { Fig, Lines, MarkerSwatch, PlaneMarker, signed } from './shared'
import {
  COUPONS,
  CURVE_MATURITIES,
  CURVE_SHAPES,
  analyzeShock,
  annualStaircase,
  balanceAnnual,
  balanceContinuous,
  balanceMonthly,
  bondPrice,
  cashFlows,
  monthlyPoints,
  shockCurves,
} from './math-ch01'

const COUPON_SERIES = ['lib-c1', 'lib-c2', 'lib-c3', 'lib-c4'] as const

/* ───────────────────────── f1-1 ───────────────────────── */

function F11() {
  const annual = useMemo(() => annualStaircase(30), [])
  const monthly = useMemo(() => monthlyPoints(30), [])
  const continuous = useMemo<Vec2[]>(() => Array.from({ length: 301 }, (_, i) => [i / 10, balanceContinuous(i / 10)]), [])
  const end = { a: balanceAnnual(30), m: balanceMonthly(30), c: balanceContinuous(30) }
  return (
    <Fig
      id="f1-1"
      number="1.1"
      title="The same 6% nominal rate grows money faster the more often it is compounded, but only up to a limit."
      note="The vertical axis shows what 1 dollar becomes after t years at a nominal 6% per year. More frequent crediting gives a higher balance, but the gain shrinks quickly; continuous compounding is the limit e^(rt) of (1 + r/m)^(mt) as m → ∞."
    >
      <Plane x={[0, 30]} y={[1, 6.2]} equal={false} tickStep={[5, 1]} axisLabels={['time t (years)', 'balance of 1 dollar']} label="Balance of one dollar over 30 years at a nominal 6 percent per year: annual compounding as a staircase, monthly compounding as a smooth line and continuous compounding dashed; at 30 years the balances are 5.7435, 6.0226 and 6.0496">
        <Curve pts={annual} series="lib-c1" width={2.25} />
        <Curve pts={monthly} series="lib-c2" width={2.25} />
        <Curve pts={continuous} series="lib-c3" width={2} dashed />
        <PlaneText at={[30, end.c]} anchor="end" series="lib-c3" offset={[-6, -12]}>{`continuous ${fmt(end.c, 4)}`}</PlaneText>
        <PlaneText at={[30, end.m]} anchor="end" series="lib-c2" offset={[-6, 18]}>{`monthly ${fmt(end.m, 4)}`}</PlaneText>
        <PlaneText at={[30, end.a]} anchor="end" series="lib-c1" offset={[-6, 30]}>{`annual ${fmt(end.a, 4)}`}</PlaneText>
      </Plane>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Annual compounding, (1.06)^t at year ends (staircase)</LegendItem>
        <LegendItem series="lib-c2">Monthly compounding, (1 + 0.06/12)^(12t)</LegendItem>
        <LegendItem series="lib-c3">Continuous compounding, e^(0.06t) (dashed)</LegendItem>
      </ul>
    </Fig>
  )
}

/* ───────────────────────── f1-2 ───────────────────────── */

const CF_TOP = 112
const CF_PV_BASE = -78

function F12() {
  const cf = useMemo(() => cashFlows(100, 5, 10, 0.05), [])
  return (
    <Fig
      id="f1-2"
      number="1.2"
      title="A 10-year 5% coupon bond is a stream of ten coupons and a final notional, each discounted separately."
      note="Tall arrows are the promised payments; short arrows are what each is worth today when discounted at 5% a year. The price paid at time 0 equals the total of the short arrows."
    >
      <WidthBox>
        {(width) => (
          <>
            <Plane bare equal={false} x={[-0.9, 10.9]} y={[-112, CF_TOP + 8]} aspect={width < 420 ? 0.9 : 0.55} maxHeight={430} label="Cash-flow timeline of a 10-year bond with notional 100 and 5 percent annual coupon: upward arrows of height 5 at years 1 to 9 and 105 at year 10, below them present-value arrows of 4.76, 4.54, 4.32, 4.11, 3.92, 3.73, 3.55, 3.38, 3.22 and 64.46, and a downward arrow at time 0 labelled pay P equals 100">
              <Segment a={[-0.6, 0]} b={[10.6, 0]} className="stroke-ink-muted" width={1.25} />
              <Segment a={[-0.6, CF_PV_BASE]} b={[10.6, CF_PV_BASE]} className="stroke-ink-muted" width={1.25} />
              {Array.from({ length: 11 }, (_, t) => (
                <PlaneText key={`t${t}`} at={[t, 0]} anchor="middle" offset={[0, 15]}>{String(t)}</PlaneText>
              ))}
              <PlaneText at={[10.9, 0]} anchor="end" offset={[0, -6]} className="fill-ink-muted text-[12px] italic">time t (years)</PlaneText>
              <PlaneText at={[-0.9, CF_TOP]} offset={[4, 0]}>{width < 300 ? 'payments' : 'promised payments'}</PlaneText>
              <PlaneText at={[-0.9, CF_PV_BASE + 50]} offset={[4, 0]}>{width < 300 ? 'present values' : 'present values at 5%'}</PlaneText>
              <Arrow from={[0, 0]} to={[0, -100]} series="lib-ink" width={2.5} />
              <PlaneText at={[0, -100]} offset={[8, -2]}>pay P = 100</PlaneText>
              {cf.rows.map((r) => (
                <g key={r.t}>
                  <Arrow from={[r.t, 0]} to={[r.t, r.cash]} series="lib-c1" width={r.t === 10 ? 3 : 2.5} />
                  <Arrow from={[r.t, CF_PV_BASE]} to={[r.t, CF_PV_BASE + r.pv]} series="lib-c2" width={r.t === 10 ? 3 : 2.5} />
                  <PlaneText at={[r.t, CF_PV_BASE]} anchor="middle" offset={[0, 15]}>{fmt(r.pv, 2)}</PlaneText>
                </g>
              ))}
              <Segment a={[10.35, 0]} b={[10.35, 105]} className="stroke-ink" width={1.25} />
              <Segment a={[10.25, 0]} b={[10.35, 0]} className="stroke-ink" width={1.25} />
              <Segment a={[10.25, 5]} b={[10.45, 5]} className="stroke-ink" width={1.25} />
              <Segment a={[10.25, 105]} b={[10.35, 105]} className="stroke-ink" width={1.25} />
              <PlaneText at={[9.9, 105]} anchor="end" offset={[0, -3]}>{width < 300 ? '5 + 100' : 'coupon 5 + notional 100'}</PlaneText>
            </Plane>
            <Lines>
              {width < 300 ? <p>The bracket at year 10 is the last coupon 5 plus the notional 100. The upper payments are the promised ones; present values are discounted at 5%.</p> : null}
              <p>
                <InlineMath latex="P = \sum_{t=1}^{10} \mathrm{PV}_t = " /> {fmt(cf.price, 4)}
                {' '}({fmt(cf.couponPv, 4)} from the ten coupons, {fmt(cf.notionalPv, 4)} from the notional).
              </p>
            </Lines>
          </>
        )}
      </WidthBox>
    </Fig>
  )
}

/* ───────────────────────── f1-3 ───────────────────────── */

function F13() {
  const curves = useMemo(
    () =>
      COUPONS.map((C) => {
        const pts: Vec2[] = Array.from({ length: 241 }, (_, i) => {
          const y = (12 * i) / 240
          return [y, bondPrice(C, 10, y / 100)]
        })
        return { C, pts }
      }),
    [],
  )
  return (
    <Fig
      id="f1-3"
      number="1.3"
      title="Bond prices fall as yields rise, the curves bend, and a higher coupon lifts the whole curve."
      note="Each curve is the price of a 10-year bond with the stated annual coupon per 100 of notional, as a function of the discount yield. The crossing of the dotted line at 100 marks the yield equal to the coupon rate, where the bond trades at par."
    >
      <Plane x={[0, 12]} y={[0, 200]} equal={false} tickStep={[2, 25]} axisLabels={['yield y (%)', 'price per 100']} label="Prices of 10-year bonds with annual coupons 0, 3, 6 and 9 per 100 as a function of the yield from 0 to 12 percent: decreasing convex curves, higher for higher coupons, crossing the par line at 100 where the yield equals the coupon rate">
        <HLine y={100} dotted />
        {curves.map(({ C, pts }, i) => (
          <Curve key={C} pts={pts} series={COUPON_SERIES[i]} width={2.25} />
        ))}
        {COUPONS.filter((C) => C > 0).map((C, i) => (
          <Ring key={C} at={[C, 100]} series={COUPON_SERIES[i + 1]} r={5.5} />
        ))}
        <PlaneText at={[3, 100]} anchor="start" offset={[10, -22]}>yield = coupon rate</PlaneText>
      </Plane>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
        {COUPONS.map((C, i) => (
          <LegendItem key={C} series={COUPON_SERIES[i]}>{`coupon ${C}`}</LegendItem>
        ))}
        <li className="flex items-baseline gap-2">
          <svg width="16" height="16" viewBox="-8 -8 16 16" aria-hidden="true" className="inline-block shrink-0 align-middle">
            <circle r={5} className="fill-paper stroke-ink" strokeWidth={2} />
          </svg>
          <span>par: yield = coupon rate (price 100)</span>
        </li>
      </ul>
    </Fig>
  )
}

/* ───────────────────────── f1-4 ───────────────────────── */

function F14() {
  const rows = [
    { key: 'rising', label: 'rising', series: 'lib-c1', shape: 'circle', dy: -4 },
    { key: 'inverted', label: 'inverted', series: 'lib-c3', shape: 'triangle', dy: 12 },
    { key: 'flat', label: 'flat', series: 'lib-c2', shape: 'square', dy: 5 },
  ] as const
  const xTicks = [0, ...CURVE_MATURITIES].filter((m) => m > 0).map((m) => ({ v: m, label: String(m) }))
  const yTicks = [0, 1, 2, 3, 4, 5, 6].map((v) => ({ v, label: String(v) }))
  return (
    <Fig
      id="f1-4"
      number="1.4"
      evidence="SYNTHESIS"
      title="Three stylised yield curves: rising, flat and inverted."
      note="Each point is the yield of a bond of the given maturity. The lecture's slide shows real US Treasury curves for several dates; this figure only shows the three shapes discussed in the text."
    >
      <Plane bare equal={false} x={[-1.5, 40]} y={[0, 6]} aspect={0.6} label="Three illustrative yield curves against maturity at 1, 2, 5, 10 and 30 years: rising from 2.0 to 4.2 percent, flat at 3.5 percent, and inverted from 5.2 down to 4.0 percent">
        <TickGrid xTicks={xTicks} yTicks={yTicks} xLabel="maturity (years)" yLabel="yield (%)" />
        {rows.map((r) => {
          const ys = CURVE_SHAPES[r.key]
          const pts: Vec2[] = CURVE_MATURITIES.map((m, i) => [m, ys[i]])
          return (
            <g key={r.key}>
              <PolyLine pts={pts} series={r.series} width={2.25} />
              {pts.map((p) => (
                <PlaneMarker key={p[0]} at={p} shape={r.shape} series={r.series} size={4.5} />
              ))}
              <PlaneText at={pts[4]} series={r.series} offset={[10, r.dy]}>{r.label}</PlaneText>
            </g>
          )
        })}
      </Plane>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        {rows.map((r) => (
          <li key={r.key} className="flex items-baseline gap-2">
            <MarkerSwatch shape={r.shape} series={r.series} />
            <span>{`${r.label} (illustrative): ${CURVE_SHAPES[r.key].map((v) => v.toFixed(1)).join(', ')} at maturities 1, 2, 5, 10, 30`}</span>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-sm text-ink-muted">Illustrative shapes. Real curves, such as the US Treasury curves in the lecture, change from date to date.</p>
    </Fig>
  )
}

/* ───────────────────────── i1-1 ───────────────────────── */

const DEF = { C: 5, n: 10, y0: 5, s: 1 }

function I11() {
  const [C, setC] = useState(DEF.C)
  const [n, setN] = useState(DEF.n)
  const [y0, setY0] = useState(DEF.y0)
  const [s, setS] = useState(DEF.s)
  const curves = useMemo(() => shockCurves(C, n, y0), [C, n, y0])
  const a = useMemo(() => analyzeShock(C, n, y0, s), [C, n, y0, s])
  const reset = () => {
    setC(DEF.C)
    setN(DEF.n)
    setY0(DEF.y0)
    setS(DEF.s)
  }
  const pts = (ys: number[]): Vec2[] => curves.x.map((x, i) => [x, ys[i]])
  const ys = y0 + s
  const exactPt: Vec2 = [ys, a.exactPrice]
  const durPt: Vec2 = [ys, a.durPrice]
  const convPt: Vec2 = [ys, a.convPrice]
  const pct = (v: number) => (a.inRange ? `${signed(v, 4)}%` : 'Yield out of range')
  const bad = !a.inRange
  return (
    <Fig
      id="i1-1"
      number="1.5"
      kind="Interactive"
      title="Exact price change versus the duration and convexity approximations."
      note="The curve is the exact price of the bond as a function of its yield; the dashed line and dotted curve are Taylor approximations around the base yield. The base yield and bond do not change when you move the shock; only the marked point does."
    >
      <Plane x={[curves.x[0], curves.x[curves.x.length - 1]]} y={curves.yRange} equal={false} axisLabels={['yield y (%)', 'price']} label={`Exact price curve, duration line and duration-plus-convexity curve for a ${n}-year bond with coupon ${fmt(C, 1)} around the base yield ${fmt(y0, 2)} percent, with the shocked yield ${fmt(ys, 2)} percent marked`}>
        <Curve pts={pts(curves.exact)} series="lib-c1" width={2.5} />
        <Curve pts={pts(curves.dur)} series="lib-c2" width={2} dashed />
        <Curve pts={pts(curves.conv)} series="lib-c3" width={2.25} dotted />
        {!bad ? (
          <>
            <Segment a={exactPt} b={durPt} className="stroke-ink" width={1.5} />
            <Segment a={exactPt} b={convPt} className="stroke-ink-muted" width={1.5} dashed />
            <Dot at={exactPt} className="fill-[var(--lib-c1)]" r={5} />
            <PlaneMarker at={durPt} shape="square" series="lib-c2" size={4} />
            <PlaneMarker at={convPt} shape="diamond" series="lib-c3" size={3.5} />
          </>
        ) : null}
      </Plane>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Exact price P(y) (solid)</LegendItem>
        <LegendItem series="lib-c2">Duration line P(y₀)(1 − DΔy) (dashed)</LegendItem>
        <LegendItem series="lib-c3">Duration + convexity curve (dotted)</LegendItem>
        <li className="text-ink-muted">Vertical segments at the shocked yield show each approximation&apos;s gap to the exact price.</li>
      </ul>
      <div className="mt-5">
        <ControlGrid max={2}>
          <StrictSliderField name="Coupon" label="Coupon C" value={C} min={0} max={12} step={0.5} unit="per 100" onChange={setC} format={(v) => fmt(v, 1)} />
          <StrictSliderField name="Maturity" label="Maturity n" value={n} min={1} max={30} step={1} unit="years" onChange={setN} format={(v) => String(v)} />
          <StrictSliderField name="Base yield" label="Base yield y₀" value={y0} min={0.5} max={12} step={0.25} unit="%" onChange={setY0} format={(v) => fmt(v, 2)} />
          <StrictSliderField name="Shock" label="Yield shock s" value={s} min={-4} max={4} step={0.05} unit="pp" onChange={setS} format={(v) => fmt(v, 2)} />
        </ControlGrid>
        <div className="mt-4">
          <ResetButton onClick={reset} />
        </div>
      </div>
      <div className="mt-5">
        <StatGrid cols={3}>
          <Stat label="Base price P(y₀)" value={fmt(a.base, 4)} />
          <Stat label="Modified duration D" value={fmt(a.duration, 4)} />
          <Stat label="Convexity 𝒞" value={fmt(a.convexity, 4)} />
          <Stat label="Exact change" value={pct(a.exactPct)} emphasis />
          <Stat label="Duration only −D·s" value={pct(a.durPct)} sub={bad ? undefined : `error ${signed(a.durErr, 4)} pp`} />
          <Stat label="Duration + convexity" value={pct(a.convPct)} sub={bad ? undefined : `error ${signed(a.convErr, 4)} pp`} />
        </StatGrid>
      </div>
      <Lines>
        <p>
          Shocked yield y₀ + s = {fmt(ys, 2)}%; the errors are estimate minus exact, in percentage points.
        </p>
        {a.zeroCoupon ? (
          <p>
            Zero-coupon bond: <InlineMath latex="D = n/(1 + y)" /> = {fmt(n / (1 + y0 / 100), 4)}.
          </p>
        ) : null}
        {bad ? <p>Yield out of range: the price does not exist at a yield of −100% or below.</p> : null}
      </Lines>
    </Fig>
  )
}

export function Ch01Visual({ id }: { id: string }) {
  switch (id) {
    case 'f1-1':
      return <F11 />
    case 'f1-2':
      return <F12 />
    case 'f1-3':
      return <F13 />
    case 'f1-4':
      return <F14 />
    case 'i1-1':
      return <I11 />
    default:
      return null
  }
}
