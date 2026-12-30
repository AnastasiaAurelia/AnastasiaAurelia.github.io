import { useId, useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, Toggle, niceTicks } from '@/components/long-form/chart-kit'
import { InlineMath } from '@/components/portable-text/math'
import { LegendItem, StrictSliderField, fmt } from '@/components/library/viz-kit'
import { ChartPlot, HaloText } from '@/components/library/prob-kit'
import { Fig, Lines, Panel, PanelGrid, signed } from './shared'
import { Area, AxisTriangle, ClipBox, HRule, Inactive, PixelArrow, Trace, VRule, areaUnder, sample } from './chart'
import {
  F42,
  F43,
  F44_N,
  I41_DEFAULT,
  X_MAX_CAP,
  analyzeClt,
  analyzeI41,
  bandProbability,
  chebyshevBound,
  cltYMax,
  exactMiss,
  expZDensity,
  f42Percentiles,
  f43Areas,
  f43Density,
  f43Payoff,
  f43Survival,
  lognormalPdf,
  lognormalStats,
  normPdf,
  type StepKind,
} from './math-ch04'

const pct = (v: number) => `${(v * 100).toFixed(2)}%`
const sci = (v: number) => (v === 0 ? '0' : v.toExponential(2).replace('e-', 'e−'))

/* ───────────── f4-1 ───────────── */

function F41() {
  const curve = useMemo(() => sample(normPdf, -4, 4, 320), [])
  const band = (k: number) => areaUnder(sample(normPdf, -k, k, 160))
  const rows = [
    { k: 1, y: 0.15 },
    { k: 2, y: 0.09 },
    { k: 3, y: 0.03 },
  ]
  return (
    <Fig
      id="f4-1"
      number="4.1"
      title="The standard normal density, with the probability within one, two and three standard deviations of the mean."
      note={<>The horizontal axis measures distance from the mean in standard deviations, so the picture applies to every normal distribution <InlineMath latex="N(\mu, \sigma^2)" /> after the change of variable <InlineMath latex="z = (x - \mu)/\sigma" />. The bands contain 68.27%, 95.45% and 99.73% of the probability; only 0.27% lies beyond three standard deviations.</>}
    >
      <ChartPlot
        x={[-4, 4]}
        y={[0, 0.45]}
        xTicks={[-4, -3, -2, -1, 0, 1, 2, 3, 4]}
        yTicks={[0, 0.1, 0.2, 0.3, 0.4]}
        xLabel="z (standard deviations from the mean)"
        yLabel="density"
        label="Standard normal density from −4 to 4 with nested shaded bands within 1, 2 and 3 standard deviations holding 68.27, 95.45 and 99.73 percent of the probability, inflection points at ±1 and a dashed line at the mean"
        height={(w) => Math.min(400, Math.max(280, w * 0.62))}
      >
        {(c) => (
          <g>
            {[3, 2, 1].map((k) => (
              <Area key={k} pts={band(k)} c={c} series="lib-c2" opacity={0.22} />
            ))}
            <VRule c={c} x={0} y0={0} y1={0.435} series="muted" />
            <HaloText x={c.sx(0) + 5} y={c.sy(0.435) + 10} series="muted" size={12}>mean</HaloText>
            <Trace pts={curve} c={c} series="lib-c1" width={2.5} />
            {[-1, 1].map((z) => (
              <g key={z}>
                <circle cx={c.sx(z)} cy={c.sy(normPdf(z))} r={4.5} style={{ fill: 'var(--lib-c1)', stroke: 'var(--color-paper)' }} strokeWidth={1.5} />
                <HaloText x={c.sx(z) + (z > 0 ? 8 : -8)} y={c.sy(normPdf(z)) - 8} anchor={z > 0 ? 'start' : 'end'} size={11}>inflection point</HaloText>
              </g>
            ))}
            {rows.map(({ k, y }) => (
              <g key={k}>
                <path d={`M${c.sx(-k)},${c.sy(y) + 6}V${c.sy(y)}H${c.sx(k)}V${c.sy(y) + 6}`} className="fill-none stroke-ink" strokeWidth={1.5} />
                <HaloText x={c.sx(0)} y={c.sy(y) - 5} anchor="middle" bold>{pct(bandProbability(k))}</HaloText>
              </g>
            ))}
          </g>
        )}
      </ChartPlot>
      <p className="mt-3 text-sm leading-relaxed text-ink-muted">
        Brackets, from the inside out: within ±1 standard deviation, within ±2, within ±3. The dots mark the points of inflection at z = ±1, where the density is 0.2420.
      </p>
    </Fig>
  )
}

