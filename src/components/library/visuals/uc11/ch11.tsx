import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, Toggle } from '@/components/long-form/chart-kit'
import { InlineMath } from '@/components/portable-text/math'
import { Arrow, LegendItem, Plane, PlaneText, Poly, PolyLine, StrictSliderField, Swatch, WidthBox, fmt, type Vec2 } from '@/components/library/viz-kit'
import { ChartPlot, HaloText, type ChartCtx } from '@/components/library/prob-kit'
import { Badge, Fig, Lines, Panel, PanelGrid, PlaneMarker } from './shared'
import { Area, ClipBox, HRule, PixelArrow, Trace, sample } from './chart'
import { ChartMarker } from './bars'
import { SBar } from './draw'
import {
  F111_ASSETS,
  F111_RHOS,
  F112,
  F112_DRIFT,
  F113_POINTS,
  I111_DEFAULT,
  I112_DEFAULT,
  RULE_8020,
  amplification,
  frontier,
  gaussTail,
  loopGain,
  loopStatus,
  minVarWeight,
  mix,
  partialSums,
  powerTail,
  sharpe,
  tangent,
  tippingFraction,
  K_8020,
  type TwoAsset,
} from './math-ch11'

const range = (a: number, b: number) => `Allowed range: ${a} to ${b}`
const pct = (v: number, d = 2) => `${fmt(v * 100, d)}%`
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹'
const sup = (n: number) => (n < 0 ? '⁻' : '') + String(Math.abs(n)).split('').map((c) => SUP[Number(c)]).join('')
const sci = (p: number) => {
  if (p >= 0.01) return fmt(p, p >= 0.1 ? 3 : 5)
  const e = Math.floor(Math.log10(p))
  return `${fmt(p / 10 ** e, 2)}×10${sup(e)}`
}

/* ───────────── f11-1 ───────────── */

const RHO_SERIES = ['lib-c1', 'lib-c2', 'lib-c3', 'lib-c4'] as const
const RHO_LABEL = (r: number) => (r === 1 ? 'ρ = 1' : r === -1 ? 'ρ = −1' : `ρ = ${r}`)

