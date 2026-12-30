import { useId, useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, Toggle, niceTicks, useContainerWidth } from '@/components/long-form/chart-kit'
import { ButtonRow, LegendItem, StrictSliderField, fmt } from '@/components/library/viz-kit'
import { ChartPlot, HaloText, seriesColour, type ChartCtx } from '@/components/library/prob-kit'
import { Fig, Lines, Panel, PanelGrid } from './shared'
import { Area, ClipBox, HRule, Trace, VRule, sample } from './chart'
import { ChartMarker } from './bars'
import { HatchDef, NoteBox } from './draw'
import { LineKey } from './labels'
import {
  F181_BONDS,
  F182,
  F183,
  F184,
  F185,
  I181_DEFAULT,
  I182_DEFAULT,
  blackScholes,
  bootstrap,
  bsCall,
  bsDigital,
  bsPut,
  f182Discounted,
  f182Mean,
  f182Median,
  f182ProbAbove,
  forwardRates,
  longCall,
  lognormalDensity,
  rampPayoff,
  replicate,
  shortPut,
  spreadValue,
  zeroRates,
  type Claim,
  type TreeInputs,
} from './math-ch18'

const range = (a: number, b: number) => `Allowed range: ${a} to ${b}`
const p4 = (v: number) => fmt(v, 4)

/* ───────────── f18-1 ───────────── */

