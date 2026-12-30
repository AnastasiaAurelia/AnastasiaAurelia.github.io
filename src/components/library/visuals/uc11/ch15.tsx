import { useDeferredValue, useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, niceTicks } from '@/components/long-form/chart-kit'
import { ActionButton, ButtonRow, LegendItem, StrictSliderField, fmt } from '@/components/library/viz-kit'
import { ChartPlot, HaloText, seriesColour, type ChartCtx } from '@/components/library/prob-kit'
import { Fig, Lines, Panel, PanelGrid, signed } from './shared'
import { Area, ClipBox, HRule, Trace, VRule, sample } from './chart'
import { BarsChart, ChartMarker } from './bars'
import { HBracket, VArrow, VBracket } from './draw'
import { ColourText, LineKey, spreadRows } from './labels'
import {
  BASELINE_VOL,
  DAYS,
  F151,
  F152,
  F154,
  I151_DEFAULT,
  I152_DEFAULT,
  I152_PRESETS,
  I152_WINDOW,
  LADDER,
  bestEfficiency,
  bestWeight,
  combinedVariance,
  daysMatched,
  diffAcf,
  driftDensity,
  efficiency,
  halfLife,
  ohlcOffsets,
  rollingAcf,
  rollingSim,
  sci,
  shockJumps,
  varianceDensity,
  varianceMean,
  varianceMode,
  varianceSd,
  volSeries,
  type I151Inputs,
} from './math-ch15'

const range = (a: number, b: number) => `Allowed range: ${a} to ${b}`
const SERIES = ['lib-c1', 'lib-c2', 'lib-c3', 'lib-c4'] as const

/* ───────────── i15-1 ───────────── */