/* ───────────── f4-2 ───────────── */

function Fig42() {
  const pts = useMemo(() => sample((y) => lognormalPdf(y, F42.mu, F42.sigma), 0.001, 3, 400), [])
  const perc = useMemo(() => f42Percentiles(), [])
  const st = useMemo(() => lognormalStats(F42.mu, F42.sigma), [])
  const colours = ['lib-c3', 'lib-c2', 'lib-c4', 'lib-c2', 'lib-c3'] as const
  return (
    <Fig
      id="f4-2"
      number="4.2"
      title="The lognormal(0.2, 0.4²) density from the course slides, with its 5th, 25th, 50th, 75th and 95th percentiles."
      note={<><InlineMath latex="Y = e^X" /> with <InlineMath latex="X \sim N(0.2, 0.4^2)" />, as on the course slide (meanlog 0.20, sdlog 0.40). The percentile lines are symmetric about the median on the log scale but not on this axis: the 95th percentile is 1.14 above the median while the 5th is only 0.59 below. The mode (1.04) lies below the median (1.22), which lies below the mean (1.32).</>}
    >
      <ChartPlot
        x={[0, 3]}
        y={[0, 0.95]}
        xTicks={[0, 0.5, 1, 1.5, 2, 2.5, 3]}
        yTicks={[0, 0.2, 0.4, 0.6, 0.8]}
        xLabel="y (value after one year, starting from 1)"
        yLabel="density"
        padBottom={30}
        label="Lognormal density with log-mean 0.2 and log-volatility 0.4 on 0 to 3, right-skewed, with vertical lines at the 5th, 25th, 50th, 75th and 95th percentiles 0.63, 0.93, 1.22, 1.60 and 2.36, triangles at the mode 1.04 and mean 1.32 on the axis, and arrows below the axis for the distances 0.589 and 1.137 from the median to the 5th and 95th percentiles"
        height={(w) => Math.min(420, Math.max(300, w * 0.66))}
      >
        {(c) => (
          <g>
            {perc.map((q, i) => (
              <line key={q.p} x1={c.sx(q.y)} x2={c.sx(q.y)} y1={c.sy(0)} y2={c.sy(q.density)} style={{ stroke: `var(--${colours[i]})` }} strokeWidth={q.p === 0.5 ? 3.5 : 2} />
            ))}
            <Trace pts={pts} c={c} series="lib-c1" width={2.5} />
            <AxisTriangle x={c.sx(st.mode)} y={c.sy(0)} series="lib-ink" />
            <AxisTriangle x={c.sx(st.mean)} y={c.sy(0)} series="lib-ink" />
            <HaloText x={c.sx(st.mode) - 8} y={c.sy(0) - 22} anchor="end" size={11}>mode {fmt(st.mode, 2)}</HaloText>
            <HaloText x={c.sx(st.mean) + 8} y={c.sy(0) - 22} anchor="start" size={11}>mean {fmt(st.mean, 2)}</HaloText>
            <PixelArrow x1={c.sx(perc[2].y)} x2={c.sx(perc[0].y)} y={c.box.b + 33} series="lib-c3" />
            <PixelArrow x1={c.sx(perc[2].y)} x2={c.sx(perc[4].y)} y={c.box.b + 33} series="lib-c3" />
            <HaloText x={(c.sx(perc[2].y) + c.sx(perc[0].y)) / 2} y={c.box.b + 31 + 14} anchor="middle" size={11}>{fmt(perc[2].y - perc[0].y, 3)}</HaloText>
            <HaloText x={(c.sx(perc[2].y) + c.sx(perc[4].y)) / 2} y={c.box.b + 31 + 14} anchor="middle" size={11}>{fmt(perc[4].y - perc[2].y, 3)}</HaloText>
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Lognormal density; mode 1.04 and mean 1.32 marked by triangles on the axis</LegendItem>
        <LegendItem series="lib-c3">5th percentile 0.633 and 95th percentile 2.358</LegendItem>
        <LegendItem series="lib-c2">25th percentile 0.933 and 75th percentile 1.600</LegendItem>
        <LegendItem series="lib-c4">Median 1.221 (thicker)</LegendItem>
        <li>Arrows under the axis: from the median to the 95th percentile (1.137) and from the 5th percentile to the median (0.589).</li>
      </ul>
    </Fig>
  )
}

/* ───────────── f4-3 ───────────── */

const F43_X: [number, number] = [F43.xLo, F43.xHi]
const f43Ticks = (w: number) => (w >= 440 ? [50, 60, 70, 80, 90, 100, 110, 120, 130, 140, 150, 160, 170, 180] : [60, 90, 120, 150, 180])

function Fig43() {
  const dens = useMemo(() => sample(f43Density, 50, 180, 260), [])
  const surv = useMemo(() => sample(f43Survival, 50, 180, 260), [])
  const shaded = useMemo(() => areaUnder(sample(f43Survival, F43.K, F43.xHi, 140)), [])
  const areas = useMemo(() => f43Areas(), [])
  const payoffPts: [number, number][] = [[50, 0], [F43.K, 0], [180, (70 / 70) * 0.03]]
  return (
    <Fig
      id="f4-3"
      number="4.3"
      title="The expected payoff of a call option is the area under the survival function to the right of the strike."
      note={<>Left, the density of the price at expiry and the call payoff <InlineMath latex="(x - 110)^+" />; the expected payoff is the integral of their product. Right, the survival function <InlineMath latex="P(X > x)" />; by Theorem 4.3 the shaded area to the right of the strike is the same number, about $3.53. Moving the strike right removes area from the left edge of the shaded region.</>}
    >
      <PanelGrid>
        <Panel title="Density and call payoff">
          <ChartPlot
            x={F43_X}
            y={[0, 0.03]}
            xTicks={f43Ticks}
            yTicks={[0, 0.01, 0.02, 0.03]}
            yFormat={(v) => v.toFixed(2)}
            xLabel="price at expiry x (dollars)"
            yLabel="density f(x)"
            padRight={44}
            label="Lognormal density of the price at expiry on 50 to 180 with its mode near 99.75 and density 0.0264, a dashed vertical line at the strike 110 and the call payoff (x − 110)+ rising on a right-hand axis from 0 at 110 to 70 at 180"
            height={(w) => Math.min(340, Math.max(250, w * 0.7))}
          >
            {(c) => (
              <g>
                <ClipBox c={c}>
                  <VRule c={c} x={F43.K} series="lib-c3" />
                  <Trace pts={payoffPts} c={c} series="lib-c3" width={2.5} />
                  <Trace pts={dens} c={c} series="lib-c1" width={2.5} />
                </ClipBox>
                <HaloText x={c.sx(F43.K) - 5} y={c.box.t + 12} anchor="end" size={11} series="lib-c3">strike K = 110</HaloText>
                <g className="fill-ink-muted text-[11px]">
                  {[0, 20, 40, 60].map((t) => (
                    <text key={t} x={c.box.r + 6} y={c.sy((t / 70) * 0.03) + 4}>{t}</text>
                  ))}
                  <text transform={`translate(${c.box.r + 36} ${(c.box.t + c.box.b) / 2}) rotate(90)`} textAnchor="middle" className="text-[12px]" style={{ fill: 'var(--lib-c3)' }}>payoff ($)</text>
                </g>
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Survival function" footer={<>Area = {fmt(areas.shaded, 6)} on [110, 180]; the tail beyond 180 adds {fmt(areas.tail, 6)}, so the full area is {fmt(areas.full, 6)}.</>}>
          <ChartPlot
            x={F43_X}
            y={[0, 1]}
            xTicks={f43Ticks}
            yTicks={[0, 0.25, 0.5, 0.75, 1]}
            yFormat={(v) => v.toFixed(2)}
            xLabel="price at expiry x (dollars)"
            yLabel="P(X > x)"
            label="Survival function 1 − F(x) of the price at expiry falling from 1 at 50 to 0.308 at the strike 110 and almost 0 at 180, with the area under it to the right of 110 shaded, equal to the expected call payoff of about 3.53"
            height={(w) => Math.min(340, Math.max(250, w * 0.7))}
          >
            {(c) => (
              <g>
                <Area pts={shaded} c={c} series="lib-c2" opacity={0.4} />
                <VRule c={c} x={F43.K} series="lib-c3" />
                <Trace pts={surv} c={c} series="lib-c2" width={2.5} />
                <circle cx={c.sx(F43.K)} cy={c.sy(f43Survival(F43.K))} r={4.5} style={{ fill: 'var(--lib-c2)', stroke: 'var(--color-paper)' }} strokeWidth={1.5} />
                <HaloText x={c.sx(F43.K) - 8} y={c.sy(f43Survival(F43.K)) - 8} anchor="end" size={11}>P(X &gt; K) = {fmt(f43Survival(F43.K), 3)}</HaloText>
                <HaloText x={c.sx(150)} y={c.sy(0.2)} anchor="middle" size={11} series="lib-c2">area = E[(X − K)+] ≈ {fmt(areas.shaded, 2)}</HaloText>
              </g>
            )}
          </ChartPlot>
        </Panel>
      </PanelGrid>
      <p className="mt-3 text-sm leading-relaxed text-ink-muted">Payoff at 180: ${f43Payoff(180)}. The lognormal has log-mean μ = ln 100 + 0.02 = 4.6252 and log-volatility σ = 0.15.</p>
    </Fig>
  )
}

/* ───────────── i4-1 ───────────── */

const HATCH_W = 6

function I41() {
  const [mu, setMu] = useState(I41_DEFAULT.mu)
  const [sigma, setSigma] = useState(I41_DEFAULT.sigma)
  const [K, setK] = useState(I41_DEFAULT.K)
  const [overlay, setOverlay] = useState(false)
  const hatchId = `uc11-i41-hatch-${useId().replace(/:/g, '')}`
  const r = useMemo(() => analyzeI41(mu, sigma, K), [mu, sigma, K])
  const st = r.stats
  const reset = () => {
    setMu(I41_DEFAULT.mu)
    setSigma(I41_DEFAULT.sigma)
    setK(I41_DEFAULT.K)
    setOverlay(false)
  }
  // With the overlay on the window extends to the left so that the normal's negative part is visible.
  const xLo = overlay ? Math.min(0, Math.floor((st.mean - 3 * st.sd) * 2) / 2) : 0
  const yMax = overlay ? Math.max(r.yMax, (1.1 * 1) / (st.sd * Math.sqrt(2 * Math.PI))) : r.yMax
  const dens = useMemo(() => sample((y) => lognormalPdf(y, mu, sigma), 1e-6, r.xMax, 500), [mu, sigma, r.xMax])
  const normalPts = useMemo(() => sample((y) => normPdf((y - st.mean) / st.sd) / st.sd, xLo, r.xMax, 400), [st.mean, st.sd, xLo, r.xMax])
  const shade = useMemo(() => (K < r.xMax ? areaUnder(sample((y) => lognormalPdf(y, mu, sigma), K, r.xMax, 200)) : []), [mu, sigma, K, r.xMax])
  const negPart = useMemo(() => (xLo < 0 ? areaUnder(sample((y) => normPdf((y - st.mean) / st.sd) / st.sd, xLo, 0, 80)) : []), [st.mean, st.sd, xLo])
  const xTicks = niceTicks(xLo, r.xMax, 6)
  const yTicks = niceTicks(0, yMax, 4)
  const markers: { key: string; x: number; text: string; dash?: boolean; dot?: boolean; row: number }[] = [
    { key: 'mode', x: st.mode, text: 'mode', dot: true, row: 0 },
    { key: 'median', x: st.median, text: 'median', dash: true, row: 1 },
    { key: 'mean', x: st.mean, text: 'mean', row: 2 },
  ]
  return (
    <Fig
      id="i4-1"
      number="4.4"
      kind="Interactive"
      title="Explore the lognormal distribution and the expected payoff of a call option on it."
      note={<>The curve is the density of a lognormal price with log-mean <InlineMath latex="\mu" /> and log-volatility <InlineMath latex="\sigma" />; the shaded region is where a call with strike <InlineMath latex="K" /> pays off. The two call values, one from the closed form and one from the area under the survival function, always agree. Raising <InlineMath latex="\sigma" /> moves the mean away from the median and raises the call value.</>}
    >
      <ChartPlot
        x={[xLo, r.xMax]}
        y={[0, yMax]}
        xTicks={xTicks}
        yTicks={yTicks}
        yFormat={(v) => fmt(v, 2)}
        xLabel="price y"
        yLabel="density"
        label={`Lognormal density with log-mean ${fmt(mu, 2)} and log-volatility ${fmt(sigma, 2)}: median ${fmt(st.median, 3)}, mode ${fmt(st.mode, 3)}, mean ${fmt(st.mean, 3)}; the region to the right of the strike ${fmt(K, 2)} is shaded, where a call pays off${overlay ? '; a dashed normal density with the same mean and standard deviation is overlaid' : ''}`}
        height={(w) => Math.min(400, Math.max(280, w * 0.6))}
      >
        {(c) => (
          <g>
            <defs>
              <pattern id={hatchId} width={HATCH_W} height={HATCH_W} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <line x1="0" y1="0" x2="0" y2={HATCH_W} style={{ stroke: 'var(--lib-c4)' }} strokeWidth={1.5} />
              </pattern>
            </defs>
            <ClipBox c={c}>
              <Area pts={shade} c={c} series="lib-c3" opacity={0.3} />
              {overlay && negPart.length ? <Area pts={negPart} c={c} fill={`url(#${hatchId})`} opacity={1} /> : null}
              {overlay ? <Trace pts={normalPts} c={c} series="lib-c4" width={2} dashed /> : null}
              <Trace pts={dens} c={c} series="lib-c1" width={2.5} />
              {markers.map((m) => (
                <VRule key={m.key} c={c} x={m.x} series="lib-c2" dashed={!!m.dash} dotted={!!m.dot} width={m.key === 'mean' ? 2 : 1.5} />
              ))}
              {overlay && xLo < 0 ? <VRule c={c} x={0} series="muted" dashed={false} width={1} /> : null}
              <VRule c={c} x={K} series="lib-c3" dashed={false} width={2} />
            </ClipBox>
            {markers.map((m) => (
              <HaloText key={m.key} x={c.sx(m.x) + 4} y={c.box.t + 24 + m.row * 14} size={11} series="lib-c2">{m.text}</HaloText>
            ))}
            <HaloText x={c.sx(K) + 4} y={c.box.t + 24 + 3 * 14} size={11} series="lib-c3" bold>K</HaloText>
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Lognormal density</LegendItem>
        <LegendItem series="lib-c2">Mode (dotted), median (dashed), mean (solid)</LegendItem>
        <LegendItem series="lib-c3">Strike K and the region K &lt; y where the call pays</LegendItem>
        {overlay ? <LegendItem series="lib-c4">Normal density with the same mean and standard deviation (dashed); hatched where the price would be negative</LegendItem> : null}
      </ul>
      <div className="mt-5">
        <ControlGrid max={3}>
          <StrictSliderField name="μ" label="Log-mean μ" value={mu} min={-0.5} max={0.8} step={0.01} onChange={setMu} format={(v) => fmt(v, 2)} />
          <StrictSliderField name="σ" label="Log-volatility σ" value={sigma} min={0.05} max={1} step={0.01} onChange={setSigma} format={(v) => fmt(v, 2)} />
          <StrictSliderField name="K" label="Strike K" value={K} min={0.1} max={5} step={0.01} onChange={setK} format={(v) => fmt(v, 2)} />
        </ControlGrid>
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
          <span className="flex items-center gap-2 text-sm text-ink-muted">
            Show normal with same mean and sd
            <Toggle label="Show normal with same mean and sd" options={[{ value: 'off', label: 'Off' }, { value: 'on', label: 'On' }]} value={overlay ? 'on' : 'off'} onChange={(v) => setOverlay(v === 'on')} />
          </span>
          <ResetButton onClick={reset} />
        </div>
      </div>
      <Lines>
        {r.capped ? <p role="status" className="font-semibold">plot truncated at {X_MAX_CAP}</p> : null}
        {r.farOutOfTheMoney ? <p role="status" className="font-semibold">strike far out of the money: call value below 10⁻⁶</p> : null}
        {!r.converged ? <p role="status" className="font-semibold text-accent">numerical integration not converged</p> : null}
      </Lines>
      <div className="mt-3">
        <StatGrid cols={4}>
          <Stat label="Median e^μ" value={fmt(st.median, 6)} />
          <Stat label="Mode e^(μ − σ²)" value={fmt(st.mode, 6)} />
          <Stat label="Mean" value={fmt(st.mean, 6)} />
          <Stat label="Standard deviation" value={fmt(st.sd, 6)} />
          <Stat label="Skewness" value={fmt(st.skewness, 4)} />
          <Stat label="Kurtosis (excess)" value={fmt(st.kurtosis, 4)} />
          <Stat label="P(X > K)" value={fmt(r.pExceed, 6)} />
          <Stat label="Call value (Corollary 4.5)" value={fmt(r.C, 6)} emphasis />
          <Stat label="Call value (area under survival curve)" value={r.converged ? fmt(r.Cnum, 6) : 'not converged'} emphasis />
          <Stat label="Difference |C − C_num|" value={sci(r.diff)} />
          {overlay ? (
            <>
              <Stat label="Normal with same mean and sd: call value" value={fmt(r.CN, 6)} />
              <Stat label="Normal: probability of a negative price" value={fmt(r.pNegative, 6)} />
            </>
          ) : null}
        </StatGrid>
      </div>
    </Fig>
  )
}

/* ───────────── f4-4 ───────────── */

const lg = Math.log10

function F44() {
  const exact = useMemo(() => F44_N.map((n) => [lg(n), lg(exactMiss(n))] as [number, number]), [])
  const over = useMemo(() => sample((t) => lg(chebyshevBound(10 ** t)), 1, lg(25), 80), [])
  const under = useMemo(() => sample((t) => lg(chebyshevBound(10 ** t)), lg(25), 3, 140), [])
  const nTicks = [10, 20, 50, 100, 200, 500, 1000]
  const yTicks = [-10, -8, -6, -4, -2, 0]
  return (
    <Fig
      id="f4-4"
      number="4.5"
      title="Chebyshev's bound and the exact probability that the fraction of heads misses one half by more than 0.1."
      note={<>For <InlineMath latex="n" /> fair coin flips, the dots show the exact probability that the fraction of heads is more than 0.1 away from one half, and the dashed curve shows Chebyshev's guarantee <InlineMath latex="25/n" />. Both tend to zero, but the true probability is smaller by a factor of about 7 at <InlineMath latex="n = 100" /> and by more than <InlineMath latex="10^{8}" /> at <InlineMath latex="n = 1000" />.</>}
    >
      <ChartPlot
        x={[1, 3]}
        y={[-10, lg(3)]}
        xTicks={nTicks.map(lg)}
        yTicks={yTicks}
        xFormat={(v) => String(Math.round(10 ** v))}
        yFormat={(v) => (v === 0 ? '1' : `1e${String(v).replace('-', '−')}`)}
        xLabel="number of flips n (log scale)"
        yLabel="probability (log scale)"
        label="Log-log plot against the number of flips n from 10 to 1000: Chebyshev's bound 25 over n as a dashed curve, faded where it exceeds probability 1 (for n below 25), and the exact binomial probability at n = 10, 25, 50, 100, 200, 400 and 1000 as dots joined by lines, falling from 0.344 to 1.8 times 10 to the minus 10"
        height={(w) => Math.min(420, Math.max(300, w * 0.66))}
      >
        {(c) => (
          <g>
            <HRule c={c} y={0} series="muted" dashed={false} width={1} />
            <Trace pts={over} c={c} series="lib-c3" width={2} dashed opacity={0.35} />
            <Trace pts={under} c={c} series="lib-c3" width={2.25} dashed />
            <Trace pts={exact} c={c} series="lib-c1" width={1.25} />
            {exact.map(([x, y], i) => (
              <circle key={i} cx={c.sx(x)} cy={c.sy(y)} r={4} style={{ fill: 'var(--lib-c1)', stroke: 'var(--color-paper)' }} strokeWidth={1.25}>
                <title>{`n = ${F44_N[i]}: exact ${exactMiss(F44_N[i]).toExponential(3)}, bound ${chebyshevBound(F44_N[i])}`}</title>
              </circle>
            ))}
            <HaloText x={c.box.l + 6} y={c.sy(0) + 14} size={11} series="muted">probability 1</HaloText>
            <HaloText x={c.sx(1.02)} y={c.sy(lg(2.5)) - 10} size={11} series="lib-c3">bound &gt; 1: says nothing</HaloText>
            <HaloText x={c.sx(2.0)} y={c.sy(lg(0.25)) - 12} size={11} series="lib-c3">Chebyshev bound 25/n</HaloText>
            <HaloText x={c.sx(1.62)} y={c.sy(-5.5)} size={11} series="lib-c1">exact binomial probability</HaloText>
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Exact binomial probability at n = 10, 25, 50, 100, 200, 400, 1000: 0.3438, 0.2295, 0.1189, 0.0352, 0.003635, 4.8e−5, 1.8e−10</LegendItem>
        <LegendItem series="lib-c3">Chebyshev bound 25/n (not clipped at 1; faded where it exceeds 1)</LegendItem>
      </ul>
    </Fig>
  )
}

/* ───────────── i4-2 ───────────── */

const I42_DEFAULT = { kind: 'exponential' as StepKind, n: 10, p: 0.3 }

function I42() {
  const [kind, setKind] = useState<StepKind>(I42_DEFAULT.kind)
  const [n, setN] = useState(I42_DEFAULT.n)
  const [p, setP] = useState(I42_DEFAULT.p)
  const [seenBernoulli, setSeen] = useState(false)
  const r = useMemo(() => analyzeClt(kind, n, p), [kind, n, p])
  const phi = useMemo(() => sample(normPdf, -4, 4, 240), [])
  const yMax = cltYMax(r)
  const yTicks = niceTicks(0, yMax, 4)
  const choose = (k: StepKind) => {
    if (k === 'bernoulli' && !seenBernoulli) {
      setSeen(true)
      setN(20)
    }
    setKind(k)
  }
  const reset = () => {
    setKind(I42_DEFAULT.kind)
    setN(I42_DEFAULT.n)
    setP(I42_DEFAULT.p)
    setSeen(false)
  }
  const curve = r.curve
  // the region z ≤ 1 under the exact density
  const shade = curve ? areaUnder([...curve.filter(([z]) => z < 1), [1, expZDensity(n, 1)] as [number, number]]) : []
  const corner = kind === 'exponential' ? `Exponential(1), n = ${n}` : `Bernoulli(${fmt(p, 2)}), n = ${n}`
  const barW = r.kind === 'bernoulli' ? 1 / Math.sqrt(r.npq) : 0
  return (
    <Fig
      id="i4-2"
      number="4.6"
      kind="Interactive"
      title="Watch the standardized sum of n independent steps approach the normal distribution."
      note={<>The curve or bars show the exact distribution of the standardized sum of <InlineMath latex="n" /> independent steps; the dashed curve is the standard normal. As <InlineMath latex="n" /> grows the two converge, as the central limit theorem asserts, and the readouts show the skewness shrinking like <InlineMath latex="1/\sqrt n" />.</>}
    >
      <ChartPlot
        x={[-4, 4]}
        y={[0, yMax]}
        xTicks={[-4, -3, -2, -1, 0, 1, 2, 3, 4]}
        yTicks={yTicks}
        yFormat={(v) => fmt(v, 2)}
        xLabel="z = (S_n − nμ)/√(nσ²)"
        yLabel="density"
        label={`Exact distribution of the standardized sum for ${corner} compared with the standard normal density; the area for z up to 1 is shaded: exact probability ${fmt(r.exactCdf, 6)} against ${fmt(r.phi1, 6)}`}
        height={(w) => Math.min(400, Math.max(280, w * 0.6))}
      >
        {(c) => (
          <g>
            <ClipBox c={c}>
              {curve ? <Area pts={shade} c={c} series="lib-c1" opacity={0.18} /> : null}
              {r.bars.map((b) => (
                <rect key={b.k} x={c.sx(b.z - barW / 2)} y={c.sy(b.height)} width={Math.max(0.5, c.sx(b.z + barW / 2) - c.sx(b.z - barW / 2))} height={Math.max(0, c.sy(0) - c.sy(b.height))} style={{ fill: 'var(--lib-c1)', fillOpacity: b.inCdf ? 0.55 : 0.25, stroke: 'var(--lib-c1)' }} strokeWidth={0.75} />
              ))}
              {curve ? <Trace pts={curve} c={c} series="lib-c1" width={2.5} /> : null}
              <Trace pts={phi} c={c} series="lib-c2" width={2} dashed />
              <VRule c={c} x={1} series="lib-c4" dashed={false} width={2} />
            </ClipBox>
            <HaloText x={c.sx(1) + 5} y={c.box.t + 24} size={11} series="lib-c4">z = 1</HaloText>
            <HaloText x={c.box.r - 4} y={c.box.t + 14} anchor="end" size={12} bold>{corner}</HaloText>
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">{kind === 'exponential' ? 'Exact density of Z_n (Gamma(n, 1) rescaled); shaded for z ≤ 1' : 'Exact probabilities as bars of area P(S_n = k); darker bars have z ≤ 1'}</LegendItem>
        <LegendItem series="lib-c2">Standard normal density φ(z) (dashed)</LegendItem>
        <LegendItem series="lib-c4">z = 1</LegendItem>
      </ul>
      <div className="mt-5">
        <ControlGrid max={2}>
          <div className="space-y-2">
            <p className="label-mono text-ink-muted">Step distribution</p>
            <Toggle label="Step distribution" options={[{ value: 'exponential', label: 'Exponential(1)' }, { value: 'bernoulli', label: 'Bernoulli(p)' }]} value={kind} onChange={(v) => choose(v as StepKind)} />
          </div>
          <div />
          <StrictSliderField name="n" label="Number of steps n" value={n} min={1} max={200} step={1} onChange={setN} format={(v) => String(v)} />
          <Inactive off={kind !== 'bernoulli'} onUse={() => choose('bernoulli')}>
            <StrictSliderField name="p" label="Bernoulli p (Bernoulli only)" value={p} min={0.01} max={0.99} step={0.01} onChange={setP} format={(v) => fmt(v, 2)} />
          </Inactive>
        </ControlGrid>
        <div className="mt-5 flex flex-wrap items-center gap-2">
          {[1, 10, 100].map((m) => (
            <button key={m} type="button" onClick={() => setN(m)} aria-pressed={n === m} className={`label-mono rounded-sm border border-line-strong px-3 py-1.5 transition-colors ${n === m ? 'bg-ink text-paper' : 'text-ink-muted hover:text-ink'}`}>
              n = {m}
            </button>
          ))}
          <ResetButton onClick={reset} />
        </div>
      </div>
      <Lines>
        {r.fewTrials ? <p role="status" className="font-semibold">few effective trials: normal approximation is rough</p> : null}
        {kind === 'bernoulli' && r.outside > 0 ? <p>probability outside the window: {fmt(r.outside, 6)}</p> : null}
        {kind === 'exponential' && n === 1 ? <p>For n = 1 the density of Z₁ is e^−(1+z) for z &gt; −1 and 0 below: it jumps at z = −1.</p> : null}
      </Lines>
      <div className="mt-3">
        <StatGrid cols={3}>
          <Stat label="Exact P(Z_n ≤ 1)" value={fmt(r.exactCdf, 6)} emphasis />
          <Stat label="Φ(1)" value={fmt(r.phi1, 6)} />
          <Stat label="Difference" value={signed(r.diff, 6)} />
          <Stat label="Skewness of S_n" value={fmt(r.skewness, 6)} />
          <Stat label="Excess kurtosis of S_n" value={fmt(r.excessKurtosis, 6)} />
          {kind === 'bernoulli' ? <Stat label="n p (1 − p)" value={fmt(r.npq, 4)} /> : null}
        </StatGrid>
      </div>
    </Fig>
  )
}

/* ───────────── dispatcher ───────────── */

export function Ch04Visual({ id }: { id: string }) {
  switch (id) {
    case 'f4-1':
      return <F41 />
    case 'f4-2':
      return <Fig42 />
    case 'f4-3':
      return <Fig43 />
    case 'i4-1':
      return <I41 />
    case 'f4-4':
      return <F44 />
    case 'i4-2':
      return <I42 />
    default:
      return null
  }
}