function F181Fig() {
  const z = useMemo(() => bootstrap(), [])
  const zr = zeroRates(z).map((v) => v * 100)
  const fr = forwardRates(z).map((v) => v * 100)
  const lo = 0.8
  const hi = 1.0
  const map = (pct: number) => lo + ((pct - 3.5) / 2.5) * (hi - lo)
  const rTicks = [3.5, 4, 4.5, 5, 5.5, 6]
  const steps: [number, number][] = [[0, map(fr[0])], [1, map(fr[0])], [1, map(fr[1])], [2, map(fr[1])], [2, map(fr[2])], [3, map(fr[2])]]
  const line: [number, number][] = zr.map((v, i) => [i + 1, map(v)])
  return (
    <Fig
      id="f18-1"
      number="18.1"
      evidence="FORMAL MODEL"
      title="Discount factors bootstrapped from three coupon bonds, with the zero and forward rates they imply."
      note="Bars are discount factors (left axis); the line and steps are continuously compounded zero and forward rates (right axis). Each discount factor uses only the bonds of shorter or equal maturity, which is why the curve can be built one year at a time."
    >
      <ChartPlot
        x={[0, 3.5]}
        y={[lo, hi]}
        xTicks={[1, 2, 3]}
        xFormat={(v) => String(v)}
        yTicks={[0.8, 0.84, 0.88, 0.92, 0.96, 1]}
        yFormat={(v) => fmt(v, 2)}
        xLabel="maturity (years)"
        yLabel="discount factor (bars)"
        padRight={60}
        height={(w) => Math.min(400, Math.max(290, w * 0.68))}
        label={`Bars of bootstrapped discount factors ${z.map((v) => fmt(v, 4)).join(', ')} at maturities 1, 2 and 3 years on the left axis. Right axis, rates in percent: the zero-rate line through ${zr.map((v) => fmt(v, 3)).join(', ')} and the one-year forward rate steps ${fr.map((v) => fmt(v, 3)).join(', ')}.`}
      >
        {(c: ChartCtx) => (
          <g>
            {z.map((v, i) => (
              <g key={i}>
                <rect x={c.sx(i + 1 - 0.28)} y={c.sy(v)} width={c.sx(i + 1 + 0.28) - c.sx(i + 1 - 0.28)} height={c.sy(lo) - c.sy(v)} style={{ fill: seriesColour('lib-c1'), fillOpacity: 0.35, stroke: seriesColour('lib-c1') }} strokeWidth={1.5}>
                  <title>{`Z${i + 1} = ${fmt(v, 6)}`}</title>
                </rect>
                <HaloText x={c.sx(i + 1)} y={c.sy(lo) - 8} anchor="middle" size={11.5}>{fmt(v, 4)}</HaloText>
              </g>
            ))}
            <Trace pts={steps} c={c} series="lib-c3" width={2.5} />
            <Trace pts={line} c={c} series="lib-c2" width={2.5} />
            {line.map((q, i) => (
              <ChartMarker key={i} c={c} at={q} series="lib-c2" size={4.5} title={`zero rate ${fmt(zr[i], 3)}%`} />
            ))}
            {line.map((q, i) => (
              <HaloText key={`l${i}`} x={c.sx(q[0]) + 8} y={c.sy(q[1]) - 8} series="lib-c2" size={11}>{fmt(zr[i], 3)}%</HaloText>
            ))}
            <g className="fill-ink-muted text-[11px]">
              {rTicks.map((t) => (
                <text key={t} x={c.box.r + 6} y={c.sy(map(t)) + 4}>{fmt(t, 1)}%</text>
              ))}
            </g>
            <line x1={c.box.r} x2={c.box.r} y1={c.box.t} y2={c.box.b} className="stroke-ink-muted" strokeWidth={1.25} />
            <text x={c.box.r + 6} y={c.box.t - 1} fontSize={11} className="fill-ink-muted">rate</text>
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">discount factor Z_t (bars, left axis): {z.map((v) => fmt(v, 6)).join(', ')}</LegendItem>
        <LegendItem series="lib-c2">zero rate −ln Z_t/t (line, right axis): {zr.map((v) => `${fmt(v, 3)}%`).join(', ')}</LegendItem>
        <LegendItem series="lib-c3">one-year forward rate ln(Z_(t−1)/Z_t) (steps, right axis): {fr.map((v) => `${fmt(v, 3)}%`).join(', ')}</LegendItem>
        <li>Inputs (face 100, annual coupons): {F181_BONDS.map((b) => `${b.maturity}y coupon ${b.coupon} price ${b.price}`).join('; ')}.</li>
      </ul>
    </Fig>
  )
}

/* ───────────── i18-1 ───────────── */

interface TreeState extends Omit<TreeInputs, 'r'> {
  /** Interest rate in percent (the field is typed in percent). */
  rPct: number
}
const I181_STATE: TreeState = { S0: I181_DEFAULT.S0, S1: I181_DEFAULT.S1, S2: I181_DEFAULT.S2, rPct: I181_DEFAULT.r * 100, dt: I181_DEFAULT.dt, K: I181_DEFAULT.K, claim: I181_DEFAULT.claim, p: I181_DEFAULT.p }

function TreeDiagram({ st, res }: { st: TreeInputs; res: ReturnType<typeof replicate> }) {
  const [ref, width] = useContainerWidth(560)
  const w = Math.max(240, width)
  const h = 400
  const rootX = 34
  const rootY = 140
  const leafX = Math.max(150, Math.round(w * 0.46))
  const y1 = 74
  const y2 = 206
  const ok = res.kind === 'ok'
  const blockX = leafX + 12
  // number line
  const g = res.kind === 'order' ? Math.exp(st.r * st.dt) : res.g
  const s0g = st.S0 * g
  const lo = Math.min(st.S1, st.S2, s0g, st.S0)
  const hi = Math.max(st.S1, st.S2, s0g, st.S0)
  const span = hi - lo || 1
  const nx0 = 28
  const nx1 = w - 28
  const nx = (v: number) => nx0 + ((v - lo) / span) * (nx1 - nx0)
  const nlY = 352
  const bars = (yc: number, f: number, port: number) => {
    const m = Math.max(Math.abs(f), Math.abs(port), 1e-9)
    const scale = 34 / Math.max(m, 1e-9)
    const base = yc + 44
    return (
      <g>
        <line x1={blockX} x2={blockX + 70} y1={base} y2={base} className="stroke-ink-muted" strokeWidth={1} />
        <rect x={blockX + 6} y={f >= 0 ? base - f * scale : base} width={22} height={Math.max(1, Math.abs(f) * scale)} style={{ fill: seriesColour('lib-c3'), fillOpacity: 0.85 }}>
          <title>{`payoff ${fmt(f, 4)}`}</title>
        </rect>
        <rect x={blockX + 38} y={port >= 0 ? base - port * scale : base} width={22} height={Math.max(1, Math.abs(port) * scale)} style={{ fill: 'none', stroke: seriesColour('lib-c1') }} strokeWidth={2.5}>
          <title>{`portfolio value ${fmt(port, 4)}`}</title>
        </rect>
        <text x={blockX + 17} y={base + 13} textAnchor="middle" fontSize={11} className="fill-ink-muted">payoff</text>
        <text x={blockX + 49} y={base + 13} textAnchor="middle" fontSize={11} className="fill-ink-muted">portfolio</text>
      </g>
    )
  }
  return (
    <div ref={ref} className="w-full min-w-0">
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} role="img" aria-label={ok ? `One-step binomial tree: stock ${fmt(st.S0, 1)} moves to ${fmt(st.S1, 1)} or ${fmt(st.S2, 1)} after ${fmt(st.dt, 2)} years. The replicating portfolio holds ${fmt(res.a, 4)} shares and ${fmt(res.B, 4)} in cash and costs ${fmt(res.f0, 4)}; the payoff bars equal the portfolio bars at both leaves.` : 'One-step binomial tree; no price is shown because the inputs are not admissible.'} className="block max-w-full select-none">
        {/* edges */}
        <line x1={rootX} y1={rootY} x2={leafX} y2={y1} style={{ stroke: seriesColour('lib-c1') }} strokeWidth={2} />
        <line x1={rootX} y1={rootY} x2={leafX} y2={y2} style={{ stroke: seriesColour('lib-c1') }} strokeWidth={2} />
        <circle cx={rootX} cy={rootY} r={6} style={{ fill: seriesColour('lib-c1') }} />
        <circle cx={leafX} cy={y1} r={6} style={{ fill: seriesColour('lib-c1') }} />
        <circle cx={leafX} cy={y2} r={6} style={{ fill: seriesColour('lib-c1') }} />
        <text x={rootX} y={rootY + 22} textAnchor="middle" fontSize={11.5} className="fill-ink">S₀ = {fmt(st.S0, 1)}</text>
        <text x={rootX} y={rootY + 36} textAnchor="middle" fontSize={11} className="fill-ink-muted">t = 0</text>
        {/* edge probabilities */}
        {res.kind !== 'order' && res.prn > 0 && res.prn < 1 ? (
          <>
            <HaloText x={(rootX + leafX) / 2 - 6} y={(rootY + y1) / 2 - 12} anchor="middle" series="lib-c2" size={11}>p_rn = {fmt(res.prn, 4)}</HaloText>
            <HaloText x={(rootX + leafX) / 2 - 6} y={(rootY + y2) / 2 + 22} anchor="middle" series="lib-c2" size={11}>1 − p_rn = {fmt(1 - res.prn, 4)}</HaloText>
          </>
        ) : null}
        <HaloText x={(rootX + leafX) / 2 - 6} y={(rootY + y1) / 2 + 2} anchor="middle" series="lib-c4" size={11}>p = {fmt(st.p, 2)}</HaloText>
        <HaloText x={(rootX + leafX) / 2 - 6} y={(rootY + y2) / 2 + 8} anchor="middle" series="lib-c4" size={11}>1 − p = {fmt(1 - st.p, 2)}</HaloText>
        {/* leaf labels */}
        <g fontSize={11.5} className="fill-ink">
          <text x={blockX} y={y1 - 22}>S₁ = {fmt(st.S1, 1)}</text>
          {ok ? <text x={blockX} y={y1 - 8} fontSize={11}>B·e^(r dt) = {fmt(res.bondLeaf, 2)}</text> : null}
          {ok ? <text x={blockX} y={y1 + 6} fontSize={11}>f₁ = {fmt(res.f1, 2)}</text> : null}
          <text x={blockX} y={y2 - 22}>S₂ = {fmt(st.S2, 1)}</text>
          {ok ? <text x={blockX} y={y2 - 8} fontSize={11}>B·e^(r dt) = {fmt(res.bondLeaf, 2)}</text> : null}
          {ok ? <text x={blockX} y={y2 + 6} fontSize={11}>f₂ = {fmt(res.f2, 2)}</text> : null}
        </g>
        {ok ? bars(y1 - 6, res.f1, res.port1) : null}
        {ok ? bars(y2 - 6, res.f2, res.port2) : null}
        <text x={leafX} y={y1 - 38} textAnchor="middle" fontSize={11} className="fill-ink-muted">t = {fmt(st.dt, 2)}</text>
        {/* number line */}
        {res.kind !== 'order' ? (
          <g>
            <rect x={nx(st.S2)} y={nlY - 8} width={Math.max(0, nx(st.S1) - nx(st.S2))} height={16} style={{ fill: seriesColour('lib-c1'), fillOpacity: 0.18 }} />
            <line x1={nx0} x2={nx1} y1={nlY} y2={nlY} className="stroke-ink-muted" strokeWidth={1.25} />
            {[
              { v: st.S2, t: `S₂ = ${fmt(st.S2, 1)}`, dy: 22, anchor: 'start' as const },
              { v: st.S1, t: `S₁ = ${fmt(st.S1, 1)}`, dy: 22, anchor: 'end' as const },
              { v: s0g, t: `S₀g = ${fmt(s0g, 2)}`, dy: -14, anchor: 'middle' as const },
            ].map((m) => (
              <g key={m.t}>
                <line x1={nx(m.v)} x2={nx(m.v)} y1={nlY - 7} y2={nlY + 7} className="stroke-ink" strokeWidth={2} />
                <HaloText x={nx(m.v)} y={nlY + m.dy} anchor={m.anchor} size={11}>{m.t}</HaloText>
              </g>
            ))}
            <text x={nx0} y={nlY + 44} fontSize={11} className="fill-ink-muted">shaded: admissible interval (S₂, S₁) for S₀g</text>
          </g>
        ) : null}
      </svg>
    </div>
  )
}

function I181Fig() {
  const [st, setSt] = useState<TreeState>(I181_STATE)
  const set = (p: Partial<TreeState>) => setSt((s) => ({ ...s, ...p }))
  const inp: TreeInputs = { S0: st.S0, S1: st.S1, S2: st.S2, r: st.rPct / 100, dt: st.dt, K: st.K, claim: st.claim, p: st.p }
  const res = replicate(inp)
  const notProb = res.kind === 'arbitrage-up' || res.kind === 'arbitrage-down'
  const claimName: Record<Claim, string> = { call: 'call', put: 'put', forward: 'forward', digital: 'digital' }
  return (
    <Fig
      id="i18-1"
      number="18.2"
      kind="Interactive"
      evidence="FORMAL MODEL"
      title="Replicate any claim on a one-step binomial tree, and see that the real-world probability does not matter."
      note="The tree shows one step of length dt. The bars at each leaf compare the claim's payoff with the replicating portfolio's value; they are always equal. Move p: the price does not change."
    >
      <TreeDiagram st={inp} res={res} />
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c2">p_rn: risk-neutral probability of the up move (prices the claim)</LegendItem>
        <LegendItem series="lib-c4">p: real-world probability (only the naive price uses it)</LegendItem>
        <LegendItem series="lib-c3">Leaf bars: payoff of the {claimName[st.claim]} (filled)</LegendItem>
        <LegendItem series="lib-c1">Leaf bars: value aS_i + B·e^(r dt) of the replicating portfolio (outlined)</LegendItem>
      </ul>
      <div className="mt-5">
        <ControlGrid max={2}>
          <StrictSliderField name="S₀" message={range(10, 200)} label="Stock price S₀" value={st.S0} min={10} max={200} step={0.5} format={(v) => fmt(v, 1)} onChange={(v) => set({ S0: v })} />
          <StrictSliderField name="S₁" message={range(10, 300)} label="Up price S₁" value={st.S1} min={10} max={300} step={0.5} format={(v) => fmt(v, 1)} onChange={(v) => set({ S1: v })} />
          <StrictSliderField name="S₂" message={range(1, 200)} label="Down price S₂" value={st.S2} min={1} max={200} step={0.5} format={(v) => fmt(v, 1)} onChange={(v) => set({ S2: v })} />
          <StrictSliderField name="r" message={range(-5, 20)} label="Interest rate r" value={st.rPct} min={-5} max={20} step={0.1} unit="%" format={(v) => fmt(v, 1)} onChange={(v) => set({ rPct: v })} />
          <StrictSliderField name="dt" message={range(0.01, 2)} label="Step length dt" value={st.dt} min={0.01} max={2} step={0.01} unit="years" format={(v) => fmt(v, 2)} onChange={(v) => set({ dt: v })} />
          <StrictSliderField name="K" message={range(0, 300)} label="Strike K" value={st.K} min={0} max={300} step={0.5} format={(v) => fmt(v, 1)} onChange={(v) => set({ K: v })} />
          <StrictSliderField name="p" message={range(0.01, 0.99)} label="Real-world probability p" value={st.p} min={0.01} max={0.99} step={0.01} format={(v) => fmt(v, 2)} onChange={(v) => set({ p: v })} />
        </ControlGrid>
        <div className="mt-4">
          <Toggle label="Claim type" options={[{ value: 'call', label: 'Call' }, { value: 'put', label: 'Put' }, { value: 'forward', label: 'Forward' }, { value: 'digital', label: 'Digital' }]} value={st.claim} onChange={(v) => set({ claim: v as Claim })} />
        </div>
        <ButtonRow>
          <ResetButton onClick={() => setSt(I181_STATE)} />
        </ButtonRow>
      </div>
      <Lines>
        {res.kind === 'order' ? <p role="status">Up price must exceed down price</p> : null}
        {res.kind === 'arbitrage-up' ? <p role="status">Arbitrage: borrow S₀, buy one share; payoff ≥ 0 in both states and &gt; 0 in the up state</p> : null}
        {res.kind === 'arbitrage-down' ? <p role="status">Arbitrage: short one share, lend S₀</p> : null}
      </Lines>
      <div className="mt-3" aria-live="polite">
        {res.kind === 'order' ? null : (
          <StatGrid cols={3}>
            <Stat label="e^(r dt)" value={fmt(res.g, 6)} />
            <Stat label="Risk-neutral probability p_rn" value={<span className={notProb ? 'text-ink-muted' : undefined}>{fmt(res.prn, 6)}</span>} sub={notProb ? 'not a probability' : undefined} />
            {res.kind === 'ok' ? (
              <>
                <Stat label="Shares a in the replicating portfolio" value={fmt(res.a, 4)} />
                <Stat label="Cash B" value={fmt(res.B, 4)} sub={res.B < 0 ? 'borrow' : undefined} />
                <Stat label="Replication price f₀ = aS₀ + B" value={fmt(res.f0, 4)} emphasis />
                <Stat label="Risk-neutral expectation price" value={fmt(res.rnPrice, 4)} sub="equal to f₀" />
                <Stat label="Naive price with p" value={fmt(res.naive, 4)} />
                <Stat label="Naive minus f₀" value={fmt(res.naive - res.f0, 4)} />
              </>
            ) : null}
          </StatGrid>
        )}
      </div>
    </Fig>
  )
}

/* ───────────── f18-2 ───────────── */

function F182Fig() {
  const hatch = `uc11f182hatch${useId().replace(/:/g, '')}`
  const { K, r, mu } = F182
  const q = useMemo(() => sample((s) => lognormalDensity(s, r), 50, 180, 300), [r])
  const pp = useMemo(() => sample((s) => lognormalDensity(s, mu), 50, 180, 300), [mu])
  const qTail = q.filter((x) => x[0] >= K)
  const pTail = pp.filter((x) => x[0] >= K)
  const priceQ = f182Discounted(r)
  const priceP = f182Discounted(mu)
  const probQ = f182ProbAbove(r)
  const probP = f182ProbAbove(mu)
  return (
    <Fig
      id="f18-2"
      number="18.3"
      evidence="FORMAL MODEL"
      title="Real-world and risk-neutral densities of the stock price in six months."
      note="Both curves are lognormal with the same volatility; the real-world curve uses the drift 12% and the risk-neutral curve the interest rate 4%. Shaded areas are the probabilities of finishing in the money. Only the risk-neutral curve gives the arbitrage-free price."
    >
      <ChartPlot x={[50, 180]} y={[0, 0.025]} xTicks={[50, 75, 100, 125, 150, 175]} yTicks={[0, 0.005, 0.01, 0.015, 0.02, 0.025]} yFormat={(v) => fmt(v, 3)} xLabel="stock price S_T in six months" yLabel="density" height={(w) => Math.min(400, Math.max(290, w * 0.68))} label={`Two lognormal densities of the stock price in six months: risk-neutral with drift 4 percent, median ${fmt(f182Median(r), 2)} and mean ${fmt(f182Mean(r), 2)}, and real-world with drift 12 percent, median ${fmt(f182Median(mu), 2)} and mean ${fmt(f182Mean(mu), 2)}. The probability of finishing above the strike 105 is ${p4(probQ)} under the risk-neutral density and ${p4(probP)} under the real-world density. Discounted risk-neutral expected payoff ${p4(priceQ)} is the price; the real-world one, ${p4(priceP)}, is not.`}>
        {(c: ChartCtx) => (
          <g>
            <HatchDef id={hatch} series="lib-c2" />
            <Area pts={[[K, 0], ...pTail, [180, 0]]} c={c} fill={`url(#${hatch})`} opacity={1} />
            <Area pts={[[K, 0], ...qTail, [180, 0]]} c={c} series="lib-c1" opacity={0.3} />
            <ClipBox c={c}>
              <Trace pts={pp} c={c} series="lib-c2" width={2.25} dashed />
              <Trace pts={q} c={c} series="lib-c1" width={2.5} />
            </ClipBox>
            <VRule c={c} x={K} series="muted" dashed={false} width={1.5} />
            <HaloText x={c.sx(K) - 5} y={c.box.t + 13} anchor="end" size={11.5}>K = 105</HaloText>
            {[
              { m: f182Mean(r), s: 'lib-c1' as const },
              { m: f182Mean(mu), s: 'lib-c2' as const },
            ].map((t) => (
              <line key={t.s} x1={c.sx(t.m)} x2={c.sx(t.m)} y1={c.box.b - 9} y2={c.box.b} style={{ stroke: seriesColour(t.s) }} strokeWidth={3} />
            ))}
            <HaloText x={c.sx(K) + 8} y={c.box.t + 30} series="lib-c1" size={11.5}>Q(S_T &gt; K) = {p4(probQ)}</HaloText>
            <HaloText x={c.sx(K) + 8} y={c.box.t + 46} series="lib-c2" size={11.5}>P(S_T &gt; K) = {p4(probP)}</HaloText>
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">risk-neutral density (drift r = 4%): median {fmt(f182Median(r), 2)}, mean {fmt(f182Mean(r), 2)} (the forward price)</LegendItem>
        <LineKey series="lib-c2" style="dashed">real-world density (drift μ = 12%, hatched tail): median {fmt(f182Median(mu), 2)}, mean {fmt(f182Mean(mu), 2)}</LineKey>
        <li>Short marks on the horizontal axis show the two means.</li>
      </ul>
      <NoteBox>
        price = e^(−0.02) E_Q[(S_T − K)⁺] = {fmt(priceQ, 4)}; e^(−0.02) E_P[(S_T − K)⁺] = {fmt(priceP, 4)} is not a price
      </NoteBox>
    </Fig>
  )
}

/* ───────────── f18-3 ───────────── */

function F183Fig() {
  const { K, r, sigma, taus } = F183
  const S = useMemo(() => sample((s) => s, 0, 200, 400).map((x) => x[0]), [])
  const disc = K * Math.exp(-r * 2)
  const curves = useMemo(
    () =>
      taus.map((tau) => ({
        call: S.map((s) => [s, bsCall(s, K, sigma, r, tau)] as [number, number]),
        put: S.map((s) => [s, bsPut(s, K, sigma, r, tau)] as [number, number]),
      })),
    [S, K, r, sigma, taus],
  )
  const callPay: [number, number][] = [[0, 0], [K, 0], [200, 200 - K]]
  const putPay: [number, number][] = [[0, K], [K, 0], [200, 0]]
  const cols = ['lib-c1', 'lib-c2', 'lib-c3'] as const
  const ticks = Array.from({ length: 11 }, (_, i) => i * 20)
  const xt = (w: number) => (w < 380 ? [0, 50, 100, 150, 200] : ticks)
  const callMark = bsCall(K, K, sigma, r, 2)
  const putMark = bsPut(K, K, sigma, r, 2)
  return (
    <Fig
      id="f18-3"
      number="18.4"
      evidence="FORMAL MODEL"
      title="Black–Scholes call and put values against the stock price, for three times to maturity."
      note="Curves show today's value for 2 years, 1 year and 3 months to maturity, with the payoff at maturity in bold. Strike 80, rate 5%, volatility 30%. Time value shrinks as maturity approaches; far from the strike the call behaves like a forward."
    >
      <PanelGrid>
        <Panel title="Call value">
          <ChartPlot x={[0, 200]} y={[-20, 140]} xTicks={xt} yTicks={[-20, 0, 20, 40, 60, 80, 100, 120, 140]} xLabel="stock price S" yLabel="call value" height={(w) => Math.min(380, Math.max(280, w * 0.9))} label={`Call values against the stock price from 0 to 200 for strike 80, rate 5 percent and volatility 30 percent, for 2 years, 1 year and 3 months to maturity and the payoff at maturity. At S = 80 with 2 years to maturity the call is worth ${fmt(callMark, 4)}. A dotted line S minus 80e to the minus 0.1 is the asymptote.`}>
            {(c: ChartCtx) => (
              <g>
                <HRule c={c} y={0} series="muted" dashed={false} width={1} />
                <ClipBox c={c}>
                  <Trace pts={[[0, -disc], [200, 200 - disc]]} c={c} series="muted" width={1.5} dotted />
                  {curves.map((cv, i) => (
                    <Trace key={i} pts={cv.call} c={c} series={cols[i]} width={2.25} />
                  ))}
                  <Trace pts={callPay} c={c} series="lib-c4" width={3.5} />
                </ClipBox>
                <ChartMarker c={c} at={[K, callMark]} series="lib-ink" shape="ring" size={5} title="S = K = 80, τ = 2" />
                <HaloText x={c.sx(K) - 8} y={c.sy(callMark) - 10} anchor="end" size={11}>S = K = 80, τ = 2</HaloText>
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Put value">
          <ChartPlot x={[0, 200]} y={[-10, 90]} xTicks={xt} yTicks={[-10, 0, 10, 20, 30, 40, 50, 60, 70, 80, 90]} xLabel="stock price S" yLabel="put value" height={(w) => Math.min(380, Math.max(280, w * 0.9))} label={`Put values against the stock price from 0 to 200 for strike 80, rate 5 percent and volatility 30 percent, for 2 years, 1 year and 3 months to maturity and the payoff at maturity. At S = 80 with 2 years to maturity the put is worth ${fmt(putMark, 4)}. A dotted line 80e to the minus 0.1 minus S is the lower bound.`}>
            {(c: ChartCtx) => (
              <g>
                <HRule c={c} y={0} series="muted" dashed={false} width={1} />
                <ClipBox c={c}>
                  <Trace pts={[[0, disc], [200, disc - 200]]} c={c} series="muted" width={1.5} dotted />
                  {curves.map((cv, i) => (
                    <Trace key={i} pts={cv.put} c={c} series={cols[i]} width={2.25} />
                  ))}
                  <Trace pts={putPay} c={c} series="lib-c4" width={3.5} />
                </ClipBox>
                <ChartMarker c={c} at={[K, putMark]} series="lib-ink" shape="ring" size={5} title="S = K = 80, τ = 2" />
                <HaloText x={c.sx(K) + 10} y={c.sy(putMark) - 10} size={11}>S = K = 80, τ = 2</HaloText>
              </g>
            )}
          </ChartPlot>
        </Panel>
      </PanelGrid>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">τ = 2 years</LegendItem>
        <LegendItem series="lib-c2">τ = 1 year</LegendItem>
        <LegendItem series="lib-c3">τ = 0.25 years</LegendItem>
        <LegendItem series="lib-c4">payoff at maturity (τ = 0, bold)</LegendItem>
        <LineKey series="muted" style="dotted">asymptote S − 80e^(−0.1) (call) and lower bound 80e^(−0.1) − S (put), τ = 2</LineKey>
      </ul>
    </Fig>
  )
}

/* ───────────── i18-2 ───────────── */

interface BsState {
  S: number
  K: number
  sigmaPct: number
  rPct: number
  tau: number
}
const I182_STATE: BsState = { S: I182_DEFAULT.S, K: I182_DEFAULT.K, sigmaPct: I182_DEFAULT.sigma * 100, rPct: I182_DEFAULT.r * 100, tau: I182_DEFAULT.tau }
const OOR = 'out of range'

function I182Fig() {
  const [st, setSt] = useState<BsState>(I182_STATE)
  const set = (p: Partial<BsState>) => setSt((s) => ({ ...s, ...p }))
  const sigma = st.sigmaPct / 100
  const r = st.rPct / 100
  const { S, K, tau } = st
  const bs = blackScholes({ S, K, sigma, r, tau })
  const x0 = Math.min(0.2 * K, S * 0.95)
  const x1 = Math.max(2 * K, S * 1.05)
  const callCurve = useMemo(() => sample((s) => bsCall(s, K, sigma, r, tau), x0, x1, 240), [K, sigma, r, tau, x0, x1])
  const putCurve = useMemo(() => sample((s) => bsPut(s, K, sigma, r, tau), x0, x1, 240), [K, sigma, r, tau, x0, x1])
  const payoffLine: [number, number][] = [[x0, 0], [K, 0], [x1, x1 - K]]
  const top = Math.max(...callCurve.map((q) => q[1]), ...putCurve.map((q) => q[1]), 1e-6) * 1.08
  const half = 0.22 * K
  const tangent: [number, number][] = [[S - half, bs.call - bs.delta * half], [S + half, bs.call + bs.delta * half]]
  const res4 = (v: number) => fmt(Math.abs(v) < 5e-5 ? 0 : v, 4)
  const und = 'not defined at maturity'
  return (
    <Fig
      id="i18-2"
      number="18.5"
      kind="Interactive"
      evidence="FORMAL MODEL"
      title="Black–Scholes explorer: price, hedge ratio and parity for any inputs."
      note="The curve is today's call value against the stock price at the chosen volatility, rate and maturity; the bold line is the payoff. The tangent's slope is the delta, the number of shares in the replicating portfolio. The parity residual is always zero."
    >
      <ChartPlot x={[x0, x1]} y={[0, top]} xTicks={(w) => niceTicks(x0, x1, w < 400 ? 4 : 7)} yTicks={niceTicks(0, top, 6)} yFormat={(v) => fmt(v, v < 10 ? 1 : 0)} xFormat={(v) => fmt(v, 0)} xLabel="stock price S" yLabel="option value" height={(w) => Math.min(400, Math.max(290, w * 0.68))} label={`Call value against the stock price at volatility ${fmt(st.sigmaPct, 1)} percent, rate ${fmt(st.rPct, 1)} percent and ${fmt(tau, 2)} years to maturity, with the payoff and the put value. At S = ${fmt(S, 1)} the call is worth ${fmt(bs.call, 4)} and the put ${fmt(bs.put, 4)}; the delta, the slope of the tangent, is ${fmt(bs.delta, 4)}.`}>
        {(c: ChartCtx) => (
          <g>
            <ClipBox c={c}>
              <Trace pts={payoffLine} c={c} series="lib-c4" width={3.5} />
              <Trace pts={putCurve} c={c} series="lib-c2" width={2.25} />
              <Trace pts={callCurve} c={c} series="lib-c1" width={2.5} />
              <Trace pts={tangent} c={c} series="lib-c3" width={2.5} />
            </ClipBox>
            <VRule c={c} x={S} y0={0} y1={bs.call} series="muted" dotted dashed={false} width={1.25} />
            <ChartMarker c={c} at={[S, bs.call]} series="lib-c1" size={6} title={`S = ${fmt(S, 1)}: call ${fmt(bs.call, 4)}`} />
            <HaloText x={c.sx(S) + (c.sx(S) > c.box.r - 90 ? -10 : 10)} y={c.sy(bs.call) - 12} anchor={c.sx(S) > c.box.r - 90 ? 'end' : 'start'} series="lib-c3" size={11.5}>delta {fmt(bs.delta, 4)}</HaloText>
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">call value now (marker at the current S)</LegendItem>
        <LegendItem series="lib-c2">put value now</LegendItem>
        <LegendItem series="lib-c4">call payoff at maturity (bold)</LegendItem>
        <LegendItem series="lib-c3">tangent with slope N(d₁) = delta</LegendItem>
      </ul>
      <div className="mt-5">
        <ControlGrid max={2}>
          <StrictSliderField name="S" message={OOR} label="Stock price S" value={S} min={1} max={300} step={0.5} format={(v) => fmt(v, 1)} onChange={(v) => set({ S: v })} />
          <StrictSliderField name="K" message={OOR} label="Strike K" value={K} min={1} max={300} step={0.5} format={(v) => fmt(v, 1)} onChange={(v) => set({ K: v })} />
          <StrictSliderField name="σ" message={OOR} label="Volatility σ" value={st.sigmaPct} min={0.5} max={150} step={0.5} unit="%" format={(v) => fmt(v, 1)} onChange={(v) => set({ sigmaPct: v })} />
          <StrictSliderField name="r" message={OOR} label="Interest rate r" value={st.rPct} min={-5} max={20} step={0.1} unit="%" format={(v) => fmt(v, 1)} onChange={(v) => set({ rPct: v })} />
          <StrictSliderField name="τ" message={OOR} label="Time to maturity τ" value={tau} min={0} max={5} step={0.01} unit="years" format={(v) => fmt(v, 2)} onChange={(v) => set({ tau: v })} />
        </ControlGrid>
        <ButtonRow>
          <ResetButton onClick={() => setSt(I182_STATE)} />
        </ButtonRow>
      </div>
      <Lines>{bs.atMaturity ? <p role="status">At maturity</p> : null}</Lines>
      <div className="mt-3" aria-live="polite">
        <StatGrid cols={3}>
          <Stat label="d₁" value={bs.d1 === null ? und : p4(bs.d1)} />
          <Stat label="d₂" value={bs.d2 === null ? und : p4(bs.d2)} />
          <Stat label="N(d₁) = delta" value={bs.Nd1 === null ? (bs.delta === 1 ? '1.0000' : '0.0000') : p4(bs.Nd1)} />
          <Stat label="N(d₂)" value={bs.Nd2 === null ? und : p4(bs.Nd2)} />
          <Stat label="Call C" value={p4(bs.call)} emphasis />
          <Stat label="Put P" value={p4(bs.put)} emphasis />
          <Stat label="Digital D = e^(−rτ)N(d₂)" value={p4(bs.digital)} />
          <Stat label="Gamma φ(d₁)/(Sσ√τ)" value={bs.gamma === null ? und : p4(bs.gamma)} />
          <Stat label="Parity residual C − P − (S − Ke^(−rτ))" value={res4(bs.parity)} />
        </StatGrid>
      </div>
    </Fig>
  )
}

/* ───────────── f18-4 ───────────── */

function F184Fig() {
  const K = F184.K
  const callL: [number, number][] = [[0, 0], [K, 0], [120, 120 - K]]
  const putL: [number, number][] = [[0, -K], [K, 0], [120, 0]]
  const sumL: [number, number][] = [[0, -K], [120, 120 - K]]
  const ticks = [0, 20, 40, 60, 80, 100, 120]
  return (
    <Fig
      id="f18-4"
      number="18.6"
      evidence="FORMAL MODEL"
      title="A long call plus a short put with the same strike is a forward contract."
      note="Payoffs at maturity of a long call (strike 60), a short put (strike 60) and their sum. The sum is the straight line S_T − K, the payoff of a forward, which is why the call minus the put must always cost the forward's value."
    >
      <ChartPlot x={[0, 120]} y={[-60, 60]} xTicks={ticks} yTicks={[-60, -40, -20, 0, 20, 40, 60]} xLabel="stock price at maturity S_T" yLabel="payoff" height={(w) => Math.min(400, Math.max(290, w * 0.68))} label="Payoffs at maturity against the stock price from 0 to 120 for strike 60: a long call, zero up to 60 and then rising with slope one; a short put, minus 60 at S_T = 0 rising to zero at 60; and their sum, the straight line S_T minus 60, the payoff of a forward. Where S_T is above 60 the call and the sum coincide; below 60 the put and the sum coincide.">
        {(c: ChartCtx) => (
          <g>
            <HRule c={c} y={0} series="muted" dashed={false} width={1} />
            <VRule c={c} x={K} series="muted" width={1.25} />
            <Trace pts={putL} c={c} series="lib-c2" width={2.25} />
            <Trace pts={callL} c={c} series="lib-c1" width={2.25} />
            <Trace pts={sumL} c={c} series="lib-c3" width={3.5} />
            <HaloText x={c.sx(K) + 5} y={c.box.t + 13} size={11}>K = 60</HaloText>
            <HaloText x={c.sx(84)} y={c.sy(84 - K) + 20} anchor="start" series="lib-c3" size={11.5}>forward: S_T − K</HaloText>
            <HaloText x={c.box.l + 8} y={c.box.t + 13} size={11.5}>C − P = S − Ke^(−rτ)</HaloText>
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">long call max(S_T − 60, 0)</LegendItem>
        <LegendItem series="lib-c2">short put −max(60 − S_T, 0)</LegendItem>
        <LegendItem series="lib-c3">sum: S_T − 60 (thick); it lies on top of the call to the right of 60 and of the put to the left</LegendItem>
        <li>Check: at S_T = 90 the call pays {longCall(90)} and the short put {fmt(shortPut(90), 0)}, total {longCall(90) + shortPut(90)} = S_T − 60; at S_T = 40 they pay {longCall(40)} and {fmt(shortPut(40), 0)}, total {fmt(longCall(40) + shortPut(40), 0)}.</li>
      </ul>
    </Fig>
  )
}

/* ───────────── f18-5 ───────────── */

function F185Fig() {
  const { K, tau, r, sigma, hs } = F185
  const cols = ['lib-c2', 'lib-c3'] as const
  const left = hs.map((h) => sample((s) => rampPayoff(s, K, h), 60, 100, 400))
  const step: [number, number][] = [[60, 0], [K, 0], [K, 1], [100, 1]]
  const right = useMemo(() => hs.map((h) => sample((s) => spreadValue(s, h), 0, 200, 400)), [hs])
  const dig = useMemo(() => sample((s) => bsDigital(s, K, sigma, r, tau), 0, 200, 400), [K, sigma, r, tau])
  const d0 = bsDigital(80, K, sigma, r, tau)
  const checks = [
    { label: 'digital', v: d0 },
    { label: 'h = 5', v: spreadValue(80, 5) },
    { label: 'h = 1', v: spreadValue(80, 1) },
    { label: 'h = 0.1', v: spreadValue(80, 0.1) },
  ]
  return (
    <Fig
      id="f18-5"
      number="18.7"
      evidence="FORMAL MODEL"
      title="A digital option and the call spreads that replicate it."
      note="Left: payoffs at maturity of a digital (pays 1 above the strike 80) and of two call spreads. Right: their values today. Strike 80, two years, rate 5%, volatility 30%. The narrower the spread, the closer it is to the digital."
    >
      <PanelGrid>
        <Panel title="Payoffs at maturity">
          <ChartPlot x={[60, 100]} y={[-0.2, 1.2]} xTicks={[60, 70, 80, 90, 100]} yTicks={[-0.2, 0, 0.2, 0.4, 0.6, 0.8, 1, 1.2]} yFormat={(v) => fmt(v, 1)} xLabel="stock price at maturity S_T" yLabel="payoff" height={(w) => Math.min(380, Math.max(280, w * 0.85))} label="Payoffs at maturity from stock price 60 to 100: the digital steps from 0 to 1 at the strike 80; the call spread of half-width 5 rises linearly from 0 at 75 to 1 at 85; the call spread of half-width 1 rises from 0 at 79 to 1 at 81.">
            {(c: ChartCtx) => (
              <g>
                <HRule c={c} y={0} series="muted" dashed={false} width={1} />
                <Trace pts={left[0]} c={c} series={cols[0]} width={2.25} />
                <Trace pts={left[1]} c={c} series={cols[1]} width={2.25} />
                <Trace pts={step} c={c} series="lib-c1" width={2.5} />
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Values today">
          <ChartPlot x={[0, 200]} y={[-0.2, 1.2]} xTicks={(w) => (w < 380 ? [0, 50, 100, 150, 200] : [0, 20, 40, 60, 80, 100, 120, 140, 160, 180, 200])} yTicks={[-0.2, 0, 0.2, 0.4, 0.6, 0.8, 1, 1.2]} yFormat={(v) => fmt(v, 1)} xLabel="stock price S today" yLabel="value" height={(w) => Math.min(380, Math.max(280, w * 0.85))} label={`Values today against the stock price from 0 to 200 for the digital and the two call spreads with half-widths 5 and 1; the three curves almost coincide. At S = 80 the values are digital ${fmt(checks[0].v, 6)}, h = 5 ${fmt(checks[1].v, 6)}, h = 1 ${fmt(checks[2].v, 6)} and h = 0.1 ${fmt(checks[3].v, 6)}.`}>
            {(c: ChartCtx) => (
              <g>
                <HRule c={c} y={0} series="muted" dashed={false} width={1} />
                <Trace pts={right[0]} c={c} series={cols[0]} width={2.25} />
                <Trace pts={right[1]} c={c} series={cols[1]} width={2.25} />
                <Trace pts={dig} c={c} series="lib-c1" width={2.5} dashed />
                <VRule c={c} x={80} y0={-0.2} y1={d0} series="muted" dotted dashed={false} width={1.25} />
                <ChartMarker c={c} at={[80, d0]} series="lib-ink" shape="ring" size={5} title={`S = 80: digital ${fmt(d0, 6)}`} />
                <HaloText x={c.sx(80) + 10} y={c.sy(d0) - 12} size={11}>S = 80</HaloText>
              </g>
            )}
          </ChartPlot>
        </Panel>
      </PanelGrid>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">digital: step 1{'{'}S_T &gt; 80{'}'} (left), e^(−rτ)N(d₂) (right, dashed)</LegendItem>
        <LegendItem series="lib-c2">call spread, h = 5: (C(80 − h) − C(80 + h))/(2h)</LegendItem>
        <LegendItem series="lib-c3">call spread, h = 1</LegendItem>
      </ul>
      <NoteBox>
        Values at S = 80: {checks.map((q) => `${q.label} ${fmt(q.v, 6)}`).join('; ')}.
      </NoteBox>
    </Fig>
  )
}

export function Ch18Visual({ id }: { id: string }) {
  switch (id) {
    case 'f18-1':
      return <F181Fig />
    case 'i18-1':
      return <I181Fig />
    case 'f18-2':
      return <F182Fig />
    case 'f18-3':
      return <F183Fig />
    case 'i18-2':
      return <I182Fig />
    case 'f18-4':
      return <F184Fig />
    case 'f18-5':
      return <F185Fig />
    default:
      return null
  }
}