function I151Fig() {
  const [st, setSt] = useState<I151Inputs>(I151_DEFAULT)
  const set = (p: Partial<I151Inputs>) => setSt((s) => ({ ...s, ...p }))
  const d = useDeferredValue(st)
  const ser = useMemo(() => volSeries(d.m, d.beta, d.s, d.ts), [d.m, d.beta, d.s, d.ts])
  const smaPts = useMemo(() => ser.sma.flatMap((v, i) => (v === null ? [] : [[i + 1, v] as [number, number]])), [ser])
  const emaPts = useMemo(() => ser.ema.map((v, i) => [i + 1, v] as [number, number]), [ser])
  const top = Math.max(0.5, 1.08 * Math.max(...ser.ema, ...ser.sma.map((v) => v ?? 0)))
  const yTop = Math.ceil(top * 10) / 10
  const tStar = d.tStar
  const smaStar = ser.sma[tStar - 1]
  const emaStar = ser.ema[tStar - 1]
  const invisible = Math.abs(Math.abs(d.s) - 0.01) < 1e-9
  const quiet = !invisible && Math.abs(d.s) < 0.01
  const bandEnd = Math.min(DAYS, d.ts + d.m - 1)
  const jumps = shockJumps(d.m, d.beta, d.s)
  const signedSci = (v: number) => (v >= 0 ? `+${sci(v)}` : sci(v))
  return (
    <Fig
      id="i15-1"
      number="15.1"
      kind="Interactive"
      evidence="SYNTHESIS"
      title="A moving average holds a shock for exactly m days; an exponential moving average lets it fade."
      note="Daily returns are ±1% except one shock day. The moving average (window m) and the exponential moving average (decay β) of squared returns are shown as annualized volatilities. The moving average holds the shock for exactly m days; the EMA absorbs less of it at once and forgets it gradually."
    >
      <ChartPlot x={[1, DAYS]} y={[0, yTop]} xTicks={(w) => (w < 420 ? [1, 50, 100, 150, 200] : [1, 25, 50, 75, 100, 125, 150, 175, 200])} yTicks={niceTicks(0, yTop, 5)} yFormat={(v) => fmt(v, 2)} xLabel="day" yLabel="annualized volatility" height={(w) => Math.min(380, Math.max(260, w * 0.58))} label={`Annualized volatility from a ${d.m}-day moving average and an exponential moving average with decay ${fmt(d.beta, 2)} of squared daily returns, for days 1 to 200 with a return of ${fmt(d.s, 3)} on day ${d.ts}. At day ${tStar} the moving average is ${smaStar === null ? 'not yet defined' : fmt(smaStar, 4)} and the EMA is ${fmt(emaStar, 4)}.`}>
        {(c) => (
          <g>
            {!invisible ? <Area pts={[[d.ts, 0], [bandEnd, 0], [bandEnd, yTop], [d.ts, yTop]]} c={c} series="lib-c1" opacity={0.12} /> : null}
            <HRule c={c} y={BASELINE_VOL} series="muted" dashed width={1.5} />
            <HaloText x={c.box.r - 4} y={c.sy(BASELINE_VOL) + 15} anchor="end" size={11}>normal-day level {fmt(BASELINE_VOL, 4)}</HaloText>
            <VRule c={c} x={d.ts} series="lib-ink" dashed={false} dotted width={1.5} />
            <HaloText x={c.sx(d.ts) - 4} y={c.box.t + 13} anchor="end" size={11.5}>shock</HaloText>
            {!invisible ? <HaloText x={c.sx(d.ts) + 5} y={c.box.t + 13} series="lib-c1" size={11}>{quiet ? 'quiet day inside window' : 'shock inside window'}</HaloText> : null}
            <ClipBox c={c}>
              <Trace pts={smaPts} c={c} series="lib-c1" width={2.5} />
              <Trace pts={emaPts} c={c} series="lib-c2" width={2.5} />
            </ClipBox>
            <VRule c={c} x={tStar} series="lib-ink" width={1.25} />
            {smaStar !== null ? <ChartMarker c={c} at={[tStar, smaStar]} series="lib-c1" size={5} title={`moving average ${fmt(smaStar, 4)}`} /> : null}
            <ChartMarker c={c} at={[tStar, emaStar]} series="lib-c2" shape="diamond" size={4.5} title={`EMA ${fmt(emaStar, 4)}`} />
            <HaloText x={c.sx(tStar) + (tStar > 170 ? -6 : 6)} y={c.box.b - 8} anchor={tStar > 170 ? 'end' : 'start'} size={11}>t* = {tStar}</HaloText>
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">moving average ({d.m} days)</LegendItem>
        <LegendItem series="lib-c2">EMA (β = {fmt(d.beta, 2)})</LegendItem>
        <LineKey style="dashed">normal-day level: √(252·10⁻⁴) = {fmt(BASELINE_VOL, 4)}</LineKey>
        <LineKey style="dotted">shock day {d.ts}; solid vertical line: inspection day t*</LineKey>
      </ul>
      <div className="mt-5">
        <ControlGrid max={2}>
          <StrictSliderField name="m" message={range(5, 60)} label="Window m" value={st.m} min={5} max={60} step={1} unit="days" format={(v) => String(v)} onChange={(v) => set({ m: v })} />
          <StrictSliderField name="β" message={range(0.8, 0.99)} label="Decay β" value={st.beta} min={0.8} max={0.99} step={0.01} format={(v) => fmt(v, 2)} onChange={(v) => set({ beta: v })} />
          <StrictSliderField name="s" message={range(-0.1, 0.1)} label="Shock size s" value={st.s} min={-0.1} max={0.1} step={0.005} unit="log return" format={(v) => fmt(v, 3)} onChange={(v) => set({ s: v })} />
          <StrictSliderField name="Shock day" message={range(61, 140)} label="Shock day tₛ" value={st.ts} min={61} max={140} step={1} format={(v) => String(v)} onChange={(v) => set({ ts: v })} />
          <StrictSliderField name="t*" message={range(60, 200)} label="Inspection day t*" value={st.tStar} min={60} max={200} step={1} format={(v) => String(v)} onChange={(v) => set({ tStar: v })} />
        </ControlGrid>
        <ButtonRow>
          <ResetButton onClick={() => setSt(I151_DEFAULT)} />
        </ButtonRow>
      </div>
      <Lines>
        {invisible ? <p role="status">Shock equals a normal day: nothing to see.</p> : null}
        {quiet ? <p role="status">|s| &lt; 0.01: the “shock” is quieter than a normal day, so it lowers both estimates.</p> : null}
        {smaStar === null ? <p role="status">Moving average needs m days of data.</p> : null}
      </Lines>
      <div className="mt-3" aria-live="polite">
        <StatGrid cols={2}>
          <Stat label={`Moving average at day ${tStar}`} value={smaStar === null ? 'Moving average needs m days of data' : fmt(smaStar, 4)} />
          <Stat label={`EMA at day ${tStar}`} value={fmt(emaStar, 4)} />
          <Stat label="Shock stays in the moving average for" value={`${d.m} days`} />
          <Stat label="EMA half-life ln 0.5 / ln β" value={`${fmt(halfLife(d.beta), 1)} days`} />
          <Stat label="Jump on the shock day, moving average (daily variance)" value={signedSci(jumps.sma)} />
          <Stat label="Jump on the shock day, EMA (daily variance)" value={signedSci(jumps.ema)} />
        </StatGrid>
      </div>
    </Fig>
  )
}

/* ───────────── f15-1 ───────────── */

function F151Fig() {
  const left = useMemo(() => F151.ns.map((n) => sample((x) => varianceDensity(n, x), 0, 0.12, 600)), [])
  const right = useMemo(() => sample((x) => driftDensity(x), -0.6, 0.75, 540), [])
  const lo = F151.mu - 1.96 * 0.2
  const hi = F151.mu + 1.96 * 0.2
  return (
    <Fig
      id="f15-1"
      number="15.2"
      evidence="FORMAL MODEL"
      title="More data within a year sharpens the volatility estimate but not the drift estimate."
      note="Sampling distributions of the maximum-likelihood estimates for one year of GBM data observed n times (Theorem 15.2). The variance estimate (left) tightens around 0.04 as n grows; the drift estimate (right) depends only on the first and last price, so its spread, 0.20, never shrinks."
    >
      <PanelGrid>
        <Panel title="Estimate of σ² (σ² = 0.04, one year)">
          <ChartPlot x={[0, 0.12]} y={[0, 120]} xTicks={[0, 0.02, 0.04, 0.06, 0.08, 0.1, 0.12]} xFormat={(v) => fmt(v, 2)} yTicks={[0, 20, 40, 60, 80, 100, 120]} xLabel="estimate of σ² (annual variance)" yLabel="density" height={(w) => Math.min(340, Math.max(250, w * 0.7))} label={`Sampling densities of the variance estimate for n = 4, 16, 64 and 256 observations in one year with true variance 0.04. The curves tighten around 0.04: standard deviations ${F151.ns.map((n) => fmt(varianceSd(n), 4)).join(', ')}; means ${F151.ns.map((n) => fmt(varianceMean(n), 4)).join(', ')}; the n = 256 curve peaks near ${fmt(varianceMode(256), 4)}.`}>
            {(c) => (
              <g>
                <ClipBox c={c}>
                  {left.map((pts, i) => (
                    <Trace key={i} pts={pts} c={c} series={SERIES[i]} width={2.25} />
                  ))}
                </ClipBox>
                <VRule c={c} x={0.04} series="lib-ink" width={1.25} />
                <HaloText x={c.sx(0.045)} y={c.sy(100)} size={11}>← σ² = 0.04 (true value)</HaloText>
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Estimate of the drift μ* (μ* = 0.075, one year)">
          <ChartPlot x={[-0.6, 0.75]} y={[0, 2.2]} xTicks={[-0.6, -0.3, 0, 0.3, 0.6]} xFormat={(v) => fmt(v, 1)} yTicks={[0, 0.5, 1, 1.5, 2]} yFormat={(v) => fmt(v, 1)} xLabel="estimate of μ* (annual drift)" yLabel="density" height={(w) => Math.min(340, Math.max(250, w * 0.7))} label="Sampling density of the drift estimate, normal with mean 0.075 and standard deviation 0.20, identical for n = 4, 16, 64 and 256; its peak height is 1.9947 and the central 95 percent range is from minus 0.317 to 0.467.">
            {(c) => (
              <g>
                <Trace pts={right} c={c} series="lib-c1" width={3} />
                {[1, 2, 3].map((i) => (
                  <Trace key={i} pts={right} c={c} series={SERIES[i]} width={1.75} dashed />
                ))}
                <VRule c={c} x={F151.mu} series="lib-ink" width={1.25} />
                <HaloText x={c.sx(F151.mu) + 6} y={c.box.t + 13} size={11}>μ* = 0.075</HaloText>
                <HBracket x1={c.sx(lo)} x2={c.sx(hi)} y={c.sy(0.16)} dir={-1} series="lib-ink" />
                <HaloText x={(c.sx(lo) + c.sx(hi)) / 2} y={c.sy(0.16) - 12} anchor="middle" size={11}>95% range ({fmt(lo, 3)}, {fmt(hi, 3)})</HaloText>
              </g>
            )}
          </ChartPlot>
        </Panel>
      </PanelGrid>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        {F151.ns.map((n, i) => (
          <LegendItem key={n} series={SERIES[i]}>n = {n}: mean {fmt(varianceMean(n), 4)}, sd {fmt(varianceSd(n), 4)}</LegendItem>
        ))}
        <li>Right panel: n = 4, 16, 64, 256 give the identical curve (one solid curve with three dashed overlays), standard deviation 0.20.</li>
        <li>Dashes in the right panel (series 2, 3, 4) lie exactly on the solid curve; the peak of the n = 256 curve on the left is about {fmt(varianceDensity(256, varianceMode(256)), 1)}.</li>
      </ul>
    </Fig>
  )
}

/* ───────────── f15-2 ───────────── */

function F152Fig() {
  const { f, g, H, L, C, path } = F152
  const { u, d, c: cc } = ohlcOffsets()
  const trading = path
  return (
    <Fig
      id="f15-2"
      number="15.3"
      evidence="SYNTHESIS"
      title="One day's bar: the overnight gap, the open, the high, the low and the close."
      note="The day of Worked example 15.5 (prices 100, 100.4, 101.6, 99.5, 101.0), in log prices relative to yesterday's close. Range-based estimators use u, d and c, measured from the open; the overnight gap g is independent of the trading-day path under geometric Brownian motion."
    >
      <ChartPlot x={[0, 1]} y={[-0.008, 0.019]} xTicks={[0, 0.25, 0.5, 0.75, 1]} xFormat={(v) => fmt(v, 2)} yTicks={[-0.005, 0, 0.005, 0.01, 0.015]} yFormat={(v) => fmt(v, 3)} xLabel="fraction of the day" yLabel="log price relative to previous close" padRight={112} height={(w) => Math.min(420, Math.max(320, w * 0.72))} label={`One trading day in log prices relative to the previous close. Overnight, no trades: the price gaps from 0 to ${fmt(g, 4)} at the open (t = ${f}). During trading it reaches a high of ${fmt(H, 4)}, a low of ${fmt(L, 4)} and closes at ${fmt(C, 4)}. From the open the high is u = ${fmt(u, 4)}, the low d = ${fmt(d, 4)} and the close c = ${fmt(cc, 4)}.`}>
        {(c) => {
          const levels = [
            { v: H, t: 'H₁ (high)' },
            { v: C, t: 'C₁ (close)' },
            { v: g, t: 'O₁ (open)' },
            { v: 0, t: 'C₀ (prev. close)' },
            { v: L, t: 'L₁ (low)' },
          ]
          const ys = spreadRows(levels.map((l) => c.sy(l.v) + 4), 14)
          // OHLC glyph, top left: price → pixel with a 56 px span
          const gx = c.box.l + 40
          const gTop = c.box.t + 10
          const gy = (p: number) => gTop + ((H - p) / (H - L)) * 56
          return (
            <g>
              <Area pts={[[0, -0.008], [f, -0.008], [f, 0.019], [0, 0.019]]} c={c} series="lib-ink" opacity={0.07} />
              {levels.map((l) => (
                <HRule key={l.t} c={c} y={l.v} series="muted" dotted dashed={false} width={1} />
              ))}
              <HRule c={c} y={0} series="muted" dashed={false} width={1} />
              <VRule c={c} x={f} series="lib-ink" dashed={false} dotted width={1.5} />
              <HaloText x={c.sx(f) + 5} y={c.sy(-0.0072)} size={11}>open, t = f</HaloText>
              <HaloText x={c.box.l + 5} y={c.sy(-0.0072)} size={11}>market closed</HaloText>
              <Trace pts={[[0, 0], [f, g]]} c={c} series="lib-c1" width={2.25} dotted />
              <Trace pts={trading} c={c} series="lib-c1" width={2.5} />
              <HaloText x={c.box.l + 5} y={c.sy(-0.0025)} size={11}>no trades: only</HaloText>
              <HaloText x={c.box.l + 5} y={c.sy(-0.0025) + 13} size={11}>the gap is observed</HaloText>
              <VBracket x={c.sx(f) - 6} y1={c.sy(0)} y2={c.sy(g)} dir={-1} series="lib-ink" />
              <HaloText x={c.sx(f) - 12} y={(c.sy(0) + c.sy(g)) / 2 + 4} anchor="end" size={12} bold>g</HaloText>
              <VArrow c={c} x={0.71} y0={g} y1={H} series="lib-c2" width={2.5} />
              <HaloText x={c.sx(0.71) + 8} y={(c.sy(g) + c.sy(H)) / 2 + 4} series="lib-c2" size={13}>u</HaloText>
              <VArrow c={c} x={0.42} y0={g} y1={L} series="lib-c3" width={2.5} />
              <HaloText x={c.sx(0.42) - 8} y={c.sy(L) - 4} anchor="end" series="lib-c3" size={13}>d</HaloText>
              <VArrow c={c} x={0.95} y0={g} y1={C} series="lib-c4" width={2.5} />
              <HaloText x={c.sx(0.95) - 8} y={(c.sy(g) + c.sy(C)) / 2 + 4} anchor="end" series="lib-c4" size={13}>c</HaloText>
              {levels.map((l, i) => (
                <g key={l.t}>
                  <line x1={c.box.r} x2={c.box.r + 5} y1={c.sy(l.v)} y2={c.sy(l.v)} className="stroke-ink-muted" strokeWidth={1.5} />
                  <text x={c.box.r + 8} y={ys[i]} fontSize={11} className="fill-ink">{l.t}</text>
                </g>
              ))}
              <g style={{ stroke: 'var(--color-ink)' }} strokeWidth={1.75} aria-hidden="true">
                <line x1={gx} x2={gx} y1={gy(H)} y2={gy(L)} />
                <line x1={gx - 6} x2={gx} y1={gy(g)} y2={gy(g)} />
                <line x1={gx} x2={gx + 6} y1={gy(C)} y2={gy(C)} />
              </g>
              <text x={gx} y={gTop + 70} textAnchor="middle" fontSize={11} className="fill-ink-muted">OHLC bar</text>
            </g>
          )
        }}
      </ChartPlot>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Log-price path: dotted overnight (only the gap g = O₁ − C₀ = {fmt(g, 6)} is observed), solid during trading; the path between the marked extremes is schematic</LegendItem>
        <LegendItem series="lib-c2">u = H₁ − O₁ = {signed(u, 6)} (high from the open)</LegendItem>
        <LegendItem series="lib-c3">d = L₁ − O₁ = {signed(d, 6)} (low from the open)</LegendItem>
        <LegendItem series="lib-c4">c = C₁ − O₁ = {signed(cc, 6)} (close from the open)</LegendItem>
        <li>Prices: C₀ = 0, O₁ = {fmt(g, 6)}, H₁ = {fmt(H, 6)}, L₁ = {signed(L, 6)}, C₁ = {fmt(C, 5)}; the open is at fraction f = {f} of the day.</li>
      </ul>
    </Fig>
  )
}

/* ───────────── i15-2 ───────────── */

function I152Fig() {
  const [st, setSt] = useState(I152_DEFAULT)
  const set = (p: Partial<typeof I152_DEFAULT>) => setSt((s) => ({ ...s, ...p }))
  const { eA, eB, a } = st
  const aStar = bestWeight(eA, eB)
  const best = bestEfficiency(eA, eB)
  const eff = efficiency(a, eA, eB)
  const yMax = Math.max(eA + eB, 1) * 1.1
  const curve = useMemo(() => sample((x) => efficiency(x, eA, eB), 0, 1, 200), [eA, eB])
  const atOptimum = Math.abs(a - aStar) <= 0.005 + 1e-9
  const equal = Math.abs(eA - eB) < 1e-9
  const days = daysMatched(eff, I152_WINDOW)
  return (
    <Fig
      id="i15-2"
      number="15.4"
      kind="Interactive"
      evidence="FORMAL MODEL"
      title="Combine two independent volatility estimators and find the weight that maximizes efficiency."
      note="Two independent unbiased estimators of σ² with efficiencies e_A and e_B are mixed with weight a. Efficiency (precision relative to the close-to-close estimator) peaks at a* = e_A/(e_A+e_B), where the efficiencies add."
    >
      <ChartPlot x={[0, 1]} y={[0, yMax]} xTicks={[0, 0.25, 0.5, 0.75, 1]} xFormat={(v) => fmt(v, 2)} yTicks={niceTicks(0, yMax, 6)} yFormat={(v) => fmt(v, 1)} xLabel="weight a on estimator A" yLabel="efficiency" height={(w) => Math.min(380, Math.max(260, w * 0.6))} label={`Efficiency of the combination of two estimators with efficiencies ${fmt(eA, 2)} and ${fmt(eB, 2)} against the weight a on estimator A. At a = ${fmt(a, 2)} the efficiency is ${fmt(eff, 2)}; the maximum ${fmt(best, 2)} is at a = ${fmt(aStar, 4)}.`}>
        {(c) => {
          const ys = spreadRows([c.sy(eA) - 5, c.sy(eB) - 5], 14, c.box.t + 10, c.box.b)
          const sx = c.sx(aStar)
          const sy = c.sy(best)
          const star = Array.from({ length: 10 }, (_, i) => {
            const r = i % 2 === 0 ? 9 : 4
            const ang = -Math.PI / 2 + (i * Math.PI) / 5
            return `${sx + r * Math.cos(ang)},${sy + r * Math.sin(ang)}`
          }).join(' ')
          return (
            <g>
              <HRule c={c} y={eA} series="muted" dashed width={1.25} />
              <HRule c={c} y={eB} series="muted" dashed width={1.25} />
              <HaloText x={c.box.r - 4} y={ys[0]} anchor="end" size={11}>A alone: {fmt(eA, 2)}</HaloText>
              <HaloText x={c.box.r - 4} y={ys[1]} anchor="end" size={11}>B alone: {fmt(eB, 2)}</HaloText>
              <ClipBox c={c}>
                <Trace pts={curve} c={c} series="lib-c1" width={2.75} />
              </ClipBox>
              <VRule c={c} x={a} y1={eff} series="lib-c2" dashed={false} dotted width={1.5} />
              <ChartMarker c={c} at={[a, eff]} series="lib-c2" size={6} title={`a = ${fmt(a, 2)}: efficiency ${fmt(eff, 2)}`} />
              <polygon points={star} style={{ fill: 'var(--lib-c3)', stroke: 'var(--color-paper)' }} strokeWidth={1.25}>
                <title>{`optimum a* = ${fmt(aStar, 4)}, efficiency ${fmt(best, 2)}`}</title>
              </polygon>
              <HaloText x={Math.min(sx + 12, c.box.r - 150)} y={Math.max(c.box.t + 12, sy - 12)} series="lib-c3" size={11.5}>a* = {fmt(aStar, 4)}, Eff = {fmt(best, 2)}</HaloText>
            </g>
          )
        }}
      </ChartPlot>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Efficiency of aA + (1 − a)B</LegendItem>
        <LegendItem series="lib-c2">Current weight a (dot, with dotted drop line)</LegendItem>
        <LegendItem series="lib-c3">Optimum a* = e_A/(e_A + e_B) (star), where the efficiency is e_A + e_B</LegendItem>
        <LineKey style="dashed">Each estimator alone: efficiency e_A and e_B</LineKey>
      </ul>
      <div className="mt-5">
        <ControlGrid max={2}>
          <StrictSliderField name="e_A" message={range(0.1, 10)} label="Efficiency e_A (estimator A)" value={eA} min={0.1} max={10} step={0.01} format={(v) => fmt(v, 2)} onChange={(v) => set({ eA: v })} />
          <StrictSliderField name="e_B" message={range(0.1, 10)} label="Efficiency e_B (estimator B)" value={eB} min={0.1} max={10} step={0.01} format={(v) => fmt(v, 2)} onChange={(v) => set({ eB: v })} />
          <StrictSliderField name="a" message={range(0, 1)} label="Weight a on estimator A" value={a} min={0} max={1} step={0.01} format={(v) => fmt(v, 2)} onChange={(v) => set({ a: v })} />
        </ControlGrid>
        <ButtonRow label="Presets">
          {I152_PRESETS.map((p) => (
            <ActionButton key={p.label} onClick={() => set({ eA: p.eA, eB: p.eB })}>{p.label}</ActionButton>
          ))}
        </ButtonRow>
        <ButtonRow>
          <ActionButton onClick={() => set({ a: Math.round(aStar * 100) / 100 })}>Jump to optimum</ActionButton>
          <ResetButton onClick={() => setSt(I152_DEFAULT)} />
        </ButtonRow>
      </div>
      <Lines>
        {equal ? <p role="status">Equal quality: equal weights are optimal.</p> : null}
        {atOptimum ? <p role="status">At the optimum.</p> : null}
      </Lines>
      <div className="mt-3" aria-live="polite">
        <StatGrid cols={2}>
          <Stat label="Variance of combination 2(a²/e_A + (1−a)²/e_B), in σ⁴" value={fmt(combinedVariance(a, eA, eB), 4)} />
          <Stat label="Efficiency at a: 1/(a²/e_A + (1−a)²/e_B)" value={fmt(eff, 2)} />
          <Stat label="Best weight a* = e_A/(e_A + e_B)" value={fmt(aStar, 4)} />
          <Stat label="Best efficiency e_A + e_B" value={fmt(best, 2)} />
        </StatGrid>
        <p className="mt-3 rounded-sm border border-line px-3 py-2 text-sm text-ink">
          One day of the combination ≈ {fmt(eff, 2)} days of close-to-close data; a {I152_WINDOW}-day close-to-close window ≈ {fmt(days, 2)} days of the combination.
        </p>
      </div>
    </Fig>
  )
}

/* ───────────── f15-3 ───────────── */

function F153Fig() {
  const colour = { closeOpen: 'var(--lib-c3)', noJump: 'var(--lib-c1)', jump: 'var(--lib-c2)' } as const
  const ticks = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
  return (
    <Fig
      id="f15-3"
      number="15.5"
      evidence="FORMAL MODEL"
      title="The efficiency ladder: how many days of closing prices one day of each estimator is worth."
      note="Efficiency of each estimator of σ² relative to the squared close-to-close return (Lecture 17_1 slides 12–15; Case Study Sections 1.3 and 1.5). The right column converts efficiency into the window length that matches a 21-day close-to-close estimate. Rogers–Satchell and Yang–Zhang are omitted because the course does not quote a single efficiency figure for them."
    >
      <ChartPlot x={[0, 9]} y={[0, LADDER.length]} xTicks={ticks} yTicks={[]} xLabel="efficiency (close-to-close = 1)" padRight={74} height={(w) => Math.min(460, Math.max(380, 360 + (w < 420 ? 40 : 0)))} label={`Horizontal bar chart of estimator efficiency relative to close-to-close: ${LADDER.map((r) => `${r.label} ${r.eff}, matching a 21-day close-to-close window in ${fmt(daysMatched(r.eff), 2)} days`).join('; ')}.`}>
        {(c) => {
          const bh = (c.box.b - c.box.t) / LADDER.length
          return (
            <g>
              <g className="stroke-line" strokeWidth={1}>
                {ticks.map((t) => (
                  <line key={t} x1={c.sx(t)} x2={c.sx(t)} y1={c.box.t} y2={c.box.b} />
                ))}
              </g>
              <text x={c.box.r + 8} y={c.box.t - 1} fontSize={11} className="fill-ink-muted">days ≈</text>
              <text x={c.box.r + 8} y={c.box.t + 11} fontSize={11} className="fill-ink-muted">21/Eff</text>
              {LADDER.map((r, i) => {
                const top = c.box.t + i * bh
                const barTop = top + 20
                const barH = Math.max(10, bh - 28)
                return (
                  <g key={r.label}>
                    <text x={c.box.l + 4} y={top + 15} fontSize={11.5} className="fill-ink">{r.label}</text>
                    <rect x={c.sx(0)} y={barTop} width={c.sx(r.eff) - c.sx(0)} height={barH} style={{ fill: colour[r.kind], fillOpacity: 0.9 }}>
                      <title>{`${r.label}: efficiency ${r.eff}`}</title>
                    </rect>
                    {r.exact ? <line x1={c.sx(r.exact)} x2={c.sx(r.exact)} y1={barTop - 4} y2={barTop + barH + 4} style={{ stroke: 'var(--color-ink)' }} strokeWidth={2.5} /> : null}
                    <HaloText x={c.sx(r.eff) + 6} y={barTop + barH / 2 + 4} size={11}>{r.eff}{r.exact ? ` (tick: exact ${r.exact})` : ''}</HaloText>
                    <text x={c.box.r + 8} y={barTop + barH / 2 + 4} fontSize={12} fontWeight={600} className="fill-ink">{fmt(daysMatched(r.eff), r.eff === 1 || r.eff === 2 || r.eff === 8.4 ? 1 : 2)}</text>
                  </g>
                )
              })}
            </g>
          )
        }}
      </ChartPlot>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c3">Built from closes and opens only</LegendItem>
        <LegendItem series="lib-c1">Assume zero drift and no opening jump</LegendItem>
        <LegendItem series="lib-c2">Allow opening jumps</LegendItem>
        <li>Black tick on the Parkinson bar: the exact value 4.91 (Theorem 15.6); the bar shows the slide value 5.2.</li>
        <li>Efficiencies under GBM with constant volatility and continuous trading.</li>
      </ul>
    </Fig>
  )
}

/* ───────────── f15-4 ───────────── */

function F154Fig() {
  const sim = useMemo(() => rollingSim(), [])
  const lags = Array.from({ length: F154.maxLag + 1 }, (_, k) => k)
  const theoV = lags.map((k) => rollingAcf(k))
  const theoD = lags.map((k) => diffAcf(k))
  const bound = F154.bound
  const overlay = (sample: number[], label: string, arrow: boolean) => (c: ChartCtx) => (
    <g>
      <HRule c={c} y={bound} series="muted" dashed width={1.25} />
      <HRule c={c} y={-bound} series="muted" dashed width={1.25} />
      <HaloText x={c.box.r - 4} y={c.sy(bound) - 5} anchor="end" size={11}>{label}</HaloText>
      {sample.map((v, k) => (
        <ChartMarker key={k} c={c} at={[k, v]} shape="ring" series="lib-c2" size={3.5} />
      ))}
      {arrow ? <ColourText x={c.sx(21) + 9} y={c.sy(-0.4)} colour="var(--color-ink)" size={11} bold={false}>← observation leaving the window</ColourText> : null}
    </g>
  )
  const h = (w: number) => Math.min(340, Math.max(240, w * 0.62))
  return (
    <Fig
      id="f15-4"
      number="15.6"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="A 21-day rolling window builds in autocorrelation, and its daily changes have a spike of −1/2 at lag 21."
      note="Autocorrelations of a 21-day rolling mean of independent squared returns (left) and of its daily changes (right): theory (spikes) and one long simulation (circles). The lag-21 spike is created by the window itself, not by any dependence in returns."
    >
      <PanelGrid>
        <Panel title="ACF of the rolling mean v(t)">
          <BarsChart values={theoV} y={[-0.6, 1.05]} yTicks={[-0.5, 0, 0.5, 1]} xLabel="lag k" yLabel="autocorrelation" barWidth={0.3} height={h} label="Autocorrelation of a 21-day rolling mean of independent squared returns: a triangle falling linearly from 1 at lag 0 to 0 at lag 21 and staying at 0, with simulated sample values as hollow circles on top and dashed bounds at plus and minus 0.0914." overlay={overlay(sim.v, 'approx. 95% bounds for 460 observations', false)} />
        </Panel>
        <Panel title="ACF of the daily change Δv(t)">
          <BarsChart values={theoD} y={[-0.6, 1.05]} yTicks={[-0.5, 0, 0.5, 1]} xLabel="lag k" yLabel="autocorrelation" barWidth={0.3} height={h} label="Autocorrelation of the daily change of the rolling mean: 1 at lag 0, minus one half at lag 21 and zero at every other lag, with simulated sample values as hollow circles and dashed bounds at plus and minus 0.0914." overlay={overlay(sim.dv, '±0.0914 bounds', true)} />
        </Panel>
      </PanelGrid>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Theory: ρ_v(k) = max(1 − k/21, 0); for Δv: 1 at k = 0, −1/2 at k = 21, 0 elsewhere</LegendItem>
        <li className="flex items-start gap-2"><svg width="28" height="14" viewBox="0 0 28 14" aria-hidden="true" className="mt-[3px] shrink-0"><circle cx="14" cy="7" r="4" style={{ stroke: seriesColour('lib-c2'), fill: 'var(--color-paper)' }} strokeWidth={2} /></svg><span>Simulation: x = Z², Z ~ N(0, 1), length {F154.length.toLocaleString('en-US')} (seed {F154.seed})</span></li>
        <LineKey style="dashed">Approximate 95% bounds ±1.96/√460 = ±{fmt(bound, 4)}</LineKey>
      </ul>
    </Fig>
  )
}

export function Ch15Visual({ id }: { id: string }) {
  switch (id) {
    case 'i15-1':
      return <I151Fig />
    case 'f15-1':
      return <F151Fig />
    case 'f15-2':
      return <F152Fig />
    case 'i15-2':
      return <I152Fig />
    case 'f15-3':
      return <F153Fig />
    case 'f15-4':
      return <F154Fig />
    default:
      return null
  }
}