function F111Fig() {
  const curves = useMemo(
    () =>
      F111_RHOS.map((rho) => {
        const a: TwoAsset = { ...F111_ASSETS, rho }
        const pts = frontier(a)
        // ρ = −1 reaches σ = 0 at w1 = 2/3 (between grid points): insert the vertex so it is two straight segments
        const vertex = minVarWeight(a)
        const full = rho === -1 && vertex !== null ? [...pts, { w1: vertex, ...mix(a, vertex) }].sort((p, q) => q.w1 - p.w1) : pts.slice().sort((p, q) => q.w1 - p.w1)
        const wMin = Math.min(1, Math.max(0, minVarWeight(a) ?? 1))
        const eff = full.filter((p) => p.w1 <= wMin + 1e-12)
        const mv = mix(a, wMin)
        const at64 = mix(a, 0.6)
        return { rho, a, line: full.map((p) => [p.sigma, p.R] as [number, number]), eff: eff.map((p) => [p.sigma, p.R] as [number, number]), mv, wMin, at64 }
      }),
    [],
  )
  return (
    <Fig
      id="f11-1"
      number="11.1"
      title="With the same two assets, the lower the correlation, the further left the frontier bends."
      note="Each curve is traced by moving the weight from asset 1 to asset 2. The expected return is the same average on every curve; only the volatility of each mix changes with the correlation."
    >
      <ChartPlot
        x={[0, 0.22]}
        y={[0.03, 0.11]}
        xTicks={(w) => (w < 440 ? [0, 0.04, 0.08, 0.12, 0.16, 0.2] : Array.from({ length: 12 }, (_, i) => i * 0.02))}
        yTicks={[0.03, 0.04, 0.05, 0.06, 0.07, 0.08, 0.09, 0.1, 0.11]}
        xFormat={(v) => `${Math.round(v * 100)}%`}
        yFormat={(v) => `${Math.round(v * 100)}%`}
        xLabel="volatility σₚ"
        yLabel="expected return Rₚ"
        height={(w) => Math.min(430, Math.max(300, w * 0.68))}
        label="Expected return against volatility for mixes of asset 1 (10 percent volatility, 4 percent return) and asset 2 (20 percent volatility, 10 percent return) for correlations 1, 0.3, 0 and −1. The correlation 1 curve is a straight line, lower correlations bow further left and the correlation −1 curve touches zero volatility at a 6 percent return. A dotted line at 6.4 percent return meets the curves at volatilities 14.00, 11.35, 10.00 and 2.00 percent."
      >
        {(c) => (
          <g>
            <ClipBox c={c}>
              <HRule c={c} y={0.064} series="muted" dashed={false} dotted width={1.5} />
              {curves.map((k, i) => (
                <g key={k.rho}>
                  <Trace pts={k.line} c={c} series={RHO_SERIES[i]} width={1.75} />
                  <Trace pts={k.eff} c={c} series={RHO_SERIES[i]} width={4.5} />
                </g>
              ))}
            </ClipBox>
            {curves.map((k, i) => (k.rho === 1 ? null : <ChartMarker key={`mv${k.rho}`} c={c} at={[k.mv.sigma, k.mv.R]} shape="ring" series={RHO_SERIES[i]} size={5} title={`Minimum variance, ${RHO_LABEL(k.rho)}`} />))}
            {curves.map((k, i) => (
              <ChartMarker key={`p${k.rho}`} c={c} at={[k.at64.sigma, 0.064]} shape="square" series={RHO_SERIES[i]} size={3.5} title={`${RHO_LABEL(k.rho)}: σ = ${pct(k.at64.sigma)} at R = 6.40%`} />
            ))}
            {curves.map((k, i) => (
              <HaloText key={`l${k.rho}`} x={c.sx(k.at64.sigma)} y={c.sy(0.064) + (i % 2 === 0 ? 17 : -9)} anchor="middle" size={11} series={RHO_SERIES[i]} bold>
                {pct(k.at64.sigma)}
              </HaloText>
            ))}
            <ChartMarker c={c} at={[0.1, 0.04]} shape="circle" series="lib-ink" size={5.5} title="Asset 1" />
            <ChartMarker c={c} at={[0.2, 0.1]} shape="circle" series="lib-ink" size={5.5} title="Asset 2" />
            <HaloText x={c.sx(0.1) + 9} y={c.sy(0.04) + 4} size={12} bold>Asset 1</HaloText>
            <HaloText x={c.sx(0.2) - 9} y={c.sy(0.1) + 16} anchor="end" size={12} bold>Asset 2</HaloText>
            <HaloText x={c.sx(0.025)} y={c.sy(0.1) - 4} size={11} series="muted">thick = efficient frontier</HaloText>
            <HaloText x={c.sx(0.212)} y={c.sy(0.064) - 6} anchor="end" size={11} series="muted">Rₚ = 6.4%</HaloText>
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        {curves.map((k, i) => (
          <LegendItem key={k.rho} series={RHO_SERIES[i]}>
            {RHO_LABEL(k.rho)}
            {k.rho === 1 ? ': straight line' : k.rho === -1 ? ': two straight segments, touching σ = 0 at w₁ = 2/3' : ''}
            {k.rho === 1 ? '' : `; minimum variance (hollow) σ = ${pct(k.mv.sigma)}, R = ${pct(k.mv.R)}`}; at w₁ = 0.6 (R = 6.4%): σ = {pct(k.at64.sigma)}
          </LegendItem>
        ))}
        <li>Dots: asset 1 (σ = 10%, R = 4%) and asset 2 (σ = 20%, R = 10%). Thick part of each curve: the efficient frontier, above the minimum-variance point.</li>
      </ul>
    </Fig>
  )
}

/* ───────────── i11-1 ───────────── */

type I111 = typeof I111_DEFAULT

function I111Fig() {
  const [s, setS] = useState<I111>(I111_DEFAULT)
  const set = (p: Partial<I111>) => setS((o) => ({ ...o, ...p }))
  const a = useMemo<TwoAsset>(() => ({ R1: s.R1, R2: s.R2, s1: s.s1, s2: s.s2, rho: s.rho }), [s.R1, s.R2, s.s1, s.s2, s.rho])
  const pts = useMemo(() => frontier(a, -0.5, 1.5, 0.01), [a])
  const cur = mix(a, s.w1)
  const wMin = minVarWeight(a)
  const mv = wMin === null ? null : mix(a, wMin)
  const tan = useMemo(() => tangent(a, s.rf), [a, s.rf])
  const shortLeft = pts.filter((p) => p.w1 <= 0 + 1e-9).map((p) => [p.sigma, p.R] as [number, number])
  const mid = pts.filter((p) => p.w1 >= -1e-9 && p.w1 <= 1 + 1e-9).map((p) => [p.sigma, p.R] as [number, number])
  const shortRight = pts.filter((p) => p.w1 >= 1 - 1e-9).map((p) => [p.sigma, p.R] as [number, number])
  const sh = sharpe(cur.R, cur.sigma, s.rf)
  const rho1 = Math.abs(s.rho - 1) < 1e-9
  const sameSigma = Math.abs(s.s1 - s.s2) < 1e-9
  const calEnd: [number, number] | null = tan.kind === 'ok' && tan.sigma! > 1e-9 ? [0.3, s.rf + ((tan.R! - s.rf) / tan.sigma!) * 0.3] : null
  const tanText = tan.kind === 'singular' || tan.kind === 'zeroDenominator' ? 'no tangent portfolio exists for these inputs' : tan.kind === 'rfAboveBoth' ? 'risk-free rate above both assets: no long tangent portfolio' : null
  return (
    <Fig
      id="i11-1"
      number="11.2"
      kind="Interactive"
      title="Move along the two-asset frontier, find the minimum-variance mix, and add a risk-free asset."
      note="The curve shows every mix of the two assets; the circle marks the current weights. The dashed line is the capital allocation line from the risk-free rate through the tangent portfolio; its slope is the Sharpe ratio. Weights outside 0 to 1 mean a short position."
    >
      <ChartPlot
        x={[0, 0.3]}
        y={[0, 0.15]}
        xTicks={(w) => (w < 440 ? [0, 0.1, 0.2, 0.3] : [0, 0.05, 0.1, 0.15, 0.2, 0.25, 0.3])}
        yTicks={[0, 0.03, 0.06, 0.09, 0.12, 0.15]}
        xFormat={(v) => `${Math.round(v * 100)}%`}
        yFormat={(v) => `${Math.round(v * 100)}%`}
        xLabel="volatility σₚ"
        yLabel="expected return Rₚ"
        height={(w) => Math.min(430, Math.max(300, w * 0.66))}
        label={`Frontier of the two assets with the current mix at volatility ${pct(cur.sigma)} and return ${pct(cur.R)}${mv ? `, the minimum-variance portfolio at volatility ${pct(mv.sigma)} and return ${pct(mv.R)}` : ''}${tan.kind === 'ok' && s.showRf ? `, and the capital allocation line from the risk-free rate ${pct(s.rf)} through the tangent portfolio` : ''}. Parts of the curve with a short position are dashed.`}
      >
        {(c) => (
          <g>
            <ClipBox c={c}>
              <Trace pts={shortLeft} c={c} series="lib-c1" width={2.5} dashed />
              <Trace pts={shortRight} c={c} series="lib-c1" width={2.5} dashed />
              <Trace pts={mid} c={c} series="lib-c1" width={3} />
              {s.showRf && calEnd ? <Trace pts={[[0, s.rf], calEnd]} c={c} series="lib-c4" width={2} dashed /> : null}
            </ClipBox>
            {s.showRf ? <ChartMarker c={c} at={[0, s.rf]} shape="square" series="lib-c4" size={4} title="Risk-free asset" /> : null}
            {mv && wMin !== null ? <ChartMarker c={c} at={[mv.sigma, mv.R]} shape="diamond" series="lib-c3" size={5} title="Minimum-variance portfolio" /> : null}
            {s.showRf && tan.kind === 'ok' ? <ChartMarker c={c} at={[tan.sigma!, tan.R!]} shape="cross" series="lib-c4" size={5} title="Tangent portfolio" /> : null}
            <ChartMarker c={c} at={[s.s1, s.R1]} shape="circle" series="lib-ink" size={5} title="Asset 1" />
            <ChartMarker c={c} at={[s.s2, s.R2]} shape="circle" series="lib-ink" size={5} title="Asset 2" />
            <ChartMarker c={c} at={[cur.sigma, cur.R]} shape="ring" series="lib-c2" size={6.5} title="Current mix" />
            <HaloText x={c.sx(s.s1) + 8} y={c.sy(s.R1) + 16} size={12} bold>Asset 1</HaloText>
            <HaloText x={c.sx(s.s2) + 8} y={c.sy(s.R2) - 8} size={12} bold>Asset 2</HaloText>
            {shortRight.length > 3 && s.w1 !== 99 ? <HaloText x={c.box.r - 4} y={c.box.t + 14} anchor="end" size={11} series="muted">dashed: short position</HaloText> : null}
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Frontier for w₁ from −0.5 to 1.5 (dashed where w₁ &lt; 0 or w₁ &gt; 1: short position)</LegendItem>
        <LegendItem series="lib-c2">Current mix (hollow circle)</LegendItem>
        <LegendItem series="lib-c3">Minimum-variance portfolio (diamond){mv ? '' : ': not unique for these inputs, marker hidden'}</LegendItem>
        <LegendItem series="lib-c4">Capital allocation line (dashed) through the tangent portfolio (cross){s.showRf ? '' : '; hidden: risk-free asset off'}</LegendItem>
        <li>Black dots: asset 1 and asset 2.</li>
      </ul>
      <div className="mt-5">
        <ControlGrid max={2}>
          <StrictSliderField name="ρ" message={range(-1, 1)} label="Correlation ρ" value={s.rho} min={-1} max={1} step={0.05} format={(v) => fmt(v, 2)} onChange={(v) => set({ rho: v })} />
          <StrictSliderField name="w₁" message={range(-0.5, 1.5)} label="Weight w₁ on asset 1" value={s.w1} min={-0.5} max={1.5} step={0.01} unit="fraction" format={(v) => fmt(v, 2)} onChange={(v) => set({ w1: v })} />
          <StrictSliderField name="σ₁" message={range(0.02, 0.4)} label="Volatility σ₁" value={s.s1} min={0.02} max={0.4} step={0.01} format={(v) => fmt(v, 2)} onChange={(v) => set({ s1: v })} />
          <StrictSliderField name="σ₂" message={range(0.02, 0.4)} label="Volatility σ₂" value={s.s2} min={0.02} max={0.4} step={0.01} format={(v) => fmt(v, 2)} onChange={(v) => set({ s2: v })} />
          <StrictSliderField name="R₁" message={range(0, 0.2)} label="Return R₁" value={s.R1} min={0} max={0.2} step={0.005} format={(v) => fmt(v, 3)} onChange={(v) => set({ R1: v })} />
          <StrictSliderField name="R₂" message={range(0, 0.2)} label="Return R₂" value={s.R2} min={0} max={0.2} step={0.005} format={(v) => fmt(v, 3)} onChange={(v) => set({ R2: v })} />
          <StrictSliderField name="R_f" message={range(0, 0.06)} label="Risk-free rate R_f" value={s.rf} min={0} max={0.06} step={0.005} format={(v) => fmt(v, 3)} onChange={(v) => set({ rf: v })} />
        </ControlGrid>
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
          <span className="flex items-center gap-2 text-sm text-ink-muted">
            Show risk-free asset
            <Toggle label="Show risk-free asset" options={[{ value: 'on', label: 'On' }, { value: 'off', label: 'Off' }]} value={s.showRf ? 'on' : 'off'} onChange={(v) => set({ showRf: v === 'on' })} />
          </span>
          <ResetButton onClick={() => setS(I111_DEFAULT)} />
        </div>
      </div>
      <div className="mt-4" aria-live="polite">
        <StatGrid cols={3}>
          <Stat label="Current Rₚ" value={pct(cur.R)} />
          <Stat label="Current σₚ" value={pct(cur.sigma)} />
          <Stat label="Sharpe (Rₚ − R_f)/σₚ" value={sh === null ? '— (σₚ = 0)' : fmt(sh, 3)} />
          <Stat label="Minimum-variance w₁" value={wMin === null ? 'minimum variance not unique' : fmt(wMin, 4)} sub={rho1 && wMin !== null ? 'no diversification' : undefined} />
          <Stat label="Min-variance return" value={mv ? pct(mv.R) : '—'} />
          <Stat label="Min-variance volatility" value={mv ? pct(mv.sigma) : '—'} />
          {s.showRf ? (
            tan.kind === 'ok' ? (
              <>
                <Stat label="Tangent weights (w₁, w₂)" value={`${pct(tan.w1!, 1)}, ${pct(tan.w2!, 1)}`} sub={`${fmt(tan.w1!, 4)}, ${fmt(tan.w2!, 4)}`} />
                <Stat label="Tangent return" value={pct(tan.R!)} />
                <Stat label="Tangent volatility" value={pct(tan.sigma!)} />
                <Stat label="Tangent Sharpe" value={tan.sharpe === undefined ? '—' : fmt(tan.sharpe, 3)} />
              </>
            ) : (
              <Stat label="Tangent portfolio" value={tanText ?? '—'} />
            )
          ) : null}
        </StatGrid>
      </div>
      <Lines>
        {wMin === null ? <p role="status">Minimum variance not unique (ρ = 1 and σ₁ = σ₂): its marker is hidden.</p> : null}
        {rho1 && !sameSigma ? <p role="status">ρ = 1: no diversification — the minimum-variance weight sits at the boundary or beyond.</p> : null}
        {s.showRf && tanText ? <p role="status">{tanText}.</p> : null}
        {s.w1 < 0 || s.w1 > 1 ? <p role="status">Short position: w₁ = {fmt(s.w1, 2)}, w₂ = {fmt(1 - s.w1, 2)}.</p> : null}
      </Lines>
    </Fig>
  )
}

/* ───────────── f11-2 ───────────── */

const SLOTS = ['Start', 'Year 1', 'After', 'Year 2']

function SleeveChart({ bars, label, notes }: { bars: { slot: number; a1: number; a2: number }[]; label: string; notes: (c: ChartCtx) => ReactNode }) {
  return (
    <ChartPlot
      x={[-0.6, 3.6]}
      y={[0, 1.8]}
      xTicks={[0, 1, 2, 3]}
      yTicks={[0, 0.2, 0.4, 0.6, 0.8, 1, 1.2, 1.4, 1.6, 1.8]}
      xFormat={(v) => SLOTS[v]}
      yFormat={(v) => fmt(v, 1)}
      yLabel="portfolio value"
      height={(w) => Math.min(380, Math.max(280, w * 0.75))}
      label={label}
    >
      {(c) => (
        <g>
          <HRule c={c} y={1} series="muted" width={1.25} />
          {bars.map((b) => (
            <g key={b.slot}>
              <SBar c={c} x={b.slot} w={0.62} from={0} to={b.a1} series="lib-c1" opacity={0.9} title={`Asset 1: ${fmt(b.a1, 4)}`} />
              <SBar c={c} x={b.slot} w={0.62} from={b.a1} to={b.a1 + b.a2} series="lib-c2" opacity={0.9} title={`Asset 2: ${fmt(b.a2, 4)}`} />
              <HaloText x={c.sx(b.slot)} y={c.sy(b.a1 + b.a2) - 6} anchor="middle" size={12} bold>{fmt(b.a1 + b.a2, b.a1 + b.a2 === 1.5625 ? 4 : 2)}</HaloText>
            </g>
          ))}
          {notes(c)}
        </g>
      )}
    </ChartPlot>
  )
}

function F112Fig() {
  const h = F112.hold
  const r = F112.rebalance
  return (
    <Fig
      id="f11-2"
      number="11.3"
      title="The same two years, with and without rebalancing, end at 0 percent and at 56.25 percent."
      note="Bars show the value of each asset sleeve inside the portfolio. Without rebalancing the portfolio drifts to 80 percent in the asset about to halve; rebalancing keeps the initial equal sizing."
    >
      <PanelGrid>
        <Panel title="Buy and hold" footer="Year returns +25%, −20%; two-year return 0%. After year 1 the weights have drifted to 80/20.">
          <SleeveChart
            label="Buy and hold: stacked bars of the two asset sleeves. Start 0.5 and 0.5; end of year 1 values 1.00 and 0.25, total 1.25; end of year 2 values 0.50 and 0.50, total 1.00, back at the break-even line."
            bars={[{ slot: 0, ...h.start }, { slot: 1, ...h.y1 }, { slot: 3, ...h.y2 }]}
            notes={(c) => (
              <g>
                <PixelArrow x1={c.sx(1.4)} x2={c.sx(2.6)} y={c.sy(1.55)} series="lib-ink" />
                <HaloText x={c.sx(2)} y={c.sy(1.55) - 7} anchor="middle" size={11} series="muted">drift 80/20</HaloText>
                <HaloText x={c.sx(2)} y={c.sy(0.5)} anchor="middle" size={11} series="muted">no trade</HaloText>
              </g>
            )}
          />
        </Panel>
        <Panel title="Rebalance to 50/50 after year 1" footer="Year returns +25%, +25%; two-year return +56.25%.">
          <SleeveChart
            label="Rebalancing: stacked bars. Start 0.5 and 0.5; end of year 1 before rebalancing 1.00 and 0.25, total 1.25; after rebalancing 0.625 and 0.625; end of year 2 values 0.3125 and 1.25, total 1.5625."
            bars={[{ slot: 0, ...r.start }, { slot: 1, ...r.y1 }, { slot: 2, ...r.after }, { slot: 3, ...r.y2 }]}
            notes={(c) => (
              <g>
                <PixelArrow x1={c.sx(1.35)} x2={c.sx(1.65)} y={c.sy(1.55)} series="lib-ink" />
                <HaloText x={c.sx(1.5)} y={c.sy(1.55) - 7} anchor="middle" size={11} series="muted">trade</HaloText>
              </g>
            )}
          />
        </Panel>
      </PanelGrid>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Asset 1: +100% in year 1, −50% in year 2</LegendItem>
        <LegendItem series="lib-c2">Asset 2: −50% in year 1, +100% in year 2</LegendItem>
        <li>Grey line: break-even 1.0. “Year 1” = end of year 1 before rebalancing; “After” = after rebalancing. Right panel trade: sell asset 1 (1.00 → {fmt(r.after.a1, 3)}), buy asset 2 ({fmt(r.y1.a2, 2)} → {fmt(r.after.a2, 3)}). Left-panel weight of asset 1 after year 1: {fmt(F112_DRIFT * 100, 0)}%.</li>
      </ul>
    </Fig>
  )
}

/* ───────────── f11-3 ───────────── */

const GL_SERIES = ['lib-c1', 'lib-c2', 'lib-c3'] as const

function F113Fig() {
  const pts = F113_POINTS
  const off: Record<string, { o: Vec2; a: 'start' | 'end' }> = { X: { o: [-9, 17], a: 'end' }, Y: { o: [10, 16], a: 'start' }, C: { o: [-10, -8], a: 'end' } }
  return (
    <Fig
      id="f11-3"
      number="11.4"
      title="On the gain-loss plane, investments with the same Sharpe ratio can sit on different lines."
      note="Each point is an investment: expected loss across, expected gain up, both counted as positive numbers. X and Y have equal mean and volatility but different gain-loss ratios; C has higher volatility than X and is better."
    >
      <WidthBox>
        {(width) => {
          const narrow = width < 300
          return (
      <Plane x={[0, 1.4]} y={[0, 1.4]} tickStep={0.2} maxHeight={460} axisLabels={['expected loss L', 'expected gain G']} label="Gain-loss plane with expected loss on the horizontal axis and expected gain on the vertical axis, both from 0 to 1.4. A dashed 45 degree line G = L marks zero expected return and the region below it is negative expected return. Rays from the origin pass through X at (0.80, 1.00), Y at (0.92, 1.12) and C at (0.80, 1.20), with ratios (G − L)/(G + L) of 0.111, 0.098 and 0.200.">
        <Poly pts={[[0, 0], [1.4, 0], [1.4, 1.4]]} series="lib-ink" opacity={0.07} width={0} />
        <PolyLine pts={[[0, 0], [1.4, 1.4]]} series="lib-ink" width={1.75} dashed />
        {pts.map((p, i) => {
          const k = Math.min(1.4 / p.L, 1.4 / p.G)
          return <PolyLine key={p.name} pts={[[0, 0], [p.L * k, p.G * k]]} series={GL_SERIES[i]} width={1.25} opacity={0.7} />
        })}
        <Arrow from={[0.8, 1.0]} to={[0.8, 1.17]} series="lib-ink" width={2} />
        <PlaneText at={[0.62, 1.09]} anchor="end" className="fill-ink-muted text-[12px]">{narrow ? 'larger win' : 'same loss, larger win'}</PlaneText>
        <PlaneText at={[1.38, 1.38]} anchor="end" offset={[0, 16]} className="fill-ink-muted text-[12px]">{narrow ? 'G = L' : 'G = L: zero expected return'}</PlaneText>
        <PlaneText at={[1.38, 0.3]} anchor="end" className="fill-ink-muted text-[12px]">{narrow ? 'negative' : 'negative expected return'}</PlaneText>
        {pts.map((p, i) => (
          <g key={p.name}>
            <PlaneMarker at={[p.L, p.G]} shape="circle" series={GL_SERIES[i]} size={5.5} title={`${p.name}: L = ${p.L}, G = ${p.G}`} />
            <PlaneText at={[p.L, p.G]} anchor={off[p.name].a} offset={off[p.name].o} series={GL_SERIES[i]}>
              {`${p.name}  ${fmt((p.G - p.L) / (p.G + p.L), 3)}`}
            </PlaneText>
          </g>
        ))}
      </Plane>
          )
        }}
      </WidthBox>
      <p className="mt-2 text-sm leading-snug text-ink-muted">Dashed line G = L: zero expected return; below it the expected return is negative. The arrow keeps the loss and raises the win.</p>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[18rem] border-collapse text-sm">
          <caption className="sr-only">Mean, volatility, Sharpe ratio and gain-loss ratio of the three investments</caption>
          <thead>
            <tr className="border-b border-line-strong text-left text-ink-muted">
              <th scope="col" className="py-1 pr-3 font-normal">Investment</th>
              <th scope="col" className="py-1 pr-3 text-right font-normal">(L, G)</th>
              <th scope="col" className="py-1 pr-3 text-right font-normal">Mean</th>
              <th scope="col" className="py-1 pr-3 text-right font-normal">Volatility</th>
              <th scope="col" className="py-1 pr-3 text-right font-normal">Sharpe</th>
              <th scope="col" className="py-1 text-right font-normal">(G − L)/(G + L)</th>
            </tr>
          </thead>
          <tbody>
            {pts.map((p, i) => (
              <tr key={p.name} className="border-b border-line">
                <th scope="row" className="py-1 pr-3 text-left font-normal">
                  <span className="mr-2 inline-block align-middle"><Swatch series={GL_SERIES[i]} /></span>
                  {p.name}
                </th>
                <td className="py-1 pr-3 text-right tabular-nums">({fmt(p.L, 2)}, {fmt(p.G, 2)})</td>
                <td className="py-1 pr-3 text-right tabular-nums">{fmt(p.mean, 1)}</td>
                <td className="py-1 pr-3 text-right tabular-nums">{fmt(p.vol, 1)}</td>
                <td className="py-1 pr-3 text-right tabular-nums">{fmt(p.sharpe, 3)}</td>
                <td className="py-1 text-right tabular-nums">{fmt((p.G - p.L) / (p.G + p.L), 3)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Fig>
  )
}

/* ───────────── i11-2 ───────────── */

type I112 = typeof I112_DEFAULT

function I112Fig() {
  const [s, setS] = useState<I112>(I112_DEFAULT)
  const set = (p: Partial<I112>) => setS((o) => ({ ...o, ...p }))
  const g = loopGain(s.A, s.BL, s.BH, s.phi)
  const status = loopStatus(g)
  const M = amplification(g)
  const tip = tippingFraction(s.A, s.BL, s.BH)
  const sums = useMemo(() => partialSums(g, 30), [g])
  const gMax = Math.max(1.5, 1.1 * Math.max(loopGain(s.A, s.BL, s.BH, 0), loopGain(s.A, s.BL, s.BH, 1)))
  const line = useMemo(() => sample((p) => loopGain(s.A, s.BL, s.BH, p), 0, 1, 20), [s.A, s.BL, s.BH])
  const logAxis = g > 1 + 0.001
  const pts = sums.map((v, n) => [n, logAxis ? Math.log10(v) : v] as [number, number])
  const limit = M !== null && status === 'stable' ? M : null
  const yMaxLin = Math.max(limit ?? 0, ...sums) * 1.1
  const yMaxLog = Math.max(1, Math.ceil(Math.max(...pts.map((p) => p[1]))))
  const yTop = logAxis ? yMaxLog : yMaxLin
  const decade = logAxis ? Math.max(1, Math.ceil(yMaxLog / 6)) : 1
  const yTicksRight = logAxis ? Array.from({ length: Math.floor(yMaxLog / decade) + 1 }, (_, i) => i * decade) : [0, 0.25, 0.5, 0.75, 1].map((q) => Number((q * yTop).toPrecision(3)))
  const headline =
    status === 'tipping' ? 'at the tipping point: amplification is infinite' : status === 'unstable' ? 'unstable: each round of reaction is larger than the last' : `stable: shocks are amplified ${fmt(M ?? 0, 2)} times`
  const tipText =
    tip.kind === 'notMoreReactive' ? 'reactive state is not more reactive; no tipping fraction' : tip.kind === 'never' ? 'never tips for these values' : tip.kind === 'alwaysUnstable' ? 'unstable even with no reactive agents' : fmt(tip.value ?? 0, 3)
  return (
    <Fig
      id="i11-2"
      number="11.5"
      kind="Interactive"
      title="How many reactive agents does it take to tip the feedback loop?"
      note={<>Each round, agents react to the last price move and add a fraction <InlineMath latex="g" /> of it. The total response is <InlineMath latex="1/(1-g)" /> times the first shock if <InlineMath latex="g<1" />; at <InlineMath latex="g \ge 1" /> it never settles.</>}
    >
      <div className="mb-3 flex items-center gap-2" aria-live="polite">
        <Swatch series={status === 'stable' ? 'lib-c3' : 'lib-c4'} />
        <Badge strong>{status === 'stable' ? 'stable' : status === 'tipping' ? 'at the tipping point' : 'unstable'}</Badge>
      </div>
      <PanelGrid>
        <Panel title="Gain g against the reactive fraction φ">
          <ChartPlot x={[0, 1]} y={[0, gMax]} xTicks={[0, 0.25, 0.5, 0.75, 1]} yTicks={[0, 0.5, 1, 1.5, 2, 3, 4, 6, 8].filter((t) => t <= gMax)} xFormat={(v) => fmt(v, 2)} xLabel="reactive fraction φ" yLabel="gain g" height={(w) => Math.min(320, Math.max(240, w * 0.62))} label={`Loop gain g as a straight line of the reactive fraction phi, from ${fmt(line[0][1], 3)} at phi 0 to ${fmt(line[20][1], 3)} at phi 1, with the dashed line g = 1 and the region g at least 1 shaded as unstable. The marker at phi ${fmt(s.phi, 2)} has gain ${fmt(g, 3)}.`}>
            {(c) => (
              <g>
                <Area pts={[[0, 1], [1, 1], [1, gMax], [0, gMax]]} c={c} series="lib-c4" opacity={0.12} />
                <HRule c={c} y={1} series="muted" width={1.5} />
                <Trace pts={line} c={c} series="lib-c1" width={2.5} />
                <ChartMarker c={c} at={[s.phi, g]} shape="circle" series="lib-c1" size={6} title={`φ = ${fmt(s.phi, 2)}, g = ${fmt(g, 3)}`} />
                <HaloText x={c.box.r - 4} y={c.sy(Math.min(gMax, 1)) - 6} anchor="end" size={11} series="muted">g = 1</HaloText>
                <HaloText x={c.box.l + 6} y={c.sy(gMax) + 14} size={11} series="lib-c4" bold>unstable</HaloText>
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title={`Chain reaction to a unit shock, rounds n = 0 … 30${logAxis ? ' (log axis)' : ''}`}>
          <ChartPlot
            x={[0, 30]}
            y={[0, yTop]}
            xTicks={[0, 5, 10, 15, 20, 25, 30]}
            yTicks={yTicksRight}
            yFormat={(v) => (logAxis ? `10${sup(v)}` : fmt(v, v < 10 ? 1 : 0))}
            xLabel="round n"
            yLabel={logAxis ? 'partial sum Sₙ (log scale)' : 'partial sum Sₙ'}
            height={(w) => Math.min(320, Math.max(240, w * 0.62))}
            label={`Partial sums of the chain reaction for rounds 0 to 30 at gain ${fmt(g, 3)}${limit !== null ? `, approaching the dashed limit ${fmt(limit, 2)}` : status === 'unstable' ? ', growing without bound on a logarithmic axis' : ', growing linearly'}.`}
          >
            {(c) => (
              <g>
                {limit !== null ? <HRule c={c} y={limit} series="lib-c3" width={1.75} /> : null}
                <Trace pts={pts} c={c} series="lib-c2" width={2.5} />
                {pts.map(([n, v]) => (
                  <circle key={n} cx={c.sx(n)} cy={c.sy(v)} r={2.5} style={{ fill: 'var(--lib-c2)' }} />
                ))}
                {limit !== null ? <HaloText x={c.box.r - 4} y={c.sy(limit) - 6} anchor="end" size={11} series="lib-c3" bold>limit {fmt(limit, 2)}</HaloText> : null}
              </g>
            )}
          </ChartPlot>
        </Panel>
      </PanelGrid>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Gain g(φ) = A[(1 − φ)B_L + φB_H], marker at the current φ</LegendItem>
        <LegendItem series="lib-c2">Partial sums Sₙ = (1 − gⁿ⁺¹)/(1 − g) of the chain reaction</LegendItem>
        <LegendItem series="lib-c3">Dashed in the text: the limit 1/(1 − g), shown when g &lt; 1</LegendItem>
        <LegendItem series="lib-c4">Shaded: g ≥ 1, unstable</LegendItem>
      </ul>
      <div className="mt-5">
        <ControlGrid max={2}>
          <StrictSliderField name="A" message={range(0.2, 3)} label="Total power A" value={s.A} min={0.2} max={3} step={0.05} format={(v) => fmt(v, 2)} onChange={(v) => set({ A: v })} />
          <StrictSliderField name="B_L" message={range(0, 1)} label="Calm response B_L" value={s.BL} min={0} max={1} step={0.05} format={(v) => fmt(v, 2)} onChange={(v) => set({ BL: v })} />
          <StrictSliderField name="B_H" message={range(0, 3)} label="Reactive response B_H" value={s.BH} min={0} max={3} step={0.05} format={(v) => fmt(v, 2)} onChange={(v) => set({ BH: v })} />
          <StrictSliderField name="φ" message={range(0, 1)} label="Reactive fraction φ" value={s.phi} min={0} max={1} step={0.01} format={(v) => fmt(v, 2)} onChange={(v) => set({ phi: v })} />
        </ControlGrid>
        <div className="mt-4">
          <ResetButton onClick={() => setS(I112_DEFAULT)} />
        </div>
      </div>
      <div className="mt-4" aria-live="polite">
        <StatGrid cols={3}>
          <Stat label="Gain g" value={fmt(g, 3)} />
          <Stat label="Amplification 1/(1 − g)" value={status === 'stable' && M !== null ? fmt(M, 2) : status === 'tipping' ? 'infinite' : '—'} />
          <Stat label="Tipping fraction φ*" value={tip.kind === 'ok' ? fmt(tip.value ?? 0, 3) : '—'} />
        </StatGrid>
      </div>
      <Lines>
        <p role="status">{headline.charAt(0).toUpperCase() + headline.slice(1)}.</p>
        {tip.kind !== 'ok' ? <p role="status">Tipping fraction: {tipText}.</p> : null}
      </Lines>
    </Fig>
  )
}

/* ───────────── f11-4 ───────────── */

function F114Fig() {
  const xs = useMemo(() => Array.from({ length: 181 }, (_, i) => 1 + i * 0.05), [])
  const power = xs.map((x) => [Math.log10(x), Math.log10(powerTail(x))] as [number, number])
  const gauss = xs.map((x) => [Math.log10(x), Math.log10(gaussTail(x))] as [number, number]).filter((p) => p[1] > -13)
  const pKeys = [2, 4, 10]
  const gKeys = [2, 4, 5]
  return (
    <Fig
      id="f11-4"
      number="11.6"
      title="A power-law tail is a straight line on log-log axes; a Gaussian tail drops off a cliff."
      note="The vertical axis is the probability of exceeding a given size. Doubling the size multiplies the power-law tail by the same factor everywhere (scale-free); for the bell curve the factor shrinks without bound."
    >
      <ChartPlot
        x={[0, 1]}
        y={[-12, 0]}
        xTicks={[0, Math.log10(2), Math.log10(3), Math.log10(5), 1]}
        yTicks={[-12, -10, -8, -6, -4, -2, 0]}
        xFormat={(v) => String(Math.round(10 ** v))}
        yFormat={(v) => (v === 0 ? '1' : `10${sup(v)}`)}
        xLabel="size x (power law: multiples of x_m = 1; Gaussian: standard deviations)"
        yLabel="exceedance probability"
        height={(w) => Math.min(430, Math.max(300, w * 0.7))}
        label="Log-log plot of exceedance probability against size from 1 to 10. The power law with exponent 1.161 is a straight line from 1 down to 0.069 at size 10. The Gaussian tail curves down steeply, 0.02275 at 2, 3.17 times 10 to the minus 5 at 4 and 2.87 times 10 to the minus 7 at 5, leaving the plot near size 7."
      >
        {(c) => (
          <g>
            <ClipBox c={c}>
              <Trace pts={power} c={c} series="lib-c1" width={2.75} />
              <Trace pts={gauss} c={c} series="lib-c2" width={2.75} />
            </ClipBox>
            {pKeys.map((x) => (
              <g key={`p${x}`}>
                <ChartMarker c={c} at={[Math.log10(x), Math.log10(powerTail(x))]} series="lib-c1" size={4.5} title={`Power law at ${x}: ${sci(powerTail(x))}`} />
                <HaloText x={c.sx(Math.log10(x))} y={c.sy(Math.log10(powerTail(x))) - 9} anchor="middle" size={11} series="lib-c1" bold>{fmt(powerTail(x), 3)}</HaloText>
              </g>
            ))}
            {gKeys.map((x) => (
              <g key={`g${x}`}>
                <ChartMarker c={c} at={[Math.log10(x), Math.log10(gaussTail(x))]} shape="square" series="lib-c2" size={4} title={`Gaussian at ${x}: ${sci(gaussTail(x))}`} />
                <HaloText x={c.sx(Math.log10(x)) + 8} y={c.sy(Math.log10(gaussTail(x))) - 6} size={11} series="lib-c2" bold>{sci(gaussTail(x))}</HaloText>
              </g>
            ))}
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Power law P[X &gt; x] = x^(−{K_8020}) (80-20 exponent). Doubling x always multiplies it by 2^(−{K_8020}) = {fmt(2 ** -K_8020, 3)}</LegendItem>
        <LegendItem series="lib-c2">Gaussian P[Z &gt; x]. From 2 to 4 it shrinks by a factor of {fmt(gaussTail(2) / gaussTail(4), 0)}</LegendItem>
      </ul>
      <div className="mt-4" role="group" aria-label="The 80-20 rule">
        <p className="label-mono mb-2 text-ink-muted">The 80-20 rule</p>
        <div className="space-y-2">
          {RULE_8020.map((r) => (
            <div key={r.pop} className="grid grid-cols-[5.5rem_1fr] items-center gap-x-3 gap-y-1 text-sm">
              <span className="text-ink-muted">{fmt(r.pop * 100, 0)}% of the population</span>
              <span className="block h-3 rounded-[2px]" style={{ width: `${r.pop * 100}%`, minWidth: 4, background: 'var(--lib-c1)' }} aria-hidden="true" />
              <span className="text-ink-muted">hold {fmt(r.total * 100, 0)}% of the total</span>
              <span className="block h-3 rounded-[2px]" style={{ width: `${r.total * 100}%`, background: 'var(--lib-c2)' }} aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>
    </Fig>
  )
}

export function Ch11Visual({ id }: { id: string }) {
  switch (id) {
    case 'f11-1':
      return <F111Fig />
    case 'i11-1':
      return <I111Fig />
    case 'f11-2':
      return <F112Fig />
    case 'f11-3':
      return <F113Fig />
    case 'i11-2':
      return <I112Fig />
    case 'f11-4':
      return <F114Fig />
    default:
      return null
  }
}
